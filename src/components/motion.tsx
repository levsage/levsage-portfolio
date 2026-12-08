import { useEffect, useRef, useState, type CSSProperties, type ElementType } from "react";
import { cn } from "@/utils/cn";

/* ------------------------------------------------------------------ */
/* Shared: run `cb` once the element enters the viewport               */
/* ------------------------------------------------------------------ */

function useInView<T extends HTMLElement>(enabled = true, threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(!enabled);

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [enabled, threshold]);

  return { ref, inView };
}

/* ------------------------------------------------------------------ */
/* Words — splits text and reveals it word by word                     */
/* ------------------------------------------------------------------ */

type WordsProps = {
  text: string;
  as?: ElementType;
  className?: string;
  /** class applied to every word (e.g. "text-glow") */
  wordClassName?: string;
  /** base delay in ms */
  delay?: number;
  /** stagger between words in ms */
  step?: number;
  /** animate on mount instead of when scrolled into view */
  immediate?: boolean;
};

export function Words({
  text,
  as: Tag = "span",
  className,
  wordClassName,
  delay = 0,
  step = 80,
  immediate = false,
}: WordsProps) {
  const { ref, inView } = useInView<HTMLElement>(!immediate);
  const words = text.split(" ");

  return (
    <Tag ref={ref} className={cn("words", inView && "is-in", className)}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden>
          <span
            className={cn("word", wordClassName)}
            style={{ "--d": `${delay + i * step}ms` } as CSSProperties}
          >
            {w}
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* CountUp — animates a number from 0 when it scrolls into view        */
/* ------------------------------------------------------------------ */

type CountUpProps = {
  value: number;
  /** text glued to the number, e.g. "k" */
  unit?: string;
  duration?: number;
  className?: string;
};

export function CountUp({ value, unit = "", duration = 1700, className }: CountUpProps) {
  const { ref, inView } = useInView<HTMLSpanElement>(true, 0.4);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(value);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 4); // ease-out quart
      setN(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {n}
      {unit}
    </span>
  );
}
