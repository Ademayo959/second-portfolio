/**
 * All portfolio content lives here so you can edit text, links and images
 * without touching the components.
 *
 * Text fields that accept **double asterisks** render those words in bold
 * (dark) the same way the design highlights key phrases.
 *
 * Items marked `TODO` are placeholders: either the info wasn't on mayowa.tech
 * or the resume, or it was copied from the design. Replace them with your own.
 */
import type { IconType } from "react-icons";
import {
  FaBrain,
  FaArrowTrendUp,
  FaBuildingColumns,
  FaCode,
  FaGithub,
  FaLaptopCode,
  FaLayerGroup,
  FaLinkedinIn,
  FaMagnifyingGlass,
  FaMessage,
  FaPenNib,
  FaServer,
  FaWhatsapp,
  FaXTwitter,
  FaEnvelope,
  FaRocket,
  FaBriefcase,
  FaHeart,
  FaPen,
  FaToolbox,
} from "react-icons/fa6";
import {
  SiClaude,
  SiExpress,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGreensock,
  SiHackerrank,
  SiJavascript,
  SiLeetcode,
  SiMastercard,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiPayoneer,
  SiPaypal,
  SiReact,
  SiResend,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVisa,
  SiWise,
  SiPwa,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { LuHand, LuLaptop, LuPackage, LuSailboat, LuTrendingUp, LuVote } from "react-icons/lu";

export type Tech = { name: string; icon: IconType; color: string };

const tech = {
  react: { name: "React", icon: SiReact, color: "#149eca" },
  next: { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
  ts: { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  js: { name: "JavaScript", icon: SiJavascript, color: "#e5c100" },
  tailwind: { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06b6d4" },
  node: { name: "Node.js", icon: SiNodedotjs, color: "#5fa04e" },
  express: { name: "Express", icon: SiExpress, color: "#000000" },
  mongo: { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
  firebase: { name: "Firebase", icon: SiFirebase, color: "#f5a000" },
  vercel: { name: "Vercel", icon: SiVercel, color: "#000000" },
  resend: { name: "Resend", icon: SiResend, color: "#000000" },
  npm: { name: "npm", icon: SiNpm, color: "#cb3837" },
  gsap: { name: "GSAP", icon: SiGreensock, color: "#0ae448" },
  git: { name: "Git", icon: SiGit, color: "#f05032" },
  github: { name: "GitHub", icon: SiGithub, color: "#181717" },
  pwa: { name: "PWA", icon: SiPwa, color: "#5a0fc8" },
} satisfies Record<string, Tech>;

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */

export const profile = {
  firstName: "Olúwàmâyõwá",
  fullName: "Olúwàmâyõwá Adeleye Charles",
  logo: "/images/logo.jpg",
  // TODO: the design says "Assalamu Alaikum". Change to any greeting you like.
  greeting: "Hey there, welcome",
  greetingIcon: LuHand,
  badge: "AI-Assisted Builder",
  tagline: "Building tools students **actually use**",
  taglineIcon: LuLaptop,
  email: "ademayo234@gmail.com",
  whatsapp:
    "https://wa.me/2347039889722?text=Hey%20Mayowa%2C%20I%20found%20your%20portfolio.",
  resume: "/resume.pdf",
  location: "Akure, Nigeria",
};

export const cta = {
  // TODO: point this at a Google Meet / Calendly link if you have one.
  label: "Book a Free Meeting",
  href: profile.whatsapp,
};

export const navLinks: { label: string; href: string; icon: IconType }[] = [
  { label: "Experience", href: "#experience", icon: FaBriefcase },
  { label: "Projects", href: "#projects", icon: FaLayerGroup },
  { label: "Beyond Work", href: "#beyond", icon: FaHeart },
  { label: "Blog", href: "#blog", icon: FaPen },
  { label: "Toolkit", href: "#tools", icon: FaToolbox },
];

export const socials: { label: string; href: string; icon: IconType }[] = [
  { label: "GitHub", href: "https://github.com/Ademayo959", icon: FaGithub },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/adeleye-mayowa-75a937359/",
    icon: FaLinkedinIn,
  },
  { label: "X", href: "https://x.com/build_pixels", icon: FaXTwitter },
  { label: "WhatsApp", href: profile.whatsapp, icon: FaWhatsapp },
  { label: "LeetCode", href: "https://leetcode.com/u/ademayo/", icon: SiLeetcode },
  { label: "npm", href: "https://www.npmjs.com/", icon: SiNpm }, // TODO: your npm profile URL
  { label: "Email", href: `mailto:${profile.email}`, icon: FaEnvelope },
];

/* ------------------------------------------------------------------ */
/* Career experience                                                   */
/* ------------------------------------------------------------------ */

export const experienceFilters = [
  "All",
  "Freelance",
  "Products",
  "Open Source",
] as const;
export type ExperienceFilter = (typeof experienceFilters)[number];

export type Experience = {
  logo: { src?: string; icon?: IconType; text: string; color?: string };
  role: string;
  company: string;
  location: string;
  date: string;
  category: Exclude<ExperienceFilter, "All">;
  paragraphs: string[];
  stackLabel?: string;
  stack?: Tech[];
  link?: string;
};

export const experiences: Experience[] = [
  {
    logo: { src: "/logos/votelive.png", text: "VoteLive", color: "#1a73e8" },
    role: "Founder & Engineer",
    company: "VoteLive",
    location: "FUTA, Akure",
    date: "Year: 2026",
    category: "Products",
    paragraphs: [
      "Pitched a student election platform to my department's electoral committee and Head of Department, and it ran **the department's first online election**. Stopped a live attack of ~100 fake elections and prevented double voting with **matric-number checks** and **atomic Firestore transactions**.",
    ],
    stackLabel: "Built With",
    stack: [tech.react, tech.firebase, tech.tailwind],
    link: "https://votelive.click",
  },
  {
    logo: { text: "Grainsbank", color: "#2f5d34" },
    role: "Freelance Full-Stack Developer",
    company: "Grainsbank",
    location: "Remote",
    date: "Year: 2026", // TODO: confirm dates
    category: "Freelance",
    paragraphs: [
      "Designed and built the entire agricultural marketplace **solo**: public pages, buyer signup and login, a **product marketplace with search and filters**, quote requests, and an **admin dashboard** for managing products and tracking requests.",
    ],
    stackLabel: "Built With",
    stack: [tech.next, tech.ts, tech.firebase, tech.tailwind],
    link: "https://grainsbank.org",
  },
  {
    logo: { src: "/logos/mastery.png", text: "Mastery Workforce", color: "#0f2f5c" },
    role: "Freelance Web Developer",
    company: "Mastery Workforce PEO Limited",
    location: "Remote",
    date: "Year: 2026", // TODO: confirm dates
    category: "Freelance",
    paragraphs: [
      "Built and deployed the client's recruitment site on **their own domain**, with a working **contact form (Resend)** and a sitemap submitted to **Google Search Console**.",
    ],
    stackLabel: "Built With",
    stack: [tech.next, tech.tailwind, tech.vercel, tech.resend],
    link: "https://masteryworkforce.com",
  },
  {
    logo: { src: "/logos/futaevents.png", text: "futaEVENTS", color: "#111111" },
    role: "Builder",
    company: "futaEVENTS",
    location: "FUTA, Akure",
    date: "Year: 2026",
    category: "Products",
    paragraphs: [
      "Shipped v1 of a **campus events app** so FUTA students can actually keep track of what's happening on campus. Now **rebuilding it with two other students**.",
    ],
    stackLabel: "Built With",
    stack: [tech.mongo, tech.express, tech.react, tech.node, tech.pwa],
    link: "https://futaevents.vercel.app",
  },
  {
    logo: { icon: LuSailboat, text: "Sailor", color: "#0b1f3a" },
    role: "Creator & Maintainer",
    company: "Sailor (Open Source)",
    location: "GitHub",
    date: "Year: 2026", // TODO: confirm dates
    category: "Open Source",
    paragraphs: [
      // TODO: add one line on what the tool does technically.
      "Created and maintain an **open-source tool that turns a GitHub profile into a portfolio site**, and merged a contribution from an **external developer**.",
    ],
    link: "https://github.com/Ademayo959",
  },
  {
    logo: { src: "/logos/cascade.png", text: "Cascade.js", color: "#1e3a8a" },
    role: "Author",
    company: "Cascade.js",
    location: "Published on npm",
    date: "Year: 2025",
    category: "Open Source",
    paragraphs: [
      "Published a **declarative form-validation library** on npm, so developers write human-readable rules instead of **regex headaches**.",
      "Wrote the **documentation site** and use it in my own projects, including VoteLive's signup.",
    ],
    link: "https://cascadejs.netlify.app",
  },
];

/* ------------------------------------------------------------------ */
/* Academic journey                                                    */
/* ------------------------------------------------------------------ */

export const education: {
  school: string;
  degree: string;
  date: string;
  logo?: string;
  initials: string;
}[] = [
  // TODO: replace with your primary/secondary school details.
  {
    school: "Nifmat High School, Ikorodu",
    degree: "WAEC (Science)",
    date: "Passing Year · 2024",
    initials: "SS3",
  },
  {
    school: "Federal University of Technology, Akure",
    degree: "B.Tech Software Engineering",
    date: "300 Level · Class of 2028",
    initials: "FUTA",
  },
  {
    school: "Self-Taught & Online",
    degree: "DSA · NeetCode 150",
    date: "Ongoing",
    initials: "</>",
  },
];

/* ------------------------------------------------------------------ */
/* Tools & capabilities                                                */
/* ------------------------------------------------------------------ */

export type ToolGroup = { label: string; icon: IconType; tools: Tech[] };

export const toolGroups: {
  research: ToolGroup;
  frontend: ToolGroup;
  backend: ToolGroup;
  ship: ToolGroup;
} = {
  research: {
    label: "Research & Learning",
    icon: FaMagnifyingGlass,
    tools: [
      { name: "Claude", icon: SiClaude, color: "#d97757" },
      { name: "LeetCode", icon: SiLeetcode, color: "#ffa116" },
      { name: "HackerRank", icon: SiHackerrank, color: "#00ea64" },
      { name: "VS Code", icon: VscVscode, color: "#0078d4" },
      tech.github,
    ],
  },
  frontend: {
    label: "Frontend & UI",
    icon: FaPenNib,
    tools: [tech.react, tech.next, tech.ts, tech.tailwind],
  },
  backend: {
    label: "Backend & Data",
    icon: FaServer,
    tools: [tech.node, tech.express, tech.mongo, tech.firebase],
  },
  ship: {
    label: "Ship & Animate",
    icon: FaRocket,
    tools: [tech.vercel, tech.git, tech.npm, tech.gsap],
  },
};

/* ------------------------------------------------------------------ */
/* Recent projects (scrolling row)                                     */
/* ------------------------------------------------------------------ */

export const projects: { name: string; image: string; href: string }[] = [
  { name: "VoteLive", image: "/projects/votelive.jpg", href: "https://votelive.click" },
  { name: "Grainsbank", image: "/projects/grainsbank.jpg", href: "https://grainsbank.org" },
  { name: "Reekol", image: "/projects/reekol.jpg", href: "https://reekol.vercel.app" },
  { name: "Mastery Workforce", image: "/projects/mastery.jpg", href: "https://masteryworkforce.com" },
  { name: "futaEVENTS", image: "/projects/futaevents.jpg", href: "https://futaevents.vercel.app" },
  { name: "Cascade.js", image: "/projects/cascade.jpg", href: "https://cascadejs.netlify.app" },
];

export const projectsCta = {
  label: "View More on GitHub",
  href: "https://github.com/Ademayo959",
};

/* ------------------------------------------------------------------ */
/* How I work                                                          */
/* ------------------------------------------------------------------ */

export const process: {
  title: string;
  text: string;
  icon: IconType;
  image: string;
  imagePosition?: string;
}[] = [
  {
    title: "Spot the Real Problem",
    text: "Notice what's broken around me, and understand who it hurts and what really needs fixing.",
    icon: FaBrain,
    image: "/images/mirror-selfie-shirt.jpg",
    imagePosition: "40% 20%",
  },
  {
    title: "Plan It Clearly",
    text: "Break it into simple pieces, plan the architecture and pick the right tools before writing code.",
    icon: FaMagnifyingGlass,
    image: "/images/portrait-square.jpg",
    imagePosition: "50% 30%",
  },
  {
    title: "Build & Improve",
    text: "Ship it, watch real people use it, then fix, test and refine until it feels right.",
    icon: FaArrowTrendUp,
    image: "/images/arms-spread-portrait.jpg",
    imagePosition: "50% 40%",
  },
];

/* ------------------------------------------------------------------ */
/* Ways to work together                                               */
/* ------------------------------------------------------------------ */

export const services: {
  title: string;
  text: string;
  icon: IconType;
  tint: string;
  price: string;
  href: string;
}[] = [
  {
    title: "Frontend Development",
    text: "Interfaces that feel considered, not thrown together, built with React and Next.js.",
    icon: FaLaptopCode,
    tint: "bg-tint-purple",
    price: "$50", // TODO: your rates (copied from the design)
    href: profile.whatsapp,
  },
  {
    title: "Full-Stack Web Apps",
    text: "Front ends wired to a real backend, with auth, databases and admin dashboards.",
    icon: FaCode,
    tint: "bg-tint-orange",
    price: "$50",
    href: profile.whatsapp,
  },
  {
    title: "Landing Pages & SEO",
    text: "Fast business sites that clients can find, with domains, email and Search Console set up.",
    icon: FaMessage,
    tint: "bg-tint-green",
    price: "$80",
    href: profile.whatsapp,
  },
];

// TODO: keep only the payment methods you actually accept.
export const paymentMethods: Tech[] = [
  { name: "Bank Transfer", icon: FaBuildingColumns, color: "#111111" },
  { name: "PayPal", icon: SiPaypal, color: "#003087" },
  { name: "Payoneer", icon: SiPayoneer, color: "#ff4800" },
  { name: "Wise", icon: SiWise, color: "#163300" },
  { name: "Visa", icon: SiVisa, color: "#1a1f71" },
  { name: "Mastercard", icon: SiMastercard, color: "#eb001b" },
];

/* ------------------------------------------------------------------ */
/* Beyond the work                                                     */
/* ------------------------------------------------------------------ */

export const beyond = {
  main: {
    title: "Building in Public",
    paragraphs: [
      "I want to **understand computers deeply, not just use them**. I believe I can solve the problems around me with the skills I have, so instead of waiting for someone else, I build the fix myself.",
      "Outside code I'm into **history, tech, Silicon Valley and YC stories, travel and space**. I'm working toward a **global engineering career**, one shipped project at a time.",
    ],
    awardsLabel: "Milestones",
    awards: [
      { text: "VoteLive · Department's first online election", icon: LuVote },
      { text: "Build-in-public post · 24.6k views on X", icon: LuTrendingUp },
      { text: "Cascade.js · Published on npm", icon: LuPackage },
    ],
  },
  gallery: [
    { src: "/images/mirror-selfie.jpg", alt: "Olúwàmâyõwá" },
    { src: "/images/arms-spread.jpg", alt: "Olúwàmâyõwá at the waterfront" },
    { src: "/images/steve.jpg", alt: "Steve Jobs" },
    { src: "/images/jesus.jpg", alt: "Jesus" },
    { src: "/images/portrait-square.jpg", alt: "Olúwàmâyõwá" },
    { src: "/images/mark.jpg", alt: "Mark Zuckerberg" },
    { src: "/projects/grainsbank.jpg", alt: "Grainsbank" },
    { src: "/images/vusi.jpg", alt: "Vusi Thembekwayo" },
    { src: "/projects/cascade.jpg", alt: "Cascade.js" },
    { src: "/images/robert.jpg", alt: "Robert Herjavec" },
    { src: "/images/beside-statue.jpg", alt: "Olúwàmâyõwá beside a statue" },
    { src: "/images/portrait-2.jpg", alt: "Olúwàmâyõwá" },
  ],
  side: {
    title: "Side Quest: Data Structures & Algorithms",
    text: "I'm getting better at DSA one problem at a time with **daily LeetCode (NeetCode 150)** and HackerRank practice. Currently a noob, but we're getting there.",
  },
  contribution: {
    label: "Currently",
    items: [
      { text: "Learning · Next.js, TypeScript & Backend" },
      { text: "Practising · NeetCode 150", link: { label: "LeetCode", href: "https://leetcode.com/u/ademayo/" } },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Blog                                                                */
/* ------------------------------------------------------------------ */

export const posts: { title: string; image: string; href: string; readTime: string }[] = [
  {
    // TODO: link the exact post
    title: "Building My Portfolio in Public: 24.6k Views Later",
    image: "/projects/portfolio.jpg",
    href: "https://x.com/build_pixels",
    readTime: "3 min read",
  },
];

export const blogCta = { label: "View All Posts", href: "https://x.com/build_pixels" };

/* ------------------------------------------------------------------ */
/* Marquee + footer                                                    */
/* ------------------------------------------------------------------ */

export const marqueeWords = [
  "Staying Curious",
  "Deep Debugging",
  "Shipping Fast",
  "Flow State",
  "Learning Every Day",
  "Building in Public",
  "MOTION!!!",
];

export const footer = {
  heading: "Good ideas. Bad ideas. All welcome.",
  subheading: "Send them all. We'll shape it together.",
  madeWith: "Made with curiosity, care & coffee.",
  copyright: "2026 Olúwàmâyõwá. All rights reserved.",
  signature: "Olúwàmâyõwá",
};
