import React, { useState } from 'react';
import { BookmarkPlus, Copy } from 'lucide-react';
import { useAppState } from '../engine/useAppState';
import { UI } from '../i18n/ui';
import { Ltr } from '../utils/bidi';

export const SandboxView: React.FC = () => {
  const { lang, activeScenario, addShot, sfx, showToast } = useAppState();
  const [mode, setMode] = useState<'scene' | 'acting' | 'voice'>('scene');

  // Cinema Shot Builder
  const [model, setModel] = useState('MiniMax H3 (768p + Audio)');
  const [cam, setCam] = useState('filmic wide dynamic range, soft highlight roll-off, natural skin pores, fine 500T grain');
  const [lens, setLens] = useState('35mm anamorphic lens, oval bokeh, shallow depth of field');
  const [mood, setMood] = useState('warm amber tungsten practical key vs cool rainy blue window rim, soft atmospheric haze');
  const [move, setMove] = useState('slow steady dolly push-in');
  const [subject, setSubject] = useState(`${activeScenario.heroName} seated quietly near the window, subtle gaze shift`);
  const [location, setLocation] = useState('rain-streaked late-night café booth, blurred foreground booth edge');

  // Acting Reaction Builder
  const [faceCue, setFaceCue] = useState('inner eyebrows lifted and knitted, lower eyelids tense, eyes darting left then right, held breath');
  const [handCue, setHandCue] = useState('sudden, direct, strong palm gesture (Laban Punch)');
  const [postureCue, setPostureCue] = useState('guarded shoulders, subtle forward lean, bound tension');

  // Drama 3 Voice Builder
  const [voiceLang, setVoiceLang] = useState<'ar' | 'en'>(lang === 'ar' ? 'ar' : 'en');
  const [voiceEmotion, setVoiceEmotion] = useState(lang === 'ar' ? '[بهمس متوتر، ونَفَس متقطّع]' : '[quiet, uneasy, slight breath]');
  const [voicePause, setVoicePause] = useState(lang === 'ar' ? '[وقفة قصيرة]' : '[pause]');
  const [voiceText, setVoiceText] = useState(lang === 'ar' ? activeScenario.sampleLineAr.replace(/^\[[^\]]+\]\s*/, '') : 'Did anyone follow you past the corner window?');

  const scenePrompt = `${lens}, ${subject}, ${location}, ${mood}, ${cam}, ${move}. [Target: ${model}]`;
  const actingPrompt = `Medium close-up, ${faceCue}; ${handCue}; ${postureCue}. Keep 1 clear beat per 5s clip.`;
  const voicePrompt = `${voiceEmotion} ${voiceText} ${voicePause}`;
  const activeOutput = mode === 'scene' ? scenePrompt : mode === 'acting' ? actingPrompt : voicePrompt;

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(activeOutput);
    } catch {
      // Fallback ignored cleanly in restricted contexts
    }
    sfx('copy');
    showToast(UI.lesson.copied[lang]);
  };

  const saveShot = () => {
    addShot({
      title: mode === 'scene' ? `${activeScenario.title.en} Shot` : mode === 'acting' ? 'Reaction Close-up' : 'Dialogue Cue',
      camera: lens,
      mood: mode === 'scene' ? mood : 'Matched scene mode',
      actingCue: mode === 'acting' ? actingPrompt : subject,
      dialogue: mode === 'voice' ? voicePrompt : '',
      targetModel: mode === 'voice' ? 'Fish Audio Drama 3' : model,
    });
    sfx('win');
    showToast(UI.sandbox.saved[lang]);
  };

  const loadFilm = () => {
    setSubject(`${activeScenario.heroName} reacts quietly`);
    setLocation(activeScenario.locationName.en);
    setCam(activeScenario.cameraLook);
    setMood(activeScenario.lightingMode);
    setVoiceText(voiceLang === 'ar' ? activeScenario.sampleLineAr.replace(/^\[[^\]]+\]\s*/, '') : activeScenario.sampleLineEn.replace(/^\[[^\]]+\]\s*/, ''));
    sfx('tap');
  };

  return (
    <div className="flex-col" style={{ gap: 14 }}>
      <div className="flex-between">
        <div>
          <h1 className="section-heading">{UI.sandbox.title[lang]}</h1>
          <p className="sub-text">{UI.sandbox.subtitle[lang]}</p>
        </div>
        <button type="button" className="btn btn-secondary btn-sm" onClick={loadFilm}>
          {UI.sandbox.useScenario[lang]}
        </button>
      </div>

      <div className="seg-tabs">
        <button type="button" className={`seg-tab ${mode === 'scene' ? 'active' : ''}`} onClick={() => setMode('scene')}>{UI.sandbox.tabs.scene[lang]}</button>
        <button type="button" className={`seg-tab ${mode === 'acting' ? 'active' : ''}`} onClick={() => setMode('acting')}>{UI.sandbox.tabs.acting[lang]}</button>
        <button type="button" className={`seg-tab ${mode === 'voice' ? 'active' : ''}`} onClick={() => setMode('voice')}>{UI.sandbox.tabs.voice[lang]}</button>
      </div>

      {mode === 'scene' && (
        <div className="card flex-col" style={{ gap: 10 }}>
          <div>
            <label className="field-label">{UI.sandbox.targetModel[lang]}</label>
            <select className="select-input" value={model} onChange={(e) => setModel(e.target.value)} dir="ltr">
              <option>MiniMax H3 (768p + Audio)</option>
              <option>LTX-2.5 (Video/Audio/Multishot)</option>
              <option>Wan 2.2 (Local Apache 2.0)</option>
              <option>HappyWan (Cloud API Only)</option>
            </select>
          </div>
          <div>
            <label className="field-label">{UI.sandbox.cameraLook[lang]}</label>
            <select className="select-input" value={cam} onChange={(e) => setCam(e.target.value)} dir="ltr">
              <option value="filmic wide dynamic range, soft highlight roll-off, natural skin pores, fine 500T grain">ARRI ALEXA 35 Physics + 500T</option>
              <option value="large-format creamy depth, natural skin tones, soft organic highlights">ARRI Mini LF Large Format</option>
              <option value="clean high-latitude low-light full-frame look, crisp shadow separation, Dual Base ISO clarity">Sony VENICE 2 Low-Light Clean</option>
              <option value="daylight balanced organic grain, rich warm highlights, soft filmic contrast">Kodak VISION3 250D Daylight</option>
            </select>
          </div>
          <div>
            <label className="field-label">{UI.sandbox.lens[lang]}</label>
            <select className="select-input" value={lens} onChange={(e) => setLens(e.target.value)} dir="ltr">
              <option value="35mm anamorphic lens, oval bokeh, shallow depth of field">35mm Anamorphic (Cinematic Wide)</option>
              <option value="24mm wide spherical lens, immersive spatial depth">24mm Wide Establishing</option>
              <option value="50mm natural spherical lens, balanced cinema framing">50mm Natural Eye</option>
              <option value="85mm portrait lens, creamy background compression, close-up">85mm Emotional Close-up</option>
            </select>
          </div>
          <div>
            <label className="field-label">{UI.sandbox.move[lang]}</label>
            <select className="select-input" value={move} onChange={(e) => setMove(e.target.value)} dir="ltr">
              <option value="slow steady dolly push-in">Slow Dolly In</option>
              <option value="locked-off static tripod frame">Static Tripod (Tension)</option>
              <option value="gentle lateral tracking shot with foreground parallax">Lateral Track / Truck</option>
              <option value="subtle handheld breathing camera feel">Subtle Handheld</option>
            </select>
          </div>
          <div>
            <label className="field-label">{UI.sandbox.mood[lang]}</label>
            <input className="text-input" dir="ltr" value={mood} onChange={(e) => setMood(e.target.value)} />
          </div>
          <div>
            <label className="field-label">{UI.sandbox.subject[lang]}</label>
            <input className="text-input" dir="ltr" value={subject} onChange={(e) => setSubject(e.target.value)} />
          </div>
          <div>
            <label className="field-label">{UI.sandbox.location[lang]}</label>
            <input className="text-input" dir="ltr" value={location} onChange={(e) => setLocation(e.target.value)} />
          </div>
        </div>
      )}

      {mode === 'acting' && (
        <div className="card flex-col" style={{ gap: 10 }}>
          <div>
            <label className="field-label">{lang === 'en' ? 'Facial Micro-Expression (FACS)' : 'تعابير الوجه الدقيقة (FACS)'}</label>
            <select className="select-input" value={faceCue} onChange={(e) => setFaceCue(e.target.value)} dir="ltr">
              <option value="inner eyebrows lifted and knitted, lower eyelids tense, eyes darting left then right, held breath">Fear / Scared Eye-Darts (AU1+AU4+AU7)</option>
              <option value="brows drawn low together, narrowed watchful eyes glancing sideways, lips pressed thin">Suspicion / Guarded Stare (AU4+AU7+AU23)</option>
              <option value="both brows raised high, wide upper eyelids, jaw dropped open slightly, sudden freeze">Shock / Freeze (AU1+AU2+AU5+AU26)</option>
              <option value="soft crow's feet crinkling outer eye corners, cheeks gently lifted, warm genuine smile">Genuine Duchenne Smile (AU6+AU12)</option>
            </select>
          </div>
          <div>
            <label className="field-label">{lang === 'en' ? 'Hand Energy (Laban Effort)' : 'طاقة حركة اليدين (لابان)'}</label>
            <select className="select-input" value={handCue} onChange={(e) => setHandCue(e.target.value)} dir="ltr">
              <option value="sudden, direct, strong palm gesture (Laban Punch)">Punch — Urgent / Forceful</option>
              <option value="strong, sustained, twisting finger tension (Laban Wring)">Wring — Anxious / Conflicted</option>
              <option value="light, sudden, playful flick of the wrist (Laban Flick)">Flick — Dismissive / Quick Energy</option>
              <option value="light, sustained, calm open palm glide (Laban Glide)">Glide — Reassuring / Gentle</option>
              <option value="hands completely still resting firmly on table">Stillness — Controlled Tension</option>
            </select>
          </div>
          <div>
            <label className="field-label">{lang === 'en' ? 'Posture & Breath' : 'الوضعية والنَفَس'}</label>
            <input className="text-input" dir="ltr" value={postureCue} onChange={(e) => setPostureCue(e.target.value)} />
          </div>
        </div>
      )}

      {mode === 'voice' && (
        <div className="card flex-col" style={{ gap: 10 }}>
          <div className="seg-tabs">
            <button type="button" className={`seg-tab ${voiceLang === 'ar' ? 'active' : ''}`} onClick={() => {
              setVoiceLang('ar');
              setVoiceEmotion('[بهمس متوتر، ونَفَس متقطّع]');
              setVoicePause('[وقفة قصيرة]');
              setVoiceText(activeScenario.sampleLineAr.replace(/^\[[^\]]+\]\s*/, ''));
            }}>العربية (Arabic)</button>
            <button type="button" className={`seg-tab ${voiceLang === 'en' ? 'active' : ''}`} onClick={() => {
              setVoiceLang('en');
              setVoiceEmotion('[quiet, uneasy, slight breath]');
              setVoicePause('[pause]');
              setVoiceText(activeScenario.sampleLineEn.replace(/^\[[^\]]+\]\s*/, ''));
            }}>English</button>
          </div>
          <div>
            <label className="field-label">{lang === 'en' ? 'Opening Emotion Tag' : 'وسم الشعور الافتتاحي'}</label>
            <input className="text-input" dir={voiceLang === 'ar' ? 'rtl' : 'ltr'} value={voiceEmotion} onChange={(e) => setVoiceEmotion(e.target.value)} />
          </div>
          <div>
            <label className="field-label">{lang === 'en' ? 'Spoken Line' : 'جملة الحوار'}</label>
            <textarea className="text-area" dir={voiceLang === 'ar' ? 'rtl' : 'ltr'} value={voiceText} onChange={(e) => setVoiceText(e.target.value)} />
          </div>
          <div>
            <label className="field-label">{lang === 'en' ? 'Closing Pause / Sound' : 'وقفة أو مؤثر صوتي'}</label>
            <input className="text-input" dir={voiceLang === 'ar' ? 'rtl' : 'ltr'} value={voicePause} onChange={(e) => setVoicePause(e.target.value)} />
          </div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-dim)', display: 'block', textAlign: lang === 'ar' ? 'right' : 'left' }}>
            <Ltr mono>Fish Audio Drama 3 · Built with Fish Audio</Ltr>
          </span>
        </div>
      )}

      {/* Output Box */}
      <div className="card-elevated flex-col" style={{ gap: 10 }}>
        <div className="prompt-mono-box" style={mode === 'voice' && voiceLang === 'ar' ? { direction: 'rtl', textAlign: 'right', fontFamily: 'var(--font-ar)', fontSize: '0.9rem' } : undefined}>
          {activeOutput}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <button type="button" className="btn btn-primary" onClick={copyPrompt}>
            <Copy size={16} /> {UI.lesson.copyPrompt[lang]}
          </button>
          <button type="button" className="btn btn-teal" onClick={saveShot}>
            <BookmarkPlus size={16} /> {UI.sandbox.saveToShotbook[lang]}
          </button>
        </div>
      </div>
    </div>
  );
};
