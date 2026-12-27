import React, { useState } from 'react';
import type { Lang, SettingDialItem } from '../../types/curriculum';
import { Ltr } from '../../utils/bidi';

export const ComfyFlowSim: React.FC<{ lang: Lang }> = ({ lang }) => {
  const nodes = [
    { id: 'ckpt', title: 'Load Checkpoint', color: '#f5a623', role: { en: 'Loads the main AI brain (MODEL + CLIP + VAE).', ar: 'يحمّل دماغ النموذج الرئيسي (MODEL + CLIP + VAE).' } },
    { id: 'clip', title: 'CLIP Text Encode', color: '#58b8f5', role: { en: 'Turns positive & negative prompts into math embeddings.', ar: 'يحوّل الأوامر الإيجابية والسلبية إلى متجهات يفهمها النموذج.' } },
    { id: 'latent', title: 'Empty Latent', color: '#34d399', role: { en: 'Creates a blank compressed noise canvas at your width × height.', ar: 'ينشئ لوحة ضجيج فارغة مضغوطة بالأبعاد المطلوبة.' } },
    { id: 'ks', title: 'KSampler', color: '#f5a623', role: { en: 'Denoises over Steps, CFG, Sampler, Scheduler & Seed.', ar: 'ينظف الضجيج تدريجياً عبر Steps و CFG و Sampler و Seed.' } },
    { id: 'vae', title: 'VAE Decode', color: '#2dd4bf', role: { en: 'Converts latent blueprint back into visible RGB pixels.', ar: 'يحوّل المخطط الكامن إلى صورة مرئية بألوان RGB.' } },
    { id: 'save', title: 'Save Image / Video', color: '#f7c948', role: { en: 'Writes output plus embeds your workflow inside metadata.', ar: 'يحفظ الناتج ويُضمّن المخطط داخل بيانات الملف.' } },
  ];
  const [selected, setSelected] = useState('ks');
  const active = nodes.find((n) => n.id === selected)!;

  return (
    <div className="viz-box">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center', justifyContent: 'center' }} dir="ltr">
        {nodes.map((n, i) => (
          <React.Fragment key={n.id}>
            <button
              type="button"
              onClick={() => setSelected(n.id)}
              style={{
                padding: '8px 10px',
                borderRadius: 10,
                fontSize: '0.72rem',
                fontWeight: 700,
                fontFamily: 'var(--font-mono)',
                cursor: 'pointer',
                background: selected === n.id ? n.color : '#17212e',
                color: selected === n.id ? '#0b0f14' : '#e4ebf5',
                border: `1.5px solid ${selected === n.id ? n.color : 'rgba(255,255,255,0.12)'}`,
              }}
            >
              {n.title}
            </button>
            {i < nodes.length - 1 && <span style={{ color: '#64748b', fontSize: '0.85rem' }}>→</span>}
          </React.Fragment>
        ))}
      </div>
      <div style={{ padding: '10px 12px', borderRadius: 10, background: 'var(--surface)', border: '1px solid var(--border)' }}>
        <div className="flex-row" style={{ marginBottom: 4 }}>
          <Ltr mono className="badge amber">{active.title}</Ltr>
        </div>
        <p className="sub-text" style={{ margin: 0 }}>{active.role[lang]}</p>
      </div>
    </div>
  );
};

const COMFY_DIALS: SettingDialItem[] = [
  {
    id: 'steps', name: 'Steps', recommended: '20–28 (4–8 turbo)', range: '4 – 50', min: 4, max: 50, step: 2, defaultValue: 24,
    whatItDoes: { en: 'Number of denoising passes turning noise into clean detail.', ar: 'عدد جولات تنظيف الضجيج للوصول إلى تفاصيل واضحة.' },
    tooLow: { en: 'Blurry, unfinished shapes and messy textures.', ar: 'أشكال غير مكتملة وملمس ضبابي.' },
    tooHigh: { en: 'Much slower renders with tiny extra benefit.', ar: 'وقت توليد أطول بكثير مقابل تحسّن ضئيل جداً.' },
  },
  {
    id: 'cfg', name: 'CFG Scale', recommended: '3.5 – 6.5 (1.0–2.0 distilled)', range: '1 – 14', min: 1, max: 14, step: 0.5, defaultValue: 4.5,
    whatItDoes: { en: 'How strictly the model obeys your prompt wording.', ar: 'مدى التزام النموذج بحرفية النص.' },
    tooLow: { en: 'Ignores key prompt details; dreamy drift.', ar: 'يتجاهل تفاصيل مهمة من الأمر النصي.' },
    tooHigh: { en: 'Harsh burned colors, crunchy contrast, plastic skin.', ar: 'ألوان محترقة وتباين قاسٍ وبشرة بلاستيكية.' },
  },
  {
    id: 'denoise', name: 'Denoise', recommended: '1.0 T2I · 0.45–0.65 Edit', range: '0.1 – 1.0', min: 0.1, max: 1.0, step: 0.05, defaultValue: 0.55,
    whatItDoes: { en: 'How much of the original image gets replaced.', ar: 'نسبة إعادة رسم الصورة الأصلية.' },
    tooLow: { en: 'Barely changes anything from input image.', ar: 'تغيير ضئيل جداً عن الصورة الأصلية.' },
    tooHigh: { en: 'Loses original character face and room layout.', ar: 'يفقد ملامح الشخصية وتكوين الغرفة الأصلي.' },
  },
];

