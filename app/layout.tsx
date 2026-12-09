import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FailleGuessr",
  description: "Un jeu de localisation autour des parties de League of Legends.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
