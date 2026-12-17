import type { Metadata } from "next";
import { Suspense } from "react";
import Workflow from "@/components/Workflow";

export const metadata: Metadata = {
  title: "Créer ma carte — LUBUM NOËL",
  description:
    "Choisissez une catégorie, personnalisez votre message et partagez votre carte de Noël en un lien unique.",
};

export default function PageCreer() {
  return (
    <Suspense
      fallback={<div className="chargement">Préparation de votre carte…</div>}
    >
      <Workflow />
    </Suspense>
  );
}