const COMFY_VIDEO_DIALS: SettingDialItem[] = [
  {
    id: 'res', name: 'Height (768p native)', recommended: '768p draft -> upscale', range: '480 – 1080', min: 480, max: 1080, step: 144, defaultValue: 768, unit: 'p',
    whatItDoes: { en: 'Higher resolution multiplies VRAM & render time sharply.', ar: 'رفع الدقة يضاعف استهلاك الذاكرة وزمن التوليد بقوة.' },
    tooLow: { en: 'Fast tests, softer facial micro-expressions.', ar: 'اختبارات سريعة لكن ملامح الوجه أقل حدة.' },
    tooHigh: { en: 'Huge VRAM spike — risk of OOM crash locally.', ar: 'قفزة كبيرة في الذاكرة وخطر انهيار التوليد.' },
  },
  {
    id: 'fps', name: 'Frame Rate (FPS)', recommended: '24 fps (cinema)', range: '16 – 48', min: 16, max: 48, step: 8, defaultValue: 24, unit: 'fps',
    whatItDoes: { en: '24fps creates authentic film motion blur; 48fps feels video-smooth.', ar: '24fps يعطي حركة سينمائية طبيعية بينما 48fps يبدو رقمياً ناعماً.' },
    tooLow: { en: 'Choppy stop-motion feel (good only for drafts).', ar: 'حركة متقطعة مناسبة للمعاينات السريعة فقط.' },
    tooHigh: { en: 'Doubles generated frames and softens cinema weight.', ar: 'يضاعف عدد الإطارات ويضعف الإحساس السينمائي.' },
  },
  {
    id: 'dur', name: 'Clip Duration', recommended: '4–6s per cut (max 15s H3)', range: '2 – 15', min: 2, max: 15, step: 1, defaultValue: 5, unit: 's',
    whatItDoes: { en: 'Shorter cuts hold character consistency & acting far better.', ar: 'اللقطات الأقصر تحافظ على ثبات الشخصية والتمثيل بشكل أفضل.' },
    tooLow: { en: 'Feels frantic unless used as a quick reaction insert.', ar: 'إحساس سريع جداً إلا إن كانت لقطة رد فعل خاطفة.' },
    tooHigh: { en: 'Higher drift risk — face, props, and hands wander.', ar: 'خطر أعلى لانجراف الملامح وتغيّر الأشياء.' },
  },
];

const BLENDER_DIALS: SettingDialItem[] = [
  {
    id: 'focal', name: 'Lens Focal Length', recommended: '35mm / 50mm / 85mm', range: '16 – 135', min: 16, max: 135, step: 1, defaultValue: 50, unit: 'mm',
    whatItDoes: { en: 'Camera Properties → Lens. Controls field of view & compression.', ar: 'خصائص الكاميرا ← العدسة. يضبط زاوية الرؤية وضغط الخلفية.' },
    tooLow: { en: 'Wide distortion — stretches edges and noses close-up.', ar: 'تشويه واسع في الأطراف والملامح عند الاقتراب.' },
    tooHigh: { en: 'Tight flattering portrait, compresses hallway depth.', ar: 'يجمّل البورتريه لكنه يضغط عمق الممر.' },
  },
  {
    id: 'fstop', name: 'Aperture (f-stop)', recommended: 'f/2.0 – f/4.0', range: '1.4 – 16', min: 1.4, max: 16, step: 0.2, defaultValue: 2.8,
    whatItDoes: { en: 'Depth of Field dial: lower = blurrier background, higher = sharper all over.', ar: 'عمق الميدان: الرقم الأصغر يعزل الخلفية والأكبر يجعل المشهد كله حاداً.' },
    tooLow: { en: 'Razor-thin focus — easy to accidentally blur the eyes.', ar: 'نطاق تركيز شديد الضيق وقد تفقد حدة العينين.' },
    tooHigh: { en: 'Everything sharp, losing cinematic foreground separation.', ar: 'كل شيء حاد فتفقد العزل السينمائي.' },
  },
  {
    id: 'exp', name: 'Color Mgmt Exposure', recommended: 'AgX · 0.0 EV', range: '-2 – 2', min: -2, max: 2, step: 0.25, defaultValue: 0, unit: 'EV',
    whatItDoes: { en: 'Global virtual iris brightness using Blender AgX view transform.', ar: 'سطوع العدسة الافتراضية داخل نظام ألوان AgX في Blender.' },
    tooLow: { en: 'Crushed dark shadows lacking spatial reference.', ar: 'ظلال مظلمة جداً تخفي تفاصيل المكان.' },
    tooHigh: { en: 'Blown highlights losing clean lighting contrast.', ar: 'لمعات محترقة تفقد تباين الإضاءة.' },
  },
];

