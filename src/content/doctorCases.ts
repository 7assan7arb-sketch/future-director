import type { DoctorCase } from '../types/curriculum';

export const DOCTOR_CASES: DoctorCase[] = [
  {
    id: 'doc-plastic-skin',
    conceptId: 'cfg_control',
    symptomTitle: { en: 'Plastic Skin & Burned Colors', ar: 'بشرة بلاستيكية وألوان محترقة' },
    area: 'comfyui',
    description: {
      en: 'Your close-up café portrait has harsh orange highlights, crunchy edges, and waxy fake skin.',
      ar: 'لقطة المقهى القريبة ظهرت بلمعات برتقالية قاسية وحواف حادة وبشرة شمعية غير طبيعية.',
    },
    clues: ['CFG: 12.5', 'Prompt: ultra-sharp, hyper-detailed, 8k', 'Sampler: euler'],
    options: [
      { id: 'a', text: { en: 'Raise Steps to 80 and add more quality buzzwords', ar: 'رفع Steps إلى 80 وإضافة كلمات جودة أكثر' } },
      { id: 'b', text: { en: 'Lower CFG to a moderate sweet spot and add natural skin texture / soft roll-off cues', ar: 'خفض CFG لقيمة معتدلة وإضافة وصف ملمس بشرة طبيعي وتدرّج ضوء ناعم' } },
      { id: 'c', text: { en: 'Set Denoise to 0.1', ar: 'تغيير Denoise إلى 0.1' } },
    ],
    correctId: 'b',
    prescription: {
      en: 'Overly high CFG forces pixels violently toward buzzwords, crushing subtlety. Lowering CFG and describing real skin pores/film roll-off restores natural tone immediately.',
      ar: 'قيمة CFG العالية جداً تبالغ في دفع الألوان نحو الكلمات الرنانة فتفقد الصورة نعومتها. خفض CFG ووصف الملمس الواقعي يعيدان الحيوية للبشرة.',
    },
  },
  {
    id: 'doc-oom-vram',
    conceptId: 'vram_quant',
    symptomTitle: { en: 'CUDA Out of Memory Crash', ar: 'انهيار الذاكرة (Out of Memory)' },
    area: 'vram',
    description: {
      en: 'Your local video render crashes mid-way when running MiniMax H3 plus Qwen4 together.',
      ar: 'ينهار توليد الفيديو محلياً في المنتصف عند تشغيل MiniMax H3 مع Qwen4 في الوقت نفسه.',
    },
    clues: ['BF16 full weights', '1080p direct batch', 'LLM still loaded in VRAM'],
    options: [
      { id: 'a', text: { en: 'Switch to INT8/FP8 weights, drop to 768p native draft, and unload the LLM before video sampling', ar: 'التبديل إلى INT8/FP8 والنزول لدقة 768p الأصلية وتفريغ نموذج اللغة قبل توليد الفيديو' } },
      { id: 'b', text: { en: 'Change the Seed number to 42', ar: 'تغيير رقم Seed إلى 42' } },
      { id: 'c', text: { en: 'Increase frame rate from 24fps to 60fps', ar: 'رفع معدل الإطارات من 24 إلى 60 إطاراً' } },
    ],
    correctId: 'a',
    prescription: {
      en: 'Quantized weights cut memory sharply, native 768p avoids latent bloat, and unloading the director LLM frees gigabytes before sampling starts.',
      ar: 'الأوزان المضغوطة تقلل الذاكرة كثيراً، ودقة 768p الأصلية أخف، وتفريغ نموذج التوجيه يفرّغ غيغابايتات قبل التوليد.',
    },
  },
  {
    id: 'doc-dead-eyes',
    conceptId: 'acting_facs',
    symptomTitle: { en: 'Dead Stare & Robotic Acting', ar: 'نظرة جامدة وتمثيل آلي' },
    area: 'acting',
    description: {
      en: 'Your character is supposed to feel nervous in the hallway, but she stares straight ahead blankly.',
      ar: 'المفترض أن تبدو الشخصية متوترة في الممر، لكنها تحدّق للأمام بوجه جامد.',
    },
    clues: ['Prompt: "woman feeling very scared, cinematic"', 'No gaze direction', 'No breathing/lid cue'],
    options: [
      { id: 'a', text: { en: 'Repeat the word "scared" three times', ar: 'تكرار كلمة "خائفة" ثلاث مرات' } },
      { id: 'b', text: { en: 'Replace the emotion label with physical cues: inner brows up, tightened lower lids, eyes darting left then right, held breath', ar: 'استبدال الصفة بحركات عضلية ملموسة: رفع الحاجبين الداخليين، شد الجفن السفلي، نظرات سريعة يميناً ويساراً، حبس نَفَس' } },
      { id: 'c', text: { en: 'Switch camera lens to 16mm extreme wide', ar: 'تغيير العدسة إلى 16mm واسعة جداً' } },
    ],
    correctId: 'b',
    prescription: {
      en: 'Video models copy visible anatomy, not abstract adjectives. Grounding cues in FACS muscle actions and gaze timing creates instant human tension.',
      ar: 'النماذج تفهم الحركة المرئية لا الصفات المجردة. وصف عضلات الوجه وتوقيت النظر يخلق توتراً بشرياً مقنعاً.',
    },
  },
  {
    id: 'doc-flicker-room',
    conceptId: 'blender_depth',
    symptomTitle: { en: 'Melting Walls & Flickering Geometry', ar: 'ذوبان الجدران واهتزاز المكان' },
    area: 'video',
    description: {
      en: 'As the camera dollies forward in your café booth, the window frame bends and chairs morph.',
      ar: 'عند تقدّم الكاميرا للأمام في المقهى، ينثني إطار النافذة وتتغير أشكال الكراسي.',
    },
    clues: ['Text-to-Video only', 'Fast dolly motion requested', 'No reference/first frame'],
    options: [
      { id: 'a', text: { en: 'Anchor with an approved keyframe (I2V) or Blender Depth/Mist pass and slow down camera motion', ar: 'التثبيت بصورة بداية معتمدة (I2V) أو تمريرة عمق من Blender مع تهدئة حركة الكاميرا' } },
      { id: 'b', text: { en: 'Add "Kodak 500T" to the prompt', ar: 'إضافة عبارة "Kodak 500T" إلى الأمر' } },
      { id: 'c', text: { en: 'Remove the lighting description', ar: 'حذف وصف الإضاءة تماماً' } },
    ],
    correctId: 'a',
    prescription: {
      en: 'Pure T2V invents geometry frame-by-frame. Anchoring with Image-to-Video, FLF2V, or a Blender Mist/Depth guide locks 3D perspective.',
      ar: 'التوليد من النص فقط يعيد اختراع المكان في كل إطار. التثبيت بصورة مرجعية أو تمريرة عمق من Blender يحفظ الهندسة.',
    },
  },
  {
    id: 'doc-warped-hands',
    conceptId: 'prompt_motion',
    symptomTitle: { en: 'Melting Fingers During Fast Gesture', ar: 'تشوّه الأصابع أثناء الحركة السريعة' },
    area: 'video',
    description: {
      en: 'Your actor waves energetically and their fingers blur into six extra shapes.',
      ar: 'يلوّح الممثل بحماس فتندمج أصابعه وتتحول إلى أشكال مشوّهة.',
    },
    clues: ['Complex finger choreography', 'Extreme wide shot', 'Motion blur unguided'],
    options: [
      { id: 'a', text: { en: 'Simplify to one clear Laban gesture (e.g. one firm palm press), tighten framing to medium close-up, or trim the chaotic frames', ar: 'تبسيط الحركة لإشارة واضحة واحدة وتقريب التأطير للقطة متوسطة قريبة مع تقليل الفوضى الحركية' } },
      { id: 'b', text: { en: 'Ask for "ten fingers waving rapidly at once"', ar: 'كتابة "عشرة أصابع تلوّح بسرعة في آنٍ واحد"' } },
      { id: 'c', text: { en: 'Lower resolution to 360p', ar: 'خفض الدقة إلى 360p' } },
    ],
    correctId: 'a',
    prescription: {
      en: 'One intentional silhouette motion with clean framing beats frantic finger motion every time—and reads 10× stronger on screen.',
      ar: 'حركة واحدة مقصودة وواضحة ضمن تأطير سليم تتفوق دائماً على حركة الأصابع العشوائية وتبدو أكثر احترافية.',
    },
  },
  {
    id: 'doc-bad-lipsync',
    conceptId: 'audio_sync',
    symptomTitle: { en: 'Floating Unnatural Arabic Voice', ar: 'صوت عربي معزول وغير متناسق' },
    area: 'audio',
    description: {
      en: 'The spoken dialogue sounds like a dry radio ad floating over a rainy café video.',
      ar: 'الحوار يبدو كإعلان إذاعي جاف مفصول عن أجواء المقهى الممطر.',
    },
    clues: ['Zero room tone', 'No breath/pause tags', 'No rain/cup foley layer'],
    options: [
      { id: 'a', text: { en: 'Make the voice louder at +6dB', ar: 'رفع صوت الحوار بمقدار +6dB' } },
      { id: 'b', text: { en: 'Add Drama 3 breath/pause tags ([quiet], [pause]) and mix subtle café room tone + rain ambience underneath', ar: 'إضافة وسوم النَفَس والوقفات في Drama 3 ومزج نغمة المقهى وصوت المطر الخفيف تحت الصوت' } },
      { id: 'c', text: { en: 'Delete all pauses from the script', ar: 'حذف جميع الوقفات من النص' } },
    ],
    correctId: 'b',
    prescription: {
      en: 'Natural breath timing plus subtle ambience/foley glues the actor’s voice into the physical room immediately.',
      ar: 'توقيت الأنفاس مع طبقة خفيفة من صوت المكان والـ Foley يدمج الصوت فوراً داخل الواقع البصري للمشهد.',
    },
  },
  {
    id: 'doc-washed-vae',
    conceptId: 'comfy_nodes',
    symptomTitle: { en: 'Grey Washed-Out ComfyUI Output', ar: 'مخرج رمادي باهت من ComfyUI' },
    area: 'comfyui',
    description: {
      en: 'Your render finishes fast without crashing, but the whole frame looks pale, flat, and washed out.',
      ar: 'ينتهي التوليد بسرعة دون أخطاء، لكن الصورة كلها باهتة ورمادية وبلا تباين.',
    },
    clues: ['Custom model loaded without matching VAE', 'Normal prompt & CFG 4.0'],
    options: [
      { id: 'a', text: { en: 'Load the exact matching VAE recommended by the model template', ar: 'تحميل عقدة VAE المطابقة والموصى بها في قالب النموذج' } },
      { id: 'b', text: { en: 'Double the image width and height', ar: 'مضاعفة عرض وارتفاع الصورة' } },
      { id: 'c', text: { en: 'Switch from Portrait to Landscape', ar: 'تغيير الاتجاه من رأسي إلى أفقي' } },
    ],
    correctId: 'a',
    prescription: {
      en: 'A missing or mismatched VAE fails to decode latent contrast and color range properly. Always check the official template VAE first.',
      ar: 'استخدام VAE مفقود أو غير مطابق يفسد فك التباين والألوان من الفضاء الكامن. تحقق دائماً من VAE في القالب الرسمي.',
    },
  },
  {
    id: 'doc-180-jump',
    conceptId: 'editing_180',
    symptomTitle: { en: 'Disorienting Conversation Cut', ar: 'قطع محادثة مربك للمشاهد' },
    area: 'continuity',
    description: {
      en: 'When cutting from Nadia to Tariq talking at the café table, both suddenly look toward the left edge of the screen.',
      ar: 'عند القطع من نادية إلى طارق على طاولة المقهى، يبدو كلاهما فجأة وكأنه ينظر إلى يسار الشاشة.',
    },
    clues: ['Shot A camera on south side', 'Shot B flipped to north side of table'],
    options: [
      { id: 'a', text: { en: 'Stay on the same side of the 180° axis (or insert a neutral reaction/overhead shot before crossing)', ar: 'البقاء على نفس جانب محور 180° أو إدخال لقطة محايدة فاصلة قبل عبوره' } },
      { id: 'b', text: { en: 'Add heavier film grain', ar: 'إضافة حبيبات فيلم أثقل' } },
      { id: 'c', text: { en: 'Change lighting from warm to cold', ar: 'تحويل الإضاءة من دافئة إلى باردة' } },
    ],
    correctId: 'a',
    prescription: {
      en: 'Crossing the 180° line flips eyelines instantly. Keeping consistent camera sides makes AI shots feel directed by a real crew.',
      ar: 'تجاوز خط 180° يعكس اتجاه النظر فجأة. الحفاظ على جانب الكاميرا يمنح المونتاج طابعاً احترافياً متماسكاً.',
    },
  },
];
