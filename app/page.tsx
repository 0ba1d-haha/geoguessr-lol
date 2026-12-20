import Link from "next/link";
import RiotIdForm from "@/components/RiotIdForm";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col justify-center px-4 py-8 sm:px-8 sm:py-12">
      <section className="grid w-full gap-8 overflow-hidden rounded-[2rem] border border-emerald-950/10 bg-white/90 p-6 shadow-[0_24px_70px_-20px_rgba(6,78,59,0.2)] backdrop-blur-sm sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:p-12">
        <div className="flex flex-col items-start">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-800/10 bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-emerald-800 sm:text-sm">
            <span className="size-2 rounded-full bg-emerald-600" aria-hidden="true" />
            League of Legends · EUW
          </p>
          <h1 className="mt-6 text-4xl font-black tracking-[-0.06em] text-slate-950 sm:text-6xl md:text-7xl">
            Faille<span className="text-emerald-700">Guessr</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-slate-600 sm:text-xl">
            Tes parties, tes morts, tes kills. À toi de retrouver l’endroit sur
            la carte.
          </p>
          <ul
            className="mt-6 flex flex-wrap gap-2"
            aria-label="Modes disponibles"
          >
            {["Morts", "Kills", "Mixte"].map((mode) => (
              <li
                key={mode}
                className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-700"
              >
                {mode}
              </li>
            ))}
          </ul>
          <Link
            href="/cartes"
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-xl border border-emerald-800/15 bg-emerald-50 px-4 font-semibold text-emerald-900 transition hover:border-emerald-800/30 hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
          >
            Voir la carte <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="rounded-3xl border border-emerald-950/10 bg-emerald-50/70 p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700 sm:text-sm">
            Prêt à jouer ?
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Entre ton Riot ID
          </h2>
          <RiotIdForm />
          <p className="mt-2 text-xs leading-5 text-slate-500">
            Clé API requise côté serveur. Les clés de développement expirent
            après 24 h.
          </p>
        </div>
      </section>
    </main>
  );
}
