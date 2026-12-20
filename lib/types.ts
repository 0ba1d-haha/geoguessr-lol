import type { RiotId } from "@/lib/riot-id";

export type EventType = "death" | "kill";

export type GameMode = "morts" | "kills" | "mixte";

export type MapPosition = {
  x: number;
  y: number;
};

export type GameEvent = {
  id: string;
  matchId: string;
  type: EventType;
  timestamp: number;
  position: MapPosition;
  playerChampion: string;
  opponentChampion: string | null;
};

export type MatchSummary = {
  matchId: string;
  gameCreation: number;
  gameDuration: number;
  queueId: number;
  playerChampion: string;
  kills: number;
  deaths: number;
  assists: number;
  win: boolean;
  events: GameEvent[];
};

export type PlayerProfile = {
  riotId: RiotId;
  matches: MatchSummary[];
};
