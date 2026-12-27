import React, { useState } from 'react';
import { Check, Cpu, Plus, Trash2 } from 'lucide-react';
import { ALL_TRACKS } from '../content/packs';
import { getHardwareReadiness } from '../engine/gameEngine';
import { useAppState } from '../engine/useAppState';
import { UI } from '../i18n/ui';
import { Ltr } from '../utils/bidi';

const READINESS_KEYS = [
  { id: 'char', en: 'Character Sheet (Front / 3/4 / Side / Back + FACS grid)', ar: 'ورقة الشخصية (4 زوايا + شبكة تعابير FACS)' },
  { id: 'loc', en: 'Location Sheet (Master, Reverse, Top-down map)', ar: 'ورقة المكان (رئيسية، عكسية، مخطط علوي)' },
  { id: 'light', en: 'Lighting Mode Locked (color key + practicals)', ar: 'تثبيت وضع الإضاءة (حرارة الألوان والمصادر العملية)' },
  { id: 'bible', en: 'Style Bible (Camera physics, lens set, avoid list)', ar: 'دليل الهوية البصرية (الكاميرا، العدسات، الممنوعات)' },
  { id: 'props', en: 'Props & Wardrobe Continuity Refs', ar: 'مراجع الأكسسوارات والملابس الثابتة' },
  { id: 'rights', en: 'Model Licenses & Voice Consent Checked', ar: 'مراجعة تراخيص النماذج وموافقة الأصوات' },
];

