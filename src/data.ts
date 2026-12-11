/**
 * All portfolio content lives here so it can be edited in one place.
 */

import avatarImage from "@/assets/avatar.jpg";
import infoHeroImage from "@/assets/info-hero.webp";
import workHeroImage from "@/assets/work-hero.webp";
import retiumImage from "@/assets/retium.jpg";
import flutonImage from "@/assets/fluton.webp";
import acepyrImage from "@/assets/acepyr.webp";
import dlicom1Image from "@/assets/dlicom-1.webp";
import dlicom2Image from "@/assets/dlicom-2.webp";
import dlicom3Image from "@/assets/dlicom-3.jpg";
import dlicom4Image from "@/assets/dlicom-4.webp";
import dlicom5Image from "@/assets/dlicom-5.jpg";
import dlicom6Image from "@/assets/dlicom-6.jpg";
import dlicom7Image from "@/assets/dlicom-7.jpg";
import dlicom8Image from "@/assets/dlicom-8.webp";

export const profile = {
  name: "LevSage",
  handle: "@levsageai",
  username: "levsageai",
  /** Profile avatar — bundled locally from src/assets/avatar.jpg */
  avatar: avatarImage,
  /** Info page hero image — planet-arc sunrise, bundled locally from src/assets/info-hero.webp */
  heroImage: infoHeroImage,
  location: "Dhaka",
  year: new Date().getFullYear(),
  tagline: "I design, build & create",
  taglineAccent: "for the open web.",
  /** Rotating second sentence under the headline (typewriter effect) */
  heroLines: [
    "Half developer, half artist — fully curious.",
    "Code by day, pixels by night, Web3 always.",
    "Building communities one Discord at a time.",
  ],
  roles: "Developer. UI/UX designer. Digital artist. Gamer.",
  rolesSoft: "Passionate about learning and building creative tech.",
};

/* --------------------------- Links & contact -------------------------- */

export type ContactLink = {
  id: "x" | "discord" | "github" | "email";
  label: string;
  value: string;
  /** Opens in a new tab / mail client when present */
  href?: string;
  /** Text copied to the clipboard */
  copy: string;
  note: string;
};

export const links: ContactLink[] = [
  {
    id: "x",
    label: "X (Twitter)",
    value: "@LevSageAI",
    href: "https://x.com/LevSageAI",
    copy: "https://x.com/LevSageAI",
    note: "10k+ followers · posting daily",
  },
  {
    id: "discord",
    label: "Discord",
    value: "levsageai",
    copy: "levsageai",
    note: "Where most of my work happens",
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/levsage",
    href: "https://github.com/levsage",
    copy: "https://github.com/levsage",
    note: "Web games, code & open builds",
  },
  {
    id: "email",
    label: "Email",
    value: "levsage1145@gmail.com",
    href: "mailto:levsage1145@gmail.com",
    copy: "levsage1145@gmail.com",
    note: "For collaborations & opportunities",
  },
];

/* ------------------------------ Info page ----------------------------- */

export const about = {
  eyebrow: "The person behind the pixels",
  title: "A builder with a creative side.",
  paragraphs: [
    {
      before: "I'm ",
      strong: "LevSage",
      after:
        ", known online as @levsageai — a developer, UI/UX designer, digital artist and gamer based in Dhaka, with a passion for learning and building creative tech.",
    },
    {
      before:
        "I enjoy connecting the technical and visual sides of an idea: writing code, thinking through an interface, and exploring what I can create next. Curiosity is the thread that ties it all together.",
    },
  ],
};

export type Stat = { label: string; value: number; unit?: string; suffix: string; caption: string };

export const stats: Stat[] = [
  { label: "Years of coding", value: 3, suffix: "+", caption: "Building with code" },
  { label: "Months of digital art", value: 6, suffix: "+", caption: "Exploring visual ideas" },
];

