import type { Metadata } from "next";
import CardReveal from "@/components/CardReveal";

export const metadata: Metadata = {
  title: "Une carte de Noël vous attend — Étoile de Noël",
  description:
    "Ouvrez votre surprise de Noël : une carte personnalisée vous attend.",
  robots: { index: false },
};

export default function PageCarteLien() {
  return <CardReveal />;
}