export const ShotbookView: React.FC = () => {
  const { state, lang, setState, activeScenario, addShot, toggleShotDone, removeShot, sfx } = useAppState();
  const [newShotTitle, setNewShotTitle] = useState('');
  const readiness = getHardwareReadiness(ALL_TRACKS, state);

  const toggleReady = (id: string) => {
    sfx('tap');
    setState((s) => ({
      ...s,
      shotbook: {
        ...s.shotbook,
        readiness: { ...s.shotbook.readiness, [id]: !s.shotbook.readiness[id] },
      },
    }));
  };

  const handleQuickAdd = () => {
    if (!newShotTitle.trim()) return;
    addShot({
      title: newShotTitle.trim(),
      camera: '35mm anamorphic',
      mood: state.shotbook.lightingMode,
      actingCue: 'Subtle eyeline beat',
      dialogue: '',
      targetModel: 'MiniMax H3',
    });
    setNewShotTitle('');
    sfx('correct');
  };

  return (
    <div className="flex-col" style={{ gap: 14 }}>
      <div>
        <h1 className="section-heading">{UI.shotbook.title[lang]}</h1>
        <p className="sub-text">{UI.shotbook.subtitle[lang]} · <strong style={{ color: 'var(--amber)' }}>{activeScenario.title[lang]}</strong></p>
      </div>

      {/* Hardware Readiness Tracker */}
      <section className="card-elevated flex-col" style={{ gap: 10 }}>
        <div className="flex-row" style={{ color: 'var(--amber)', fontWeight: 800, fontSize: '0.92rem' }}>
          <Cpu size={18} />
          <span>{UI.shotbook.hardwareTitle[lang]}</span>
        </div>
        <p className="sub-text" style={{ margin: 0, fontSize: '0.78rem' }}>{UI.shotbook.hardwareNote[lang]}</p>

        <div className="stack-sm">
          <div className="flex-between" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
            <span>{UI.shotbook.milestone1[lang]}</span>
            <Ltr mono style={{ color: 'var(--teal)' }}>{readiness.corePct}%</Ltr>
          </div>
          <div className="progress-track" style={{ height: 8 }}>
            <div className="progress-fill teal" style={{ width: `${readiness.corePct}%` }} />
          </div>
        </div>

        <div className="stack-sm">
          <div className="flex-between" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
            <span>{UI.shotbook.milestone2[lang]}</span>
            <Ltr mono style={{ color: 'var(--amber)' }}>{readiness.cloudReadyPct}%</Ltr>
          </div>
          <div className="progress-track" style={{ height: 8 }}>
            <div className="progress-fill" style={{ width: `${readiness.cloudReadyPct}%` }} />
          </div>
        </div>

        <div className="stack-sm">
          <div className="flex-between" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
            <span>{UI.shotbook.milestone3[lang]}</span>
            <Ltr mono style={{ color: 'var(--emerald)' }}>{readiness.localReadyPct}%</Ltr>
          </div>
          <div className="progress-track" style={{ height: 8 }}>
            <div className="progress-fill emerald" style={{ width: `${readiness.localReadyPct}%` }} />
          </div>
        </div>
      </section>

      {/* Pre-Production Readiness Checklist */}
      <section className="card flex-col" style={{ gap: 10 }}>
        <span className="field-label" style={{ marginBottom: 0 }}>{UI.shotbook.readinessTitle[lang]}</span>
        <div className="stack-sm">
          {READINESS_KEYS.map((item) => {
            const done = !!state.shotbook.readiness[item.id];
            return (
              <button key={item.id} type="button" className="check-row" onClick={() => toggleReady(item.id)}>
                <span className={`check-box ${done ? 'checked' : ''}`}>{done && <Check size={14} strokeWidth={3} />}</span>
                <span style={{ fontSize: '0.84rem', lineHeight: 1.45, color: done ? 'var(--emerald)' : 'var(--text)', textDecoration: done ? 'line-through' : 'none' }}>
                  {item[lang]}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Pre-Prod Bible Notes */}
      <section className="card flex-col" style={{ gap: 10 }}>
        <div>
          <label className="field-label">{UI.shotbook.preprodFields.lightingMode[lang]}</label>
          <select
            className="select-input"
            dir="ltr"
            value={state.shotbook.lightingMode}
            onChange={(e) => setState((s) => ({ ...s, shotbook: { ...s.shotbook, lightingMode: e.target.value } }))}
          >
            <option>Night Practical (Amber 2800K + Cool Rim 6000K)</option>
            <option>Blue Hour Twilight (Sodium + Deep Teal Dusk)</option>
            <option>Golden Hour Warm Backlight (3500K)</option>
            <option>Overcast Soft Daylight (5600K)</option>
            <option>Dim Corridor Practical (Single Overhead Pool)</option>
          </select>
        </div>
        <div>
          <label className="field-label">{UI.shotbook.preprodFields.character[lang]}</label>
          <textarea
            className="text-area"
            placeholder={lang === 'en' ? 'Olive field jacket, wavy dark hair, neutral grey sheet locked...' : 'سترة زيتونية، شعر داكن متموج، ورقة رمادية محايدة...'}
            value={state.shotbook.characterNotes}
            onChange={(e) => setState((s) => ({ ...s, shotbook: { ...s.shotbook, characterNotes: e.target.value } }))}
          />
        </div>
        <div>
          <label className="field-label">{UI.shotbook.preprodFields.styleBible[lang]}</label>
          <textarea
            className="text-area"
            placeholder={lang === 'en' ? 'ALEXA 35 soft roll-off, 35mm anamorphic, avoid plastic skin & extra fingers...' : 'فيزياء ARRI، عدسة أنامورفيك 35mm، منع البشرة البلاستيكية...'}
            value={state.shotbook.styleBibleNotes}
            onChange={(e) => setState((s) => ({ ...s, shotbook: { ...s.shotbook, styleBibleNotes: e.target.value } }))}
          />
        </div>
      </section>

      {/* Shot List */}
      <section className="card flex-col" style={{ gap: 10 }}>
        <div className="flex-between">
          <span className="field-label" style={{ marginBottom: 0 }}>{UI.shotbook.shotList[lang]}</span>
          <span className="badge" dir="ltr">{state.shotbook.shots.length}</span>
        </div>

        <div className="flex-row">
          <input
            className="text-input"
            placeholder={lang === 'en' ? 'Quick shot title (e.g. Wide Establishing)...' : 'عنوان لقطة سريعة (مثل: لقطة تأسيسية)...'}
            value={newShotTitle}
            onChange={(e) => setNewShotTitle(e.target.value)}
          />
          <button type="button" className="btn btn-primary btn-sm" onClick={handleQuickAdd} style={{ flexShrink: 0 }}>
            <Plus size={16} /> {UI.shotbook.addShot[lang]}
          </button>
        </div>

        {state.shotbook.shots.length === 0 ? (
          <p className="sub-text" style={{ margin: 0, fontSize: '0.8rem' }}>{UI.shotbook.emptyShots[lang]}</p>
        ) : (
          <div className="flex-col" style={{ gap: 8 }}>
            {state.shotbook.shots.map((sh, i) => (
              <div key={sh.id} className="preset-row" style={{ gridTemplateColumns: '1fr auto', alignItems: 'flex-start' }}>
                <button
                  type="button"
                  onClick={() => { sfx('tap'); toggleShotDone(sh.id); }}
                  style={{ background: 'transparent', border: 'none', textAlign: 'start', cursor: 'pointer', padding: 0, display: 'flex', gap: 8, alignItems: 'flex-start' }}
                >
                  <span className={`check-box ${sh.done ? 'checked' : ''}`}>{sh.done && <Check size={13} strokeWidth={3} />}</span>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '0.86rem', textDecoration: sh.done ? 'line-through' : 'none' }}>
                      #{i + 1} · {sh.title}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--teal)', marginTop: 2 }} dir="ltr">{sh.targetModel} · {sh.camera}</div>
                    {sh.dialogue && <div style={{ fontSize: '0.74rem', color: 'var(--amber)', marginTop: 3 }}>{sh.dialogue}</div>}
                    {sh.actingCue && <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 2 }}>{sh.actingCue}</div>}
                  </div>
                </button>
                <button type="button" className="icon-btn" onClick={() => removeShot(sh.id)} aria-label="Remove shot" style={{ width: 30, height: 30 }}>
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
