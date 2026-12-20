import Link from "next/link";
import RiotIdForm from "@/components/RiotIdForm";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col justify-center px-4 py-8 sm:px-8 sm:py-12">
      <section className="grid w-full gap-8 overflow-hidden rounded-2xl border border-rift-gold/35 bg-rift-panel/95 p-6 shadow-[0_30px_90px_-28px_rgba(0,0,0,0.8)] backdrop-blur-sm sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:p-12">
        <div className="flex flex-col items-start">
          <p className="inline-flex items-center gap-2 rounded-sm border border-rift-gold/40 bg-rift-bg/70 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-rift-gold sm:text-sm">
            <span className="size-2 rounded-full bg-rift-teal shadow-[0_0_12px_rgba(10,200,185,0.8)]" aria-hidden="true" />
            League of Legends · EUW
          </p>
          <h1 className="mt-6 text-4xl font-black tracking-tight text-rift-paper sm:text-6xl md:text-7xl">
            Faille<span className="text-rift-gold">Guessr</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-rift-muted sm:text-xl">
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
                className="rounded-sm border border-rift-line bg-rift-raised px-3 py-1.5 text-sm font-semibold text-rift-paper"
              >
                {mode}
              </li>
            ))}
          </ul>
          <Link
            href="/cartes"
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-sm border border-rift-gold/55 bg-rift-bg px-4 font-semibold text-rift-gold transition hover:border-rift-gold hover:bg-rift-raised focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rift-gold"
          >
            Voir la carte <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="rounded-xl border border-rift-line bg-rift-raised/70 p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-rift-teal sm:text-sm">
            Prêt à jouer ?
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-rift-paper sm:text-3xl">
            Entre ton Riot ID
          </h2>
          <RiotIdForm />
          <p className="mt-2 text-xs leading-5 text-rift-muted">
            Clé API requise côté serveur. Les clés de développement expirent
            après 24 h.
          </p>
        </div>
      </section>
    </main>
  );
}
