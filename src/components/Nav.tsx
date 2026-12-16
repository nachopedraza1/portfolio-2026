"use client";

import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useState } from "react";
import { Download } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { profile, ui } from "@/lib/data";

export default function Nav() {
  const { t, lang, setLang } = useI18n();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  const links = [
    { href: "#barberapp", label: t(ui.nav.barberapp) },
    { href: "#experience", label: t(ui.nav.experience) },
    { href: "#work", label: t(ui.nav.work) },
    { href: "#contact", label: t(ui.nav.contact) },
  ];

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-accent to-accent-2"
        style={{ scaleX: progress }}
      />
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-4 z-40 flex justify-center px-4"
      >
        <nav
          className={`flex w-full max-w-5xl items-center justify-between gap-4 rounded-full border px-3 py-2 transition-all duration-500 ${
            scrolled ? "border-white/10 bg-bg/70 shadow-2xl shadow-black/40 backdrop-blur-xl" : "border-transparent bg-transparent"
          }`}
        >
          <a href="#top" className="flex items-center gap-2 pl-2 text-sm font-semibold tracking-tight text-ink">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-2 font-mono text-[11px] font-bold text-bg">
              JP
            </span>
            <span className="hidden sm:inline">Juan Pedraza</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-4 py-2 text-sm text-muted transition-colors hover:bg-white/5 hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className="flex rounded-full border border-white/10 p-0.5 font-mono text-[11px]" role="group" aria-label="Idioma / Language">
              {(["es", "en"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`relative rounded-full px-2.5 py-1 uppercase transition-colors ${lang === l ? "text-bg" : "text-muted hover:text-ink"}`}
                >
                  {lang === l && (
                    <motion.span layoutId="lang-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                  )}
                  <span className="relative">{l}</span>
                </button>
              ))}
            </div>
            <a
              href={t(profile.cv)}
              download
              className="flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-bg transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">{t(ui.nav.cv)}</span>
              <span className="sm:hidden">CV</span>
            </a>
          </div>
        </nav>
      </motion.header>
    </>
  );
}
