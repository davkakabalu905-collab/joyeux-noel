export type CategoryId = "amour" | "parents" | "amis" | "collegues";

export type Category = {
  id: CategoryId;
  label: string;
  target: string;
  image: string;
  alt: string;
  message: string;
};

export const CATEGORIES: Category[] = [
  {
    id: "amour",
    label: "Amour",
    target: "Pour ta moitié",
    image: "/images/amour.webp",
    alt: "Un couple échangeant un cadeau de Noël",
    message:
      "Mon amour, à toi qui illumines chacun de mes jours : en cette fête de Noël et à l'aube de la nouvelle année 2027, je veux que tu saches que le plus beau des cadeaux, c'est toi. Joyeux Noël et Bonne Année 2027, mon cœur.",
  },
  {
    id: "parents",
    label: "Parents",
    target: "Pour papa et maman",
    image: "/images/parents.webp",
    alt: "Des parents souriants devant le sapin de Noël",
    message:
      "Chers Papa et Maman, rien de ce que je suis ne serait possible sans vous. Recevez tout l'amour que vous m'avez donné depuis toujours. Joyeux Noël et Bonne Année 2027 à vous deux, que la paix, la santé et la joie ne vous quittent jamais.",
  },
  {
    id: "amis",
    label: "Amis",
    target: "Pour tes amis et proches",
    image: "/images/amis.webp",
    alt: "Un groupe d'amis en fête pour Noël",
    message:
      "À toi, complice de toutes mes joies : que ce Noël et cette nouvelle année 2027 t'apportent la santé, la réussite et des rires sans fin. Joyeux Noël et Bonne Année 2027 à toi et à toute ta famille !",
  },
  {
    id: "collegues",
    label: "Collègues",
    target: "Pour tes collègues et partenaires",
    image: "/images/collegues.webp",
    alt: "Des collègues partageant un moment festif au bureau",
    message:
      "Chère collaboratrice, cher collaborateur, cette année de travail partagé mérite une pause chaleureuse. Je te souhaite un Joyeux Noël et une très Bonne Année 2027 remplie de sérénité et de belles réussites communes.",
  },
];

export function getCategory(id: string | null | undefined): Category {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
}
