import React from "react";
import { X, FileText, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Journal } from "@/types";

interface TableOfContentsProps {
  journal: Journal;
  currentPageIndex: number;
  onPageSelect: (index: number) => void;
  onClose: () => void;
}

export default function TableOfContents({
  journal,
  currentPageIndex,
  onPageSelect,
  onClose,
}: TableOfContentsProps) {
  const titledPages = journal.pages.filter((p) => p.title);

  return (
    <div className="flex flex-col h-full bg-card rounded-2xl shadow-toolbar border border-border overflow-hidden animate-slide-in-right">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-muted/20">
        <div className="flex items-center gap-2">
          <BookOpen size={18} className="text-primary" />
          <h3 className="font-serif font-semibold text-foreground">Table of Contents</h3>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition-colors"
        >
          <X size={16} />
        </button>
      </div>

      {/* Journal info */}
      <div className="px-4 py-3 border-b border-border/50">
        <h4 className="font-serif font-medium text-foreground">{journal.title}</h4>
        <p className="text-xs text-muted-foreground mt-0.5">
          {journal.pages.length} {journal.pages.length === 1 ? "page" : "pages"} · {" "}
          {titledPages.length} titled entries
        </p>
      </div>

      {/* Pages list */}
      <div className="flex-1 overflow-y-auto">
        {journal.pages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-muted-foreground">
            <FileText size={32} className="opacity-30" />
            <p className="text-sm">No pages yet</p>
          </div>
        ) : (
          <div className="py-2">
            {journal.pages.map((page, index) => (
              <button
                key={page.id}
                onClick={() => {
                  onPageSelect(index);
                  onClose();
                }}
                className={cn(
                  "w-full flex items-start gap-3 px-4 py-3 text-left hover:bg-muted/50 transition-colors group",
                  currentPageIndex === index && "bg-primary/10 border-l-2 border-primary"
                )}
              >
                {/* Page number */}
                <div
                  className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5",
                    currentPageIndex === index
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground group-hover:bg-primary/20 group-hover:text-primary"
                  )}
                >
                  {page.pageNumber}
                </div>

                <div className="flex-1 min-w-0">
                  <p
                    className={cn(
                      "font-medium text-sm truncate",
                      currentPageIndex === index ? "text-primary" : "text-foreground",
                      !page.title && "italic text-muted-foreground"
                    )}
                  >
                    {page.title || "Untitled entry"}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 truncate">{page.date}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className={cn(
                        "text-xs px-1.5 py-0.5 rounded-full capitalize",
                        "bg-muted text-muted-foreground"
                      )}
                    >
                      {page.pageType}
                    </span>
                    {page.wordCount > 0 && (
                      <span className="text-xs text-muted-foreground">
                        {page.wordCount} words
                      </span>
                    )}
                    {page.stickers.length > 0 && (
                      <span className="text-xs text-muted-foreground">
                        {page.stickers.length} stickers
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-border/50 bg-muted/20">
        <p className="text-xs text-muted-foreground text-center">
          Auto-updates as you title entries
        </p>
      </div>
    </div>
  );
}
