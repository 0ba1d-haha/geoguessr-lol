import type { MapPosition } from "@/lib/types";

export type SvgMapPoint = {
  x: number;
  y: number;
};

const GAME_MAP_SIZE = 15_000;

const DATA_DRAGON_VIEWBOX_SIZE = 1_000;

export function gamePositionToDataDragonPoint(
  position: MapPosition,
): SvgMapPoint {
  return {
    x:
      (Math.min(GAME_MAP_SIZE, Math.max(0, position.x)) / GAME_MAP_SIZE) *
      DATA_DRAGON_VIEWBOX_SIZE,
    y:
      ((GAME_MAP_SIZE -
        Math.min(GAME_MAP_SIZE, Math.max(0, position.y))) /
        GAME_MAP_SIZE) *
      DATA_DRAGON_VIEWBOX_SIZE,
  };
}

export function dataDragonPointToGamePosition(
  point: SvgMapPoint,
): MapPosition {
  return {
    x: (point.x / DATA_DRAGON_VIEWBOX_SIZE) * GAME_MAP_SIZE,
    y: GAME_MAP_SIZE - (point.y / DATA_DRAGON_VIEWBOX_SIZE) * GAME_MAP_SIZE,
  };
}

export function calculateMapDistance(
  first: MapPosition,
  second: MapPosition,
): number {
  return Math.hypot(first.x - second.x, first.y - second.y);
}

export function calculateRoundScore(distance: number): number {
  const MAX_SCORE = 5_000;
  const MAX_DISTANCE = Math.hypot(GAME_MAP_SIZE, GAME_MAP_SIZE);

  return Math.max(
    0,
    Math.round(MAX_SCORE * (1 - distance / MAX_DISTANCE)),
  );
}

export function mapPositionToSvgPoint(
  position: MapPosition,
  viewBoxSize = 640,
  inset = 48,
): SvgMapPoint {
  const drawableSize = viewBoxSize - inset * 2;

  return {
    x: inset + (position.x / GAME_MAP_SIZE) * drawableSize,
    y:
      inset + ((GAME_MAP_SIZE - position.y) / GAME_MAP_SIZE) * drawableSize,
  };
}
