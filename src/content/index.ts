import raw from "./content.json";
import type { Content, Lang } from "./types";

// A anotação valida em tempo de compilação que o JSON segue o formato de `Content`.
const CONTENT: Record<Lang, Content> = raw;

export function getContent(lang: Lang): Content {
  return CONTENT[lang];
}

export { CV } from "./cv";
export { LANGS } from "./types";
export type * from "./types";
