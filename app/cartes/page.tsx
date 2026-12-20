import Link from "next/link";
import InteractiveDataDragonMap from "@/components/InteractiveDataDragonMap";
import FailleMapIllustration from "@/components/FailleMapIllustration";

export const metadata = {
  title: "La carte | FailleGuessr",
  description: "La carte de la Faille utilisée dans FailleGuessr.",
};

export default function MapsPage() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-7xl flex-col px-4 py-8 sm:px-8 sm:py-12">
      <Link
        href="/"
        className="mb-6 inline-flex min-h-11 w-fit items-center text-sm font-semibold text-rift-gold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rift-gold"
      >
        ← Retour à l’accueil
      </Link>
      <header className="mb-8 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-rift-teal sm:text-sm">
          La carte du jeu
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-rift-gold-bright sm:text-5xl">
          La Faille
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-rift-muted sm:text-lg">
          La carte officielle de la Faille de l’invocateur.
        </p>
      </header>

      <article className="rounded-2xl border border-rift-gold/35 bg-rift-panel/95 p-3 shadow-[0_30px_90px_-28px_rgba(0,0,0,0.8)] backdrop-blur-sm sm:p-6">
        <div className="grid items-center gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(18rem,0.8fr)]">
          <figure className="mx-auto w-full max-w-4xl">
            <InteractiveDataDragonMap />
            <figcaption className="mt-3 text-center text-sm text-rift-muted">
              Summoner’s Rift · Data Dragon map 11
            </figcaption>
          </figure>
          <div className="p-1 sm:p-3">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-rift-teal sm:text-sm">
              Carte officielle
            </p>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-rift-paper sm:text-3xl">
              La Faille, vue du dessus
            </h2>
            <p className="mt-4 text-base leading-7 text-rift-muted">
              Une vue tactique de la carte, pas une capture du terrain en jeu.
            </p>
            <a
              href="https://developer.riotgames.com/docs/lol#data-dragon"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-sm border border-rift-teal/70 bg-rift-teal px-4 text-sm font-bold text-rift-ink transition hover:bg-rift-teal-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rift-gold"
            >
              Documentation Data Dragon <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </article>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
        <article className="overflow-hidden rounded-2xl border border-rift-line bg-rift-panel/80 p-4 shadow-lg shadow-black/30 sm:p-5">
          <h2 className="text-lg font-bold text-rift-gold">
            Autre piste · mini-carte
          </h2>
          <figure className="mt-4">
            <FailleMapIllustration variant="minimap" />
            <figcaption className="mt-3 text-sm leading-6 text-rift-muted">
              Une version schématique et épurée.
            </figcaption>
          </figure>
        </article>

        <article className="overflow-hidden rounded-2xl border border-rift-line bg-rift-panel/80 p-4 shadow-lg shadow-black/30 sm:p-5">
          <h2 className="text-lg font-bold text-rift-gold">
            Autre piste · carte originale
          </h2>
          <figure className="mt-4">
            <FailleMapIllustration variant="full" />
            <figcaption className="mt-3 text-sm leading-6 text-rift-muted">
              Illustration originale, sans lien avec le terrain réel.
            </figcaption>
          </figure>
        </article>
      </div>

    </main>
  );
}
