import { useEffect, useRef, useState } from "react";
import { cn } from "@/utils/cn";
import { links, profile, type ContactLink } from "@/data";
import { Avatar, CheckIcon, CloseIcon, CopyIcon, ExternalIcon } from "./ui";
import { LinkIcon, type CopyFn } from "./ContactSection";

export type Page = "info" | "work";

const TABS: { id: Page; label: string }[] = [
  { id: "info", label: "Info" },
  { id: "work", label: "Work" },
];

const EASE = "ease-[cubic-bezier(0.16,1,0.3,1)]";

type NavProps = {
  page: Page;
  onNavigate: (page: Page) => void;
  onCopy: CopyFn;
};

export function Nav({ page, onNavigate, onCopy }: NavProps) {
  const [compact, setCompact] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const contactRef = useRef<HTMLDivElement>(null);

  // Shrink the bar while scrolling down, restore it when scrolling up / near the top.
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - last;
        if (y < 48) setCompact(false);
        else if (delta > 4) setCompact(true);
        else if (delta < -4) setCompact(false);
        last = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Collapse the profile card when the bar minimises.
  useEffect(() => {
    if (compact) setContactOpen(false);
  }, [compact]);

  // Close contact card on outside click / escape.
  useEffect(() => {
    if (!contactOpen) return;
    const onDown = (e: PointerEvent) => {
      if (contactRef.current && !contactRef.current.contains(e.target as Node)) setContactOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setContactOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [contactOpen]);

  // Indicator position: tabs are equal width, so the centre of tab `i` is a pure
  // percentage of the track — it stays correct while the pill animates between sizes.
  const pad = compact ? 4 : 6;
  const activeIndex = Math.max(0, TABS.findIndex((t) => t.id === page));
  const indicatorLeft = `calc(${pad}px + (100% - ${pad * 2}px) * ${(2 * activeIndex + 1) / (TABS.length * 2)})`;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between px-4 transition-[padding] duration-500 sm:px-8",
          EASE,
          compact ? "pt-3" : "pt-5 sm:pt-6"
        )}
      >
        {/* ---------------------------------------------------------- */}
        {/* Info / Work pill                                            */}
        {/* ---------------------------------------------------------- */}
        <nav aria-label="Primary" className="pointer-events-auto">
          <div
            className={cn(
              "relative flex items-center rounded-full border border-white/10 bg-black/55 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-[padding] duration-500",
              EASE,
              compact ? "p-1" : "p-1.5"
            )}
          >
            {/* Glowing indicator above the active tab */}
            <span
              aria-hidden
              className={cn(
                "absolute -top-px h-[3px] -translate-x-1/2 rounded-full bg-white transition-[left,width] duration-500",
                EASE,
                "shadow-[0_0_18px_4px_rgba(255,255,255,0.55),0_6px_30px_6px_rgba(255,255,255,0.18)]",
                compact ? "w-8" : "w-12"
              )}
              style={{ left: indicatorLeft }}
            />
            {/* Soft light spill under the indicator */}
            <span
              aria-hidden
              className={cn(
                "pointer-events-none absolute top-0 h-16 w-28 -translate-x-1/2 -translate-y-[40%] rounded-full bg-white/10 blur-2xl transition-[left] duration-500",
                EASE
              )}
              style={{ left: indicatorLeft }}
            />

            {TABS.map((tab) => {
              const active = tab.id === page;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onNavigate(tab.id)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative z-10 rounded-full font-medium transition-[width,padding,font-size,color,background-color] duration-500",
                    EASE,
                    compact
                      ? "w-[3.85rem] py-1.5 text-sm sm:w-20 sm:text-[0.95rem]"
                      : "w-[4.5rem] py-2.5 text-[0.98rem] sm:w-28 sm:py-3 sm:text-lg",
                    active
                      ? "bg-gradient-to-b from-white/[0.14] to-white/[0.06] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                      : "text-zinc-400 hover:text-zinc-100"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </nav>

        {/* ---------------------------------------------------------- */}
        {/* Icon bar: X · Discord · GitHub · Email · avatar             */}
        {/* ---------------------------------------------------------- */}
        <div ref={contactRef} className="pointer-events-auto relative">
          <div
            className={cn(
              "flex items-center rounded-full border border-white/10 bg-black/55 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-[padding,gap] duration-500",
              EASE,
              compact ? "gap-0.5 p-1" : "gap-0.5 p-1 sm:gap-1 sm:p-1.5"
            )}
          >
            {links.map((link) => (
              <IconAction
                key={link.id}
                link={link}
                compact={compact}
                onCopy={onCopy}
                className={link.id === "email" ? "hidden sm:flex" : undefined}
              />
            ))}

            <span
              aria-hidden
              className={cn("mx-0.5 w-px bg-white/10 transition-[height] duration-500 sm:mx-1", compact ? "h-3.5" : "h-4 sm:h-5")}
            />

            <button
              type="button"
              onClick={() => setContactOpen((v) => !v)}
              aria-expanded={contactOpen}
              aria-label="Profile & contact"
              className={cn(
                "group relative shrink-0 rounded-full transition-[width,height,box-shadow] duration-500",
                EASE,
                compact ? "h-7 w-7 sm:h-8 sm:w-8" : "h-8 w-8 sm:h-9 sm:w-9",
                contactOpen
                  ? "shadow-[0_0_0_2px_rgba(255,255,255,0.7),0_0_24px_-2px_rgba(255,255,255,0.45)]"
                  : "shadow-[0_0_0_1px_rgba(255,255,255,0.18)] hover:shadow-[0_0_0_2px_rgba(255,255,255,0.5),0_0_24px_-4px_rgba(255,255,255,0.35)]"
              )}
            >
              <Avatar src={profile.avatar} alt="" className="block h-full w-full ring-0" />
              <Tooltip>Profile</Tooltip>
            </button>
          </div>

          {/* Profile card */}
          <div
            className={cn(
              "absolute top-[calc(100%+0.75rem)] right-0 w-[min(21rem,calc(100vw-2rem))] origin-top-right rounded-[1.5rem] border border-white/10 bg-[#0d0d0d]/95 p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl transition-all duration-300",
              EASE,
              contactOpen
                ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                : "pointer-events-none -translate-y-2 scale-95 opacity-0"
            )}
            role="dialog"
            aria-label="Profile"
            aria-hidden={!contactOpen}
            inert={!contactOpen}
          >
            <div className="flex items-start justify-between gap-4">
              <p className="eyebrow">Profile</p>
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                className="-mt-1 -mr-1 rounded-full p-1.5 text-zinc-500 transition-colors hover:text-white"
                aria-label="Close"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-4">
              <Avatar src={profile.avatar} alt={`${profile.name} avatar`} className="h-12 w-12" />
              <div className="min-w-0">
                <p className="text-xl font-medium tracking-tight text-white">{profile.name}</p>
                <p className="flex items-center gap-2 truncate text-sm text-zinc-500">
                  <span className="glow-dot h-1.5 w-1.5" aria-hidden />
                  {profile.handle} · active every day
                </p>
              </div>
            </div>

            <ul className="mt-5 space-y-2">
              {links.map((link) => (
                <PopoverLink key={link.id} link={link} onCopy={onCopy} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

function Tooltip({ children }: { children: string }) {
  return (
    <span className="pointer-events-none absolute top-[calc(100%+0.6rem)] left-1/2 hidden -translate-x-1/2 rounded-full border border-white/10 bg-black/85 px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.2em] whitespace-nowrap text-zinc-300 uppercase opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 sm:block">
      {children}
    </span>
  );
}

function IconAction({
  link,
  compact,
  onCopy,
  className,
}: {
  link: ContactLink;
  compact: boolean;
  onCopy: CopyFn;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const base = cn(
    "group relative flex shrink-0 items-center justify-center rounded-full text-zinc-300 transition-[width,height,color,background-color] duration-500 hover:bg-white/10 hover:text-white",
    EASE,
    compact ? "h-7 w-7 sm:h-8 sm:w-8" : "h-8 w-8 sm:h-9 sm:w-9",
    className
  );
  const iconClass = cn("transition-[width,height] duration-500", compact ? "h-3.5 w-3.5" : "h-3.5 w-3.5 sm:h-4 sm:w-4");
  const label =
    link.id === "x"
      ? "X"
      : link.id === "discord"
        ? "Copy Discord"
        : link.id === "github"
          ? "GitHub"
          : "Email";

  if (link.href) {
    return (
      <a
        href={link.href}
        target={link.href.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        aria-label={link.label}
        className={base}
      >
        <LinkIcon id={link.id} className={iconClass} />
        <Tooltip>{label}</Tooltip>
      </a>
    );
  }

  return (
    <button
      type="button"
      aria-label={`Copy ${link.label} username`}
      onClick={async () => {
        if (await onCopy(link.copy)) {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        }
      }}
      className={cn(base, copied && "bg-white text-black hover:bg-white hover:text-black")}
    >
      {copied ? <CheckIcon className={iconClass} /> : <LinkIcon id={link.id} className={iconClass} />}
      <Tooltip>{copied ? "Copied" : label}</Tooltip>
    </button>
  );
}

function PopoverLink({ link, onCopy }: { link: ContactLink; onCopy: CopyFn }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (await onCopy(link.copy)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const body = (
    <>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300">
        <LinkIcon id={link.id} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-mono text-[0.62rem] tracking-[0.25em] text-zinc-500 uppercase">{link.label}</span>
        <span className="block truncate text-[0.95rem] text-white">{link.value}</span>
      </span>
    </>
  );

  return (
    <li className="flex items-center gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-2 pr-2.5 transition-colors hover:border-white/15">
      {link.href ? (
        <a
          href={link.href}
          target={link.href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          className="flex min-w-0 flex-1 items-center gap-3"
        >
          {body}
          <ExternalIcon className="mr-1 shrink-0 text-zinc-500" />
        </a>
      ) : (
        <span className="flex min-w-0 flex-1 items-center gap-3">{body}</span>
      )}
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy ${link.label}`}
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all",
          copied
            ? "border-white bg-white text-black"
            : "border-white/15 text-zinc-300 hover:border-white/50 hover:text-white"
        )}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </button>
    </li>
  );
}
