import type { CategoryId } from "./messages";

export type CardData = {
  category: CategoryId;
  from: string;
  to: string;
  message: string;
};

type StoredCard = CardData & {
  id: string;
  expiresAt: number;
};

const STORAGE_KEY = "lubum-cartes";
const TWO_WEEKS_MS = 14 * 24 * 60 * 60 * 1000;

/** Mode 100 % local (sans base de données) */
export const dbEnabled = false;

export function newCardId(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  let id = "";
  for (const b of bytes) id += alphabet[b % alphabet.length];
  return id;
}

function readStoredCards(): StoredCard[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredCard[];
    if (!Array.isArray(parsed)) return [];
    const now = Date.now();
    const valid = parsed.filter(
      (c) => typeof c.expiresAt === "number" && c.expiresAt > now
    );
    if (valid.length !== parsed.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(valid));
    }
    return valid;
  } catch {
    return [];
  }
}

function saveCardLocally(data: CardData): string {
  const id = newCardId();
  if (typeof window === "undefined") return id;
  try {
    const cards = readStoredCards();
    cards.push({
      ...data,
      id,
      expiresAt: Date.now() + TWO_WEEKS_MS,
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  } catch {}
  return id;
}

/* ---------- Mode "lien" + localStorage (2 semaines) ---------- */

const CAT_TO_CODE: Record<CategoryId, string> = {
  amour: "a",
  parents: "p",
  amis: "m",
  collegues: "c",
};

const CODE_TO_CAT: Record<string, CategoryId> = {
  a: "amour",
  p: "parents",
  m: "amis",
  c: "collegues",
};

function encodeCard(data: CardData): string {
  const compact = [
    CAT_TO_CODE[data.category] ?? "a",
    data.from,
    data.to,
    data.message,
  ];
  const json = JSON.stringify(compact);
  const b64 = btoa(unescape(encodeURIComponent(json)));
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeCard(payload: string): CardData | null {
  try {
    let b64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    const json = decodeURIComponent(escape(atob(b64)));
    const raw = JSON.parse(json);
    if (Array.isArray(raw) && raw.length >= 4) {
      const category = CODE_TO_CAT[String(raw[0])] ?? "amour";
      return {
        category,
        from: String(raw[1]),
        to: String(raw[2]),
        message: String(raw[3]),
      };
    }
    if (
      typeof raw.category !== "string" ||
      typeof raw.from !== "string" ||
      typeof raw.to !== "string" ||
      typeof raw.message !== "string"
    )
      return null;
    return raw as CardData;
  } catch {
    return null;
  }
}

export function buildLink(data: CardData): string {
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const payload = encodeCard(data);
  saveCardLocally(data);
  return `${origin}${base}/carte/lien/?d=${payload}`;
}

export async function createCard(data: CardData): Promise<string> {
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  try {
    const res = await fetch(`${base}/api/cards`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      const json = (await res.json()) as { id?: string };
      if (json.id) {
        saveCardLocally(data);
        return `${origin}${base}/carte/lien/?id=${json.id}`;
      }
    }
  } catch {}
  return buildLink(data);
}

export async function getCardByShortId(id: string): Promise<CardData | null> {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  try {
    const res = await fetch(`${base}/api/cards?id=${encodeURIComponent(id)}`);
    if (res.ok) {
      const data = (await res.json()) as CardData;
      if (data && data.from && data.to && data.message) return data;
    }
  } catch {}
  return getCard(id);
}

export async function getCard(id: string): Promise<CardData | null> {
  const found = readStoredCards().find((c) => c.id === id);
  if (!found) return null;
  return {
    category: found.category,
    from: found.from,
    to: found.to,
    message: found.message,
  };
}

export function getCardFromQuery(payload: string | null): CardData | null {
  if (!payload) return null;
  return decodeCard(payload);
}
