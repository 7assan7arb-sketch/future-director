import React, { useState } from 'react';
import type { Lang } from '../../types/curriculum';
import { Ltr } from '../../utils/bidi';

export const ActingLabSim: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [expr, setExpr] = useState<'fear_dart' | 'suspicion' | 'shock' | 'warm_smile'>('fear_dart');
  const [weight, setWeight] = useState<'Light' | 'Strong'>('Strong');
  const [time, setTime] = useState<'Sustained' | 'Sudden'>('Sudden');
  const [space, setSpace] = useState<'Indirect' | 'Direct'>('Direct');
  const [flow, setFlow] = useState<'Free' | 'Bound'>('Bound');

  const preset = {
    fear_dart: {
      label: { en: 'Fear · Eyes Darting', ar: 'خوف · عيون تتلفّت' },
      facs: 'AU1 + AU4 + AU5 + AU20',
      eyeX: -6,
      browY: -6,
      mouth: 'M 72 95 Q 90 91 108 95',
      prompt: 'inner eyebrows lifted and knitted, lower eyelids tense, eyes darting quickly left then right, lips slightly parted holding a breath',
    },
    suspicion: {
      label: { en: 'Suspicion · Guarded', ar: 'شك · حذر وترقّب' },
      facs: 'AU4 + AU7 + AU23',
      eyeX: 5,
      browY: 3,
      mouth: 'M 76 94 L 104 94',
      prompt: 'brows drawn low together, narrowed watchful eyes glancing sideways without turning head, jaw set, lips pressed thin',
    },
    shock: {
      label: { en: 'Shock · Freeze', ar: 'صدمة · تجمّد مفاجئ' },
      facs: 'AU1 + AU2 + AU5 + AU26',
      eyeX: 0,
      browY: -10,
      mouth: 'M 78 90 Q 90 107 102 90 Z',
      prompt: 'both brows raised high, wide upper eyelids exposing white above iris, jaw dropped open slightly, sudden motionless freeze',
    },
    warm_smile: {
      label: { en: 'Genuine Warmth', ar: 'ابتسامة صادقة' },
      facs: 'AU6 + AU12 (Duchenne)',
      eyeX: 0,
      browY: -1,
      mouth: 'M 70 91 Q 90 106 110 91',
      prompt: 'soft crow’s feet crinkling outer eye corners, cheeks gently lifted, relaxed natural smile reaching the eyes',
    },
  }[expr];

  const effortName =
    weight === 'Strong' && time === 'Sudden' && space === 'Direct' ? 'Punch' :
    weight === 'Light' && time === 'Sudden' && space === 'Direct' ? 'Dab' :
    weight === 'Strong' && time === 'Sustained' && space === 'Direct' ? 'Press' :
    weight === 'Strong' && time === 'Sustained' && space === 'Indirect' ? 'Wring' :
    weight === 'Light' && time === 'Sustained' && space === 'Direct' ? 'Glide' :
    weight === 'Light' && time === 'Sustained' && space === 'Indirect' ? 'Float' :
    weight === 'Strong' && time === 'Sudden' && space === 'Indirect' ? 'Slash' : 'Flick';

  const builtCue = `${preset.prompt}; hands move with ${weight.toLowerCase()}, ${time.toLowerCase()}, ${space.toLowerCase()} energy (${effortName}, ${flow.toLowerCase()} flow)`;

  return (
    <div className="viz-box">
      <div className="viz-pills">
        {(['fear_dart', 'suspicion', 'shock', 'warm_smile'] as const).map((k) => (
          <button key={k} type="button" className={`viz-pill ${expr === k ? 'active' : ''}`} onClick={() => setExpr(k)}>
            {k === 'fear_dart' ? (lang === 'en' ? 'Fear / Dart' : 'خوف/تلفّت')
              : k === 'suspicion' ? (lang === 'en' ? 'Suspicion' : 'شك')
              : k === 'shock' ? (lang === 'en' ? 'Shock' : 'صدمة')
              : (lang === 'en' ? 'Duchenne' : 'ابتسامة صادقة')}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '126px 1fr', gap: 10, alignItems: 'center' }}>
        <svg viewBox="0 0 180 132" style={{ width: '100%', height: 'auto', borderRadius: 12, background: '#111923', border: '1px solid var(--border)' }}>
          <ellipse cx="90" cy="68" rx="44" ry="52" fill="#1e2a3a" stroke="#475569" strokeWidth="2" />
          {/* Brows — anatomically faithful FACS (AU1 inner-raise for fear vs AU4 knit for suspicion) */}
          <path
            d={
              expr === 'fear_dart'
                ? 'M56,52 Q69,48 80,41'
                : expr === 'suspicion'
                ? 'M56,48 Q69,50 80,56'
                : expr === 'shock'
                ? 'M56,43 Q69,36 80,42'
                : 'M56,49 Q69,44 80,47'
            }
            fill="none"
            stroke="#f5a623"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d={
              expr === 'fear_dart'
                ? 'M124,52 Q111,48 100,41'
                : expr === 'suspicion'
                ? 'M124,48 Q111,50 100,56'
                : expr === 'shock'
                ? 'M124,43 Q111,36 100,42'
                : 'M124,49 Q111,44 100,47'
            }
            fill="none"
            stroke="#f5a623"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Eyes */}
          <ellipse cx="70" cy="65" rx="11" ry={expr === 'shock' ? 8 : expr === 'suspicion' ? 4 : 6} fill="#e2e8f0" />
          <ellipse cx="110" cy="65" rx="11" ry={expr === 'shock' ? 8 : expr === 'suspicion' ? 4 : 6} fill="#e2e8f0" />
          <circle cx={70 + preset.eyeX} cy="65" r="4" fill="#0f172a">
            {expr === 'fear_dart' && <animate attributeName="cx" values="64;76;64" dur="1.7s" repeatCount="indefinite" />}
          </circle>
          <circle cx={110 + preset.eyeX} cy="65" r="4" fill="#0f172a">
            {expr === 'fear_dart' && <animate attributeName="cx" values="104;116;104" dur="1.7s" repeatCount="indefinite" />}
          </circle>
          {/* Mouth */}
          <path d={preset.mouth} fill={expr === 'shock' ? '#0f172a' : 'none'} stroke="#2dd4bf" strokeWidth="3" strokeLinecap="round" />
        </svg>

        <div className="stack-sm">
          <span className="badge amber mono" dir="ltr">{preset.facs}</span>
          <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>{lang === 'en' ? 'Laban Hand Energy:' : 'طاقة اليدين (لابان):'} <Ltr mono>{effortName}</Ltr></div>
          <div className="viz-pills">
            <button type="button" className="viz-pill" onClick={() => setWeight((w) => w === 'Light' ? 'Strong' : 'Light')}>{weight}</button>
            <button type="button" className="viz-pill" onClick={() => setTime((t) => t === 'Sudden' ? 'Sustained' : 'Sudden')}>{time}</button>
            <button type="button" className="viz-pill" onClick={() => setSpace((s) => s === 'Direct' ? 'Indirect' : 'Direct')}>{space}</button>
            <button type="button" className="viz-pill" onClick={() => setFlow((f) => f === 'Bound' ? 'Free' : 'Bound')}>{flow}</button>
          </div>
        </div>
      </div>

      <div className="prompt-mono-box">{builtCue}</div>
    </div>
  );
};

