import { stack } from "@/lib/data";

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <ul
        className={`flex shrink-0 items-center gap-3 pr-3 ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
        style={{ ["--marquee-duration" as string]: "55s" }}
      >
        {doubled.map((s, i) => (
          <li
            key={`${s}-${i}`}
            aria-hidden={i >= items.length}
            className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.02] px-5 py-2.5 font-mono text-sm text-muted transition-colors hover:border-accent/40 hover:text-ink"
          >
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function StackMarquee() {
  const half = Math.ceil(stack.length / 2);
  return (
    <section aria-label="Tech stack" className="marquee-pause relative space-y-3 border-y border-white/5 py-10">
      <Row items={stack.slice(0, half)} />
      <Row items={stack.slice(half)} reverse />
    </section>
  );
}
