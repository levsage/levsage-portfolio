import { useState } from "react";
import { links, type ContactLink } from "@/data";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";
import {
  CheckIcon,
  CopyIcon,
  DiscordIcon,
  ExternalIcon,
  Eyebrow,
  GitHubIcon,
  MailIcon,
  XIcon,
} from "./ui";

export type CopyFn = (text: string) => Promise<boolean>;

/** Shared icon switch used by the nav bar, profile card, and contact section */
export function LinkIcon({ id, className }: { id: ContactLink["id"]; className?: string }) {
  if (id === "x") return <XIcon className={className} />;
  if (id === "discord") return <DiscordIcon className={className} />;
  if (id === "github") return <GitHubIcon className={className} />;
  return <MailIcon className={className} />;
}

type Props = {
  title?: string;
  intro?: string;
  onCopy?: CopyFn;
};

export function ContactSection({
  title = "Let's connect.",
  intro = "Same name everywhere — LevSage. Reach me on X, Discord, GitHub or by email.",
  onCopy,
}: Props) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12 sm:px-8 sm:py-20">
      <div className="lg:grid lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>Links & contact</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="mt-6 text-[2.1rem] leading-[1.1] text-white sm:mt-8 sm:text-5xl">{title}</h2>
          </Reveal>
        </div>

        <div className="mt-6 lg:col-span-7 lg:mt-0">
          <Reveal delay={100}>
            <p className="text-lg leading-[1.7] text-zinc-400 sm:text-xl">{intro}</p>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              {links.map((link) => (
                <ContactPill key={link.id} link={link} onCopy={onCopy} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactPill({ link, onCopy }: { link: ContactLink; onCopy?: CopyFn }) {
  const [copied, setCopied] = useState(false);

  const shortLabel =
    link.id === "x"
      ? "X"
      : link.id === "discord"
        ? "Discord"
        : link.id === "github"
          ? "GitHub"
          : "Email";

  const pillClass =
    "group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-zinc-200 transition-all duration-300 hover:border-white/30 hover:bg-white/[0.07] hover:text-white";

  if (link.href) {
    return (
      <a
        href={link.href}
        target={link.href.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        aria-label={`${link.label} — ${link.value}`}
        className={pillClass}
      >
        <LinkIcon id={link.id} className="h-3.5 w-3.5 text-zinc-300 transition-colors group-hover:text-white" />
        <span className="font-medium">{shortLabel}</span>
        <ExternalIcon className="h-3.5 w-3.5 text-zinc-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-200" />
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={async () => {
        if (!onCopy) return;
        if (await onCopy(link.copy)) {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        }
      }}
      aria-label={`Copy ${link.label} username`}
      className={cn(
        pillClass,
        copied && "border-white bg-white text-black hover:border-white hover:bg-white hover:text-black"
      )}
    >
      <LinkIcon
        id={link.id}
        className={cn("h-3.5 w-3.5", copied ? "text-black" : "text-zinc-300 group-hover:text-white")}
      />
      <span className="font-medium">{copied ? "Copied" : shortLabel}</span>
      {copied ? (
        <CheckIcon className="h-3.5 w-3.5 text-black" />
      ) : (
        <CopyIcon className="h-3.5 w-3.5 text-zinc-500 transition-colors group-hover:text-zinc-200" />
      )}
    </button>
  );
}
