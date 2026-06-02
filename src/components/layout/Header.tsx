import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAppStore } from "@/stores/appStore";
import ThemeSelector from "@/components/features/ThemeSelector";
import StreakWidget from "@/components/features/StreakWidget";
import { cn } from "@/lib/utils";
import { ChevronLeft, Palette, Download, Settings } from "lucide-react";

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onExport?: () => void;
  onSettings?: () => void;
}

export default function Header({ title, showBack, onExport, onSettings }: HeaderProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme } = useAppStore();
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  const isHome = location.pathname === "/";

  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-14 bg-card/90 backdrop-blur-md border-b border-border flex items-center px-4 gap-3">
      {/* Left: Back or Logo */}
      {showBack ? (
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors min-w-[44px] h-[44px] justify-start"
        >
          <ChevronLeft size={20} />
          <span className="text-sm font-medium hidden sm:block">Back</span>
        </button>
      ) : (
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 group"
        >
          <span className="text-xl font-serif font-bold text-foreground group-hover:text-primary transition-colors">
            Pages
          </span>
        </button>
      )}

      {/* Center: Title */}
      {title && (
        <h1 className="flex-1 text-center font-serif font-semibold text-foreground truncate text-base sm:text-lg">
          {title}
        </h1>
      )}

      {/* Spacer if no title */}
      {!title && <div className="flex-1" />}

      {/* Right actions */}
      <div className="flex items-center gap-1">
        {/* Streak - compact */}
        <StreakWidget compact />

        {/* Export */}
        {onExport && (
          <button
            onClick={onExport}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            title="Export"
          >
            <Download size={16} />
          </button>
        )}

        {/* Settings */}
        {onSettings && (
          <button
            onClick={onSettings}
            className="w-9 h-9 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            title="Settings"
          >
            <Settings size={16} />
          </button>
        )}

        {/* Theme toggle */}
        <div className="relative">
          <button
            onClick={() => setShowThemeMenu(!showThemeMenu)}
            className={cn(
              "w-9 h-9 rounded-xl flex items-center justify-center transition-colors",
              showThemeMenu ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:bg-muted"
            )}
            title="Change theme"
          >
            <Palette size={16} />
          </button>

          {showThemeMenu && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowThemeMenu(false)} />
              <div className="absolute right-0 top-11 z-50 w-52 bg-card rounded-2xl border border-border shadow-toolbar p-3 animate-fade-in">
                <ThemeSelector onClose={() => setShowThemeMenu(false)} />
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