export const SettingsDialExplorer: React.FC<{ lang: Lang; mode: 'comfy' | 'comfy-video' | 'blender' }> = ({ lang, mode }) => {
  const items = mode === 'comfy' ? COMFY_DIALS : mode === 'comfy-video' ? COMFY_VIDEO_DIALS : BLENDER_DIALS;
  const [values, setValues] = useState<Record<string, number>>(() =>
    Object.fromEntries(items.map((d) => [d.id, d.defaultValue]))
  );

  return (
    <div className="viz-box">
      <div className="flex-between">
        <span className="badge amber">
          {mode === 'blender'
            ? (lang === 'en' ? 'Blender Dial Explorer' : 'مختبر إعدادات Blender')
            : (lang === 'en' ? 'ComfyUI Dial Explorer' : 'مختبر إعدادات ComfyUI')}
        </span>
      </div>
      <div className="flex-col" style={{ gap: 8 }}>
        {items.map((d) => {
          const val = values[d.id] ?? d.defaultValue;
          const pct = (val - d.min) / (d.max - d.min);
          const status = pct < 0.22 ? 'low' : pct > 0.78 ? 'high' : 'sweet';
          return (
            <div key={d.id} className="dial-row">
              <div className="dial-head">
                <Ltr mono style={{ fontSize: '0.8rem', fontWeight: 700 }}>{d.name}</Ltr>
                <span className={`badge ${status === 'sweet' ? 'emerald' : 'coral'}`} dir="ltr">
                  {val}{d.unit || ''} · {status === 'sweet' ? (lang === 'en' ? 'Sweet spot' : 'متوازن') : status === 'low' ? (lang === 'en' ? 'Low' : 'منخفض') : (lang === 'en' ? 'High' : 'مرتفع')}
                </span>
              </div>
              <input
                type="range"
                min={d.min}
                max={d.max}
                step={d.step}
                value={val}
                onChange={(e) => setValues((prev) => ({ ...prev, [d.id]: Number(e.target.value) }))}
                className="dial-slider"
                aria-label={d.name}
              />
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                {status === 'low' ? d.tooLow[lang] : status === 'high' ? d.tooHigh[lang] : d.whatItDoes[lang]}
              </span>
              <span style={{ fontSize: '0.68rem', color: 'var(--teal)' }}>
                {lang === 'en' ? 'Recommended: ' : 'الموصى به: '}
                <Ltr mono>{d.recommended}</Ltr>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const ModelMatrixSim: React.FC<{ lang: Lang }> = ({ lang }) => {
  const models = [
    { name: 'MiniMax H3', run: { en: 'Local / ComfyUI', ar: 'محلي / ComfyUI' }, audio: '✓ Stereo', maxLen: '4–15s · 768p', license: { en: 'Community (excl. US/EU/UK/KR)', ar: 'مجتمعية (يستثني أمريكا/أوروبا/بريطانيا/كوريا)' }, badge: 'amber' as const },
    { name: 'LTX-2.5', run: { en: 'Local / ComfyUI', ar: 'محلي / ComfyUI' }, audio: '✓ Native AV', maxLen: 'Multishot', license: { en: 'Open weights (check LTX terms)', ar: 'أوزان مفتوحة' }, badge: 'teal' as const },
    { name: 'Wan 2.2', run: { en: 'Local / ComfyUI', ar: 'محلي / ComfyUI' }, audio: '— Pair w/ Drama 3', maxLen: '5B / 14B I2V/FLF2V', license: { en: 'Apache 2.0 (Commercial OK)', ar: 'Apache 2.0 (تجاري مسموح)' }, badge: 'emerald' as const },
    { name: 'HappyWan', run: { en: 'Cloud API ONLY', ar: 'سحابي API فقط' }, audio: '✓ Native', maxLen: 'Up to 45s · 70 refs', license: { en: 'Hosted (NO local weights)', ar: 'لا توجد أوزان محلية' }, badge: 'coral' as const },
  ];
  return (
    <div className="viz-box">
      <div className="flex-col" style={{ gap: 8 }}>
        {models.map((m) => (
          <div key={m.name} className="preset-row" style={{ gridTemplateColumns: '1fr auto' }}>
            <div>
              <Ltr mono style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text)' }}>{m.name}</Ltr>
              <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: 2 }}>
                {m.maxLen} · {m.audio}
              </div>
              <div style={{ fontSize: '0.68rem', color: 'var(--text-dim)', marginTop: 2 }}>{m.license[lang]}</div>
            </div>
            <span className={`badge ${m.badge}`} style={{ alignSelf: 'center' }}>{m.run[lang]}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const BlenderPassesSim: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [pass, setPass] = useState<'beauty' | 'depth' | 'normal'>('depth');
  return (
    <div className="viz-box">
      <div className="viz-pills">
        <button type="button" className={`viz-pill ${pass === 'beauty' ? 'active' : ''}`} onClick={() => setPass('beauty')}>Beauty (AgX)</button>
        <button type="button" className={`viz-pill ${pass === 'depth' ? 'active' : ''}`} onClick={() => setPass('depth')}>Depth / Mist</button>
        <button type="button" className={`viz-pill ${pass === 'normal' ? 'active' : ''}`} onClick={() => setPass('normal')}>Normal Map</button>
      </div>
      <svg viewBox="0 0 360 130" style={{ width: '100%', height: 'auto', borderRadius: 10, background: pass === 'depth' ? '#141414' : pass === 'normal' ? '#2c2f7a' : '#1b2430' }}>
        <rect x="0" y="92" width="360" height="38" fill={pass === 'depth' ? '#8c8c8c' : pass === 'normal' ? '#80ff80' : '#2a3342'} />
        {/* Corridor walls */}
        <polygon points="0,0 100,32 100,92 0,130" fill={pass === 'depth' ? '#bdbdbd' : pass === 'normal' ? '#ff8080' : '#1e2734'} />
        <polygon points="360,0 260,32 260,92 360,130" fill={pass === 'depth' ? '#bdbdbd' : pass === 'normal' ? '#4080ff' : '#1a2330'} />
        {/* Subject proxy cylinder */}
        <rect x="160" y="42" width="40" height="62" rx="14" fill={pass === 'depth' ? '#f5f5f5' : pass === 'normal' ? '#b4a0ff' : '#f5a623'} />
        <text x="16" y="20" fill={pass === 'depth' ? '#000' : '#fff'} fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono">
          {pass === 'depth' ? 'MIST PASS (Near=Bright)' : pass === 'normal' ? 'NORMAL (Surface Angles)' : 'AGX GREYBOX PREVIZ'}
        </text>
      </svg>
      <p className="sub-text" style={{ margin: 0 }}>
        {pass === 'depth'
          ? (lang === 'en' ? 'Exports exact room distance as grayscale so AI video keeps walls and perspective rock-solid.' : 'يصدّر بُعد الغرفة بتدرّج رمادي ليثبّت الجدران والمنظور في توليد الفيديو.')
          : pass === 'normal'
          ? (lang === 'en' ? 'Shows surface direction so AI respects window corners, tabletops, and body angle.' : 'يُظهر اتجاه الأسطح لتحترم النماذج زوايا النوافذ والطاولات.')
          : (lang === 'en' ? 'Fast low-poly shapes test lens mm, camera path, and lighting ratios before spending render time.' : 'أشكال بسيطة سريعة لاختبار العدسة وحركة الكاميرا وتوزيع الضوء قبل التوليد.')}
      </p>
    </div>
  );
};

export const AgentLoopSim: React.FC<{ lang: Lang }> = ({ lang }) => {
  const steps = [
    { id: '1', tag: 'Qwen4', label: { en: 'Writes shot list & structured prompts', ar: 'يكتب قائمة اللقطات والأوامر المنظّمة' } },
    { id: '2', tag: 'Hermes', label: { en: 'Calls ComfyUI API / MCP with workflow JSON', ar: 'يستدعي ComfyUI عبر API أو MCP' } },
    { id: '3', tag: 'Inspect', label: { en: 'Checks frame quality, mood, and hands', ar: 'يفحص جودة الإطار والأجواء واليدين' } },
    { id: '4', tag: 'Human Gate', label: { en: 'Director approves keyframe before rendering video', ar: 'يعتمد المخرج الإطار قبل توليد الفيديو' } },
  ];
  const [idx, setIdx] = useState(0);
  return (
    <div className="viz-box">
      <div className="viz-pills">
        {steps.map((s, i) => (
          <button key={s.id} type="button" className={`viz-pill mono ${idx === i ? 'active' : ''}`} onClick={() => setIdx(i)}>
            {i + 1}. {s.tag}
          </button>
        ))}
      </div>
      <div className="dial-row">
        <Ltr mono className="badge teal">{steps[idx].tag}</Ltr>
        <p className="sub-text" style={{ margin: 0 }}>{steps[idx].label[lang]}</p>
      </div>
    </div>
  );
};
