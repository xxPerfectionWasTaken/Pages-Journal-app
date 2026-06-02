import React, { useState, useRef } from "react";
import { STICKER_CATEGORIES, WASHI_TAPES } from "@/constants/tools";
import { cn } from "@/lib/utils";
import { X, Upload } from "lucide-react";

interface StickerLibraryProps {
  onClose: () => void;
  onPlaceSticker: (emoji: string, type: "emoji" | "tape") => void;
}

export default function StickerLibrary({ onClose, onPlaceSticker }: StickerLibraryProps) {
  const [activeTab, setActiveTab] = useState<"stickers" | "tape" | "custom">("stickers");
  const [activeCategory, setActiveCategory] = useState("nature");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const currentCategory = STICKER_CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <div className="flex flex-col h-full bg-card rounded-2xl shadow-toolbar border border-border animate-slide-in-right overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="font-serif font-semibold text-foreground">Stickers & Tape</h3>
        <button
          onClick={onClose}
          className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition-colors"
        >
          <X size={16} />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-2 bg-muted/30">
        {(["stickers", "tape", "custom"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "flex-1 py-1.5 px-2 rounded-lg text-xs font-medium transition-colors capitalize",
              activeTab === tab
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-muted"
            )}
          >
            {tab === "stickers" ? "🌸 Stickers" : tab === "tape" ? "🎀 Washi" : "📎 Custom"}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-3">
        {activeTab === "stickers" && (
          <>
            {/* Category tabs */}
            <div className="flex gap-1 flex-wrap mb-3">
              {STICKER_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "px-2.5 py-1 rounded-full text-xs font-medium transition-colors",
                    activeCategory === cat.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-accent"
                  )}
                >
                  {cat.name}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-5 gap-2">
              {currentCategory?.stickers.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => onPlaceSticker(emoji, "emoji")}
                  className="sticker-item w-10 h-10 flex items-center justify-center text-2xl rounded-xl hover:bg-muted"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </>
        )}

        {activeTab === "tape" && (
          <div className="grid grid-cols-2 gap-3">
            {WASHI_TAPES.map((tape) => (
              <button
                key={tape.id}
                onClick={() => onPlaceSticker(tape.color, "tape")}
                className="flex flex-col items-center gap-2 p-3 rounded-xl border border-border hover:border-primary transition-colors group"
              >
                <div
                  className="w-full h-6 rounded washi-tape"
                  style={{ backgroundColor: tape.color }}
                />
                <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                  {tape.label}
                </span>
              </button>
            ))}
          </div>
        )}

        {activeTab === "custom" && (
          <div className="flex flex-col gap-4">
            <p className="text-sm text-muted-foreground">
              Upload your own PNG files to create custom stickers.
            </p>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex flex-col items-center justify-center gap-3 p-8 rounded-2xl border-2 border-dashed border-border hover:border-primary transition-colors text-muted-foreground hover:text-primary"
            >
              <Upload size={24} />
              <span className="text-sm font-medium">Upload PNG</span>
              <span className="text-xs">Drag & drop or click to browse</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".png,.jpg,.jpeg,.webp,.gif"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const url = URL.createObjectURL(file);
                  onPlaceSticker(url, "emoji");
                }
              }}
            />
            <p className="text-xs text-muted-foreground text-center">
              Supports PNG, JPG, GIF, WebP
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
