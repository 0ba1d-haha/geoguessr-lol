import type { RiotId } from "@/lib/riot-id";

export type DemoEventType = "death" | "kill";

export type GameMode = "morts" | "kills";

export type MapPosition = {
  x: number;
  y: number;
};

export type DemoEvent = {
  id: string;
  type: DemoEventType;
  timestamp: number;
  opponentChampion: string;
  position: MapPosition;
};

export type DemoMatch = {
  matchId: string;
  playerChampion: string;
  events: DemoEvent[];
};

export type DemoPlayer = {
  id: string;
  riotId: RiotId;
  displayName: string;
  matches: DemoMatch[];
};

export type DemoRoundEvent = {
  matchId: string;
  playerChampion: string;
  event: DemoEvent;
};
