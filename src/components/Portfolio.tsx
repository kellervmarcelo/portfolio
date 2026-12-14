import { getContent, type Lang } from "@/content";

/**
 * Página completa do portfólio para um idioma.
 * Fase 0: só confere fontes e tokens; as seções entram na Fase 1.
 */
export function Portfolio({ lang }: { lang: Lang }) {
  const c = getContent(lang);

  return (
    <div className="min-h-screen bg-bg p-10 font-sans text-[17px] leading-[1.6] text-ink">
      <h1 className="font-serif text-[124px] leading-[.98] font-light tracking-[-.03em]">
        Marcelo Keller Vieira
      </h1>
      <p className="mt-7 text-[20px] text-ink-2">{c.role}</p>
      <p className="mt-1.5 font-serif text-[46px] font-light">
        {c.flipPre} <em className="text-accent">{c.flip[0]?.t}</em>
      </p>
      <p className="mt-10 max-w-[31em] text-[18px] text-ink-2">{c.heroLine}</p>
      <p className="mt-6 font-mono text-[13px] text-muted">{c.jobs[1]?.period}</p>
    </div>
  );
}
