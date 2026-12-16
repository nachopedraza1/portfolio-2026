"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { projects, ui } from "@/lib/data";
import Reveal, { SectionHeading } from "./Reveal";

function TiltCard({ p, index }: { p: (typeof projects)[number]; index: number }) {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 });

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <Reveal delay={(index % 2) * 0.08} className={index % 2 === 1 ? "md:mt-20" : ""}>
      <motion.a
        href={p.url}
        target="_blank"
        rel="noreferrer"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
        className="group block"
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-surface">
          <Image
            src={p.img}
            alt={p.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />
          <span className="absolute right-4 top-4 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-ink text-bg opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <h3 className="text-xl font-semibold tracking-tight text-ink">{p.title}</h3>
            <p className="mt-1.5 max-w-md text-pretty text-sm leading-relaxed text-muted">{t(p.body)}</p>
          </div>
          <span className="shrink-0 font-mono text-xs text-faint">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <li key={s} className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[11px] text-muted">
              {s}
            </li>
          ))}
        </ul>
      </motion.a>
    </Reveal>
  );
}

export default function Projects() {
  const { t } = useI18n();
  return (
    <section id="work" className="relative px-6 py-32 md:py-44">
      <SectionHeading kicker={t(ui.projects.kicker)} title={t(ui.projects.title)} className="mx-auto mb-20 max-w-6xl" />
      <div className="mx-auto grid max-w-6xl gap-x-10 gap-y-16 md:grid-cols-2">
        {projects.map((p, i) => (
          <TiltCard key={p.title} p={p} index={i} />
        ))}
      </div>
    </section>
  );
}
