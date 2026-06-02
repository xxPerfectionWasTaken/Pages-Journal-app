
import React, { useEffect, useRef, useCallback } from "react";
import { useDrawing } from "@/hooks/useDrawing";
import { useAppStore } from "@/stores/appStore";

interface DrawingCanvasProps {
  width: number;
  height: number;
  initialData?: string;
  onSave?: (data: string) => void;
  isActive: boolean;
}

export default function DrawingCanvas({ width, height, initialData, onSave, isActive }: DrawingCanvasProps) {
  const { toolSettings } = useAppStore();
  const containerRef = useRef<HTMLDivElement>(null);

  const { canvasRef, startDrawing, draw, stopDrawing, undo, redo, clearCanvas, loadFromDataUrl, canUndo, canRedo } =
    useDrawing({
      tool: toolSettings.tool,
      color: toolSettings.color,
      size: toolSettings.size,
      opacity: toolSettings.opacity,
      onStrokeComplete: onSave,
    });

  useEffect(() => {
    if (initialData) {
      loadFromDataUrl(initialData);
    } else {
      // Save empty state
      const canvas = canvasRef.current;
      if (canvas && onSave) {
        // Initialize with empty canvas
      }
    }
  }, [initialData, loadFromDataUrl, canvasRef, onSave]); // Added dependencies to fix react-hooks/exhaustive-deps

  const handleMouseDown = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (!isActive || toolSettings.tool === "text") return;
      startDrawing(e.nativeEvent);
    },
    [isActive, toolSettings.tool, startDrawing]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (!isActive || toolSettings.tool === "text") return;
      draw(e.nativeEvent);
    },
    [isActive, toolSettings.tool, draw]
  );

  const handleMouseUp = useCallback(() => {
    if (!isActive) return;
    stopDrawing();
  }, [isActive, stopDrawing]);

  const handleTouchStart = useCallback(
    (e: React.TouchEvent<HTMLCanvasElement>) => {
      if (!isActive || toolSettings.tool === "text") return;
      e.preventDefault();
      startDrawing(e.nativeEvent);
    },
    [isActive, toolSettings.tool, startDrawing]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent<HTMLCanvasElement>) => {
      if (!isActive || toolSettings.tool === "text") return;
      e.preventDefault();
      draw(e.nativeEvent);
    },
    [isActive, toolSettings.tool, draw]
  );

  const handleTouchEnd = useCallback(() => {
    if (!isActive) return;
    stopDrawing();
  }, [isActive, stopDrawing]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isActive) return;
      if ((e.ctrlKey || e.metaKey) && e.key === "z") {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isActive, undo, redo]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none">
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="absolute inset-0 w-full h-full"
        style={{
          pointerEvents: isActive ? "auto" : "none",
          cursor: isActive
            ? toolSettings.tool === "eraser"
              ? "cell"
              : toolSettings.tool === "text"
              ? "text"
              : "crosshair"
            : "default",
          zIndex: 10,
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      />

      {/* Canvas controls overlay */}
      {isActive && (
        <div
          className="absolute top-2 right-2 flex gap-1 z-20"
          style={{ pointerEvents: "auto" }}
        >
          <button
            onClick={undo}
            disabled={!canUndo}
            className="w-8 h-8 rounded-lg bg-card/90 backdrop-blur text-foreground flex items-center justify-center text-xs font-medium disabled:opacity-30 hover:bg-primary hover:text-primary-foreground transition-colors shadow-sm border border-border"
            title="Undo (Ctrl+Z)"
          >
            ↩
          </button>
          <button
            onClick={redo}
            disabled={!canRedo}
            className="w-8 h-8 rounded-lg bg-card/90 backdrop-blur text-foreground flex items-center justify-center text-xs font-medium disabled:opacity-30 hover:bg-primary hover:text-primary-foreground transition-colors shadow-sm border border-border"
            title="Redo (Ctrl+Shift+Z)"
          >
            ↪
          </button>
          <button
            onClick={clearCanvas}
            className="w-8 h-8 rounded-lg bg-card/90 backdrop-blur text-foreground flex items-center justify-center text-xs font-medium hover:bg-destructive hover:text-destructive-foreground transition-colors shadow-sm border border-border"
            title="Clear canvas"
          >
            🗑
          </button>
        </div>
      )}
    </div>
  );
}
