import React, { useState } from "react";
import { useAppStore } from "@/stores/appStore";
import { cn } from "@/lib/utils";
import { ChevronRight, X } from "lucide-react";

const TUTORIAL_STEPS = [
  {
    title: "Welcome to Pages 📖",
    description:
      "Every day gets a page. Pages is your beautiful digital journal — write, draw, decorate, and keep memories forever. Let us show you around!",
    emoji: "✨",
    highlight: "hero",
  },
  {
    title: "Your Journal Shelf 📚",
    description:
      "This is your shelf. Create multiple journals for different themes — a travel diary, a dream journal, a sketchbook. Each gets its own custom cover.",
    emoji: "📚",
    highlight: "shelf",
  },
  {
    title: "Drawing Tools 🎨",
    description:
      "Inside each journal, use pencils, markers, fountain pens, and charcoal to draw freely. Choose from a rich palette of ink colors.",
    emoji: "✏️",
    highlight: "toolbar",
  },
  {
    title: "Page Styles 📄",
    description:
      "Every page can be blank, lined, dot-grid, graph, or aged parchment. Switch styles any time to match your mood.",
    emoji: "📄",
    highlight: "pages",
  },
  {
    title: "Stickers & Tape 🌸",
    description:
      "Decorate your pages with emoji stickers, washi tape, and custom PNG imports. Make every page uniquely yours.",
    emoji: "🌸",
    highlight: "stickers",
  },
  {
    title: "Streaks & Rewards 🔥",
    description:
      "Write consistently to build your streak. Unlock new ink colors, special markers, and rare journal covers as rewards for dedication.",
    emoji: "🔥",
    highlight: "streak",
  },
  {
    title: "3 Beautiful Themes 🎨",
    description:
      "Switch between Rose Garden (pink & white), Morning Sky (blue & white), and Midnight Ink (dark mode) from any screen.",
    emoji: "🌈",
    highlight: "themes",
  },
  {
    title: "You're All Set! 🎉",
    description:
      "Start your journaling journey. Create your first journal, write your first page, and let your story unfold. Every day gets a page.",
    emoji: "🎉",
    highlight: "done",
  },
];

interface TutorialProps {
  onComplete: () => void;
}

export default function Tutorial({ onComplete }: TutorialProps) {
  const [step, setStep] = useState(0);
  const [exiting, setExiting] = useState(false);
  const { completeTutorial } = useAppStore();

  const current = TUTORIAL_STEPS[step];
  const isLast = step === TUTORIAL_STEPS.length - 1;

  const handleNext = () => {
    if (isLast) {
      handleComplete();
    } else {
      setStep((s) => s + 1);
    }
  };

  const handleComplete = () => {
    setExiting(true);
    setTimeout(() => {
      completeTutorial();
      onComplete();
    }, 300);
  };

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] flex items-center justify-center p-4 transition-opacity duration-300",
        exiting ? "opacity-0" : "opacity-100"
      )}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* Modal */}
      <div className="relative z-10 max-w-md w-full bg-card rounded-3xl shadow-2xl border border-border overflow-hidden animate-slide-up">
        {/* Progress bar */}
        <div className="h-1 bg-muted">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${((step + 1) / TUTORIAL_STEPS.length) * 100}%` }}
          />
        </div>

        {/* Skip button */}
        <button
          onClick={handleComplete}
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors z-10"
        >
          <X size={16} />
        </button>

        {/* Content */}
        <div className="p-8 text-center">
          {/* Emoji */}
          <div className="text-6xl mb-6 animate-bounce-gentle inline-block">{current.emoji}</div>

          {/* Step indicator */}
          <p className="text-xs font-medium text-primary mb-2 uppercase tracking-wider">
            Step {step + 1} of {TUTORIAL_STEPS.length}
          </p>

          <h2 className="text-2xl font-serif font-bold text-foreground mb-4">
            {current.title}
          </h2>

          <p className="text-muted-foreground text-base leading-relaxed mb-8">
            {current.description}
          </p>

          {/* Dot indicators */}
          <div className="flex justify-center gap-2 mb-8">
            {TUTORIAL_STEPS.map((_, i) => (
              <button
                key={i}
                onClick={() => setStep(i)}
                className={cn(
                  "rounded-full transition-all duration-300",
                  i === step
                    ? "w-6 h-2 bg-primary"
                    : i < step
                    ? "w-2 h-2 bg-primary/50"
                    : "w-2 h-2 bg-muted"
                )}
              />
            ))}
          </div>

          {/* CTA */}
          <button
            onClick={handleNext}
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-primary text-primary-foreground font-semibold text-base hover:opacity-90 transition-all active:scale-98 shadow-md"
          >
            {isLast ? "Start Journaling" : "Next"}
            {!isLast && <ChevronRight size={18} />}
          </button>
        </div>

        {/* Decorative bottom strip */}
        <div className="h-2 bg-gradient-to-r from-primary/40 via-primary to-primary/40" />
      </div>
    </div>
  );
}
