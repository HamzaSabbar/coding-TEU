import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TOUT EN UN | Préparation Bac Maths et Physique-Chimie",
  description:
    "Prépare ta rentrée Bac avec un accompagnement structuré en Maths et Physique-Chimie, des lives hebdomadaires, des exercices corrigés et un vrai suivi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
