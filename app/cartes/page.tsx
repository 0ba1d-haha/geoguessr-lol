import Image from "next/image";
import Link from "next/link";
import DetailedFailleMap from "@/components/DetailedFailleMap";
import FailleMapIllustration from "@/components/FailleMapIllustration";
import { getDemoEventsForMode, getDemoPlayerById } from "@/lib/snapshots";

export const metadata = {
  title: "Comparer les cartes | FailleGuessr",
  description: "Compare trois pistes de carte pour FailleGuessr.",
};

const demoPlayer = getDemoPlayerById("demo-1");

if (!demoPlayer) {
  throw new Error("Le profil de démonstration utilisé pour les cartes est absent.");
}

const sampleEvent = getDemoEventsForMode(demoPlayer, "morts")[0];

if (!sampleEvent) {
  throw new Error("Aucun événement de démonstration disponible pour les cartes.");
}

export default function MapsPage() {
  const position = sampleEvent.event.position;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-7xl flex-col px-4 py-8 sm:px-8 sm:py-12">
      <Link
        href="/"
        className="mb-6 inline-flex min-h-11 w-fit items-center text-sm font-semibold text-emerald-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
      >
        ← Retour à l’accueil
      </Link>
      <header className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
          Prototype de comparaison
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Quelle carte pour FailleGuessr ?
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Compare une grande illustration originale, une mini-carte schématique
          et la vignette officielle Data Dragon. Le marqueur orange illustre
          une position fictive.
        </p>
      </header>

      <article className="rounded-3xl border border-emerald-950/10 bg-white/90 p-4 shadow-xl shadow-emerald-950/5 sm:p-6">
        <div className="grid items-center gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(18rem,0.8fr)]">
          <figure className="mx-auto w-full max-w-4xl">
            <DetailedFailleMap position={position} />
            <figcaption className="mt-3 text-center text-sm text-slate-600">
              Illustration vectorielle originale, affichable en grand sans perte
              de netteté.
            </figcaption>
          </figure>
          <div className="p-1 sm:p-3">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Proposition principale
            </p>
            <h2 className="mt-3 text-2xl font-bold text-slate-950">
              1. Grande carte vectorielle originale
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Une carte plein format avec routes, rivière sinueuse, zones
              boisées, camps et bases. Elle est dessinée pour ce projet : elle
              n’est pas une reproduction fidèle de la carte de League of
              Legends.
            </p>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              Le marqueur orange montre un événement fictif sur les coordonnées
              de démonstration. La carte vectorielle reste nette lorsqu’on
              l’agrandit ; le zoom interactif sera une étape séparée.
            </p>
          </div>
        </div>
      </article>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
        <article className="overflow-hidden rounded-3xl border border-emerald-950/10 bg-white/90 p-4 shadow-lg shadow-emerald-950/5 sm:p-5">
          <h2 className="text-lg font-bold text-slate-950">
            2. SVG original — mini-carte
          </h2>
          <figure className="mt-4">
            <FailleMapIllustration position={position} variant="minimap" />
            <figcaption className="mt-3 text-sm leading-6 text-slate-600">
              Une lecture tactique épurée de toute la carte. Très légère et
              facile à annoter, mais moins détaillée et moins immersive.
            </figcaption>
          </figure>
        </article>

        <article className="overflow-hidden rounded-3xl border border-emerald-950/10 bg-white/90 p-4 shadow-lg shadow-emerald-950/5 sm:p-5">
          <h2 className="text-lg font-bold text-slate-950">
            3. Vignette officielle Data Dragon
          </h2>
          <figure className="mt-4">
            <div className="rounded-2xl border border-slate-700/60 bg-[#111c20] p-3">
              <Image
                src="/maps/data-dragon-map11.png"
                alt="Vignette officielle Data Dragon de la carte Summoner’s Rift, map 11"
                width={512}
                height={512}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="mx-auto h-auto w-full max-w-lg rounded-xl"
              />
            </div>
            <figcaption className="mt-3 text-sm leading-6 text-slate-600">
              Cette image PNG est une vignette de la carte, pas une vue du
              terrain jouable. Elle sert uniquement de référence de comparaison.
            </figcaption>
          </figure>
          <a
            href="https://developer.riotgames.com/docs/lol#data-dragon"
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-emerald-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
          >
            Source officielle Data Dragon
          </a>
        </article>
      </div>

      <p className="mt-6 rounded-2xl border border-emerald-950/10 bg-white/70 p-4 text-sm leading-6 text-slate-600">
        Position de démonstration uniquement : x={position.x}, y={position.y}.
        La conversion est basée sur une plage approximative de 0 à 15 000
        unités ; elle devra être validée sur une position connue avant le jeu.
      </p>
    </main>
  );
}
