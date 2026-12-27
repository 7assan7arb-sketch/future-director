import React, { useState } from 'react';
import {
  AudioLines,
  Bot,
  Box,
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Crown,
  Layers,
  Lock,
  Play,
  Smile,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { ALL_TRACKS, TOTAL_LESSONS } from '../content/packs';
import { getDailyXpTarget, isLessonUnlocked } from '../engine/gameEngine';
import { useAppState } from '../engine/useAppState';
import { UI } from '../i18n/ui';

const ICONS: Record<string, typeof Camera> = {
  Camera,
  Workflow,
  Layers,
  Box,
  Bot,
  AudioLines,
  Smile,
  ClipboardCheck,
};

interface MapViewProps {
  onOpenLesson: (lessonId: string, isTestOut?: boolean) => void;
  onOpenScenario: () => void;
}

export const MapView: React.FC<MapViewProps> = ({ onOpenLesson, onOpenScenario }) => {
  const { state, lang, activeScenario, sfx } = useAppState();
  const [expanded, setExpanded] = useState<string>('track-1');

  const dailyTarget = getDailyXpTarget(state.dailyGoalMinutes);
  const dailyPct = Math.min(100, Math.round((state.todayXp / dailyTarget) * 100));
  const totalDone = state.completedLessons.length;

  return (
    <div className="flex-col" style={{ gap: 14 }}>
      {/* Active 60s Short-Film & Daily Goal Hero */}
      <section className="film-hero">
        <div className="film-hero-top">
          <div style={{ minWidth: 0, flex: 1 }}>
            <div className="flex-row" style={{ gap: 6, marginBottom: 4 }}>
              <span className="badge amber">{UI.map.yourFilm[lang]}</span>
            </div>
            <h1 className="section-heading" style={{ fontSize: '1.16rem' }}>
              {activeScenario.title[lang]}
            </h1>
            <p className="sub-text" style={{ fontSize: '0.78rem', marginTop: 3 }}>
              {activeScenario.mood[lang]}
            </p>
          </div>
          <img src={activeScenario.accentImage} alt="" className="film-thumb" />
        </div>

        <div className="flex-between" style={{ gap: 12 }}>
          <div style={{ flex: 1 }}>
            <div className="flex-between" style={{ fontSize: '0.73rem', fontWeight: 700, marginBottom: 5 }}>
              <span style={{ color: dailyPct >= 100 ? 'var(--emerald)' : 'var(--text-muted)' }}>
                {dailyPct >= 100 ? UI.map.goalHit[lang] : `${UI.map.dailyGoal[lang]} (${state.dailyGoalMinutes}m)`}
              </span>
              <span dir="ltr" style={{ color: 'var(--amber)' }}>
                {state.todayXp}/{dailyTarget} {UI.map.xpToday[lang]}
              </span>
            </div>
            <div className="progress-track">
              <div className={`progress-fill ${dailyPct >= 100 ? 'emerald' : ''}`} style={{ width: `${dailyPct}%` }} />
            </div>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => { sfx('tap'); onOpenScenario(); }}
          >
            {UI.map.changeFilm[lang]}
          </button>
        </div>

        <div className="flex-between" style={{ fontSize: '0.72rem', color: 'var(--text-dim)', paddingTop: 2 }}>
          <span>{UI.map.tracksDone[lang]}</span>
          <span dir="ltr" style={{ fontWeight: 800, color: 'var(--teal)' }}>
            {totalDone} / {TOTAL_LESSONS}
          </span>
        </div>
      </section>

      <div className="flex-between" style={{ paddingInline: 2 }}>
        <h2 style={{ margin: 0, fontSize: '0.96rem', fontWeight: 800 }}>{UI.map.allTracks[lang]}</h2>
        <span className="badge">
          {lang === 'en' ? `${ALL_TRACKS.length} Tracks · ${TOTAL_LESSONS} Lessons` : `${ALL_TRACKS.length} مسارات · ${TOTAL_LESSONS} درساً`}
        </span>
      </div>

      {/* 8 Track Accordion Cards */}
      <div className="flex-col" style={{ gap: 12 }}>
        {ALL_TRACKS.map((track) => {
          const Icon = ICONS[track.iconName] || Camera;
          const isOpen = expanded === track.id;
          const doneCount = track.lessons.filter((l) => state.completedLessons.includes(l.id)).length;
          const pct = Math.round((doneCount / track.lessons.length) * 100);

          return (
            <section key={track.id} className="track-card">
              <button
                type="button"
                id={`track-toggle-${track.id}`}
                className="track-header"
                onClick={() => { sfx('tap'); setExpanded(isOpen ? '' : track.id); }}
                aria-expanded={isOpen}
              >
                <div className={`track-icon-box ${track.accent}`}>
                  <Icon size={22} />
                </div>
                <div className="track-meta">
                  <div className="flex-between" style={{ gap: 6 }}>
                    <h3 className="track-title">{track.title[lang]}</h3>
                    <span className="badge" dir="ltr" style={{ flexShrink: 0 }}>
                      {doneCount}/{track.lessons.length}
                    </span>
                  </div>
                  <p className="track-desc">{track.description[lang]}</p>
                  <div className="progress-track" style={{ height: 6 }}>
                    <div className={`progress-fill ${pct === 100 ? 'emerald' : 'teal'}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
                <span style={{ color: 'var(--text-dim)', flexShrink: 0 }}>
                  {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </span>
              </button>

              {isOpen && (
                <div className="lesson-list">
                  {track.lessons.map((lesson, idx) => {
                    const done = state.completedLessons.includes(lesson.id);
                    const unlocked = isLessonUnlocked(track, idx, state);
                    const isBoss = lesson.tier === 'boss';
                    const perfect = state.perfectLessons.includes(lesson.id);

                    return (
                      <div key={lesson.id} className="flex-col" style={{ gap: 6 }}>
                        <button
                          type="button"
                          id={`lesson-btn-${lesson.id}`}
                          className={`lesson-row ${done ? 'done' : ''} ${!unlocked ? 'locked' : ''}`}
                          onClick={() => {
                            sfx('tap');
                            if (unlocked) onOpenLesson(lesson.id, false);
                            else onOpenLesson(lesson.id, true);
                          }}
                        >
                          <div className={`node-circle ${done ? 'done' : isBoss && unlocked ? 'boss' : unlocked ? 'active' : ''}`}>
                            {done ? <Check size={18} strokeWidth={3} /> : !unlocked ? <Lock size={16} /> : isBoss ? <Crown size={18} /> : <Play size={16} fill="currentColor" />}
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div className="flex-row wrap" style={{ gap: 5, marginBottom: 3 }}>
                              <span className={`badge ${isBoss ? 'amber' : done ? 'emerald' : 'sky'}`} style={{ padding: '2px 7px', fontSize: '0.65rem' }}>
                                {UI.tiers[lesson.tier][lang]}
                              </span>
                              <span style={{ fontSize: '0.68rem', color: 'var(--text-dim)' }} dir="ltr">
                                {lesson.minutes} {UI.map.min[lang]}
                              </span>
                              {perfect && <Sparkles size={13} color="var(--gold)" />}
                            </div>
                            <div style={{ fontWeight: 800, fontSize: '0.88rem', lineHeight: 1.35 }}>
                              {lesson.title[lang]}
                            </div>
                            {!unlocked && (
                              <div style={{ fontSize: '0.7rem', color: 'var(--amber)', marginTop: 2 }}>
                                {UI.map.testOut[lang]} {lang === 'ar' ? '←' : '→'}
                              </div>
                            )}
                          </div>
                          <span className="badge" style={{ fontSize: '0.68rem', flexShrink: 0 }}>
                            {done ? UI.map.replay[lang] : unlocked ? UI.map.start[lang] : UI.map.testOut[lang]}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
};
