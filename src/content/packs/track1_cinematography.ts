import type { TrackPack } from '../../types/curriculum';

export const track1Cinematography: TrackPack = {
  id: 'track-1',
  order: 1,
  accent: 'amber',
  iconName: 'Camera',
  version: '1.0.0',
  modelDate: '2026-12',
  status: 'active',
  title: { en: 'Cinematography, Cameras & Mood', ar: 'التصوير السينمائي والكاميرات والأجواء' },
  shortTitle: { en: 'Cinema & Mood', ar: 'الكاميرا والمزاج' },
  description: {
    en: 'ARRI, Sony CineAlta, Kodak 500T visual physics, lenses, scene mood, camera moves & continuity editing.',
    ar: 'فيزياء ARRI و Sony و Kodak 500T، العدسات، مزاج المكان، حركة الكاميرا وقواعد الاستمرارية.',
  },
  lessons: [
    {
      id: 't1-l1',
      trackId: 'track-1',
      tier: 'beginner',
      title: { en: 'Scene Mood & Location Depth', ar: 'أجواء المشهد وعمق المكان' },
      minutes: 5,
      sourceId: 'kodak_500t',
      modelDate: '2026-12',
      explain: [
        {
          en: 'A strong prompt never stops at “a man in a café.” Think like a director of photography: build mood with four layers — Time & Weather, Practical Light, Color Contrast, and Foreground/Background Depth.',
          ar: 'الأمر الاحترافي لا يتوقف عند "رجل في مقهى". فكّر كمدير تصوير وابنِ المزاج بأربع طبقات: الوقت والطقس، مصدر الضوء العملي (`practical light`)، التباين اللوني، وعمق المقدمة والخلفية.',
        },
        {
          en: 'Putting a real light inside the scene (like a warm pendant lamp or car headlights) gives the AI a physical reason to shape shadows across the actor’s face instead of bathing everything in flat white light.',
          ar: 'وضع مصدر ضوء مرئي داخل المشهد (مثل مصباح طاولة دافئ أو أضواء سيارة) يمنح النموذج سبباً منطقياً لتشكيل الظلال على وجه الممثل بدل الإضاءة البيضاء المسطحة.',
        },
      ],
      keyTerms: [
        { term: 'Practical Light', meaning: { en: 'Visible lamp, neon sign, or candle inside the scene.', ar: 'مصباح أو لافتة نيون أو شمعة مرئية داخل المشهد.' } },
        { term: 'Foreground Depth', meaning: { en: 'Soft blurred object near the lens creating 3D immersion.', ar: 'عنصر ضبابي قريب من العدسة يخلق عمقاً ثلاثي الأبعاد.' } },
      ],
      visualizer: 'mood-compare',
      example: {
        weakPrompt: 'A man sitting in a cafe at night, cinematic, 4k, realistic',
        weakNote: {
          en: 'No light direction, no color temperature, no weather, and buzzwords like “4k” cannot rescue flat composition.',
          ar: 'لا يوجد اتجاه للضوء ولا حرارة لونية ولا طقس، وكلمة "4k" لا تنقذ التكوين المسطح.',
        },
        strongPrompt: 'Medium shot of a solitary man in a late-night café booth, rain-streaked glass, warm amber tungsten pendant lamp key light on left cheek, cool blue street glow rim from window, subtle haze, blurred booth edge in foreground',
        strongNote: {
          en: 'Notice every word controls visible physics: light side, color clash (warm vs cool), air (haze), and depth layers.',
          ar: 'كل كلمة هنا تتحكم في فيزياء مرئية: جهة الضوء، صراع الدافئ والبارد، الهواء والضباب، وطبقات العمق.',
        },
      },
      whyItMatters: {
        en: 'Without lighting mood and spatial depth, even the sharpest AI video looks like a cheap webcam clip. Toggle Weak vs Strong above to see the jump.',
        ar: 'دون مزاج ضوئي وعمق مكاني يبدو الفيديو مهما كانت دقته كلقطة كاميرا مراقبة. جرّب التبديل بين "ضعيف" و"احترافي" أعلاه.',
      },
      shotbookTip: {
        en: 'Always write 1 warm practical + 1 cool ambient contrast + 1 foreground element in your Shotbook location prompt.',
        ar: 'احرص على كتابة مصدر دافئ واحد + تباين بارد واحد + عنصر أمامي في وصف المكان.',
      },
      drills: [
        {
          type: 'quiz',
          id: 't1-l1-q1',
          conceptId: 'mood_lighting',
          prompt: {
            en: 'Which change turns a flat café prompt into a moody cinema shot fastest?',
            ar: 'أي تعديل يحوّل مشهد المقهى المسطّح إلى لقطة سينمائية جذابة بأسرع شكل؟',
          },
          options: [
            { id: 'a', text: { en: 'Add “ultra 8k, masterpiece, photorealistic”', ar: 'إضافة كلمات "ultra 8k, masterpiece"' } },
            { id: 'b', text: { en: 'Specify a warm practical key light, cool window rim, rain haze, and foreground depth', ar: 'تحديد مصباح عملي دافئ وإضاءة نافذة باردة وضباب خفيف وعنصر أمامي' } },
            { id: 'c', text: { en: 'Remove the time of day so the AI chooses freely', ar: 'حذف وقت اليوم ليختار النموذج بحرية' } },
          ],
          correctId: 'b',
          explanation: {
            en: 'Named physical light sources and atmosphere tell the model exactly where shadows and reflections belong.',
            ar: 'تحديد مصادر الضوء الفعلية والأجواء يخبر النموذج أين يضع الظلال والانعكاسات بدقة.',
          },
        },
        {
          type: 'prompt_build',
          id: 't1-l1-q2',
          conceptId: 'mood_lighting',
          instruction: {
            en: 'Build a moody location prompt by selecting the 3 essential scene-mood layers (skip the fluff chip).',
            ar: 'ابنِ أمر أجواء المكان باختيار الطبقات الثلاث الأساسية (تجاهل البطاقة الضعيفة).',
          },
          chips: [
            { id: 'c1', token: 'warm amber pendant lamp key light', label: { en: 'Practical key light', ar: 'إضاءة عملية رئيسية' } },
            { id: 'c2', token: 'cool rain-streaked blue window glow', label: { en: 'Color contrast / weather', ar: 'تباين لوني وطقس' } },
            { id: 'c3', token: 'ultra realistic best quality 8k', label: { en: 'Empty buzzwords', ar: 'كلمات فارغة' } },
            { id: 'c4', token: 'blurred booth foreground, subtle haze', label: { en: 'Depth + air', ar: 'عمق وهواء' } },
          ],
          requiredIds: ['c1', 'c2', 'c4'],
          distractorIds: ['c3'],
          modelResultExample: 'Medium shot in a late-night café, warm amber pendant lamp key light, cool rain-streaked blue window glow, blurred booth foreground, subtle haze.',
          explanation: {
            en: 'Real cinema direction combines motivated light, contrasting color temperatures, and layered depth — never empty buzzwords.',
            ar: 'الإخراج الحقيقي يجمع الإضاءة المبرّرة وتباين الألوان وطبقات العمق دون الاعتماد على كلمات فارغة.',
          },
        },
        {
          type: 'fix_prompt',
          id: 't1-l1-q3',
          conceptId: 'mood_lighting',
          instruction: {
            en: 'Replace the weak lighting phrase inside this prompt.',
            ar: 'استبدل عبارة الإضاءة الضعيفة داخل هذا الأمر.',
          },
          brokenPrompt: 'Desert fuel station at night, [bright even lighting], lone woman beside her car',
          weakChipLabel: '[bright even lighting]',
          options: [
            { id: 'a', text: { en: 'overhead sodium amber pool vs deep teal twilight, dust catching distant headlights', ar: 'ضوء صوديوم كهرماني علوي مقابل شفق أزرق مخضر وغبار يضيئه كشاف بعيد' } },
            { id: 'b', text: { en: 'very nice camera lighting, sharp clear everything', ar: 'إضاءة كاميرا جميلة جداً وكل شيء واضح وحاد' } },
          ],
          correctId: 'a',
          fixedPromptPreview: 'Desert fuel station at blue hour, overhead sodium amber pool vs deep teal twilight, dust catching distant headlights, lone woman beside her car',
          explanation: {
            en: 'Sodium amber + cool twilight creates instant depth and highlights dust particles in the air.',
            ar: 'الصوديوم الكهرماني مع الشفق البارد يصنعان عمقاً فورياً ويبرزان ذرات الغبار في الهواء.',
          },
        },
      ],
    },
    {
      id: 't1-l2',
      trackId: 'track-1',
      tier: 'intermediate',
      title: { en: 'ARRI, Sony CineAlta & Kodak Physics', ar: 'فيزياء كاميرات ARRI و Sony و Kodak' },
      minutes: 6,
      sourceId: 'arri_reveal',
      modelDate: '2026-12',
      explain: [
        {
          en: 'Just typing `ARRI ALEXA 35` or `Sony VENICE 2` works unevenly across AI video models. Great directors translate camera-brand names into **visual physics** every model understands.',
          ar: 'كتابة اسم الكاميرا مثل `ARRI ALEXA 35` أو `Sony VENICE 2` وحده لا يعطي نفس النتيجة في كل النماذج. المخرج الذكي يترجم اسم الكاميرا إلى **فيزياء بصرية** يفهمها أي نموذج.',
        },
        {
          en: '**ARRI ALEXA 35 / Mini LF** (REVEAL Color Science): 17 stops, soft creamy highlight roll-off, extraordinarily natural skin tones. **Sony VENICE 2 / BURANO**: 8.6K full-frame, Dual Base ISO `800/3200`, crisp clean low-light separation. **Kodak VISION3 500T (`5219`)**: tungsten `3200K`, night shadow texture & gentle film grain; **250D (`5207`)**: daylight warmth.',
          ar: 'تتميّز `ALEXA 35 / Mini LF` بمدى 17 وقفة وتدرّج ناعم للّمعات وبشرة طبيعية جداً. وتتميّز `VENICE 2 / BURANO` بحساسية مزدوجة `800/3200` وفصل نظيف في الظلام. أما `Kodak 500T` فمناسب لليل الداخلي بحبيبات ناعمة و`250D` لضوء النهار.',
        },
      ],
      keyTerms: [
        { term: 'Highlight Roll-off', meaning: { en: 'Soft transition into bright areas without harsh white clipping.', ar: 'تلاشي اللمعات نحو الأبيض بنعومة دون احتراق حاد.' } },
        { term: 'Dual Base ISO', meaning: { en: 'Two clean light sensitivities (800/3200) for crisp night shots.', ar: 'حساسيتان نظيفتان تمنحان وضوحاً فائقاً في المشاهد الليلية.' } },
      ],
      visualizer: 'camera-arri',
      example: {
        weakPrompt: 'Shot on ARRI ALEXA 35',
        weakNote: {
          en: 'Brand-only magic word — models may ignore it or invent unrelated glossy digital sharpness.',
          ar: 'الاعتماد على الاسم فقط قد يتجاهله النموذج أو يعطيك حدة رقمية مصطنعة.',
        },
        strongPrompt: 'filmic wide dynamic range, soft creamy highlight roll-off on cheekbones, natural realistic skin pores, muted amber shadows, subtle organic 35mm tungsten 500T grain (ALEXA 35 aesthetic)',
        strongNote: {
          en: 'Works reliably on MiniMax H3, LTX-2.5, Wan 2.2, and future 2027 models because it describes the actual image science.',
          ar: 'تعمل بثبات على `MiniMax H3` و `LTX-2.5` و `Wan 2.2` لأنها تصف الخصائص الفعلية للصورة.',
        },
      },
      whyItMatters: {
        en: 'Locking one camera-physics signature in your Style Bible keeps Shot 1 and Shot 20 visually belonging to the same film.',
        ar: 'تثبيت فيزياء كاميرا واحدة في دليل الهوية البصرية يضمن أن تبدو جميع لقطات الفيلم كأنها صُوّرت بنفس الطاقم.',
      },
      shotbookTip: {
        en: 'Pick ARRI-style soft skin physics for intimate drama; Sony VENICE 2 clean low-light physics for sleek night/sci-fi.',
        ar: 'اختر نعومة ARRI للدراما القريبة، ونقاء VENICE 2 الليلي للخيال العلمي والمشاهد المظلمة.',
      },
      drills: [
        {
          type: 'quiz',
          id: 't1-l2-q1',
          conceptId: 'camera_physics',
          prompt: {
            en: 'Why should you describe “soft highlight roll-off, natural skin texture, fine grain” instead of only typing “ARRI ALEXA 35”?',
            ar: 'لماذا نكتب "تدرّج إضاءة ناعم وملمس بشرة طبيعي وحبيبات فيلم" بدل الاكتفاء باسم `ARRI ALEXA 35`؟',
          },
          options: [
            { id: 'a', text: { en: 'Different AI models translate physical visual traits far more reliably than brand names', ar: 'لأن نماذج الذكاء الاصطناعي تنفّذ الصفات البصرية الفيزيائية بدقة أعلى من أسماء العلامات وحدها' } },
            { id: 'b', text: { en: 'Because ARRI cameras only shoot black and white', ar: 'لأن كاميرات ARRI تصوّر بالأبيض والأسود فقط' } },
            { id: 'c', text: { en: 'Because mentioning cameras crashes ComfyUI', ar: 'لأن ذكر الكاميرا يوقف ComfyUI' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Describing the physics makes your Style Bible future-proof across every video model.',
            ar: 'وصف الفيزياء البصرية يجعل أسلوبك صالحاً لجميع نماذج الفيديو الحالية والقادمة.',
          },
        },
        {
          type: 'quiz',
          id: 't1-l2-q2',
          conceptId: 'camera_physics',
          prompt: {
            en: 'You are shooting a moody tungsten-lit night café interior (`3200K`). Which Kodak film stock signature fits best?',
            ar: 'تصوّر مشهداً داخلياً ليلياً بمصابيح دافئة (`3200K`). أي فيلم Kodak يناسب هذا الجو؟',
          },
          options: [
            { id: 'a', text: { en: 'Kodak VISION3 250D (daylight balanced)', ar: 'Kodak VISION3 250D (متوازن لضوء النهار)' } },
            { id: 'b', text: { en: 'Kodak VISION3 500T (tungsten low-light balanced)', ar: 'Kodak VISION3 500T (متوازن للتنجستن والإضاءة المنخفضة)' } },
            { id: 'c', text: { en: 'Kodak 50D (ultra bright outdoor sun)', ar: 'Kodak 50D (للشمس الساطعة نهاراً)' } },
          ],
          correctId: 'b',
          explanation: {
            en: '“T” stands for Tungsten (3200K) — built specifically for warm low-light interiors and rich shadow texture.',
            ar: 'الحرف T يعني Tungsten (`3200K`)، المصمم خصيصاً للإضاءة الداخلية الدافئة والمشاهد الليلية.',
          },
        },
        {
          type: 'fix_prompt',
          id: 't1-l2-q3',
          conceptId: 'camera_physics',
          instruction: {
            en: 'Upgrade this brand-only prompt for a clean sci-fi desert night scene.',
            ar: 'طوّر هذا الأمر المعتمد على اسم الكاميرا فقط لمشهد صحراوي ليلي.',
          },
          brokenPrompt: 'Desert highway at twilight, [Sony VENICE 2], lone car',
          weakChipLabel: '[Sony VENICE 2]',
          options: [
            { id: 'a', text: { en: 'clean high-latitude low-light full-frame look, crisp shadow separation, subtle horizontal anamorphic headlight flare', ar: 'مظهر إطار كامل نظيف بإضاءة منخفضة ومدى واسع وفصل ظلال واضح وتوهج أنامورفيك أفقي خفيف' } },
            { id: 'b', text: { en: 'blurry noisy phone night mode, blown white headlights', ar: 'تصوير هاتف ليلي مشوّش وأضواء محترقة' } },
          ],
          correctId: 'a',
          fixedPromptPreview: 'Desert highway at twilight, clean high-latitude low-light full-frame look, crisp shadow separation, subtle horizontal anamorphic headlight flare, lone car',
          explanation: {
            en: 'That captures the exact VENICE 2 Dual-Base-ISO low-light clarity plus theatrical anamorphic optics.',
            ar: 'هذا يترجم نقاء حساسية VENICE 2 الليلية مع طابع العدسة الأنامورفيك السينمائي.',
          },
        },
      ],
    },
    {
      id: 't1-l3',
      trackId: 'track-1',
      tier: 'advanced',
      title: { en: 'Lenses, Camera Moves & 180° Continuity', ar: 'العدسات وحركة الكاميرا وقاعدة 180°' },
      minutes: 6,
      sourceId: 'sony_venice2',
      modelDate: '2026-12',
      explain: [
        {
          en: 'Single pretty shots are easy. Turning 5-second AI clips into a believable **movie** requires matching focal length (`24mm` wide space, `50mm` natural, `85mm` emotional close-up), naming ONE intentional camera move (`slow dolly in` ≠ `zoom`), and obeying the **180° rule** so characters always face each other across cuts.',
          ar: 'توليد لقطة جميلة أمر سهل، لكن تحويل مقاطع 5 ثوانٍ إلى **فيلم متماسك** يتطلب اختيار البُعد البؤري (`24mm` واسع، `50mm` طبيعي، `85mm` عاطفي)، وحركة كاميرا واحدة واضحة (`dolly in` تختلف عن `zoom`)، واحترام قاعدة `180°`.',
        },
      ],
      keyTerms: [
        { term: 'Dolly In vs Zoom', meaning: { en: 'Dolly moves the camera physically; zoom only crops with the lens.', ar: 'الدولي يحرّك الكاميرا فعلياً؛ الزوم يقرّب الصورة بالعدسة فقط.' } },
        { term: 'J-Cut / L-Cut', meaning: { en: 'Let next-shot audio start early or linger across the cut.', ar: 'سماع صوت اللقطة التالية قبلها أو استمرار السابق بعدها لدمج المقاطع.' } },
      ],
      visualizer: 'camera-moves',
      example: {
        weakPrompt: 'camera zooms and pans and orbits fast around the table',
        weakNote: {
          en: 'Stacking multiple moves breaks physics and warps walls.',
          ar: 'جمع عدة حركات في لقطة واحدة يربك النموذج ويشوّه الجدران.',
        },
        strongPrompt: '85mm lens, shallow depth of field, slow steady dolly push-in toward Nadia’s eyes as rain streaks the window behind her',
        strongNote: {
          en: 'One lens + one smooth camera move = rock-solid cinema weight.',
          ar: 'عدسة واحدة + حركة كاميرا هادئة واحدة = ثبات سينمائي احترافي.',
        },
      },
      whyItMatters: {
        en: 'Flipping sides of the 180° line instantly confuses viewers — even if every frame looks photorealistic.',
        ar: 'كسر خط 180° يربك المشاهد فوراً حتى لو كانت كل لقطة منفردة مذهلة بصرياً.',
      },
      shotbookTip: {
        en: 'Write your camera side (e.g. “South side of booth”) in every dialogue shot row.',
        ar: 'اكتب جانب الكاميرا في كل لقطة حوار داخل دفتر اللقطات.',
      },
      drills: [
        {
          type: 'quiz',
          id: 't1-l3-q1',
          conceptId: 'editing_180',
          prompt: {
            en: 'Two characters talk across a café table. Shot A is filmed from the south side. Where should Shot B (reverse angle) stay?',
            ar: 'شخصيتان تتحدثان على طاولة. اللقطة A من الجانب الجنوبي. أين توضع الكاميرا في اللقطة العكسية B؟',
          },
          options: [
            { id: 'a', text: { en: 'Also on the south side of the imaginary line between them', ar: 'على نفس الجانب الجنوبي من الخط الوهمي بينهما' } },
            { id: 'b', text: { en: 'Directly opposite on the north side', ar: 'مقابلة مباشرة على الجانب الشمالي' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Staying on one side keeps eyelines matching naturally so they appear to look at each other.',
            ar: 'البقاء على نفس الجانب يحافظ على تطابق اتجاه النظر بين الشخصيتين.',
          },
        },
        {
          type: 'quiz',
          id: 't1-l3-q2',
          conceptId: 'camera_moves',
          prompt: {
            en: 'You want background buildings to stretch dramatically while the actor stays the same size in frame. Which move is that?',
            ar: 'تريد أن تتمدد الخلفية درامياً مع بقاء حجم الممثل ثابتاً. ما اسم هذه الحركة؟',
          },
          options: [
            { id: 'a', text: { en: 'Static tripod pan', ar: 'التفاف أفقي ثابت' } },
            { id: 'b', text: { en: 'Dolly Zoom (Vertigo effect)', ar: 'زوم الدوار (Dolly Zoom)' } },
            { id: 'c', text: { en: 'Locked-off macro', ar: 'لقطة ماكرو ثابتة' } },
          ],
          correctId: 'b',
          explanation: {
            en: 'Pulling back while zooming in (e.g., 24mm→72mm) keeps subject scale steady while transforming perspective.',
            ar: 'الرجوع بالكاميرا مع تقريب العدسة (24mm→72mm) يثبّت حجم الممثل ويغيّر المنظور.',
          },
        },
        {
          type: 'prompt_build',
          id: 't1-l3-q3',
          conceptId: 'camera_moves',
          instruction: {
            en: 'Select the cleanest combination for an intimate emotional close-up.',
            ar: 'اختر التركيبة الأنقى للقطة عاطفية قريبة.',
          },
          chips: [
            { id: 'l1', token: '85mm spherical lens, shallow DoF', label: { en: 'Portrait compression', ar: 'عزل البورتريه' } },
            { id: 'l2', token: 'slow subtle dolly in', label: { en: 'Single motivated move', ar: 'حركة واحدة مبررة' } },
            { id: 'l3', token: 'spinning crane whip pan zoom', label: { en: 'Too chaotic', ar: 'حركة فوضوية' } },
            { id: 'l4', token: 'matching right-to-left eyeline', label: { en: '180° continuity', ar: 'استمرارية النظر' } },
          ],
          requiredIds: ['l1', 'l2', 'l4'],
          distractorIds: ['l3'],
          modelResultExample: '85mm spherical lens, shallow DoF, slow subtle dolly in, matching right-to-left eyeline.',
          explanation: {
            en: 'Restraint creates emotion: 85mm isolates the eyes, slow dolly draws us in, matching eyeline glues the edit.',
            ar: 'البساطة تصنع العاطفة: عدسة 85mm تعزل العينين، والتقريب الهادئ يشدّ المشاهد، وتطابق النظر يربط المونتاج.',
          },
        },
      ],
    },
    {
      id: 't1-boss',
      trackId: 'track-1',
      tier: 'boss',
      title: { en: 'Boss: Direct the Opening Shot', ar: 'تحدّي الإتقان: أخرج اللقطة الافتتاحية' },
      minutes: 5,
      sourceId: 'arri_reveal',
      modelDate: '2026-12',
      explain: [
        {
          en: 'Time to combine scene mood, camera physics, lens selection, and continuity into one theatrical opening shot.',
          ar: 'حان وقت دمج أجواء المشهد وفيزياء الكاميرا والعدسة والاستمرارية لإخراج لقطة افتتاحية سينمائية كاملة.',
        },
      ],
      keyTerms: [
        { term: 'Anamorphic Flare', meaning: { en: 'Horizontal stretched light streak & oval bokeh.', ar: 'توهج ضوئي أفقي وتمويه بيضاوي للخلفية.' } },
      ],
      visualizer: 'camera-anamorphic',
      example: {
        weakNote: { en: 'Guessing random camera words gives inconsistent cuts.', ar: 'اختيار كلمات عشوائية يضعف تماسك الفيلم.' },
        strongNote: { en: 'Lock physics + lens + move + light contrast = studio consistency.', ar: 'تثبيت الفيزياء + العدسة + الحركة + تباين الضوء = ثبات احترافي.' },
      },
      whyItMatters: {
        en: 'Mastery here unlocks confident prompting across every model in Tracks 2 and 3.',
        ar: 'إتقان هذه الأساسيات يفتح لك التحكم الكامل في كل نماذج المسارين الثاني والثالث.',
      },
      shotbookTip: {
        en: 'Add your hero opening shot (Shot 01) into Shotbook right after clearing this Boss.',
        ar: 'أضف اللقطة الافتتاحية (01) إلى دفتر اللقطات فور اجتياز التحدي.',
      },
      drills: [
        {
          type: 'quiz',
          id: 't1-b-q1',
          conceptId: 'camera_physics',
          prompt: {
            en: 'Which combo produces the desert blue-hour theatrical look shown above?',
            ar: 'أي تركيبة تصنع مظهر الشفق الصحراوي السينمائي الموضح في الصورة أعلاه؟',
          },
          options: [
            { id: 'a', text: { en: 'Overhead sodium amber vs cool teal twilight, clean low-light sensor, subtle horizontal anamorphic flare', ar: 'ضوء صوديوم كهرماني مقابل شفق أزرق مخضر، حساسية ليلية نظيفة، وتوهج أنامورفيك أفقي خفيف' } },
            { id: 'b', text: { en: 'Harsh midday sun, overhead white fluorescent, fisheye action cam', ar: 'شمس ظهيرة قاسية وإضاءة فلورسنت بيضاء وعدسة أكشن' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Warm/cool contrast + clean night latitude + anamorphic optics define that exact frame.',
            ar: 'التباين الدافئ/البارد مع نقاء الإضاءة الليلية والأنامورفيك هو سر هذه اللقطة.',
          },
        },
        {
          type: 'quiz',
          id: 't1-b-q2',
          conceptId: 'editing_180',
          prompt: {
            en: 'You hear rain and a café door chime 1.5 seconds before cutting from the street into the café. What technique is that?',
            ar: 'تسمع صوت المطر وجرس باب المقهى قبل القطع من الشارع إلى الداخل بـ 1.5 ثانية. ماذا تُسمّى هذه التقنية؟',
          },
          options: [
            { id: 'a', text: { en: 'J-Cut', ar: 'قطع J-Cut' } },
            { id: 'b', text: { en: 'Hard Jump Cut', ar: 'قطع قافز حاد' } },
            { id: 'c', text: { en: 'Dutch Tilt', ar: 'زاوية مائلة' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Incoming audio arrives before the picture cut — like the shape of the letter J on a timeline.',
            ar: 'وصول صوت اللقطة التالية قبل صورتها يُسمى J-Cut لأنه يشبه حرف J على شريط المونتاج.',
          },
        },
        {
          type: 'prompt_build',
          id: 't1-b-q3',
          conceptId: 'mood_lighting',
          instruction: {
            en: 'Assemble a theatrical establishing prompt using all 3 strong layers (skip the amateur chip).',
            ar: 'ركّب أمراً افتتاحياً سينمائياً باختيار 3 طبقات احترافية وتجاهل البطاقة الضعيفة.',
          },
          chips: [
            { id: 'b1', token: '35mm anamorphic wide shot, oval bokeh', label: { en: 'Optics', ar: 'بصريات العدسة' } },
            { id: 'b2', token: 'soft filmic highlight roll-off, subtle 500T grain', label: { en: 'Sensor/film physics', ar: 'فيزياء المستشعر' } },
            { id: 'b3', token: 'flat white overhead office lights', label: { en: 'Flat lighting', ar: 'إضاءة مسطحة' } },
            { id: 'b4', token: 'amber practical key vs cool teal twilight, slow dolly in', label: { en: 'Mood + motion', ar: 'مزاج وحركة' } },
          ],
          requiredIds: ['b1', 'b2', 'b4'],
          distractorIds: ['b3'],
          modelResultExample: '35mm anamorphic wide shot, oval bokeh, soft filmic highlight roll-off, subtle 500T grain, amber practical key vs cool teal twilight, slow dolly in.',
          explanation: {
            en: 'That is a textbook theatrical prompt ready for MiniMax H3, LTX-2.5, or Wan 2.2.',
            ar: 'أمر سينمائي متكامل وجاهز مباشرة لـ `MiniMax H3` أو `LTX-2.5` أو `Wan 2.2`.',
          },
        },
      ],
    },
  ],
};
