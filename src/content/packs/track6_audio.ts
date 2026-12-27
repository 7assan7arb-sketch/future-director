import type { TrackPack } from '../../types/curriculum';

export const track6Audio: TrackPack = {
  id: 'track-6',
  order: 6,
  accent: 'sky',
  iconName: 'AudioLines',
  version: '1.0.0',
  modelDate: '2026-12',
  status: 'active',
  title: { en: 'Voice, Emotion & Sound Design', ar: 'الصوت والمشاعر وتصميم المؤثرات' },
  shortTitle: { en: 'Voice & Audio', ar: 'الصوت' },
  description: {
    en: 'Standardized on Fish Audio Drama 3 (Arabic + 83 langs + emotion tags), Higgs Audio v3 comparison, and 3-layer sound mix.',
    ar: 'تركيز على Fish Audio Drama 3 (يدعم العربية و83 لغة مع وسوم المشاعر) ومقارنة Higgs v3 ومزج 3 طبقات صوتية.',
  },
  lessons: [
    {
      id: 't6-l1',
      trackId: 'track-6',
      tier: 'beginner',
      title: { en: 'Directing Voice Emotions in Fish Audio Drama 3', ar: 'توجيه مشاعر الصوت في Fish Audio Drama 3' },
      minutes: 5,
      sourceId: 'drama_3',
      modelDate: '2026-12',
      explain: [
        {
          en: 'Why **Fish Audio Drama 3** instead of Qwen3-TTS? Because Qwen3-TTS officially covers 10 languages **without Arabic**, while **Drama 3** speaks **83 languages including Arabic**, accepts **natural-language director notes** in Arabic OR English, handles **up to 9 voices in one scene**, and allows commercial use under **`US$500K` revenue** (showing `"Built with Fish Audio"`).',
          ar: 'لماذا اخترنا `Fish Audio Drama 3`؟ لأن `Qwen3-TTS` يدعم 10 لغات رسمياً **بدون العربية**، بينما `Drama 3` يدعم **83 لغة منها العربية** ويقبل توجيهات طبيعية بالعربية أو الإنجليزية وحتى **9 أصوات في مشهد واحد**، ومجاني تجارياً دون إيراد `US$500K` مع ذكر `"Built with Fish Audio"`.',
        },
        {
          en: '*(Runner-up note: **Higgs Audio v3 4B** also supports Arabic + 100 languages with inline emotion/SFX control, but its license is **Research / Non-Commercial only**.)*',
          ar: '*(ملاحظة مقارنة: نموذج `Higgs Audio v3 4B` يدعم العربية وأكثر من 100 لغة لكنه **غير تجاري وللبحث فقط**.)*',
        },
      ],
      keyTerms: [
        { term: '[line direction]', meaning: { en: 'Sets emotion & pace from that point onward.', ar: 'يضبط الشعور والإيقاع لكل الكلام التالي حتى وسم جديد.' } },
        { term: '<whisper>...</whisper>', meaning: { en: 'Paired tag altering ONLY the wrapped words.', ar: 'وسم مزدوج يغيّر الكلمات الموجودة داخله فقط.' } },
      ],
      visualizer: 'drama3-tags',
      example: {
        weakPrompt: 'Did anyone follow you past the corner window?',
        weakNote: { en: 'Un-directed line reads like a flat GPS narrator.', ar: 'السطر بلا توجيه يُقرأ بنبرة آلية مسطّحة.' },
        strongPrompt: '[quiet, uneasy, slightly out of breath] Did anyone follow you... [pause] <whisper>past the corner window?</whisper>',
        strongNote: { en: 'Subtext, breathing, pause, and mid-line shift to a whisper instantly feel acted!', ar: 'تبديل الإيقاع والأنفاس والانتقال للهمس يخلق تمثيلاً حياً ومقنعاً.' },
        arabicPromptExample: '[بهمس متوتر، ونَفَس متقطّع] هل تبعك أحدٌ... [وقفة قصيرة] <whisper>من خلف نافذة الزاوية؟</whisper>',
      },
      whyItMatters: {
        en: 'Great sound convinces viewers a movie is real faster than 4K pixels ever will.',
        ar: 'الصوت المقنع يُشعر المشاهد بأن الفيلم حقيقي أسرع بكثير من دقة الصورة العالية.',
      },
      shotbookTip: {
        en: 'Write your emotion tag right beside every dialogue line in Shotbook (even in Arabic!).',
        ar: 'اكتب وسم الشعور بجانب كل جملة حوار في دفتر اللقطات (حتى بالعربية!).',
      },
      drills: [
        {
          type: 'quiz',
          id: 't6-l1-q1',
          conceptId: 'drama3_direction',
          prompt: {
            en: 'Which open-weights voice model combines Arabic support, inline emotion direction, AND commercial use under US$500K?',
            ar: 'أي نموذج صوت مفتوح الأوزان يجمع دعم العربية وتوجيه المشاعر والاستخدام التجاري دون 500 ألف دولار؟',
          },
          options: [
            { id: 'a', text: { en: 'Fish Audio Drama 3', ar: 'Fish Audio Drama 3' } },
            { id: 'b', text: { en: 'Higgs Audio v3 (non-commercial research license)', ar: 'Higgs Audio v3 (رخصة بحث غير تجارية)' } },
            { id: 'c', text: { en: 'Qwen3-TTS official base (no Arabic in core 10)', ar: 'Qwen3-TTS الأساسي (لا يضم العربية رسمياً)' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Drama 3 leads late-2026 benchmarks with Arabic, inline tags, multi-voice scenes, and indie commercial rights.',
            ar: 'يتصدر Drama 3 مع دعم العربية والوسوم والمشاهد متعددة الأصوات والرخصة التجارية لصنّاع المحتوى.',
          },
        },
        {
          type: 'prompt_build',
          id: 't6-l1-q2',
          conceptId: 'drama3_direction',
          instruction: {
            en: 'Direct this tense Arabic line using the right inline cues (skip the flat narration tag).',
            ar: 'وجّه هذا السطر العربي المتوتر باختيار الوسوم المناسبة (تجاهل وسم القراءة الآلية).',
          },
          chips: [
            { id: 'v1', token: '[بهمس متوتر]', label: { en: 'Opening emotion', ar: 'شعور البداية' } },
            { id: 'v2', token: '[وقفة قصيرة]', label: { en: 'Tension beat', ar: 'وقفة توتر' } },
            { id: 'v3', token: '[قراءة إخبارية سريعة مسطحة]', label: { en: 'Wrong news tone', ar: 'نبرة إخبارية خاطئة' } },
            { id: 'v4', token: '[نَفَس متقطّع]', label: { en: 'Physical breath', ar: 'نَفَس جسدي' } },
          ],
          requiredIds: ['v1', 'v2', 'v4'],
          distractorIds: ['v3'],
          modelResultExample: '[بهمس متوتر] انتظر عند الباب... [نَفَس متقطّع] [وقفة قصيرة] لا تتحرّك.',
          explanation: {
            en: 'Stacking opening tone + breath + pause mirrors how real film actors time suspense.',
            ar: 'الجمع بين الشعور والنَفَس والوقفة يحاكي توقيت ممثلي السينما الحقيقيين.',
          },
        },
      ],
    },
    {
      id: 't6-l2',
      trackId: 'track-6',
      tier: 'intermediate',
      title: { en: 'Multi-Voice Scenes & Mid-Line Shifts', ar: 'المشاهد متعددة الأصوات وتغيير الشعور داخل الجملة' },
      minutes: 5,
      sourceId: 'drama_3',
      modelDate: '2026-12',
      explain: [
        {
          en: 'Drama 3 supports **up to 9 distinct speakers in a single pass** so reactions flow naturally from line to line — and you can even give an **English direction over an Arabic line** (or Arabic over Arabic!). It also lets you **re-direct multi-turn** (*“softer and warmer versus previous”*) when a take feels too intense.',
          ar: 'يدعم `Drama 3` حتى **9 متحدثين في تمريرة واحدة** لتترابط الردود طبيعياً، كما يمكنك كتابة **توجيه إنجليزي فوق سطر عربي** (أو العكس)، وإعادة توجيه اللقطة بملاحظات مثل "أهدأ وأكثر دفئاً من السابقة".',
        },
      ],
      keyTerms: [
        { term: 'Mid-line Shift', meaning: { en: 'Place a new [direction] mid-sentence to flip emotion.', ar: 'وضع وسم جديد منتصف الجملة لقلب الشعور.' } },
        { term: 'Multi-turn Directing', meaning: { en: 'Refine a take by comparing to the previous take.', ar: 'تعديل الأداء بالمقارنة مع التجربة السابقة.' } },
      ],
      visualizer: 'drama3-tags',
      example: {
        weakPrompt: '[angry] Everything is fine. I am happy to be here.',
        weakNote: { en: 'One emotion holds flat across both contrasting thoughts.', ar: 'شعور واحد مسطّح لا يُظهر التحوّل الدرامي.' },
        strongPrompt: '[bright, reassuring] Everything is fine. [stopping short, uneasy] Wait... <whisper>did the lights just drop?</whisper>',
        strongNote: { en: 'The emotional turn mid-sentence builds real story suspense.', ar: 'التحوّل العاطفي منتصف الجملة يصنع تشويقاً حقيقياً.' },
      },
      whyItMatters: {
        en: 'Contrast inside a single line separates believable characters from robotic voiceovers.',
        ar: 'التباين داخل السطر الواحد يفرّق بين شخصية حية وتعليق صوتي آلي.',
      },
      shotbookTip: {
        en: 'Record reference voice clips only from voices you own or have explicit written permission to clone!',
        ar: 'استنسخ فقط أصواتك الخاصة أو أصواتاً لديك إذن صريح ومكتوب باستخدامها!',
      },
      drills: [
        {
          type: 'quiz',
          id: 't6-l2-q1',
          conceptId: 'drama3_direction',
          prompt: {
            en: 'You want ONLY the last two words of a sentence to drop to a whisper, while the first half stays normal. Best Drama 3 syntax?',
            ar: 'تريد أن تصبح آخر كلمتين فقط همساً بينما يبقى أول السطر عادياً. أي صيغة هي الأدق؟',
          },
          options: [
            { id: 'a', text: { en: 'Wrap only those words in `<whisper>...</whisper>`', ar: 'إحاطة هاتين الكلمتين فقط بـ `<whisper>...</whisper>`' } },
            { id: 'b', text: { en: 'Put `[whisper]` at the very start of the whole paragraph', ar: 'وضع `[whisper]` في بداية الفقرة كاملة' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Paired tags limit the effect cleanly to just the words inside them.',
            ar: 'الوسوم المزدوجة تقصر التأثير على الكلمات الموجودة داخلها فقط.',
          },
        },
        {
          type: 'quiz',
          id: 't6-l2-q2',
          conceptId: 'license_safety',
          prompt: {
            en: 'Is it safe to clone a famous movie actor’s voice for a publishable film or app without consent?',
            ar: 'هل يجوز استنساخ صوت ممثل مشهور دون موافقته لمشروع تنوي نشره؟',
          },
          options: [
            { id: 'a', text: { en: 'No — only clone voices you own or have explicit permission for, or design original voices', ar: 'لا — استخدم فقط أصواتاً تملكها أو لديك إذن صريح لها، أو صمّم أصواتاً أصلية' } },
            { id: 'b', text: { en: 'Yes, as long as the clip is under 10 seconds', ar: 'نعم طالما أن المقطع أقل من 10 ثوانٍ' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Voice cloning consent protects both ethics and your right to publish/monetize safely.',
            ar: 'موافقة صاحب الصوت تحمي الأخلاقيات المهنية وقدرتك على النشر بأمان.',
          },
        },
      ],
    },
    {
      id: 't6-l3',
      trackId: 'track-6',
      tier: 'advanced',
      title: { en: 'The 3-Layer Cinema Sound Mix', ar: 'مزج الطبقات الصوتية الثلاث في السينما' },
      minutes: 5,
      sourceId: 'drama_3',
      modelDate: '2026-12',
      explain: [
        {
          en: 'Never drop a dry AI voice straight onto silent video! Layer **3 simple tracks**: (1) **Dialogue** (`Drama 3`, clear foreground), (2) **Foley** (cup click, coat rustle, footsteps synced to hands/feet), (3) **Room Tone / Ambience Bed** (`-24` to `-18 dB` gentle rain, highway hum, or quiet café murmur).',
          ar: 'لا تضع الصوت الجاف فوق فيديو صامت أبداً! اجمع **3 طبقات**: (1) **الحوار**، (2) **مؤثرات الحركة Foley** (كوب، خطوات، احتكاك ملابس)، (3) **نغمة المكان Ambience** بمستوى خفيف `-24` إلى `-18 dB`.',
        },
      ],
      keyTerms: [
        { term: 'Room Tone', meaning: { en: 'Subtle ambient texture filling silent gaps between lines.', ar: 'خلفية صوتية هادئة تملأ الفراغات الصامتة بين الجمل.' } },
        { term: 'Foley', meaning: { en: 'Everyday physical contact sounds synced to action.', ar: 'الأصوات اليومية الملامسة للحركة كالخطوات والأكواب.' } },
      ],
      visualizer: 'sound-layers',
      example: {
        weakNote: { en: 'Only Track 1 (Dialogue) creates a sterile floating-podcast vibe.', ar: 'إبقاء طبقة الحوار وحدها يعطي إحساساً منفصلاً عن الصورة.' },
        strongNote: { en: 'Dialogue + Foley + soft Room Tone locks the actor physically inside the room.', ar: 'الحوار + Foley + نغمة المكان تدمج الممثل واقعياً داخل الغرفة.' },
      },
      whyItMatters: {
        en: 'Audiences forgive tiny visual glitches — they rarely forgive robotic or empty sound.',
        ar: 'يتسامح المشاهد مع خطأ بصري بسيط، لكنه نادراً ما يغفر الصوت الفارغ أو الآلي.',
      },
      shotbookTip: {
        en: 'Pair a J-Cut of your Ambience bed (`1–2s` early) across scene transitions!',
        ar: 'مدّد صوت الخلفية (Ambience) قبل اللقطة الجديدة بـ `1–2` ثانية لدمج المشاهد.',
      },
      drills: [
        {
          type: 'quiz',
          id: 't6-l3-q1',
          conceptId: 'audio_sync',
          prompt: { en: 'Which audio layer stops silent pauses between dialogue lines from sounding dead and artificial?', ar: 'أي طبقة صوتية تمنع الصمت بين الجمل من أن يبدو ميتاً ومصطنعاً؟' },
          options: [
            { id: 'a', text: { en: 'Continuous soft Room Tone / Ambience bed (-24 to -18 dB)', ar: 'نغمة المكان المستمرة الخفيفة (-24 إلى -18 dB)' } },
            { id: 'b', text: { en: 'Boosting dialogue by +12 dB', ar: 'رفع صوت الحوار +12 dB' } },
          ],
          correctId: 'a',
          explanation: { en: 'A subtle continuous ambience bed glues separate AI clips into one believable space.', ar: 'نغمة المكان المتصلة تدمج المقاطع المنفصلة داخل بيئة واحدة مقنعة.' },
        },
        {
          type: 'quiz',
          id: 't6-l3-q2',
          conceptId: 'audio_sync',
          prompt: { en: 'A soft ceramic mug click and jacket rustle when Nadia sets down her coffee belongs to which layer?', ar: 'صوت وضع الكوب واحتكاك السترة يتبع لأي طبقة صوتية؟' },
          options: [
            { id: 'a', text: { en: 'Foley', ar: 'Foley (مؤثرات الحركة القريبة)' } },
            { id: 'b', text: { en: 'Dialogue', ar: 'الحوار' } },
          ],
          correctId: 'a',
          explanation: { en: 'Foley grounds physical objects and body weight on screen.', ar: 'تمنح مؤثرات Foley وزناً وملمساً واقعياً للأجسام داخل الشاشة.' },
        },
      ],
    },
    {
      id: 't6-boss',
      trackId: 'track-6',
      tier: 'boss',
      title: { en: 'Boss: Direct a Bilingual Scene Mix', ar: 'تحدّي الإتقان: إخراج مشهد صوتي ثنائي اللغة' },
      minutes: 4,
      sourceId: 'drama_3',
      modelDate: '2026-12',
      explain: [{ en: 'Combine Drama 3 tags, consent hygiene, and the 3-layer mix into one believable dramatic beat.', ar: 'اجمع وسوم Drama 3 والأمان الأخلاقي وطبقات المزج الثلاث لإخراج لحظة درامية مقنعة.' }],
      keyTerms: [{ term: 'Attribution', meaning: { en: 'Display “Built with Fish Audio” for commercial Drama 3 projects under US$500K.', ar: 'عرض عبارة "Built with Fish Audio" للمشاريع التجارية دون 500 ألف دولار.' } }],
      visualizer: 'sound-layers',
      example: {
        weakNote: { en: 'Dry un-tagged voice + silent background.', ar: 'صوت جاف بلا وسوم مع خلفية صامتة.' },
        strongNote: { en: 'Directed emotion + breath + Foley + soft rain bed.', ar: 'شعور موجّه + نَفَس + Foley + خلفية مطر خفيفة.' },
      },
      whyItMatters: { en: 'Your dialogue scenes will now rival indie festival soundtracks.', ar: 'ستنافس مشاهدك الحوارية جودة أفلام المهرجانات المستقلة.' },
      shotbookTip: { en: 'Use the Sandbox "Drama 3 Voice" tab to draft real Arabic + English lines anytime!', ar: 'استخدم تبويب "صوت Drama 3" في المختبر لكتابة حواراتك العربية والإنجليزية.' },
      drills: [
        {
          type: 'fix_prompt',
          id: 't6-b-q1',
          conceptId: 'drama3_direction',
          instruction: { en: 'Add genuine tension to this flat line.', ar: 'أضف توتراً حقيقياً لهذا السطر المسطّح.' },
          brokenPrompt: '[normal tone] Keep the engine running. Don’t open that door yet.',
          weakChipLabel: '[normal tone]',
          options: [
            { id: 'a', text: { en: '[calm but alert, low voice] Keep the engine running. [pause] <whisper>Don’t open that door yet.</whisper>', ar: '[بهدوء حذر وصوت منخفض] أبقِ المحرك يعمل. [وقفة] <whisper>لا تفتح ذلك الباب الآن.</whisper>' } },
            { id: 'b', text: { en: '[shouting happily while laughing]', ar: '[يصرخ بفرح ويضحك]' } },
          ],
          correctId: 'a',
          fixedPromptPreview: '[calm but alert, low voice] Keep the engine running. [pause] <whisper>Don’t open that door yet.</whisper>',
          explanation: { en: 'Restrained alert calm + pause + whispered warning sells real danger.', ar: 'الهدوء الحذر والوقفة والهمس الأخير تبيع الخطر بواقعية عالية.' },
        },
        {
          type: 'quiz',
          id: 't6-b-q2',
          conceptId: 'audio_sync',
          prompt: { en: 'True studio workflow: sound + lip-sync look most cohesive when...', ar: 'في العمل الاحترافي، يكون الصوت وتزامن الشفاه أكثر إقناعاً عندما...' },
          options: [
            { id: 'a', text: { en: 'You layer Dialogue + Foley + Room Tone and bridge cuts smoothly with J/L cuts', ar: 'تجمع الحوار وFoley ونغمة المكان وتربط القطعات بـ J/L Cut' } },
            { id: 'b', text: { en: 'You strip out all ambience so every cut hits dead silence', ar: 'تحذف كل صوت محيط ليقع كل قطع في صمت تام' } },
          ],
          correctId: 'a',
          explanation: { en: 'Audio layering makes audiences forget they are watching generated clips.', ar: 'الطبقات الصوتية تُنسي المشاهد أن اللقطات مولّدة بالذكاء الاصطناعي.' },
        },
      ],
    },
  ],
};
