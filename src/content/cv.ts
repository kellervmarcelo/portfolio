import type { Lang } from "./types";

export interface CvFile {
  /** Caminho servido a partir de `public/`. */
  url: string;
  /** Nome do arquivo baixado (atributo `download`). */
  fileName: string;
}

const CV_PT: CvFile = {
  url: "/Marcelo-Keller-Vieira-CV-PT.pdf",
  fileName: "Marcelo-Keller-Vieira-CV-PT.pdf",
};

/**
 * CV por idioma.
 *
 * O CV em inglês do handoff está desatualizado e não é publicado. Até o novo
 * chegar, a versão EN baixa o CV em PT. Quando chegar: salvar como
 * `public/Marcelo-Keller-Vieira-CV-EN.pdf` e trocar a entrada `en` por
 * `{ url: "/Marcelo-Keller-Vieira-CV-EN.pdf", fileName: "Marcelo-Keller-Vieira-CV-EN.pdf" }`.
 */
export const CV: Record<Lang, CvFile> = {
  pt: CV_PT,
  en: CV_PT,
};
