"use client";

import { useI18n } from "@/lib/i18n";
import { testimonials, ui } from "@/lib/data";
import { SectionHeading } from "./Reveal";
import Reveal from "./Reveal";

export default function Testimonials() {
  const { t } = useI18n();
  const doubled = [...testimonials, ...testimonials];
  return (
    <section className="relative overflow-hidden py-32 md:py-40">
      <SectionHeading
        kicker={t(ui.testimonials.kicker)}
        title={t(ui.testimonials.title)}
        className="mx-auto mb-4 max-w-6xl px-6"
      />
      <Reveal className="mx-auto mb-14 max-w-6xl px-6">
        <p className="font-mono text-xs text-faint">{t(ui.testimonials.note)}</p>
      </Reveal>
      <div className="marquee-pause flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <ul className="animate-marquee flex shrink-0 gap-5 pr-5" style={{ ["--marquee-duration" as string]: "60s" }}>
          {doubled.map((q, i) => (
            <li
              key={i}
              aria-hidden={i >= testimonials.length}
              className="flex w-[22rem] shrink-0 flex-col justify-between rounded-3xl border border-white/10 bg-surface p-7 md:w-[28rem]"
            >
              <blockquote className="font-serif text-xl leading-snug text-ink md:text-2xl">“{q.quote}”</blockquote>
              <div className="mt-8 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-accent/30 to-accent-2/20 font-mono text-xs text-ink">
                  {q.name
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <div>
                  <p className="text-sm font-medium text-ink">{q.name}</p>
                  <p className="text-xs text-faint">{q.role}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
