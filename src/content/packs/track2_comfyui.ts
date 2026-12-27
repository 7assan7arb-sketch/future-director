import type { TrackPack } from '../../types/curriculum';

export const track2ComfyUI: TrackPack = {
  id: 'track-2',
  order: 2,
  accent: 'teal',
  iconName: 'Workflow',
  version: '1.0.0',
  modelDate: '2026-12',
  status: 'active',
  title: { en: 'ComfyUI Core & Exact Settings', ar: 'أساسيات ComfyUI وإعداداته الدقيقة' },
  shortTitle: { en: 'ComfyUI', ar: 'ComfyUI' },
  description: {
    en: 'Node graph logic, latent space, exact KSampler dials (Steps, CFG, Denoise, Seed), and VRAM quantization.',
    ar: 'منطق العقد والفضاء الكامن وإعدادات KSampler الدقيقة وإدارة الذاكرة.',
  },
  lessons: [
    {
      id: 't2-l1',
      trackId: 'track-2',
      tier: 'beginner',
      title: { en: 'How ComfyUI Nodes Actually Think', ar: 'كيف تفكّر عقد ComfyUI ببساطة' },
      minutes: 5,
      sourceId: 'comfy_t2i',
      modelDate: '2026-12',
      explain: [
        {
          en: 'Think of ComfyUI like a **film assembly line**. Each box (node) does one tiny job, and colored wires pass work forward: **Load Checkpoint** gives you the brain (`MODEL`, `CLIP`, `VAE`) → **CLIP Text Encode** translates your prompt → **Empty Latent** makes a blank compressed canvas → **KSampler** sculpts noise into your shot → **VAE Decode** develops it into pixels → **Save** writes the file.',
          ar: 'تخيّل ComfyUI كـ **خط إنتاج سينمائي**. كل عقدة تنفّذ مهمة واحدة، والأسلاك تمرّر العمل للأمام: `Load Checkpoint` يحمّل النموذج ← `CLIP` يترجم النص ← `Empty Latent` يجهّز القماش المضغوط ← `KSampler` يحوّل الضجيج لصورة ← `VAE Decode` يظهر الألوان ← `Save` يحفظ الملف.',
        },
        {
          en: 'Always start from **Workflow → Browse Workflow Templates** inside ComfyUI instead of building wires from scratch.',
          ar: 'ابدأ دائماً من `Workflow → Browse Workflow Templates` داخل ComfyUI بدل توصيل العقد من الصفر.',
        },
      ],
      keyTerms: [
        { term: 'Latent Space', meaning: { en: 'Compressed math blueprint used before visible pixels.', ar: 'مخطط رياضي مضغوط يعمل عليه النموذج قبل تحويله لبكسلات.' } },
        { term: 'VAE Decode', meaning: { en: 'Develops latent blueprint into real RGB colors.', ar: 'يحوّل المخطط الكامن إلى صورة بألوانها الحقيقية.' } },
      ],
      visualizer: 'comfy-flow',
      example: {
        weakNote: { en: 'Wiring nodes without knowing what VAE does leads to pale grey outputs.', ar: 'توصيل العقد دون فهم دور VAE يسبب صوراً رمادية باهتة.' },
        strongNote: { en: 'Tap every node above — once you know those 6 jobs, 90% of ComfyUI workflows make sense!', ar: 'اضغط على كل عقدة أعلاه — بفهم هذه العقد الست ستفهم 90% من مخططات ComfyUI!' },
      },
      whyItMatters: {
        en: 'Video workflows (MiniMax H3, LTX-2.5, Wan 2.2) simply swap in bigger video nodes using this exact same pipeline.',
        ar: 'مخططات الفيديو (`MiniMax H3` و `LTX-2.5` و `Wan 2.2`) تستخدم نفس التسلسل مع استبدال عقدة الصورة بعقدة فيديو.',
      },
      shotbookTip: {
        en: 'Remember: saved ComfyUI PNG images contain the entire workflow graph inside them!',
        ar: 'تذكّر: الصور المحفوظة من ComfyUI تحمل كامل المخطط داخل بياناتها!',
      },
      drills: [
        {
          type: 'pipeline_order',
          id: 't2-l1-p1',
          conceptId: 'comfy_nodes',
          instruction: {
            en: 'Tap the 4 core ComfyUI stages in exact execution order from start to visible image.',
            ar: 'اضغط على المراحل الأربع الأساسية بالترتيب الصحيح من البداية حتى ظهور الصورة.',
          },
          steps: [
            { id: 'vae', code: 'VAE Decode', sub: { en: 'Turn latent into RGB pixels', ar: 'تحويل الكامن إلى بكسلات' } },
            { id: 'ckpt', code: 'Load Checkpoint', sub: { en: 'Load MODEL / CLIP / VAE', ar: 'تحميل أوزان النموذج' } },
            { id: 'clip', code: 'CLIP Text Encode', sub: { en: 'Translate prompt to math', ar: 'ترجمة النص لمتجهات' } },
            { id: 'ks', code: 'KSampler', sub: { en: 'Denoise noise into shot', ar: 'تنظيف الضجيج للقطة' } },
          ],
          correctOrder: ['ckpt', 'clip', 'ks', 'vae'],
          explanation: {
            en: 'Checkpoint feeds everything → CLIP encodes prompts → KSampler denoises latent → VAE decodes to visible pixels.',
            ar: 'النموذج يغذي الجميع ← CLIP يشفر النص ← KSampler ينظف الضجيج ← VAE يظهر الصورة.',
          },
        },
        {
          type: 'quiz',
          id: 't2-l1-q2',
          conceptId: 'comfy_nodes',
          prompt: {
            en: 'Your render finishes cleanly with no crash, but the whole frame looks pale, flat, and washed-out grey. Which node should you check first?',
            ar: 'انتهى التوليد بلا أخطاء لكن الصورة باهتة ورمادية. أي عقدة تفحص أولاً؟',
          },
          options: [
            { id: 'a', text: { en: 'Save Image filename prefix', ar: 'اسم ملف الحفظ' } },
            { id: 'b', text: { en: 'VAE / VAE Decode matching the model', ar: 'عقدة VAE ومدى مطابقتها للنموذج' } },
            { id: 'c', text: { en: 'Seed randomize toggle', ar: 'خيار تدوير Seed' } },
          ],
          correctId: 'b',
          explanation: {
            en: 'Missing or mismatched VAE fails to decode color contrast properly.',
            ar: 'VAE المفقود أو غير المطابق يمنع ظهور التباين والألوان الصحيحة.',
          },
        },
        {
          type: 'quiz',
          id: 't2-l1-q3',
          conceptId: 'comfy_nodes',
          prompt: {
            en: 'Why do AI models work in “Latent Space” instead of full pixels directly?',
            ar: 'لماذا تعمل النماذج داخل "الفضاء الكامن" (`Latent Space`) بدل البكسلات مباشرة؟',
          },
          options: [
            { id: 'a', text: { en: 'It compresses the blueprint so generation needs far less memory and runs much faster', ar: 'لأنه يضغط المخطط فيحتاج ذاكرة أقل ويكون أسرع بكثير' } },
            { id: 'b', text: { en: 'Because pixels cannot store color', ar: 'لأن البكسلات لا تحفظ الألوان' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Latent blueprints cut compute dramatically — crucial when rendering video clips locally.',
            ar: 'الفضاء الكامن يقلص الحسابات بشكل هائل وهو أساس إمكانية توليد الفيديو محلياً.',
          },
        },
      ],
    },
    {
      id: 't2-l2',
      trackId: 'track-2',
      tier: 'intermediate',
      title: { en: 'Exact KSampler Dials: Steps, CFG, Denoise, Seed', ar: 'إعدادات KSampler الدقيقة: Steps و CFG و Denoise و Seed' },
      minutes: 7,
      sourceId: 'comfy_docs',
      modelDate: '2026-12',
      explain: [
        {
          en: 'Stop guessing numbers! Slide the **Dial Explorer** below to feel how each setting behaves on real renders. Rule of thumb: **lock your `Seed`** whenever comparing one change, otherwise you change two variables at once.',
          ar: 'توقّف عن تخمين الأرقام! حرّك **مختبر الإعدادات** أدناه لترى أثر كل مؤشر. القاعدة الذهبية: **ثبّت رقم `Seed`** عند تجربة أي تعديل واحد كي تكون المقارنة عادلة.',
        },
      ],
      keyTerms: [
        { term: 'CFG', meaning: { en: 'How strictly the sampler obeys text vs creative freedom.', ar: 'شدة الالتزام بحرفية الأمر النصي.' } },
        { term: 'Sampler / Scheduler', meaning: { en: 'Euler + Normal/Simple is clean; follow each model template default.', ar: 'خوارزمية إزالة الضجيج؛ اتبع القالب الافتراضي لكل نموذج أولاً.' } },
      ],
      visualizer: 'comfy-dials',
      settingPresets: {
        title: { en: 'ComfyUI Starter Preset Matrix', ar: 'جدول الإعدادات الافتراضي للبداية' },
        rows: [
          { setting: 'Steps', value: '20–28 (4–8 turbo)', note: { en: 'Quality passes; turbo LoRAs need only 4–8.', ar: 'جولات التنظيف؛ نسخ Turbo تحتاج 4–8 فقط.' } },
          { setting: 'CFG Scale', value: '3.5–6.5 (1–2 distilled)', note: { en: 'Over 9 burns skin & highlights.', ar: 'أعلى من 9 يحرق البشرة والألوان.' } },
          { setting: 'Denoise', value: '1.0 T2I · 0.50 Edit', note: { en: '0.45–0.65 gently upgrades an existing shot.', ar: '0.45–0.65 يعدّل لقطة موجودة دون تغيير الهوية.' } },
          { setting: 'Sampler / Sched', value: 'euler / normal (template)', note: { en: 'Start with official template pair.', ar: 'ابدأ دائماً بزوج القالب الرسمي.' } },
        ],
      },
      example: {
        weakNote: { en: 'Cranking CFG to 12 and Steps to 60 ruins faces and triples wait time.', ar: 'رفع CFG إلى 12 وSteps إلى 60 يفسد الوجوه ويضاعف وقت الانتظار.' },
        strongNote: { en: 'Fixed Seed + moderate CFG (4.5) + 24 steps gives crisp natural skin and fast iteration.', ar: 'تثبيت Seed مع CFG معتدل (4.5) و24 خطوة يعطي نتيجة طبيعية وسريعة.' },
      },
      whyItMatters: {
        en: 'Mastering 4 dials saves hours of wasted GPU renders and cures 80% of “why does my AI image look weird?” problems.',
        ar: 'إتقان هذه المؤشرات الأربعة يوفر ساعات من الانتظار ويحل 80% من مشاكل الجودة الشائعة.',
      },
      shotbookTip: {
        en: 'Write your winning Seed + CFG + Steps next to every approved hero keyframe.',
        ar: 'دوّن قيمة Seed و CFG و Steps بجانب كل إطار مرجعي تعتمده.',
      },
      drills: [
        {
          type: 'quiz',
          id: 't2-l2-q1',
          conceptId: 'cfg_control',
          prompt: {
            en: 'You test `CFG 4.0` vs `CFG 6.0` on a café portrait, but leave `Seed` on Randomize. Why is that test unreliable?',
            ar: 'تقارن بين `CFG 4.0` و `CFG 6.0` مع ترك `Seed` عشوائياً. لماذا المقارنة غير دقيقة؟',
          },
          options: [
            { id: 'a', text: { en: 'Random seed changes the entire pose and framing, hiding what CFG actually did', ar: 'لأن تغيّر Seed يغيّر التكوين والوضعية كلها فيخفي أثر CFG الحقيقي' } },
            { id: 'b', text: { en: 'Random seed disables the VAE', ar: 'لأن Seed العشوائي يعطّل VAE' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Lock Seed (`fixed`) when A/B testing any setting dial.',
            ar: 'ثبّت Seed دائماً عند اختبار أثر أي إعداد بمفرده.',
          },
        },
        {
          type: 'quiz',
          id: 't2-l2-q2',
          conceptId: 'cfg_control',
          prompt: {
            en: 'You load an approved keyframe image and want to gently improve fabric texture without changing Nadia’s face. Best `Denoise` range?',
            ar: 'حمّلت صورة شخصية معتمدة وتريد تحسين ملمس الملابس دون تغيير وجه نادية. ما أفضل نطاق لـ `Denoise`؟',
          },
          options: [
            { id: 'a', text: { en: '0.95 – 1.0', ar: '0.95 إلى 1.0' } },
            { id: 'b', text: { en: '0.35 – 0.55', ar: '0.35 إلى 0.55' } },
            { id: 'c', text: { en: '0.0', ar: '0.0' } },
          ],
          correctId: 'b',
          explanation: {
            en: 'Mid-low Denoise keeps face and layout locked while enriching surface detail.',
            ar: 'القيمة المتوسطة المنخفضة تحفظ الملامح والتكوين وتحسّن التفاصيل فقط.',
          },
        },
        {
          type: 'quiz',
          id: 't2-l2-q3',
          conceptId: 'cfg_control',
          prompt: {
            en: 'A 4-step turbo LoRA workflow looks crunchy and fried. What is the usual cause?',
            ar: 'مخطط Turbo السريع (4 خطوات) أظهر ألواناً محترقة. ما السبب الغالب؟',
          },
          options: [
            { id: 'a', text: { en: 'CFG left way too high (e.g. 7.0) instead of distilled low CFG (1.0–2.0)', ar: 'بقاء CFG مرتفعاً (مثل 7.0) بدل القيمة المنخفضة للنسخ المسرّعة (1.0–2.0)' } },
            { id: 'b', text: { en: 'Resolution is 16:9 instead of square', ar: 'أن الأبعاد مستطيلة وليست مربعة' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Fast/distilled LoRAs expect low CFG (often `1.0` to `2.0`). Always inspect the template defaults.',
            ar: 'النماذج المسرّعة تحتاج غالباً CFG منخفضاً جداً (`1.0–2.0`). راجع دائماً افتراضات القالب.',
          },
        },
      ],
    },
    {
      id: 't2-l3',
      trackId: 'track-2',
      tier: 'advanced',
      title: { en: 'Video Memory, Quantization & Local Speed', ar: 'ذاكرة الفيديو والضغط الرقمي (VRAM) والسرعة المحلية' },
      minutes: 6,
      sourceId: 'asus_spark',
      modelDate: '2026-12',
      explain: [
        {
          en: 'On local hardware — including unified-memory laptops like the **ASUS ProArt P16 (128GB RTX Spark)** — **memory capacity** lets huge models load, while **memory bandwidth** sets how fast each frame finishes.',
          ar: 'على الأجهزة المحلية — مثل `ASUS ProArt P16` بذاكرة موحدة `128GB` — **السعة** تحدد حجم النموذج الذي يتسع، أما **عرض النطاق (`bandwidth`)** فيحدد سرعة توليد الإطار الواحد.',
        },
        {
          en: 'Use **`INT8` / `FP8` / `NVFP4`** quantized weights to cut VRAM nearly in half with minimal visual loss, draft at native **`768p` / `24fps` / `4–6s`**, and unload local LLMs (like Qwen4) before launching heavy video sampling if you hit memory limits.',
          ar: 'استخدم أوزان `INT8` أو `FP8` أو `NVFP4` لتقليل استهلاك الذاكرة للنصف تقريباً، وجرّب بدقة `768p` ومعدل `24fps` ولمدة `4–6` ثوانٍ قبل الترفيع.',
        },
      ],
      keyTerms: [
        { term: 'Quantization', meaning: { en: 'Smaller number precision (FP8/INT8) saving huge VRAM.', ar: 'تقليل دقة الأرقام داخل الوزن لتوفير نصف الذاكرة تقريباً.' } },
        { term: 'Offloading', meaning: { en: 'Moving idle model layers out of GPU RAM during render.', ar: 'نقل أجزاء النموذج غير المستخدمة مؤقتاً لمنع الانهيار.' } },
      ],
      visualizer: 'comfy-video-dials',
      settingPresets: {
        title: { en: 'Safe Video Drafting Settings', ar: 'إعدادات المسودة الآمنة للفيديو' },
        rows: [
          { setting: 'Weights', value: 'INT8 / FP8 / NVFP4', note: { en: 'Cuts RAM dramatically vs full BF16.', ar: 'تقلص الذاكرة كثيراً مقارنة بـ BF16.' } },
          { setting: 'Resolution', value: '768p draft -> upscale', note: { en: 'Don’t render 4K straight out of sampler.', ar: 'لا تولّد 4K مباشرة من النموذج.' } },
          { setting: 'Frame Rate', value: '24 fps', note: { en: 'Cinema motion weight + fewer frames.', ar: 'وزن سينمائي وعدد إطارات أقل وأسرع.' } },
          { setting: 'Clip Length', value: '4–6 seconds', note: { en: 'Keeps faces & hands consistent.', ar: 'يحافظ على ثبات الوجه واليدين.' } },
        ],
      },
      example: {
        weakNote: { en: 'Rendering a 15s 1080p clip in BF16 at 60fps wastes 10× the time and crashes smaller GPUs.', ar: 'توليد 15 ثانية بدقة 1080p و60 إطاراً بوزن BF16 يستهلك وقتاً هائلاً.' },
        strongNote: { en: 'Draft 5s at 768p / 24fps in INT8, pick the best take, then upscale only the winner!', ar: 'جرّب 5 ثوانٍ بدقة 768p و24 إطاراً بوزن INT8 ثم ارفع دقة اللقطة الفائزة فقط!' },
      },
      whyItMatters: {
        en: 'Drafting smartly saves money on cloud GPUs today AND makes any local laptop feel twice as fast tomorrow.',
        ar: 'المسودة الذكية توفّر عليك تكلفة السحابة اليوم وتجعل جهازك المحلي أسرع بمرتين غداً.',
      },
      shotbookTip: {
        en: 'Never upscale or generate 2K until the acting, framing, and audio timing are approved.',
        ar: 'لا ترفع الدقة إلى 2K قبل اعتماد التمثيل والتأطير وتوقيت الصوت.',
      },
      drills: [
        {
          type: 'quiz',
          id: 't2-l3-q1',
          conceptId: 'vram_quant',
          prompt: {
            en: 'On a 128GB unified-memory laptop, what is the main trade-off vs a bulky desktop RTX card?',
            ar: 'في حاسوب محمول بذاكرة موحدة 128GB، ما الفرق الأهم مقابل بطاقة سطح مكتب ضخمة؟',
          },
          options: [
            { id: 'a', text: { en: 'Huge capacity to hold large models together, but lower memory bandwidth means slower raw video render speed', ar: 'سعة ضخمة تستوعب نماذج كبيرة معاً، لكن عرض نطاق أقل يعني سرعة توليد أبطأ' } },
            { id: 'b', text: { en: 'It cannot run ComfyUI at all', ar: 'لا يستطيع تشغيل ComfyUI مطلقاً' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Capacity fits big LLMs + video models; desktop GDDR bandwidth wins pure render speed per clip.',
            ar: 'السعة تسمح بتحميل النماذج الكبيرة، بينما تتفوّق بطاقات سطح المكتب في سرعة التصيير الصافية.',
          },
        },
        {
          type: 'quiz',
          id: 't2-l3-q2',
          conceptId: 'vram_quant',
          prompt: {
            en: 'Which workflow order saves the most time and money?',
            ar: 'أي ترتيب عمل يوفر أكبر قدر من الوقت والمال؟',
          },
          options: [
            { id: 'a', text: { en: 'Draft 5s at 768p / 24fps (INT8) → Approve best take → Upscale winner', ar: 'مسودة 5 ثوانٍ 768p و24 إطاراً (INT8) ← اعتماد الأفضل ← رفع الدقة للفائز فقط' } },
            { id: 'b', text: { en: 'Render every idea at 4K 60fps in BF16', ar: 'توليد كل فكرة مباشرة بدقة 4K و60 إطاراً بوزن BF16' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Only spend heavy compute polishing shots that already work dramatically.',
            ar: 'وجّه طاقة الحوسبة العالية فقط لصقل اللقطات المعتمدة درامياً.',
          },
        },
      ],
    },
    {
      id: 't2-boss',
      trackId: 'track-2',
      tier: 'boss',
      title: { en: 'Boss: ComfyUI Pipeline Rescue', ar: 'تحدّي الإتقان: إنقاذ مخطط ComfyUI' },
      minutes: 5,
      sourceId: 'comfy_docs',
      modelDate: '2026-12',
      explain: [
        { en: 'Diagnose settings and assemble the complete workflow cleanly to earn your ComfyUI Core badge.', ar: 'شخّص الإعدادات ورتّب المخطط الكامل بدقة للحصول على شارة ComfyUI.' },
      ],
      keyTerms: [{ term: 'Workflow Template', meaning: { en: 'Official pre-wired ComfyUI graph.', ar: 'مخطط رسمي جاهز التوصيل داخل ComfyUI.' } }],
      visualizer: 'comfy-flow',
      example: {
        weakNote: { en: 'Random settings burn GPU time.', ar: 'الأرقام العشوائية تهدر وقت البطاقة.' },
        strongNote: { en: 'Lock seed, use template VAE, quantize wisely.', ar: 'ثبّت Seed واستخدم VAE القالب واضغط الأوزان بذكاء.' },
      },
      whyItMatters: { en: 'You can now inspect any ComfyUI workflow without feeling lost in spaghetti wires.', ar: 'الآن يمكنك قراءة أي مخطط ComfyUI دون الارتباك من كثرة الأسلاك.' },
      shotbookTip: { en: 'Record your target resolution (`768p`), `24fps`, and `INT8/FP8` in Shotbook.', ar: 'سجّل الدقة `768p` و`24fps` والضغط الرقمي في دفتر اللقطات.' },
      drills: [
        {
          type: 'pipeline_order',
          id: 't2-b-p1',
          conceptId: 'comfy_nodes',
          instruction: { en: 'Order the complete local video generation pipeline from start to save.', ar: 'رتّب خط توليد الفيديو المحلي من التحميل حتى الحفظ.' },
          steps: [
            { id: 'save', code: 'Save Video / Meta', sub: { en: 'Output + embedded JSON', ar: 'حفظ الفيديو مع المخطط' } },
            { id: 'ckpt', code: 'Load Quantized Model', sub: { en: 'INT8 / FP8 weights', ar: 'تحميل الأوزان المضغوطة' } },
            { id: 'sample', code: 'KSampler (24fps)', sub: { en: 'Fixed seed draft pass', ar: 'توليد بـ Seed ثابت' } },
            { id: 'vae', code: 'VAE Decode', sub: { en: 'Latent → RGB frames', ar: 'فك التشفير لإطارات' } },
          ],
          correctOrder: ['ckpt', 'sample', 'vae', 'save'],
          explanation: { en: 'Load → Sample → Decode → Save is the backbone of every ComfyUI graph.', ar: 'تحميل ← توليد ← فك تشفير ← حفظ هو عمود كل مخطط في ComfyUI.' },
        },
        {
          type: 'quiz',
          id: 't2-b-q2',
          conceptId: 'cfg_control',
          prompt: { en: 'Skin looks waxy and orange highlights clip. Which dial drops first?', ar: 'البشرة شمعية واللمعات البرتقالية محترقة. أي مؤشر تخفضه أولاً؟' },
          options: [
            { id: 'a', text: { en: 'CFG Scale', ar: 'CFG Scale' } },
            { id: 'b', text: { en: 'Frame count', ar: 'عدد الإطارات' } },
          ],
          correctId: 'a',
          explanation: { en: 'Excessive CFG over-saturates and hardens textures.', ar: 'ارتفاع CFG المبالغ فيه يشبّع الألوان ويصلّب الملمس.' },
        },
      ],
    },
  ],
};
