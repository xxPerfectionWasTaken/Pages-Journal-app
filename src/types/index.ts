export type AppTheme = "pink" | "blue" | "dark";

export type PageType = "blank" | "lined" | "dotgrid" | "graph" | "parchment";

export type DrawingTool =
  | "pencil"
  | "marker"
  | "fountain"
  | "charcoal"
  | "eraser"
  | "lasso"
  | "smudge"
  | "highlighter"
  | "ruler"
  | "text";

export type CoverStyle =
  | "classic-pink"
  | "classic-blue"
  | "leather-brown"
  | "leather-black"
  | "canvas-cream"
  | "grimoire"
  | "datapad"
  | "comic"
  | "floral"
  | "minimal-white"
  | "minimal-dark";

export interface DrawingStroke {
  id: string;
  tool: DrawingTool;
  color: string;
  size: number;
  opacity: number;
  points: { x: number; y: number }[];
  layerId: string;
}

export interface TextElement {
  id: string;
  x: number;
  y: number;
  text: string;
  fontSize: number;
  color: string;
  fontFamily: string;
  layerId: string;
}

export interface StickerPlacement {
  id: string;
  stickerId: string;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  emoji?: string;
  imageUrl?: string;
  customPng?: string;
}

export interface MediaEmbed {
  id: string;
  type: "image" | "audio";
  url: string;
  x: number;
  y: number;
  width: number;
  height: number;
  pinType: "paperclip" | "tape";
  rotation: number;
}

export interface Layer {
  id: string;
  name: string;
  visible: boolean;
  locked: boolean;
  opacity: number;
}

export interface Bookmark {
  id: string;
  pageIndex: number;
  color: string;
  label: string;
}

export interface JournalPage {
  id: string;
  pageNumber: number;
  title: string;
  date: string;
  pageType: PageType;
  strokes: DrawingStroke[];
  textElements: TextElement[];
  stickers: StickerPlacement[];
  media: MediaEmbed[];
  layers: Layer[];
  activeLayerId: string;
  hasAudio: boolean;
  audioUrl?: string;
  wordCount: number;
  canvasData?: string;
}

export interface Journal {
  id: string;
  title: string;
  coverStyle: CoverStyle;
  coverColor: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  pages: JournalPage[];
  defaultPageType: PageType;
  bookmarks: Bookmark[];
  tags: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  streak: number;
  longestStreak: number;
  lastWrittenDate: string;
  totalPagesWritten: number;
  totalWordsWritten: number;
  unlockedColors: string[];
  unlockedThemes: AppTheme[];
  unlockedMarkers: string[];
  achievements: Achievement[];
  joinedAt: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  emoji: string;
  unlockedAt: string;
}

export interface AppState {
  theme: AppTheme;
  currentJournalId: string | null;
  currentPageIndex: number;
  tutorialCompleted: boolean;
  tutorialStep: number;
  sidebarOpen: boolean;
  tocOpen: boolean;
  stickerPanelOpen: boolean;
  bookmarkPanelOpen: boolean;
  layerPanelOpen: boolean;
}

export interface ToolSettings {
  tool: DrawingTool;
  color: string;
  size: number;
  opacity: number;
  isDrawingMode: boolean;
}
