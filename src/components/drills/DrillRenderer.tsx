import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { UI } from '../../i18n/ui';
import type { Drill, Lang } from '../../types/curriculum';
import { Ltr, renderBidiText } from '../../utils/bidi';

interface DrillRendererProps {
  drill: Drill;
  lang: Lang;
  onResult: (correct: boolean, conceptId: string) => void;
  onNext: () => void;
  isLast: boolean;
}

export const DrillRenderer: React.FC<DrillRendererProps> = ({
  drill,
  lang,
  onResult,
  onNext,
  isLast,
}) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [pickedChips, setPickedChips] = useState<string[]>([]);
  const [orderedIds, setOrderedIds] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const canCheck =
    drill.type === 'quiz' || drill.type === 'fix_prompt'
      ? selectedOption !== null
      : drill.type === 'prompt_build'
      ? pickedChips.length > 0
      : orderedIds.length === drill.steps.length;

  const handleCheck = () => {
    if (submitted || !canCheck) return;
    let ok = false;
    if (drill.type === 'quiz' || drill.type === 'fix_prompt') {
      ok = selectedOption === drill.correctId;
    } else if (drill.type === 'prompt_build') {
      const hasAllRequired = drill.requiredIds.every((id) => pickedChips.includes(id));
      const hasDistractor = drill.distractorIds.some((id) => pickedChips.includes(id));
      ok = hasAllRequired && !hasDistractor && pickedChips.length === drill.requiredIds.length;
    } else if (drill.type === 'pipeline_order') {
      ok = drill.correctOrder.every((id, idx) => orderedIds[idx] === id);
    }
    setSubmitted(true);
    setIsCorrect(ok);
    onResult(ok, drill.conceptId);
  };

  const toggleChip = (id: string) => {
    if (submitted) return;
    setPickedChips((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const pushOrder = (id: string) => {
    if (submitted || orderedIds.includes(id)) return;
    setOrderedIds((prev) => [...prev, id]);
  };

  return (
    <div className="flex-col" style={{ gap: 14 }}>
      {/* Drill Prompt Header */}
      <div className="card flex-col" style={{ gap: 12 }}>
        {(drill.type === 'quiz' || drill.type === 'fix_prompt' || drill.type === 'pipeline_order' || drill.type === 'prompt_build') && (
          <h3 style={{ margin: 0, fontSize: '1.02rem', lineHeight: 1.5, fontWeight: 800 }}>
            {renderBidiText(drill.type === 'quiz' ? drill.prompt[lang] : drill.instruction[lang])}
          </h3>
        )}

        {drill.type === 'fix_prompt' && (
          <div className="example-box weak">
            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--coral)', marginBottom: 4 }}>
              {UI.lesson.brokenPrompt[lang]}
            </div>
            <div className="prompt-mono-box" style={{ padding: '8px 10px' }}>
              {drill.brokenPrompt.split(drill.weakChipLabel).map((part, i, arr) => (
                <React.Fragment key={i}>
                  {part}
                  {i < arr.length - 1 && (
                    <span style={{ background: 'rgba(242,95,92,0.28)', color: '#ffd2d0', padding: '1px 5px', borderRadius: 5, fontWeight: 700 }}>
                      {drill.weakChipLabel}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {/* Quiz & Fix Prompt options */}
        {(drill.type === 'quiz' || drill.type === 'fix_prompt') && (
          <div className="option-list">
            {drill.options.map((opt) => {
              const isPicked = selectedOption === opt.id;
              const isRight = submitted && opt.id === drill.correctId;
              const isWrong = submitted && isPicked && opt.id !== drill.correctId;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={submitted}
                  className={`option-btn ${isPicked && !submitted ? 'selected' : ''} ${isRight ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`}
                  onClick={() => setSelectedOption(opt.id)}
                >
                  <span>{renderBidiText(opt.text[lang])}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Prompt Build Chip Drill */}
        {drill.type === 'prompt_build' && (
          <div className="flex-col" style={{ gap: 10 }}>
            <div className="field-label" style={{ marginBottom: 0 }}>{UI.lesson.promptPreview[lang]}</div>
            <div className="assembled-tray">
              {pickedChips.length === 0 ? (
                <span style={{ color: 'var(--text-dim)', fontSize: '0.8rem' }}>{UI.lesson.tapToPlace[lang]}</span>
              ) : (
                pickedChips.map((id) => {
                  const chip = drill.chips.find((c) => c.id === id)!;
                  return (
                    <button
                      key={id}
                      type="button"
                      className="prompt-chip selected"
                      onClick={() => toggleChip(id)}
                      style={{ minHeight: 34, padding: '5px 9px' }}
                    >
                      <span className="prompt-chip-code">{chip.token}</span>
                    </button>
                  );
                })
              )}
            </div>
            <div className="chip-pool">
              {drill.chips.map((chip) => {
                const active = pickedChips.includes(chip.id);
                return (
                  <button
                    key={chip.id}
                    type="button"
                    disabled={submitted}
                    className={`prompt-chip ${active ? 'selected' : ''}`}
                    onClick={() => toggleChip(chip.id)}
                  >
                    <span className="prompt-chip-code">{chip.token}</span>
                    <span className="prompt-chip-sub">{chip.label[lang]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Pipeline Order Drill */}
        {drill.type === 'pipeline_order' && (
          <div className="flex-col" style={{ gap: 10 }}>
            <div className="flex-between">
              <span className="field-label" style={{ marginBottom: 0 }}>{UI.lesson.tapNodes[lang]}</span>
              {!submitted && orderedIds.length > 0 && (
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOrderedIds([])}>
                  <RotateCcw size={13} /> {UI.lesson.resetOrder[lang]}
                </button>
              )}
            </div>
            <div className="assembled-tray">
              {orderedIds.length === 0 ? (
                <span style={{ color: 'var(--text-dim)', fontSize: '0.8rem' }}>1 → 2 → 3 → 4</span>
              ) : (
                orderedIds.map((id, idx) => {
                  const step = drill.steps.find((s) => s.id === id)!;
                  return (
                    <span key={id} className="badge amber" dir="ltr">
                      {idx + 1}. {step.code}
                    </span>
                  );
                })
              )}
            </div>
            <div className="option-list">
              {drill.steps.map((step) => {
                const pos = orderedIds.indexOf(step.id);
                return (
                  <button
                    key={step.id}
                    type="button"
                    disabled={submitted || pos !== -1}
                    className={`option-btn ${pos !== -1 ? 'selected' : ''}`}
                    onClick={() => pushOrder(step.id)}
                    style={{ opacity: pos !== -1 ? 0.55 : 1 }}
                  >
                    <div className="flex-between" style={{ width: '100%' }}>
                      <Ltr mono style={{ fontWeight: 700, fontSize: '0.85rem' }}>{step.code}</Ltr>
                      {pos !== -1 && <span className="badge amber">#{pos + 1}</span>}
                    </div>
                    <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{step.sub[lang]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Feedback Banner */}
      {submitted && (
        <div className={`feedback-banner ${isCorrect ? 'ok' : 'bad'}`}>
          <div className="flex-row" style={{ fontWeight: 800, color: isCorrect ? 'var(--emerald)' : 'var(--coral)' }}>
            {isCorrect ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
            <span>{isCorrect ? UI.lesson.correct[lang] : UI.lesson.notQuite[lang]}</span>
          </div>
          <p className="sub-text" style={{ margin: 0, color: '#edf2f7' }}>
            {renderBidiText(drill.explanation[lang])}
          </p>
          {drill.type === 'fix_prompt' && (
            <div style={{ marginTop: 4 }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--emerald)', fontWeight: 800, marginBottom: 3 }}>
                {UI.lesson.fixedPreview[lang]}
              </div>
              <div className="prompt-mono-box" style={{ padding: '7px 10px' }}>{drill.fixedPromptPreview}</div>
            </div>
          )}
          {drill.type === 'prompt_build' && (
            <div className="prompt-mono-box" style={{ padding: '7px 10px', marginTop: 4 }}>{drill.modelResultExample}</div>
          )}
          {drill.type === 'pipeline_order' && !isCorrect && (
            <div style={{ fontSize: '0.76rem', color: 'var(--amber)' }} dir="ltr">
              Correct: {drill.correctOrder.map((id) => drill.steps.find((s) => s.id === id)?.code).join(' → ')}
            </div>
          )}
        </div>
      )}

      {/* Action Button */}
      {!submitted ? (
        <button type="button" className="btn btn-primary" disabled={!canCheck} onClick={handleCheck}>
          {UI.lesson.check[lang]}
        </button>
      ) : (
        <button type="button" className={`btn ${isCorrect ? 'btn-teal' : 'btn-primary'}`} onClick={onNext}>
          {isLast ? UI.lesson.finish[lang] : UI.lesson.next[lang]}
        </button>
      )}
    </div>
  );
};
