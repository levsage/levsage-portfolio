import { about, experience, focus, offDuty, profile, skills, stats } from "@/data";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";
import { ArrowRight, Avatar, Eyebrow, Index, SpotlightCard } from "./ui";
import { ContactSection, type CopyFn } from "./ContactSection";
import { Typewriter } from "./Typewriter";
import { CountUp, Words } from "./motion";
import type { Page } from "./Nav";

export function InfoPage({ onNavigate, onCopy }: { onNavigate: (p: Page) => void; onCopy: CopyFn }) {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Focus />
      <OffDuty onNavigate={onNavigate} />
      <ContactSection onCopy={onCopy} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28 lg:pt-52 lg:pb-36">
      {/* Ambient light */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* Info hero image — planet-arc sunrise, fading into the page */}
        <img
          src={profile.heroImage}
          alt=""
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[62%_100%] opacity-90 sm:object-[50%_100%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/10 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent" />
        <div className="absolute top-[4%] left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-white/[0.05] blur-[120px] sm:h-[46rem] sm:w-[46rem]" />
        <div className="absolute top-[26%] left-[38%] h-[16rem] w-[28rem] -translate-x-1/2 rounded-full bg-amber-100/[0.04] blur-[90px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="pl-2 sm:pl-6">
          <div className="animate-fade-up mb-9 sm:mb-12">
            <Avatar
              src={profile.avatar}
              alt={`${profile.name} avatar`}
              glow
              className="h-[4.5rem] w-[4.5rem] sm:h-24 sm:w-24"
            />
          </div>

          <div className="is-in animate-fade-up" style={{ animationDelay: "60ms" }}>
            <Eyebrow dot>About {profile.name}</Eyebrow>
          </div>

          <h1 className="mt-10 max-w-5xl text-[2.35rem] leading-[1.06] font-medium text-white sm:text-6xl lg:text-[4.75rem]">
            <Words text={profile.tagline} immediate delay={150} wordClassName="text-glow" />
            <br />
            <Words
              as="em"
              text={profile.taglineAccent}
              immediate
              delay={550}
              className="font-serif text-[1.02em] font-normal italic [filter:drop-shadow(0_0_26px_rgba(255,255,255,0.16))] sm:text-[1.1em]"
              wordClassName="text-fade"
            />
          </h1>

          {/* Rotating "cool sentence" */}
          <p
            className="animate-fade-up mt-9 min-h-[4rem] max-w-2xl text-xl leading-snug font-medium tracking-tight text-white sm:min-h-[2.75rem] sm:text-[1.65rem]"
            style={{ animationDelay: "220ms" }}
          >
            <Typewriter phrases={profile.heroLines} />
          </p>

          <p
            className="animate-fade-up mt-5 max-w-2xl text-lg leading-relaxed sm:text-xl"
            style={{ animationDelay: "300ms" }}
          >
            <span className="text-zinc-200">{profile.roles}</span>{" "}
            <span className="text-zinc-500">{profile.rolesSoft}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* About + stats                                                       */
/* ------------------------------------------------------------------ */

function About() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <Eyebrow>{about.eyebrow}</Eyebrow>
      </Reveal>

      <div className="mt-8 lg:grid lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <h2 className="text-[2.1rem] leading-[1.1] text-white sm:text-5xl">{about.title}</h2>
        </Reveal>

        <div className="mt-8 space-y-7 lg:col-span-7 lg:mt-0">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 80}>
              <p className="text-lg leading-[1.75] text-zinc-400 sm:text-xl">
                {p.before}
                {p.strong && <strong className="font-medium text-white">{p.strong}</strong>}
                {p.after}
              </p>
            </Reveal>
          ))}

          <Reveal delay={120}>
            <div className="card mt-12 grid grid-cols-2 divide-x divide-white/[0.08]">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col px-4 py-7 sm:px-8 sm:py-9">
                  <p className="min-h-[2.4rem] text-[0.85rem] leading-snug text-zinc-400 sm:min-h-0 sm:text-base">
                    {s.label}
                  </p>
                  <p className="mt-6 font-display text-6xl font-medium tracking-tight text-white sm:mt-10 sm:text-7xl">
                    <CountUp value={s.value} unit={s.unit} />
                    <sup className="ml-0.5 align-super text-[0.42em] font-light text-zinc-500">
                      {s.suffix}
                    </sup>
                  </p>
                  <p className="mt-7 text-[0.85rem] leading-snug text-zinc-500 sm:mt-10 sm:text-base">
                    {s.caption}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

