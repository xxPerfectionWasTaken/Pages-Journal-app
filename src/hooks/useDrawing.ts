import { useRef, useCallback, useEffect, useState } from "react";
import type { DrawingTool } from "@/types";

interface Point {
  x: number;
  y: number;
  pressure?: number;
}

interface UseDrawingOptions {
  tool: DrawingTool;
  color: string;
  size: number;
  opacity: number;
  onStrokeComplete?: (canvasData: string) => void;
}

export function useDrawing(options: UseDrawingOptions) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);
  const lastPoint = useRef<Point | null>(null);
  const currentPath = useRef<Point[]>([]);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const history = useRef<string[]>([]);
  const historyIndex = useRef(-1);

  const getContext = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    return canvas.getContext("2d");
  }, []);

  const saveToHistory = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const data = canvas.toDataURL();
    history.current = history.current.slice(0, historyIndex.current + 1);
    history.current.push(data);
    historyIndex.current = history.current.length - 1;
    setCanUndo(historyIndex.current > 0);
    setCanRedo(false);
  }, []);

  const undo = useCallback(() => {
    if (historyIndex.current <= 0) return;
    const canvas = canvasRef.current;
    const ctx = getContext();
    if (!canvas || !ctx) return;

    historyIndex.current -= 1;
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };
    img.src = history.current[historyIndex.current];
    setCanUndo(historyIndex.current > 0);
    setCanRedo(true);
  }, [getContext]);

  const redo = useCallback(() => {
    if (historyIndex.current >= history.current.length - 1) return;
    const canvas = canvasRef.current;
    const ctx = getContext();
    if (!canvas || !ctx) return;

    historyIndex.current += 1;
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };
    img.src = history.current[historyIndex.current];
    setCanUndo(true);
    setCanRedo(historyIndex.current < history.current.length - 1);
  }, [getContext]);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = getContext();
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    saveToHistory();
  }, [getContext, saveToHistory]);

  const loadFromDataUrl = useCallback((dataUrl: string) => {
    const canvas = canvasRef.current;
    const ctx = getContext();
    if (!canvas || !ctx || !dataUrl) return;
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      // Init history
      if (history.current.length === 0) {
        history.current = [dataUrl];
        historyIndex.current = 0;
      }
    };
    img.src = dataUrl;
  }, [getContext]);

  const getPoint = useCallback((e: MouseEvent | TouchEvent, canvas: HTMLCanvasElement): Point => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    if ("touches" in e) {
      const touch = e.touches[0];
      return {
        x: (touch.clientX - rect.left) * scaleX,
        y: (touch.clientY - rect.top) * scaleY,
        pressure: (touch as PointerEvent).pressure || 0.5,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
      pressure: (e as PointerEvent).pressure || 0.5,
    };
  }, []);

  const applyToolStyle = useCallback(
    (ctx: CanvasRenderingContext2D, tool: DrawingTool, color: string, size: number, opacity: number, pressure = 0.5) => {
      ctx.globalAlpha = opacity;

      if (tool === "eraser") {
        ctx.globalCompositeOperation = "destination-out";
        ctx.strokeStyle = "rgba(0,0,0,1)";
        ctx.lineWidth = size;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.shadowBlur = 0;
        return;
      }

      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = color;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      switch (tool) {
        case "pencil":
          ctx.lineWidth = size;
          ctx.shadowBlur = 0;
          ctx.globalAlpha = opacity * 0.85;
          break;
        case "marker":
          ctx.lineWidth = size;
          ctx.shadowBlur = 1;
          ctx.lineCap = "square";
          break;
        case "fountain":
          ctx.lineWidth = Math.max(1, size * (0.5 + pressure * 1.5));
          ctx.shadowBlur = 2;
          ctx.shadowColor = color;
          break;
        case "highlighter":
          ctx.lineWidth = size;
          ctx.lineCap = "square";
          ctx.globalCompositeOperation = "multiply";
          ctx.shadowBlur = 0;
          break;
        case "charcoal":
          ctx.lineWidth = size;
          ctx.shadowBlur = size * 0.6;
          ctx.shadowColor = color;
          ctx.globalAlpha = opacity * 0.7;
          break;
        default:
          ctx.lineWidth = size;
          ctx.shadowBlur = 0;
      }
    },
    []
  );

  const startDrawing = useCallback(
    (e: MouseEvent | TouchEvent) => {
      const canvas = canvasRef.current;
      const ctx = getContext();
      if (!canvas || !ctx) return;

      isDrawing.current = true;
      const point = getPoint(e, canvas);
      lastPoint.current = point;
      currentPath.current = [point];

      ctx.beginPath();
      ctx.moveTo(point.x, point.y);
      applyToolStyle(ctx, options.tool, options.color, options.size, options.opacity, point.pressure);
    },
    [getContext, getPoint, applyToolStyle, options]
  );

  const draw = useCallback(
    (e: MouseEvent | TouchEvent) => {
      if (!isDrawing.current) return;
      const canvas = canvasRef.current;
      const ctx = getContext();
      if (!canvas || !ctx) return;

      const point = getPoint(e, canvas);
      currentPath.current.push(point);

      applyToolStyle(ctx, options.tool, options.color, options.size, options.opacity, point.pressure);

      if (options.tool === "charcoal") {
        // Charcoal: scatter small dots for texture
        for (let i = 0; i < 3; i++) {
          const rx = point.x + (Math.random() - 0.5) * options.size;
          const ry = point.y + (Math.random() - 0.5) * options.size;
          ctx.beginPath();
          ctx.arc(rx, ry, Math.random() * (options.size * 0.3), 0, Math.PI * 2);
          ctx.fillStyle = options.color;
          ctx.fill();
        }
      } else {
        if (lastPoint.current) {
          ctx.beginPath();
          ctx.moveTo(lastPoint.current.x, lastPoint.current.y);
          // Smooth curve
          const midX = (lastPoint.current.x + point.x) / 2;
          const midY = (lastPoint.current.y + point.y) / 2;
          ctx.quadraticCurveTo(lastPoint.current.x, lastPoint.current.y, midX, midY);
          ctx.stroke();
        }
      }

      lastPoint.current = point;
    },
    [getContext, getPoint, applyToolStyle, options]
  );

  const stopDrawing = useCallback(() => {
    if (!isDrawing.current) return;
    isDrawing.current = false;
    lastPoint.current = null;
    currentPath.current = [];

    const canvas = canvasRef.current;
    const ctx = getContext();
    if (ctx) {
      ctx.shadowBlur = 0;
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
    }

    saveToHistory();
    if (options.onStrokeComplete && canvas) {
      options.onStrokeComplete(canvas.toDataURL());
    }
  }, [getContext, saveToHistory, options]);

  return {
    canvasRef,
    startDrawing,
    draw,
    stopDrawing,
    undo,
    redo,
    clearCanvas,
    loadFromDataUrl,
    canUndo,
    canRedo,
  };
}
