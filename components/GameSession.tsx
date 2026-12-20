"use client";

import Link from "next/link";
import { useState } from "react";
import InteractiveDataDragonMap from "@/components/InteractiveDataDragonMap";
import type { GameEvent, GameMode, MapPosition } from "@/lib/types";
import {
  calculateMapDistance,
  calculateRoundScore,
} from "@/lib/map-coordinates";
import { formatRiotId, type RiotId } from "@/lib/riot-id";

type GameSessionProps = {
  riotId: RiotId;
  mode: GameMode;
  events: GameEvent[];
};

type RoundResult = {
  eventId: string;
  guess: MapPosition;
  distance: number;
  score: number;
};

const modeTitle: Record<GameMode, string> = {
  morts: "Mes morts",
  kills: "Mes kills",
  mixte: "Mode mixte",
};

function getHint(position: MapPosition, level: number): string {
  const isBlueSide = position.x + position.y < 15_000;

  if (level === 1) {
    return `L’événement se situe plutôt du côté du Nexus ${isBlueSide ? "bleu" : "rouge"}.`;
  }

  const horizontal = position.x < 7_500 ? "à l’ouest" : "à l’est";
  const vertical = position.y < 7_500 ? "au sud" : "au nord";

  if (level === 2) {
    return `Cherche ${horizontal} et ${vertical} sur la carte.`;
  }

  const column = Math.min(3, Math.floor(position.x / 5_000) + 1);
  const row = Math.min(3, Math.floor((15_000 - position.y) / 5_000) + 1);
  return `Zone approximative : colonne ${column}, rangée ${row} sur une grille 3 × 3.`;
}

function formatDistance(distance: number): string {
  return `${Math.round(distance).toLocaleString("fr-FR")} unités`;
}

