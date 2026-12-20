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
        <footer className="border-t border-rift-line/70 bg-rift-bg/90 px-4 py-6 text-center text-xs leading-5 text-rift-muted sm:px-8">
          <p>
            FailleGuessr isn’t endorsed by Riot Games and doesn’t reflect the
            views or opinions of Riot Games or anyone officially involved in
            producing or managing Riot Games properties. Riot Games and all
            associated properties are trademarks or registered trademarks of
            Riot Games, Inc.
          </p>
          <p className="mt-1">
            Ce site utilise l’API publique de Riot Games et Data Dragon.
          </p>
        </footer>
      </body>
    </html>
  );
}
