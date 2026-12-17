export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://davkakabalu905-collab.github.io"
).replace(/\/+$/, "");

export const SITE_ORIGIN = SITE_URL + BASE_PATH;

export function withBase(path: string): string {
  return `${BASE_PATH}${path}`;
}
