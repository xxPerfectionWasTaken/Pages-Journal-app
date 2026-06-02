import React, { useState } from "react";
import { cn } from "@/lib/utils";
import type { Journal } from "@/types";
import { COVER_STYLES } from "@/constants/themes";
import lilyImg from "@/assets/lily-of-valley.png";

interface BookCoverProps {
  journal: Journal;
  onClick: () => void;
  onDelete?: () => void;
}

export default function BookCover({ journal, onClick, onDelete }: BookCoverProps) {
  const [showBack, setShowBack] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const coverDef = COVER_STYLES.find((c) => c.id === journal.coverStyle) || COVER_STYLES[0];

  const isGrimoire = journal.coverStyle === "grimoire";
  const isDatapad = journal.coverStyle === "datapad";
  const isComic = journal.coverStyle === "comic";

  return (
    <div
      className="group relative cursor-pointer select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ perspective: "1200px" }}
    >
      {/* 3D book wrapper */}
      <div
        className="relative transition-all duration-500"
        style={{
          transformStyle: "preserve-3d",
          transform: isHovered
            ? showBack
              ? "rotateY(180deg) rotateX(3deg)"
              : "rotateY(-20deg) rotateX(5deg) translateY(-8px)"
            : "rotateY(-8deg) rotateX(2deg)",
        }}
      >
        {/* Book width/height */}
        <div className="relative" style={{ width: 130, height: 185 }}>
          {/* Spine */}
          <div
            className="absolute left-0 top-0 bottom-0 rounded-l-sm book-spine"
            style={{
              width: 14,
              background: coverDef.gradient,
              filter: "brightness(0.7)",
              transform: "rotateY(-90deg) translateZ(7px)",
              transformOrigin: "left center",
            }}
          />

          {/* Front cover */}
          <div
            className="absolute inset-0 rounded-r-lg rounded-l-sm overflow-hidden shadow-book"
            style={{
              background: coverDef.gradient,
              backfaceVisibility: "hidden",
            }}
            onClick={onClick}
          >
            {/* Cover decorations */}
            {isGrimoire && (
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-16 h-16 border-2 border-[#D4AF37]/50 rounded-full flex items-center justify-center mb-2">
                  <span className="text-3xl">⚗️</span>
                </div>
              </div>
            )}
            {isDatapad && (
              <>
                <div className="absolute top-2 left-2 right-2 h-0.5 bg-[#00FFD4]/30 rounded-full" />
                <div className="absolute top-6 left-4 right-4 h-px bg-[#00FFD4]/20 rounded-full" />
                <div className="absolute bottom-2 left-2 right-2 h-0.5 bg-[#00FFD4]/30 rounded-full" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl">💾</span>
                </div>
              </>
            )}
            {isComic && (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl font-black"
                  style={{ WebkitTextStroke: "2px #1A1A1A", color: "white" }}>
                  POW!
                </span>
              </div>
            )}

            {/* Embossed texture for leather */}
            {(journal.coverStyle === "leather-brown" || journal.coverStyle === "leather-black") && (
              <div
                className="absolute inset-3 rounded border opacity-20"
                style={{ borderColor: coverDef.textColor }}
              />
            )}

            {/* Title area */}
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/40 to-transparent">
              <p
                className="font-serif font-bold text-sm leading-tight line-clamp-2"
                style={{ color: coverDef.textColor }}
              >
                {journal.title}
              </p>
              <p className="text-xs mt-0.5 opacity-70" style={{ color: coverDef.textColor }}>
                {journal.pages.length} {journal.pages.length === 1 ? "page" : "pages"}
              </p>
            </div>

            {/* Corner fold */}
            <div className="absolute bottom-0 right-0 w-6 h-6 bg-black/10"
              style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
            />
          </div>

          {/* Back cover (visible on hover click) */}
          <div
            className="absolute inset-0 rounded-r-lg rounded-l-sm overflow-hidden shadow-book cursor-pointer"
            style={{
              background: coverDef.gradient,
              filter: "brightness(0.85)",
              transform: "rotateY(180deg)",
              backfaceVisibility: "hidden",
            }}
            onClick={() => setShowBack(false)}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center p-3">
              <img
                src={lilyImg}
                alt="Lily of the valley"
                className="w-full h-full object-cover opacity-90 rounded-lg"
                draggable={false}
              />
            </div>
            <p
              className="absolute bottom-2 left-0 right-0 text-center text-[9px] font-handwriting opacity-60"
              style={{ color: coverDef.textColor }}
            >
              Every Day Gets a Page
            </p>
          </div>
        </div>
      </div>

      {/* Hover actions */}
      {isHovered && (
        <div className="absolute -top-3 left-0 right-0 flex justify-center gap-1.5 animate-fade-in z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowBack((v) => !v);
            }}
            className="px-2 py-1 rounded-full bg-card/95 border border-border text-xs text-foreground hover:bg-primary hover:text-primary-foreground transition-colors shadow-sm"
          >
            {showBack ? "Front" : "Back"}
          </button>
          {onDelete && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className="px-2 py-1 rounded-full bg-card/95 border border-border text-xs text-destructive hover:bg-destructive hover:text-destructive-foreground transition-colors shadow-sm"
            >
              Delete
            </button>
          )}
        </div>
      )}

      {/* Journal title below */}
      <p className="text-center text-xs font-medium text-muted-foreground mt-3 truncate px-1 max-w-[130px]">
        {journal.title}
      </p>
    </div>
  );
}
