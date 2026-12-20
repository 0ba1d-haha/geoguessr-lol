"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import type { MapPosition } from "@/lib/types";
import {
  dataDragonPointToGamePosition,
  gamePositionToDataDragonPoint,
} from "@/lib/map-coordinates";

const VIEWBOX_SIZE = 1_000;
const MIN_ZOOM = 1;
const MAX_ZOOM = 4;

type Point = {
  x: number;
  y: number;
};

type MapView = {
  zoom: number;
  offset: Point;
};

type InteractiveDataDragonMapProps = {
  guess?: MapPosition | null;
  actualPosition?: MapPosition | null;
  actualPositions?: MapPosition[];
  canPlaceGuess?: boolean;
  onGuessChange?: (position: MapPosition | null) => void;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function clampOffset(offset: Point, zoom: number): Point {
  const minOffset = VIEWBOX_SIZE * (1 - zoom);

  return {
    x: clamp(offset.x, minOffset, 0),
    y: clamp(offset.y, minOffset, 0),
  };
}

function zoomMapView(current: MapView, factor: number, anchor: Point): MapView {
  const zoom = clamp(current.zoom * factor, MIN_ZOOM, MAX_ZOOM);
  const ratio = zoom / current.zoom;

  return {
    zoom,
    offset: clampOffset(
      {
        x: anchor.x - (anchor.x - current.offset.x) * ratio,
        y: anchor.y - (anchor.y - current.offset.y) * ratio,
      },
      zoom,
    ),
  };
}

export default function InteractiveDataDragonMap({
  guess: controlledGuess,
  actualPosition,
  actualPositions,
  canPlaceGuess = true,
  onGuessChange,
}: InteractiveDataDragonMapProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const dragRef = useRef<{
    pointerId: number;
    clientX: number;
    clientY: number;
    offset: Point;
    moved: boolean;
  } | null>(null);
  const [view, setView] = useState<MapView>({
    zoom: MIN_ZOOM,
    offset: { x: 0, y: 0 },
  });
  const [localGuess, setLocalGuess] = useState<Point | null>(null);
  const [keyboardCursor, setKeyboardCursor] = useState<Point>({
    x: VIEWBOX_SIZE / 2,
    y: VIEWBOX_SIZE / 2,
  });
  const [keyboardActive, setKeyboardActive] = useState(false);
  const [announcement, setAnnouncement] = useState("Aucun repère placé.");
  const guess =
    onGuessChange === undefined
      ? localGuess
      : controlledGuess
        ? gamePositionToDataDragonPoint(controlledGuess)
        : null;
  const actualMarkers = (actualPositions ?? (actualPosition ? [actualPosition] : []))
    .map(gamePositionToDataDragonPoint);
  const actualMarker = actualMarkers[0] ?? null;

  function updateGuess(point: Point | null) {
    if (onGuessChange) {
      onGuessChange(point ? dataDragonPointToGamePosition(point) : null);
    } else {
      setLocalGuess(point);
    }
  }

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    function handleWheel(event: WheelEvent) {
      event.preventDefault();
      const bounds = svgRef.current?.getBoundingClientRect();
      if (!bounds || bounds.width === 0 || bounds.height === 0) return;

      const anchor = {
        x: clamp(
          ((event.clientX - bounds.left) / bounds.width) * VIEWBOX_SIZE,
          0,
          VIEWBOX_SIZE,
        ),
        y: clamp(
          ((event.clientY - bounds.top) / bounds.height) * VIEWBOX_SIZE,
          0,
          VIEWBOX_SIZE,
        ),
      };
      setView((current) =>
        zoomMapView(current, event.deltaY < 0 ? 1.2 : 1 / 1.2, anchor),
      );
    }

    svg.addEventListener("wheel", handleWheel, { passive: false });
    return () => svg.removeEventListener("wheel", handleWheel);
  }, []);

  function pointFromClient(clientX: number, clientY: number): Point | null {
    const bounds = svgRef.current?.getBoundingClientRect();
    if (!bounds || bounds.width === 0 || bounds.height === 0) return null;

    return {
      x: clamp(
        ((clientX - bounds.left) / bounds.width) * VIEWBOX_SIZE,
        0,
        VIEWBOX_SIZE,
      ),
      y: clamp(
        ((clientY - bounds.top) / bounds.height) * VIEWBOX_SIZE,
        0,
        VIEWBOX_SIZE,
      ),
    };
  }

  function worldPointFromClient(clientX: number, clientY: number): Point | null {
    const point = pointFromClient(clientX, clientY);
    if (!point) return null;

    return {
      x: clamp((point.x - view.offset.x) / view.zoom, 0, VIEWBOX_SIZE),
      y: clamp((point.y - view.offset.y) / view.zoom, 0, VIEWBOX_SIZE),
    };
  }

  function zoomBy(factor: number, anchor: Point = { x: 500, y: 500 }) {
    setView((current) => zoomMapView(current, factor, anchor));
  }

  function handlePointerDown(event: PointerEvent<SVGSVGElement>) {
    if (event.button !== 0) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      pointerId: event.pointerId,
      clientX: event.clientX,
      clientY: event.clientY,
      offset: view.offset,
      moved: false,
    };
  }

  function handlePointerMove(event: PointerEvent<SVGSVGElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - drag.clientX;
    const deltaY = event.clientY - drag.clientY;
    if (Math.hypot(deltaX, deltaY) > 4) drag.moved = true;
    if (!drag.moved) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    setView((current) => ({
      ...current,
      offset: clampOffset(
        {
          x: drag.offset.x + (deltaX / bounds.width) * VIEWBOX_SIZE,
          y: drag.offset.y + (deltaY / bounds.height) * VIEWBOX_SIZE,
        },
        current.zoom,
      ),
    }));
  }

  function handlePointerUp(event: PointerEvent<SVGSVGElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    dragRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (drag.moved) return;
    if (!canPlaceGuess) return;

    const point = worldPointFromClient(event.clientX, event.clientY);
    if (!point) return;

    updateGuess(point);
    setKeyboardCursor(point);
    setAnnouncement("Repère placé. Clique ailleurs pour le déplacer.");
  }

  function handlePointerCancel(event: PointerEvent<SVGSVGElement>) {
    if (dragRef.current?.pointerId === event.pointerId) {
      dragRef.current = null;
    }
  }

  function handleKeyDown(event: KeyboardEvent<SVGSVGElement>) {
    const directions: Record<string, Point> = {
      ArrowDown: { x: 0, y: 1 },
      ArrowLeft: { x: -1, y: 0 },
      ArrowRight: { x: 1, y: 0 },
      ArrowUp: { x: 0, y: -1 },
    };
    const direction = directions[event.key];

    if (direction) {
      event.preventDefault();
      const step = 32 / view.zoom;
      setKeyboardCursor((current) => ({
        x: clamp(current.x + direction.x * step, 0, VIEWBOX_SIZE),
        y: clamp(current.y + direction.y * step, 0, VIEWBOX_SIZE),
      }));
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!canPlaceGuess) return;
      updateGuess(keyboardCursor);
      setAnnouncement("Repère placé à la position du curseur.");
    } else if (event.key === "Escape") {
      event.preventDefault();
      if (!canPlaceGuess) return;
      updateGuess(null);
      setAnnouncement("Repère effacé.");
    }
  }

  return (
    <div className="w-full">
      <div
        role="group"
        aria-label="Commandes de la carte"
        className="mb-3 flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          aria-label="Réduire le zoom"
          disabled={view.zoom <= MIN_ZOOM}
          onClick={() => zoomBy(1 / 1.5)}
          className="min-h-11 min-w-11 rounded-sm border border-rift-line bg-rift-raised text-xl font-semibold text-rift-gold transition hover:border-rift-gold hover:bg-rift-panel disabled:cursor-not-allowed disabled:opacity-40"
        >
          −
        </button>
        <button
          type="button"
          aria-label="Augmenter le zoom"
          disabled={view.zoom >= MAX_ZOOM}
          onClick={() => zoomBy(1.5)}
          className="min-h-11 min-w-11 rounded-sm border border-rift-line bg-rift-raised text-xl font-semibold text-rift-gold transition hover:border-rift-gold hover:bg-rift-panel disabled:cursor-not-allowed disabled:opacity-40"
        >
          +
        </button>
        <span
          className="min-w-16 text-center text-sm font-semibold text-rift-paper"
          aria-live="polite"
        >
          {Math.round(view.zoom * 100)} %
        </span>
        <button
          type="button"
          onClick={() => setView({ zoom: MIN_ZOOM, offset: { x: 0, y: 0 } })}
          disabled={
            view.zoom === MIN_ZOOM &&
            view.offset.x === 0 &&
            view.offset.y === 0
          }
          className="min-h-11 rounded-sm border border-rift-line bg-rift-raised px-3 text-sm font-semibold text-rift-paper transition hover:border-rift-gold hover:bg-rift-panel disabled:cursor-not-allowed disabled:opacity-40"
        >
          Recentrer
        </button>
        <button
          type="button"
          onClick={() => {
            updateGuess(null);
            setAnnouncement("Repère effacé.");
          }}
          disabled={!guess || !canPlaceGuess}
          className="min-h-11 rounded-sm border border-rift-line bg-rift-raised px-3 text-sm font-semibold text-rift-paper transition hover:border-rift-gold hover:bg-rift-panel disabled:cursor-not-allowed disabled:opacity-40"
        >
          Effacer le repère
        </button>
      </div>
      <svg
        ref={svgRef}
        className="mx-auto block h-auto w-[min(100%,max(15rem,calc(100svh_-_16rem)))] touch-none select-none rounded-sm border border-rift-gold/40 bg-rift-bg shadow-[0_16px_40px_-18px_rgba(0,0,0,0.9)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rift-gold"
        viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
        role="group"
        aria-label="Vignette interactive Data Dragon de la carte Summoner’s Rift"
        aria-describedby="data-dragon-map-instructions"
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onKeyDown={handleKeyDown}
        onFocus={() => setKeyboardActive(true)}
        onBlur={() => setKeyboardActive(false)}
      >
        <title>Vignette interactive Data Dragon de Summoner’s Rift</title>
        <desc>
          Carte officielle vue du dessus. Clique ou appuie pour placer un repère
          de réponse sur la carte.
        </desc>
        <g transform={`translate(${view.offset.x} ${view.offset.y}) scale(${view.zoom})`}>
          <rect width={VIEWBOX_SIZE} height={VIEWBOX_SIZE} fill="#111c20" />
          <image
            href="/maps/data-dragon-map11.png"
            x="0"
            y="0"
            width={VIEWBOX_SIZE}
            height={VIEWBOX_SIZE}
            preserveAspectRatio="xMidYMid meet"
          />
          {keyboardActive && (
            <g aria-hidden="true">
              <circle
                cx={keyboardCursor.x}
                cy={keyboardCursor.y}
                r="24"
                fill="none"
                stroke="#fff4d0"
                strokeWidth="5"
                strokeDasharray="8 6"
              />
              <path
                d={`M${keyboardCursor.x - 34} ${keyboardCursor.y}h68M${keyboardCursor.x} ${keyboardCursor.y - 34}v68`}
                stroke="#fff4d0"
                strokeWidth="4"
              />
            </g>
          )}
          {guess && actualMarker && (
            <line
              x1={guess.x}
              y1={guess.y}
              x2={actualMarker.x}
              y2={actualMarker.y}
              stroke="#fff4d0"
              strokeWidth="5"
              strokeDasharray="12 10"
              aria-hidden="true"
            />
          )}
          {actualMarker && (
            <>
              {actualMarkers.map((marker, index) => (
                <circle
                  key={index}
                  cx={marker.x}
                  cy={marker.y}
                  r="18"
                  fill="#14b8a6"
                  stroke="#e6fffb"
                  strokeWidth="6"
                  aria-hidden="true"
                />
              ))}
            <g aria-hidden="true">
              <circle
                cx={actualMarker.x}
                cy={actualMarker.y}
                r="27"
                fill="#14b8a6"
                stroke="#e6fffb"
                strokeWidth="8"
              />
              <path
                d={`M${actualMarker.x - 11} ${actualMarker.y}h22M${actualMarker.x} ${actualMarker.y - 11}v22`}
                stroke="#063b35"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </g>
            </>
          )}
          {guess && (
            <g aria-hidden="true">
              <circle
                cx={guess.x}
                cy={guess.y}
                r="27"
                fill="#f97316"
                stroke="#fff4d0"
                strokeWidth="8"
              />
              <path
                d={`M${guess.x - 11} ${guess.y}h22M${guess.x} ${guess.y - 11}v22`}
                stroke="#382714"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </g>
          )}
        </g>
      </svg>
      <p
        id="data-dragon-map-instructions"
        className="mt-3 text-sm leading-6 text-rift-muted"
      >
        Clique pour placer le repère · glisse pour déplacer la carte · molette
        ou boutons pour zoomer. Au clavier : flèches, Entrée pour poser, Échap
        pour effacer.
      </p>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </div>
  );
}
