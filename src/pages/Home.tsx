import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/layout/Header";
import BookCover from "@/components/features/BookCover";
import CreateJournalModal from "@/components/features/CreateJournalModal";
import StreakWidget from "@/components/features/StreakWidget";
import Tutorial from "@/components/features/Tutorial";
import { useAppStore } from "@/stores/appStore";
import {
  getJournals,
  createJournal,
  deleteJournal,
  getAppState,
  saveAppState,
} from "@/lib/storage";
import type { Journal, CoverStyle, PageType } from "@/types";
import { Plus, BookOpen, Flame } from "lucide-react";
import { toast } from "sonner";
import shelfHero from "@/assets/shelf-hero.jpg";

export default function Home() {
  const navigate = useNavigate();
  const { tutorialCompleted, completeTutorial } = useAppStore();
  const [journals, setJournals] = useState<Journal[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [showTutorial, setShowTutorial] = useState(!tutorialCompleted);
  const [showStats, setShowStats] = useState(false);

  useEffect(() => {
    setJournals(getJournals());
  }, []);

  const handleCreate = (
    title: string,
    coverStyle: CoverStyle,
    coverColor: string,
    description: string,
    pageType: PageType
  ) => {
    const journal = createJournal(title, coverStyle, coverColor, description, pageType);
    setJournals(getJournals());
    setShowCreate(false);
    toast.success(`"${title}" created!`, {
      description: "Your new journal is ready.",
    });
    // Navigate to the new journal
    navigate(`/journal/${journal.id}`);
  };

  const handleDelete = (id: string) => {
    const journal = journals.find((j) => j.id === id);
    if (!journal) return;
    if (confirm(`Delete "${journal.title}"? This cannot be undone.`)) {
      deleteJournal(id);
      setJournals(getJournals());
      toast.success("Journal deleted");
    }
  };

  const handleTutorialComplete = () => {
    setShowTutorial(false);
    completeTutorial();
  };

  return (
    <>
      {showTutorial && <Tutorial onComplete={handleTutorialComplete} />}
      {showCreate && (
        <CreateJournalModal
          onClose={() => setShowCreate(false)}
          onCreate={handleCreate}
        />
      )}

      <div className="min-h-screen bg-background">
        <Header
          onSettings={() => setShowStats(!showStats)}
        />

        {/* Hero */}
        <div className="relative h-56 sm:h-72 overflow-hidden mt-14">
          <img
            src={shelfHero}
            alt="Journal shelf"
            className="w-full h-full object-cover"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-end pb-8 text-center px-4">
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-foreground drop-shadow-sm">
              Pages
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground mt-1 font-handwriting text-lg">
              Every Day Gets a Page
            </p>
          </div>
        </div>

        {/* Main content */}
        <div className="max-w-5xl mx-auto px-4 py-8">

          {/* Stats panel */}
          {showStats && (
            <div className="mb-8 animate-slide-up">
              <h2 className="text-lg font-serif font-semibold text-foreground mb-4 flex items-center gap-2">
                <Flame size={20} className="text-primary" />
                Your Progress
              </h2>
              <StreakWidget />
            </div>
          )}

          {/* Shelf header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-serif font-bold text-foreground">
                {journals.length > 0 ? "Your Journals" : "Your Shelf"}
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                {journals.length > 0
                  ? `${journals.length} ${journals.length === 1 ? "journal" : "journals"}`
                  : "Start your first journal"}
              </p>
            </div>
            <button
              onClick={() => setShowCreate(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-all active:scale-98 shadow-sm"
            >
              <Plus size={16} />
              <span>New Journal</span>
            </button>
          </div>

          {/* Journals grid */}
          {journals.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 gap-6">
              {/* Empty shelf illustration */}
              <div className="w-48 h-32 rounded-2xl border-2 border-dashed border-border flex flex-col items-center justify-center gap-3 bg-muted/20">
                <BookOpen size={36} className="text-muted-foreground/40" />
                <p className="text-sm text-muted-foreground font-medium">Empty shelf</p>
              </div>
              <div className="text-center max-w-sm">
                <p className="text-foreground font-medium mb-1">Your story starts here</p>
                <p className="text-sm text-muted-foreground">
                  Create your first journal and begin writing, drawing, and decorating your days.
                </p>
              </div>
              <button
                onClick={() => setShowCreate(true)}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-semibold text-base hover:opacity-90 transition-all active:scale-98 shadow-md"
              >
                <Plus size={18} />
                Create First Journal
              </button>
            </div>
          ) : (
            <>
              {/* Wooden shelf */}
              <div
                className="relative rounded-2xl p-8 pt-6"
                style={{ background: "var(--shelf-bg)" }}
              >
                {/* Shelf board decoration */}
                <div className="absolute bottom-16 left-0 right-0 h-3 bg-gradient-to-b from-transparent to-black/10 rounded-b-none" />

                <div className="flex flex-wrap gap-10 justify-start">
                  {journals.map((journal) => (
                    <BookCover
                      key={journal.id}
                      journal={journal}
                      onClick={() => navigate(`/journal/${journal.id}`)}
                      onDelete={() => handleDelete(journal.id)}
                    />
                  ))}
                  {/* Add new book ghost */}
                  <button
                    onClick={() => setShowCreate(true)}
                    className="flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border/60 hover:border-primary/60 transition-colors text-muted-foreground hover:text-primary"
                    style={{ width: 130, height: 185 }}
                  >
                    <Plus size={24} />
                    <span className="text-xs font-medium">New Journal</span>
                  </button>
                </div>

                {/* Shelf wood plank */}
                <div className="absolute bottom-0 left-0 right-0 h-4 rounded-b-2xl bg-gradient-to-b from-amber-800/20 to-amber-900/30" />
              </div>

              {/* Recent activity */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {journals.slice(0, 3).map((journal) => {
                  const lastPage = journal.pages[journal.pages.length - 1];
                  return (
                    <button
                      key={journal.id}
                      onClick={() => navigate(`/journal/${journal.id}`)}
                      className="flex items-start gap-3 p-4 rounded-2xl border border-border bg-card hover:border-primary/50 hover:bg-muted/20 transition-all text-left group"
                    >
                      <div
                        className="w-10 h-14 rounded-lg flex-shrink-0 shadow-sm"
                        style={{
                          background:
                            COVER_STYLES_MAP[journal.coverStyle] ||
                            "linear-gradient(135deg, #F9A8C9, #E879A0)",
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-serif font-semibold text-foreground text-sm truncate group-hover:text-primary transition-colors">
                          {journal.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {journal.pages.length} pages
                        </p>
                        {lastPage && (
                          <p className="text-xs text-muted-foreground mt-1 truncate">
                            Last: {lastPage.date}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

// Helper to get cover gradient by id
const COVER_STYLES_MAP: Record<string, string> = {
  "classic-pink": "linear-gradient(135deg, #F9A8C9, #E879A0)",
  "classic-blue": "linear-gradient(135deg, #93C5FD, #3B82F6)",
  "leather-brown": "linear-gradient(135deg, #92400E, #5C2D0B)",
  "leather-black": "linear-gradient(135deg, #1F1F1F, #0A0A0A)",
  "canvas-cream": "linear-gradient(135deg, #F5F0E8, #E8DDD0)",
  grimoire: "linear-gradient(135deg, #1A0A2E, #2D0A1E)",
  datapad: "linear-gradient(135deg, #0A0F1E, #061028)",
  comic: "linear-gradient(135deg, #FFDD00, #FF4D4D, #4D79FF)",
  floral: "linear-gradient(135deg, #86EFAC, #22C55E)",
  "minimal-white": "linear-gradient(135deg, #FFFFFF, #F5F5F5)",
  "minimal-dark": "linear-gradient(135deg, #4C1D95, #1E1B4B)",
};
