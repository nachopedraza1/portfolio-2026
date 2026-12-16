"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Copy } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { profile, ui } from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "./icons";

const ease = [0.22, 1, 0.36, 1] as const;

function SplitWord({ word, delay, className }: { word: string; delay: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className={`inline-flex overflow-hidden pb-[0.08em] ${className ?? ""}`} aria-hidden>
      {word.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={reduce ? false : { y: "110%", rotate: 8 }}
          animate={{ y: "0%", rotate: 0 }}
          transition={{ duration: 1, delay: delay + i * 0.045, ease }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const { t } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  const mx = useMotionValue(50);
  const my = useMotionValue(40);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${sx}% ${sy}%, rgba(143,128,255,0.14), transparent 65%)`;

  const onMove = (e: React.MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 100);
    my.set(((e.clientY - r.top) / r.height) * 100);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={onMove}
      className="relative flex min-h-[100svh] items-center overflow-hidden px-6 pb-24 pt-32"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
        <div className="animate-aurora absolute -left-[10%] top-[-20%] h-[60vh] w-[60vw] rounded-full bg-accent/25 blur-[120px]" />
        <div
          className="animate-aurora absolute -right-[10%] top-[10%] h-[50vh] w-[45vw] rounded-full bg-accent-2/15 blur-[120px]"
          style={{ animationDelay: "-7s" }}
        />
        <motion.div className="absolute inset-0" style={{ background: spotlight }} />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <motion.div style={{ y, opacity, scale }} className="relative mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          className="mb-8 flex flex-wrap items-center gap-4"
        >
          <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-white/10 ring-offset-4 ring-offset-bg">
            <Image src="/img/profile.png" alt="Juan Pedraza" fill sizes="56px" className="object-cover" priority />
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {t(ui.hero.status)}
          </span>
          <span className="font-mono text-xs text-faint">{t(profile.location)}</span>
        </motion.div>

        <h1 className="text-[17vw] font-semibold leading-[0.88] tracking-[-0.05em] text-ink sm:text-[13vw] lg:text-[10.5rem]">
          <span className="sr-only">Juan Pedraza — Full Stack Developer</span>
          <SplitWord word="Juan" delay={0.25} />
          <br />
          <SplitWord word="Pedraza" delay={0.45} className="text-gradient" />
        </h1>

        <div className="mt-10 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease }}
            className="max-w-xl"
          >
            <p className="font-serif text-3xl italic text-ink md:text-4xl">{t(ui.hero.role)}</p>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted">{t(ui.hero.lead)}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.05, ease }}
            className="flex flex-wrap items-center gap-3"
          >
            <a
              href="#barberapp"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-bg transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              {t(ui.hero.ctaWork)}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-ink transition-colors hover:border-white/30 hover:bg-white/5"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
              {copied ? t(ui.hero.copied) : t(ui.hero.ctaEmail)}
            </button>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid h-12 w-12 place-items-center rounded-full border border-white/15 text-muted transition-colors hover:border-white/30 hover:text-ink"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid h-12 w-12 place-items-center rounded-full border border-white/15 text-muted transition-colors hover:border-white/30 hover:text-ink"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-faint"
      >
        {t(ui.hero.scroll)}
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
