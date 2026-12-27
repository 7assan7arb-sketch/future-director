import type { TrackPack } from '../../types/curriculum';

export const track4Blender: TrackPack = {
  id: 'track-4',
  order: 4,
  accent: 'emerald',
  iconName: 'Box',
  version: '1.0.0',
  modelDate: '2026-12',
  status: 'active',
  title: { en: 'Blender 3D Blocking & Previz', ar: 'التخطيط ثلاثي الأبعاد في Blender' },
  shortTitle: { en: 'Blender 3D', ar: 'Blender 3D' },
  description: {
    en: 'Simple greybox sets, exact Blender camera & AgX settings, and Depth/Mist passes that lock AI video geometry.',
    ar: 'بناء مجسمات مبسطة وإعدادات الكاميرا وAgX الدقيقة وتمريرات العمق لتثبيت الفيديو بالذكاء الاصطناعي.',
  },
  lessons: [
    {
      id: 't4-l1',
      trackId: 'track-4',
      tier: 'beginner',
      title: { en: 'Greybox Sets — Zero Sculpting Required', ar: 'بناء المشهد بالصناديق الرمادية (بدون نحت معقّد)' },
      minutes: 5,
      sourceId: 'blender_color',
      modelDate: '2026-12',
      explain: [
        {
          en: 'You do **not** need Pixar modeling skills to use Blender as an AI director! Drop simple cubes for walls, a table, and a cylinder standing in for your actor (**1.75m tall**), then place a real camera to lock composition and lens before touching ComfyUI.',
          ar: 'لا تحتاج لإتقان النحت ثلاثي الأبعاد لاستخدام Blender كمخرج AI! ضع مكعبات بسيطة للجدران والطاولة وأسطوانة بطول `1.75m` مكان الممثل، ثم ضع الكاميرا لضبط الزاوية والعدسة قبل فتح ComfyUI.',
        },
      ],
      keyTerms: [
        { term: 'Greybox / Blocking', meaning: { en: 'Rough simple shapes representing room walls, props, and actors.', ar: 'أشكال أولية بسيطة تمثل الجدران والأثاث وموقع الممثل.' } },
        { term: '1.75m Scale Rule', meaning: { en: 'Keep real-world meters so lenses & DoF behave accurately.', ar: 'استخدام الأمتار الحقيقية لتعمل العدسات وعمق الميدان بدقة.' } },
      ],
      visualizer: 'blender-passes',
      example: {
        weakNote: { en: 'Trying to describe a tricky 3-door hallway layout purely in text.', ar: 'محاولة شرح تخطيط ممر معقد من 3 أبواب بالنص وحده.' },
        strongNote: { en: '5 minutes of cubes in Blender locks exact perspective, actor size, and camera path.', ar: '5 دقائق من المكعبات في Blender تثبّت المنظور وحجم الممثل ومسار الكاميرا.' },
      },
      whyItMatters: {
        en: 'Blender eliminates melting walls and random camera flips by giving your AI video model an honest 3D blueprint.',
        ar: 'يقضي Blender على ذوبان الجدران وانقلاب الزوايا عبر إعطاء النموذج خريطة هندسية صادقة.',
      },
      shotbookTip: {
        en: 'Block your hero café booth / hallway / fuel stop once — reuse the same camera angles all week.',
        ar: 'ابنِ تخطيط المكان الرئيسي مرة واحدة واستفد منه في جميع لقطاتك.',
      },
      drills: [
        {
          type: 'quiz',
          id: 't4-l1-q1',
          conceptId: 'blender_depth',
          prompt: {
            en: 'For AI filmmaking previz, what should your Blender scene look like before exporting guide frames?',
            ar: 'لتخطيط مشاهد الذكاء الاصطناعي في Blender، ما أفضل مستوى تفصيل؟',
          },
          options: [
            { id: 'a', text: { en: 'Clean real-scale greybox shapes (cubes, table, cylinder proxy) with accurate camera framing', ar: 'أشكال بسيطة بمقياس حقيقي (جدران وطاولة وممثل تقريبي) مع تأطير كاميرا دقيق' } },
            { id: 'b', text: { en: 'Millions of hand-sculpted pores and stitches', ar: 'ملايين التفاصيل المنحوتة يدوياً' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Let AI paint textures and skin; let Blender solve 3D space and lenses in minutes.',
            ar: 'اترك رسم الملمس للذكاء الاصطناعي، ودع Blender يحلّ الهندسة والعدسات في دقائق.',
          },
        },
        {
          type: 'quiz',
          id: 't4-l1-q2',
          conceptId: 'blender_depth',
          prompt: {
            en: 'Why should your proxy actor cylinder be roughly `1.75m` tall instead of `50m`?',
            ar: 'لماذا يجب أن يكون ارتفاع مجسّم الممثل قريباً من `1.75m` بدل `50m`؟',
          },
          options: [
            { id: 'a', text: { en: 'So camera Depth of Field (`f-stop`) and lighting falloff match real-world cinema optics', ar: 'كي يعمل عمق الميدان (`f-stop`) وتدرّج الإضاءة بفيزياء الكاميرا الحقيقية' } },
            { id: 'b', text: { en: 'Because Blender deletes objects taller than 5m', ar: 'لأن Blender يحذف الأجسام الأطول من 5 أمتار' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Real meters keep blur, perspective, and clip distances honest.',
            ar: 'الأبعاد الواقعية تضبط التمويه والمنظور وإعدادات القص البصري.',
          },
        },
      ],
    },
    {
      id: 't4-l2',
      trackId: 'track-4',
      tier: 'intermediate',
      title: { en: 'Exact Blender Camera, Output & AgX Settings', ar: 'إعدادات الكاميرا والمخرجات و AgX الدقيقة في Blender' },
      minutes: 6,
      sourceId: 'blender_color',
      modelDate: '2026-12',
      explain: [
        {
          en: 'Turn the dials below to see how Blender’s **Camera**, **Aperture**, and **AgX Color Management** shape your reference renders. Keep **Frame Rate at `24 fps`** and **Sensor Width at `36mm` (Full Frame)** or **`24.89mm` (Super 35 / ALEXA style)** so your focal length matches real movies.',
          ar: 'جرّب المؤشرات أدناه لترى أثر **الكاميرا** و**فتحة العدسة** ونظام ألوان **`AgX`**. ثبّت `24 fps` وحجم المستشعر على `36mm` (إطار كامل) أو `24.89mm` (Super 35) لتتطابق العدسات مع السينما الحقيقية.',
        },
      ],
      keyTerms: [
        { term: 'AgX View Transform', meaning: { en: 'Default modern Blender tone-mapper replacing legacy Filmic.', ar: 'معالج الألوان الحديث في Blender بديل Filmic القديم.' } },
        { term: 'Sensor Fit / Width', meaning: { en: '36mm Full Frame vs 24.89mm Super 35.', ar: 'عرض المستشعر: 36mm إطار كامل أو 24.89mm سينمائي.' } },
      ],
      visualizer: 'blender-dials',
      settingPresets: {
        title: { en: 'Blender Previz Starter Preset', ar: 'إعدادات Blender الجاهزة للتخطيط' },
        rows: [
          { setting: 'Output → Frame Rate', value: '24 fps', note: { en: 'Matches cinema AI video cadence.', ar: 'يطابق إيقاع الفيديو السينمائي.' } },
          { setting: 'Output → Resolution', value: '1344×768 (16:9)', note: { en: 'Fast match to native 768p models.', ar: 'يطابق دقة نماذج 768p بسرعة.' } },
          { setting: 'Camera → Lens / DoF', value: '35–85mm · f/2.8', note: { en: 'Track focus to an Empty object.', ar: 'اربط التركيز بجسم Empty على الممثل.' } },
          { setting: 'Color Mgmt → Transform', value: 'AgX · Medium High', note: { en: 'Natural bright highlight roll-off.', ar: 'معالجة ناعمة للّمعات القوية.' } },
        ],
      },
      example: {
        weakNote: { en: 'Leaving Color Management on `Standard` burns lamp cores harshly.', ar: 'ترك إدارة الألوان على `Standard` يحرق مراكز الإضاءة بقسوة.' },
        strongNote: { en: '`AgX` + `24 fps` + `35mm / f/2.8` exports cinema-ready reference stills and animation.', ar: 'استخدام `AgX` مع `24 fps` و`35mm / f/2.8` يصدر مراجع سينمائية متوازنة.' },
      },
      whyItMatters: {
        en: 'Matching your Blender aspect ratio and `24 fps` straight to MiniMax H3 / LTX-2.5 prevents cropping glitches.',
        ar: 'تطابق أبعاد Blender ومعدل `24 fps` مع `MiniMax H3` و`LTX-2.5` يمنع أخطاء القص والسرعة.',
      },
      shotbookTip: {
        en: 'Create a default `studio_previz.blend` template with `AgX`, `24fps`, and a `36mm` camera saved.',
        ar: 'احفظ ملف قالب جاهزاً باسم `studio_previz.blend` يضم هذه الإعدادات دائماً.',
      },
      drills: [
        {
          type: 'quiz',
          id: 't4-l2-q1',
          conceptId: 'blender_agx',
          prompt: {
            en: 'Which Blender Color Management View Transform prevents harsh clipped neon highlights?',
            ar: 'أي تحويل ألوان في Blender يمنع احتراق الأضواء الساطعة بقسوة؟',
          },
          options: [
            { id: 'a', text: { en: 'AgX', ar: 'AgX' } },
            { id: 'b', text: { en: 'Standard (unmapped sRGB)', ar: 'Standard' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'AgX smoothly rolls off intense highlights like real cinema negative film.',
            ar: 'يعالج AgX الإضاءات العالية بانسيابية تشبه الفيلم السينمائي.',
          },
        },
        {
          type: 'quiz',
          id: 't4-l2-q2',
          conceptId: 'blender_agx',
          prompt: {
            en: 'In Blender’s Camera Depth of Field, what happens when you lower Aperture from `f/8` to `f/2.0`?',
            ar: 'في عمق الميدان داخل Blender، ماذا يحدث عند خفض الفتحة من `f/8` إلى `f/2.0`؟',
          },
          options: [
            { id: 'a', text: { en: 'Background blurs much more smoothly around your focused actor', ar: 'يزداد تمويه الخلفية بنعومة حول الممثل المركّز عليه' } },
            { id: 'b', text: { en: 'Everything from 10cm to 10km becomes razor sharp', ar: 'يصبح المشهد كله حاداً بالكامل' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Smaller f-stop number = wider lens opening = shallower focus and creamier bokeh.',
            ar: 'الرقم الأصغر يعني فتحة أوسع وعمق ميدان أضحل وتمويهاً أكبر للخلفية.',
          },
        },
      ],
    },
    {
      id: 't4-l3',
      trackId: 'track-4',
      tier: 'advanced',
      title: { en: 'Exporting Mist/Depth & Normal Passes for AI', ar: 'تصدير تمريرات Depth/Mist و Normal للذكاء الاصطناعي' },
      minutes: 5,
      sourceId: 'blender_color',
      modelDate: '2026-12',
      explain: [
        {
          en: 'Enable **View Layer → Passes → Data → `Mist` + `Normal`**. Set `World → Mist Pass` Start (`0.5m`) and Depth (`15m–30m`) covering your room. Then connect Mist to `File Output` in Compositor as a clean grayscale video — AI Control/Reference models lock exact 3D depth with zero warping!',
          ar: 'فعّل `View Layer → Passes → Data → Mist + Normal`. اضبط `Start` على `0.5m` و`Depth` على `15m–30m` لتغطية الغرفة، وصدّر تمريرة `Mist` كفيديو رمادي ناعم لتثبيت العمق والمنظور في نماذج الذكاء الاصطناعي.',
        },
      ],
      keyTerms: [
        { term: 'Mist Pass', meaning: { en: 'Clean normalized grayscale depth map (anti-aliased, AI-friendly).', ar: 'خريطة عمق رمادية ناعمة ومثالية لتوجيه نماذج الذكاء الاصطناعي.' } },
        { term: 'Normal Pass', meaning: { en: 'RGB color encoding of surface orientation angles.', ar: 'تمثيل لوني يحدد زاوية اتجاه كل سطح.' } },
      ],
      visualizer: 'blender-passes',
      example: {
        weakNote: { en: 'Raw Z-Depth without normalization outputs pure white.', ar: 'تمريرة Z-Depth الخام بدون ضبط تظهر بيضاء بالكامل.' },
        strongNote: { en: 'Mist Pass mapped `0.5m → 20m` yields crisp smooth black-to-white depth.', ar: 'تمريرة Mist المضبوطة `0.5m → 20m` تعطي عمقاً متدرجاً مثالياً.' },
      },
      whyItMatters: {
        en: 'This single pass bridges Hollywood 3D layout precision with fast generative AI lighting and textures.',
        ar: 'هذه التمريرة الواحدة تربط دقة تخطيط هوليوود ثلاثي الأبعاد بسرعة توليد الإضاءة والملمس بالذكاء الاصطناعي.',
      },
      shotbookTip: {
        en: 'Export 3 files per blocked shot: `beauty.png` (keyframe guide), `mist.mp4` (depth), `camera_notes.txt`.',
        ar: 'صدّر 3 ملفات لكل لقطة مخطّطة: صورة `beauty`، فيديو `mist`، وملاحظات الكاميرا.',
      },
      drills: [
        {
          type: 'quiz',
          id: 't4-l3-q1',
          conceptId: 'blender_depth',
          prompt: {
            en: 'Which pass is smoother and easier to feed directly into AI video depth guidance?',
            ar: 'أي تمريرة أنعم وأسهل للاستخدام المباشر في توجيه عمق فيديو AI؟',
          },
          options: [
            { id: 'a', text: { en: 'Mist Pass (anti-aliased 0–1 range)', ar: 'Mist Pass (مدى ناعم 0–1)' } },
            { id: 'b', text: { en: 'Raw unnormalized Z-Depth', ar: 'Z-Depth الخام غير المعاير' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Mist Pass gives clean smooth gradients mapped precisely to your room depth.',
            ar: 'توفر Mist Pass تدرجاً نظيفاً وناعم الحواف مطابقاً لبُعد الغرفة.',
          },
        },
        {
          type: 'pipeline_order',
          id: 't4-l3-p2',
          conceptId: 'blender_depth',
          instruction: { en: 'Order the Blender-to-AI Previz workflow from idea to final video.', ar: 'رتّب خط العمل من Blender إلى فيديو الذكاء الاصطناعي.' },
          steps: [
            { id: 'ai', code: 'ComfyUI Depth/I2V', sub: { en: 'Generate cinematic look', ar: 'توليد الإضاءة والملمس' } },
            { id: 'box', code: 'Greybox + 1.75m Proxy', sub: { en: 'Simple room scale', ar: 'بناء الغرفة البسيط' } },
            { id: 'mist', code: 'Export Beauty + Mist Pass', sub: { en: '0.5m to 20m depth map', ar: 'تصدير العمق الرمادي' } },
            { id: 'cam', code: 'Set 24fps + Lens mm', sub: { en: 'Keyframe dolly path', ar: 'ضبط العدسة والحركة' } },
          ],
          correctOrder: ['box', 'cam', 'mist', 'ai'],
          explanation: { en: 'Scale → Camera → Passes → AI Render guarantees rock-solid perspective.', ar: 'المقياس ← الكاميرا ← التمريرات ← التوليد يضمن منظوراً ثابتاً.' },
        },
      ],
    },
    {
      id: 't4-boss',
      trackId: 'track-4',
      tier: 'boss',
      title: { en: 'Boss: Lock a Dolly-Zoom Corridor Shot', ar: 'تحدّي الإتقان: اضبط لقطة زوم الدوار في الممر' },
      minutes: 4,
      sourceId: 'blender_color',
      modelDate: '2026-12',
      explain: [{ en: 'Remember: 4m at `24mm` → move back to 12m at `72mm` (3× distance = 3× focal length) with linear keyframes!', ar: 'تذكّر: من مسافة 4 أمتار بعدسة `24mm` إلى مسافة 12 متراً بعدسة `72mm` (3× المسافة = 3× العدسة) بمفاتيح خطية!' }],
      keyTerms: [{ term: 'Linear Interpolation', meaning: { en: 'Constant rate so the subject size stays exact mid-move.', ar: 'سرعة ثابتة كي لا يتغير حجم الممثل في منتصف الحركة.' } }],
      visualizer: 'blender-dials',
      example: {
        weakNote: { en: 'Bezier easing bends distance vs lens out of sync.', ar: 'تسريع Bezier يفقد التزامن بين المسافة والعدسة.' },
        strongNote: { en: 'Set both keyframes to Linear (`T → Linear`) for a true cinema vertigo shot.', ar: 'اضبط كلا المفتاحين على خطي (`Linear`) لدوار سينمائي دقيق.' },
      },
      whyItMatters: { en: 'Knowing exact numbers lets you direct shots AI text prompts alone could never calculate.', ar: 'الأرقام الدقيقة تمنحك لقطات يعجز النص وحده عن حسابها.' },
      shotbookTip: { en: 'Try building one 3-second corridor dolly-zoom Mist Pass in Blender later!', ar: 'جرّب لاحقاً تصدير تمريرة Mist مدتها 3 ثوانٍ في ممر داخل Blender.' },
      drills: [
        {
          type: 'quiz',
          id: 't4-b-q1',
          conceptId: 'blender_agx',
          prompt: { en: 'Frame 1 is `4m` distance at `24mm`. At Frame 72 you pull back to `12m` (3× farther). What focal length keeps the actor the exact same size?', ar: 'في الإطار 1 المسافة `4m` والعدسة `24mm`. عند `12m` (3 أضعاف المسافة)، ما البعد البؤري المناسب لتثبيت حجم الممثل؟' },
          options: [
            { id: 'a', text: { en: '72mm (3× focal length)', ar: '72mm (3 أضعاف العدسة)' } },
            { id: 'b', text: { en: '12mm', ar: '12mm' } },
            { id: 'c', text: { en: '24mm', ar: '24mm' } },
          ],
          correctId: 'a',
          explanation: { en: 'Equal ratio (3× distance : 3× focal length) creates the classic Hitchcock dolly zoom!', ar: 'تساوي النسبة (3× المسافة و3× العدسة) يصنع تأثير الدوار الكلاسيكي.' },
        },
        {
          type: 'quiz',
          id: 't4-b-q2',
          conceptId: 'blender_depth',
          prompt: { en: 'Which keyframe interpolation keeps that dolly-zoom ratio locked cleanly?', ar: 'أي نوع انتقال بين المفاتيح يحافظ على ثبات النسبة؟' },
          options: [
            { id: 'a', text: { en: 'Linear', ar: 'Linear (خطي)' } },
            { id: 'b', text: { en: 'Random Bounce', ar: 'قفز عشوائي' } },
          ],
          correctId: 'a',
          explanation: { en: 'Linear keeps distance and focal length moving in exact lockstep.', ar: 'الانتقال الخطي يبقي المسافة والعدسة متزامنين بدقة.' },
        },
      ],
    },
  ],
};
