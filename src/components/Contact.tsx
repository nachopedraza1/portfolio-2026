"use client";

import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { profile, ui } from "@/lib/data";
import Reveal from "./Reveal";
import { GithubIcon, LinkedinIcon, WhatsappIcon, YoutubeIcon } from "./icons";

export default function Contact() {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const glow = useTransform(scrollYProgress, [0, 1], [0.2, 1]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const socials = [
    { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: profile.links.github, label: "GitHub", Icon: GithubIcon },
    { href: profile.links.whatsapp, label: "WhatsApp", Icon: WhatsappIcon },
    { href: profile.links.youtube, label: "YouTube", Icon: YoutubeIcon },
  ];

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden px-6 pb-10 pt-32 md:pt-44">
      <motion.div
        style={{ opacity: glow }}
        className="pointer-events-none absolute bottom-[-30%] left-1/2 h-[60rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(143,128,255,0.35),rgba(90,216,255,0.08)_45%,transparent_70%)] blur-2xl"
      />
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-accent">
            <span className="h-px w-8 bg-accent/60" />
            {t(ui.contact.kicker)}
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="text-balance text-5xl font-semibold leading-[0.95] tracking-[-0.04em] text-ink md:text-[7.5rem]">
            {t(ui.contact.title)}
            <span className="font-serif font-normal italic text-gradient">{t(ui.contact.titleEm)}</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-8 max-w-xl text-pretty text-lg text-muted">{t(ui.contact.body)}</p>
        </Reveal>

        <Reveal delay={0.2} className="mt-12 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-base font-medium text-bg transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            {profile.email}
            <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <button
            onClick={copy}
            aria-label={t(ui.hero.ctaEmail)}
            className="grid h-14 w-14 place-items-center rounded-full border border-white/15 text-ink transition-colors hover:border-white/30 hover:bg-white/5"
          >
            {copied ? <Check className="h-5 w-5 text-emerald-300" /> : <Copy className="h-5 w-5" />}
          </button>
        </Reveal>

        <Reveal delay={0.25} className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-white/10 bg-surface/60 px-5 py-4 text-sm text-muted backdrop-blur transition-colors hover:border-white/25 hover:text-ink"
            >
              <span className="flex items-center gap-3">
                <Icon className="h-4 w-4" />
                {label}
              </span>
              <ArrowUpRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
          ))}
        </Reveal>

        <footer className="mt-28 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-faint sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Juan Pedraza · {t(ui.contact.footer)}</p>
          <p className="font-mono">Next.js · TypeScript · Tailwind · Framer Motion</p>
        </footer>
      </div>
    </section>
  );
}