export const experience = [
  {
    title: "Development",
    role: "HTML, CSS & JavaScript",
    duration: "3+ years",
    description:
      "Writing code, exploring ideas and building for the web. A growing foundation shaped by hands-on learning and a love for making things.",
  },
  {
    title: "Digital Art",
    role: "Digital Artist",
    duration: "6+ months",
    description:
      "Experimenting with digital art, developing my visual style and bringing a more creative perspective to the things I build.",
  },
  {
    title: "UI/UX Design",
    role: "UI/UX Designer",
    duration: "Ongoing",
    description:
      "Designing interfaces that feel intuitive — bridging the gap between how things look and how they work.",
  },
];

export const skills = {
  eyebrow: "Skills & interests",
  intro: "A foundation in front-end development, with a creative eye and a love for gaming.",
  items: [
    { name: "HTML", sub: "Structure" },
    { name: "CSS", sub: "Style" },
    { name: "JavaScript", sub: "Interaction" },
    { name: "Gaming", sub: "Play & perspective" },
  ],
};

export const focus = {
  eyebrow: "Focus areas",
  introBefore: "My strongest interest is ",
  introStrong: "Web3",
  introAfter:
    ", alongside the worlds of crypto and finance. There's always something new to understand — and another idea to explore.",
  items: [
    {
      name: "Web3",
      badge: "Main focus",
      description: "Exploring the ideas and technology behind a more open, decentralized web.",
      status: "Learning & building",
      highlighted: true,
    },
    {
      name: "Crypto",
      description: "Learning about digital assets, blockchain technology and the possibilities they bring.",
      status: "Following the possibilities",
    },
    {
      name: "Finance",
      description: "Curious about financial systems and how technology can make them easier to understand.",
      status: "Connecting the dots",
    },
  ],
};

export const offDuty = {
  eyebrow: "Away from the editor",
  title: "A gamer at heart.",
  text: "Gaming is another part of my world. Whether I'm playing, designing or coding, I enjoy exploring new ideas, learning as I go and getting a little better along the way.",
  cta: "Explore my work",
};

/* ------------------------------ Work page ----------------------------- */

export const work = {
  /** Work page hero image — blue horizon sunrise (1683x935), bundled locally from src/assets/work-hero.webp */
  heroImage: workHeroImage,
  eyebrow: "Work",
  tagline: "Building communities across",
  taglineAccent: "Web3 & Discord.",
  intro: "Crypto. Community management. X influencer.",
  introSoft: "Mainly working in Web3 and Discord — active every day.",
};

export const followerStat: Stat & { href: string } = {
  label: "X (Twitter) followers",
  value: 10,
  unit: "k",
  suffix: "+",
  caption: "@LevSageAI",
  href: "https://x.com/LevSageAI",
};

export const services = {
  eyebrow: "What I do",
  intro:
    "I work mainly in Web3 and Discord — growing communities, creating content and representing projects as an influencer.",
  items: [
    {
      name: "Crypto",
      sub: "Web3 native",
      description:
        "Hands-on in the crypto space every day: following projects, their communities and the culture around them.",
    },
    {
      name: "Community Management",
      sub: "Discord",
      description:
        "Running and moderating Discord communities — keeping them active, organised and welcoming for new members.",
    },
    {
      name: "X Influencer",
      sub: "10k+ followers",
      description:
        "Sharing projects, artwork and insights with a growing audience on X, and amplifying the communities I'm part of.",
    },
  ],
};

export const roles = [
  { project: "DlicomApp", role: "DCO", artKey: "dlicom" },
  { project: "RetiumChain", role: "Retium Active", artKey: "retium" },
  { project: "Acepyr", role: "Influencer, Polymath", artKey: "acepyr" },
  { project: "Fluton", role: "Fluton Apex", artKey: "fluton" },
] as const;

/* ------------------------------ Projects ------------------------------ */

export type Project = {
  title: string;
  community: string;
  category: string;
  description: string;
  href: string;
  domain: string;
  tags: readonly string[];
};

