import React, { useState } from "react";
import { X, Plus, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Bookmark, Journal } from "@/types";
import { v4 as uuid } from "uuid";
import { updateJournal } from "@/lib/storage";

interface BookmarkPanelProps {
  journal: Journal;
  currentPageIndex: number;
  onPageSelect: (index: number) => void;
  onClose: () => void;
  onJournalUpdate: (journal: Journal) => void;
}

const BOOKMARK_COLORS = [
  "#F9A8C9", "#93C5FD", "#86EFAC", "#FCD34D",
  "#C4B5FD", "#FCA5A5", "#67E8F9", "#A5B4FC",
];

export default function BookmarkPanel({
  journal,
  currentPageIndex,
  onPageSelect,
  onClose,
  onJournalUpdate,
}: BookmarkPanelProps) {
  const [newLabel, setNewLabel] = useState("");
  const [selectedColor, setSelectedColor] = useState(BOOKMARK_COLORS[0]);

  const addBookmark = () => {
    const currentPage = journal.pages[currentPageIndex];
    if (!currentPage) return;

    const bookmark: Bookmark = {
      id: uuid(),
      pageIndex: currentPageIndex,
      color: selectedColor,
      label: newLabel || currentPage.title || `Page ${currentPage.pageNumber}`,
    };

    const updatedJournal = { ...journal, bookmarks: [...journal.bookmarks, bookmark] };
    updateJournal(updatedJournal);
    onJournalUpdate(updatedJournal);
    setNewLabel("");
  };

  const removeBookmark = (id: string) => {
    const updatedJournal = {
      ...journal,
      bookmarks: journal.bookmarks.filter((b) => b.id !== id),
    };
    updateJournal(updatedJournal);
    onJournalUpdate(updatedJournal);
  };

  return (
    <div className="flex flex-col h-full bg-card rounded-2xl shadow-toolbar border border-border overflow-hidden animate-slide-in-right">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="font-serif font-semibold text-foreground">🎀 Bookmarks</h3>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition-colors"
        >
          <X size={16} />
        </button>
      </div>

      {/* Add bookmark */}
      <div className="p-3 border-b border-border/50 bg-muted/20">
        <p className="text-xs font-medium text-muted-foreground mb-2">Bookmark current page</p>
        <input
          type="text"
          value={newLabel}
          onChange={(e) => setNewLabel(e.target.value)}
          placeholder="Label (optional)"
          className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 mb-2"
        />
        <div className="flex gap-1.5 mb-2 flex-wrap">
          {BOOKMARK_COLORS.map((color) => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              className={cn(
                "w-6 h-6 rounded-full border-2 transition-all hover:scale-110",
                selectedColor === color ? "border-foreground scale-110" : "border-transparent"
              )}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
        <button
          onClick={addBookmark}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity active:scale-98"
        >
          <Plus size={14} />
          Add Bookmark
        </button>
      </div>

      {/* Bookmarks list */}
      <div className="flex-1 overflow-y-auto py-2">
        {journal.bookmarks.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-2 text-muted-foreground p-4">
            <span className="text-3xl">🎀</span>
            <p className="text-sm text-center">No bookmarks yet. Add one to save your spot!</p>
          </div>
        ) : (
          journal.bookmarks.map((bookmark) => (
            <div
              key={bookmark.id}
              className="flex items-center gap-2 px-3 py-2 hover:bg-muted/30 group"
            >
              {/* Ribbon */}
              <div
                className="bookmark-ribbon w-6 h-8 flex-shrink-0"
                style={{ backgroundColor: bookmark.color }}
              />
              <button
                onClick={() => {
                  onPageSelect(bookmark.pageIndex);
                  onClose();
                }}
                className="flex-1 text-left"
              >
                <p className="text-sm font-medium text-foreground truncate">{bookmark.label}</p>
                <p className="text-xs text-muted-foreground">
                  Page {journal.pages[bookmark.pageIndex]?.pageNumber || "?"}
                </p>
              </button>
              <button
                onClick={() => removeBookmark(bookmark.id)}
                className="w-7 h-7 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-destructive/10 hover:text-destructive flex items-center justify-center transition-all"
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
