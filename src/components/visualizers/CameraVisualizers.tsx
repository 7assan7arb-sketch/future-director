import React, { useState } from 'react';
import type { Lang } from '../../types/curriculum';

export const ImageCompareCard: React.FC<{
  lang: Lang;
  mode: 'mood-compare' | 'camera-arri' | 'camera-anamorphic' | 'acting-fear' | 'character-sheet';
}> = ({ lang, mode }) => {
  const [showStrong, setShowStrong] = useState(true);

  if (mode === 'mood-compare') {
    return (
      <div className="viz-box">
        <div className="flex-between">
          <span className="badge amber">
            {showStrong
              ? (lang === 'en' ? 'Director Mood Prompt' : 'إضاءة ومزاج سينمائي')
              : (lang === 'en' ? 'Flat Amateur Prompt' : 'إضاءة عادية مسطّحة')}
          </span>
          <div className="viz-pills">
            <button type="button" className={`viz-pill ${!showStrong ? 'active' : ''}`} onClick={() => setShowStrong(false)}>
              {lang === 'en' ? 'Weak' : 'ضعيف'}
            </button>
            <button type="button" className={`viz-pill ${showStrong ? 'active' : ''}`} onClick={() => setShowStrong(true)}>
              {lang === 'en' ? 'Strong' : 'احترافي'}
            </button>
          </div>
        </div>
        <img
          src={showStrong ? './assets/mood-strong.webp' : './assets/mood-weak.webp'}
          alt={showStrong ? 'Cinematic late-night cafe mood lighting' : 'Flat fluorescent cafe lighting'}
          className="viz-img"
        />
        <p className="sub-text" style={{ margin: 0 }}>
          {showStrong
            ? (lang === 'en'
              ? 'Warm amber pendant practical (key) + cool rainy window (rim) + shallow focus + foreground frame edge.'
              : 'مصباح كهرماني عملي (إضاءة رئيسية) + نافذة مطر باردة (حافة خلفية) + عمق ميدان ضحل وعنصر أمامي.')
            : (lang === 'en'
              ? 'Even overhead fluorescent light kills shadows, depth, mood, and viewer focus.'
              : 'إضاءة السقف البيضاء المتساوية تقتل الظلال والعمق وتفقد المشهد إحساسه السينمائي.')}
        </p>
      </div>
    );
  }

  const meta = {
    'camera-arri': {
      src: './assets/camera-arri.webp',
      badge: { en: 'Filmic Skin & Highlight Roll-off', ar: 'بشرة طبيعية وتدرّج إضاءة ناعم' },
      note: {
        en: 'Visual physics inspired by ARRI REVEAL: gentle highlight roll-off on the cheek, realistic pores, rich muted shadows, fine 500T grain.',
        ar: 'فيزياء بصرية مستوحاة من ARRI REVEAL: تدرّج ناعم للضوء على الخد، ملمس بشرة واقعي، ظلال غنية وحبيبات فيلم خفيفة.',
      },
    },
    'camera-anamorphic': {
      src: './assets/camera-anamorphic.webp',
      badge: { en: 'Low-Light Full Frame + Anamorphic', ar: 'إضاءة منخفضة + أنامورفيك عريض' },
      note: {
        en: 'Clean blue-hour separation inspired by Sony VENICE 2 Dual Base ISO + horizontal amber headlight flare and oval background blur.',
        ar: 'فصل نظيف للألوان في الشفق مستوحى من Sony VENICE 2 مع توهج أفقي كهرماني من أضواء السيارة.',
      },
    },
    'acting-fear': {
      src: './assets/acting-fear-eyes.webp',
      badge: { en: 'FACS AU1 + AU4 · Sideways Eye-Dart', ar: 'FACS AU1+AU4 · نظرة جانبية حذرة' },
      note: {
        en: 'Inner brows lifted slightly inward, lower eyelids tense, eyes flicked sharply off-frame left, lips barely parted holding breath.',
        ar: 'رفع خفيف لداخل الحاجبين، شدّ الجفنين السفليين، انعطاف حاد للعينين خارج الإطار، وشفتان منفرجتان قليلاً.',
      },
    },
    'character-sheet': {
      src: './assets/character-sheet.webp',
      badge: { en: '4-View Character Turnaround', ar: 'ورقة الشخصية من 4 زوايا' },
      note: {
        en: 'Front, 3/4, side profile, and back on even neutral grey so wardrobe, hair, and face stay locked across shots.',
        ar: 'أمام وثلاث أرباع وجانب وخلف على خلفية رمادية محايدة لتثبيت الملابس والملامح عبر جميع اللقطات.',
      },
    },
  }[mode];

  return (
    <div className="viz-box">
      <div className="flex-between">
        <span className="badge teal">{meta.badge[lang]}</span>
      </div>
      <img src={meta.src} alt={meta.badge.en} className="viz-img" />
      <p className="sub-text" style={{ margin: 0 }}>{meta.note[lang]}</p>
    </div>
  );
};

