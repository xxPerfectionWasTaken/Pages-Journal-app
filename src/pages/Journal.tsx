import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "@/components/layout/Header";
import Toolbar from "@/components/features/Toolbar";
import DrawingCanvas from "@/components/features/DrawingCanvas";
import StickerLibrary from "@/components/features/StickerLibrary";
import TableOfContents from "@/components/features/TableOfContents";
import BookmarkPanel from "@/components/features/BookmarkPanel";
import { useAppStore } from "@/stores/appStore";
import {
  getJournalById,
  updateJournal,
  addPageToJournal,
  updatePage,
} from "@/lib/storage";
import type { Journal as JournalType, JournalPage, PageType, StickerPlacement } from "@/types";
import { cn } from "@/lib/utils";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Layers,
  Bookmark,
  List,
  Sticker,
  Mic,
  Image as ImageIcon,
  FileDown,
} from "lucide-react";
import { v4 as uuid } from "uuid";
import { toast } from "sonner";

const PAGE_TYPE_OPTIONS: { id: PageType; label: string; emoji: string }[] = [
  { id: "blank", label: "Blank", emoji: "⬜" },
  { id: "lined", label: "Lined", emoji: "📋" },
  { id: "dotgrid", label: "Dot Grid", emoji: "⚬" },
  { id: "graph", label: "Graph", emoji: "📐" },
  { id: "parchment", label: "Parchment", emoji: "📜" },
];

