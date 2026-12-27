import React, { useRef } from 'react';
import { Download, Smartphone, Trash2, Upload, X } from 'lucide-react';
import { APP_CONFIG } from '../config/app.config';
import { UI } from '../i18n/ui';
import { createInitialState, exportStateJson, parseImportedState } from '../engine/storage';
import { useAppState } from '../engine/useAppState';

export const SettingsModal: React.FC<{ onClose: () => void; onOpenScenario: () => void }> = ({
  onClose,
  onOpenScenario,
}) => {
  const { state, lang, setState, updateLang, showToast, sfx, canInstall, promptInstall } = useAppState();
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleExport = () => {
    const blob = new Blob([exportStateJson(state)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `futuredirector-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    sfx('copy');
    showToast(lang === 'en' ? 'Backup downloaded!' : 'تم تنزيل النسخة الاحتياطية!');
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const next = parseImportedState(String(reader.result));
        setState(next);
        sfx('win');
        showToast(lang === 'en' ? 'Backup restored!' : 'تمت استعادة النسخة!');
      } catch {
        sfx('wrong');
        showToast(lang === 'en' ? 'Invalid backup file' : 'ملف غير صالح');
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (!window.confirm(UI.settings.resetConfirm[lang])) return;
    setState({ ...createInitialState(), lang, onboarded: true });
    sfx('wrong');
    showToast(lang === 'en' ? 'Progress reset' : 'تمت إعادة الضبط');
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="flex-between">
          <div>
            <h2 className="section-heading" style={{ fontSize: '1.15rem' }}>{UI.settings.title[lang]}</h2>
            <p className="sub-text" style={{ margin: 0, fontSize: '0.75rem' }}>
              {APP_CONFIG.brandName.en} · {APP_CONFIG.brandName.ar} v{APP_CONFIG.version}
            </p>
            <span style={{ fontSize: '0.68rem', color: 'var(--text-dim)' }}>{UI.settings.brandNote[lang]}</span>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={UI.settings.close[lang]}>
            <X size={18} />
          </button>
        </div>

        {/* Language */}
        <div>
          <span className="field-label">{UI.settings.language[lang]}</span>
          <div className="seg-tabs">
            <button type="button" className={`seg-tab ${lang === 'en' ? 'active' : ''}`} onClick={() => updateLang('en')}>English (LTR)</button>
            <button type="button" className={`seg-tab ${lang === 'ar' ? 'active' : ''}`} onClick={() => updateLang('ar')}>العربية (RTL)</button>
          </div>
        </div>

        {/* Daily Goal */}
        <div>
          <span className="field-label">{UI.settings.dailyGoal[lang]}</span>
          <div className="seg-tabs">
            {APP_CONFIG.dailyGoalOptions.map((g) => (
              <button
                key={g.minutes}
                type="button"
                className={`seg-tab ${state.dailyGoalMinutes === g.minutes ? 'active' : ''}`}
                onClick={() => { sfx('tap'); setState((s) => ({ ...s, dailyGoalMinutes: g.minutes })); }}
              >
                {g.label[lang]} · {g.minutes}m
              </button>
            ))}
          </div>
        </div>

        {/* Sound & Haptics */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <button
            type="button"
            className={`btn btn-sm ${state.soundEnabled ? 'btn-teal' : 'btn-secondary'}`}
            style={{ width: '100%' }}
            onClick={() => setState((s) => ({ ...s, soundEnabled: !s.soundEnabled }))}
          >
            {UI.settings.sound[lang]}: {state.soundEnabled ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            className={`btn btn-sm ${state.hapticsEnabled ? 'btn-teal' : 'btn-secondary'}`}
            style={{ width: '100%' }}
            onClick={() => setState((s) => ({ ...s, hapticsEnabled: !s.hapticsEnabled }))}
          >
            {UI.settings.haptics[lang]}: {state.hapticsEnabled ? 'ON' : 'OFF'}
          </button>
        </div>

        <button type="button" className="btn btn-secondary" onClick={() => { onClose(); onOpenScenario(); }}>
          {UI.settings.scenario[lang]}
        </button>

        {/* Phone Install */}
        <div className="card" style={{ padding: 12 }}>
          <div className="flex-row" style={{ fontWeight: 800, fontSize: '0.86rem', color: 'var(--amber)' }}>
            <Smartphone size={16} />
            <span>{UI.settings.installTitle[lang]}</span>
          </div>
          <p className="sub-text" style={{ fontSize: '0.76rem', margin: '4px 0 8px' }}>{UI.settings.installBody[lang]}</p>
          {canInstall && (
            <button type="button" className="btn btn-primary btn-sm" onClick={promptInstall}>
              {UI.settings.installBtn[lang]}
            </button>
          )}
        </div>

        {/* Backup / Restore */}
        <div>
          <span className="field-label">{UI.settings.backup[lang]}</span>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <button type="button" className="btn btn-secondary btn-sm" style={{ width: '100%' }} onClick={handleExport}>
              <Download size={15} /> {UI.settings.exportJson[lang]}
            </button>
            <button type="button" className="btn btn-secondary btn-sm" style={{ width: '100%' }} onClick={() => fileRef.current?.click()}>
              <Upload size={15} /> {UI.settings.importJson[lang]}
            </button>
          </div>
          <input ref={fileRef} type="file" accept="application/json" onChange={handleImport} style={{ display: 'none' }} />
        </div>

        <button type="button" className="btn btn-ghost" style={{ color: 'var(--coral)' }} onClick={handleReset}>
          <Trash2 size={15} /> {UI.settings.reset[lang]}
        </button>
      </div>
    </div>
  );
};
