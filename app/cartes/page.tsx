import Link from "next/link";
import InteractiveDataDragonMap from "@/components/InteractiveDataDragonMap";
import FailleMapIllustration from "@/components/FailleMapIllustration";
import { getDemoEventsForMode, getDemoPlayerById } from "@/lib/snapshots";

export const metadata = {
  title: "Comparer les cartes | FailleGuessr",
  description:
    "Teste la carte officielle Data Dragon et compare deux alternatives SVG.",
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
          Compare la vignette officielle Data Dragon avec deux propositions SVG
          originales. Teste le zoom, le déplacement et le placement d’un repère
          sur la carte principale.
        </p>
      </header>

      <article className="rounded-3xl border border-emerald-950/10 bg-white/90 p-4 shadow-xl shadow-emerald-950/5 sm:p-6">
        <div className="grid items-center gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(18rem,0.8fr)]">
          <figure className="mx-auto w-full max-w-4xl">
            <InteractiveDataDragonMap />
            <figcaption className="mt-3 text-center text-sm text-slate-600">
              Carte officielle Summoner’s Rift, version Data Dragon map 11.
            </figcaption>
          </figure>
          <div className="p-1 sm:p-3">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Carte retenue
            </p>
            <h2 className="mt-3 text-2xl font-bold text-slate-950">
              Vignette officielle Data Dragon
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Cette carte reprend la disposition officielle de la Faille et
              permet de placer une réponse sur la bonne zone. C’est une vue
              tactique de toute la carte, pas une capture du terrain jouable.
            </p>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              La source est une image raster : le zoom l’agrandit sans ajouter
              de détails. Les contrôles et le placement du repère sont des
              éléments propres à FailleGuessr.
            </p>
            <a
              href="https://developer.riotgames.com/docs/lol#data-dragon"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-emerald-800 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800"
            >
              Source officielle Data Dragon
            </a>
          </div>
        </div>
      </article>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
        <article className="overflow-hidden rounded-3xl border border-emerald-950/10 bg-white/90 p-4 shadow-lg shadow-emerald-950/5 sm:p-5">
          <h2 className="text-lg font-bold text-slate-950">
            Alternative — mini-carte SVG schématique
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
            Alternative — carte vectorielle originale
          </h2>
          <figure className="mt-4">
            <FailleMapIllustration position={position} variant="full" />
            <figcaption className="mt-3 text-sm leading-6 text-slate-600">
              Concept dessiné pour FailleGuessr : il ne correspond pas à la
              géographie réelle de Summoner’s Rift.
            </figcaption>
          </figure>
        </article>
      </div>

      <p className="mt-6 rounded-2xl border border-emerald-950/10 bg-white/70 p-4 text-sm leading-6 text-slate-600">
        Le repère posé sur Data Dragon est une réponse de démonstration : aucun
        score ni événement réel n’est encore calculé. La position montrée sur
        les alternatives SVG utilise une conversion approximative de 0 à 15 000
        unités, à valider avant de l’utiliser dans une manche.
      </p>
    </main>
  );
}
