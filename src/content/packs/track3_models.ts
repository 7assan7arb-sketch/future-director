import type { TrackPack } from '../../types/curriculum';

export const track3Models: TrackPack = {
  id: 'track-3',
  order: 3,
  accent: 'sky',
  iconName: 'Layers',
  version: '1.0.0',
  modelDate: '2026-12',
  status: 'active',
  title: { en: 'Video Model Field Guides & Licenses', ar: 'أدلة نماذج الفيديو والتراخيص' },
  shortTitle: { en: 'Models', ar: 'النماذج' },
  description: {
    en: 'MiniMax H3, LTX-2.5, Wan 2.2 (local) vs HappyWan (cloud API), plus real-world territory licenses.',
    ar: 'MiniMax H3 و LTX-2.5 و Wan 2.2 محلياً مقابل HappyWan سحابياً، مع تفاصيل التراخيص.',
  },
  lessons: [
    {
      id: 't3-l1',
      trackId: 'track-3',
      tier: 'beginner',
      title: { en: 'Local Weights vs Cloud API (HappyWan Catch!)', ar: 'الأوزان المحلية مقابل السحابة (انتبه لـ HappyWan!)' },
      minutes: 5,
      sourceId: 'happywan_api',
      modelDate: '2026-12',
      explain: [
        {
          en: 'Before buying a 128GB laptop expecting every model to run offline, check whether **open weights exist**. In late 2026: **MiniMax H3**, **LTX-2.5**, and **Wan 2.2** have downloadable local weights for ComfyUI. **HappyWan** (and Wan 2.5–3.0) are **hosted cloud API models only** — no downloadable local weights yet!',
          ar: 'قبل شراء حاسوب `128GB` تحقّق مما إذا كانت **الأوزان مفتوحة للتحميل**. في أواخر 2026: `MiniMax H3` و `LTX-2.5` و `Wan 2.2` تعمل **محلياً**. أما `HappyWan` (و`Wan 2.5–3.0`) فهي **سحابية فقط عبر API** دون أوزان محلية!',
        },
        {
          en: 'ComfyUI lets you mix both in one canvas: local open nodes for 90% of shots (zero per-second fee) and optional API partner nodes when you specifically need a 45-second HappyWan or 2K H3 finish.',
          ar: 'يسمح ComfyUI بالجمع بينهما: نماذج محلية مجانية لـ 90% من اللقطات، وعقد سحابية اختيارية فقط عند الحاجة للقطة 45 ثانية أو ترقية 2K.',
        },
      ],
      keyTerms: [
        { term: 'Open Weights', meaning: { en: 'Model files you download and run privately offline.', ar: 'ملفات نموذج تحمّلها وتشغلها محلياً بدون إنترنت.' } },
        { term: 'Partner API Node', meaning: { en: 'A ComfyUI node that sends your request to paid cloud servers.', ar: 'عقدة داخل ComfyUI ترسل الطلب لخادم سحابي مدفوع.' } },
      ],
      visualizer: 'model-matrix',
      example: {
        weakNote: { en: 'Buying hardware solely to run HappyWan offline leads to disappointment.', ar: 'شراء جهاز قوي بهدف تشغيل HappyWan دون إنترنت سيخيّب ظنك.' },
        strongNote: { en: 'Build your offline studio around MiniMax H3, LTX-2.5 & Wan 2.2 (Apache 2.0).', ar: 'ابنِ استوديو العمل المحلي على MiniMax H3 و LTX-2.5 و Wan 2.2.' },
      },
      whyItMatters: {
        en: 'Knowing what runs locally vs cloud stops you from overspending on hardware or getting surprised by API bills.',
        ar: 'معرفة المحلي مقابل السحابي تحميك من الشراء غير المدروس ومن فواتير API المفاجئة.',
      },
      shotbookTip: {
        en: 'Tag every shot row with its target model (`MiniMax H3`, `LTX-2.5`, or `Wan 2.2`).',
        ar: 'حدد النموذج المستهدف لكل لقطة داخل دفتر اللقطات.',
      },
      drills: [
        {
          type: 'quiz',
          id: 't3-l1-q1',
          conceptId: 'local_vs_cloud',
          prompt: {
            en: 'Which Wan video model can you download and run 100% offline locally with Apache 2.0 commercial rights?',
            ar: 'أي إصدار من عائلة Wan يمكنك تحميله وتشغيله محلياً 100% برخصة Apache 2.0؟',
          },
          options: [
            { id: 'a', text: { en: 'HappyWan', ar: 'HappyWan' } },
            { id: 'b', text: { en: 'Wan 2.2 (5B / 14B)', ar: 'Wan 2.2 (5B / 14B)' } },
            { id: 'c', text: { en: 'Wan 3.0', ar: 'Wan 3.0' } },
          ],
          correctId: 'b',
          explanation: {
            en: 'Wan 2.1 and 2.2 have Apache 2.0 open weights. HappyWan and Wan 2.5–3.0 are hosted API-only.',
            ar: 'إصدارا Wan 2.1 و2.2 مفتوحا الأوزان، بينما HappyWan و2.5–3.0 سحابية فقط.',
          },
        },
        {
          type: 'quiz',
          id: 't3-l1-q2',
          conceptId: 'local_vs_cloud',
          prompt: {
            en: 'Why does HappyWan appear inside ComfyUI Templates if it has no local weights?',
            ar: 'لماذا يظهر HappyWan داخل قوالب ComfyUI رغم عدم وجود أوزان محلية له؟',
          },
          options: [
            { id: 'a', text: { en: 'It runs through a Comfy Partner API node on cloud servers', ar: 'لأنه يعمل عبر عقدة شريك سحابية (Partner API) على خوادم خارجية' } },
            { id: 'b', text: { en: 'It secretly runs inside your web browser RAM', ar: 'لأنه يعمل سراً داخل ذاكرة المتصفح' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Always check whether a template says “Local” or “Partner / API Node” before hitting Run.',
            ar: 'تحقّق دائماً إن كان القالب محلياً أم عقدة سحابية مدفوعة قبل التشغيل.',
          },
        },
      ],
    },
    {
      id: 't3-l2',
      trackId: 'track-3',
      tier: 'intermediate',
      title: { en: 'MiniMax H3 & LTX-2.5 Strengths', ar: 'نقاط قوة MiniMax H3 و LTX-2.5' },
      minutes: 6,
      sourceId: 'minimax_h3',
      modelDate: '2026-12',
      explain: [
        {
          en: '**MiniMax H3** natively runs in ComfyUI (`INT8` ~21GB video + ~15.7GB encoder) producing `768p` clips (`4–15s`) with **synchronized stereo audio** (dialogue, SFX, music). Keep in mind: 2K regeneration and prompt-rewriting remain API-only unless you use community upscalers.',
          ar: 'يعمل `MiniMax H3` محلياً في ComfyUI لإنتاج مقاطع `768p` (`4–15` ثانية) مع **صوت ستيريو متزامن**. لكن ترقية `2K` وإعادة كتابة الأمر تبقى عبر API ما لم تستخدم مُكبّراً محلياً.',
        },
        {
          en: '**LTX-2.5** (Lightricks) is an open-weights video/audio/world model built for fast **multishot workflows**, Text-to-Video, Image-to-Video, and **First-Last Frame (`FLF2V`)** transitions.',
          ar: 'نموذج `LTX-2.5` مفتوح الأوزان للفيديو والصوت ويمتاز بالسرعة و**اللقطات المتعددة** وانتقالات أول وآخر إطار (`FLF2V`).',
        },
      ],
      keyTerms: [
        { term: 'FLF2V', meaning: { en: 'First-Last Frame to Video: lock start AND end compositions.', ar: 'تثبيت صورة البداية وصورة النهاية لتحكم كامل في الحركة.' } },
        { term: 'Stereo Audio AV', meaning: { en: 'Generates sound effects & dialogue alongside video pixels.', ar: 'يولّد الصوت والمؤثرات بالتزامن مع إطارات الفيديو.' } },
      ],
      visualizer: 'model-matrix',
      example: {
        weakNote: { en: 'Expecting raw local MiniMax H3 to output 2K directly.', ar: 'توقّع خروج دقة 2K مباشرة من أوزان MiniMax H3 المحلية.' },
        strongNote: { en: 'Render native 768p locally → pick winning take → upscale or polish.', ar: 'ولّد بدقة 768p محلياً ← اعتمد الأفضل ← ارفع الدقة للقطة الفائزة فقط.' },
      },
      whyItMatters: {
        en: 'Pairing models by shot strength saves hours: H3 for rich audio-video scenes, LTX-2.5 for fast multishot iteration & FLF2V, Wan 2.2 for Apache 2.0 freedom.',
        ar: 'اختيار النموذج حسب قوة كل لقطة يضاعف جودة فيلمك ويختصر ساعات من التجارب.',
      },
      shotbookTip: {
        en: 'Use `FLF2V` whenever a character must land in an exact closing pose.',
        ar: 'استخدم `FLF2V` عندما تحتاج وقوف الممثل بوضعية نهائية دقيقة.',
      },
      drills: [
        {
          type: 'quiz',
          id: 't3-l2-q1',
          conceptId: 'model_choice',
          prompt: {
            en: 'You already designed Frame A (door closed) and Frame B (door half-open with Nadia peeking). Which workflow mode locks that transition?',
            ar: 'جهّزت صورة البداية (باب مغلق) وصورة النهاية (باب نصف مفتوح). أي وضع يضمن هذا الانتقال؟',
          },
          options: [
            { id: 'a', text: { en: 'Pure Text-to-Video (T2V)', ar: 'نص إلى فيديو فقط (T2V)' } },
            { id: 'b', text: { en: 'First-Last Frame to Video (FLF2V)', ar: 'أول وآخر إطار إلى فيديو (FLF2V)' } },
          ],
          correctId: 'b',
          explanation: {
            en: 'FLF2V anchors both start and end compositions so the motion bridges them reliably.',
            ar: 'يثبّت FLF2V البداية والنهاية فيبني النموذج الحركة بينهما بثبات.',
          },
        },
        {
          type: 'quiz',
          id: 't3-l2-q2',
          conceptId: 'model_choice',
          prompt: {
            en: 'What native resolution does local open-weight MiniMax H3 render out of the box?',
            ar: 'ما الدقة الأصلية لأوزان `MiniMax H3` المحلية؟',
          },
          options: [
            { id: 'a', text: { en: '768p (4–15s clips with stereo audio)', ar: '768p (4–15 ثانية مع صوت ستيريو)' } },
            { id: 'b', text: { en: 'Native 4K 60fps', ar: '4K و60 إطاراً مباشرة' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Open weights make 768p clips; 2K regeneration stays on MiniMax’s API unless you upscale locally.',
            ar: 'الأوزان المفتوحة تنتج 768p بينما تبقى ترقية 2K على API أو عبر مُكبّر محلي.',
          },
        },
      ],
    },
    {
      id: 't3-l3',
      trackId: 'track-3',
      tier: 'advanced',
      title: { en: 'License & Territory Rules Before Publishing', ar: 'قواعد التراخيص والنطاق الجغرافي قبل النشر' },
      minutes: 5,
      sourceId: 'minimax_license',
      modelDate: '2026-12',
      explain: [
        {
          en: 'Before releasing any commercial short film or app, check the **model license**! **MiniMax H3’s Community License** is royalty-free under `US$20M` revenue — **EXCEPT** it excludes the **US, EU, UK, and South Korea** from its Applicable Territory (even for outputs displayed there!).',
          ar: 'قبل نشر أي فيلم تجاري أو تطبيق راجع **الترخيص**. رخصة `MiniMax H3` مجانية دون إيراد `US$20M` لكنها **تستثني أمريكا والاتحاد الأوروبي وبريطانيا وكوريا الجنوبية** من نطاقها المسموح (حتى لعرض المخرجات).',
        },
        {
          en: 'For maximum global publishing freedom with zero territory exclusions, **Wan 2.2 (`Apache 2.0`)** lets you distribute commercially worldwide (keeping notice/license). And for **Fish Audio Drama 3**, products under `US$500K` revenue are free with **`"Built with Fish Audio"`** attribution.',
          ar: 'لأقصى حرية نشر عالمية دون قيود جغرافية، يمنحك `Wan 2.2` برخصة `Apache 2.0` حرية تجارية كاملة. ومع `Fish Audio Drama 3` الاستخدام التجاري مجاني دون إيراد `US$500K` بشرط ذكر `"Built with Fish Audio"`.',
        },
      ],
      keyTerms: [
        { term: 'Applicable Territory', meaning: { en: 'Regions where a model license permits use/output.', ar: 'الدول والمناطق التي يسمح الترخيص بالاستخدام أو العرض فيها.' } },
        { term: 'Apache 2.0', meaning: { en: 'Broad open-source license allowing worldwide commercial use.', ar: 'رخصة مفتوحة المصدر واسعة تسمح بالاستخدام التجاري عالمياً.' } },
      ],
      visualizer: 'model-matrix',
      example: {
        weakNote: { en: 'Assuming “free download on Hugging Face” always means worldwide commercial rights.', ar: 'افتراض أن التحميل المجاني يعني دائماً حرية النشر التجاري في كل دولة.' },
        strongNote: { en: 'Log each asset’s model + license inside your Shotbook before publishing globally.', ar: 'سجّل اسم النموذج وترخيصه لكل لقطة قبل النشر العالمي.' },
      },
      whyItMatters: {
        en: 'Planning licenses early protects your future film festival entries, YouTube releases, or published app from legal headaches.',
        ar: 'مراجعة التراخيص مبكراً تحمي أفلامك ومشروعك التجاري مستقبلاً من أي عائق قانوني.',
      },
      shotbookTip: {
        en: 'Check Australia vs global distribution: if shipping to US/EU/UK/KR, favor Apache 2.0 or apply for proper license.',
        ar: 'للنشر العالمي (بما يشمل أمريكا وأوروبا) فضّل `Apache 2.0` أو راجع متطلبات الترخيص الخاص.',
      },
      drills: [
        {
          type: 'quiz',
          id: 't3-l3-q1',
          conceptId: 'license_safety',
          prompt: {
            en: 'You want to publish a global commercial short film freely in the US, EU, UK, Australia, and worldwide. Which video model carries the simplest open license?',
            ar: 'تريد نشر فيلم تجاري عالمي في أمريكا وأوروبا وأستراليا دون قيود جغرافية. أي نموذج يحمل أبسط رخصة؟',
          },
          options: [
            { id: 'a', text: { en: 'Wan 2.2 (Apache 2.0)', ar: 'Wan 2.2 (رخصة Apache 2.0)' } },
            { id: 'b', text: { en: 'MiniMax H3 open weights (territory exclusions)', ar: 'أوزان MiniMax H3 المفتوحة (قيود جغرافية)' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Apache 2.0 has no territory exclusions — unlike MiniMax H3’s Community License.',
            ar: 'رخصة Apache 2.0 بلا استثناءات جغرافية بعكس رخصة MiniMax H3 المجتمعية.',
          },
        },
        {
          type: 'quiz',
          id: 't3-l3-q2',
          conceptId: 'license_safety',
          prompt: {
            en: 'When shipping a commercial project using Fish Audio Drama 3 under US$500K annual revenue, what must you display?',
            ar: 'عند استخدام `Fish Audio Drama 3` تجارياً دون إيراد 500 ألف دولار سنوياً، ما المطلوب عرضه؟',
          },
          options: [
            { id: 'a', text: { en: 'Attribution: “Built with Fish Audio”', ar: 'ذكر المصدر: "Built with Fish Audio"' } },
            { id: 'b', text: { en: 'Nothing — keep it secret', ar: 'لا شيء — إخفاء الاستخدام' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Honest attribution complies cleanly with the Drama 3 Community License.',
            ar: 'الإسناد الواضح يضمن التزامك الكامل برخصة Drama 3 المجتمعية.',
          },
        },
      ],
    },
    {
      id: 't3-boss',
      trackId: 'track-3',
      tier: 'boss',
      title: { en: 'Boss: Pick the Right Model Stack', ar: 'تحدّي الإتقان: اختر تشكيلة النماذج المناسبة' },
      minutes: 4,
      sourceId: 'ltx_25',
      modelDate: '2026-12',
      explain: [{ en: 'Match 3 real studio tasks to the smartest local/cloud model and license choice.', ar: 'طابق 3 مهام حقيقية في الاستوديو مع أنسب نموذج وترخيص.' }],
      keyTerms: [{ term: 'Hybrid Stack', meaning: { en: 'Local open weights for bulk shots + optional API for rare hero finishes.', ar: 'محلي لمعظم اللقطات + سحابي اختياري عند الضرورة القصوى فقط.' } }],
      visualizer: 'model-matrix',
      example: {
        weakNote: { en: 'One model does not win every shot or license.', ar: 'لا يوجد نموذج واحد مثالي لكل لقطة ولكل ترخيص.' },
        strongNote: { en: 'Smart directors pair H3 / LTX-2.5 / Wan 2.2 deliberately.', ar: 'المخرج الذكي يمزج بين النماذج حسب الحاجة والترخيص.' },
      },
      whyItMatters: { en: 'Now you can design a budget-smart studio without falling for hype.', ar: 'الآن يمكنك تصميم استوديو اقتصادي بعيداً عن الضجيج الدعائي.' },
      shotbookTip: { en: 'Lock one primary model in your Shotbook Style Bible before generating.', ar: 'ثبّت نموذجك الأساسي في دفتر اللقطات قبل البدء.' },
      drills: [
        {
          type: 'quiz',
          id: 't3-b-q1',
          conceptId: 'local_vs_cloud',
          prompt: { en: 'A creator asks for a 45-second single-take clip using 40 reference images. Which model fits — and can it run offline?', ar: 'يطلب منك مشروعٌ لقطةً متصلة بطول 45 ثانية و40 صورة مرجعية. أي نموذج يدعمها وهل يعمل محلياً؟' },
          options: [
            { id: 'a', text: { en: 'HappyWan — Cloud API ONLY (no local weights)', ar: 'HappyWan — يعمل سحابياً فقط عبر API' } },
            { id: 'b', text: { en: 'Wan 2.2 5B offline', ar: 'Wan 2.2 5B محلياً' } },
          ],
          correctId: 'a',
          explanation: { en: 'HappyWan supports up to 45s and 70 refs via cloud API only.', ar: 'يدعم HappyWan حتى 45 ثانية و70 مرجعاً عبر السحابة فقط.' },
        },
        {
          type: 'quiz',
          id: 't3-b-q2',
          conceptId: 'license_safety',
          prompt: { en: 'Offline local run, Apache 2.0 global commercial safety, strong I2V/FLF2V. Which model?', ar: 'تشغيل محلي بدون إنترنت + رخصة Apache 2.0 عالمية + تحكم I2V/FLF2V. أي نموذج؟' },
          options: [
            { id: 'a', text: { en: 'Wan 2.2', ar: 'Wan 2.2' } },
            { id: 'b', text: { en: 'HappyWan', ar: 'HappyWan' } },
          ],
          correctId: 'a',
          explanation: { en: 'Wan 2.2 is the gold standard for offline Apache 2.0 flexibility.', ar: 'Wan 2.2 هو الخيار الأقوى للمرونة المحلية برخصة Apache 2.0.' },
        },
      ],
    },
  ],
};
