import Link from "next/link";
import { getDemoPlayers } from "@/lib/snapshots";

type DemoUnavailableProps = {
  riotId: string;
};

export default function DemoUnavailable({ riotId }: DemoUnavailableProps) {
  const demoPlayers = getDemoPlayers();

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col justify-center px-4 py-10 sm:px-8 sm:py-16">
      <Link
        href="/"
        className="mb-8 inline-flex min-h-11 w-fit items-center text-sm font-semibold text-emerald-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
      >
        ← Retour à l’accueil
      </Link>
      <section className="rounded-3xl border border-emerald-950/10 bg-white/90 p-6 shadow-xl shadow-emerald-950/5 backdrop-blur-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
          Mode démo · EUW
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Riot ID indisponible en démo
        </h1>
        <p className="mt-4 break-words text-base leading-7 text-slate-600">
          « {riotId} » n’a pas de données simulées. L’API Riot n’est pas encore
          connectée. Essaie plutôt un profil de démonstration :
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {demoPlayers.map((player) => (
            <li key={player.id}>
              <Link
                href={`/joueur/${player.id}`}
                className="flex min-h-12 items-center rounded-xl border border-emerald-950/10 bg-white/70 px-4 py-3 font-semibold text-emerald-900 transition hover:border-emerald-700 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
              >
                {player.displayName} · {player.riotId.gameName}#
                {player.riotId.tagLine}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
