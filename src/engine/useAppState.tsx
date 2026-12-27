import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { APP_CONFIG } from '../config/app.config';
import { SCENARIOS } from '../content/scenarios';
import { loadState, saveState } from './storage';
import { playSfx } from '../utils/sound';
import type { AppState, FilmScenario, Lang, ShotEntry } from '../types/curriculum';

export type TabId = 'map' | 'practice' | 'sandbox' | 'shotbook' | 'vault';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface AppContextValue {
  state: AppState;
  lang: Lang;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  updateLang: (lang: Lang) => void;
  sfx: (kind: 'tap' | 'correct' | 'wrong' | 'win' | 'heart' | 'copy') => void;
  toast: string | null;
  showToast: (msg: string) => void;
  activeScenario: FilmScenario;
  addShot: (shot: Omit<ShotEntry, 'id' | 'done'>) => void;
  toggleShotDone: (id: string) => void;
  removeShot: (id: string) => void;
  canInstall: boolean;
  promptInstall: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => loadState());
  const [toast, setToast] = useState<string | null>(null);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  useEffect(() => {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = state.lang === 'ar' ? `${APP_CONFIG.brandName.ar} · ${APP_CONFIG.brandName.en}` : `${APP_CONFIG.brandName.en} · ${APP_CONFIG.brandName.ar}`;
  }, [state.lang]);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2200);
  }, []);

  const sfx = useCallback(
    (kind: 'tap' | 'correct' | 'wrong' | 'win' | 'heart' | 'copy') => {
      playSfx(kind, state.soundEnabled, state.hapticsEnabled);
    },
    [state.soundEnabled, state.hapticsEnabled]
  );

  const updateLang = useCallback((lang: Lang) => {
    setState((s) => ({ ...s, lang }));
    playSfx('tap', state.soundEnabled, state.hapticsEnabled);
  }, [state.soundEnabled, state.hapticsEnabled]);

  const activeScenario: FilmScenario =
    state.scenarioId === 'custom'
      ? {
          id: 'custom',
          title: { en: state.customFilm.title || 'My Short Film', ar: state.customFilm.title || 'فيلمي القصير' },
          logline: {
            en: `${state.customFilm.genre || 'Drama'} set in ${state.customFilm.location || 'a custom location'} starring ${state.customFilm.heroName || 'Hero'}.`,
            ar: `${state.customFilm.genre || 'دراما'} تدور في ${state.customFilm.location || 'موقع مخصّص'} ببطولة ${state.customFilm.heroName || 'البطل'}.`,
          },
          mood: { en: 'Custom visual mood & practical lights', ar: 'أجواء وإضاءة مخصّصة' },
          cameraLook: 'Natural wide dynamic range, soft highlight roll-off, subtle 35mm grain',
          lightingMode: 'Custom Lighting Mode',
          heroName: state.customFilm.heroName || 'Hero',
          locationName: { en: state.customFilm.location || 'Custom Location', ar: state.customFilm.location || 'موقع مخصّص' },
          sampleLineEn: '[quiet, steady] We only get one chance at this.',
          sampleLineAr: '[بهدوء وثبات] لدينا فرصة واحدة فقط لهذه اللحظة.',
          accentImage: './assets/camera-arri.webp',
        }
      : SCENARIOS.find((s) => s.id === state.scenarioId) || SCENARIOS[0];

  const addShot = useCallback((shot: Omit<ShotEntry, 'id' | 'done'>) => {
    const id = `shot-${Date.now()}`;
    setState((s) => ({
      ...s,
      shotbook: {
        ...s.shotbook,
        shots: [...s.shotbook.shots, { ...shot, id, done: false }],
      },
    }));
  }, []);

  const toggleShotDone = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      shotbook: {
        ...s.shotbook,
        shots: s.shotbook.shots.map((sh) => (sh.id === id ? { ...sh, done: !sh.done } : sh)),
      },
    }));
  }, []);

  const removeShot = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      shotbook: {
        ...s.shotbook,
        shots: s.shotbook.shots.filter((sh) => sh.id !== id),
      },
    }));
  }, []);

  const promptInstall = useCallback(async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const res = await deferredPrompt.userChoice;
    if (res.outcome === 'accepted') setDeferredPrompt(null);
  }, [deferredPrompt]);

  return (
    <AppContext.Provider
      value={{
        state,
        lang: state.lang,
        setState,
        updateLang,
        sfx,
        toast,
        showToast,
        activeScenario,
        addShot,
        toggleShotDone,
        removeShot,
        canInstall: !!deferredPrompt,
        promptInstall,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useAppState(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppState must be used inside AppProvider');
  return ctx;
}
