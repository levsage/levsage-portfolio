import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";

type Props = {
  phrases: readonly string[];
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  /** how long a finished sentence stays on screen */
  pause?: number;
};

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Types each phrase out character by character, pauses, deletes it and moves
 * on to the next one. Falls back to a static first phrase for reduced motion.
 */
export function Typewriter({
  phrases,
  className,
  typingSpeed = 42,
  deletingSpeed = 20,
  pause = 2400,
}: Props) {
  const [reduce] = useState(prefersReducedMotion);
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(reduce ? phrases[0] : "");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce || phrases.length === 0) return;
    const full = phrases[index % phrases.length];
    let timer: number;

    if (!deleting && text === full) {
      // finished typing — hold, then start deleting
      timer = window.setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      // finished deleting — advance to the next phrase
      setDeleting(false);
      setIndex((i) => (i + 1) % phrases.length);
      return;
    } else {
      const next = deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1);
      // small natural variance while typing
      const jitter = deleting ? 0 : Math.random() * 40;
      timer = window.setTimeout(() => setText(next), (deleting ? deletingSpeed : typingSpeed) + jitter);
    }
    return () => window.clearTimeout(timer);
  }, [text, deleting, index, phrases, reduce, typingSpeed, deletingSpeed, pause]);

  return (
    <span className={cn("inline", className)} aria-label={phrases[0]} role="text">
      <span aria-hidden>{text}</span>
      {!reduce && (
        <span
          aria-hidden
          className="ml-1 inline-block h-[1em] w-[2px] translate-y-[0.12em] rounded-full bg-white animate-[blink_1.1s_steps(2,start)_infinite]"
        />
      )}
    </span>
  );
}