export const CameraMoveSim: React.FC<{ lang: Lang }> = ({ lang }) => {
  const moves = [
    { id: 'dolly', label: { en: 'Dolly In', ar: 'تقريب بالكاميرا (Dolly)' }, desc: { en: 'Camera physically moves forward — background shifts naturally and tension rises.', ar: 'تتحرك الكاميرا فعلياً للأمام فتتغير الخلفية طبيعياً ويزداد التوتر.' } },
    { id: 'pan', label: { en: 'Pan', ar: 'التفاف أفقي (Pan)' }, desc: { en: 'Tripod stays planted while the camera turns left or right to reveal space.', ar: 'تثبت الكاميرا بمكانها وتدور يميناً أو يساراً لكشف المكان.' } },
    { id: 'track', label: { en: 'Truck / Track', ar: 'تتبّع جانبي (Track)' }, desc: { en: 'Camera slides sideways parallel to the actor, creating strong foreground parallax.', ar: 'تنزلق الكاميرا جانبياً بالتوازي مع الممثل لخلق عمق بصري واضح.' } },
    { id: 'vertigo', label: { en: 'Dolly Zoom', ar: 'زوم الدوار (Vertigo)' }, desc: { en: 'Pull back while zooming in (24mm→72mm): subject stays same size, background stretches.', ar: 'تبتعد الكاميرا مع تقريب العدسة (24 إلى 72mm) فيبقى الممثل ثابتاً وتتمدد الخلفية.' } },
  ] as const;

  const [active, setActive] = useState<'dolly' | 'pan' | 'track' | 'vertigo'>('dolly');
  const current = moves.find((m) => m.id === active)!;

  return (
    <div className="viz-box">
      <div className="viz-pills">
        {moves.map((m) => (
          <button key={m.id} type="button" className={`viz-pill ${active === m.id ? 'active' : ''}`} onClick={() => setActive(m.id)}>
            {m.label[lang]}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 360 150" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 10, background: '#0e151f' }} aria-label="Camera movement top-down diagram">
        {/* Background wall */}
        <line x1="30" y1="22" x2="330" y2="22" stroke="#314155" strokeWidth="4" strokeLinecap="round" />
        <text x="180" y="15" textAnchor="middle" fill="#738296" fontSize="9" fontFamily="Plus Jakarta Sans">BACKGROUND / WALL</text>
        {/* Actor */}
        <circle cx="180" cy="56" r="14" fill="#1e2d3f" stroke="#2dd4bf" strokeWidth="2.5" />
        <circle cx="180" cy="49" r="3" fill="#2dd4bf" />
        <text x="180" y="60" textAnchor="middle" fill="#e6f7f5" fontSize="8" fontWeight="700">ACTOR</text>

        {/* Track / Movement path */}
        {active === 'dolly' && (
          <g>
            <line x1="180" y1="126" x2="180" y2="86" stroke="#f5a623" strokeWidth="2.5" strokeDasharray="5 4" />
            <g>
              <animateTransform attributeName="transform" type="translate" values="0,12;0,-22;0,12" dur="2.8s" repeatCount="indefinite" />
              <polygon points="180,108 148,54 212,54" fill="rgba(245,166,35,0.14)" />
              <rect x="166" y="108" width="28" height="18" rx="4" fill="#f5a623" />
              <polygon points="175,108 185,108 189,102 171,102" fill="#f5a623" />
            </g>
          </g>
        )}
        {active === 'pan' && (
          <g>
            <g>
              <animateTransform attributeName="transform" type="rotate" values="-28 180 120;28 180 120;-28 180 120" dur="3.4s" repeatCount="indefinite" />
              <polygon points="180,114 134,26 226,26" fill="rgba(245,166,35,0.14)" />
              <rect x="166" y="112" width="28" height="18" rx="4" fill="#f5a623" />
            </g>
            <circle cx="180" cy="121" r="4" fill="#0c1117" />
          </g>
        )}
        {active === 'track' && (
          <g>
            <line x1="80" y1="122" x2="280" y2="122" stroke="#f5a623" strokeWidth="2.5" strokeDasharray="5 4" />
            <g>
              <animateTransform attributeName="transform" type="translate" values="-76,0;76,0;-76,0" dur="3.6s" repeatCount="indefinite" />
              <polygon points="180,112 152,32 208,32" fill="rgba(245,166,35,0.14)" />
              <rect x="166" y="112" width="28" height="18" rx="4" fill="#f5a623" />
            </g>
          </g>
        )}
        {active === 'vertigo' && (
          <g>
            <line x1="180" y1="88" x2="180" y2="136" stroke="#f5a623" strokeWidth="2.5" strokeDasharray="5 4" />
            <polygon points="180,96 120,26 240,26" fill="rgba(45,212,191,0.10)">
              <animate attributeName="points" values="180,92 108,26 252,26;180,126 156,26 204,26;180,92 108,26 252,26" dur="3.2s" repeatCount="indefinite" />
            </polygon>
            <rect x="166" y="92" width="28" height="18" rx="4" fill="#f5a623">
              <animate attributeName="y" values="92;120;92" dur="3.2s" repeatCount="indefinite" />
            </rect>
            <text x="64" y="98" fill="#2dd4bf" fontSize="9" fontWeight="700">24mm ↔ 72mm</text>
          </g>
        )}
      </svg>
      <p className="sub-text" style={{ margin: 0 }}>{current.desc[lang]}</p>
    </div>
  );
};

export const FocalLengthSim: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [mm, setMm] = useState(35);
  const presetList = [16, 24, 35, 50, 85, 135];
  const halfAngle = Math.max(10, Math.min(54, Math.round(620 / mm + 4)));
  const bgScale = Math.min(1.55, Math.max(0.62, mm / 55));

  const vibe =
    mm <= 24
      ? { en: 'Wide & immersive: shows whole location, exaggerates depth and closeness.', ar: 'عدسة واسعة وغامرة: تُظهر المكان كاملاً وتضخّم الإحساس بالعمق.' }
      : mm <= 50
      ? { en: 'Natural human view: balanced face proportions and classic cinema storytelling.', ar: 'منظور طبيعي قريب من عين الإنسان: مثالي للسرد السينمائي المتوازن.' }
      : { en: 'Telephoto compression: flatters portraits, blurs background, isolates emotion.', ar: 'عدسة تيليفوتو: تضغط الخلفية وتعزل الممثل وتبرز المشاعر بدقة.' };

  return (
    <div className="viz-box">
      <div className="flex-between">
        <span className="badge amber mono" dir="ltr">{mm}mm · {mm <= 24 ? 'Wide' : mm <= 50 ? 'Normal' : 'Tele'}</span>
        <span className="sub-text" style={{ margin: 0, fontSize: '0.72rem' }}>
          {lang === 'en' ? 'Full-Frame equiv.' : 'مكافئ الإطار الكامل'}
        </span>
      </div>
      <div className="viz-pills">
        {presetList.map((p) => (
          <button key={p} type="button" className={`viz-pill mono ${mm === p ? 'active' : ''}`} onClick={() => setMm(p)}>
            {p}mm
          </button>
        ))}
      </div>
      <svg viewBox="0 0 360 136" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 10, background: '#0e151f' }}>
        {/* Background city / columns scaling with compression */}
        <g transform={`translate(180 68) scale(${bgScale}) translate(-180 -68)`} opacity="0.55">
          <rect x="65" y="18" width="26" height="90" rx="3" fill="#233245" />
          <rect x="108" y="30" width="22" height="78" rx="3" fill="#293a50" />
          <rect x="230" y="24" width="24" height="84" rx="3" fill="#293a50" />
          <rect x="268" y="14" width="28" height="94" rx="3" fill="#233245" />
        </g>
        {/* Horizon */}
        <line x1="0" y1="108" x2="360" y2="108" stroke="#314155" strokeWidth="1.5" />
        {/* Subject silhouette constant */}
        <circle cx="180" cy="58" r="17" fill="#f5a623" />
        <path d="M150,108 C150,82 210,82 210,108 Z" fill="#c98617" />
        {/* FOV bracket */}
        <text x="18" y="22" fill="#2dd4bf" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">FOV ~{halfAngle * 2}°</text>
        <text x="342" y="22" textAnchor="end" fill="#9aa7b8" fontSize="9.5" fontFamily="JetBrains Mono">
          {mm >= 85 ? 'Shallow DoF' : mm <= 24 ? 'Deep DoF' : 'Balanced DoF'}
        </text>
      </svg>
      <p className="sub-text" style={{ margin: 0 }}>{vibe[lang]}</p>
    </div>
  );
};

