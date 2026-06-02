import React from "react";
import { THEMES } from "@/constants/themes";
import { useAppStore } from "@/stores/appStore";
import { cn } from "@/lib/utils";
import type { AppTheme } from "@/types";

interface ThemeSelectorProps {
  onClose?: () => void;
}

export default function ThemeSelector({ onClose }: ThemeSelectorProps) {
  const { theme, setTheme } = useAppStore();

  const handleSelect = (id: AppTheme) => {
    setTheme(id);
    onClose?.();
  };

  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
        Theme
      </p>
      {THEMES.map((t) => (
        <button
          key={t.id}
          onClick={() => handleSelect(t.id)}
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-all text-left",
            theme === t.id
              ? "border-primary bg-primary/10"
              : "border-border hover:border-primary/40 hover:bg-muted/40"
          )}
        >
          {/* Color swatches */}
          <div className="flex gap-0.5 flex-shrink-0">
            {t.preview.map((color, i) => (
              <div
                key={i}
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          <div className="flex-1 min-w-0">
            <p className={cn("text-sm font-medium", theme === t.id ? "text-primary" : "text-foreground")}>
              {t.name}
            </p>
            <p className="text-xs text-muted-foreground">{t.description}</p>
          </div>
          {theme === t.id && (
            <span className="text-primary text-sm">✓</span>
          )}
        </button>
      ))}
    </div>
  );
}
