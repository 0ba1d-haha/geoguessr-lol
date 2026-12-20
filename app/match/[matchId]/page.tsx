import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import InteractiveDataDragonMap from "@/components/InteractiveDataDragonMap";
import {
  getPlayerMatch,
  getRiotApiErrorMessage,
  RiotApiError,
} from "@/lib/riot";
import type { MatchSummary } from "@/lib/types";
import { formatRiotId, parseRiotId } from "@/lib/riot-id";

type MatchPageProps = {
  params: Promise<{ matchId: string }>;
  searchParams: Promise<{ riotId?: string | string[] }>;
};

export default function MatchPage(props: MatchPageProps) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto flex min-h-dvh w-full max-w-5xl items-center px-4 py-10 sm:px-8 sm:py-16">
          <p role="status" className="text-slate-600">
            Chargement de la partie depuis Riot…
          </p>
        </main>
      }
    >
      <MatchContent params={props.params} searchParams={props.searchParams} />
    </Suspense>
  );
}

async function MatchContent({ params, searchParams }: MatchPageProps) {
  const [{ matchId }, query] = await Promise.all([params, searchParams]);
  const riotIdValue = Array.isArray(query.riotId)
    ? query.riotId[0]
    : query.riotId;
  const riotId = riotIdValue ? parseRiotId(riotIdValue) : null;

  if (!riotId || !/^[A-Za-z0-9_#-]{3,80}$/.test(matchId)) notFound();

  let match: MatchSummary | null = null;
  let apiError: RiotApiError | null = null;
  try {
    match = await getPlayerMatch(riotId, matchId);
  } catch (error) {
    if (!(error instanceof RiotApiError)) throw error;
    apiError = error;
  }

  if (apiError) {
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col justify-center px-4 py-10 sm:px-8 sm:py-16">
        <Link
          href={`/joueur/${encodeURIComponent(formatRiotId(riotId))}`}
          className="mb-6 inline-flex min-h-11 w-fit items-center font-semibold text-emerald-800 underline-offset-4 hover:underline"
        >
          ← Retour au profil
        </Link>
        <section className="rounded-3xl border border-amber-300 bg-amber-50 p-6">
          <h1 className="text-2xl font-bold text-amber-950">
            Impossible de charger la partie
          </h1>
          <p className="mt-3 leading-7 text-amber-950">
            {getRiotApiErrorMessage(apiError)}
          </p>
        </section>
      </main>
    );
  }

  if (!match) {
    throw new Error("La partie Riot est absente sans erreur API associée.");
  }

  const events = match.events;
  const deaths = events.filter((event) => event.type === "death").length;
  const kills = events.filter((event) => event.type === "kill").length;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-7xl flex-col px-4 py-8 sm:px-8 sm:py-12">
        <Link
          href={`/joueur/${encodeURIComponent(formatRiotId(riotId))}`}
          className="mb-6 inline-flex min-h-11 w-fit items-center font-semibold text-emerald-800 underline-offset-4 hover:underline"
        >
          ← Retour au profil
        </Link>
        <header className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700 sm:text-sm">
            Partie de {formatRiotId(riotId)}
          </p>
          <h1 className="mt-2 break-all text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
            {match.matchId}
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
            {match.playerChampion} · {match.kills}/{match.deaths}/
            {match.assists} · {match.win ? "Victoire" : "Défaite"} ·{" "}
            {new Date(match.gameCreation).toLocaleString("fr-FR")}
          </p>
        </header>

        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(18rem,0.8fr)]">
          <section className="min-w-0 rounded-3xl border border-emerald-950/10 bg-white/90 p-3 shadow-[0_20px_60px_-24px_rgba(6,78,59,0.28)] sm:p-5">
            {events.length > 0 ? (
              <>
                <InteractiveDataDragonMap
                  actualPositions={events.map((event) => event.position)}
                  canPlaceGuess={false}
                />
                <p className="mt-3 text-sm text-slate-600">
                  Points turquoise : {deaths} morts · {kills} kills
                </p>
              </>
            ) : (
              <p className="rounded-xl bg-amber-50 p-4 text-amber-950">
                Aucun événement de champion avec une position à afficher.
              </p>
            )}
          </section>

          <section className="rounded-3xl border border-emerald-950/10 bg-white/90 p-5 shadow-[0_16px_40px_-24px_rgba(6,78,59,0.32)] sm:p-6">
            <h2 className="text-xl font-bold text-slate-950">
              Événements de la partie
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              {deaths} morts · {kills} kills
            </p>
            {events.length > 0 ? (
              <ol className="mt-4 max-h-[60vh] space-y-3 overflow-y-auto">
                {events.map((event) => (
                  <li
                    key={event.id}
                    className="rounded-2xl border border-slate-200 bg-white/70 p-4"
                  >
                    <p className="font-semibold text-slate-950">
                      {event.type === "death" ? "Mort" : "Kill"} ·{" "}
                      {Math.floor(event.timestamp / 60_000)} min
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      {event.playerChampion}
                      {event.opponentChampion
                        ? ` contre ${event.opponentChampion}`
                        : ""}
                    </p>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-4 text-sm leading-6 text-slate-600">
                Aucun événement avec une position dans cette partie.
              </p>
            )}
          </section>
        </div>
    </main>
  );
}
