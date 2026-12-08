import type { ContactLink } from "@/data";
import { Reveal } from "./Reveal";
import { DiscordIcon, Eyebrow, MailIcon, XIcon } from "./ui";

export type CopyFn = (text: string) => Promise<boolean>;

/** Shared icon switch used by the nav bar and profile card */
export function LinkIcon({ id, className }: { id: ContactLink["id"]; className?: string }) {
  if (id === "x") return <XIcon className={className} />;
  if (id === "discord") return <DiscordIcon className={className} />;
  return <MailIcon className={className} />;
}

type Props = {
  title?: string;
  intro?: string;
};

export function ContactSection({
  title = "Let's connect.",
  intro = "Same name everywhere — LevSage. Reach me on X, Discord or by email using the icons at the top of the page.",
}: Props) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24">
      <div className="lg:grid lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>Links & contact</Eyebrow>
          </Reveal>
          <Reveal delay={60}>
            <h2 className="mt-8 text-[2.1rem] leading-[1.1] text-white sm:text-5xl">{title}</h2>
          </Reveal>
        </div>

        <div className="mt-8 lg:col-span-7 lg:mt-0">
          <Reveal delay={100}>
            <p className="text-lg leading-[1.75] text-zinc-400 sm:text-xl">{intro}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
