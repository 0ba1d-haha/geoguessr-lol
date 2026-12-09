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
          l’invocateur.
        </p>

        <div className="mt-8 max-w-xl">
          <RiotIdForm />
        </div>
      </section>
    </main>
  );
}
