import type { MapPosition } from "@/lib/types";

export type SvgMapPoint = {
  x: number;
  y: number;
};

const GAME_MAP_SIZE = 15_000;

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
