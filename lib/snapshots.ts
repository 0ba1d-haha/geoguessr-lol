import demoOne from "@/data/snapshots/demo-1.json";
import demoTwo from "@/data/snapshots/demo-2.json";
import type {
  DemoEvent,
  DemoEventType,
  DemoMatch,
  DemoPlayer,
  DemoRoundEvent,
  GameMode,
} from "@/lib/types";
import { formatRiotId, type RiotId } from "@/lib/riot-id";

type ImportedDemoEvent = Omit<DemoEvent, "type"> & {
  type: string;
};

type ImportedDemoMatch = Omit<DemoMatch, "events"> & {
  events: ImportedDemoEvent[];
};

type ImportedDemoPlayer = Omit<DemoPlayer, "matches"> & {
  matches: ImportedDemoMatch[];
};

const importedPlayers: ImportedDemoPlayer[] = [demoOne, demoTwo];

function parseEventType(type: string): DemoEventType {
  if (type === "death" || type === "kill") {
    return type;
  }

  throw new Error(`Type d’événement de démonstration inconnu : ${type}`);
}

const demoPlayers: DemoPlayer[] = importedPlayers.map((player) => ({
  ...player,
  matches: player.matches.map((match) => ({
    ...match,
    events: match.events.map((event) => ({
      ...event,
      type: parseEventType(event.type),
    })),
  })),
}));

export function getDemoPlayers(): readonly DemoPlayer[] {
  return demoPlayers;
}

export function getDemoPlayerById(id: string): DemoPlayer | undefined {
  return demoPlayers.find((player) => player.id === id);
}

export function getDemoPlayerByRiotId(riotId: RiotId): DemoPlayer | undefined {
  const searchId = formatRiotId(riotId).toLowerCase();

  return demoPlayers.find(
    (player) => formatRiotId(player.riotId).toLowerCase() === searchId,
  );
}

export function getDemoEventsForMode(
  player: DemoPlayer,
  mode: GameMode,
): DemoRoundEvent[] {
  const eventType = mode === "morts" ? "death" : "kill";

  return player.matches.flatMap((match) =>
    match.events
      .filter((event) => event.type === eventType)
      .map((event) => ({
        matchId: match.matchId,
        playerChampion: match.playerChampion,
        event,
      })),
  );
}
