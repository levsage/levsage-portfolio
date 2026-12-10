import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Artwork } from "@/data";
import { cn } from "@/utils/cn";
import { ChevronLeft, ChevronRight, CloseIcon } from "./ui";

type Props = {
  items: (Artwork & { collection: string })[];
  index: number | null;
  onClose: () => void;
  onChange: (next: number) => void;
};

export function Lightbox({ items, index, onClose, onChange }: Props) {
  const open = index !== null;
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  // Keyboard navigation + body scroll lock.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange((index! + 1) % items.length);
      if (e.key === "ArrowLeft") onChange((index! - 1 + items.length) % items.length);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, index, items.length, onClose, onChange]);

  if (!open) return null;
  const item = items[index!];
  const loaded = loadedSrc === item.src;

  // Portal to <body> so no animated/transformed ancestor can trap the fixed overlay.
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.collection} artwork`}
      className="animate-fade-in fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl sm:p-10"
      onClick={onClose}
    >
      {/* Top bar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-5 sm:p-7">
        <div className="pointer-events-auto">
          <p className="font-mono text-[0.68rem] tracking-[0.28em] text-zinc-500 uppercase">{item.collection}</p>
          <p className="mt-1 text-sm text-zinc-300">
            {String(index! + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white transition-colors hover:border-white/50"
        >
          <CloseIcon />
        </button>
      </div>

      {/* Image */}
      <figure
        className="relative flex max-h-full max-w-full items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {!loaded && (
          <span className="absolute h-10 w-10 animate-spin rounded-full border-2 border-white/15 border-t-white/80" />
        )}
        <img
          key={index}
          ref={(el) => {
            if (el?.complete && el.naturalWidth > 0 && !loaded) setLoadedSrc(item.src);
          }}
          src={item.src}
          alt={item.alt}
          onLoad={() => setLoadedSrc(item.src)}
          className={cn(
            "max-h-[80vh] max-w-[92vw] rounded-2xl object-contain shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] transition-opacity duration-500 sm:max-h-[82vh] sm:max-w-[86vw]",
            loaded ? "opacity-100" : "opacity-0"
          )}
        />
      </figure>

      {/* Prev / next */}
      {items.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index! - 1 + items.length) % items.length);
            }}
            className="absolute bottom-5 left-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white transition-colors hover:border-white/50 sm:top-1/2 sm:bottom-auto sm:left-6 sm:-translate-y-1/2"
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              onChange((index! + 1) % items.length);
            }}
            className="absolute right-5 bottom-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white transition-colors hover:border-white/50 sm:top-1/2 sm:right-6 sm:bottom-auto sm:-translate-y-1/2"
          >
            <ChevronRight />
          </button>
        </>
      )}
    </div>,
    document.body
  );
}
