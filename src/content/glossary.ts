import type { GlossaryEntry } from '../types/curriculum';

export const GLOSSARY: GlossaryEntry[] = [
  {
    id: 'dynamic-range',
    term: 'Dynamic Range (Stops)',
    arTerm: 'المدى الديناميكي (الوقفات)',
    category: 'camera',
    plain: {
      en: 'How wide a gap between bright highlights and deep shadows a camera can hold without turning pure white or muddy black.',
      ar: 'الفرق بين أشد مناطق الضوء وأعمق مناطق الظل الذي تلتقطه الكاميرا مع حفظ التفاصيل فيهما.',
    },
    analogy: {
      en: 'Like human eyes seeing both a sunny window and a dim room corner clearly at once.',
      ar: 'مثل عين الإنسان حين ترى نافذة مشمسة وزاوية غرفة مظلمة بوضوح في آنٍ واحد.',
    },
  },
  {
    id: 'highlight-rolloff',
    term: 'Highlight Roll-off',
    arTerm: 'تدرّج الإضاءة العالية',
    category: 'camera',
    plain: {
      en: 'How smoothly bright skin or lamps fade toward white instead of clipping into harsh flat patches.',
      ar: 'مدى نعومة انتقال اللمعات القوية إلى الأبيض بدل انقطاعها فجأة بشكل قاسٍ ومسطّح.',
    },
    analogy: {
      en: 'ARRI cameras are famous for a soft creamy fade on bright lamps and cheekbones.',
      ar: 'تشتهر كاميرات ARRI بهذا التدرّج الناعم الذي يشبه الفيلم السينمائي الكلاسيكي.',
    },
  },
  {
    id: 'dual-base-iso',
    term: 'Dual Base ISO',
    arTerm: 'الحساسية المزدوجة ISO',
    category: 'camera',
    plain: {
      en: 'Two clean native light sensitivities on one sensor (e.g., ISO 800 for day and 3200 for night on Sony VENICE 2).',
      ar: 'حساسيتان أصليتان نظيفتان في مستشعر واحد (مثل 800 للنهار و3200 لليل في Sony VENICE 2).',
    },
    analogy: {
      en: 'Like switching gears on a bike so night scenes stay crisp without ugly digital noise.',
      ar: 'كأنك تبدّل تروس دراجة لتبقى المشاهد الليلية نظيفة دون ضجيج رقمي مزعج.',
    },
  },
  {
    id: 'anamorphic',
    term: 'Anamorphic Lens',
    arTerm: 'عدسة أنامورفيك',
    category: 'camera',
    plain: {
      en: 'A wide cinema lens that squeezes the image horizontally, producing oval background blur (bokeh) and horizontal light flares.',
      ar: 'عدسة سينمائية عريضة تنتج تمويه خلفية بيضاوياً وتوهجات ضوئية أفقية مميزة.',
    },
    analogy: {
      en: 'Gives that classic widescreen theatrical movie signature from car headlights.',
      ar: 'تمنح المشهد ذلك الطابع السينمائي العريض الكلاسيكي مع أضواء السيارات ليلاً.',
    },
  },
  {
    id: 'tungsten-500t',
    term: 'Tungsten 3200K / 500T',
    arTerm: 'توازن التنجستن 3200K / 500T',
    category: 'camera',
    plain: {
      en: 'Warm indoor bulb light color balance. Kodak VISION3 500T is made for low-light night/indoor scenes with rich shadows.',
      ar: 'توازن لوني مناسب للمصابيح الداخلية الدافئة. فيلم 500T مخصص للمشاهد الليلية والداخلية الخافتة.',
    },
    analogy: {
      en: 'Warm orange-amber café lamps glow naturally while blue rain outside cools nicely.',
      ar: 'يبرز دفء مصابيح المقهى بينما تبقى زرقة المطر خارج النافذة متناسقة.',
    },
  },
  {
    id: 'practical-light',
    term: 'Practical Light',
    arTerm: 'إضاءة عملية داخل المشهد',
    category: 'camera',
    plain: {
      en: 'Any visible light source inside the story world (desk lamp, neon sign, car headlights, candle).',
      ar: 'أي مصدر ضوء مرئي داخل عالم القصة مثل مصباح طاولة أو لافتة نيون أو أضواء سيارة.',
    },
    analogy: {
      en: 'Makes lighting feel motivated and believable instead of a floating studio lamp.',
      ar: 'يجعل الإضاءة مبررة وواقعية بدل أن تبدو قادمة من مصباح استوديو خفي.',
    },
  },
  {
    id: 'rule-180',
    term: '180-Degree Rule',
    arTerm: 'قاعدة 180 درجة',
    category: 'camera',
    plain: {
      en: 'Keep the camera on one side of an imaginary line between two characters so they keep facing each other across cuts.',
      ar: 'إبقاء الكاميرا على جانب واحد من خط وهمي بين شخصيتين كي لا يبدوا وكأنهما ينظران في نفس الاتجاه عند المونتاج.',
    },
    analogy: {
      en: 'Like watching a soccer match from one stadium stand so goals never flip sides.',
      ar: 'تماماً كمشاهدة مباراة من مدرج واحد حتى لا تنقلب جهة الفريقين فجأة.',
    },
  },
  {
    id: 'j-cut-l-cut',
    term: 'J-Cut / L-Cut',
    arTerm: 'قطع الصوت J-Cut / L-Cut',
    category: 'camera',
    plain: {
      en: 'J-Cut: you hear the next scene audio before seeing it. L-Cut: audio from the previous scene keeps playing over the new shot.',
      ar: 'في J-Cut يبدأ صوت المشهد التالي قبل صورته. في L-Cut يستمر صوت المشهد السابق فوق اللقطة الجديدة.',
    },
    analogy: {
      en: 'The invisible glue that makes separate AI clips flow like a real movie.',
      ar: 'الغراء غير المرئي الذي يجعل مقاطع الفيديو المنفصلة تنساب كفيلم واحد.',
    },
  },
  {
    id: 'latent-space',
    term: 'Latent Space',
    arTerm: 'الفضاء الكامن',
    category: 'comfyui',
    plain: {
      en: 'A compressed math blueprint where AI creates images/video much faster before decoding into visible pixels.',
      ar: 'مخطط رياضي مضغوط يبني فيه النموذج الصورة أو الفيديو بسرعة قبل تحويله إلى بكسلات مرئية.',
    },
    analogy: {
      en: 'Like an architect drawing a lightweight floor plan before pouring concrete.',
      ar: 'كالمعماري الذي يرسم مخططاً خفيفاً قبل بناء الجدران الفعلية.',
    },
  },
  {
    id: 'checkpoint',
    term: 'Checkpoint / Base Model',
    arTerm: 'النموذج الأساسي (Checkpoint)',
    category: 'comfyui',
    plain: {
      en: 'The main brain file (weights) containing the visual or video knowledge you load into ComfyUI.',
      ar: 'ملف الأوزان الرئيسي الذي يحتوي على معرفة النموذج للصورة أو الفيديو داخل ComfyUI.',
    },
    analogy: {
      en: 'Like choosing which film stock and camera lens package you bring onto set.',
      ar: 'مثل اختيار الكاميرا ونوع الفيلم الذي ستصوّر به مشروعك.',
    },
  },
  {
    id: 'text-encoder',
    term: 'CLIP / Text Encoder',
    arTerm: 'مُشفّر النص (CLIP)',
    category: 'comfyui',
    plain: {
      en: 'Translates your written prompt words into number patterns (embeddings) that the video/image model understands.',
      ar: 'يحوّل كلمات الأمر النصي إلى متجهات رقمية يفهمها نموذج الصورة أو الفيديو.',
    },
    analogy: {
      en: 'The translator between the director and the camera crew.',
      ar: 'المترجم بين لغة المخرج ولغة الطاقم التقني.',
    },
  },
  {
    id: 'ksampler',
    term: 'KSampler',
    arTerm: 'عقدة KSampler',
    category: 'comfyui',
    plain: {
      en: 'The core engine node that gradually turns random static noise into your finished image or video frames.',
      ar: 'العقدة الأساسية التي تنظّف الضجيج العشوائي خطوةً بخطوة لتوليد الصورة أو إطارات الفيديو.',
    },
    analogy: {
      en: 'Like a sculptor chiseling a block of marble over N passes until the face appears.',
      ar: 'كالنحات الذي ينحت قطعة الرخام على مراحل حتى تتضح الملامح.',
    },
  },
  {
    id: 'steps',
    term: 'Steps',
    arTerm: 'عدد الخطوات (Steps)',
    category: 'comfyui',
    plain: {
      en: 'How many denoising passes the sampler takes. Too few looks unfinished; too many wastes render time with tiny gains.',
      ar: 'عدد جولات تنظيف الضجيج. القليل يبدو ناقصاً والكثير يهدر وقت التوليد دون فائدة كبيرة.',
    },
    analogy: {
      en: 'Usually 20–30 for standard models, or 4–8 for turbo/distilled checkpoints.',
      ar: 'غالباً 20–30 للنماذج العادية، أو 4–8 للنسخ المسرّعة.',
    },
  },
  {
    id: 'cfg',
    term: 'CFG (Guidance Scale)',
    arTerm: 'قوة الالتزام بالأمر (CFG)',
    category: 'comfyui',
    plain: {
      en: 'How strictly the model obeys your text prompt. Higher is stricter; too high burns colors and creates harsh plastic artifacts.',
      ar: 'مدى التزام النموذج بحرفية النص. الرفع المبالغ فيه يحرق الألوان ويجعل الملمس بلاستيكياً.',
    },
    analogy: {
      en: 'A strict boss (high CFG) vs. a creative collaborator (moderate CFG).',
      ar: 'مدير متشدد جداً (CFG عالٍ) مقابل متعاون مرن وطبيعي (CFG معتدل).',
    },
  },
  {
    id: 'denoise',
    term: 'Denoise Strength',
    arTerm: 'شدة إعادة التوليد (Denoise)',
    category: 'comfyui',
    plain: {
      en: '0.0 keeps the input image unchanged. 1.0 redraws everything from scratch. 0.35–0.65 gently enhances or alters details.',
      ar: '0.0 يبقي الصورة كما هي، و1.0 يعيد الرسم من الصفر، و0.35–0.65 يعدّل التفاصيل بنعومة.',
    },
    analogy: {
      en: 'The slider between light retouching and repainting the whole canvas.',
      ar: 'مقبض التوازن بين لمسة تعديل خفيفة وإعادة رسم اللوحة كاملة.',
    },
  },
  {
    id: 'vae',
    term: 'VAE',
    arTerm: 'مُفكّك ومُرمّز VAE',
    category: 'comfyui',
    plain: {
      en: 'Converts between compact latent blueprints and actual visible RGB pixels (or video frames). Wrong VAE causes washed/grey images.',
      ar: 'يحوّل بين المخطط الكامن المضغوط والبكسلات المرئية. الخطأ فيه يسبب ألواناً باهتة أو رمادية.',
    },
    analogy: {
      en: 'The film darkroom developer that turns an invisible negative into a photo.',
      ar: 'غرفة التحميض التي تحوّل الفيلم السالب إلى صورة مرئية بألوانها.',
    },
  },
  {
    id: 'seed',
    term: 'Seed',
    arTerm: 'البذرة العشوائية (Seed)',
    category: 'comfyui',
    plain: {
      en: 'The starting noise number. Locking the same seed lets you test one setting change fairly without shifting the whole composition.',
      ar: 'رقم الضجيج الابتدائي. تثبيته يسمح بمقارنة تعديل إعداد واحد دون تغيّر التكوين كاملاً.',
    },
    analogy: {
      en: 'Like using the same starting camera position on set before adjusting one lamp.',
      ar: 'كتثبيت موقع الكاميرا على المنصة قبل تعديل مصباح واحد فقط.',
    },
  },
  {
    id: 'lora',
    term: 'LoRA',
    arTerm: 'إضافة LoRA',
    category: 'comfyui',
    plain: {
      en: 'A small plug-in file that teaches a base model a specific character face, camera style, or fast 4-step speed boost.',
      ar: 'ملف إضافي صغير يعلّم النموذج الأساسي وجهاً محدداً أو أسلوباً أو تسريعاً بعدد خطوات قليل.',
    },
    analogy: {
      en: 'Like screwing a special filter onto your lens without buying a new camera.',
      ar: 'كتركيب فلتر خاص على العدسة دون تغيير الكاميرا.',
    },
  },
  {
    id: 'quantization',
    term: 'FP8 / INT8 / BF16 / NVFP4',
    arTerm: 'الضغط الرقمي (Quantization)',
    category: 'comfyui',
    plain: {
      en: 'Stores model weights in smaller number precision to fit bigger models inside your GPU memory with minimal quality loss.',
      ar: 'تخزين أوزان النموذج بدقة رقمية أصغر ليتسع داخل ذاكرة البطاقة بأقل فقدان في الجودة.',
    },
    analogy: {
      en: 'Packing clothes tightly into a suitcase — BF16 is full wardrobe, FP8/INT8 fits twice as much.',
      ar: 'كترتيب الحقيبة بذكاء: BF16 الحجم الكامل، وFP8/INT8 يوفّر نصف الذاكرة تقريباً.',
    },
  },
  {
    id: 'unified-memory',
    term: 'Unified Memory (128GB)',
    arTerm: 'الذاكرة الموحدة (128GB)',
    category: 'model',
    plain: {
      en: 'One shared high-capacity memory pool usable by both CPU and GPU (e.g., NVIDIA RTX Spark on ProArt P16). Great for big models; check bandwidth for speed.',
      ar: 'ذاكرة مشتركة عالية السعة بين المعالج وبطاقة الرسوميات (مثل RTX Spark). ممتازة للنماذج الكبيرة مع مراعاة عرض النطاق للسرعة.',
    },
    analogy: {
      en: 'A giant warehouse (capacity) versus a high-speed freeway (bandwidth).',
      ar: 'مستودع ضخم (السعة) مقابل طريق سريع لنقل البيانات (عرض النطاق).',
    },
  },
  {
    id: 'flf2v',
    term: 'FLF2V (First-Last Frame)',
    arTerm: 'فيديو من أول وآخر إطار (FLF2V)',
    category: 'model',
    plain: {
      en: 'Give the video model both a starting frame and an ending frame so it animates a controlled transition between them.',
      ar: 'تزويد النموذج بصورة البداية وصورة النهاية ليصنع حركة انتقالية محكومة بينهما.',
    },
    analogy: {
      en: 'Like telling an actor exactly where to stand at "Action" and where to stop at "Cut".',
      ar: 'كتحديد موضع الممثل في بداية اللقطة وموضعه الدقيق عند النهاية.',
    },
  },
  {
    id: 'agx',
    term: 'AgX Color Management',
    arTerm: 'إدارة الألوان AgX',
    category: 'blender',
    plain: {
      en: 'Blender view transform that gracefully handles intense bright lights without harsh neon hue shifts.',
      ar: 'تحويل الألوان القياسي في Blender لمعالجة الإضاءات الساطعة بتدرّج طبيعي يشبه الفيلم.',
    },
    analogy: {
      en: 'Prevents bright studio lamps from looking like clipped cheap video.',
      ar: 'يمنع احتراق الأضواء الساطعة كي لا تبدو كلقطة فيديو رخيصة.',
    },
  },
  {
    id: 'mist-pass',
    term: 'Depth / Mist Pass',
    arTerm: 'تمريرة العمق / الضباب',
    category: 'blender',
    plain: {
      en: 'A black-to-white grayscale image showing how far objects are from the Blender camera — ideal guide input for AI video control.',
      ar: 'صورة بتدرّج رمادي تُظهر بُعد العناصر عن كاميرا Blender، ومثالية لتوجيه نماذج الذكاء الاصطناعي.',
    },
    analogy: {
      en: 'Gives the AI a crisp X-ray map of your room so walls stop warping.',
      ar: 'تمنح الذكاء الاصطناعي خريطة هندسية واضحة للغرفة كي لا تتشوه الجدران.',
    },
  },
  {
    id: 'mcp',
    term: 'MCP (Model Context Protocol)',
    arTerm: 'بروتوكول MCP',
    category: 'agent',
    plain: {
      en: 'A standard plug that lets AI agents (like Hermes) safely call tools inside ComfyUI or Blender directly.',
      ar: 'وصلة قياسية تُمكّن وكلاء الذكاء الاصطناعي (مثل Hermes) من تشغيل أدوات داخل ComfyUI أو Blender مباشرة.',
    },
    analogy: {
      en: 'Like USB-C for AI agents — one plug works across studio software.',
      ar: 'كمنفذ USB-C للوكلاء: وصلة واحدة تربطهم بمختلف برامج الاستوديو.',
    },
  },
  {
    id: 'inline-tags',
    term: 'Inline Emotion Tags',
    arTerm: 'وسوم المشاعر داخل النص',
    category: 'audio',
    plain: {
      en: 'Brackets like [quiet, uneasy], [sigh], or paired tags like <whisper>...</whisper> in Fish Audio Drama 3 that direct delivery mid-line.',
      ar: 'أقواس توجيه مثل [بهمس متوتر] أو [ضحكة] أو وسوم مزدوجة لتغيير الأداء داخل الجملة الواحدة.',
    },
    analogy: {
      en: 'Stage directions printed right inside an actor’s script.',
      ar: 'توجيهات المخرج المكتوبة بين سطور نص الممثل.',
    },
  },
  {
    id: 'room-tone',
    term: 'Room Tone & Foley',
    arTerm: 'نغمة المكان والمؤثرات (Foley)',
    category: 'audio',
    plain: {
      en: 'Room tone is the quiet background hum of a space; foley covers close physical sounds (cup set down, jacket rustle, footsteps).',
      ar: 'نغمة المكان هي الهمس الطبيعي للغرفة، وFoley هي أصوات الحركة القريبة مثل الكوب والخطوات واحتكاك الملابس.',
    },
    analogy: {
      en: 'Pure silence between spoken lines sounds artificial and robotic.',
      ar: 'الصمت المطلق بين الجمل يجعل الصوت يبدو اصطناعياً ومنفصلاً عن الصورة.',
    },
  },
  {
    id: 'facs',
    term: 'FACS Action Units (AU)',
    arTerm: 'وحدات فعل الوجه (FACS)',
    category: 'acting',
    plain: {
      en: 'Paul Ekman’s objective map of facial muscles (e.g., AU1+AU4 inner brow raise + knit for worry/fear, AU6+AU12 cheek raise + smile for genuine joy).',
      ar: 'تصنيف بول إيكمان لعضلات الوجه (مثل AU1+AU4 للقلق والخوف وAU6+AU12 للابتسامة الصادقة).',
    },
    analogy: {
      en: 'Describe the exact muscles, not vague words like "looks scared".',
      ar: 'صف حركة العضلات الدقيقة بدل الاكتفاء بعبارة عامة مثل "يبدو خائفاً".',
    },
  },
  {
    id: 'laban-efforts',
    term: 'Laban 4 Effort Dials',
    arTerm: 'أبعاد الحركة في لابان',
    category: 'acting',
    plain: {
      en: 'Weight (strong/light), Time (sudden/sustained), Space (direct/indirect), and Flow (bound/free) to direct hand energy and body pacing.',
      ar: 'أربعة أبعاد (الوزن، الزمن، الفضاء، التدفق) لتوجيه طاقة اليدين وحركة الجسد بدقة.',
    },
    analogy: {
      en: 'Turns vague notes like "more energy!" into crisp movements an AI video model can render.',
      ar: 'تحوّل التوجيهات الغامضة مثل "طاقة أكبر!" إلى حركات واضحة قابلة للتوليد.',
    },
  },
  {
    id: 'character-sheet',
    term: 'Character Turnaround Sheet',
    arTerm: 'ورقة مرجعية للشخصية',
    category: 'preprod',
    plain: {
      en: 'Neutral-lit front, 3/4, side, and back views of one character plus key expressions so AI stays consistent across shots.',
      ar: 'أربع زوايا للشخصية (أمام، ثلاث أرباع، جانب، خلف) بإضاءة متوازنة للحفاظ على ثبات الملامح والملابس.',
    },
    analogy: {
      en: 'Your actor’s continuity passport before shooting a single scene.',
      ar: 'جواز السفر البصري للممثل قبل تصوير أول لقطة.',
    },
  },
  {
    id: 'style-bible',
    term: 'Style Bible / Lookbook',
    arTerm: 'دليل الهوية البصرية',
    category: 'preprod',
    plain: {
      en: 'One locked reference sheet defining camera physics, lens style, lighting modes, color palette, aspect ratio, and banned artifacts.',
      ar: 'ورقة مرجعية واحدة تثبّت طابع الكاميرا والعدسات وأوضاع الإضاءة ولوحة الألوان والممنوعات البصرية.',
    },
    analogy: {
      en: 'Keeps Shot 12 looking like it came from the same movie as Shot 1.',
      ar: 'تضمن أن تبدو اللقطة الثانية عشرة من نفس الفيلم كاللقطة الأولى.',
    },
  },
];