export const LightingSim: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [keyOn, setKeyOn] = useState(true);
  const [fillOn, setFillOn] = useState(false);
  const [rimOn, setRimOn] = useState(true);
  const [practicalOn, setPracticalOn] = useState(true);

  const moodLabel =
    keyOn && !fillOn && rimOn
      ? { en: 'High-Contrast Moody Thriller', ar: 'إثارة درامية عالية التباين' }
      : keyOn && fillOn && rimOn
      ? { en: 'Clean Balanced Commercial / Dialogue', ar: 'إضاءة متوازنة نظيفة للحوارات' }
      : !keyOn && practicalOn
      ? { en: 'Silhouette / Mystery Night', ar: 'ظل غامض (سيلويت) ليلي' }
      : { en: 'Custom Lighting Ratio', ar: 'نسبة إضاءة مخصّصة' };

  return (
    <div className="viz-box">
      <div className="flex-between">
        <span className="badge amber">{moodLabel[lang]}</span>
      </div>
      <div className="viz-pills">
        <button type="button" className={`viz-pill ${keyOn ? 'active' : ''}`} onClick={() => setKeyOn((v) => !v)}>Key {keyOn ? 'ON' : 'OFF'}</button>
        <button type="button" className={`viz-pill ${fillOn ? 'active' : ''}`} onClick={() => setFillOn((v) => !v)}>Fill {fillOn ? 'ON' : 'OFF'}</button>
        <button type="button" className={`viz-pill ${rimOn ? 'active' : ''}`} onClick={() => setRimOn((v) => !v)}>Rim {rimOn ? 'ON' : 'OFF'}</button>
        <button type="button" className={`viz-pill ${practicalOn ? 'active' : ''}`} onClick={() => setPracticalOn((v) => !v)}>Practical {practicalOn ? 'ON' : 'OFF'}</button>
      </div>
      <svg viewBox="0 0 360 155" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 10, background: '#090d12' }}>
        <defs>
          <radialGradient id="pracGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(245,166,35,0.55)" />
            <stop offset="100%" stopColor="rgba(245,166,35,0)" />
          </radialGradient>
        </defs>
        {/* Practical background lamp */}
        {practicalOn && <circle cx="290" cy="46" r="46" fill="url(#pracGlow)" />}
        {practicalOn && <circle cx="290" cy="46" r="7" fill="#ffd27d" />}

        {/* Key beam */}
        {keyOn && <polygon points="62,40 165,42 165,112 62,130" fill="rgba(245,166,35,0.16)" />}
        {/* Fill beam */}
        {fillOn && <polygon points="296,86 196,46 196,112 296,134" fill="rgba(160,196,255,0.12)" />}
        {/* Rim halo */}
        {rimOn && <path d="M153,48 A29,29 0 0,1 207,48" fill="none" stroke="#2dd4bf" strokeWidth="4" strokeLinecap="round" />}

        {/* Subject face circle showing light side vs shadow side */}
        <circle cx="180" cy="70" r="26" fill={fillOn ? '#5d6b7d' : '#1b222c'} />
        {keyOn && <path d="M180,44 A26,26 0 0,0 180,96 Z" fill="#e5a454" opacity="0.92" />}
        <path d="M138,140 C138,105 222,105 222,140 Z" fill={fillOn ? '#3b4a5d' : '#18202a'} />
        {keyOn && <path d="M180,106 C155,106 138,120 138,140 L180,140 Z" fill="#9c6c2d" opacity="0.7" />}

        {/* Labels */}
        <circle cx="54" cy="40" r="7" fill={keyOn ? '#f5a623' : '#2a3544'} />
        <text x="54" y="25" textAnchor="middle" fill="#9aa7b8" fontSize="9">KEY</text>
        <circle cx="304" cy="96" r="7" fill={fillOn ? '#93c5fd' : '#2a3544'} />
        <text x="304" y="116" textAnchor="middle" fill="#9aa7b8" fontSize="9">FILL</text>
        <text x="180" y="26" textAnchor="middle" fill={rimOn ? '#2dd4bf' : '#4b5563'} fontSize="9" fontWeight="700">RIM / BACK</text>
      </svg>
    </div>
  );
};

