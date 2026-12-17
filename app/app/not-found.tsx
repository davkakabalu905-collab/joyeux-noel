"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import CardReveal from "@/components/CardReveal";
import { BASE_PATH } from "@/lib/config";

// Fallback SPA (GitHub Pages) : toute URL inconnue, par ex.
// /carte/ABC123/, arrive ici. Si l'URL correspond à une carte,
// on affiche l'expérience complète de révélation.
export default function NotFound() {
  const [carteId, setCarteId] = useState<string | null>(null);
  const [pret, setPret] = useState(false);

  useEffect(() => {
    const chemin = window.location.pathname.replace(BASE_PATH, "") || "/";
    const m = chemin.match(/^\/carte\/([A-Za-z0-9]{4,16})\/?$/);
    if (m) setCarteId(m[1].toUpperCase());
    setPret(true);
  }, []);

  if (!pret) return null;
  if (carteId) return <CardReveal carteId={carteId} />;

  return (
    <main className="scene page-404">
      <div>
        <p className="etoiles" style={{ fontSize: "2.4rem" }}>
          🎄
        </p>
        <h1>Page introuvable</h1>
        <p>Cette page n&apos;existe pas — mais la magie, elle, vous attend.</p>
        <Link href={BASE_PATH + "/"} className="btn">
          Retour à l&apos;accueil
        </Link>
      </div>
    </main>
  );
}
