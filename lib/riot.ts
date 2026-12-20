import "server-only";

import { io } from "next/cache";
import type {
  EventType,
  GameEvent,
  GameMode,
  MapPosition,
  MatchSummary,
  PlayerProfile,
} from "@/lib/types";
import type { RiotId } from "@/lib/riot-id";

const RIOT_API_BASE_URL = "https://europe.api.riotgames.com";
const MATCH_LIST_LIMIT = 5;
const SUMMONERS_RIFT_MAP_ID = 11;
const PROFILE_CACHE_TTL_MS = 2 * 60 * 1000;
const PROFILE_CACHE_MAX_ENTRIES = 50;

export type RiotApiErrorCode =
  | "missing-key"
  | "not-found"
  | "unauthorized"
  | "rate-limited"
  | "unavailable"
  | "invalid-response"
  | "no-summoners-rift-matches";

export class RiotApiError extends Error {
  constructor(
    readonly code: RiotApiErrorCode,
    readonly status?: number,
  ) {
    super(code);
    this.name = "RiotApiError";
  }
}

type RiotParticipant = {
  participantId: number;
  puuid: string;
  championName: string;
  kills: number;
  deaths: number;
  assists: number;
  win: boolean;
};

type MatchDetails = {
  mapId: number;
  gameCreation: number;
  gameDuration: number;
  queueId: number;
  participants: RiotParticipant[];
};

type TimelineEvent = {
  type: string;
  timestamp: number;
  killerId: number;
  victimId: number;
  position: MapPosition | null;
};

const profileCache = new Map<
  string,
  { expiresAt: number; promise: Promise<PlayerProfile> }
>();

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isPositiveInteger(value: unknown): value is number {
  return Number.isInteger(value) && typeof value === "number" && value > 0;
}

function parseAccount(value: unknown): { puuid: string; riotId: RiotId } {
  if (
    !isRecord(value) ||
    !isString(value.puuid) ||
    !isString(value.gameName) ||
    !isString(value.tagLine)
  ) {
    throw new RiotApiError("invalid-response");
  }

  return {
    puuid: value.puuid,
    riotId: { gameName: value.gameName, tagLine: value.tagLine },
  };
}

function parseMatchDetails(value: unknown): MatchDetails {
  if (!isRecord(value) || !isRecord(value.info)) {
    throw new RiotApiError("invalid-response");
  }

  const info = value.info;
  if (
    !isPositiveInteger(info.mapId) ||
    !isFiniteNumber(info.gameCreation) ||
    !isFiniteNumber(info.gameDuration) ||
    !isFiniteNumber(info.queueId) ||
    !Array.isArray(info.participants)
  ) {
    throw new RiotApiError("invalid-response");
  }

  const participants = info.participants.map((participant): RiotParticipant => {
    if (
      !isRecord(participant) ||
      !isPositiveInteger(participant.participantId) ||
      !isString(participant.puuid) ||
      !isString(participant.championName) ||
      !isFiniteNumber(participant.kills) ||
      !isFiniteNumber(participant.deaths) ||
      !isFiniteNumber(participant.assists) ||
      typeof participant.win !== "boolean"
    ) {
      throw new RiotApiError("invalid-response");
    }

    return {
      participantId: participant.participantId,
      puuid: participant.puuid,
      championName: participant.championName,
      kills: participant.kills,
      deaths: participant.deaths,
      assists: participant.assists,
      win: participant.win,
    };
  });

  return {
    mapId: info.mapId,
    gameCreation: info.gameCreation,
    gameDuration: info.gameDuration,
    queueId: info.queueId,
    participants,
  };
}

