import { APP_CONFIG } from '../config/app.config';
import type { AppState, Drill, Lesson, TrackPack } from '../types/curriculum';
import { todayIso } from './storage';

export function getDailyXpTarget(minutes: number): number {
  const found = APP_CONFIG.dailyGoalOptions.find((o) => o.minutes === minutes);
  return found ? found.xp : 60;
}

export function applyXp(state: AppState, amount: number): AppState {
  const today = todayIso();
  const prevDate = state.lastActiveDate;
  let streak = state.streak;

  if (prevDate !== today) {
    const prevMs = new Date(`${prevDate}T00:00:00`).getTime();
    const todayMs = new Date(`${today}T00:00:00`).getTime();
    const diffDays = Math.round((todayMs - prevMs) / 86400000);
    if (diffDays === 1) streak = streak + 1;
    else if (diffDays > 1 || streak === 0) streak = 1;
  } else if (streak === 0) {
    streak = 1;
  }

  return {
    ...state,
    xp: state.xp + amount,
    todayXp: (prevDate === today ? state.todayXp : 0) + amount,
    lastActiveDate: today,
    streak,
  };
}

export function recordConceptResult(state: AppState, conceptId: string, correct: boolean): AppState {
  const current = state.weakConcepts[conceptId] || { misses: 0, hits: 0, lastSeen: 0 };
  return {
    ...state,
    weakConcepts: {
      ...state.weakConcepts,
      [conceptId]: {
        misses: correct ? Math.max(0, current.misses - 0.5) : current.misses + 1,
        hits: correct ? current.hits + 1 : current.hits,
        lastSeen: Date.now(),
      },
    },
  };
}

export function isLessonUnlocked(track: TrackPack, index: number, state: AppState): boolean {
  if (index === 0) return true;
  const lesson = track.lessons[index];
  if (state.completedLessons.includes(lesson.id)) return true;
  if (state.unlockedByTestOut.includes(lesson.id)) return true;
  const prev = track.lessons[index - 1];
  return state.completedLessons.includes(prev.id) || state.unlockedByTestOut.includes(prev.id);
}

/**
 * Picks 3 review drills prioritizing the learner's weakest concepts (most misses).
 * Falls back cleanly to diverse beginner drills when no misses are recorded yet.
 */
export function buildWeaknessRefillDrills(tracks: TrackPack[], state: AppState, count = APP_CONFIG.refillQuizLength): Drill[] {
  const allDrills: { drill: Drill; weight: number }[] = [];
  for (const track of tracks) {
    for (const lesson of track.lessons) {
      for (const drill of lesson.drills) {
        if (drill.type === 'quiz' || drill.type === 'fix_prompt') {
          const stat = state.weakConcepts[drill.conceptId];
          const weight = stat ? stat.misses * 4 - stat.hits * 0.3 + 2 : 1;
          allDrills.push({ drill, weight });
        }
      }
    }
  }
  allDrills.sort((a, b) => b.weight - a.weight);
  const pool = allDrills.slice(0, Math.max(count * 3, 12));
  const picked: Drill[] = [];
  const usedConcepts = new Set<string>();

  for (const item of pool) {
    if (picked.length >= count) break;
    if (!usedConcepts.has(item.drill.conceptId)) {
      picked.push(item.drill);
      usedConcepts.add(item.drill.conceptId);
    }
  }
  for (const item of allDrills) {
    if (picked.length >= count) break;
    if (!picked.some((d) => d.id === item.drill.id)) picked.push(item.drill);
  }
  return picked;
}

export function getHardwareReadiness(tracks: TrackPack[], state: AppState) {
  const coreIds = ['track-1', 'track-2'];
  const coreLessons = tracks.filter((t) => coreIds.includes(t.id)).flatMap((t) => t.lessons);
  const coreDone = coreLessons.filter((l) => state.completedLessons.includes(l.id)).length;
  const corePct = coreLessons.length ? Math.round((coreDone / coreLessons.length) * 100) : 0;

  const allLessons = tracks.flatMap((t) => t.lessons);
  const allDone = allLessons.filter((l) => state.completedLessons.includes(l.id)).length;
  const allPct = allLessons.length ? Math.round((allDone / allLessons.length) * 100) : 0;

  const cloudReadyPct = Math.min(
    100,
    Math.round(corePct * 0.7 + (state.shotbook.shots.length >= 2 ? 15 : state.shotbook.shots.length * 7.5) + (state.solvedDoctorCases.length >= 2 ? 15 : state.solvedDoctorCases.length * 7.5))
  );

  const localReadyPct = Math.min(
    100,
    Math.round(allPct * 0.65 + (Object.values(state.shotbook.readiness).filter(Boolean).length / 6) * 20 + (state.shotbook.shots.length >= 4 ? 15 : state.shotbook.shots.length * 3.75))
  );

  return { corePct, cloudReadyPct, localReadyPct, allDone, totalLessons: allLessons.length };
}

export function countWeakSpots(state: AppState): number {
  return Object.values(state.weakConcepts).filter((w) => w.misses > 0.4).length;
}

export function findLessonById(tracks: TrackPack[], id: string): { track: TrackPack; lesson: Lesson; index: number } | null {
  for (const track of tracks) {
    const idx = track.lessons.findIndex((l) => l.id === id);
    if (idx !== -1) return { track, lesson: track.lessons[idx], index: idx };
  }
  return null;
}
