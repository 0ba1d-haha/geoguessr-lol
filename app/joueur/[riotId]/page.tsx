import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPlayerProfile, getRiotApiErrorMessage, RiotApiError } from "@/lib/riot";
import type { GameMode, PlayerProfile } from "@/lib/types";
import { formatRiotId, parseRiotIdRouteSegment } from "@/lib/riot-id";

type PlayerPageProps = {
  params: Promise<{ riotId: string }>;
};

const modes = [
  {
    slug: "morts",
    title: "Mes morts",
    description: "Retrouve les lieux où ton champion a été éliminé.",
  },
  {
    slug: "kills",
    title: "Mes kills",
    description: "Retrouve les lieux où tu as éliminé un adversaire.",
  },
  {
    slug: "mixte",
    title: "Mode mixte",
    description: "Mélange tes morts et tes éliminations.",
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
          <p role="status" className="text-rift-muted">
            Chargement des parties depuis Riot…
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
  const riotId = parseRiotIdRouteSegment(routeSegment);

  if (!riotId) notFound();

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
          href="/"
          className="mb-6 inline-flex min-h-11 w-fit items-center font-semibold text-rift-gold underline-offset-4 hover:underline"
        >
          ← Modifier le Riot ID
        </Link>
        <section
          className="rounded-xl border border-rift-warning-line bg-rift-warning p-6 sm:p-8"
          aria-labelledby="riot-error-title"
        >
          <h1
            id="riot-error-title"
            className="text-2xl font-bold text-rift-gold-bright"
          >
            Impossible de charger ce profil
          </h1>
          <p className="mt-3 break-words leading-7 text-rift-paper">
            {getRiotApiErrorMessage(apiError)}
          </p>
          <p className="mt-3 text-sm text-rift-muted">
            L’identifiant recherché : {formatRiotId(riotId)}
          </p>
        </section>
      </main>
    );
  }

  if (!profile) {
    throw new Error("Le profil Riot est absent sans erreur API associée.");
  }

  return <PlayerDashboard profile={profile} />;
}

function PlayerDashboard({ profile }: { profile: PlayerProfile }) {
  const matches = profile.matches;
  const eventCounts = {
    morts: matches.reduce(
      (count, match) =>
        count + match.events.filter((event) => event.type === "death").length,
      0,
    ),
    kills: matches.reduce(
      (count, match) =>
        count + match.events.filter((event) => event.type === "kill").length,
      0,
    ),
  };
  const profilePath = `/joueur/${encodeURIComponent(formatRiotId(profile.riotId))}`;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-4 py-8 sm:px-8 sm:py-12">
      <Link
        href="/"
        className="mb-6 inline-flex min-h-11 w-fit items-center font-semibold text-rift-gold underline-offset-4 hover:underline"
      >
        ← Modifier le Riot ID
      </Link>
      <section className="rounded-2xl border border-rift-gold/35 bg-rift-panel/95 p-6 shadow-[0_30px_90px_-28px_rgba(0,0,0,0.8)] backdrop-blur-sm sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-rift-teal sm:text-sm">
          Profil joueur · EUW
        </p>
        <h1 className="mt-3 break-words text-3xl font-bold tracking-tight text-rift-gold-bright sm:text-4xl">
          {formatRiotId(profile.riotId)}
        </h1>
        <p className="mt-3 leading-7 text-rift-muted">
          Choisis ton mode de jeu.
        </p>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {modes.map((mode) => {
            const eventCount =
              mode.slug === "morts"
                ? eventCounts.morts
                : mode.slug === "kills"
                  ? eventCounts.kills
                  : eventCounts.morts + eventCounts.kills;

            return (
              <Link
                key={mode.slug}
                href={`${profilePath}/jouer/${mode.slug}`}
                className="flex min-h-40 flex-col justify-center rounded-xl border border-rift-line bg-rift-raised/60 p-5 transition duration-200 hover:-translate-y-1 hover:border-rift-gold/70 hover:bg-rift-raised hover:shadow-[0_16px_38px_-20px_rgba(10,200,185,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rift-gold motion-reduce:transform-none"
              >
                <span className="text-xl font-bold tracking-tight text-rift-gold-bright">
                  {mode.title}
                </span>
                <span className="mt-2 text-sm leading-6 text-rift-muted">
                  {mode.description}
                </span>
                <span className="mt-4 text-sm font-semibold text-rift-teal">
                  {eventCount} {eventCount === 1 ? "événement" : "événements"}
                </span>
              </Link>
            );
          })}
        </div>

        <section className="mt-8 border-t border-rift-line pt-6">
          <h2 className="text-lg font-bold text-rift-paper">
            Parties récentes
          </h2>
          <ul className="mt-3 divide-y divide-rift-line">
            {matches.map((match) => (
              <li
                key={match.matchId}
                className="flex flex-wrap items-center justify-between gap-3 py-4"
              >
                <div>
                  <p className="font-semibold text-rift-paper">
                    {match.playerChampion} ·{" "}
                    {match.kills}/{match.deaths}/{match.assists}
                  </p>
                  <p className="mt-1 text-sm text-rift-muted">
                    {new Date(match.gameCreation).toLocaleDateString("fr-FR")} ·{" "}
                    {Math.floor(match.gameDuration / 60)} min ·{" "}
                    {match.events.length} événements
                  </p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-sm font-semibold ${
                    match.win
                      ? "bg-rift-teal/15 text-rift-teal"
                      : "bg-rift-raised text-rift-muted"
                  }`}
                >
                  {match.win ? "Victoire" : "Défaite"}
                </span>
                <Link
                  href={`/match/${encodeURIComponent(match.matchId)}?riotId=${encodeURIComponent(formatRiotId(profile.riotId))}`}
                  className="inline-flex min-h-11 items-center font-semibold text-rift-gold underline-offset-4 hover:underline"
                >
                  Revoir la partie
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </section>
    </main>
  );
}
