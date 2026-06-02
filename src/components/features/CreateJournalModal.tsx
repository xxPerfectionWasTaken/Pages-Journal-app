import React, { useState } from "react";
import { X } from "lucide-react";
import { COVER_STYLES } from "@/constants/themes";
import { cn } from "@/lib/utils";
import type { CoverStyle, PageType } from "@/types";
import { useAppStore } from "@/stores/appStore";

interface CreateJournalModalProps {
  onClose: () => void;
  onCreate: (title: string, coverStyle: CoverStyle, coverColor: string, description: string, pageType: PageType) => void;
}

const PAGE_TYPES: { id: PageType; label: string; emoji: string }[] = [
  { id: "blank", label: "Blank", emoji: "⬜" },
  { id: "lined", label: "Lined", emoji: "📋" },
  { id: "dotgrid", label: "Dot Grid", emoji: "⚬" },
  { id: "graph", label: "Graph", emoji: "📐" },
  { id: "parchment", label: "Parchment", emoji: "📜" },
];

export default function CreateJournalModal({ onClose, onCreate }: CreateJournalModalProps) {
  const { streakCount } = useAppStore();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedCover, setSelectedCover] = useState<CoverStyle>("classic-pink");
  const [selectedPageType, setSelectedPageType] = useState<PageType>("lined");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const cover = COVER_STYLES.find((c) => c.id === selectedCover)!;
    onCreate(title.trim(), selectedCover, cover.gradient, description.trim(), selectedPageType);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg bg-card rounded-3xl shadow-2xl border border-border overflow-hidden animate-slide-up max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-serif font-bold text-foreground">New Journal</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl hover:bg-muted flex items-center justify-center transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5">
          {/* Title */}
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">
              Journal Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="My Travel Journal, Dream Diary..."
              className="w-full px-4 py-3 rounded-2xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
              required
              autoFocus
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-sm font-medium text-foreground mb-1.5 block">
              Description <span className="text-muted-foreground font-normal">(optional)</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What will you capture in this journal?"
              rows={2}
              className="w-full px-4 py-3 rounded-2xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm resize-none"
            />
          </div>

          {/* Cover style */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Cover Style
            </label>
            <div className="grid grid-cols-4 gap-2">
              {COVER_STYLES.map((cover) => {
                const isLocked = cover.locked && streakCount < (cover.unlockStreak || 999);
                return (
                  <button
                    key={cover.id}
                    type="button"
                    onClick={() => !isLocked && setSelectedCover(cover.id)}
                    title={isLocked ? `Unlock at ${cover.unlockStreak} day streak` : cover.name}
                    className={cn(
                      "relative aspect-[2/3] rounded-xl overflow-hidden border-2 transition-all",
                      selectedCover === cover.id
                        ? "border-primary scale-105 shadow-md"
                        : "border-transparent hover:border-primary/50",
                      isLocked && "opacity-50 cursor-not-allowed"
                    )}
                    style={{ background: cover.gradient }}
                    disabled={isLocked}
                  >
                    {/* Lock icon */}
                    {isLocked && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <span className="text-lg">🔒</span>
                      </div>
                    )}
                    {/* Cover name */}
                    <div className="absolute bottom-0 left-0 right-0 p-1">
                      <p
                        className="text-[9px] font-medium text-center truncate"
                        style={{ color: cover.textColor }}
                      >
                        {isLocked ? `${cover.unlockStreak}d` : cover.name}
                      </p>
                    </div>
                    {/* Selection check */}
                    {selectedCover === cover.id && (
                      <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-white/90 flex items-center justify-center">
                        <span className="text-[10px]">✓</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Default page type */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Default Page Style
            </label>
            <div className="grid grid-cols-5 gap-2">
              {PAGE_TYPES.map((pt) => (
                <button
                  key={pt.id}
                  type="button"
                  onClick={() => setSelectedPageType(pt.id)}
                  className={cn(
                    "flex flex-col items-center gap-1 p-2.5 rounded-xl border text-center transition-all",
                    selectedPageType === pt.id
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:border-primary/50 text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span className="text-lg">{pt.emoji}</span>
                  <span className="text-xs font-medium">{pt.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!title.trim()}
            className="w-full py-3.5 rounded-2xl bg-primary text-primary-foreground font-semibold text-base hover:opacity-90 transition-all disabled:opacity-40 disabled:cursor-not-allowed active:scale-98 shadow-sm mt-1"
          >
            Create Journal
          </button>
        </form>
      </div>
    </div>
  );
}
