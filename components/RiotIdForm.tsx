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
    <form className="mt-5 flex flex-col gap-3" onSubmit={handleSubmit} noValidate>
      <label htmlFor="riot-id" className="text-sm font-semibold text-slate-800">
        Ton Riot ID
      </label>
      <p className="-mt-2 text-sm text-slate-600">Au format pseudo#tag</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="riot-id"
          name="riotId"
          type="text"
          required
          autoComplete="username"
          placeholder="Joueur#EUW"
          value={riotId}
          onChange={(event) => {
            setRiotId(event.target.value);
            if (error) setError("");
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "riot-id-error" : undefined}
          className="min-h-12 min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-950 shadow-sm outline-none transition placeholder:text-slate-400 focus-visible:border-emerald-700 focus-visible:ring-2 focus-visible:ring-emerald-700"
        />
        <button
          type="submit"
          className="min-h-12 rounded-xl bg-emerald-800 px-6 font-semibold text-white shadow-sm transition hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
        >
          Charger mes parties
        </button>
      </div>
      <p
        id="riot-id-error"
        role="alert"
        className={`min-h-5 text-sm text-red-700 ${error ? "" : "sr-only"}`}
      >
        {error}
      </p>
      <p className="text-sm leading-6 text-slate-500">
        Les parties sont chargées depuis l’API Riot. La clé reste côté serveur.
      </p>
    </form>
  );
}
