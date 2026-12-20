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
      <label htmlFor="riot-id" className="text-sm font-semibold text-rift-paper">
        Ton Riot ID
      </label>
      <p className="-mt-2 text-sm text-rift-muted">Au format pseudo#tag</p>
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
          className="min-h-12 min-w-0 flex-1 rounded-sm border border-rift-line bg-rift-bg px-4 text-base text-rift-paper shadow-inner shadow-black/20 outline-none transition placeholder:text-rift-muted/70 focus-visible:border-rift-gold focus-visible:ring-2 focus-visible:ring-rift-gold/40"
        />
        <button
          type="submit"
          className="min-h-12 rounded-sm border border-rift-teal/70 bg-rift-teal px-6 font-bold text-rift-ink shadow-[0_0_22px_rgba(10,200,185,0.16)] transition hover:bg-rift-teal-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rift-gold"
        >
          Charger mes parties
        </button>
      </div>
      <p
        id="riot-id-error"
        role="alert"
        className={`min-h-5 text-sm text-rift-danger ${error ? "" : "sr-only"}`}
      >
        {error}
      </p>
      <p className="text-sm leading-6 text-rift-muted">
        Les parties sont chargées depuis l’API Riot. La clé reste côté serveur.
      </p>
    </form>
  );
}
