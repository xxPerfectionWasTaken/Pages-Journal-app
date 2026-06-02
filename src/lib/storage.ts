import type { Journal, UserProfile, AppState, JournalPage, PageType, CoverStyle } from "@/types";
import { v4 as uuid } from "uuid";

const KEYS = {
  JOURNALS: "pages_journals",
  PROFILE: "pages_profile",
  APP_STATE: "pages_app_state",
};

// ======================== JOURNALS ========================
export function getJournals(): Journal[] {
  try {
    const raw = localStorage.getItem(KEYS.JOURNALS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveJournals(journals: Journal[]): void {
  localStorage.setItem(KEYS.JOURNALS, JSON.stringify(journals));
}

export function getJournalById(id: string): Journal | null {
  const journals = getJournals();
  return journals.find((j) => j.id === id) ?? null;
}

export function createJournal(
  title: string,
  coverStyle: CoverStyle,
  coverColor: string,
  description: string,
  defaultPageType: PageType
): Journal {
  const now = new Date().toISOString();
  const journal: Journal = {
    id: uuid(),
    title,
    coverStyle,
    coverColor,
    description,
    createdAt: now,
    updatedAt: now,
    pages: [createBlankPage(1, defaultPageType)],
    defaultPageType,
    bookmarks: [],
    tags: [],
  };

  const journals = getJournals();
  journals.push(journal);
  saveJournals(journals);
  return journal;
}

export function updateJournal(updated: Journal): void {
  const journals = getJournals();
  const idx = journals.findIndex((j) => j.id === updated.id);
  if (idx !== -1) {
    journals[idx] = { ...updated, updatedAt: new Date().toISOString() };
    saveJournals(journals);
  }
}

export function deleteJournal(id: string): void {
  const journals = getJournals().filter((j) => j.id !== id);
  saveJournals(journals);
}

export function createBlankPage(pageNumber: number, pageType: PageType): JournalPage {
  const defaultLayer = { id: uuid(), name: "Layer 1", visible: true, locked: false, opacity: 1 };
  return {
    id: uuid(),
    pageNumber,
    title: "",
    date: new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" }),
    pageType,
    strokes: [],
    textElements: [],
    stickers: [],
    media: [],
    layers: [defaultLayer],
    activeLayerId: defaultLayer.id,
    hasAudio: false,
    wordCount: 0,
    canvasData: undefined,
  };
}

export function addPageToJournal(journalId: string): JournalPage | null {
  const journal = getJournalById(journalId);
  if (!journal) return null;

  const newPage = createBlankPage(journal.pages.length + 1, journal.defaultPageType);
  journal.pages.push(newPage);
  updateJournal(journal);
  return newPage;
}

export function updatePage(journalId: string, pageId: string, updates: Partial<JournalPage>): void {
  const journal = getJournalById(journalId);
  if (!journal) return;

  const pageIdx = journal.pages.findIndex((p) => p.id === pageId);
  if (pageIdx !== -1) {
    journal.pages[pageIdx] = { ...journal.pages[pageIdx], ...updates };
    updateJournal(journal);
  }
}

// ======================== USER PROFILE ========================
export function getProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(KEYS.PROFILE);
    if (raw) return JSON.parse(raw);
  } catch { /* empty */ }

  const defaultProfile: UserProfile = {
    id: uuid(),
    name: "Journaler",
    streak: 0,
    longestStreak: 0,
    lastWrittenDate: "",
    totalPagesWritten: 0,
    totalWordsWritten: 0,
    unlockedColors: [],
    unlockedThemes: ["pink", "blue", "dark"],
    unlockedMarkers: [],
    achievements: [],
    joinedAt: new Date().toISOString(),
  };

  saveProfile(defaultProfile);
  return defaultProfile;
}

export function saveProfile(profile: UserProfile): void {
  localStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
}

export function updateStreak(profile: UserProfile): UserProfile {
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();

  let updatedProfile = { ...profile };

  if (profile.lastWrittenDate === today) {
    return profile; // Already wrote today
  } else if (profile.lastWrittenDate === yesterday) {
    updatedProfile.streak += 1;
  } else if (profile.lastWrittenDate !== today) {
    updatedProfile.streak = 1;
  }

  if (updatedProfile.streak > updatedProfile.longestStreak) {
    updatedProfile.longestStreak = updatedProfile.streak;
  }

  updatedProfile.lastWrittenDate = today;
  updatedProfile.totalPagesWritten += 1;

  saveProfile(updatedProfile);
  return updatedProfile;
}

// ======================== APP STATE ========================
export function getAppState(): AppState {
  try {
    const raw = localStorage.getItem(KEYS.APP_STATE);
    if (raw) return JSON.parse(raw);
  } catch { /* empty */ }

  return {
    theme: "pink",
    currentJournalId: null,
    currentPageIndex: 0,
    tutorialCompleted: false,
    tutorialStep: 0,
    sidebarOpen: false,
    tocOpen: false,
    stickerPanelOpen: false,
    bookmarkPanelOpen: false,
    layerPanelOpen: false,
  };
}

export function saveAppState(state: AppState): void {
  localStorage.setItem(KEYS.APP_STATE, JSON.stringify(state));
}
