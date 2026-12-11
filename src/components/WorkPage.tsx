import { useCallback, useState } from "react";
import {
  allArtwork,
  artCover,
  artwork,
  followerStat,
  projects,
  roles,
  services,
  work,
  type Artwork,
  type Project,
} from "@/data";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";
import { ArrowRight, ExternalIcon, Eyebrow, Index, SpotlightCard, XIcon } from "./ui";
import { ContactSection, type CopyFn } from "./ContactSection";
import { Lightbox } from "./Lightbox";
import { CountUp, Words } from "./motion";
import type { Page } from "./Nav";

type WorkPageProps = {
  onNavigate: (p: Page) => void;
  onCopy: CopyFn;
};

export function WorkPage({ onNavigate, onCopy }: WorkPageProps) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const openArt = useCallback((item: Artwork) => {
    const i = allArtwork.findIndex((a) => a.src === item.src);
    setLightbox(i >= 0 ? i : null);
  }, []);
  const close = useCallback(() => setLightbox(null), []);

  return (
    <>
      <WorkHero />
      <Services />
      <FollowerSpotlight />
      <Roles onOpen={openArt} />
      <Projects />
      <Gallery onOpen={openArt} />
      <ContactSection
        title="Let's work together."
        intro="Open to Web3 projects, community roles and collaborations. Reach out on X, Discord, GitHub or by email — I'm active every day."
        onCopy={onCopy}
      />
      <BackToInfo onNavigate={onNavigate} />
      <Lightbox items={allArtwork} index={lightbox} onClose={close} onChange={setLightbox} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function WorkHero() {
  return (
    <section className="relative overflow-hidden pt-40 pb-16 sm:pt-52 sm:pb-20 lg:pt-60 lg:pb-24">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* Work hero image — full-bleed background (mobile look untouched).
            On desktop the crop pulls the bright horizon up into the text,
            so the frame is nudged down a little via object-position. */}
        <img
          src={work.heroImage}
          alt=""
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[50%_42%] opacity-90 sm:object-[50%_26%] lg:object-[50%_22%]"
        />
        {/* Top shade keeps the eyebrow + headline readable on all screens,
            slightly stronger on desktop where the horizon sits lower */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/10 to-transparent sm:from-ink sm:via-ink/35 sm:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/10 to-transparent" />
        <div className="absolute top-[4%] left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-white/[0.05] blur-[120px] sm:h-[46rem] sm:w-[46rem]" />
        <div className="absolute top-[28%] left-[62%] h-[16rem] w-[28rem] -translate-x-1/2 rounded-full bg-sky-100/[0.035] blur-[90px]" />
        {/* Bottom melt into the page — taller on desktop so the glow clears the intro text */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink sm:h-64" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="pl-2 sm:pl-6">
          <div className="is-in animate-fade-up">
            <Eyebrow dot>{work.eyebrow}</Eyebrow>
          </div>
          <h1 className="mt-10 max-w-5xl text-[2.35rem] leading-[1.06] font-medium text-white sm:text-6xl lg:text-[4.6rem]">
            <Words text={work.tagline} immediate delay={150} wordClassName="text-glow" />
            <br />
            <Words
              as="em"
              text={work.taglineAccent}
              immediate
              delay={550}
              className="font-serif text-[1.02em] font-normal italic [filter:drop-shadow(0_0_26px_rgba(255,255,255,0.16))] sm:text-[1.1em]"
              wordClassName="text-fade"
            />
          </h1>
          <p
            className="animate-fade-up mt-10 max-w-2xl text-xl leading-relaxed sm:text-2xl"
            style={{ animationDelay: "260ms" }}
          >
            <span className="text-white">{work.intro}</span>{" "}
            <span className="text-zinc-500">{work.introSoft}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* What I do                                                           */
/* ------------------------------------------------------------------ */

function Services() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-12 pb-8 sm:px-8 sm:pt-16 sm:pb-10">
      <Reveal>
        <Eyebrow>{services.eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={60}>
        <p className="mt-8 max-w-3xl text-xl leading-[1.65] text-zinc-400 sm:text-2xl">{services.intro}</p>
      </Reveal>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {services.items.map((c, i) => (
          <Reveal key={c.name} delay={i * 80} className="h-full">
            <SpotlightCard lit={i === 0} className="flex h-full flex-col p-7 sm:p-9">
              <div className="flex items-center justify-between">
                <Index n={i + 1} />
                <span className="rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-[0.7rem] tracking-wide text-zinc-300">
                  {c.sub}
                </span>
              </div>
              <h3 className="mt-12 text-[1.9rem] leading-[1.1] font-medium tracking-tight text-white sm:text-4xl">
                {c.name}
              </h3>
              <p className="mt-6 text-lg leading-[1.7] text-zinc-400">{c.description}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* X Audience — single 10k+ followers highlight                        */
/* ------------------------------------------------------------------ */

function FollowerSpotlight() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-6 sm:px-8 sm:py-8">
      <Reveal>
        <a
          href={followerStat.href}
          target="_blank"
          rel="noreferrer"
          className="group block focus:outline-none"
        >
          <SpotlightCard lit className="px-7 py-7 sm:px-10 sm:py-9">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-200">
                    <XIcon className="h-3.5 w-3.5" />
                  </span>
                  <p className="text-[0.95rem] text-zinc-400 sm:text-base">{followerStat.label}</p>
                </div>

                <div className="flex items-baseline gap-4">
                  <p className="font-display text-6xl font-medium tracking-tight text-white sm:text-7xl">
                    <CountUp value={followerStat.value} unit={followerStat.unit} />
                    <sup className="ml-0.5 align-super text-[0.42em] font-light text-zinc-500">
                      {followerStat.suffix}
                    </sup>
                  </p>
                  <span className="text-base text-zinc-500 sm:text-lg">{followerStat.caption}</span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-white/[0.08] pt-5 sm:border-t-0 sm:pt-0">
                <span className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.22em] text-zinc-400 uppercase">
                  <span className="glow-dot animate-pulse-soft h-1.5 w-1.5" aria-hidden />
                  Growing daily
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-xs tracking-wider text-zinc-200 transition-colors duration-300 group-hover:border-white/40 group-hover:bg-white group-hover:text-black">
                  Follow on X
                  <ExternalIcon className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </SpotlightCard>
        </a>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Roles                                                               */
/* ------------------------------------------------------------------ */

function Roles({ onOpen }: { onOpen: (a: Artwork) => void }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <Eyebrow>Roles</Eyebrow>
      </Reveal>
      <Reveal delay={60}>
        <p className="mt-8 max-w-3xl text-xl leading-[1.65] text-zinc-400 sm:text-2xl">
          Projects and communities I'm actively part of in <span className="text-white">Web3</span>.
        </p>
      </Reveal>

      <ul className="mt-10 border-t border-white/10">
        {roles.map((r, i) => {
          const cover = "artKey" in r ? artCover(r.artKey) : undefined;
          return (
            <Reveal key={r.project} as="li" delay={i * 60}>
              <div className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-2 border-b border-white/10 py-7 sm:gap-x-8 sm:py-9 lg:grid-cols-[4rem_1fr_1fr_auto]">
                <Index n={i + 1} className="self-start pt-2 lg:self-center lg:pt-0" />

                <div className="min-w-0 lg:contents">
                  <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {r.project}
                  </h3>
                  <p className="mt-1 text-lg text-zinc-300 lg:mt-0 lg:text-xl">{r.role}</p>
                </div>

                {cover ? (
                  <button
                    type="button"
                    onClick={() => onOpen(cover)}
                    aria-label={`View ${r.project} artwork`}
                    className="relative h-16 w-16 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 hover:border-white/30 sm:h-20 sm:w-20"
                  >
                    <img
                      src={cover.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </button>
                ) : (
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-dashed border-white/10 font-mono text-[0.65rem] tracking-widest text-zinc-600 uppercase sm:h-20 sm:w-20">
                    Web3
                  </span>
                )}
              </div>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Projects — directly above Artwork                                   */
/* ------------------------------------------------------------------ */

function Projects() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <Eyebrow>Projects</Eyebrow>
      </Reveal>
      <Reveal delay={60}>
        <p className="mt-8 max-w-3xl text-xl leading-[1.65] text-zinc-400 sm:text-2xl">
          Interactive web games and apps I've built for the{" "}
          <span className="text-white">communities</span> I'm part of.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => {
          const featured = i === 0 && projects.length % 2 === 1;
          return (
            <Reveal
              key={project.title}
              delay={i * 90}
              className={cn("h-full", featured && "md:col-span-2")}
            >
              <ProjectCard project={project} index={i + 1} featured={featured} />
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  featured = false,
}: {
  project: Project;
  index: number;
  featured?: boolean;
}) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Play ${project.title} on ${project.domain}`}
      className="group block h-full focus:outline-none"
    >
      <SpotlightCard lit={index === 1} className="flex h-full flex-col p-7 sm:p-9">
        <div className="flex items-center justify-between gap-4">
          <Index n={index} />
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-[0.7rem] tracking-wide text-zinc-300">
            <span className="glow-dot h-1.5 w-1.5" aria-hidden />
            {project.community} · {project.category}
          </span>
        </div>

        <h3 className="mt-10 text-[1.9rem] leading-[1.1] font-medium tracking-tight text-white transition-colors group-hover:text-zinc-100 sm:text-4xl">
          {project.title}
        </h3>

        <p
          className={cn(
            "mt-5 text-base leading-[1.7] text-zinc-400 sm:text-lg",
            featured && "max-w-2xl"
          )}
        >
          {project.description}
        </p>

        <div className="mt-6 mb-8 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1 font-mono text-[0.68rem] tracking-wide text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-6">
          <span className="font-mono text-xs tracking-wide text-zinc-500 transition-colors group-hover:text-zinc-300">
            {project.domain}
          </span>

          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-sm font-medium text-white transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
            <span>Play live</span>
            <ExternalIcon className="h-3.5 w-3.5" />
          </span>
        </div>
      </SpotlightCard>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Artwork gallery                                                     */
/* ------------------------------------------------------------------ */

function Gallery({ onOpen }: { onOpen: (a: Artwork) => void }) {
  const featured = artwork.filter((c) => c.items.length === 1);
  const dlicom = artwork.find((c) => c.key === "dlicom");

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <Eyebrow>Artwork</Eyebrow>
      </Reveal>
      <Reveal delay={60}>
        <p className="mt-8 max-w-3xl text-xl leading-[1.65] text-zinc-400 sm:text-2xl">
          Digital art created for the communities I'm part of — including{" "}
          <span className="text-white">18 spotlights</span> for Dlicom App.
        </p>
      </Reveal>

      {/* Retium + Fluton */}
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {featured.map((c, i) => (
          <Reveal key={c.key} delay={i * 80}>
            <SpotlightCard className="group">
              <ArtTile item={c.items[0]} onOpen={onOpen} className="aspect-[4/3] rounded-none border-0" cover />
              <div className="flex items-center justify-between gap-4 border-t border-white/[0.07] px-7 py-6">
                <div>
                  <p className="font-mono text-[0.68rem] tracking-[0.28em] text-zinc-500 uppercase">{c.project}</p>
                  <p className="mt-1.5 text-2xl font-medium tracking-tight text-white">{c.title}</p>
                </div>
                <p className="text-sm text-zinc-500">{c.note}</p>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      {/* Dlicom spotlights */}
      {dlicom && (
        <div className="mt-16 sm:mt-20">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <p className="font-mono text-[0.68rem] tracking-[0.28em] text-zinc-500 uppercase">{dlicom.project}</p>
                <h3 className="mt-2 text-3xl font-medium tracking-tight text-white sm:text-4xl">{dlicom.title}</h3>
              </div>
              <span className="flex items-center gap-2.5 rounded-full border border-white/15 px-4 py-1.5 font-mono text-xs tracking-wide text-zinc-300">
                <span className="glow-dot h-1.5 w-1.5" aria-hidden />
                {dlicom.note}
              </span>
            </div>
          </Reveal>

          <div className="mt-6 columns-2 gap-4 lg:columns-4">
            {dlicom.items.map((item, i) => (
              <Reveal key={item.src} delay={(i % 4) * 60} className="mb-4 break-inside-avoid">
                <ArtTile item={item} onOpen={onOpen} />
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function ArtTile({
  item,
  onOpen,
  className,
  cover = false,
}: {
  item: Artwork;
  onOpen: (a: Artwork) => void;
  className?: string;
  cover?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      aria-label={`View ${item.alt}`}
      style={cover ? undefined : { aspectRatio: item.ratio }}
      className={cn(
        "group/tile relative block w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0f0f0f] text-left",
        className
      )}
    >
      {!loaded && <span className="absolute inset-0 animate-pulse bg-white/[0.03]" aria-hidden />}
      <img
        ref={(el) => {
          if (el?.complete && el.naturalWidth > 0 && !loaded) setLoaded(true);
        }}
        src={item.src}
        alt={item.alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={cn(
          "h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/tile:scale-[1.04]",
          loaded ? "opacity-100" : "opacity-0"
        )}
      />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover/tile:opacity-100" />
      <span className="pointer-events-none absolute right-3 bottom-3 rounded-full border border-white/20 bg-black/50 px-3 py-1 font-mono text-[0.65rem] tracking-widest text-white uppercase opacity-0 backdrop-blur-md transition-opacity duration-500 group-hover/tile:opacity-100">
        View
      </span>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Back to info                                                        */
/* ------------------------------------------------------------------ */

function BackToInfo({ onNavigate }: { onNavigate: (p: Page) => void }) {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-28 sm:px-8 sm:pb-36">
      <Reveal>
        <button type="button" onClick={() => onNavigate("info")} className="arrow-link">
          <span>Back to info</span>
          <ArrowRight />
        </button>
      </Reveal>
    </section>
  );
}
