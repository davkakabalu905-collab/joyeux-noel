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
      "Mon amour, à toi qui illumines chacun de mes jours : en cette fête de Noël, je veux que tu saches que le plus beau des cadeaux, c'est toi. Que cette soirée nous apporte autant de bonheur que tu m'en donnes chaque jour. Joyeux Noël, mon cœur.",
  },
  {
    id: "parents",
    label: "Parents",
    target: "Pour papa et maman",
    image: "/images/parents.webp",
    alt: "Des parents souriants devant le sapin de Noël",
    message:
      "Chers Papa et Maman, rien de ce que je suis ne serait possible sans vous. En cette fête de Noël, recevez tout l'amour que vous m'avez donné depuis toujours. Joyeux Noël à vous deux, et que la paix, la santé et la joie ne vous quittent jamais.",
  },
  {
    id: "amis",
    label: "Amis",
    target: "Pour tes amis et proches",
    image: "/images/amis.webp",
    alt: "Un groupe d'amis en fête pour Noël",
    message:
      "À toi, complice de toutes mes joies : que cette Noël t'apporte la santé, la réussite et des rires sans fin. Les fêtes brillent plus fort quand on les célèbre ensemble. Joyeux Noël à toi et à toute ta famille !",
  },
  {
    id: "collegues",
    label: "Collègues",
    target: "Pour tes collègues et partenaires",
    image: "/images/collegues.webp",
    alt: "Des collègues partageant un moment festif au bureau",
    message:
      "Chère collaboratrice, cher collaborateur, cette année de travail partagé mérite une pause chaleureuse. Je te souhaite un Joyeux Noël rempli de sérénité, entouré de ceux que tu aimes, et une nouvelle année pleine de belles réussites communes.",
  },
];

export function getCategory(id: string | null | undefined): Category {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
}
