"use client";

import { useI18n } from "@/lib/i18n";
import { jobs, ui } from "@/lib/data";
import ScrollTimeline from "./ui/scroll-timeline";
import { SectionHeading } from "./Reveal";

export default function Experience() {
  const { t } = useI18n();

  const milestones = jobs.map((j) => ({
    id: j.company,
    date: `${t(j.start)} — ${j.end ? t(j.end) : t(ui.experience.present)}`,
    content: (
      <article className="rounded-3xl border border-white/10 bg-surface/80 p-6 backdrop-blur md:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-2xl font-semibold tracking-tight text-ink">{j.company}</h3>
          {!j.end && (
            <span className="rounded-full bg-accent/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-accent">
              {t(ui.experience.present)}
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-ink/80">{t(j.role)}</p>
        <p className="mt-0.5 text-xs text-faint">{t(j.meta)}</p>
        <ul className="mt-5 space-y-2.5">
          {j.bullets.map((b, i) => (
            <li key={i} className="flex gap-3 text-pretty text-[15px] leading-relaxed text-muted">
              <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {t(b)}
            </li>
          ))}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {j.stack.map((s) => (
            <li key={s} className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[11px] text-muted">
              {s}
            </li>
          ))}
        </ul>
      </article>
    ),
  }));

  return (
    <section id="experience" className="relative px-6 py-32 md:py-44">
      <SectionHeading kicker={t(ui.experience.kicker)} title={t(ui.experience.title)} className="mx-auto mb-20 max-w-6xl" />
      <ScrollTimeline milestones={milestones} />
    </section>
  );
}
