import Link from "next/link";
import RiotIdForm from "@/components/RiotIdForm";
import { getDemoPlayers } from "@/lib/snapshots";

export default function Home() {
  const demoPlayers = getDemoPlayers();

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col justify-center px-4 py-10 sm:px-8 sm:py-16">
      <section className="w-full rounded-3xl border border-emerald-950/10 bg-white/90 p-6 shadow-xl shadow-emerald-950/5 backdrop-blur-sm sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
          League of Legends · EUW
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
          FailleGuessr
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
          Retrouve les lieux de tes morts et de tes kills sur la Faille de
          l’invocateur.
        </p>
        <Link
          href="/cartes"
          className="mt-5 inline-flex min-h-11 w-fit items-center font-semibold text-emerald-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
        >
          Comparer les propositions de carte
        </Link>

        <div className="mt-8 max-w-xl">
          <RiotIdForm />
        </div>
        <div className="mt-8 border-t border-emerald-950/10 pt-6">
          <h2 className="text-sm font-semibold text-slate-800">
            Ou essaie avec un profil de démonstration
          </h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {demoPlayers.map((player) => (
              <li key={player.id}>
                <Link
                  href={`/joueur/${player.id}`}
                  className="flex min-h-12 items-center rounded-xl border border-emerald-950/10 bg-white/70 px-4 py-3 text-sm font-semibold text-emerald-900 transition hover:border-emerald-700 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
                >
                  {player.displayName} · {player.riotId.gameName}#
                  {player.riotId.tagLine}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-slate-500">
            Les profils de démonstration utilisent des événements fictifs.
          </p>
        </div>
      </section>
    </main>
  );
}
