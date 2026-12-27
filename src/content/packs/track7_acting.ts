import type { TrackPack } from '../../types/curriculum';

export const track7Acting: TrackPack = {
  id: 'track-7',
  order: 7,
  accent: 'rose',
  iconName: 'Smile',
  version: '1.0.0',
  modelDate: '2026-12',
  status: 'active',
  title: { en: 'Acting, Reactions & Body Language', ar: 'التمثيل وردود الأفعال ولغة الجسد' },
  shortTitle: { en: 'Acting & Body', ar: 'التمثيل' },
  description: {
    en: 'Micro-expressions via Paul Ekman FACS (darting eyes, lids, jaw) + Laban Effort dials for hand energy & pacing.',
    ar: 'التعابير الدقيقة عبر نظام FACS (تلفّت العينين والجفون والفك) وأبعاد لابان لطاقة اليدين والجسد.',
  },
  lessons: [
    {
      id: 't7-l1',
      trackId: 'track-7',
      tier: 'beginner',
      title: { en: 'Fear & Suspicion: Eye-Darts & FACS Basics', ar: 'الخوف والشك: حركة العينين وأساسيات FACS' },
      minutes: 5,
      sourceId: 'ekman_facs',
      modelDate: '2026-12',
      explain: [
        {
          en: 'Words like *“scared”* or *“nervous”* produce fake cartoon faces. Instead, borrow **Paul Ekman’s FACS** (Facial Action Coding System): describe the **exact facial muscles** you can film — e.g. for fear/suspicion: **inner eyebrows lifted and knitted** (`AU1+AU4`), **lower eyelids tense** (`AU7`), **eyes darting quickly left then right**, and **lips barely parted holding a breath**.',
          ar: 'كلمات عامة مثل "خائف" أو "متوتر" تعطي وجوهاً مبالغاً فيها. بدلاً منها استخدم نظام `FACS` لبول إيكمان وصف **العضلات المرئية فعلاً**: رفع الحاجبين الداخليين وتقاربهما (`AU1+AU4`)، شدّ الجفن السفلي (`AU7`)، **التفات سريع للعينين يساراً ثم يميناً**، وشفتان منفرجتان قليلاً مع حبس نَفَس.',
        },
        {
          en: 'Important note: FACS and body language here are **visual storytelling tools actors use on camera** — never pseudoscientific “lie detectors.”',
          ar: 'ملاحظة مهمة: نستخدم `FACS` ولغة الجسد هنا كـ **أدوات تمثيل وسرد بصري أمام الكاميرا** لا لكشف الكذب.',
        },
      ],
      keyTerms: [
        { term: 'AU1 + AU4', meaning: { en: 'Inner brow raise + brow lowerer = worry, apprehension, subtle fear.', ar: 'رفع داخل الحاجب مع تقريبه = قلق وترقّب وخوف هادئ.' } },
        { term: 'Duchenne (AU6+AU12)', meaning: { en: 'Genuine smile crinkling eye corners, not just mouth lips.', ar: 'الابتسامة الصادقة التي تصل إلى تجاعيد حول العينين.' } },
      ],
      visualizer: 'acting-fear-image',
      example: {
        weakPrompt: 'A very scared man looking around nervously in a hallway',
        weakNote: { en: 'Often gives overly dramatic screaming eyes or blank stiff stare.', ar: 'ينتج غالباً وجهاً مبالغاً فيه أو نظرة جامدة فارغة.' },
        strongPrompt: 'Close-up in dim hallway, inner eyebrows slightly lifted and knitted, lower eyelids tense, eyes darting sharply left then right without turning his head, lips barely parted holding breath',
        strongNote: { en: 'Tiny authentic eye & lid physics deliver instant cinema thriller realism!', ar: 'تفاصيل العين والجفن الدقيقة تمنحك توتراً سينمائياً حقيقياً فوراً.' },
      },
      whyItMatters: {
        en: 'Close-ups carry the emotional heart of your film. Controlling gaze and brow muscles makes AI characters feel alive.',
        ar: 'اللقطات القريبة تحمل روح الفيلم؛ توجيه العينين والحاجبين يبث الحياة في شخصياتك.',
      },
      shotbookTip: {
        en: 'Always specify **gaze direction** (“off-frame left”, “down at envelope”) + **breath state** (“held breath”, “slow exhale”).',
        ar: 'حدّد دائماً **اتجاه النظر** وحالة **النَفَس** في كل لقطة رد فعل.',
      },
      drills: [
        {
          type: 'quiz',
          id: 't7-l1-q1',
          conceptId: 'acting_facs',
          prompt: {
            en: 'Which prompt creates a believable fearful reaction in a tight hallway close-up?',
            ar: 'أي أمر يصنع رد فعل خوف واقعياً في لقطة قريبة داخل ممر؟',
          },
          options: [
            { id: 'a', text: { en: 'Inner brows lifted inward, tightened lower lids, eyes darting left then right, held breath', ar: 'رفع داخل الحاجبين للداخل، شدّ الجفون السفلية، نظرات سريعة يساراً ثم يميناً، وحبس نَفَس' } },
            { id: 'b', text: { en: 'Extremely terrified ultra emotional face 8k', ar: 'وجه مرعوب جداً وعاطفي للغاية 8k' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Specific eye-darting, lid tension, and held breath produce subtle theatrical tension.',
            ar: 'حركة العينين وشد الجفون وحبس النَفَس تولّد توتراً سينمائياً مقنعاً.',
          },
        },
        {
          type: 'quiz',
          id: 't7-l1-q2',
          conceptId: 'acting_facs',
          prompt: {
            en: 'What makes a smile look genuinely warm (Duchenne `AU6+AU12`) instead of a fake polite pose?',
            ar: 'ما الذي يجعل الابتسامة تبدو صادقة ودافئة (`AU6+AU12`) بدل الابتسامة المصطنعة؟',
          },
          options: [
            { id: 'a', text: { en: 'Lifted cheeks and soft crinkling at the outer eye corners', ar: 'ارتفاع الوجنتين وتجاعيد ناعمة عند الزوايا الخارجية للعينين' } },
            { id: 'b', text: { en: 'Showing all teeth while eyes stay wide and frozen', ar: 'إظهار الأسنان مع بقاء العينين جامدتين' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Authentic joy recruits the eye-ring muscles (`AU6`), not just the mouth corners (`AU12`).',
            ar: 'الابتسامة الصادقة تشرك عضلات حول العينين لا الفم وحده.',
          },
        },
      ],
    },
    {
      id: 't7-l2',
      trackId: 'track-7',
      tier: 'intermediate',
      title: { en: 'Hand Energy & Pacing (Laban 4 Dials)', ar: 'طاقة اليدين وإيقاع الجسد (أبعاد لابان الأربعة)' },
      minutes: 6,
      sourceId: 'laban_lma',
      modelDate: '2026-12',
      explain: [
        {
          en: 'Stop writing vague notes like *“energetic hands!”* Use **Rudolf Laban’s 4 Effort Dials** — play with them live below! **Weight** (`Strong / Light`), **Time** (`Sudden / Sustained`), **Space** (`Direct / Indirect`), and **Flow** (`Bound / Free`, which governs whether motion stays held back or runs free).',
          ar: 'توقّف عن كتابة عبارات مبهمة مثل "يدان نشيطتان!". استخدم **أبعاد لابان الأربعة** وجرّبها أدناه: **الوزن** (`قوي/خفيف`)، **الزمن** (`مفاجئ/مستمر`)، **الفضاء** (`مباشر/مرن`)، و**التدفق** (`مقيّد/حر`).',
        },
        {
          en: 'Example: urgent argument → `Strong + Sudden + Direct` (**Punch** palm cut). Anxious hesitation → `Strong + Sustained + Indirect` (**Wringing** fingers gently). Warm calm comfort → `Light + Sustained + Direct` (**Glide**).',
          ar: 'مثال: نقاش عاجل ← حركة **Punch** (قوية ومفاجئة ومباشرة). تردد وقلق ← حركة **Wring** (قوية ومستمرة ومرنة). تهدئة دافئة ← **Glide** (خفيفة ومستمرة ومباشرة).',
        },
      ],
      keyTerms: [
        { term: 'Punch vs Flick', meaning: { en: 'Punch is heavy & direct (urgency/anger); Flick is light & indirect (dismissal/playfulness).', ar: 'Punch قوية ومباشرة (إلحاح/غضب)، وFlick خفيفة وعفوية.' } },
        { term: 'Flow (Bound / Free)', meaning: { en: 'Separate 4th dial: held-back tension vs open flowing energy.', ar: 'البعد الرابع المنفصل: حركة مشدودة مكبوتة أم طليقة.' } },
      ],
      visualizer: 'acting-lab',
      example: {
        weakPrompt: 'Man moving hands with lots of energy while talking',
        weakNote: { en: 'AI guesses wild blurry flailing fingers that melt into artifacts.', ar: 'يولّد النموذج تلويحاً عشوائياً يشوّه الأصابع.' },
        strongPrompt: 'Hands gesturing forward with sudden, direct, strong energy — sharp firm palm beat punctuating his sentence, bound tension in shoulders',
        strongNote: { en: 'Clear Laban physics yields confident readable silhouette motion!', ar: 'توصيف فيزياء الحركة يعطي إشارات واضحة وقوية ومقروءة.' },
      },
      whyItMatters: {
        en: 'Bonus secret: Laban Efforts work identically on **voice lines** inside Fish Audio Drama 3 — body and voice match naturally!',
        ar: 'سر إضافي: تعمل أبعاد لابان أيضاً على **الأداء الصوتي** في Drama 3 فيتطابق الجسد مع النبرة.',
      },
      shotbookTip: {
        en: 'Keep hands inside **medium close-up** framing and ask for **1 clear gesture per 5s clip**.',
        ar: 'احصر حركة اليد في **لقطة متوسطة قريبة** واكتفِ بحركة واضحة واحدة لكل مقطع 5 ثوانٍ.',
      },
      drills: [
        {
          type: 'quiz',
          id: 't7-l2-q1',
          conceptId: 'acting_laban',
          prompt: {
            en: 'Which Laban Effort combination describes an urgent, forceful hand beat slamming down on a café table?',
            ar: 'أي تركيبة من أبعاد لابان تصف ضربة يد حاسمة وعاجلة على طاولة المقهى؟',
          },
          options: [
            { id: 'a', text: { en: 'Strong + Sudden + Direct (Punch)', ar: 'قوي + مفاجئ + مباشر (Punch)' } },
            { id: 'b', text: { en: 'Light + Sustained + Indirect (Float)', ar: 'خفيف + مستمر + غير مباشر (Float)' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Punch captures high-urgency, focused physical impact.',
            ar: 'حركة Punch تجسّد القوة والتركيز والإلحاح العاجل.',
          },
        },
        {
          type: 'prompt_build',
          id: 't7-l2-q2',
          conceptId: 'acting_laban',
          instruction: {
            en: 'Build a clean high-energy directing prompt for urgent hands (skip the artifact-prone chip).',
            ar: 'ابنِ أمراً واضحاً لطاقة يدين عاجلة (تجاهل البطاقة المسببة للتشويه).',
          },
          chips: [
            { id: 'a1', token: 'medium close-up framing', label: { en: 'Safe readable framing', ar: 'تأطير واضح آمن' } },
            { id: 'a2', token: 'sudden, direct, strong palm gesture', label: { en: 'Laban Punch energy', ar: 'طاقة لابان Punch' } },
            { id: 'a3', token: 'ten fingers shaking wildly in fast blur', label: { en: 'Melts fingers', ar: 'يشوّه الأصابع' } },
            { id: 'a4', token: 'focused forward torso lean, sharp inhale', label: { en: 'Posture + breath', ar: 'وضعية ونَفَس' } },
          ],
          requiredIds: ['a1', 'a2', 'a4'],
          distractorIds: ['a3'],
          modelResultExample: 'Medium close-up framing, focused forward torso lean, sharp inhale, sudden, direct, strong palm gesture.',
          explanation: {
            en: 'Posture + breath + one clean Laban gesture turns raw emotion into crystal-clear cinema.',
            ar: 'وضعية الجسد مع النَفَس وحركة واضحة واحدة تحوّل الشعور إلى أداء سينمائي متقن.',
          },
        },
      ],
    },
    {
      id: 't7-l3',
      trackId: 'track-7',
      tier: 'advanced',
      title: { en: 'Stillness, Micro-Beats & Eyeline Timing', ar: 'السكون والتوقيت الدقيق للنظرة' },
      minutes: 5,
      sourceId: 'ekman_facs',
      modelDate: '2026-12',
      explain: [
        {
          en: 'Film acting lives in **the pause before the answer**. In a 5-second AI clip, give your character **3 simple beats**: `0–2s` **still listen** → `2–3s` **micro-shift** (blink slows or eyes drop to the envelope) → `3–5s` **decision cue** (subtle jaw clench or slow exhale).',
          ar: 'التمثيل السينمائي يسكن في **اللحظة التي تسبق الإجابة**. في مقطع مدته 5 ثوانٍ قسّم الأداء إلى **3 نبضات**: `0–2ث` **إصغاء ساكن** ← `2–3ث` **تحوّل دقيق** (انخفاض العينين للمظروف) ← `3–5ث` **إشارة قرار** (شد الفك أو زفير بطيء).',
        },
      ],
      keyTerms: [
        { term: '3-Beat Arc', meaning: { en: 'Listen → React → Decide inside one 5s clip.', ar: 'إصغاء ← رد فعل ← قرار داخل لقطة 5 ثوانٍ.' } },
      ],
      visualizer: 'acting-lab',
      example: {
        weakNote: { en: 'Asking for 5 emotions inside 4 seconds creates rubbery morphing.', ar: 'طلب 5 مشاعر متضاربة خلال 4 ثوانٍ يسبّب تشوهاً بالوجه.' },
        strongNote: { en: 'Stillness + one gaze shift + one exhale wins Oscars AND renders cleanly.', ar: 'السكون مع التفاتة عين واحدة وزفير واحد يبدو مذهلاً ويثبت بصرياً.' },
      },
      whyItMatters: {
        en: 'Timed beats also make AI video models WAY less likely to warp faces or drift mid-clip.',
        ar: 'تقسيم الأداء إلى نبضات بسيطة يقلّل جداً من تشوّه الوجه في الفيديو المولّد.',
      },
      shotbookTip: {
        en: 'Write your 1–2–3 beat micro-arc right in Shotbook’s `Acting Cue` field.',
        ar: 'سجّل قوس النبضات (1–2–3) داخل حقل `Acting Cue` في دفتر اللقطات.',
      },
      drills: [
        {
          type: 'quiz',
          id: 't7-l3-q1',
          conceptId: 'acting_facs',
          prompt: { en: 'Which sequence reads most cinematic inside a single 5-second close-up?', ar: 'أي تسلسل يبدو أكثر سينمائية داخل لقطة قريبة مدتها 5 ثوانٍ؟' },
          options: [
            { id: 'a', text: { en: 'Stillness → eyes flick down to envelope → subtle slow exhale', ar: 'سكون ← انتقال العينين نحو المظروف ← زفير بطيء هادئ' } },
            { id: 'b', text: { en: 'Cry, then laugh, then scream, then wink in 5 seconds', ar: 'بكاء ثم ضحك ثم صراخ ثم غمزة في 5 ثوانٍ' } },
          ],
          correctId: 'a',
          explanation: { en: 'Subtle sequenced beats sell real subtext and stay rock-solid across video frames.', ar: 'النبضات الهادئة المتتابعة تمنح عمقاً نفسياً وثباتاً بصرياً عالياً.' },
        },
        {
          type: 'quiz',
          id: 't7-l3-q2',
          conceptId: 'acting_laban',
          prompt: { en: 'Which Laban Flow setting expresses a character carefully carrying a secret — holding tension back?', ar: 'أي قيمة من التدفق (Flow) في لابان تعبّر عن شخصية تكبت توترها وتحفظ سراً؟' },
          options: [
            { id: 'a', text: { en: 'Bound Flow (controlled, contained)', ar: 'Bound Flow (مضبوط ومكبوت)' } },
            { id: 'b', text: { en: 'Free Flow (loose, unrestrained)', ar: 'Free Flow (منطلق وبلا قيود)' } },
          ],
          correctId: 'a',
          explanation: { en: 'Bound Flow keeps shoulders slightly guarded and gestures restrained.', ar: 'التدفق المقيّد يبقي الكتفين متحفظتين والحركات محسوبة.' },
        },
      ],
    },
    {
      id: 't7-boss',
      trackId: 'track-7',
      tier: 'boss',
      title: { en: 'Boss: Direct a Silent Reaction Shot', ar: 'تحدّي الإتقان: أخرج لقطة رد فعل صامتة' },
      minutes: 4,
      sourceId: 'ekman_facs',
      modelDate: '2026-12',
      explain: [{ en: 'Use the Acting Lab to combine eye-darting FACS muscles + Laban effort without a single word of dialogue!', ar: 'استخدم مختبر التمثيل لدمج عضلات الوجه وحركة العينين مع أبعاد لابان في لقطة صامتة مؤثرة!' }],
      keyTerms: [{ term: 'Subtext', meaning: { en: 'What the eyes and hands reveal when the mouth stays silent.', ar: 'ما تكشفه العينان واليدان حين يصمت الفم.' } }],
      visualizer: 'acting-lab',
      example: {
        weakNote: { en: 'Writing “he looks suspicious”.', ar: 'الاكتفاء بعبارة "يبدو مرتاباً".' },
        strongNote: { en: 'Brows low, narrowed watchful eyes glancing sideways, bound jaw, slight hand freeze.', ar: 'انخفاض الحاجبين، تضييق العينين بنظرة جانبية، شدّ الفك وتوقّف اليد.' },
      },
      whyItMatters: { en: 'Silent reaction cuts are the heart of cinema suspense.', ar: 'لقطات رد الفعل الصامتة هي قلب التشويق السينمائي.' },
      shotbookTip: { en: 'Use the Sandbox "Actor Reaction" builder to copy ready cues for your film!', ar: 'استخدم تبويب "تفاعل الممثل" في المختبر لتوليد أوصاف جاهزة.' },
      drills: [
        {
          type: 'fix_prompt',
          id: 't7-b-q1',
          conceptId: 'acting_facs',
          instruction: { en: 'Upgrade this vague reaction into concrete FACS + gaze acting.', ar: 'طوّر رد الفعل الغامض إلى وصف عضلي وحركي دقيق.' },
          brokenPrompt: 'Close-up of Tariq, [looking suspicious at the doorway]',
          weakChipLabel: '[looking suspicious at the doorway]',
          options: [
            { id: 'a', text: { en: 'brows drawn low, narrowed eyes glancing sideways toward doorway without turning head, lips pressed thin, still breath', ar: 'حاجبان منخفضان متقاربان، عينان ضيقتان تنظران جانباً نحو الباب دون دوران الرأس، شفتان مطبقتان، وسكون في النَفَس' } },
            { id: 'b', text: { en: 'feeling super weird and suspicious dramatic movie face', ar: 'وجه غريب جداً ومرتاب بدراما مبالغ فيها' } },
          ],
          correctId: 'a',
          fixedPromptPreview: 'Close-up of Tariq, brows drawn low, narrowed eyes glancing sideways toward doorway without turning head, lips pressed thin, still breath',
          explanation: { en: 'Every muscle tells the camera exactly what suspicion looks like.', ar: 'كل عضلة تخبر الكاميرا كيف يبدو الشك بدقة واقعية.' },
        },
        {
          type: 'quiz',
          id: 't7-b-q2',
          conceptId: 'acting_laban',
          prompt: { en: 'Which effort best matches a nervous character gently twisting a napkin while lying?', ar: 'أي جهد حركي عند لابان يناسب شخصية متوترة تلوي المنديل ببطء؟' },
          options: [
            { id: 'a', text: { en: 'Wring (Strong + Sustained + Indirect)', ar: 'Wring (قوي + مستمر + غير مباشر)' } },
            { id: 'b', text: { en: 'Dab (Light + Sudden + Direct)', ar: 'Dab (خفيف + مفاجئ + مباشر)' } },
          ],
          correctId: 'a',
          explanation: { en: 'Wringing captures sustained coiled tension and inner conflict.', ar: 'حركة Wring تعبّر بدقة عن التوتر المتواصل والصراع الداخلي.' },
        },
      ],
    },
  ],
};
