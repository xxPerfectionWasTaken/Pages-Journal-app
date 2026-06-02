import React from "react";
import { useAppStore } from "@/stores/appStore";
import { getProfile } from "@/lib/storage";
import { cn } from "@/lib/utils";
import { ACHIEVEMENTS } from "@/constants/tools";

interface StreakWidgetProps {
  compact?: boolean;
}

export default function StreakWidget({ compact = false }: StreakWidgetProps) {
  const { streakCount } = useAppStore();
  const profile = getProfile();

  const nextUnlock = (() => {
    const unlocks = [
      { streak: 3, reward: "4 new ink colors", emoji: "🎨" },
      { streak: 5, reward: "Deep Space cover", emoji: "🌌" },
      { streak: 7, reward: "4 bold ink colors + Grimoire cover", emoji: "📖" },
      { streak: 14, reward: "4 luxury colors + Datapad cover", emoji: "🚀" },
      { streak: 21, reward: "Comic Book cover", emoji: "🎭" },
    ];
    return unlocks.find((u) => u.streak > streakCount) || null;
  })();

  const recentAchievements = profile.achievements.slice(-3);

  if (compact) {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/60 border border-border/50">
        <span className={cn("text-lg streak-fire", streakCount > 0 && "animate-bounce-gentle")}>
          🔥
        </span>
        <span className="font-bold text-sm text-foreground">{streakCount}</span>
        <span className="text-xs text-muted-foreground">day streak</span>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-2xl border border-border p-4 shadow-page">
      {/* Streak header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className={cn("text-4xl streak-fire", streakCount > 0 && "animate-streak-pulse")}>
            🔥
          </span>
          <div>
            <p className="text-3xl font-bold font-serif text-foreground">{streakCount}</p>
            <p className="text-xs text-muted-foreground">day streak</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-foreground">{profile.longestStreak}</p>
          <p className="text-xs text-muted-foreground">best streak</p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-muted/40 rounded-xl p-3 text-center">
          <p className="text-xl font-bold font-serif text-foreground">{profile.totalPagesWritten}</p>
          <p className="text-xs text-muted-foreground">pages written</p>
        </div>
        <div className="bg-muted/40 rounded-xl p-3 text-center">
          <p className="text-xl font-bold font-serif text-foreground">{profile.totalWordsWritten}</p>
          <p className="text-xs text-muted-foreground">total words</p>
        </div>
      </div>

      {/* Next unlock */}
      {nextUnlock && (
        <div className="bg-primary/10 rounded-xl p-3 mb-4 border border-primary/20">
          <p className="text-xs font-medium text-primary mb-1">Next unlock at {nextUnlock.streak} days:</p>
          <p className="text-sm text-foreground flex items-center gap-2">
            <span>{nextUnlock.emoji}</span>
            <span>{nextUnlock.reward}</span>
          </p>
          {/* Progress bar */}
          <div className="mt-2 h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${Math.min((streakCount / nextUnlock.streak) * 100, 100)}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {Math.max(0, nextUnlock.streak - streakCount)} days to go
          </p>
        </div>
      )}

      {/* Achievements */}
      {recentAchievements.length > 0 && (
        <div>
          <p className="text-xs font-medium text-muted-foreground mb-2">Recent achievements</p>
          <div className="flex flex-col gap-2">
            {recentAchievements.map((ach) => {
              const def = ACHIEVEMENTS.find((a) => a.id === ach.id);
              return (
                <div key={ach.id} className="flex items-center gap-2">
                  <span className="text-lg">{def?.emoji || "🏆"}</span>
                  <div>
                    <p className="text-xs font-medium text-foreground">{def?.name || ach.id}</p>
                    <p className="text-xs text-muted-foreground">{def?.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