export const projects: Project[] = [
  {
    title: "Fluton Shadow Paws",
    community: "Fluton",
    category: "Action Web Game",
    description:
      "A wave-based action shooter starring Fluton the cat. Jump, slide or air-dash past shooting rats, rushing dogs and bulldogs, battle a boss every 5 waves, stack up to a 10× combo multiplier, and cycle through weapons with pickups.",
    href: "https://fluton-shadow-paws.vercel.app",
    domain: "fluton-shadow-paws.vercel.app",
    tags: ["Wave Shooter", "10× Combo", "Instant Play"],
  },
  {
    title: "DiliJump",
    community: "DlicomApp",
    category: "2D Web Game",
    description:
      "A Doodle Jump–style arcade game starring the Dlicom mascot. Jump across platforms, collect DLI coins, unlock skins in the Dressing Room, and climb the global leaderboard.",
    href: "https://dili-jump.vercel.app",
    domain: "dili-jump.vercel.app",
    tags: ["Canvas 2D", "Leaderboard", "Instant Play"],
  },
  {
    title: "Fluton Whack",
    community: "Fluton",
    category: "Arcade Web Game",
    description:
      "Nine holes, sixty seconds, one mallet. Bonk Fluton the cat before he ducks back in — chain hits for up to a 3× combo multiplier, catch the golden cat, and dodge the bombs.",
    href: "https://flutonwhack.vercel.app",
    domain: "flutonwhack.vercel.app",
    tags: ["Arcade", "3× Combo", "Instant Play"],
  },
];

/* ------------------------------- Artwork ------------------------------ */

export type Artwork = {
  src: string;
  alt: string;
  /** width / height, used to reserve space before the image loads */
  ratio: number;
};

export type ArtCollection = {
  key: "retium" | "fluton" | "acepyr" | "dlicom";
  title: string;
  project: string;
  note: string;
  items: Artwork[];
};

export const artwork: ArtCollection[] = [
  {
    key: "retium",
    title: "Retium",
    project: "RetiumChain",
    note: "Community artwork",
    items: [
      {
        src: retiumImage,
        alt: "Retium artwork — hooded figure holding a glowing pumpkin",
        ratio: 1,
      },
    ],
  },
  {
    key: "fluton",
    title: "Fluton",
    project: "Fluton Apex",
    note: "Community artwork",
    items: [
      {
        src: flutonImage,
        alt: "Fluton artwork",
        ratio: 639 / 360,
      },
    ],
  },
  {
    key: "acepyr",
    title: "Acepyr",
    project: "Acepyr",
    note: "Community artwork",
    items: [
      {
        src: acepyrImage,
        alt: "Acepyr artwork — V3 is coming, pink droplet logo on dark water",
        ratio: 1,
      },
    ],
  },
  {
    key: "dlicom",
    title: "Dlicom App",
    project: "DlicomApp",
    note: "18 spotlights — a selection",
    items: [
      {
        src: dlicom1Image,
        alt: "Dlicom App spotlight artwork 1",
        ratio: 480 / 640,
      },
      {
        src: dlicom2Image,
        alt: "Dlicom App spotlight artwork 2",
        ratio: 1,
      },
      {
        src: dlicom3Image,
        alt: "Dlicom App spotlight artwork 3",
        ratio: 639 / 414,
      },
      {
        src: dlicom4Image,
        alt: "Dlicom App spotlight artwork 4",
        ratio: 480 / 640,
      },
      {
        src: dlicom5Image,
        alt: "Dlicom App spotlight artwork 5",
        ratio: 640 / 565,
      },
      {
        src: dlicom6Image,
        alt: "Dlicom App spotlight artwork 6",
        ratio: 1,
      },
      {
        src: dlicom7Image,
        alt: "Dlicom App spotlight artwork 7",
        ratio: 599 / 640,
      },
      {
        src: dlicom8Image,
        alt: "Dlicom App spotlight artwork 8",
        ratio: 1,
      },
    ],
  },
];

/** Flat list of every artwork, used by the lightbox */
export const allArtwork: (Artwork & { collection: string })[] = artwork.flatMap((c) =>
  c.items.map((item) => ({ ...item, collection: c.title }))
);

export const artCover = (key: ArtCollection["key"]) =>
  artwork.find((c) => c.key === key)?.items[0];
