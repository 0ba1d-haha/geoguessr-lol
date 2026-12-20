"use client";

export default function PlayerError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col justify-center px-4 py-10 sm:px-8 sm:py-16">
      <section className="rounded-3xl border border-red-300 bg-red-50 p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-red-950">
          Une erreur inattendue est survenue
        </h1>
        <p className="mt-3 leading-7 text-red-900">
          Réessaie de charger le profil. Si le problème persiste, vérifie la
          configuration serveur et la disponibilité de Riot.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-5 min-h-11 rounded-xl bg-red-900 px-5 font-semibold text-white hover:bg-red-950"
        >
          Réessayer
        </button>
      </section>
    </main>
  );
}