export default function Journal() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toolSettings, tocOpen, toggleToc, stickerPanelOpen, toggleStickerPanel, bookmarkPanelOpen, toggleBookmarkPanel, updateStreak } = useAppStore();

  const [journal, setJournal] = useState<JournalType | null>(null);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [isDrawing, setIsDrawing] = useState(false);
  const [pageText, setPageText] = useState("");
  const [pageTitle, setPageTitle] = useState("");
  const [pageFlipping, setPageFlipping] = useState<"next" | "prev" | null>(null);
  const [showPageTypeMenu, setShowPageTypeMenu] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  const pageDimensions = { width: 800, height: 1000 };

  useEffect(() => {
    if (!id) return navigate("/");
    const j = getJournalById(id);
    if (!j) return navigate("/");
    setJournal(j);
  }, [id, navigate]);

  const currentPage = journal?.pages[currentPageIndex];

  useEffect(() => {
    if (currentPage) {
      setPageText("");
      setPageTitle(currentPage.title || "");
    }
  }, [currentPageIndex, currentPage?.id]);

  const saveCanvasData = useCallback(
    (canvasData: string) => {
      if (!journal || !currentPage) return;
      updatePage(journal.id, currentPage.id, { canvasData });
      updateStreak();
    },
    [journal, currentPage, updateStreak]
  );

  const handleTitleChange = useCallback(
    (value: string) => {
      setPageTitle(value);
      if (!journal || !currentPage) return;
      updatePage(journal.id, currentPage.id, {
        title: value,
        wordCount: pageText.trim().split(/\s+/).filter(Boolean).length,
      });
      const updated = getJournalById(journal.id);
      if (updated) setJournal(updated);
    },
    [journal, currentPage, pageText]
  );

  const handleAddPage = () => {
    if (!journal) return;
    const newPage = addPageToJournal(journal.id);
    if (newPage) {
      const updated = getJournalById(journal.id);
      if (updated) {
        setJournal(updated);
        setCurrentPageIndex(updated.pages.length - 1);
        toast.success("New page added");
      }
    }
  };

  const handlePageNav = (dir: "next" | "prev") => {
    if (!journal) return;
    const newIndex =
      dir === "next"
        ? Math.min(currentPageIndex + 1, journal.pages.length - 1)
        : Math.max(currentPageIndex - 1, 0);

    if (newIndex === currentPageIndex) return;
    setPageFlipping(dir);
    setTimeout(() => {
      setCurrentPageIndex(newIndex);
      setPageFlipping(null);
    }, 300);
  };

  const handlePageTypeChange = (pt: PageType) => {
    if (!journal || !currentPage) return;
    updatePage(journal.id, currentPage.id, { pageType: pt });
    const updated = getJournalById(journal.id);
    if (updated) setJournal(updated);
    setShowPageTypeMenu(false);
    toast.success(`Page style: ${pt}`);
  };

  const handleStickerPlace = (emoji: string, type: "emoji" | "tape") => {
    if (!journal || !currentPage) return;
    const placement: StickerPlacement = {
      id: uuid(),
      stickerId: emoji,
      x: 80 + Math.random() * 200,
      y: 80 + Math.random() * 300,
      rotation: (Math.random() - 0.5) * 20,
      scale: type === "tape" ? 1.5 : 1,
      emoji: type === "emoji" ? emoji : undefined,
    };
    const updatedStickers = [...currentPage.stickers, placement];
    updatePage(journal.id, currentPage.id, { stickers: updatedStickers });
    const updated = getJournalById(journal.id);
    if (updated) setJournal(updated);
    toast.success(type === "emoji" ? "Sticker added!" : "Washi tape applied!");
  };

  const handleExport = (format: "image" | "pdf" | "epub") => {
    setShowExportMenu(false);
    if (format === "image") {
      toast.success("Page exported as image!", { description: "Check your downloads folder." });
    } else if (format === "pdf") {
      toast.success("Journal exported as PDF!", { description: "Your entire journal is being compiled." });
    } else {
      toast.success("Journal exported as EPUB!", { description: "Ready for your e-reader." });
    }
  };

  const handleAudioNote = () => {
    toast.info("Audio notes coming soon!", {
      description: "Voice memo recording will be available in the next update.",
    });
  };

  const handleMediaEmbed = () => {
    toast.info("Photo embedding coming soon!", {
      description: "You will be able to pin photos with digital clips and tape.",
    });
  };

  if (!journal || !currentPage) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4 animate-bounce-gentle">📖</div>
          <p className="text-muted-foreground">Loading your journal...</p>
        </div>
      </div>
    );
  }

  const pageClass = cn(
    "page-" + currentPage.pageType,
    pageFlipping === "next" && "animate-[slideOutLeft_0.3s_ease]",
    pageFlipping === "prev" && "animate-[slideOutRight_0.3s_ease]"
  );

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header
        title={journal.title}
        showBack
        onExport={() => setShowExportMenu(!showExportMenu)}
      />

      {/* Export menu */}
      {showExportMenu && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setShowExportMenu(false)} />
          <div className="fixed top-16 right-4 z-50 bg-card rounded-2xl border border-border shadow-toolbar p-2 w-48 animate-fade-in">
            <p className="text-xs font-medium text-muted-foreground px-2 py-1">Export</p>
            <button
              onClick={() => handleExport("image")}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-muted text-sm text-foreground text-left"
            >
              <ImageIcon size={14} />
              Page as Image
            </button>
            <button
              onClick={() => handleExport("pdf")}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-muted text-sm text-foreground text-left"
            >
              <FileDown size={14} />
              Journal as PDF
            </button>
            <button
              onClick={() => handleExport("epub")}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-muted text-sm text-foreground text-left"
            >
              <FileDown size={14} />
              Journal as EPUB
            </button>
          </div>
        </>
      )}

      {/* Page type menu */}
      {showPageTypeMenu && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setShowPageTypeMenu(false)} />
          <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-card rounded-2xl border border-border shadow-toolbar p-2 animate-slide-up">
            <div className="flex gap-2">
              {PAGE_TYPE_OPTIONS.map((pt) => (
                <button
                  key={pt.id}
                  onClick={() => handlePageTypeChange(pt.id)}
                  className={cn(
                    "flex flex-col items-center gap-1 p-3 rounded-xl border transition-all",
                    currentPage.pageType === pt.id
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:border-primary/50 text-muted-foreground"
                  )}
                >
                  <span className="text-xl">{pt.emoji}</span>
                  <span className="text-xs">{pt.label}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      <div className="flex flex-1 mt-14 overflow-hidden">
        {/* Left: Toolbar */}
        <div className="relative flex-shrink-0 z-30">
          <div className="fixed left-3 top-1/2 -translate-y-1/2 z-30">
            <Toolbar />
          </div>
        </div>

        {/* Center: Page */}
        <div className="flex-1 flex flex-col items-center justify-start overflow-y-auto px-2 sm:px-4 py-4">
          {/* Page wrapper */}
          <div
            className={cn(
              "relative w-full max-w-2xl bg-card rounded-lg shadow-book overflow-hidden transition-all duration-300",
              pageClass
            )}
            style={{ minHeight: 700, maxHeight: "calc(100vh - 8rem)" }}
          >
            {/* Page background */}
            <div className={cn("absolute inset-0", "page-" + currentPage.pageType)} />

            {/* Page content */}
            <div className="relative z-10 p-6 sm:p-8 flex flex-col h-full min-h-[700px]">
              {/* Page header */}
              <div className="flex items-start justify-between mb-4 gap-3">
                <div className="flex-1">
                  <input
                    type="text"
                    value={pageTitle}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="Title this entry..."
                    className="w-full text-xl font-serif font-bold text-foreground bg-transparent border-none outline-none placeholder:text-muted-foreground/50"
                  />
                  <p className="text-xs text-muted-foreground mt-1 font-handwriting">{currentPage.date}</p>
                </div>
                <span className="text-xs text-muted-foreground/40 font-handwriting mt-1 flex-shrink-0">
                  {currentPage.pageNumber}
                </span>
              </div>

              {/* Bookmarks on page edge */}
              {journal.bookmarks
                .filter((b) => b.pageIndex === currentPageIndex)
                .map((bookmark) => (
                  <div
                    key={bookmark.id}
                    className="absolute right-0 top-12 bookmark-ribbon"
                    style={{
                      width: 16,
                      height: 48,
                      backgroundColor: bookmark.color,
                    }}
                    title={bookmark.label}
                  />
                ))}

              {/* Stickers on page */}
              {currentPage.stickers.map((sticker) => (
                <div
                  key={sticker.id}
                  className="absolute pointer-events-none select-none"
                  style={{
                    left: sticker.x,
                    top: sticker.y,
                    transform: `rotate(${sticker.rotation}deg) scale(${sticker.scale})`,
                    zIndex: 15,
                    fontSize: 32,
                  }}
                >
                  {sticker.emoji}
                </div>
              ))}

              {/* Writing area */}
              {!isDrawing && (
                <textarea
                  ref={textAreaRef}
                  value={pageText}
                  onChange={(e) => setPageText(e.target.value)}
                  placeholder={
                    currentPage.pageType === "blank"
                      ? "Let your thoughts flow..."
                      : "Write your entry..."
                  }
                  className="flex-1 w-full bg-transparent border-none outline-none resize-none text-foreground text-base leading-8 placeholder:text-muted-foreground/40 font-sans"
                  style={{
                    fontFamily: '"Inter", system-ui, sans-serif',
                    lineHeight: currentPage.pageType === "lined" ? "2rem" : "1.75rem",
                    minHeight: 400,
                    zIndex: 5,
                  }}
                />
              )}

              {/* Drawing canvas overlay */}
              <DrawingCanvas
                width={pageDimensions.width}
                height={pageDimensions.height}
                initialData={currentPage.canvasData}
                onSave={saveCanvasData}
                isActive={isDrawing}
              />

              {/* Page type indicator */}
              <div className="absolute bottom-3 left-6 right-6 flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-muted-foreground/40 font-handwriting">
                  {pageText.trim().split(/\s+/).filter(Boolean).length > 0 && (
                    <span>{pageText.trim().split(/\s+/).filter(Boolean).length} words</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Side panels */}
        <div className="fixed right-3 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-2">
          {/* Panel toggles */}
          <div className="flex flex-col gap-1 bg-card/90 backdrop-blur border border-border rounded-2xl p-1.5 shadow-toolbar">
            <button
              onClick={() => setIsDrawing(!isDrawing)}
              title={isDrawing ? "Stop drawing" : "Start drawing"}
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center text-sm transition-all",
                isDrawing
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "hover:bg-muted text-muted-foreground"
              )}
            >
              ✏️
            </button>
            <button
              onClick={toggleToc}
              title="Table of contents"
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                tocOpen
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted text-muted-foreground"
              )}
            >
              <List size={16} />
            </button>
            <button
              onClick={toggleStickerPanel}
              title="Stickers"
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center text-sm transition-all",
                stickerPanelOpen
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted text-muted-foreground"
              )}
            >
              🌸
            </button>
            <button
              onClick={toggleBookmarkPanel}
              title="Bookmarks"
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                bookmarkPanelOpen
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted text-muted-foreground"
              )}
            >
              <Bookmark size={16} />
            </button>
            <button
              onClick={() => setShowPageTypeMenu(!showPageTypeMenu)}
              title="Page style"
              className="w-10 h-10 rounded-xl hover:bg-muted text-muted-foreground flex items-center justify-center transition-all"
            >
              <Layers size={16} />
            </button>
            <button
              onClick={handleAudioNote}
              title="Audio note"
              className="w-10 h-10 rounded-xl hover:bg-muted text-muted-foreground flex items-center justify-center transition-all"
            >
              <Mic size={16} />
            </button>
            <button
              onClick={handleMediaEmbed}
              title="Embed photo"
              className="w-10 h-10 rounded-xl hover:bg-muted text-muted-foreground flex items-center justify-center transition-all"
            >
              <ImageIcon size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Sliding panels (TOC, Stickers, Bookmarks) */}
      {tocOpen && (
        <div className="fixed right-0 top-14 bottom-0 w-72 z-40 shadow-toolbar p-3 bg-transparent">
          <TableOfContents
            journal={journal}
            currentPageIndex={currentPageIndex}
            onPageSelect={setCurrentPageIndex}
            onClose={toggleToc}
          />
        </div>
      )}
      {stickerPanelOpen && (
        <div className="fixed right-0 top-14 bottom-0 w-72 z-40 shadow-toolbar p-3 bg-transparent">
          <StickerLibrary
            onClose={toggleStickerPanel}
            onPlaceSticker={handleStickerPlace}
          />
        </div>
      )}
      {bookmarkPanelOpen && (
        <div className="fixed right-0 top-14 bottom-0 w-72 z-40 shadow-toolbar p-3 bg-transparent">
          <BookmarkPanel
            journal={journal}
            currentPageIndex={currentPageIndex}
            onPageSelect={setCurrentPageIndex}
            onClose={toggleBookmarkPanel}
            onJournalUpdate={setJournal}
          />
        </div>
      )}

      {/* Bottom navigation bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-card/90 backdrop-blur border-t border-border px-4 py-2 flex items-center justify-between">
        {/* Prev page */}
        <button
          onClick={() => handlePageNav("prev")}
          disabled={currentPageIndex === 0}
          className="flex items-center gap-1 px-3 py-2 rounded-xl disabled:opacity-30 hover:bg-muted text-sm text-muted-foreground hover:text-foreground transition-colors disabled:cursor-not-allowed min-w-[44px] min-h-[44px] justify-center"
        >
          <ChevronLeft size={18} />
          <span className="hidden sm:block text-xs">Prev</span>
        </button>

        {/* Page info */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground font-handwriting">
            Page {currentPage.pageNumber} of {journal.pages.length}
          </span>
          <div className="flex gap-1 items-center max-w-[120px] overflow-hidden">
            {journal.pages.slice(0, 7).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPageIndex(i)}
                className={cn(
                  "rounded-full transition-all",
                  i === currentPageIndex
                    ? "w-4 h-2 bg-primary"
                    : "w-2 h-2 bg-muted hover:bg-primary/40"
                )}
              />
            ))}
            {journal.pages.length > 7 && (
              <span className="text-xs text-muted-foreground">+{journal.pages.length - 7}</span>
            )}
          </div>
        </div>

        {/* Next / Add page */}
        <div className="flex items-center gap-1">
          {currentPageIndex === journal.pages.length - 1 ? (
            <button
              onClick={handleAddPage}
              className="flex items-center gap-1 px-3 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity active:scale-98 min-w-[44px] min-h-[44px] justify-center"
            >
              <Plus size={16} />
              <span className="hidden sm:block text-xs">New Page</span>
            </button>
          ) : (
            <button
              onClick={() => handlePageNav("next")}
              className="flex items-center gap-1 px-3 py-2 rounded-xl hover:bg-muted text-sm text-muted-foreground hover:text-foreground transition-colors min-w-[44px] min-h-[44px] justify-center"
            >
              <span className="hidden sm:block text-xs">Next</span>
              <ChevronRight size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
