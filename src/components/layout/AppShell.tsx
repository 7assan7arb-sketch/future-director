import React from 'react';
import {
  BookOpen,
  Clapperboard,
  Compass,
  Dumbbell,
  Flame,
  Heart,
  Settings,
  Sparkles,
  Zap,
} from 'lucide-react';
import { APP_CONFIG } from '../../config/app.config';
import { UI } from '../../i18n/ui';
import { useAppState, type TabId } from '../../engine/useAppState';

interface AppShellProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  onOpenSettings: () => void;
  hideNav?: boolean;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  activeTab,
  onSelectTab,
  onOpenSettings,
  hideNav = false,
  children,
}) => {
  const { state, lang, updateLang, toast, sfx } = useAppState();

  const navItems: { id: TabId; label: string; Icon: typeof Compass; dot?: boolean }[] = [
    { id: 'map', label: UI.tabs.map[lang], Icon: Compass },
    { id: 'practice', label: UI.tabs.practice[lang], Icon: Dumbbell, dot: state.hearts < APP_CONFIG.maxHearts },
    { id: 'sandbox', label: UI.tabs.sandbox[lang], Icon: Sparkles },
    { id: 'shotbook', label: UI.tabs.shotbook[lang], Icon: Clapperboard },
    { id: 'vault', label: UI.tabs.vault[lang], Icon: BookOpen },
  ];

  return (
    <div className="studio-backdrop">
      <div className="studio-shell">
        <header className="topbar">
          <div className="topbar-brand">
            <img src="./icons/icon.svg" alt="" className="topbar-logo" />
            <span className="topbar-title">{APP_CONFIG.brandName[lang]}</span>
          </div>

          <div className="topbar-stats">
            <span className="stat-chip amber" title="Streak" dir="ltr">
              <Flame size={14} fill="currentColor" />
              {state.streak}
            </span>
            <span className="stat-chip teal" title="XP" dir="ltr">
              <Zap size={14} fill="currentColor" />
              {state.xp}
            </span>
            <span className="stat-chip coral" title="Hearts" dir="ltr">
              <Heart size={14} fill={state.hearts > 0 ? 'currentColor' : 'none'} />
              {state.hearts}
            </span>
            <button
              type="button"
              id="lang-toggle-btn"
              className="lang-toggle"
              onClick={() => updateLang(lang === 'en' ? 'ar' : 'en')}
              aria-label={lang === 'en' ? 'Switch to Arabic' : 'التبديل إلى الإنجليزية'}
            >
              {lang === 'en' ? 'AR' : 'EN'}
            </button>
            <button
              type="button"
              id="settings-btn"
              className="icon-btn"
              onClick={() => { sfx('tap'); onOpenSettings(); }}
              aria-label={UI.settings.title[lang]}
            >
              <Settings size={17} />
            </button>
          </div>
        </header>

        <main className={`main-content ${hideNav ? 'no-nav' : ''}`}>{children}</main>

        {!hideNav && (
          <nav className="bottom-nav" aria-label="Main navigation">
            {navItems.map(({ id, label, Icon, dot }) => (
              <button
                key={id}
                type="button"
                id={`nav-${id}`}
                className={`nav-item ${activeTab === id ? 'active' : ''}`}
                onClick={() => { sfx('tap'); onSelectTab(id); }}
              >
                <Icon size={20} strokeWidth={activeTab === id ? 2.5 : 2} />
                <span>{label}</span>
                {dot && <span className="nav-dot" />}
              </button>
            ))}
          </nav>
        )}

        {toast && (
          <div className="toast" role="status" aria-live="polite">
            {toast}
          </div>
        )}
      </div>
    </div>
  );
};