export const Continuity180Sim: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [crossed, setCrossed] = useState(false);

  return (
    <div className="viz-box">
      <div className="flex-between">
        <span className={`badge ${crossed ? 'coral' : 'emerald'}`}>
          {crossed
            ? (lang === 'en' ? 'Line Crossed — Eyelines Flip!' : 'تجاوزت الخط — اتجاه النظر ينقلب!')
            : (lang === 'en' ? 'Valid Side — Clean Continuity' : 'جانب صحيح — استمرارية سليمة')}
        </span>
        <div className="viz-pills">
          <button type="button" className={`viz-pill ${!crossed ? 'active' : ''}`} onClick={() => setCrossed(false)}>
            {lang === 'en' ? 'Valid' : 'صحيح'}
          </button>
          <button type="button" className={`viz-pill ${crossed ? 'active' : ''}`} onClick={() => setCrossed(true)}>
            {lang === 'en' ? 'Break 180°' : 'كسر 180°'}
          </button>
        </div>
      </div>
      <svg viewBox="0 0 360 156" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: 10, background: '#0e151f' }}>
        {/* 180 axis line */}
        <line x1="22" y1="78" x2="338" y2="78" stroke={crossed ? '#f25f5c' : '#34d399'} strokeWidth="2" strokeDasharray="6 4" />
        <text x="180" y="72" textAnchor="middle" fill={crossed ? '#f25f5c' : '#34d399'} fontSize="9" fontWeight="700">180° AXIS LINE</text>
        {/* Two characters facing each other */}
        <circle cx="98" cy="78" r="18" fill="#1b2a3b" stroke="#f5a623" strokeWidth="2.5" />
        <text x="98" y="82" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700">A</text>
        <circle cx="262" cy="78" r="18" fill="#1b2a3b" stroke="#2dd4bf" strokeWidth="2.5" />
        <text x="262" y="82" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700">B</text>

        {/* Camera 1 always on bottom */}
        <rect x="122" y="122" width="24" height="16" rx="4" fill="#f5a623" />
        <line x1="134" y1="122" x2="246" y2="88" stroke="rgba(245,166,35,0.45)" strokeWidth="1.5" />
        <text x="134" y="148" textAnchor="middle" fill="#f5a623" fontSize="8.5" fontWeight="700">CAM 1</text>

        {/* Camera 2 valid (bottom right) vs invalid (top right) */}
        {!crossed ? (
          <g>
            <rect x="214" y="122" width="24" height="16" rx="4" fill="#34d399" />
            <line x1="226" y1="122" x2="114" y2="88" stroke="rgba(52,211,153,0.45)" strokeWidth="1.5" />
            <text x="226" y="148" textAnchor="middle" fill="#34d399" fontSize="8.5" fontWeight="700">CAM 2 (OK)</text>
          </g>
        ) : (
          <g>
            <rect x="214" y="20" width="24" height="16" rx="4" fill="#f25f5c" />
            <line x1="226" y1="36" x2="114" y2="68" stroke="rgba(242,95,92,0.55)" strokeWidth="1.5" />
            <text x="226" y="14" textAnchor="middle" fill="#f25f5c" fontSize="8.5" fontWeight="700">CAM 2 (FLIPPED!)</text>
          </g>
        )}
      </svg>
    </div>
  );
};
