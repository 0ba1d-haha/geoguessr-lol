"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { formatRiotId, parseRiotId } from "@/lib/riot-id";

export default function RiotIdForm() {
  const router = useRouter();
  const [riotId, setRiotId] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsedRiotId = parseRiotId(riotId.trim());

    if (!parsedRiotId) {
      setError("Saisis ton Riot ID au format pseudo#tag.");
      return;
    }

    setError("");
    router.push(
      `/joueur/${encodeURIComponent(formatRiotId(parsedRiotId))}`,
    );
  }

  return (
    <form className="flex flex-col gap-3" onSubmit={handleSubmit} noValidate>
      <label htmlFor="riot-id" className="text-sm font-semibold text-slate-800">
        Ton Riot ID
      </label>
      <p className="text-sm text-slate-600">Format attendu : pseudo#tag</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="riot-id"
          name="riotId"
          type="text"
          required
          autoComplete="username"
          placeholder="Ex. Joueur#EUW"
          value={riotId}
          onChange={(event) => {
            setRiotId(event.target.value);
            if (error) setError("");
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "riot-id-error" : undefined}
          className="min-h-12 min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-950 outline-none transition focus-visible:border-emerald-700 focus-visible:ring-2 focus-visible:ring-emerald-700"
        />
        <button
          type="submit"
          className="min-h-12 rounded-xl bg-emerald-800 px-6 font-semibold text-white transition hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
        >
          Continuer
        </button>
      </div>
      <p
        id="riot-id-error"
        role="alert"
        className={`min-h-5 text-sm text-red-700 ${error ? "" : "sr-only"}`}
      >
        {error}
      </p>
      <p className="text-sm text-slate-500">
        Les parties récentes de la Faille seront chargées depuis l’API officielle
        de Riot. Ta clé API reste sur le serveur et n’est jamais demandée ici.
      </p>
    </form>
  );
}