export default function GameSession({
  riotId,
  mode,
  events,
}: GameSessionProps) {
  const [roundIndex, setRoundIndex] = useState(0);
  const [phase, setPhase] = useState<"guess" | "result" | "summary">("guess");
  const [guess, setGuess] = useState<MapPosition | null>(null);
  const [hintLevel, setHintLevel] = useState(0);
  const [results, setResults] = useState<RoundResult[]>([]);

  const currentEvent = events[roundIndex];
  const totalScore = results.reduce((sum, result) => sum + result.score, 0);
  const currentResult = results.at(-1);

  if (phase === "summary") {
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-4 py-8 sm:px-8 sm:py-12">
        <Link
          href={`/joueur/${encodeURIComponent(formatRiotId(riotId))}`}
          className="mb-6 inline-flex min-h-11 w-fit items-center font-semibold text-rift-gold underline-offset-4 hover:underline"
        >
          ← Retour au profil
        </Link>
        <section className="rounded-2xl border border-rift-gold/35 bg-rift-panel/95 p-6 shadow-[0_30px_90px_-28px_rgba(0,0,0,0.8)] sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-rift-teal sm:text-sm">
            Partie terminée · {modeTitle[mode]}
          </p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-rift-gold-bright sm:text-5xl">
            Bien joué
          </h1>
          <p className="mt-4 text-3xl font-black tracking-tight text-rift-gold sm:text-4xl">
            {totalScore.toLocaleString("fr-FR")} /{" "}
            {(results.length * 5_000).toLocaleString("fr-FR")}
          </p>
          <ol className="mt-6 space-y-3">
            {results.map((result, index) => (
              <li
                key={result.eventId}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rift-line bg-rift-raised/60 p-4"
              >
                <span className="font-semibold text-rift-paper">
                  Manche {index + 1}
                </span>
                <span className="text-sm text-rift-muted">
                  Écart : {formatDistance(result.distance)}
                </span>
                <span className="font-bold text-rift-teal">
                  {result.score.toLocaleString("fr-FR")} pts
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="min-h-11 rounded-sm border border-rift-teal/70 bg-rift-teal px-5 font-bold text-rift-ink transition hover:bg-rift-teal-dark"
            >
              Rejouer
            </button>
            <Link
              href={`/joueur/${encodeURIComponent(formatRiotId(riotId))}`}
              className="inline-flex min-h-11 items-center rounded-sm border border-rift-gold/50 px-5 font-semibold text-rift-gold transition hover:bg-rift-raised"
            >
              Changer de mode
            </Link>
          </div>
        </section>
      </main>
    );
  }

  if (!currentEvent) {
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-3xl items-center px-4 py-10 sm:px-8">
        <section className="w-full rounded-xl border border-rift-warning-line bg-rift-warning p-6 shadow-lg shadow-black/30">
          <h1 className="text-xl font-bold text-rift-gold-bright">
            Aucun événement à jouer
          </h1>
          <p className="mt-2 text-rift-paper">
            Aucun événement disponible pour ce mode.
          </p>
          <Link
            href={`/joueur/${encodeURIComponent(formatRiotId(riotId))}`}
            className="mt-4 inline-flex min-h-11 items-center font-semibold text-rift-gold underline"
          >
            Revenir au profil
          </Link>
        </section>
      </main>
    );
  }

  function submitGuess() {
    if (!guess || phase !== "guess") return;

    const distance = calculateMapDistance(guess, currentEvent.position);
    setResults((previous) => [
      ...previous,
      {
        eventId: currentEvent.id,
        guess,
        distance,
        score: calculateRoundScore(distance),
      },
    ]);
    setPhase("result");
  }

  function nextRound() {
    if (roundIndex + 1 >= events.length) {
      setPhase("summary");
      return;
    }

    setRoundIndex((index) => index + 1);
    setGuess(null);
    setHintLevel(0);
    setPhase("guess");
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-7xl flex-col px-4 py-8 sm:px-8 sm:py-12">
      <Link
        href={`/joueur/${encodeURIComponent(formatRiotId(riotId))}`}
        className="mb-5 inline-flex min-h-11 w-fit items-center font-semibold text-rift-gold underline-offset-4 hover:underline"
      >
        ← Retour au profil
      </Link>
      <header className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-rift-teal sm:text-sm">
            <span>{modeTitle[mode]}</span>
            <span aria-hidden="true"> · </span>
            <span className="normal-case tracking-normal text-rift-paper">
              {formatRiotId(riotId)}
            </span>
          </p>
          <h1 className="mt-2 text-2xl font-black tracking-tight text-rift-gold-bright sm:text-3xl">
            Où l’événement a-t-il eu lieu ?
          </h1>
        </div>
        <p className="rounded-sm border border-rift-gold/45 bg-rift-panel px-4 py-2 text-sm font-bold text-rift-gold">
          Manche {roundIndex + 1} / {events.length} ·{" "}
          {totalScore.toLocaleString("fr-FR")} pts
        </p>
      </header>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(18rem,0.8fr)]">
        <section className="min-w-0 rounded-2xl border border-rift-gold/35 bg-rift-panel/95 p-3 shadow-[0_30px_90px_-28px_rgba(0,0,0,0.8)] sm:p-5">
          <InteractiveDataDragonMap
            guess={guess}
            actualPosition={
              phase === "result" ? currentEvent.position : undefined
            }
            canPlaceGuess={phase === "guess"}
            onGuessChange={setGuess}
          />
        </section>

        <aside
          aria-live="polite"
          className="rounded-2xl border border-rift-line bg-rift-panel/95 p-5 shadow-[0_20px_60px_-32px_rgba(0,0,0,0.9)] sm:p-6"
        >
          <h2 className="text-xl font-bold text-rift-gold">
            {phase === "guess" ? "Contexte de l’événement" : "Résultat"}
          </h2>
          <dl className="mt-4 space-y-3">
            <div className="flex justify-between gap-3">
              <dt className="text-rift-muted">Événement</dt>
              <dd className="font-semibold text-rift-paper">
                {currentEvent.type === "death" ? "Mort" : "Kill"}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-rift-muted">Champion joué</dt>
              <dd className="font-semibold text-rift-paper">
                {currentEvent.playerChampion}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-rift-muted">Minute</dt>
              <dd className="font-semibold text-rift-paper">
                {Math.floor(currentEvent.timestamp / 60_000)}
              </dd>
            </div>
            {currentEvent.opponentChampion && (
              <div className="flex justify-between gap-3">
                <dt className="text-rift-muted">Champion adverse</dt>
                <dd className="font-semibold text-rift-paper">
                  {currentEvent.opponentChampion}
                </dd>
              </div>
            )}
          </dl>

          {phase === "guess" ? (
            <>
              <div className="mt-5 rounded-xl border border-rift-line bg-rift-bg/70 p-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-semibold text-rift-gold">Indices</h3>
                  <span className="text-xs text-rift-muted">
                    {hintLevel} / 3 révélés
                  </span>
                </div>
                {hintLevel > 0 && (
                  <ol className="mt-3 space-y-2 text-sm leading-6 text-rift-paper">
                    {Array.from({ length: hintLevel }, (_, index) => (
                      <li key={index}>{getHint(currentEvent.position, index + 1)}</li>
                    ))}
                  </ol>
                )}
              </div>
              <button
                type="button"
                disabled={hintLevel === 3}
                onClick={() => setHintLevel((level) => Math.min(3, level + 1))}
                className="mt-3 min-h-11 w-full rounded-sm border border-rift-gold/55 px-4 font-semibold text-rift-gold transition hover:bg-rift-raised disabled:cursor-not-allowed disabled:opacity-50"
              >
                {hintLevel === 3 ? "Tous les indices révélés" : "Révéler un indice"}
              </button>
              <button
                type="button"
                disabled={!guess}
                onClick={submitGuess}
                className="mt-3 min-h-12 w-full rounded-sm border border-rift-teal/70 bg-rift-teal px-4 font-bold text-rift-ink transition hover:bg-rift-teal-dark disabled:cursor-not-allowed disabled:opacity-50"
              >
                Valider ma réponse
              </button>
              {!guess && (
                <p className="mt-2 text-center text-sm text-rift-muted">
                  Place d’abord ton repère sur la carte.
                </p>
              )}
            </>
          ) : (
            <div className="mt-5 rounded-xl border border-rift-teal/30 bg-rift-teal/10 p-4">
              <p className="font-semibold text-rift-teal">
                {currentResult?.score.toLocaleString("fr-FR")} / 5 000 points
              </p>
              <p className="mt-1 text-sm text-rift-paper">
                Écart : {formatDistance(currentResult?.distance ?? 0)}
              </p>
              <p className="mt-2 text-xs leading-5 text-rift-muted">
                Orange : ta réponse · turquoise : l’événement.
              </p>
              <button
                type="button"
                onClick={nextRound}
                className="mt-4 min-h-11 w-full rounded-sm border border-rift-teal/70 bg-rift-teal px-4 font-bold text-rift-ink transition hover:bg-rift-teal-dark"
              >
                {roundIndex + 1 === events.length
                  ? "Voir le récapitulatif"
                  : "Manche suivante"}
              </button>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
