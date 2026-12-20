import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import GameSession from "@/components/GameSession";
import {
  getEventsForMode,
  getPlayerProfile,
  getRiotApiErrorMessage,
  RiotApiError,
} from "@/lib/riot";
import type { GameEvent, GameMode, PlayerProfile } from "@/lib/types";
import { formatRiotId, parseRiotIdRouteSegment } from "@/lib/riot-id";

type GamePageProps = {
  params: Promise<{ riotId: string; mode: string }>;
};

const modes = ["morts", "kills", "mixte"] as const satisfies readonly GameMode[];

function isGameMode(mode: string): mode is GameMode {
  return modes.some((availableMode) => availableMode === mode);
}

function chooseRounds(events: GameEvent[], count = 5): GameEvent[] {
  const shuffled = [...events];

  for (let index = shuffled.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [
      shuffled[swapIndex],
      shuffled[index],
    ];
  }

  return shuffled.slice(0, count);
}

export default function GamePage(props: GamePageProps) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto flex min-h-dvh w-full max-w-3xl items-center px-4 py-10 sm:px-8 sm:py-16">
          <p role="status" className="text-rift-muted">
            Chargement des événements depuis Riot…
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
  const riotId = parseRiotIdRouteSegment(routeSegment);

  if (!riotId || !isGameMode(mode)) notFound();

  let profile: PlayerProfile | null = null;
  let apiError: RiotApiError | null = null;
  try {
    profile = await getPlayerProfile(riotId);
  } catch (error) {
    if (!(error instanceof RiotApiError)) throw error;
    apiError = error;
  }

  if (apiError) {
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col justify-center px-4 py-10 sm:px-8 sm:py-16">
        <Link
          href={`/joueur/${encodeURIComponent(formatRiotId(riotId))}`}
          className="mb-6 inline-flex min-h-11 w-fit items-center font-semibold text-rift-gold underline-offset-4 hover:underline"
        >
          ← Retour au profil
        </Link>
        <section className="rounded-xl border border-rift-warning-line bg-rift-warning p-6 sm:p-8">
          <h1 className="text-2xl font-bold text-rift-gold-bright">
            Impossible de préparer la partie
          </h1>
          <p className="mt-3 leading-7 text-rift-paper">
            {getRiotApiErrorMessage(apiError)}
          </p>
        </section>
      </main>
    );
  }

  if (!profile) {
    throw new Error("Le profil Riot est absent sans erreur API associée.");
  }

  const events = chooseRounds(getEventsForMode(profile, mode));
  return <GameSession riotId={profile.riotId} mode={mode} events={events} />;
}
