"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { barberTech, gallery, profile, ui } from "@/lib/data";
import { ContainerScroll } from "./ui/container-scroll-animation";
import Reveal from "./Reveal";

function HorizontalGallery() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const raw = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const x = useSpring(raw, { stiffness: 120, damping: 30, mass: 0.4 });
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={sectionRef} className="relative" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto mb-10 flex w-full max-w-6xl items-end justify-between gap-6 px-6">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-accent">{t(ui.barberapp.galleryKicker)}</p>
            <h3 className="text-3xl font-semibold tracking-tight text-ink md:text-5xl">{t(ui.barberapp.galleryTitle)}</h3>
          </div>
          <div className="hidden h-px w-40 overflow-hidden rounded bg-white/10 md:block">
            <motion.div className="h-full bg-gradient-to-r from-accent to-accent-2" style={{ width: bar }} />
          </div>
        </div>
        <motion.div ref={trackRef} style={{ x }} className="flex w-max gap-6 px-6 md:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]">
          {gallery.map((g, i) => (
            <figure
              key={g.src}
              className="group relative w-[82vw] shrink-0 overflow-hidden rounded-3xl border border-white/10 bg-surface sm:w-[64vw] lg:w-[52vw]"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={g.src}
                  alt={t(g.title)}
                  fill
                  sizes="(max-width: 640px) 82vw, (max-width: 1024px) 64vw, 52vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-4">
                <span className="text-sm font-medium text-ink">{t(g.title)}</span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-faint">
                  {String(i + 1).padStart(2, "0")} · {t(g.tag)}
                </span>
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default function BarberApp() {
  const { t } = useI18n();
  return (
    <section id="barberapp" className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-40 mx-auto h-[40rem] max-w-4xl rounded-full bg-accent/10 blur-[140px]" />
      <ContainerScroll
        titleComponent={
          <div className="px-4">
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.25em] text-accent">{t(ui.barberapp.kicker)}</p>
            <h2 className="text-6xl font-semibold tracking-[-0.04em] text-ink md:text-[8rem] md:leading-none">
              Barber<span className="font-serif font-normal italic text-gradient">App</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted">{t(ui.barberapp.sub)}</p>
            <a
              href={profile.links.barberapp}
              target="_blank"
              rel="noreferrer"
              className="group mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-ink transition-colors hover:border-white/30 hover:bg-white/5"
            >
              {t(ui.barberapp.visit)}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <div className="h-16 md:h-24" />
          </div>
        }
      >
        <Image
          src="/img/barberapp/01_admin_dashboard.jpg"
          alt="BarberApp dashboard"
          fill
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="object-cover object-bottom"
        />
      </ContainerScroll>

      <div className="mx-auto max-w-6xl px-6 pb-24">
        <Reveal>
          <p className="mb-8 font-mono text-xs uppercase tracking-[0.25em] text-accent">{t(ui.barberapp.techTitle)}</p>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-6">
          {barberTech.map((f, i) => (
            <Reveal
              key={i}
              delay={i * 0.06}
              className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-surface p-7 transition-colors hover:border-accent/40 ${
                i < 2 ? "md:col-span-3" : "md:col-span-2"
              }`}
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/0 blur-3xl transition-colors duration-500 group-hover:bg-accent/20" />
              <span className="font-mono text-xs text-faint">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-ink">{t(f.title)}</h3>
              <p className="mt-3 text-pretty leading-relaxed text-muted">{t(f.body)}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <HorizontalGallery />
    </section>
  );
}
