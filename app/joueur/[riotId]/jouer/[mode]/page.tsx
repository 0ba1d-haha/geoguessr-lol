import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import DemoUnavailable from "@/components/DemoUnavailable";
import {
  getDemoEventsForMode,
  getDemoPlayerById,
  getDemoPlayerByRiotId,
} from "@/lib/snapshots";
import type { DemoEventType, GameMode } from "@/lib/types";
import { formatRiotId, parseRiotIdRouteSegment } from "@/lib/riot-id";

type GamePageProps = {
  params: Promise<{ riotId: string; mode: string }>;
};

const modes = {
  morts: {
    title: "Deviner une mort",
    eventType: "death",
  },
  kills: {
    title: "Deviner un kill",
    eventType: "kill",
  },
} satisfies Record<GameMode, { title: string; eventType: DemoEventType }>;

function isGameMode(mode: string): mode is GameMode {
  return Object.hasOwn(modes, mode);
}

export default function GamePage(props: GamePageProps) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto flex min-h-dvh w-full max-w-3xl items-center px-4 py-10 sm:px-8 sm:py-16">
          <p role="status" className="text-slate-600">
            Chargement du mode…
          </p>
        </main>
      }
    >
      <GameContent params={props.params} />
    </Suspense>
  );
}

async function GameContent({ params }: GamePageProps) {
  const { riotId: routeSegment, mode } = await params;

  if (!isGameMode(mode)) {
    notFound();
  }

  const parsedRiotId = parseRiotIdRouteSegment(routeSegment);
  const player =
    getDemoPlayerById(routeSegment) ??
    (parsedRiotId ? getDemoPlayerByRiotId(parsedRiotId) : undefined);

  if (!player) {
    if (!parsedRiotId) {
      notFound();
    }

    return <DemoUnavailable riotId={formatRiotId(parsedRiotId)} />;
  }

  const events = getDemoEventsForMode(player, mode);
  const previewEvent = events[0];
  const eventNoun = mode === "morts" ? "mort" : "kill";

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col justify-center px-4 py-10 sm:px-8 sm:py-16">
      <Link
        href={`/joueur/${player.id}`}
        className="mb-8 inline-flex min-h-11 w-fit items-center text-sm font-semibold text-emerald-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
      >
        ← Revenir au choix
      </Link>
      <section className="rounded-3xl border border-emerald-950/10 bg-white/90 p-6 shadow-xl shadow-emerald-950/5 backdrop-blur-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
          Démo simulée · EUW
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          {modes[mode].title}
        </h1>
        <p className="mt-3 text-base leading-7 text-slate-600">
          Profil : {player.displayName} · {formatRiotId(player.riotId)}
        </p>
        <p className="mt-6 rounded-xl bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-950">
          {events.length}           {events.length === 1 ? "événement" : "événements"} de {eventNoun}{" "}
          simulés disponibles dans {player.matches.length} parties.
        </p>

        {previewEvent ? (
          <div className="mt-5 rounded-2xl border border-slate-200 bg-white/70 p-5">
            <h2 className="text-base font-semibold text-slate-900">
              Aperçu d’un événement
            </h2>
            <dl className="mt-4 grid grid-cols-2 gap-4">
              <div>
                <dt className="text-sm text-slate-600">Champion joué</dt>
                <dd className="mt-1 font-semibold text-slate-950">
                  {previewEvent.playerChampion}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-slate-600">Minute</dt>
                <dd className="mt-1 font-semibold text-slate-950">
                  {Math.floor(previewEvent.event.timestamp / 60_000)}e
                </dd>
              </div>
            </dl>
          </div>
        ) : (
          <p className="mt-5 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-950">
            Aucun événement simulé de ce type n’est disponible pour ce profil.
          </p>
        )}

        <p className="mt-6 text-sm leading-6 text-slate-500">
          Ces données sont fictives et ne correspondent pas aux parties réelles
          du joueur. La carte et la manche interactive seront ajoutées ensuite.
        </p>
      </section>
    </main>
  );
}
