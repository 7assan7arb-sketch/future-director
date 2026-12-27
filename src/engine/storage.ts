import { APP_CONFIG } from '../config/app.config';
import type { AppState } from '../types/curriculum';

export function todayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function createInitialState(): AppState {
  return {
    schemaVersion: APP_CONFIG.schemaVersion,
    lang: 'en',
    onboarded: false,
    dailyGoalMinutes: APP_CONFIG.defaultDailyMinutes,
    soundEnabled: true,
    hapticsEnabled: true,
    scenarioId: 'cafe',
    customFilm: {
      title: 'Untitled Short Film',
      genre: 'Drama / Thriller',
      heroName: 'Maya',
      location: 'Rooftop overlook at dusk',
    },
    xp: 0,
    todayXp: 0,
    lastActiveDate: todayIso(),
    streak: 0,
    hearts: APP_CONFIG.maxHearts,
    completedLessons: [],
    perfectLessons: [],
    unlockedByTestOut: [],
    solvedDoctorCases: [],
    weakConcepts: {},
    reviewedCards: {},
    shotbook: {
      characterNotes: '',
      locationNotes: '',
      lightingMode: 'Night Practical (Amber 2800K + Cool Rim 6000K)',
      styleBibleNotes: '',
      shots: [],
      readiness: {},
    },
  };
}

export function normalizeState(raw: Partial<AppState> | null | undefined): AppState {
  const base = createInitialState();
  if (!raw || typeof raw !== 'object') return base;

  const today = todayIso();
  const isSameDay = raw.lastActiveDate === today;

  return {
    ...base,
    ...raw,
    schemaVersion: APP_CONFIG.schemaVersion,
    hearts: typeof raw.hearts === 'number' ? Math.max(0, Math.min(APP_CONFIG.maxHearts, raw.hearts)) : base.hearts,
    todayXp: isSameDay ? Number(raw.todayXp || 0) : 0,
    completedLessons: Array.isArray(raw.completedLessons) ? raw.completedLessons : [],
    perfectLessons: Array.isArray(raw.perfectLessons) ? raw.perfectLessons : [],
    unlockedByTestOut: Array.isArray(raw.unlockedByTestOut) ? raw.unlockedByTestOut : [],
    solvedDoctorCases: Array.isArray(raw.solvedDoctorCases) ? raw.solvedDoctorCases : [],
    weakConcepts: raw.weakConcepts && typeof raw.weakConcepts === 'object' ? raw.weakConcepts : {},
    reviewedCards: raw.reviewedCards && typeof raw.reviewedCards === 'object' ? raw.reviewedCards : {},
    customFilm: { ...base.customFilm, ...(raw.customFilm || {}) },
    shotbook: {
      ...base.shotbook,
      ...(raw.shotbook || {}),
      shots: Array.isArray(raw.shotbook?.shots) ? raw.shotbook.shots : [],
      readiness: raw.shotbook?.readiness && typeof raw.shotbook.readiness === 'object' ? raw.shotbook.readiness : {},
    },
  };
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(APP_CONFIG.storageKey);
    if (!raw) return createInitialState();
    return normalizeState(JSON.parse(raw));
  } catch {
    return createInitialState();
  }
}

export function saveState(state: AppState): void {
  try {
    localStorage.setItem(APP_CONFIG.storageKey, JSON.stringify(state));
  } catch {
    // Handle private browsing quota gracefully
  }
}

export function exportStateJson(state: AppState): string {
  return JSON.stringify({ exportedAt: new Date().toISOString(), app: APP_CONFIG.brandName.en, version: APP_CONFIG.version, state }, null, 2);
}

export function parseImportedState(text: string): AppState {
  const parsed = JSON.parse(text);
  const candidate = parsed?.state && typeof parsed.state === 'object' ? parsed.state : parsed;
  if (!candidate || typeof candidate !== 'object') throw new Error('Invalid backup format');
  return normalizeState(candidate);
}
