import React, { useState } from 'react';
import { Clapperboard, Check, Sparkles } from 'lucide-react';
import { SCENARIOS } from '../content/scenarios';
import { useAppState } from '../engine/useAppState';

export const ScenarioModal: React.FC<{ onClose: () => void; isOnboarding?: boolean }> = ({ onClose, isOnboarding = false }) => {
  const { state, lang, setState, sfx } = useAppState();
  const [selected, setSelected] = useState(state.scenarioId);
  const [custom, setCustom] = useState(state.customFilm);

  const handleSave = () => {
    sfx('correct');
    const scenario = SCENARIOS.find((s) => s.id === selected);
    setState((s) => ({
      ...s,
      onboarded: true,
      scenarioId: selected,
      customFilm: custom,
      shotbook: {
        ...s.shotbook,
        lightingMode: scenario ? scenario.lightingMode : s.shotbook.lightingMode,
      },
    }));
    onClose();
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal-sheet">
        <div className="flex-row" style={{ gap: 10 }}>
          <div className="track-icon-box amber" style={{ width: 42, height: 42 }}>
            <Clapperboard size={22} />
          </div>
          <div>
            <h2 className="section-heading" style={{ fontSize: '1.12rem' }}>
              {isOnboarding
                ? (lang === 'en' ? 'Choose Your 60-Second Film' : 'اختر فيلمك القصير (60 ثانية)')
                : (lang === 'en' ? 'Switch Active Short Film' : 'تبديل سيناريو الفيلم')}
            </h2>
            <p className="sub-text" style={{ margin: 0, fontSize: '0.78rem' }}>
              {lang === 'en'
                ? 'All 8 tracks tie into this project inside your Shotbook. Change anytime.'
                : 'ترتبط المسارات الثمانية بهذا الفيلم داخل دفتر اللقطات. يمكنك تغييره في أي وقت.'}
            </p>
          </div>
        </div>

        <div className="flex-col" style={{ gap: 10 }}>
          {SCENARIOS.map((sc) => {
            const active = selected === sc.id;
            return (
              <button
                key={sc.id}
                type="button"
                className={`option-btn ${active ? 'selected' : ''}`}
                onClick={() => { sfx('tap'); setSelected(sc.id); }}
                style={{ padding: 10, flexDirection: 'row', alignItems: 'center', gap: 10 }}
              >
                <img src={sc.accentImage} alt="" className="film-thumb" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>{sc.title[lang]}</div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: 2, lineHeight: 1.4 }}>
                    {sc.mood[lang]}
                  </div>
                </div>
                {active && <Check size={18} color="var(--amber)" />}
              </button>
            );
          })}

          <button
            type="button"
            className={`option-btn ${selected === 'custom' ? 'selected' : ''}`}
            onClick={() => { sfx('tap'); setSelected('custom'); }}
            style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
          >
            <span className="flex-row">
              <Sparkles size={16} color="var(--teal)" />
              {lang === 'en' ? 'Create My Own Custom Film' : 'ابتكر فيلمك المخصّص'}
            </span>
            {selected === 'custom' && <Check size={18} color="var(--amber)" />}
          </button>

          {selected === 'custom' && (
            <div className="card flex-col" style={{ gap: 8, padding: 12 }}>
              <input
                className="text-input"
                placeholder={lang === 'en' ? 'Film title' : 'عنوان الفيلم'}
                value={custom.title}
                onChange={(e) => setCustom((c) => ({ ...c, title: e.target.value }))}
              />
              <input
                className="text-input"
                placeholder={lang === 'en' ? 'Hero character name' : 'اسم الشخصية الرئيسية'}
                value={custom.heroName}
                onChange={(e) => setCustom((c) => ({ ...c, heroName: e.target.value }))}
              />
              <input
                className="text-input"
                placeholder={lang === 'en' ? 'Main location & mood' : 'المكان الرئيسي والأجواء'}
                value={custom.location}
                onChange={(e) => setCustom((c) => ({ ...c, location: e.target.value }))}
              />
            </div>
          )}
        </div>

        <button type="button" className="btn btn-primary" onClick={handleSave}>
          {isOnboarding
            ? (lang === 'en' ? 'Start My Studio' : 'ابدأ الاستوديو الآن')
            : (lang === 'en' ? 'Save Scenario' : 'حفظ السيناريو')}
        </button>
      </div>
    </div>
  );
};
