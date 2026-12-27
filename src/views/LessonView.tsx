import React, { useState } from 'react';
import { Award, BookmarkPlus, ExternalLink, Heart, ShieldCheck, X } from 'lucide-react';
import { APP_CONFIG } from '../config/app.config';
import { ALL_TRACKS } from '../content/packs';
import { SOURCES } from '../content/sources';
import { applyXp, findLessonById, recordConceptResult } from '../engine/gameEngine';
import { useAppState } from '../engine/useAppState';
import { UI } from '../i18n/ui';
import { renderBidiText, Ltr } from '../utils/bidi';
import { Visualizer } from '../components/visualizers/Visualizer';
import { DrillRenderer } from '../components/drills/DrillRenderer';

type LessonStage = 'explain' | 'examples' | 'why' | 'drills' | 'victory' | 'empty';

interface LessonViewProps {
  lessonId: string;
  isTestOut?: boolean;
  onExit: () => void;
  onGoRefill: () => void;
}

export const LessonView: React.FC<LessonViewProps> = ({ lessonId, isTestOut = false, onExit, onGoRefill }) => {
  const { state, lang, setState, sfx, showToast } = useAppState();
  const found = findLessonById(ALL_TRACKS, lessonId);

  const [stage, setStage] = useState<LessonStage>(isTestOut ? 'drills' : 'explain');
  const [drillIdx, setDrillIdx] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [earnedXp, setEarnedXp] = useState(0);

  if (!found) {
    return (
      <div className="card">
        <button type="button" className="btn btn-secondary" onClick={onExit}>{UI.lesson.backToMap[lang]}</button>
      </div>
    );
  }

  const { lesson, track } = found;
  const source = SOURCES[lesson.sourceId];
  const totalSteps = lesson.drills.length + 3;
  const currentStepNum =
    stage === 'explain' ? 1
    : stage === 'examples' ? 2
    : stage === 'why' ? 3
    : stage === 'drills' ? 3 + drillIdx + 1
    : totalSteps;
  const progressPct = Math.round((currentStepNum / totalSteps) * 100);

  const handleDrillResult = (correct: boolean, conceptId: string) => {
    setState((prev) => {
      let next = recordConceptResult(prev, conceptId, correct);
      if (!correct) {
        next = { ...next, hearts: Math.max(0, next.hearts - 1) };
      }
      return next;
    });
    if (correct) {
      sfx('correct');
    } else {
      setMistakes((m) => m + 1);
      sfx('wrong');
    }
  };

  const handleNextDrill = () => {
    if (state.hearts <= 0) {
      setStage('empty');
      return;
    }
    if (drillIdx < lesson.drills.length - 1) {
      setDrillIdx((i) => i + 1);
      return;
    }
    // Lesson complete!
    const baseXp =
      isTestOut ? APP_CONFIG.xpRewards.testOut
      : lesson.tier === 'boss' ? APP_CONFIG.xpRewards.boss
      : APP_CONFIG.xpRewards.lesson;
    const bonus = mistakes === 0 ? APP_CONFIG.xpRewards.perfectBonus : 0;
    const total = baseXp + bonus;
    setEarnedXp(total);
    sfx('win');
    setState((prev) => {
      const withXp = applyXp(prev, total);
      return {
        ...withXp,
        completedLessons: prev.completedLessons.includes(lesson.id) ? prev.completedLessons : [...prev.completedLessons, lesson.id],
        perfectLessons: mistakes === 0 && !prev.perfectLessons.includes(lesson.id) ? [...prev.perfectLessons, lesson.id] : prev.perfectLessons,
        unlockedByTestOut: isTestOut && !prev.unlockedByTestOut.includes(lesson.id) ? [...prev.unlockedByTestOut, lesson.id] : prev.unlockedByTestOut,
      };
    });
    setStage('victory');
  };

  const handleSaveTip = () => {
    setState((prev) => ({
      ...prev,
      shotbook: {
        ...prev.shotbook,
        styleBibleNotes: prev.shotbook.styleBibleNotes
          ? `${prev.shotbook.styleBibleNotes}\n• ${lesson.shotbookTip[lang]}`
          : `• ${lesson.shotbookTip[lang]}`,
      },
    }));
    sfx('copy');
    showToast(UI.lesson.savedTip[lang]);
  };

  return (
    <div className="flex-col" style={{ gap: 14 }}>
      {/* Top Progress Header */}
      <div className="lesson-header">
        <button type="button" className="icon-btn" onClick={() => { sfx('tap'); onExit(); }} aria-label="Close">
          <X size={18} />
        </button>
        <div className="progress-track" style={{ flex: 1 }}>
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="stat-chip coral" dir="ltr">
          <Heart size={14} fill={state.hearts > 0 ? 'currentColor' : 'none'} />
          {state.hearts}
        </span>
      </div>

      {/* Stage Pills */}
      {stage !== 'victory' && stage !== 'empty' && (
        <div className="stage-pills">
          <span className={`stage-pill ${stage === 'explain' ? 'active' : !isTestOut ? 'done' : ''}`}>
            {UI.lesson.explainStep[lang]}
          </span>
          <span className={`stage-pill ${stage === 'examples' ? 'active' : stage === 'why' || stage === 'drills' ? 'done' : ''}`}>
            {UI.lesson.exampleStep[lang]}
          </span>
          <span className={`stage-pill ${stage === 'why' ? 'active' : stage === 'drills' ? 'done' : ''}`}>
            {UI.lesson.whyStep[lang]}
          </span>
          <span className={`stage-pill ${stage === 'drills' ? 'active' : ''}`}>
            {UI.lesson.drillsStep[lang]}
          </span>
        </div>
      )}

      {/* Title & Verified Source Badge */}
      {stage !== 'victory' && stage !== 'empty' && (
        <div className="flex-col" style={{ gap: 6 }}>
          <div className="flex-row wrap" style={{ gap: 6 }}>
            <span className="badge sky">{track.shortTitle[lang]}</span>
            <span className="badge amber">{UI.tiers[lesson.tier][lang]}</span>
            {source && (
              <a href={source.url} target="_blank" rel="noreferrer" className="badge emerald" style={{ textDecoration: 'none' }}>
                <ShieldCheck size={12} />
                {UI.lesson.verifiedSource[lang]} · <Ltr mono>{lesson.modelDate}</Ltr>
                <ExternalLink size={10} />
              </a>
            )}
          </div>
          <h1 className="section-heading" style={{ fontSize: '1.22rem' }}>{lesson.title[lang]}</h1>
        </div>
      )}

      {/* STEP 1: EXPLAIN */}
      {stage === 'explain' && (
        <div className="flex-col" style={{ gap: 14 }}>
          <div className="card flex-col" style={{ gap: 12 }}>
            {lesson.explain.map((para, i) => (
              <p key={i} className="prose-block">{renderBidiText(para[lang])}</p>
            ))}
          </div>

          {lesson.keyTerms.length > 0 && (
            <div className="card flex-col" style={{ gap: 10 }}>
              <span className="field-label" style={{ marginBottom: 0 }}>{UI.lesson.keyTerms[lang]}</span>
              <div className="term-grid">
                {lesson.keyTerms.map((kt) => (
                  <div key={kt.term} className="term-item">
                    <Ltr mono style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--amber)' }}>{kt.term}</Ltr>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{kt.meaning[lang]}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button type="button" id="lesson-next-btn" className="btn btn-primary" onClick={() => { sfx('tap'); setStage('examples'); }}>
            {UI.lesson.continue[lang]}
          </button>
        </div>
      )}

      {/* STEP 2: EXAMPLES + INTERACTIVE VISUALIZER */}
      {stage === 'examples' && (
        <div className="flex-col" style={{ gap: 14 }}>
          <Visualizer id={lesson.visualizer} lang={lang} />

          {lesson.settingPresets && (
            <div className="card flex-col" style={{ gap: 8 }}>
              <span className="field-label" style={{ marginBottom: 0 }}>{lesson.settingPresets.title[lang]}</span>
              <div className="preset-table">
                {lesson.settingPresets.rows.map((r) => (
                  <div key={r.setting} className="preset-row">
                    <div>
                      <Ltr mono style={{ fontSize: '0.78rem', fontWeight: 700 }}>{r.setting}</Ltr>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 2 }}>{r.note[lang]}</div>
                    </div>
                    <Ltr mono className="badge teal" style={{ alignSelf: 'center', fontSize: '0.68rem' }}>{r.value}</Ltr>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex-col" style={{ gap: 10 }}>
            <div className="example-box weak">
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--coral)', marginBottom: 4 }}>{UI.lesson.weakLabel[lang]}</div>
              {lesson.example.weakPrompt && <div className="prompt-mono-box" style={{ marginBottom: 6 }}>{lesson.example.weakPrompt}</div>}
              <p className="sub-text" style={{ margin: 0, fontSize: '0.82rem' }}>{renderBidiText(lesson.example.weakNote[lang])}</p>
            </div>

            <div className="example-box strong">
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--emerald)', marginBottom: 4 }}>{UI.lesson.strongLabel[lang]}</div>
              {lesson.example.strongPrompt && <div className="prompt-mono-box" style={{ marginBottom: 6 }}>{lesson.example.strongPrompt}</div>}
              <p className="sub-text" style={{ margin: 0, fontSize: '0.82rem' }}>{renderBidiText(lesson.example.strongNote[lang])}</p>
            </div>

            {lesson.example.arabicPromptExample && (
              <div className="example-box" style={{ borderInlineStart: '4px solid var(--amber)' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--amber)', marginBottom: 4 }}>{UI.lesson.arabicNote[lang]}</div>
                <div style={{ direction: 'rtl', textAlign: 'right', fontSize: '0.9rem', lineHeight: 1.75 }}>
                  {lesson.example.arabicPromptExample}
                </div>
              </div>
            )}
          </div>

          <button type="button" id="lesson-next-btn" className="btn btn-primary" onClick={() => { sfx('tap'); setStage('why'); }}>
            {UI.lesson.continue[lang]}
          </button>
        </div>
      )}

      {/* STEP 3: WHY IT MATTERS */}
      {stage === 'why' && (
        <div className="flex-col" style={{ gap: 14 }}>
          <div className="card-elevated flex-col" style={{ gap: 12 }}>
            <span className="badge amber" style={{ alignSelf: 'flex-start' }}>{UI.lesson.whyStep[lang]}</span>
            <p className="prose-block" style={{ fontSize: '1.02rem' }}>{renderBidiText(lesson.whyItMatters[lang])}</p>
          </div>

          <div className="card flex-col" style={{ gap: 8 }}>
            <div className="flex-row" style={{ color: 'var(--teal)', fontWeight: 800, fontSize: '0.82rem' }}>
              <BookmarkPlus size={16} />
              <span>Shotbook Note</span>
            </div>
            <p className="sub-text" style={{ margin: 0 }}>{renderBidiText(lesson.shotbookTip[lang])}</p>
          </div>

          <button type="button" id="lesson-start-drills-btn" className="btn btn-teal" onClick={() => { sfx('tap'); setStage('drills'); }}>
            {UI.lesson.startDrills[lang]}
          </button>
        </div>
      )}

      {/* STEP 4: INTERACTIVE DRILLS */}
      {stage === 'drills' && (
        <div className="flex-col" style={{ gap: 10 }}>
          <div className="flex-between" style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-muted)' }}>
            <span>{lang === 'en' ? `Drill ${drillIdx + 1} of ${lesson.drills.length}` : `تمرين ${drillIdx + 1} من ${lesson.drills.length}`}</span>
            {mistakes > 0 && <span style={{ color: 'var(--coral)' }}>{lang === 'en' ? `${mistakes} miss` : `${mistakes} خطأ`}</span>}
          </div>
          <DrillRenderer
            key={lesson.drills[drillIdx].id}
            drill={lesson.drills[drillIdx]}
            lang={lang}
            onResult={handleDrillResult}
            onNext={handleNextDrill}
            isLast={drillIdx === lesson.drills.length - 1}
          />
        </div>
      )}

      {/* OUT OF HEARTS SCREEN */}
      {stage === 'empty' && (
        <div className="card flex-col" style={{ gap: 14, textAlign: 'center', alignItems: 'center', padding: '28px 18px' }}>
          <Heart size={48} color="var(--coral)" />
          <h2 className="section-heading">{UI.lesson.outOfHeartsTitle[lang]}</h2>
          <p className="sub-text" style={{ margin: 0 }}>{UI.lesson.outOfHeartsBody[lang]}</p>
          <button type="button" className="btn btn-coral" onClick={onGoRefill}>
            {UI.lesson.refillNow[lang]}
          </button>
          <button type="button" className="btn btn-ghost" onClick={onExit}>
            {UI.lesson.backToMap[lang]}
          </button>
        </div>
      )}

      {/* VICTORY SCREEN */}
      {stage === 'victory' && (
        <div className="card-elevated flex-col" style={{ gap: 14, textAlign: 'center', alignItems: 'center', padding: '28px 18px' }}>
          <div className="track-icon-box amber" style={{ width: 64, height: 64, borderRadius: 20 }}>
            <Award size={36} />
          </div>
          <h2 className="section-heading">{UI.lesson.victoryTitle[lang]}</h2>
          <div className="flex-row wrap" style={{ justifyContent: 'center' }}>
            <span className="badge amber" dir="ltr">+{earnedXp} XP</span>
            {mistakes === 0 && <span className="badge emerald">{UI.lesson.perfectRun[lang]}</span>}
          </div>
          <p className="sub-text" style={{ margin: 0 }}>{renderBidiText(lesson.shotbookTip[lang])}</p>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleSaveTip}>
            <BookmarkPlus size={15} /> {UI.sandbox.saveToShotbook[lang]}
          </button>
          <button type="button" className="btn btn-primary" onClick={onExit}>
            {UI.lesson.backToMap[lang]}
          </button>
        </div>
      )}
    </div>
  );
};
