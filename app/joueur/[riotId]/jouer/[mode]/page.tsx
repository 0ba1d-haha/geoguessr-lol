import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatRiotId, parseRiotIdRouteSegment } from "@/lib/riot-id";

type GamePageProps = {
  params: Promise<{ riotId: string; mode: string }>;
};

const modeLabels = {
  morts: "une mort",
  kills: "un kill",
} as const;

function isGameMode(mode: string): mode is keyof typeof modeLabels {
  return Object.hasOwn(modeLabels, mode);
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

  if (!parsedRiotId) {
    notFound();
  }

  const riotId = formatRiotId(parsedRiotId);
  const selectedMode = modeLabels[mode];

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col justify-center px-4 py-10 sm:px-8 sm:py-16">
      <section className="rounded-3xl border border-emerald-950/10 bg-white/90 p-6 shadow-xl shadow-emerald-950/5 backdrop-blur-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
          Prototype · EUW
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Retrouver {selectedMode}
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Le jeu de localisation n’est pas encore implémenté pour {riotId}.
        </p>
        <Link
          href={`/joueur/${encodeURIComponent(riotId)}`}
          className="mt-8 inline-flex min-h-12 items-center rounded-xl bg-emerald-800 px-5 font-semibold text-white transition hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
        >
          Revenir au choix
        </Link>
      </section>
    </main>
  );
}
