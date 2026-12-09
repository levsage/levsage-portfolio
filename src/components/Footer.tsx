import { useState } from "react";
import { links, profile } from "@/data";
import { cn } from "@/utils/cn";
import { CheckIcon, CopyIcon, ExternalIcon } from "./ui";
import type { CopyFn } from "./ContactSection";
import type { Page } from "./Nav";

type FooterProps = {
  page: Page;
  onNavigate: (p: Page) => void;
  onCopy: CopyFn;
};

export function Footer({ page, onNavigate, onCopy }: FooterProps) {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = async (text: string) => {
    if (await onCopy(text)) {
      setCopied(text);
      window.setTimeout(() => setCopied(null), 1800);
    }
  };

  const linkClass =
    "block text-left text-lg whitespace-nowrap text-zinc-200 transition-colors duration-300 hover:text-white sm:text-[1.35rem]";

  return (
    <footer className="border-t border-white/10 bg-ink-2">
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-8 sm:px-8 sm:pt-16">
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-12">
          {/* Main */}
          <div className="lg:col-span-2">
            <p className="eyebrow">Main</p>
            <ul className="mt-5 space-y-3.5">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("info")}
                  className={cn(linkClass, page === "info" && "text-white")}
                >
                  Info
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("work")}
                  className={cn(linkClass, page === "work" && "text-white")}
                >
                  Work
                </button>
              </li>
            </ul>
          </div>

          {/* Profile */}
          <div className="lg:col-span-3">
            <p className="eyebrow">Profile</p>
            <ul className="mt-5 space-y-3.5">
              <li className="text-lg text-zinc-200 sm:text-[1.35rem]">{profile.handle}</li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCopy(profile.handle)}
                  className={cn(linkClass, "inline-flex items-center gap-2.5")}
                >
                  <span>{copied === profile.handle ? "Copied!" : "Copy username"}</span>
                  {copied === profile.handle ? (
                    <CheckIcon className="h-5 w-5" />
                  ) : (
                    <CopyIcon className="h-5 w-5" />
                  )}
                </button>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-3">
            <p className="eyebrow">Connect</p>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3 sm:block sm:space-y-3.5">
              {links.map((link) => (
                <li key={link.id} className="flex items-center gap-3">
                  {link.href ? (
                    <a
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className={cn(linkClass, "inline-flex items-center gap-2")}
                    >
                      <span>{link.id === "email" ? "Email" : link.label === "X (Twitter)" ? "X" : link.label}</span>
                      <ExternalIcon className="h-4 w-4 text-zinc-500" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleCopy(link.copy)}
                      className={cn(linkClass, "inline-flex items-center gap-2")}
                    >
                      <span>{copied === link.copy ? "Copied!" : link.label}</span>
                      {copied === link.copy ? (
                        <CheckIcon className="h-4 w-4" />
                      ) : (
                        <CopyIcon className="h-4 w-4 text-zinc-500" />
                      )}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Signature */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-4 lg:text-right">
            <p className="font-serif text-4xl text-white italic sm:text-5xl">{profile.name}</p>
            <p className="mt-3 text-base text-zinc-500">Developer · UI/UX designer · Digital artist</p>
            <p className="mt-1 text-base text-zinc-600">Web3 · Discord · Based in {profile.location}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/[0.06] pt-7 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:text-base">
          <p>
            © {profile.year} {profile.name}. All Rights Reserved.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-left font-mono text-xs tracking-[0.3em] uppercase transition-colors hover:text-white"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
