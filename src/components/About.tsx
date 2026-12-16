"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { ui } from "@/lib/data";
import Reveal from "./Reveal";

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setVal(to);
      return;
    }
    const c = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to, reduce]);

  return (
    <span ref={ref} className="tabular-nums">
      {val}
      {suffix}
    </span>
  );
}

export default function About() {
  const { t } = useI18n();
  return (
    <section id="about" className="relative px-6 py-32 md:py-44">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Reveal>
            <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-accent">
              <span className="h-px w-8 bg-accent/60" />
              {t(ui.about.kicker)}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-ink md:text-6xl">
              {t(ui.about.title)}
              <span className="font-serif font-normal italic text-gradient">{t(ui.about.titleEm)}</span>
            </h2>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="lg:pt-14">
          <p className="text-pretty text-lg leading-relaxed text-muted">{t(ui.about.body)}</p>
        </Reveal>
      </div>

      <div className="mx-auto mt-20 grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-4">
        {ui.stats.map((s, i) => (
          <Reveal key={i} delay={i * 0.08} className="bg-bg p-6 md:p-8">
            <p className="text-5xl font-semibold tracking-tight text-ink md:text-6xl">
              <Counter to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-sm text-muted">{t(s.label)}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
