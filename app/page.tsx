import Link from "next/link";
import RiotIdForm from "@/components/RiotIdForm";

export default function Home() {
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
          l’invocateur, à partir de tes parties récentes.
        </p>
        <Link
          href="/cartes"
          className="mt-5 inline-flex min-h-11 w-fit items-center font-semibold text-emerald-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
        >
          Voir la carte Data Dragon
        </Link>

        <div className="mt-8 max-w-xl">
          <RiotIdForm />
        </div>
        <div className="mt-8 rounded-2xl border border-emerald-950/10 bg-emerald-50/70 p-5">
          <h2 className="font-semibold text-emerald-950">
            À savoir avant de jouer
          </h2>
          <ul className="mt-3 list-inside list-disc space-y-2 text-sm leading-6 text-emerald-950/80">
            <li>
              Le prototype utilise le routage régional Europe ; saisi ton Riot
              ID avec le tag du compte correspondant.
            </li>
            <li>
              Une clé Riot valide doit être configurée côté serveur. Les clés de
              développement expirent et sont limitées en requêtes.
            </li>
            <li>
              Les parties personnalisées et les événements sans coordonnées ne
              sont pas inclus.
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
