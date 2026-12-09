// From Uiverse.io by dexter-st - https://uiverse.io/dexter-st/bright-lizard-8
// MIT License, Copyright (c) dexter-st
//
// Adapted to React + this project's conventions. The look, animations and
// behaviour are unchanged — class names are `ai-` scoped (see index.css)
// so they can't collide with existing styles.

const WORD = "Loading...";

type PreloaderProps = {
  /** True once assets are ready — the overlay fades out. */
  leaving?: boolean;
  /** 0–100 preload progress shown under the ring. */
  progress?: number;
};

export function Preloader({ leaving = false, progress = 0 }: PreloaderProps) {
  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-ink transition-opacity duration-700 ease-out ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="ai-loader-wrap" role="status" aria-label="Loading website">
        {WORD.split("").map((ch, i) => (
          <span key={i} className="ai-loader-letter" aria-hidden="true">
            {ch}
          </span>
        ))}
        <div className="ai-loader-ring" aria-hidden="true" />
        {/* Progress sits inside the ring, right under "Loading..." */}
        <span
          aria-hidden="true"
          className="absolute top-[62%] left-1/2 z-[1] -translate-x-1/2 pl-[0.35em] font-mono text-[0.65rem] tracking-[0.35em] text-zinc-400"
        >
          {progress}%
        </span>
      </div>
    </div>
  );
}
