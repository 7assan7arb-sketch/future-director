import React, { useState } from 'react';
import { CheckCircle2, Heart, RotateCw, Stethoscope, XCircle } from 'lucide-react';
import { APP_CONFIG } from '../config/app.config';
import { DOCTOR_CASES } from '../content/doctorCases';
import { GLOSSARY } from '../content/glossary';
import { ALL_TRACKS } from '../content/packs';
import { applyXp, buildWeaknessRefillDrills, countWeakSpots, recordConceptResult } from '../engine/gameEngine';
import { useAppState } from '../engine/useAppState';
import { UI } from '../i18n/ui';
import type { Drill } from '../types/curriculum';
import { Ltr, renderBidiText } from '../utils/bidi';
import { DrillRenderer } from '../components/drills/DrillRenderer';

export const PracticeView: React.FC<{ autoRefill?: boolean }> = ({ autoRefill = false }) => {
  const { state, lang, setState, sfx, showToast } = useAppState();
  const [subTab, setSubTab] = useState<'doctor' | 'cards'>('doctor');
  const [refillActive, setRefillActive] = useState(autoRefill);
  const [refillDrills, setRefillDrills] = useState<Drill[]>(() =>
    autoRefill ? buildWeaknessRefillDrills(ALL_TRACKS, state) : []
  );
  const [refillIdx, setRefillIdx] = useState(0);
  const [refillDone, setRefillDone] = useState(false);

  const [caseIdx, setCaseIdx] = useState(0);
  const [casePick, setCasePick] = useState<string | null>(null);
  const [caseSubmitted, setCaseSubmitted] = useState(false);

  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const weakCount = countWeakSpots(state);
  const activeCase = DOCTOR_CASES[caseIdx];
  const activeCard = GLOSSARY[cardIdx];

  const handleRefillResult = (correct: boolean, conceptId: string) => {
    setState((prev) => recordConceptResult(prev, conceptId, correct));
    sfx(correct ? 'correct' : 'wrong');
  };

  const handleRefillNext = () => {
    if (refillIdx < refillDrills.length - 1) {
      setRefillIdx((i) => i + 1);
      return;
    }
    setState((prev) => ({
      ...applyXp(prev, 15),
      hearts: APP_CONFIG.maxHearts,
    }));
    sfx('heart');
    setRefillDone(true);
    setRefillActive(false);
    setRefillIdx(0);
    showToast(UI.practice.refillDone[lang]);
  };

  const handleDoctorCheck = () => {
    if (!casePick || caseSubmitted) return;
    const ok = casePick === activeCase.correctId;
    setCaseSubmitted(true);
    sfx(ok ? 'correct' : 'wrong');
    setState((prev) => {
      let next = recordConceptResult(prev, activeCase.conceptId, ok);
      if (ok && !prev.solvedDoctorCases.includes(activeCase.id)) {
        next = applyXp({ ...next, solvedDoctorCases: [...prev.solvedDoctorCases, activeCase.id] }, APP_CONFIG.xpRewards.doctorCase);
      }
      return next;
    });
  };

  const nextDoctor = () => {
    setCaseIdx((i) => (i + 1) % DOCTOR_CASES.length);
    setCasePick(null);
    setCaseSubmitted(false);
  };

  if (refillActive && refillDrills.length > 0) {
    return (
      <div className="flex-col" style={{ gap: 14 }}>
        <div className="flex-between">
          <span className="badge coral">
            <Heart size={13} fill="currentColor" /> {UI.practice.refillCard[lang]}
          </span>
          <span className="badge" dir="ltr">{refillIdx + 1} / {refillDrills.length}</span>
        </div>
        <DrillRenderer
          key={refillDrills[refillIdx].id}
          drill={refillDrills[refillIdx]}
          lang={lang}
          onResult={handleRefillResult}
          onNext={handleRefillNext}
          isLast={refillIdx === refillDrills.length - 1}
        />
      </div>
    );
  }

  return (
    <div className="flex-col" style={{ gap: 14 }}>
      <div>
        <h1 className="section-heading">{UI.practice.title[lang]}</h1>
        <p className="sub-text">{UI.practice.subtitle[lang]}</p>
      </div>

      {/* Heart Refill Banner */}
      <div className="card-elevated flex-col" style={{ gap: 10 }}>
        <div className="flex-between">
          <span className="flex-row" style={{ fontWeight: 800, color: 'var(--coral)' }}>
            <Heart size={18} fill={state.hearts > 0 ? 'currentColor' : 'none'} />
            {UI.practice.refillCard[lang]}
          </span>
          <span className="badge" dir="ltr">{state.hearts}/{APP_CONFIG.maxHearts}</span>
        </div>
        <p className="sub-text" style={{ margin: 0, fontSize: '0.8rem' }}>
          {state.hearts < APP_CONFIG.maxHearts ? UI.practice.refillDesc[lang] : UI.practice.heartsFull[lang]}
        </p>
        <div className="flex-between">
          <span style={{ fontSize: '0.73rem', color: 'var(--text-dim)' }}>
            {UI.practice.weakCount[lang]}: <strong style={{ color: 'var(--amber)' }}>{weakCount}</strong>
          </span>
          <button
            type="button"
            className="btn btn-coral btn-sm"
            onClick={() => {
              sfx('tap');
              setRefillDone(false);
              setRefillIdx(0);
              setRefillDrills(buildWeaknessRefillDrills(ALL_TRACKS, state));
              setRefillActive(true);
            }}
          >
            {UI.practice.startRefill[lang]}
          </button>
        </div>
        {refillDone && <div className="badge emerald">{UI.practice.refillDone[lang]}</div>}
      </div>

      {/* Sub-mode Toggle */}
      <div className="seg-tabs">
        <button type="button" className={`seg-tab ${subTab === 'doctor' ? 'active' : ''}`} onClick={() => setSubTab('doctor')}>
          {UI.practice.doctorTab[lang]} ({state.solvedDoctorCases.length}/{DOCTOR_CASES.length})
        </button>
        <button type="button" className={`seg-tab ${subTab === 'cards' ? 'active' : ''}`} onClick={() => setSubTab('cards')}>
          {UI.practice.flashTab[lang]} ({GLOSSARY.length})
        </button>
      </div>

      {/* DOCTOR MODE */}
      {subTab === 'doctor' && (
        <div className="card flex-col" style={{ gap: 12 }}>
          <div className="flex-between">
            <span className="flex-row" style={{ fontWeight: 800, color: 'var(--amber)', fontSize: '0.86rem' }}>
              <Stethoscope size={17} /> {activeCase.symptomTitle[lang]}
            </span>
            {state.solvedDoctorCases.includes(activeCase.id) && (
              <span className="badge emerald">{UI.practice.solved[lang]}</span>
            )}
          </div>
          <p className="sub-text" style={{ margin: 0 }}>{activeCase.description[lang]}</p>
          <div className="flex-row wrap" style={{ gap: 6 }}>
            {activeCase.clues.map((c) => (
              <Ltr key={c} mono className="badge sky" style={{ fontSize: '0.68rem' }}>{c}</Ltr>
            ))}
          </div>

          <div className="option-list">
            {activeCase.options.map((o) => {
              const picked = casePick === o.id;
              const right = caseSubmitted && o.id === activeCase.correctId;
              const wrong = caseSubmitted && picked && o.id !== activeCase.correctId;
              return (
                <button
                  key={o.id}
                  type="button"
                  disabled={caseSubmitted}
                  className={`option-btn ${picked && !caseSubmitted ? 'selected' : ''} ${right ? 'correct' : ''} ${wrong ? 'wrong' : ''}`}
                  onClick={() => setCasePick(o.id)}
                >
                  {renderBidiText(o.text[lang])}
                </button>
              );
            })}
          </div>

          {caseSubmitted && (
            <div className={`feedback-banner ${casePick === activeCase.correctId ? 'ok' : 'bad'}`}>
              <div className="flex-row" style={{ fontWeight: 800, color: casePick === activeCase.correctId ? 'var(--emerald)' : 'var(--coral)' }}>
                {casePick === activeCase.correctId ? <CheckCircle2 size={17} /> : <XCircle size={17} />}
                <span>{casePick === activeCase.correctId ? UI.lesson.correct[lang] : UI.lesson.notQuite[lang]}</span>
              </div>
              <p className="sub-text" style={{ margin: 0, color: '#edf2f7' }}>{renderBidiText(activeCase.prescription[lang])}</p>
            </div>
          )}

          {!caseSubmitted ? (
            <button type="button" className="btn btn-primary" disabled={!casePick} onClick={handleDoctorCheck}>
              {UI.practice.diagnose[lang]}
            </button>
          ) : (
            <button type="button" className="btn btn-teal" onClick={nextDoctor}>
              {lang === 'en' ? 'Next Case' : 'الحالة التالية'}
            </button>
          )}
        </div>
      )}

      {/* FLASHCARDS */}
      {subTab === 'cards' && (
        <div className="flex-col" style={{ gap: 12 }}>
          <div className="flex-between" style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
            <span className="badge">{activeCard.category}</span>
            <span dir="ltr">{cardIdx + 1} / {GLOSSARY.length}</span>
          </div>
          <button type="button" className="flashcard" onClick={() => { sfx('tap'); setFlipped((f) => !f); }}>
            {!flipped ? (
              <>
                <Ltr mono style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--amber)' }}>{activeCard.term}</Ltr>
                <span style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text)' }}>{activeCard.arTerm}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <RotateCw size={13} /> {UI.practice.tapToFlip[lang]}
                </span>
              </>
            ) : (
              <>
                <p className="prose-block" style={{ fontSize: '0.94rem' }}>{activeCard.plain[lang]}</p>
                <p className="sub-text" style={{ margin: 0, fontSize: '0.82rem', color: 'var(--teal)' }}>
                  {activeCard.analogy[lang]}
                </p>
              </>
            )}
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                sfx('tap');
                setFlipped(false);
                setCardIdx((i) => (i + 1) % GLOSSARY.length);
              }}
            >
              {UI.practice.reviewAgain[lang]}
            </button>
            <button
              type="button"
              className="btn btn-teal"
              onClick={() => {
                sfx('correct');
                setState((prev) => applyXp({ ...prev, reviewedCards: { ...prev.reviewedCards, [activeCard.id]: Date.now() } }, APP_CONFIG.xpRewards.flashcardReview));
                setFlipped(false);
                setCardIdx((i) => (i + 1) % GLOSSARY.length);
              }}
            >
              {UI.practice.gotIt[lang]}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