function parseTimelineEvents(value: unknown): TimelineEvent[] {
  if (
    !isRecord(value) ||
    !isRecord(value.info) ||
    !Array.isArray(value.info.frames)
  ) {
    throw new RiotApiError("invalid-response");
  }

  const events: TimelineEvent[] = [];

  for (const frame of value.info.frames) {
    if (!isRecord(frame) || !Array.isArray(frame.events)) {
      throw new RiotApiError("invalid-response");
    }

    for (const event of frame.events) {
      if (!isRecord(event) || !isString(event.type)) {
        continue;
      }

      if (event.type !== "CHAMPION_KILL") {
        continue;
      }

      if (
        !isFiniteNumber(event.timestamp) ||
        !isFiniteNumber(event.killerId) ||
        !isFiniteNumber(event.victimId)
      ) {
        continue;
      }

      let position: MapPosition | null = null;
      if (
        isRecord(event.position) &&
        isFiniteNumber(event.position.x) &&
        isFiniteNumber(event.position.y)
      ) {
        position = { x: event.position.x, y: event.position.y };
      }

      events.push({
        type: event.type,
        timestamp: event.timestamp,
        killerId: event.killerId,
        victimId: event.victimId,
        position,
      });
    }
  }

  return events;
}

async function riotFetch(path: string): Promise<unknown> {
  const apiKey = process.env.RIOT_API_KEY;
  if (!apiKey) {
    throw new RiotApiError("missing-key");
  }

  const response = await fetch(`${RIOT_API_BASE_URL}${path}`, {
    headers: {
      "X-Riot-Token": apiKey,
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (response.status === 401 || response.status === 403) {
    throw new RiotApiError("unauthorized", response.status);
  }
  if (response.status === 404) {
    throw new RiotApiError("not-found", response.status);
  }
  if (response.status === 429) {
    throw new RiotApiError("rate-limited", response.status);
  }
  if (!response.ok) {
    throw new RiotApiError("unavailable", response.status);
  }

  try {
    return (await response.json()) as unknown;
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new RiotApiError("invalid-response", response.status);
    }
    throw error;
  }
}

async function getAccount(riotId: RiotId) {
  const path =
    `/riot/account/v1/accounts/by-riot-id/` +
    `${encodeURIComponent(riotId.gameName)}/${encodeURIComponent(riotId.tagLine)}`;

  return parseAccount(await riotFetch(path));
}

async function getMatchIds(puuid: string): Promise<string[]> {
  const query = new URLSearchParams({ count: String(MATCH_LIST_LIMIT) });
  const response = await riotFetch(
    `/lol/match/v5/matches/by-puuid/${encodeURIComponent(puuid)}/ids?${query}`,
  );

  if (!Array.isArray(response) || !response.every(isString)) {
    throw new RiotApiError("invalid-response");
  }

  return response;
}

async function getMatchDetails(matchId: string): Promise<MatchDetails> {
  const response = await riotFetch(
    `/lol/match/v5/matches/${encodeURIComponent(matchId)}`,
  );
  return parseMatchDetails(response);
}

async function getMatchTimeline(matchId: string): Promise<TimelineEvent[]> {
  const response = await riotFetch(
    `/lol/match/v5/matches/${encodeURIComponent(matchId)}/timeline`,
  );
  return parseTimelineEvents(response);
}

function makeEvents(
  matchId: string,
  player: RiotParticipant,
  participantsById: Map<number, RiotParticipant>,
  timeline: TimelineEvent[],
): GameEvent[] {
  const events: GameEvent[] = [];

  for (const [index, event] of timeline.entries()) {
    if (!event.position) continue;

    let type: EventType | null = null;
    let opponentId = 0;
    if (event.victimId === player.participantId) {
      type = "death";
      opponentId = event.killerId;
    } else if (event.killerId === player.participantId) {
      type = "kill";
      opponentId = event.victimId;
    }

    if (!type) continue;

    events.push({
      id: `${matchId}:${index}`,
      matchId,
      type,
      timestamp: event.timestamp,
      position: event.position,
      playerChampion: player.championName,
      opponentChampion: participantsById.get(opponentId)?.championName ?? null,
    });
  }

  return events;
}

function makeMatchSummary(
  matchId: string,
  details: MatchDetails,
  player: RiotParticipant,
  timeline: TimelineEvent[],
): MatchSummary {
  const participantsById = new Map(
    details.participants.map((participant) => [
      participant.participantId,
      participant,
    ]),
  );

  return {
    matchId,
    gameCreation: details.gameCreation,
    gameDuration: details.gameDuration,
    queueId: details.queueId,
    playerChampion: player.championName,
    kills: player.kills,
    deaths: player.deaths,
    assists: player.assists,
    win: player.win,
    events: makeEvents(matchId, player, participantsById, timeline),
  };
}

async function loadPlayerProfile(riotId: RiotId): Promise<PlayerProfile> {
  const account = await getAccount(riotId);
  const matchIds = await getMatchIds(account.puuid);
  const matchDetails = await Promise.all(
    matchIds.map(async (matchId) => ({
      matchId,
      details: await getMatchDetails(matchId),
    })),
  );
  const summonersRiftMatches = matchDetails.filter(
    ({ details }) =>
      details.mapId === SUMMONERS_RIFT_MAP_ID && details.queueId !== 0,
  );

  if (summonersRiftMatches.length === 0) {
    throw new RiotApiError("no-summoners-rift-matches");
  }

  const matches = await Promise.all(
    summonersRiftMatches.map(async ({ matchId, details }) => {
      const player = details.participants.find(
        (participant) => participant.puuid === account.puuid,
      );
      if (!player) {
        throw new RiotApiError("invalid-response");
      }

      const timeline = await getMatchTimeline(matchId);
      return makeMatchSummary(matchId, details, player, timeline);
    }),
  );

  return { riotId: account.riotId, matches };
}

export async function getPlayerProfile(
  riotId: RiotId,
): Promise<PlayerProfile> {
  await io();
  const cacheKey = `${riotId.gameName.toLocaleLowerCase()}#${riotId.tagLine.toLocaleLowerCase()}`;
  const cached = profileCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.promise;
  }

  const promise = loadPlayerProfile(riotId).catch((error: unknown) => {
    profileCache.delete(cacheKey);
    throw error;
  });
  if (profileCache.size >= PROFILE_CACHE_MAX_ENTRIES) {
    const oldestCacheKey = profileCache.keys().next().value;
    if (oldestCacheKey) profileCache.delete(oldestCacheKey);
  }
  profileCache.set(cacheKey, {
    expiresAt: Date.now() + PROFILE_CACHE_TTL_MS,
    promise,
  });

  return promise;
}

export async function getPlayerMatch(
  riotId: RiotId,
  matchId: string,
): Promise<MatchSummary> {
  const account = await getAccount(riotId);
  const details = await getMatchDetails(matchId);

  if (
    details.mapId !== SUMMONERS_RIFT_MAP_ID ||
    details.queueId === 0
  ) {
    throw new RiotApiError("not-found", 404);
  }

  const player = details.participants.find(
    (participant) => participant.puuid === account.puuid,
  );
  if (!player) {
    throw new RiotApiError("not-found", 404);
  }

  const timeline = await getMatchTimeline(matchId);
  return makeMatchSummary(matchId, details, player, timeline);
}

export function getEventsForMode(
  profile: PlayerProfile,
  mode: GameMode,
): GameEvent[] {
  const events = profile.matches.flatMap((match) => match.events);

  if (mode === "morts") return events.filter((event) => event.type === "death");
  if (mode === "kills") return events.filter((event) => event.type === "kill");
  return events;
}

export function getRiotApiErrorMessage(error: RiotApiError): string {
  switch (error.code) {
    case "missing-key":
      return "La clé Riot est absente. Ajoute RIOT_API_KEY dans le fichier .env.local côté serveur.";
    case "not-found":
      return "Riot ID ou partie introuvable. Vérifie le pseudo, le tag et les parties récentes.";
    case "unauthorized":
      return "Riot a refusé la requête. Vérifie que la clé est valide et encore active.";
    case "rate-limited":
      return "La limite de requêtes Riot est atteinte. Attends un peu avant de réessayer.";
    case "unavailable":
      return "L’API Riot est temporairement indisponible. Réessaie dans quelques instants.";
    case "invalid-response":
      return "La réponse reçue de Riot n’a pas le format attendu.";
    case "no-summoners-rift-matches":
      return "Aucune partie publique récente sur la Faille de l’invocateur n’a été trouvée dans les cinq dernières parties.";
  }
}
