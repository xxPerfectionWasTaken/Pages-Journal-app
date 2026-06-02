import React, { useState } from "react";
import { useAppStore } from "@/stores/appStore";
import { DRAWING_TOOLS } from "@/constants/tools";
import { cn } from "@/lib/utils";
import type { DrawingTool } from "@/types";

interface ToolbarProps {
  className?: string;
}

export default function Toolbar({ className }: ToolbarProps) {
  const { toolSettings, setTool, setColor, setSize, setOpacity, availableColors } = useAppStore();
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showSizePicker, setShowSizePicker] = useState(false);
  const [customColor, setCustomColor] = useState(toolSettings.color);

  const handleToolClick = (toolId: DrawingTool) => {
    setTool(toolId);
    setShowColorPicker(false);
    setShowSizePicker(false);
  };

  return (
    <div
      className={cn(
        "flex flex-col gap-2 p-2 rounded-2xl shadow-toolbar border border-border/50 toolbar-panel",
        "bg-card/95",
        className
      )}
    >
      {/* Drawing Tools */}
      <div className="flex flex-col gap-1">
        {DRAWING_TOOLS.map((tool) => (
          <button
            key={tool.id}
            onClick={() => handleToolClick(tool.id)}
            title={`${tool.name}: ${tool.description}`}
            className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all duration-150",
              "hover:scale-110 active:scale-95",
              toolSettings.tool === tool.id
                ? "bg-primary text-primary-foreground shadow-md scale-105"
                : "hover:bg-muted text-muted-foreground"
            )}
          >
            {tool.id === "text" ? (
              <span className="font-bold text-sm font-serif">T</span>
            ) : (
              <span>{tool.icon}</span>
            )}
          </button>
        ))}
      </div>

      {/* Divider */}
      <div className="h-px bg-border mx-1" />

      {/* Color selector */}
      <div className="relative">
        <button
          onClick={() => {
            setShowColorPicker(!showColorPicker);
            setShowSizePicker(false);
          }}
          className="w-10 h-10 rounded-xl border-2 border-border shadow-sm hover:scale-110 transition-all active:scale-95"
          style={{ backgroundColor: toolSettings.color }}
          title="Color"
        />

        {showColorPicker && (
          <div
            className="absolute left-12 top-0 z-50 p-3 rounded-2xl shadow-toolbar border border-border bg-card/98 backdrop-blur w-56 animate-fade-in"
          >
            <p className="text-xs font-medium text-muted-foreground mb-2">Ink Colors</p>
            <div className="grid grid-cols-6 gap-1.5 mb-3">
              {availableColors.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setColor(c);
                    setCustomColor(c);
                    setShowColorPicker(false);
                  }}
                  className={cn(
                    "w-7 h-7 rounded-full border-2 transition-all hover:scale-110 active:scale-95",
                    toolSettings.color === c ? "border-foreground scale-110" : "border-transparent"
                  )}
                  style={{ backgroundColor: c }}
                  title={c}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs text-muted-foreground">Custom:</label>
              <input
                type="color"
                value={customColor}
                onChange={(e) => {
                  setCustomColor(e.target.value);
                  setColor(e.target.value);
                }}
                className="w-8 h-8 rounded cursor-pointer border border-border"
              />
            </div>
          </div>
        )}
      </div>

      {/* Size selector */}
      <button
        onClick={() => {
          setShowSizePicker(!showSizePicker);
          setShowColorPicker(false);
        }}
        className="w-10 h-10 rounded-xl hover:bg-muted transition-all flex items-center justify-center active:scale-95"
        title="Brush size"
      >
        <div
          className="rounded-full bg-foreground"
          style={{
            width: Math.min(toolSettings.size * 1.5 + 4, 24),
            height: Math.min(toolSettings.size * 1.5 + 4, 24),
          }}
        />
      </button>

      {showSizePicker && (
        <div className="absolute left-12 z-50 p-3 rounded-2xl shadow-toolbar border border-border bg-card/98 backdrop-blur w-44 animate-fade-in" style={{ top: "auto" }}>
          <p className="text-xs font-medium text-muted-foreground mb-2">
            Brush Size: {toolSettings.size}px
          </p>
          <input
            type="range"
            min={1}
            max={80}
            value={toolSettings.size}
            onChange={(e) => setSize(Number(e.target.value))}
            className="w-full accent-primary"
          />
          <p className="text-xs font-medium text-muted-foreground mt-2 mb-1">
            Opacity: {Math.round(toolSettings.opacity * 100)}%
          </p>
          <input
            type="range"
            min={5}
            max={100}
            value={Math.round(toolSettings.opacity * 100)}
            onChange={(e) => setOpacity(Number(e.target.value) / 100)}
            className="w-full accent-primary"
          />
        </div>
      )}

      {/* Current tool indicator */}
      <div className="mt-1">
        <div
          className="w-10 h-1.5 rounded-full mx-auto"
          style={{ backgroundColor: toolSettings.color }}
        />
      </div>
    </div>
  );
}
