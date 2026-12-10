import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import DemoUnavailable from "@/components/DemoUnavailable";
import { getDemoEventsForMode, getDemoPlayerById, getDemoPlayerByRiotId } from "@/lib/snapshots";
import type { DemoPlayer, GameMode } from "@/lib/types";
import { formatRiotId, parseRiotIdRouteSegment } from "@/lib/riot-id";

type PlayerPageProps = {
  params: Promise<{ riotId: string }>;
};

const modes = [
  {
    slug: "morts",
    title: "Deviner une mort",
    description: "Où es-tu tombé au combat ?",
  },
  {
    slug: "kills",
    title: "Deviner un kill",
    description: "Où as-tu éliminé un adversaire ?",
  },
] as const satisfies readonly {
  slug: GameMode;
  title: string;
  description: string;
}[];

export default function PlayerPage(props: PlayerPageProps) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto flex min-h-dvh w-full max-w-5xl items-center px-4 py-10 sm:px-8 sm:py-16">
          <p role="status" className="text-slate-600">
            Chargement du profil…
          </p>
        </main>
      }
    >
      <PlayerContent params={props.params} />
    </Suspense>
  );
}

async function PlayerContent({ params }: PlayerPageProps) {
  const { riotId: routeSegment } = await params;
  const demoPlayer = getDemoPlayerById(routeSegment);

  if (demoPlayer) {
    return <PlayerDashboard player={demoPlayer} />;
  }

  const parsedRiotId = parseRiotIdRouteSegment(routeSegment);

  if (!parsedRiotId) {
    notFound();
  }

  const player = getDemoPlayerByRiotId(parsedRiotId);

  if (!player) {
    return <DemoUnavailable riotId={formatRiotId(parsedRiotId)} />;
  }

  return <PlayerDashboard player={player} />;
}

function PlayerDashboard({ player }: { player: DemoPlayer }) {
  const deathCount = getDemoEventsForMode(player, "morts").length;
  const killCount = getDemoEventsForMode(player, "kills").length;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col justify-center px-4 py-10 sm:px-8 sm:py-16">
      <Link
        href="/"
        className="mb-8 inline-flex min-h-11 w-fit items-center text-sm font-semibold text-emerald-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
      >
        ← Modifier le Riot ID
      </Link>
      <section className="rounded-3xl border border-emerald-950/10 bg-white/90 p-6 shadow-xl shadow-emerald-950/5 backdrop-blur-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
          Profil de démonstration · EUW
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Bonjour {player.displayName}
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Riot ID : {formatRiotId(player.riotId)}
        </p>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Choisis le type d’événement que tu veux retrouver. Les données de ces
          profils sont simulées.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {modes.map((mode) => {
            const eventCount = getDemoEventsForMode(player, mode.slug).length;

            return (
              <Link
                key={mode.slug}
                href={`/joueur/${player.id}/jouer/${mode.slug}`}
                className="flex min-h-36 flex-col justify-center rounded-2xl border border-emerald-950/10 bg-white/70 p-5 transition hover:border-emerald-700 hover:bg-emerald-50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
              >
                <span className="text-lg font-semibold text-slate-950">
                  {mode.title}
                </span>
                <span className="mt-2 text-sm text-slate-600">
                  {mode.description}
                </span>
                <span className="mt-4 text-sm font-medium text-emerald-800">
                  {eventCount} événements simulés · {player.matches.length}{" "}
                  parties
                </span>
              </Link>
            );
          })}
        </div>
        <p className="mt-6 text-sm text-slate-500">
          Source : snapshots de démonstration fictifs, aucune requête Riot.
          {` ${deathCount + killCount} événements disponibles au total.`}
        </p>
      </section>
    </main>
  );
}