export const SoundLayerSim: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [voice, setVoice] = useState(true);
  const [foley, setFoley] = useState(true);
  const [room, setRoom] = useState(true);

  return (
    <div className="viz-box">
      <div className="viz-pills">
        <button type="button" className={`viz-pill ${voice ? 'active' : ''}`} onClick={() => setVoice((v) => !v)}>Dialogue {voice ? 'ON' : 'OFF'}</button>
        <button type="button" className={`viz-pill ${foley ? 'active' : ''}`} onClick={() => setFoley((v) => !v)}>Foley {foley ? 'ON' : 'OFF'}</button>
        <button type="button" className={`viz-pill ${room ? 'active' : ''}`} onClick={() => setRoom((v) => !v)}>Ambience {room ? 'ON' : 'OFF'}</button>
      </div>
      <div className="stack-sm">
        <div style={{ height: 22, borderRadius: 6, background: voice ? 'rgba(245,166,35,0.28)' : '#141b24', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', paddingInline: 8, fontSize: '0.7rem', color: voice ? 'var(--amber)' : 'var(--text-dim)' }} dir="ltr">
          TRK 1 · Drama 3 Voice (0 dB peak · breath + pauses)
        </div>
        <div style={{ height: 22, borderRadius: 6, background: foley ? 'rgba(45,212,191,0.24)' : '#141b24', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', paddingInline: 8, fontSize: '0.7rem', color: foley ? 'var(--teal)' : 'var(--text-dim)' }} dir="ltr">
          TRK 2 · Foley (ceramic cup click, coat rustle, footsteps)
        </div>
        <div style={{ height: 22, borderRadius: 6, background: room ? 'rgba(88,184,245,0.22)' : '#141b24', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', paddingInline: 8, fontSize: '0.7rem', color: room ? 'var(--sky)' : 'var(--text-dim)' }} dir="ltr">
          TRK 3 · Room Tone / Rain Bed (-24 to -18 dB glue)
        </div>
      </div>
      <p className="sub-text" style={{ margin: 0 }}>
        {voice && foley && room
          ? (lang === 'en' ? 'Full cinema mix: voice feels physically inside the rainy café.' : 'مزيج سينمائي متكامل: يبدو الصوت جزءاً حقيقياً من المقهى الممطر.')
          : (lang === 'en' ? 'Notice how missing Foley or Ambience makes dialogue feel dry and artificial.' : 'لاحظ كيف يجعل غياب Foley أو صوت المكان الحوار جافاً ومصطنعاً.')}
      </p>
    </div>
  );
};

export const Drama3TagsSim: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [tone, setTone] = useState<'ar' | 'en'>('ar');
  return (
    <div className="viz-box">
      <div className="viz-pills">
        <button type="button" className={`viz-pill ${tone === 'ar' ? 'active' : ''}`} onClick={() => setTone('ar')}>
          {lang === 'en' ? 'Arabic Native Line' : 'سطر عربي أصلي'}
        </button>
        <button type="button" className={`viz-pill ${tone === 'en' ? 'active' : ''}`} onClick={() => setTone('en')}>
          {lang === 'en' ? 'English Line + Paired Tag' : 'سطر إنجليزي + وسم مزدوج'}
        </button>
      </div>
      {tone === 'ar' ? (
        <div style={{ direction: 'rtl', textAlign: 'right', padding: 12, borderRadius: 10, background: '#0a0e14', border: '1px solid var(--border)', fontSize: '0.92rem', lineHeight: 1.85 }}>
          <span style={{ color: 'var(--amber)' }}>[بحماس، كأنه يحكي لصديقه]</span> أنت لن تصدّق! <span style={{ color: 'var(--teal)' }}>[ضحكة خفيفة]</span> تعطلت السيارة في منتصف الجسر. <span style={{ color: 'var(--sky)' }}>[وقفة قصيرة]</span> ثم بدأت تمطر.
        </div>
      ) : (
        <div className="prompt-mono-box">
          [quiet, uneasy] I checked the hallway twice. [shaky breath] &lt;whisper&gt;Someone was standing by the stairs.&lt;/whisper&gt; [pause]
        </div>
      )}
    </div>
  );
};

export const ReadinessKitSim: React.FC<{ lang: Lang }> = ({ lang }) => {
  const items = [
    { en: '1. Character Sheet (4 views + FACS expression grid)', ar: '1. ورقة الشخصية (4 زوايا + تعابير FACS)' },
    { en: '2. Location Sheet (Master, Reverse, Top-down map)', ar: '2. ورقة المكان (رئيسية، عكسية، مخطط علوي)' },
    { en: '3. Lighting Modes (Day / Golden / Blue Hour / Night)', ar: '3. أوضاع الإضاءة (نهار / ذهبية / شفق / ليل)' },
    { en: '4. Style Bible (Camera physics, palette, avoid list)', ar: '4. دليل الهوية البصرية (الكاميرا، الألوان، الممنوعات)' },
    { en: '5. Props & Wardrobe Continuity Refs', ar: '5. مرجع الأكسسوارات والملابس الثابتة' },
    { en: '6. Shot List + Drama 3 Audio & License Check', ar: '6. قائمة اللقطات + نصوص الصوت والتراخيص' },
  ];
  return (
    <div className="viz-box">
      <div className="stack-sm">
        {items.map((it) => (
          <div key={it.en} style={{ padding: '7px 10px', borderRadius: 9, background: 'var(--surface)', border: '1px solid var(--border)', fontSize: '0.8rem', fontWeight: 700 }}>
            {it[lang]}
          </div>
        ))}
      </div>
    </div>
  );
};
