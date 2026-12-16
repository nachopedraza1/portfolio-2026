"use client";

// Adapted from "Scroll animated timeline" by ibrandify (21st.dev/@ibrandify/components/scroll-timeline):
// a centre line that draws on scroll, with cards that light up as the line reaches them.
import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";

export type Milestone = {
  id: string;
  date: string;
  content: React.ReactNode;
};

export default function ScrollTimeline({ milestones }: { milestones: Milestone[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start 60%", "end 60%"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  const [progress, setProgress] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", setProgress);

  return (
    <div ref={containerRef} className="relative mx-auto w-full max-w-5xl">
      <div className="absolute bottom-0 left-4 top-0 w-px -translate-x-1/2 bg-white/10 md:left-1/2" />
      <motion.div
        className="absolute left-4 top-0 h-full w-px origin-top -translate-x-1/2 bg-gradient-to-b from-accent via-accent to-accent-2 md:left-1/2"
        style={{ scaleY: line }}
      />

      <div className="relative z-10 flex flex-col gap-16 md:gap-24">
        {milestones.map((m, index) => {
          const threshold = index / (milestones.length - 1 || 1);
          const active = progress >= threshold - 0.04;
          const even = index % 2 === 0;
          return (
            <div key={m.id} className={`relative flex w-full flex-col items-start md:flex-row ${even ? "" : "md:flex-row-reverse"}`}>
              <div
                className={`absolute left-4 top-0 z-20 mt-1.5 h-4 w-4 -translate-x-1/2 rounded-full border-2 transition-all duration-500 md:left-1/2 ${
                  active
                    ? "scale-125 border-accent bg-bg shadow-[0_0_0_6px_rgba(143,128,255,0.15),0_0_24px_rgba(143,128,255,0.6)]"
                    : "border-white/20 bg-surface-2"
                }`}
              />
              <div
                className={`hidden w-1/2 pt-0.5 md:block ${even ? "pr-12 text-right" : "pl-12 text-left"} font-mono text-sm tracking-wide transition-colors duration-500 ${
                  active ? "text-ink" : "text-faint"
                }`}
              >
                {m.date}
              </div>
              <div
                className={`w-full pl-12 transition-all duration-700 ease-out md:w-1/2 ${even ? "md:pl-12" : "md:pl-0 md:pr-12"} ${
                  active ? "translate-y-0 opacity-100" : "translate-y-8 opacity-30"
                }`}
              >
                <p className="mb-3 font-mono text-xs tracking-wide text-faint md:hidden">{m.date}</p>
                {m.content}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
