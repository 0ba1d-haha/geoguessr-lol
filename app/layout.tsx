import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FailleGuessr",
  description: "Un jeu de localisation autour des parties de League of Legends.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <div className="flex-1">{children}</div>
        <footer className="border-t border-emerald-950/10 bg-white/70 px-4 py-6 text-center text-xs leading-5 text-slate-600 sm:px-8">
          <p>
            FailleGuessr n’est pas affilié à Riot Games et ne reflète pas les
            opinions de Riot Games ou des personnes officiellement impliquées.
            Riot Games et ses propriétés associées sont des marques de Riot
            Games, Inc.
          </p>
          <p className="mt-1">
            Ce site utilise l’API publique de Riot Games et Data Dragon.
          </p>
        </footer>
      </body>
    </html>
  );
}
