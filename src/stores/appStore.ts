import { create } from "zustand";
import type { AppTheme, ToolSettings, DrawingTool } from "@/types";
import { getAppState, saveAppState, getProfile, saveProfile } from "@/lib/storage";
import { INK_COLORS_BASE } from "@/constants/tools";

interface AppStore {
  theme: AppTheme;
  setTheme: (theme: AppTheme) => void;
  toolSettings: ToolSettings;
  setTool: (tool: DrawingTool) => void;
  setColor: (color: string) => void;
  setSize: (size: number) => void;
  setOpacity: (opacity: number) => void;
  toggleDrawingMode: () => void;
  tutorialCompleted: boolean;
  completeTutorial: () => void;
  tutorialStep: number;
  setTutorialStep: (step: number) => void;
  tocOpen: boolean;
  toggleToc: () => void;
  stickerPanelOpen: boolean;
  toggleStickerPanel: () => void;
  bookmarkPanelOpen: boolean;
  toggleBookmarkPanel: () => void;
  layerPanelOpen: boolean;
  toggleLayerPanel: () => void;
  streakCount: number;
  updateStreak: () => void;
  availableColors: string[];
  unlockColorsForStreak: (streak: number) => void;
}

const savedState = getAppState();
const savedProfile = getProfile();

export const useAppStore = create<AppStore>((set, get) => ({
  theme: savedState.theme || "pink",

  setTheme: (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    const state = getAppState();
    saveAppState({ ...state, theme });
    set({ theme });
  },

  toolSettings: {
    tool: "pencil",
    color: "#1A1A1A",
    size: 3,
    opacity: 0.9,
    isDrawingMode: false,
  },

  setTool: (tool) => {
    const toolDefaults: Record<DrawingTool, { size: number; opacity: number }> = {
      pencil: { size: 3, opacity: 0.9 },
      marker: { size: 8, opacity: 1 },
      fountain: { size: 2, opacity: 0.95 },
      highlighter: { size: 16, opacity: 0.35 },
      charcoal: { size: 12, opacity: 0.6 },
      eraser: { size: 18, opacity: 1 },
      lasso: { size: 2, opacity: 0.8 },
      smudge: { size: 14, opacity: 0.5 },
      text: { size: 16, opacity: 1 },
    };
    const defaults = toolDefaults[tool] || { size: 4, opacity: 1 };
    set((state) => ({
      toolSettings: {
        ...state.toolSettings,
        tool,
        size: defaults.size,
        opacity: defaults.opacity,
        isDrawingMode: tool !== "text",
      },
    }));
  },

  setColor: (color) =>
    set((state) => ({ toolSettings: { ...state.toolSettings, color } })),

  setSize: (size) =>
    set((state) => ({ toolSettings: { ...state.toolSettings, size } })),

  setOpacity: (opacity) =>
    set((state) => ({ toolSettings: { ...state.toolSettings, opacity } })),

  toggleDrawingMode: () =>
    set((state) => ({
      toolSettings: {
        ...state.toolSettings,
        isDrawingMode: !state.toolSettings.isDrawingMode,
      },
    })),

  tutorialCompleted: savedState.tutorialCompleted,

  completeTutorial: () => {
    const state = getAppState();
    saveAppState({ ...state, tutorialCompleted: true });
    set({ tutorialCompleted: true });
  },

  tutorialStep: 0,
  setTutorialStep: (step) => set({ tutorialStep: step }),

  tocOpen: false,
  toggleToc: () => set((s) => ({ tocOpen: !s.tocOpen })),

  stickerPanelOpen: false,
  toggleStickerPanel: () => set((s) => ({ stickerPanelOpen: !s.stickerPanelOpen })),

  bookmarkPanelOpen: false,
  toggleBookmarkPanel: () => set((s) => ({ bookmarkPanelOpen: !s.bookmarkPanelOpen })),

  layerPanelOpen: false,
  toggleLayerPanel: () => set((s) => ({ layerPanelOpen: !s.layerPanelOpen })),

  streakCount: savedProfile.streak,

  updateStreak: () => {
    const profile = getProfile();
    const today = new Date().toDateString();
    if (profile.lastWrittenDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      const newStreak = profile.lastWrittenDate === yesterday ? profile.streak + 1 : 1;
      const updated = {
        ...profile,
        streak: newStreak,
        lastWrittenDate: today,
        longestStreak: Math.max(newStreak, profile.longestStreak),
      };
      saveProfile(updated);
      set({ streakCount: newStreak });
      get().unlockColorsForStreak(newStreak);
    }
  },

  availableColors: INK_COLORS_BASE,

  unlockColorsForStreak: (streak) => {
    const { INK_COLORS_UNLOCK_3, INK_COLORS_UNLOCK_7, INK_COLORS_UNLOCK_14 } = require("@/constants/tools");
    let colors = [...INK_COLORS_BASE];
    if (streak >= 3) colors = [...colors, ...INK_COLORS_UNLOCK_3];
    if (streak >= 7) colors = [...colors, ...INK_COLORS_UNLOCK_7];
    if (streak >= 14) colors = [...colors, ...INK_COLORS_UNLOCK_14];
    set({ availableColors: colors });
  },
}));

// Initialize theme on load
const initialTheme = savedState.theme || "pink";
document.documentElement.setAttribute("data-theme", initialTheme);