function Experience() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <Eyebrow>Experience</Eyebrow>
      </Reveal>

      <div className="mt-10 border-t border-white/10">
        {experience.map((item, i) => (
          <Reveal key={item.title} as="article" delay={i * 60}>
            <div className="group grid gap-4 border-b border-white/10 py-10 transition-colors sm:py-12 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-4">
                <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-lg text-zinc-300">{item.role}</p>
              </div>
              <p className="font-mono text-sm tracking-wider text-zinc-500 lg:col-span-2 lg:pt-2">
                {item.duration}
              </p>
              <p className="text-lg leading-[1.75] text-zinc-400 lg:col-span-6 lg:text-xl">
                {item.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Skills & interests                                                  */
/* ------------------------------------------------------------------ */

function Skills() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <Eyebrow>{skills.eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={60}>
        <p className="mt-8 max-w-3xl text-xl leading-[1.65] text-zinc-400 sm:text-2xl">
          {skills.intro}
        </p>
      </Reveal>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {skills.items.map((s, i) => (
          <Reveal key={s.name} delay={i * 70}>
            <SpotlightCard className="flex min-h-[13rem] flex-col justify-between p-5 sm:min-h-[15rem] sm:p-8">
              <Index n={i + 1} />
              <div>
                <p className="text-[1.6rem] leading-tight font-medium tracking-tight text-white sm:text-4xl">
                  {s.name}
                </p>
                <p className="mt-2 text-[0.95rem] text-zinc-500 sm:text-lg">{s.sub}</p>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Focus areas                                                         */
/* ------------------------------------------------------------------ */

function Focus() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <Eyebrow>{focus.eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={60}>
        <p className="mt-8 max-w-3xl text-xl leading-[1.65] text-zinc-400 sm:text-2xl">
          {focus.introBefore}
          <strong className="font-medium text-white">{focus.introStrong}</strong>
          {focus.introAfter}
        </p>
      </Reveal>

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {focus.items.map((f, i) => (
          <Reveal key={f.name} delay={i * 80} className="h-full">
            <SpotlightCard
              lit={f.highlighted}
              className={cn("flex h-full flex-col p-7 sm:p-9", f.highlighted && "lg:-translate-y-2")}
            >
              <div className="flex items-center justify-between">
                <Index n={i + 1} />
                {f.badge && (
                  <span className="rounded-full border border-white/20 px-4 py-1.5 font-mono text-xs tracking-wide text-zinc-300">
                    {f.badge}
                  </span>
                )}
              </div>

              <h3 className="mt-12 text-5xl font-medium tracking-tight text-white sm:text-[3.5rem]">
                {f.name}
              </h3>
              <p className="mt-7 text-lg leading-[1.7] text-zinc-400 sm:text-xl">{f.description}</p>

              <p className="mt-auto flex items-center gap-3 pt-10 text-base text-zinc-500">
                {f.highlighted && <span className="glow-dot animate-pulse-soft" aria-hidden />}
                {f.status}
              </p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Away from the editor                                                */
/* ------------------------------------------------------------------ */

function OffDuty({ onNavigate }: { onNavigate: (p: Page) => void }) {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-16 pb-28 sm:px-8 sm:pt-24 sm:pb-36">
      <div className="lg:grid lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>{offDuty.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="mt-8 text-[2.1rem] leading-[1.1] text-white sm:text-5xl">{offDuty.title}</h2>
          </Reveal>
        </div>

        <div className="mt-8 lg:col-span-7 lg:mt-0">
          <Reveal delay={100}>
            <p className="text-lg leading-[1.75] text-zinc-400 sm:text-xl">{offDuty.text}</p>
          </Reveal>
          <Reveal delay={160}>
            <button type="button" onClick={() => onNavigate("work")} className="arrow-link mt-14">
              <span>{offDuty.cta}</span>
              <ArrowRight />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
