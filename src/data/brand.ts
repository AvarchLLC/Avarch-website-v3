export type Swatch = {
  name: string;
  hex: string;
  role: string;
};

export type BrandAssetLink = {
  label: string;
  href: string;
  note?: string;
  download?: boolean;
};

export type BrandLogo = {
  label: string;
  src: string;
  /** Preview surface background */
  surface: "light" | "dark" | "lagoon";
  downloadHref?: string;
};

export type BrandKit = {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  kitUrl: string;
  kitLabel: string;
  siteUrl: string;
  palette: Swatch[];
  logos: BrandLogo[];
  extraLinks?: BrandAssetLink[];
};

export const avarchPalette: Swatch[] = [
  { name: "Paper", hex: "#F6F8F5", role: "Primary page canvas" },
  { name: "Paper 2", hex: "#E8F0EC", role: "Secondary surface" },
  { name: "Ink", hex: "#0F2324", role: "Primary text & borders" },
  { name: "Ink 2", hex: "#31474A", role: "Body copy" },
  { name: "Lagoon 200", hex: "#B5E8DC", role: "Primary brand fill" },
  { name: "Lagoon 400", hex: "#5CCBB7", role: "Highlights & markers" },
  { name: "Lagoon 600", hex: "#147F72", role: "Large accents" },
  { name: "Lagoon 800", hex: "#0C5650", role: "Accessible text on light" },
  { name: "Peach 200", hex: "#FFDCCD", role: "Secondary warm accent" },
];

export const avarchTypography = [
  {
    name: "Fraunces",
    role: "Display & editorial headlines",
    sample: "Tools, media & education for Ethereum.",
    className: "font-serif",
  },
  {
    name: "Geist",
    role: "UI, body copy & navigation",
    sample: "Building open tools and publications for Ethereum since 2017.",
    className: "font-sans",
  },
  {
    name: "Geist Mono",
    role: "Eyebrows, metadata & hex codes",
    sample: "EST. 2017 · AVARCH LLC · #B5E8DC",
    className: "font-mono text-sm tracking-wider uppercase",
  },
];

export const avarchLogos: BrandLogo[] = [
  {
    label: "Primary mark (Dark on light)",
    src: "/img/brand/mark.png",
    surface: "light",
    downloadHref: "/brand/avarch/avarch-mark-dark.png",
  },
  {
    label: "Lagoon mark (On ink)",
    src: "/img/brand/mark-lagoon.png",
    surface: "dark",
    downloadHref: "/brand/avarch/avarch-mark-lagoon.png",
  },
  {
    label: "Light mark (On ink)",
    src: "/img/brand/mark-light.png",
    surface: "dark",
    downloadHref: "/brand/avarch/avarch-mark-light.png",
  },
  {
    label: "Transparent mark (On lagoon)",
    src: "/img/brand/nobg.png",
    surface: "lagoon",
    downloadHref: "/brand/avarch/avarch-mark-transparent.png",
  },
];

