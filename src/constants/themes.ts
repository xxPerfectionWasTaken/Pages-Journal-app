import type { AppTheme, CoverStyle } from "@/types";

export const THEMES: {
  id: AppTheme;
  name: string;
  description: string;
  preview: string[];
}[] = [
  {
    id: "pink",
    name: "Rose Garden",
    description: "Soft pinks & warm whites",
    preview: ["#F9A8C9", "#FDE8F1", "#FFFFFF", "#E879A0"],
  },
  {
    id: "blue",
    name: "Morning Sky",
    description: "Calm blues & crisp whites",
    preview: ["#93C5FD", "#DBEAFE", "#FFFFFF", "#3B82F6"],
  },
  {
    id: "dark",
    name: "Midnight Ink",
    description: "Deep darks & rich purples",
    preview: ["#7C3AED", "#1A1A2E", "#0F0F1A", "#A855F7"],
  },
];

export const COVER_STYLES: {
  id: CoverStyle;
  name: string;
  description: string;
  gradient: string;
  textColor: string;
  locked?: boolean;
  unlockStreak?: number;
}[] = [
  {
    id: "classic-pink",
    name: "Rose Petal",
    description: "Soft rose gradient",
    gradient: "linear-gradient(135deg, #F9A8C9 0%, #E879A0 100%)",
    textColor: "#fff",
  },
  {
    id: "classic-blue",
    name: "Ocean Calm",
    description: "Serene blue gradient",
    gradient: "linear-gradient(135deg, #93C5FD 0%, #3B82F6 100%)",
    textColor: "#fff",
  },
  {
    id: "leather-brown",
    name: "Worn Leather",
    description: "Classic brown leather",
    gradient: "linear-gradient(135deg, #92400E 0%, #5C2D0B 100%)",
    textColor: "#F5E6D3",
  },
  {
    id: "leather-black",
    name: "Midnight Leather",
    description: "Sleek black leather",
    gradient: "linear-gradient(135deg, #1F1F1F 0%, #0A0A0A 100%)",
    textColor: "#E5E5E5",
  },
  {
    id: "canvas-cream",
    name: "Canvas",
    description: "Natural cream canvas",
    gradient: "linear-gradient(135deg, #F5F0E8 0%, #E8DDD0 100%)",
    textColor: "#5C4A3A",
  },
  {
    id: "grimoire",
    name: "Ancient Grimoire",
    description: "Mystical dark tome",
    gradient: "linear-gradient(135deg, #1A0A2E 0%, #2D0A1E 100%)",
    textColor: "#D4AF37",
    locked: true,
    unlockStreak: 7,
  },
  {
    id: "datapad",
    name: "Futuristic Datapad",
    description: "Cyberpunk digital",
    gradient: "linear-gradient(135deg, #0A0F1E 0%, #061028 100%)",
    textColor: "#00FFD4",
    locked: true,
    unlockStreak: 14,
  },
  {
    id: "comic",
    name: "Comic Book",
    description: "Bold and colorful",
    gradient: "linear-gradient(135deg, #FFDD00 0%, #FF4D4D 50%, #4D79FF 100%)",
    textColor: "#1A1A1A",
    locked: true,
    unlockStreak: 21,
  },
  {
    id: "floral",
    name: "Floral Garden",
    description: "Blooming garden",
    gradient: "linear-gradient(135deg, #86EFAC 0%, #4ADE80 50%, #22C55E 100%)",
    textColor: "#14532D",
  },
  {
    id: "minimal-white",
    name: "Pure White",
    description: "Clean minimal white",
    gradient: "linear-gradient(135deg, #FFFFFF 0%, #F5F5F5 100%)",
    textColor: "#333333",
  },
  {
    id: "minimal-dark",
    name: "Deep Space",
    description: "Dark with purple hue",
    gradient: "linear-gradient(135deg, #4C1D95 0%, #1E1B4B 100%)",
    textColor: "#C4B5FD",
    locked: true,
    unlockStreak: 5,
  },
];
