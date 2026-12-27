import type { TrackPack } from '../../types/curriculum';

export const track8Preprod: TrackPack = {
  id: 'track-8',
  order: 8,
  accent: 'emerald',
  iconName: 'ClipboardCheck',
  version: '1.0.0',
  modelDate: '2026-12',
  status: 'active',
  title: { en: 'Pre-Production & Studio Readiness', ar: 'التحضير قبل التصوير وجاهزية المشروع' },
  shortTitle: { en: 'Prep Kit', ar: 'التحضير' },
  description: {
    en: 'Lock Character Sheets, Location Lighting Modes, Style Bible, Props, Shot Lists & publishing safety before Shot 1.',
    ar: 'ثبّت ورقة الشخصية وأوضاع إضاءة المكان ودليل الهوية وقائمة اللقطات قبل توليد أول لقطة.',
  },
  lessons: [
    {
      id: 't8-l1',
      trackId: 'track-8',
      tier: 'beginner',
      title: { en: 'Character Sheets That Stop Morphing', ar: 'أوراق الشخصية التي تمنع تغيّر الملامح' },
      minutes: 5,
      sourceId: 'minimax_h3',
      modelDate: '2026-12',
      explain: [
        {
          en: 'Before generating Shot 1 of any film, build **one clean Character Turnaround Sheet** on a **flat neutral mid-grey backdrop** with even lighting: **Front, 3/4, Side Profile, and Back**. Lock exact wardrobe (jacket color, collar, knit sweater, boots) and generate 3–4 facial expression references linked to Track 7 FACS.',
          ar: 'قبل توليد أول لقطة اصنع **ورقة مرجعية واحدة للشخصية** على **خلفية رمادية محايدة** بإضاءة متوازنة تضم: **الأمام، ثلاث أرباع، الجانب، والخلف**، مع تثبيت الملابس بدقة وإضافة 3–4 تعابير وجه مرتبطة بـ `FACS`.',
        },
        {
          en: 'Why flat grey instead of dramatic neon? Because if you bake red café lighting onto your Character Sheet, your character stays tinted red even when walking outside into daylight!',
          ar: 'لماذا رمادي محايد لا نيون درامي؟ لأن حرق إضاءة حمراء في المرجع يجعل الشخصية ملوّنة بالأحمر حتى لو خرجت في ضوء النهار!',
        },
      ],
      keyTerms: [
        { term: 'Turnaround Sheet', meaning: { en: '4 clean angles of one actor locking face, hair, and clothes.', ar: '4 زوايا نظيفة للممثل تثبّت الوجه والشعر والملابس.' } },
        { term: 'Neutral Grey Key', meaning: { en: 'Even lighting so new scene colors apply cleanly.', ar: 'إضاءة متوازنة لتندمج الشخصية مع أي إضاءة جديدة.' } },
      ],
      visualizer: 'character-sheet-img',
      example: {
        weakNote: { en: 'Using a dark blue-lit action still as your only character reference.', ar: 'استخدام صورة مظلمة بإضاءة زرقاء قاسية كمرجع وحيد للشخصية.' },
        strongNote: { en: '4-angle neutral-grey turnaround keeps Nadia identical from café booth to bright daylight street!', ar: 'أربع زوايا بإضاءة محايدة تحافظ على ثبات نادية في كل المشاهد والإضاءات.' },
      },
      whyItMatters: {
        en: 'One 10-minute Character Sheet prevents 80% of continuity failures across your entire 60-second short film.',
        ar: 'ورقة شخصية مدتها 10 دقائق تمنع 80% من أخطاء تغيّر الملامح طوال فيلمك.',
      },
      shotbookTip: {
        en: 'Check off “Character Sheet Locked” inside your Shotbook tab right after this lesson!',
        ar: 'علّم خيار "تثبيت ورقة الشخصية" في تبويب دفتر اللقطات بعد هذا الدرس!',
      },
      drills: [
        {
          type: 'quiz',
          id: 't8-l1-q1',
          conceptId: 'preprod_sheet',
          prompt: {
            en: 'Why should a Character Turnaround Sheet use even, neutral grey studio lighting instead of moody red/blue neon?',
            ar: 'لماذا نستخدم إضاءة استوديو رمادية محايدة في ورقة الشخصية بدل النيون الأحمر أو الأزرق؟',
          },
          options: [
            { id: 'a', text: { en: 'So the model learns true skin/clothes color and adapts cleanly to any future scene lighting', ar: 'ليتعلّم النموذج اللون الحقيقي للبشرة والملابس ويتكيّف مع أي إضاءة قادمة' } },
            { id: 'b', text: { en: 'Because grey images cannot be saved as PNG', ar: 'لأن الصور الرمادية لا تُحفظ كـ PNG' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Neutral lighting separates actor identity from scene mood — essential for consistent cuts.',
            ar: 'الإضاءة المحايدة تفصل هوية الممثل عن إضاءة المشهد مما يضمن ثبات الشخصية.',
          },
        },
        {
          type: 'quiz',
          id: 't8-l1-q2',
          conceptId: 'preprod_sheet',
          prompt: {
            en: 'Which 4 views belong on a standard Character Turnaround Sheet?',
            ar: 'ما الزوايا الأربع الأساسية في ورقة الشخصية؟',
          },
          options: [
            { id: 'a', text: { en: 'Front, 3/4, Side Profile, Back', ar: 'الأمام، ثلاث أرباع، الجانب، الخلف' } },
            { id: 'b', text: { en: 'Four identical blurry zoomed-in selfies', ar: '4 صور سيلفي متشابهة ومشوّشة' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'All four angles protect continuity whenever your camera orbits or cuts to a reverse shot.',
            ar: 'الزوايا الأربع تحفظ الاستمرارية عند دوران الكاميرا أو اللقطات العكسية.',
          },
        },
      ],
    },
    {
      id: 't8-l2',
      trackId: 'track-8',
      tier: 'intermediate',
      title: { en: 'Location Sheets & Lighting Mode States', ar: 'أوراق المكان وأوضاع الإضاءة' },
      minutes: 5,
      sourceId: 'kodak_500t',
      modelDate: '2026-12',
      explain: [
        {
          en: 'Lock every location with **3 views** (**Master Establishing**, **Reverse Angle**, **Top-Down Blocking Map**) plus **Lighting Mode State Cards**: e.g. `Day Overcast`, `Golden Hour`, `Blue Hour Twilight`, `Night Practical (2800K + 6000K)`. When you cut back to the café ten shots later, its exact color key is locked!',
          ar: 'ثبّت كل مكان بـ **3 زوايا** (**رئيسية واسعة**، **عكسية**، **مخطط علوي**)، وأضف **بطاقات أوضاع الإضاءة**: مثل `Day Overcast` و `Golden Hour` و `Blue Hour` و `Night Practical`. هكذا لا يتغيّر لون المقهى عند العودة إليه بعد عشر لقطات.',
        },
      ],
      keyTerms: [
        { term: 'Lighting Mode', meaning: { en: 'A locked time-of-day + color temperature + key/fill ratio.', ar: 'حالة ثابتة لوقت اليوم وحرارة اللون ونسبة الضوء للظل.' } },
        { term: 'Reverse Angle', meaning: { en: 'What the camera sees looking back opposite the master shot.', ar: 'ما تراه الكاميرا عند النظر بالاتجاه المعاكس للقطة الرئيسية.' } },
      ],
      visualizer: 'readiness-kit',
      example: {
        weakNote: { en: 'Shot 1 looks golden warm sunset; Shot 2 inside the same minute suddenly turns cold midnight blue.', ar: 'اللقطة 1 بغروب ذهبي، واللقطة 2 في نفس اللحظة بظلام أزرق مفاجئ!' },
        strongNote: { en: 'Tag every scene shot with one active Lighting Mode inside Shotbook.', ar: 'اربط كل لقطات المشهد بوضع إضاءة واحد نشط داخل دفتر اللقطات.' },
      },
      whyItMatters: {
        en: 'Even if actors look great, flipping walls or light color between cuts immediately breaks immersion.',
        ar: 'حتى مع ثبات الممثل، فإن تغيّر الجدران أو لون الإضاءة بين القطعات يكسر واقعية الفيلم فوراً.',
      },
      shotbookTip: {
        en: 'Set your active `Lighting Mode` dropdown right inside Shotbook!',
        ar: 'اختر وضع الإضاءة النشط من القائمة المخصصة داخل دفتر اللقطات.',
      },
      drills: [
        {
          type: 'quiz',
          id: 't8-l2-q1',
          conceptId: 'preprod_sheet',
          prompt: { en: 'Why generate a “Reverse Angle” of your main café or hallway BEFORE shooting dialogue?', ar: 'لماذا نجهّز اللقطة العكسية للمكان قبل تصوير مشاهد الحوار؟' },
          options: [
            { id: 'a', text: { en: 'So when you cut back to the second character, the background wall, doors, and lamps stay logically consistent', ar: 'كي يبقى الجدار والأبواب والمصابيح متسقة منطقياً عند القطع نحو الشخصية الثانية' } },
            { id: 'b', text: { en: 'Because cameras cannot record voices otherwise', ar: 'لأن الكاميرا لا تسجّل الصوت بدونها' } },
          ],
          correctId: 'a',
          explanation: { en: 'Shot-reverse-shot only feels real when both sides belong to the same room.', ar: 'الحوار العكسي لا يبدو حقيقياً إلا حين ينتمي الجانبان لنفس الغرفة.' },
        },
        {
          type: 'quiz',
          id: 't8-l2-q2',
          conceptId: 'mood_lighting',
          prompt: { en: 'Your desert gas station scene happens at dusk. Which Lighting Mode keeps all 6 shots locked?', ar: 'مشهد محطة الوقود يحدث عند الشفق. أي وضع إضاءة يحافظ على اتساق جميع اللقطات الست؟' },
          options: [
            { id: 'a', text: { en: 'Blue Hour Twilight (Sodium amber practical + Cool teal dusk)', ar: 'Blue Hour Twilight (صوديوم كهرماني + شفق أزرق مخضر)' } },
            { id: 'b', text: { en: 'Switch randomly between noon sun, snowstorm, and neon club', ar: 'التبديل العشوائي بين شمس الظهيرة وثلج ونيون' } },
          ],
          correctId: 'a',
          explanation: { en: 'One locked Lighting Mode anchors color grading effortlessly.', ar: 'وضع الإضاءة الموحد يجعل توحيد الألوان في المونتاج سهلاً للغاية.' },
        },
      ],
    },
    {
      id: 't8-l3',
      trackId: 'track-8',
      tier: 'advanced',
      title: { en: 'Style Bible, Shot List & Publishing Safety', ar: 'دليل الهوية البصرية وقائمة اللقطات وسلامة النشر' },
      minutes: 5,
      sourceId: 'minimax_license',
      modelDate: '2026-12',
      explain: [
        {
          en: 'Your final **Go-For-Launch Checklist** combines: (1) **Style Bible** (locked camera physics, lens set, aspect ratio, color palette, and `"Avoid List"`), (2) **Props Continuity** (sealed envelope, brass mug, keys), (3) **Shot List + Audio/Acting Cue Sheet**, and (4) **Publishing Safety** (model licenses, voice consent, AI-generated disclosure, no living celebrity/trademark misuse).',
          ar: 'تجمع قائمة الانطلاق النهائية: (1) **دليل الهوية** (فيزياء الكاميرا والعدسات والألوان والممنوعات)، (2) **استمرارية الأكسسوارات**، (3) **قائمة اللقطات مع توجيهات الصوت والتمثيل**، (4) **سلامة النشر** (تراخيص النماذج وموافقة الأصوات وتصريح المحتوى المولّد).',
        },
      ],
      keyTerms: [
        { term: 'Avoid List', meaning: { en: 'Short negative constraints (plastic skin, extra fingers, harsh neon).', ar: 'قائمة مختصرة لما يجب منعه (بشرة بلاستيكية، أصابع زائدة).' } },
        { term: 'AI Disclosure', meaning: { en: 'Transparent labeling required by platforms & several model licenses.', ar: 'الإفصاح الشفاف عن استخدام الذكاء الاصطناعي وفق المنصات والتراخيص.' } },
      ],
      visualizer: 'readiness-kit',
      example: {
        weakNote: { en: 'Opening ComfyUI with zero plan and hoping for magic.', ar: 'فتح ComfyUI بلا خطة وتمني حدوث معجزة.' },
        strongNote: { en: 'Complete the 6-item Readiness Kit in Shotbook → render your short film calmly in a weekend!', ar: 'أكمل العناصر الستة في دفتر اللقطات لتنتج فيلمك بسلاسة في عطلة نهاية أسبوع!' },
      },
      whyItMatters: {
        en: 'Pre-production is how pros save 10× their budget — both on cloud GPUs today and when evaluating hardware like the ProArt P16 128GB later.',
        ar: 'التحضير الجيد هو سر توفير 10 أضعاف الميزانية سواء على السحابة اليوم أو لاحقاً عند تقييم شراء جهاز محلي.',
      },
      shotbookTip: {
        en: 'Check your Hardware Readiness Tracker in Shotbook before making any big purchase!',
        ar: 'راجع مؤشر جاهزية الجهاز في دفتر اللقطات قبل اتخاذ أي قرار شراء كبير!',
      },
      drills: [
        {
          type: 'quiz',
          id: 't8-l3-q1',
          conceptId: 'license_safety',
          prompt: { en: 'Which publishing check protects both your film’s legality and platform standing?', ar: 'أي خطوة تحمي قانونية فيلمك وموقعه على منصات النشر؟' },
          options: [
            { id: 'a', text: { en: 'Verify model territory/attribution licenses, get voice consent, and disclose AI generation transparently', ar: 'مراجعة تراخيص النماذج وموافقة الأصوات والإفصاح الشفاف عن الذكاء الاصطناعي' } },
            { id: 'b', text: { en: 'Clone celebrity voices and hide which models were used', ar: 'استنساخ أصوات المشاهير وإخفاء النماذج المستخدمة' } },
          ],
          correctId: 'a',
          explanation: { en: 'Clean rights hygiene makes your work festival-ready and app-store safe.', ar: 'النظافة القانونية تجعل عملك جاهزاً للمهرجانات والنشر التجاري الآمن.' },
        },
        {
          type: 'quiz',
          id: 't8-l3-q2',
          conceptId: 'preprod_sheet',
          prompt: { en: 'Why is it smart to train + run ~$20 in cloud tests BEFORE buying a ~US$7,000 local laptop?', ar: 'لماذا من الذكاء التدرب واختبار السحابة بنحو 20 دولاراً قبل شراء حاسوب يقارب 7000 دولار؟' },
          options: [
            { id: 'a', text: { en: 'You discover which models and workflows you actually love before committing major cash', ar: 'لتكتشف النماذج وخطوط العمل التي تحبها فعلاً قبل الالتزام بمبلغ كبير' } },
            { id: 'b', text: { en: 'Cloud GPUs cannot run ComfyUI', ar: 'لأن السحابة لا تشغّل ComfyUI' } },
          ],
          correctId: 'a',
          explanation: { en: 'Real hands-on experience beats spec-sheet guessing every single time!', ar: 'التجربة العملية تتفوق دائماً على التخمين من قراءة المواصفات.' },
        },
      ],
    },
    {
      id: 't8-boss',
      trackId: 'track-8',
      tier: 'boss',
      title: { en: 'Boss: Greenlight Your 60s Short Film!', ar: 'تحدّي الإتقان: أعطِ الضوء الأخضر لفيلمك!' },
      minutes: 4,
      sourceId: 'asus_spark',
      modelDate: '2026-12',
      explain: [{ en: 'Final producer sign-off across character, lighting, workflow, and license hygiene.', ar: 'المراجعة الإنتاجية النهائية للشخصية والإضاءة وسير العمل والتراخيص.' }],
      keyTerms: [{ term: 'Greenlight', meaning: { en: 'Official approval to move from Prep into Rendering.', ar: 'الموافقة الرسمية للانتقال من التحضير إلى التوليد.' } }],
      visualizer: 'readiness-kit',
      example: {
        weakNote: { en: 'Skipping prep costs 5× more retries and chaotic cuts.', ar: 'تجاوز التحضير يكلّفك 5 أضعاف المحاولات الفاشلة.' },
        strongNote: { en: 'Greenlit Shotbook = calm, repeatable, publishable AI filmmaking.', ar: 'دفتر لقطات معتمد = صناعة أفلام هادئة ومتكررة وقابلة للنشر.' },
      },
      whyItMatters: { en: 'Complete this Boss and your entire FutureDirector studio foundation is officially locked!', ar: 'بإنهاء هذا التحدي تكون قد أكملت أساسيات استوديو مخرج المستقبل بالكامل!' },
      shotbookTip: { en: 'Export a backup file of your completed Shotbook from Settings.', ar: 'صدّر نسخة احتياطية من دفتر اللقطات عبر الإعدادات.' },
      drills: [
        {
          type: 'pipeline_order',
          id: 't8-b-p1',
          conceptId: 'preprod_sheet',
          instruction: { en: 'Order the studio workflow from blank idea to final film.', ar: 'رتّب خط إنتاج الاستوديو من الفكرة حتى الفيلم النهائي.' },
          steps: [
            { id: 'render', code: '768p Drafts → Upscale', sub: { en: 'H3 / LTX-2.5 / Wan 2.2', ar: 'توليد المسودات ثم الترقية' } },
            { id: 'sheets', code: 'Character + Location Sheets', sub: { en: 'Neutral turnaround + modes', ar: 'أوراق الشخصية والمكان' } },
            { id: 'edit', code: 'Edit + 3-Layer Sound', sub: { en: 'DaVinci + Drama 3 + Foley', ar: 'مونتاج ومزج الصوت' } },
            { id: 'bible', code: 'Style Bible + Licenses', sub: { en: 'Camera physics & rights', ar: 'دليل الهوية والتراخيص' } },
          ],
          correctOrder: ['bible', 'sheets', 'render', 'edit'],
          explanation: { en: 'Style Bible & Rights → Character/Location Sheets → Draft/Render → Edit & Sound Mix!', ar: 'دليل الهوية ← أوراق الثبات ← التوليد ← المونتاج والصوت!' },
        },
        {
          type: 'quiz',
          id: 't8-b-q2',
          conceptId: 'preprod_sheet',
          prompt: { en: 'Ready for Production means having which single habit locked?', ar: 'الجاهزية الحقيقية للإنتاج تعني إتقان أي عادة أساسية؟' },
          options: [
            { id: 'a', text: { en: 'Plan sheets & settings first, approve cheap stills, draft 5s clips, mix 3 sound layers', ar: 'تحضير الأوراق والإعدادات أولاً، اعتماد الصور الرخيصة، مسودات 5 ثوانٍ، ومزج 3 طبقات صوت' } },
            { id: 'b', text: { en: 'Spam random 4K prompts until luck hits', ar: 'تكرار أوامر 4K عشوائياً انتظاراً للحظ' } },
          ],
          correctId: 'a',
          explanation: { en: 'That repeatable discipline makes you a real director — on cloud GPUs or your future laptop!', ar: 'هذا الانضباط المتكرر هو ما يصنع المخرج الحقيقي على أي جهاز!' },
        },
      ],
    },
  ],
};