export const ecosystemBrands: BrandKit[] = [
  {
    id: "etherworld",
    name: "EtherWorld",
    category: "Media & Research · Est. 2017",
    tagline: "Ethereum news, protocol explainers, and network upgrade coverage.",
    description:
      "Warm editorial identity anchored on dark obsidian with crimson and bronze accents.",
    kitUrl: "https://etherworld.co/brand/",
    kitLabel: "Open EtherWorld brand kit",
    siteUrl: "https://etherworld.co",
    palette: [
      { name: "Obsidian Ground", hex: "#0F0C09", role: "Primary dark canvas" },
      { name: "Ether Crimson", hex: "#8B1E2D", role: "Primary brand accent" },
      { name: "Editorial Bronze", hex: "#9A7448", role: "Hairlines & strokes" },
      { name: "Warm Gold", hex: "#DCB27A", role: "Highlights & focus" },
    ],
    logos: [
      {
        label: "EtherWorld badge",
        src: "/img/icons/etherworld_badge.png",
        surface: "light",
      },
      {
        label: "EtherWorld mark (external)",
        src: "https://etherworld.co/brand/mark.png",
        surface: "dark",
      },
    ],
  },
  {
    id: "eipsinsight",
    name: "EIPsInsight",
    category: "Data & Analytics · Est. 2022",
    tagline: "Ethereum Standards Intelligence for EIPs, ERCs, and RIPs.",
    description:
      "Clean analytical palette pairing emerald and cyan signals against high-contrast obsidian and light surfaces.",
    kitUrl: "https://eipsinsight.com/assets",
    kitLabel: "Open EIPsInsight assets",
    siteUrl: "https://eipsinsight.com",
    palette: [
      { name: "Emerald", hex: "#10B981", role: "Primary brand accent" },
      { name: "Cyan", hex: "#22D3EE", role: "Analytics & highlights" },
      { name: "Amber", hex: "#F59E0B", role: "Status & signals" },
      { name: "Obsidian", hex: "#0C0F0E", role: "Dark surface" },
      { name: "Light Surface", hex: "#F7F9F8", role: "Light canvas" },
    ],
    logos: [
      {
        label: "EIPsInsight mark",
        src: "/img/logos/eipsinsight.png",
        surface: "light",
      },
      {
        label: "EIPsInsight combined (white)",
        src: "https://eipsinsight.com/brand/logov2/eipsinsight_logo_combined%5Bwhite%5D.png",
        surface: "dark",
      },
    ],
  },
  {
    id: "ethshala",
    name: "EthShala",
    category: "Education · Campus & Cohorts",
    tagline: "Structured Ethereum courses, campus workshops, and student builders.",
    description:
      "Deep forest and emerald palette built for developer education and cohort materials.",
    kitUrl: "https://www.ethshala.com/assets",
    kitLabel: "Open EthShala assets",
    siteUrl: "https://www.ethshala.com",
    palette: [
      { name: "Emerald", hex: "#10B981", role: "Primary accent" },
      { name: "Mint", hex: "#34D399", role: "Highlights & interactive" },
      { name: "Deep Forest", hex: "#075945", role: "Surface & fills" },
      { name: "Night Ground", hex: "#0A0C0B", role: "Dark canvas" },
    ],
    logos: [
      {
        label: "EthShala mark",
        src: "/img/icons/ethshala_logo.png",
        surface: "light",
      },
      {
        label: "EthShala wordmark (white)",
        src: "https://www.ethshala.com/brand/ethshala_integrated_white.png",
        surface: "dark",
      },
    ],
  },
  {
    id: "eiphub",
    name: "EIPHub",
    category: "Community & Events",
    tagline: "Ethereum Improvement Proposals community hub, workshops, and events.",
    description:
      "Vibrant deep-space palette using indigo, violet, and cyan gradients for event and community collateral.",
    kitUrl: "https://github.com/AvarchLLC/eiphub/tree/main/public/Assets",
    kitLabel: "Browse EIPHub Assets on GitHub",
    siteUrl: "https://github.com/AvarchLLC/eiphub",
    palette: [
      { name: "Deep Space", hex: "#07080F", role: "Primary dark canvas" },
      { name: "Indigo", hex: "#6366F1", role: "Primary accent" },
      { name: "Violet", hex: "#818CF8", role: "Secondary highlight" },
      { name: "Cyan", hex: "#06B6D4", role: "Gradient & focus" },
    ],
    logos: [
      {
        label: "EIPHub lockup (white)",
        src: "https://raw.githubusercontent.com/AvarchLLC/eiphub/main/public/Assets/images/eiphub-white.png",
        surface: "dark",
      },
      {
        label: "EIPHub preview",
        src: "https://raw.githubusercontent.com/AvarchLLC/eiphub/main/public/Assets/images/eiphub-preview.png",
        surface: "dark",
      },
    ],
  },
];
