import React from "react";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-6 text-center px-4">
      <span className="text-7xl animate-bounce-gentle">📖</span>
      <div>
        <h1 className="text-4xl font-serif font-bold text-foreground mb-2">Page Not Found</h1>
        <p className="text-muted-foreground">
          This page doesn't exist in your journal yet.
        </p>
      </div>
      <button
        onClick={() => navigate("/")}
        className="px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-all active:scale-98"
      >
        Back to Shelf
      </button>
    </div>
  );
}
