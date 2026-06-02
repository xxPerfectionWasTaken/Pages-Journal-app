import type { DrawingTool } from "@/types";

export const INK_COLORS_BASE = [
  "#1A1A1A", // Near black
  "#2C3E50", // Dark slate
  "#E74C3C", // Red
  "#E67E22", // Orange
  "#F1C40F", // Yellow
  "#27AE60", // Green
  "#2980B9", // Blue
  "#9B59B6", // Purple
  "#1ABC9C", // Teal
  "#E91E8C", // Hot pink
  "#795548", // Brown
  "#607D8B", // Blue grey
  "#FFFFFF", // White
  "#F8BBD0", // Light pink
  "#BBDEFB", // Light blue
  "#C8E6C9", // Light green
];

export const INK_COLORS_UNLOCK_3 = [
  "#FF6B6B", // Coral
  "#FFE66D", // Lemon
  "#4ECDC4", // Turquoise
  "#45B7D1", // Sky
];

export const INK_COLORS_UNLOCK_7 = [
  "#FF9F43", // Warm orange
  "#EE5A24", // Deep red
  "#009432", // Forest green
  "#0652DD", // Royal blue
];

export const INK_COLORS_UNLOCK_14 = [
  "#FDA7DF", // Cotton candy
  "#D980FA", // Neon purple
  "#FD7272", // Salmon
  "#58B19F", // Sage green
];

export interface DrawingToolConfig {
  id: DrawingTool;
  name: string;
  icon: string;
  description: string;
  defaultSize: number;
  minSize: number;
  maxSize: number;
  defaultOpacity: number;
  cursor: string;
}

export const DRAWING_TOOLS: DrawingToolConfig[] = [
  {
    id: "pencil",
    name: "Pencil",
    icon: "✏️",
    description: "Fine pencil strokes with texture",
    defaultSize: 3,
    minSize: 1,
    maxSize: 20,
    defaultOpacity: 0.9,
    cursor: "crosshair",
  },
  {
    id: "marker",
    name: "Marker",
    icon: "🖊️",
    description: "Bold opaque marker",
    defaultSize: 8,
    minSize: 4,
    maxSize: 40,
    defaultOpacity: 1,
    cursor: "crosshair",
  },
  {
    id: "fountain",
    name: "Fountain Pen",
    icon: "🖋️",
    description: "Elegant variable-width pen",
    defaultSize: 2,
    minSize: 1,
    maxSize: 12,
    defaultOpacity: 0.95,
    cursor: "crosshair",
  },
  {
    id: "highlighter",
    name: "Highlighter",
    icon: "🌟",
    description: "Transparent color highlight",
    defaultSize: 16,
    minSize: 8,
    maxSize: 40,
    defaultOpacity: 0.35,
    cursor: "crosshair",
  },
  {
    id: "charcoal",
    name: "Charcoal",
    icon: "🪨",
    description: "Soft, smudgy charcoal effect",
    defaultSize: 12,
    minSize: 4,
    maxSize: 50,
    defaultOpacity: 0.6,
    cursor: "crosshair",
  },
  {
    id: "eraser",
    name: "Eraser",
    icon: "⬜",
    description: "Erase drawn content",
    defaultSize: 18,
    minSize: 4,
    maxSize: 80,
    defaultOpacity: 1,
    cursor: "crosshair",
  },
  {
    id: "text",
    name: "Text",
    icon: "T",
    description: "Add text to the page",
    defaultSize: 16,
    minSize: 10,
    maxSize: 72,
    defaultOpacity: 1,
    cursor: "text",
  },
];

export const STICKER_CATEGORIES = [
  {
    id: "nature",
    name: "Nature",
    stickers: ["🌸", "🌺", "🌻", "🌹", "🌷", "🍀", "🌿", "🍃", "🌱", "🍄", "🌊", "⛰️", "🌙", "⭐", "🌈", "☁️"],
  },
  {
    id: "emotions",
    name: "Emotions",
    stickers: ["😊", "🥰", "😂", "😭", "😤", "🥺", "😴", "🤔", "💭", "💫", "✨", "💖", "💝", "🎉", "🎊", "🎈"],
  },
  {
    id: "food",
    name: "Food & Drinks",
    stickers: ["☕", "🍵", "🧁", "🍰", "🍩", "🍪", "🍓", "🍑", "🍋", "🍇", "🌮", "🍕", "🍜", "🧃", "🍷", "🍺"],
  },
  {
    id: "objects",
    name: "Objects",
    stickers: ["📚", "📝", "✏️", "🖊️", "📖", "🔖", "📌", "📎", "🗂️", "💼", "🎒", "🏠", "🎵", "🎨", "🖼️", "📷"],
  },
  {
    id: "symbols",
    name: "Symbols",
    stickers: ["❤️", "💙", "💚", "💛", "🧡", "💜", "🖤", "🤍", "♾️", "☯️", "✝️", "☪️", "🔱", "⚜️", "🌀", "💎"],
  },
  {
    id: "stamps",
    name: "Stamps",
    stickers: ["🎯", "🏆", "🥇", "⭐", "💯", "✅", "❌", "⚡", "🔥", "💥", "🎪", "🎭", "🃏", "🎲", "🧩", "🎮"],
  },
];

export const WASHI_TAPES = [
  { id: "floral-pink", color: "#F9A8C9", pattern: "floral", label: "Floral Pink" },
  { id: "stripe-blue", color: "#93C5FD", pattern: "stripe", label: "Stripe Blue" },
  { id: "dot-mint", color: "#6EE7B7", pattern: "dots", label: "Dot Mint" },
  { id: "star-gold", color: "#FCD34D", pattern: "stars", label: "Star Gold" },
  { id: "check-red", color: "#FCA5A5", pattern: "check", label: "Check Red" },
  { id: "zigzag-purple", color: "#C4B5FD", pattern: "zigzag", label: "Zigzag Purple" },
];

export const ACHIEVEMENTS = [
  { id: "first-page", name: "First Words", description: "Write your very first page", emoji: "✍️", streakRequired: 0 },
  { id: "streak-3", name: "Habit Forming", description: "3 day writing streak", emoji: "🌱", streakRequired: 3 },
  { id: "streak-7", name: "Week Warrior", description: "7 day writing streak", emoji: "🔥", streakRequired: 7 },
  { id: "streak-14", name: "Dedicated Journaler", description: "14 day writing streak", emoji: "💪", streakRequired: 14 },
  { id: "streak-30", name: "Monthly Master", description: "30 day writing streak", emoji: "🏆", streakRequired: 30 },
  { id: "pages-10", name: "Page Turner", description: "Write 10 pages total", emoji: "📖", streakRequired: 0 },
  { id: "artist", name: "The Artist", description: "Use 5 different drawing tools", emoji: "🎨", streakRequired: 0 },
  { id: "decorator", name: "Decorator", description: "Add 10 stickers to pages", emoji: "🌟", streakRequired: 0 },
];
