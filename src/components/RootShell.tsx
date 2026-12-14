import type { ReactNode } from "react";
import type { Lang } from "@/content";
import { fontVariables } from "@/lib/fonts";

const HTML_LANG: Record<Lang, string> = {
  pt: "pt-BR",
  en: "en",
};

/** `<html>`/`<body>` comuns aos dois root layouts (PT em `/`, EN em `/en`). */
export function RootShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={HTML_LANG[lang]} className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
