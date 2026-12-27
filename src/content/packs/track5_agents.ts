import type { TrackPack } from '../../types/curriculum';

export const track5Agents: TrackPack = {
  id: 'track-5',
  order: 5,
  accent: 'gold',
  iconName: 'Bot',
  version: '1.0.0',
  modelDate: '2026-12',
  status: 'active',
  title: { en: 'Directing with Local AI Agents', ar: 'الإخراج عبر وكلاء الذكاء الاصطناعي المحليين' },
  shortTitle: { en: 'AI Agents', ar: 'الوكلاء' },
  description: {
    en: 'Pair Qwen4 as your storyboard director with Hermes Agent, Comfy MCP, and human approval gates.',
    ar: 'اربط Qwen4 كمخرج للقطات مع وكيل Hermes وبروتوكول Comfy MCP وبوابات اعتماد بشرية.',
  },
  lessons: [
    {
      id: 't5-l1',
      trackId: 'track-5',
      tier: 'beginner',
      title: { en: 'Your Local Crew: Brain vs Hands', ar: 'فريقك المحلي: العقل مقابل اليدين' },
      minutes: 5,
      sourceId: 'comfy_mcp',
      modelDate: '2026-12',
      explain: [
        {
          en: 'An AI agent setup becomes simple when you split it into **two roles**: **Qwen4 (`35B` local)** is the *writer & storyboard director* who expands your idea into shot prompts. **ComfyUI** (and **Blender**) are the *camera crew* who actually draw pixels. **Hermes Agent** acts as the *first assistant director*, passing instructions via **Comfy MCP** or ComfyUI’s local API.',
          ar: 'يصبح نظام الوكلاء سهلاً عندما تقسّمه إلى **دورين**: `Qwen4` المحلي هو *الكاتب والمخرج المساعد* الذي يحوّل فكرتك إلى أوامر لقطات، و`ComfyUI` (و`Blender`) هما *طاقم التصوير* الذي يولّد الصورة. أما `Hermes Agent` فهو *المنسّق* الذي ينقل الأوامر عبر `Comfy MCP` أو واجهة API المحلية.',
        },
      ],
      keyTerms: [
        { term: 'Comfy MCP', meaning: { en: 'Standard connector letting agents drive ComfyUI workflows.', ar: 'وصلة قياسية تتيح للوكلاء تشغيل مخططات ComfyUI.' } },
        { term: 'API Format JSON', meaning: { en: 'Clean workflow file exported from ComfyUI for agents to call.', ar: 'ملف مخطط نظيف يصدّره ComfyUI ليستخدمه الوكيل.' } },
      ],
      visualizer: 'agent-loop',
      example: {
        weakPrompt: 'Ask an agent: “Make me a great short film!”',
        weakNote: { en: 'Too vague — burns GPU cycles generating inconsistent random shots.', ar: 'غامض جداً ويهدر وقت البطاقة في لقطات عشوائية غير متماسكة.' },
        strongPrompt: 'Input locked Character Sheet + Style Bible → Qwen4 writes 4 timed shots → Hermes runs 768p keyframes → Pause for Director approval',
        strongNote: { en: 'Structured inputs + a human review gate give you studio speed without chaos.', ar: 'المدخلات الثابتة مع بوابة اعتماد المخرج تمنحك سرعة عالية بلا فوضى.' },
      },
      whyItMatters: {
        en: 'Once you know *why* a prompt works (Track 1) and *which* dial changes skin/VRAM (Track 2), agents multiply your speed 5× instead of multiplying mistakes.',
        ar: 'عندما تفهم أساسيات الأوامر والإعدادات، يضاعف الوكيل سرعتك 5 مرات بدل مضاعفة الأخطاء.',
      },
      shotbookTip: {
        en: 'Export workflows using `Workflow → Export (API)` in ComfyUI before connecting Hermes.',
        ar: 'صدّر مخططاتك عبر `Workflow → Export (API)` قبل ربطها بـ Hermes.',
      },
      drills: [
        {
          type: 'quiz',
          id: 't5-l1-q1',
          conceptId: 'agent_roles',
          prompt: {
            en: 'In a local AI film studio, which tool acts as the standard bridge letting Hermes Agent safely drive ComfyUI workflows?',
            ar: 'في استوديو محلي، ما الجسر القياسي الذي يمكّن وكيل Hermes من تشغيل مخططات ComfyUI بأمان؟',
          },
          options: [
            { id: 'a', text: { en: 'Comfy MCP / local REST+WebSocket API', ar: 'Comfy MCP أو واجهة REST/WebSocket المحلية' } },
            { id: 'b', text: { en: 'Email attachments', ar: 'مرفقات البريد الإلكتروني' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'MCP and ComfyUI’s REST/WebSocket API (`POST /api/prompt`, `GET /api/view`) let agents submit workflows and fetch results locally.',
            ar: 'تتيح وصلة MCP وواجهة API المحلية للوكيل إرسال المخطط وجلب النتائج تلقائياً.',
          },
        },
        {
          type: 'pipeline_order',
          id: 't5-l1-p2',
          conceptId: 'agent_roles',
          instruction: {
            en: 'Order the safe local agent directing loop.',
            ar: 'رتّب حلقة عمل الوكيل المحلي الآمنة بالترتيب الصحيح.',
          },
          steps: [
            { id: 'gate', code: 'Director Approval', sub: { en: 'Approve hero keyframes', ar: 'اعتماد الإطارات الرئيسية' } },
            { id: 'qwen', code: 'Qwen4 Storyboard', sub: { en: 'Draft shot prompts', ar: 'كتابة أوامر اللقطات' } },
            { id: 'hermes', code: 'Hermes → ComfyUI', sub: { en: 'Submit draft API batch', ar: 'إرسال مسودة المخطط' } },
            { id: 'check', code: 'Inspect Outputs', sub: { en: 'Spot hands/mood errors', ar: 'فحص اليدين والمزاج' } },
          ],
          correctOrder: ['qwen', 'hermes', 'check', 'gate'],
          explanation: {
            en: 'Plan → Generate drafts → Inspect → Approve before spending heavy compute on final video.',
            ar: 'تخطيط ← توليد مسودة ← فحص ← اعتماد بشري قبل تصيير الفيديو النهائي.',
          },
        },
      ],
    },
    {
      id: 't5-l2',
      trackId: 'track-5',
      tier: 'intermediate',
      title: { en: 'Hermes Agent + comfy-cli Basics', ar: 'أساسيات Hermes Agent مع comfy-cli' },
      minutes: 6,
      sourceId: 'hermes_agent',
      modelDate: '2026-12',
      explain: [
        {
          en: 'Nous Research’s **Hermes Agent** ships an optional `official/creative/comfyui` skill using two clean layers: **`comfy-cli`** to launch/manage ComfyUI on port `8188`, and **REST/WebSocket scripts** (`POST /api/prompt`, `GET /api/view`, `/ws`) to queue jobs, monitor progress, and inspect frames.',
          ar: 'يتضمن `Hermes Agent` مهارة اختيارية هي `official/creative/comfyui` تعمل بطبقتين: `comfy-cli` لتشغيل وإدارة ComfyUI على المنفذ `8188`، وواجهة `REST/WebSocket` لإرسال المهام ومتابعة التقدّم وفحص الإطارات.',
        },
      ],
      keyTerms: [
        { term: 'comfy-cli', meaning: { en: 'Official command tool for install/launch/stop/update ComfyUI.', ar: 'الأداة الرسمية لتثبيت وتشغيل وإيقاف وتحديث ComfyUI.' } },
        { term: 'Vision Self-Check', meaning: { en: 'Agent inspects generated image before rewriting prompt.', ar: 'يفحص الوكيل الصورة الناتجة قبل تعديل الأمر.' } },
      ],
      visualizer: 'agent-loop',
      settingPresets: {
        title: { en: 'Essential Hermes + ComfyUI Commands (Reference)', ar: 'أوامر Hermes و ComfyUI الأساسية (مرجع)' },
        rows: [
          { setting: 'Enable skill', value: 'hermes skills install official/creative/comfyui', note: { en: 'Optional skill — install once.', ar: 'مهارة اختيارية تُفعَّل مرة واحدة.' } },
          { setting: 'Launch server', value: 'comfy launch --background', note: { en: 'Starts local ComfyUI on :8188.', ar: 'يشغّل الخادم المحلي على المنفذ 8188.' } },
          { setting: 'Export graph', value: 'Workflow → Export (API)', note: { en: 'Editor JSON fails — always export API JSON.', ar: 'صدّر دائماً بصيغة API وليس صيغة المحرر.' } },
        ],
      },
      example: {
        weakNote: { en: 'Feeding a raw community editor JSON straight into an agent script.', ar: 'تمرير ملف المحرر العادي مباشرة لسكربت الوكيل.' },
        strongNote: { en: 'Open in ComfyUI first, confirm it runs cleanly once, then `Export (API)` for Hermes.', ar: 'اختبره مرة داخل ComfyUI ثم صدّره بصيغة API ليعمل مع Hermes بسلاسة.' },
      },
      whyItMatters: {
        en: 'Remember: the ComfyUI skill handles **generation**, not full timeline editing — pair it with DaVinci Resolve or FFmpeg for cuts and mixing.',
        ar: 'تذكّر: مهارة ComfyUI تتولى **التوليد** لا المونتاج الكامل؛ استخدم DaVinci Resolve أو FFmpeg للقص ومزج الصوت.',
      },
      shotbookTip: {
        en: 'Verify a workflow manually once in ComfyUI before asking Hermes to batch 10 variations.',
        ar: 'اختبر أي مخطط يدوياً مرة واحدة قبل أن تطلب من Hermes توليد 10 نسخ.',
      },
      drills: [
        {
          type: 'quiz',
          id: 't5-l2-q1',
          conceptId: 'agent_api',
          prompt: {
            en: 'You downloaded a workflow JSON from a forum and want Hermes Agent to run it. What must you do first?',
            ar: 'حمّلت ملف مخطط من منتدى وتريد من Hermes تشغيله. ماذا تفعل أولاً؟',
          },
          options: [
            { id: 'a', text: { en: 'Load it in ComfyUI, verify nodes work, then choose Workflow → Export (API)', ar: 'افتحه في ComfyUI وتأكد من عمله ثم صدّره عبر Export (API)' } },
            { id: 'b', text: { en: 'Rename the file extension to .mp4', ar: 'تغيير امتداد الملف إلى .mp4' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Community workflows are editor format; Hermes needs API format JSON.',
            ar: 'مخططات المجتمع تأتي بصيغة المحرر، والوكيل يحتاج صيغة API.',
          },
        },
        {
          type: 'quiz',
          id: 't5-l2-q2',
          conceptId: 'agent_api',
          prompt: {
            en: 'On a laptop running both Qwen4 (`35B`) and a video model, why should Hermes run generation in phases?',
            ar: 'على حاسوب يشغّل `Qwen4` ونموذج فيديو، لماذا يُفضّل تشغيل الوكيل على مراحل؟',
          },
          options: [
            { id: 'a', text: { en: 'So the LLM writes all prompts first, unloads memory if needed, then ComfyUI gets full GPU bandwidth', ar: 'ليكتب نموذج اللغة كل الأوامر أولاً ثم تُتاح الذاكرة بالكامل لـ ComfyUI' } },
            { id: 'b', text: { en: 'Because text prompts expire after 5 seconds', ar: 'لأن الأوامر النصية تنتهي صلاحيتها بعد 5 ثوانٍ' } },
          ],
          correctId: 'a',
          explanation: {
            en: 'Phased execution keeps memory clean and prevents OOM crashes on local workstations.',
            ar: 'التنفيذ على مراحل يمنع ازدحام الذاكرة وانهيار التوليد محلياً.',
          },
        },
      ],
    },
    {
      id: 't5-l3',
      trackId: 'track-5',
      tier: 'advanced',
      title: { en: 'Human-in-the-Loop Quality Gates', ar: 'بوابات الاعتماد البشري (ضبط الجودة)' },
      minutes: 5,
      sourceId: 'hermes_agent',
      modelDate: '2026-12',
      explain: [
        {
          en: 'Never let an agent autonomously render a whole 16-shot movie overnight without checkpoints! Add **3 stop-and-approve gates**: Gate 1 — **Script & Style Bible**; Gate 2 — **Still Keyframes** (cheap & fast!); Gate 3 — **Audio timing + 5s video drafts**. Only then batch upscaling.',
          ar: 'لا تترك الوكيل يولّد فيلماً كاملاً دون مراجعة! ضع **3 بوابات توقّف**: البوابة 1 (**النص ودليل الهوية**)، البوابة 2 (**الإطارات الثابتة** الرخيصة والسريعة)، البوابة 3 (**توقيت الصوت ومسودات 5 ثوانٍ**)، وبعدها فقط الترفيع النهائي.',
        },
      ],
      keyTerms: [
        { term: 'Max Retry Cap', meaning: { en: 'Stop after 3 failed attempts so the agent doesn’t loop forever.', ar: 'إيقاف المحاولات التلقائية بعد 3 مرات لتجنّب الدوران اللانهائي.' } },
      ],
      visualizer: 'agent-loop',
      example: {
        weakNote: { en: 'Unlimited autonomous retries generating 200 bad video clips.', ar: 'ترك الوكيل يعيد المحاولة بلا حد فينتج 200 لقطة فاشلة.' },
        strongNote: { en: 'Approve 10 stills in 3 minutes → animate only winners → cap retries at 3.', ar: 'اعتمد 10 صور ثابتة خلال 3 دقائق ← حرّك الفائزة فقط ← سقف 3 محاولات.' },
      },
      whyItMatters: {
        en: 'Taste is the director’s superpower. Agents handle repetition; you guard emotion and continuity.',
        ar: 'الذوق هو قوة المخرج الحقيقية: الوكيل يتولى التكرار وأنت تحرس العاطفة والاستمرارية.',
      },
      shotbookTip: {
        en: 'Paste your Style Bible “Avoid List” into Qwen4’s system prompt so it never drifts.',
        ar: 'أضف قائمة الممنوعات البصرية إلى تعليمات `Qwen4` ليحافظ على اتساق الفيلم.',
      },
      drills: [
        {
          type: 'quiz',
          id: 't5-l3-q1',
          conceptId: 'agent_gates',
          prompt: { en: 'Where does a human approval gate save the MOST GPU time?', ar: 'أين توفّر بوابة الاعتماد البشري أكبر قدر من وقت البطاقة؟' },
          options: [
            { id: 'a', text: { en: 'Approving still keyframes BEFORE animating video clips', ar: 'اعتماد الصور الثابتة قبل تحريكها إلى فيديو' } },
            { id: 'b', text: { en: 'Only after 4K upscaling and final export', ar: 'فقط بعد التصدير النهائي بدقة 4K' } },
          ],
          correctId: 'a',
          explanation: { en: 'Still images take seconds; video takes minutes. Fix framing and faces while it’s cheap!', ar: 'الصور تستغرق ثوانٍ والفيديو دقائق؛ صحّح التكوين والوجوه في المرحلة الرخيصة.' },
        },
        {
          type: 'quiz',
          id: 't5-l3-q2',
          conceptId: 'agent_gates',
          prompt: { en: 'What is a smart retry cap for an autonomous Hermes refinement loop?', ar: 'ما أفضل سقف لمحاولات التحسين التلقائي لدى Hermes؟' },
          options: [
            { id: 'a', text: { en: '2–3 tries, then pause for the director', ar: '2–3 محاولات ثم التوقف لمراجعة المخرج' } },
            { id: 'b', text: { en: 'Unlimited retries overnight', ar: 'محاولات غير محدودة طوال الليل' } },
          ],
          correctId: 'a',
          explanation: { en: 'If 3 iterations fail, the underlying prompt, seed, or reference image usually needs a human fix.', ar: 'إن فشلت 3 محاولات فالمشكلة غالباً في الفكرة أو المرجع وتحتاج قراراً بشرياً.' },
        },
      ],
    },
    {
      id: 't5-boss',
      trackId: 'track-5',
      tier: 'boss',
      title: { en: 'Boss: Direct a 4-Shot Agent Batch', ar: 'تحدّي الإتقان: إدارة دفعة من 4 لقطات عبر الوكيل' },
      minutes: 4,
      sourceId: 'comfy_mcp',
      modelDate: '2026-12',
      explain: [{ en: 'Write clean delegation rules so Qwen4 + Hermes behave like a disciplined assistant director.', ar: 'ضع قواعد تفويض واضحة ليعمل Qwen4 و Hermes كمساعد إخراج منضبط.' }],
      keyTerms: [{ term: 'Brief Template', meaning: { en: 'Reusable JSON/checklist defining camera, mood, model, and retry limit.', ar: 'قالب ثابت يحدد الكاميرا والمزاج والنموذج وسقف المحاولات.' } }],
      visualizer: 'agent-loop',
      example: {
        weakNote: { en: 'Delegating taste to the agent without constraints.', ar: 'تفويض الذوق الفني للوكيل بدون قيود.' },
        strongNote: { en: 'Brief + API workflow + Gate 2 stills check + 3-try cap.', ar: 'موجز محكم + مخطط API + اعتماد الصور + سقف 3 محاولات.' },
      },
      whyItMatters: { en: 'That is how one solo creator runs a miniature studio calmly on a single machine.', ar: 'هكذا يدير مخرج مستقل استوديو متكاملاً بهدوء على جهاز واحد.' },
      shotbookTip: { en: 'Save your best Shotbook prompt block as your future Qwen4 agent brief!', ar: 'احفظ أفضل وصف في دفتر اللقطات ليكون قالب موجز لـ Qwen4.' },
      drills: [
        {
          type: 'fix_prompt',
          id: 't5-b-q1',
          conceptId: 'agent_gates',
          instruction: { en: 'Upgrade this vague agent instruction into a disciplined director brief.', ar: 'طوّر هذا التكليف الغامض للوكيل إلى موجز إخراجي منضبط.' },
          brokenPrompt: '[Generate my whole café movie right now in 4K]',
          weakChipLabel: '[Generate my whole café movie right now in 4K]',
          options: [
            { id: 'a', text: { en: 'Use café Style Bible JSON → generate 4 still keyframes at 768p → max 3 retries → pause for approval', ar: 'استخدم دليل المقهى ← ولّد 4 إطارات ثابتة 768p ← سقف 3 محاولات ← توقف للاعتماد' } },
            { id: 'b', text: { en: 'Ignore character sheets and run 50 random videos', ar: 'تجاهل ورقة الشخصية وشغّل 50 فيديو عشوائياً' } },
          ],
          correctId: 'a',
          fixedPromptPreview: 'Use café Style Bible JSON → generate 4 still keyframes at 768p → max 3 retries → pause for director approval',
          explanation: { en: 'Disciplined briefs keep solo automation fast, consistent, and affordable.', ar: 'الموجز المنضبط يحافظ على السرعة والاتساق وتكلفة منخفضة.' },
        },
        {
          type: 'quiz',
          id: 't5-b-q2',
          conceptId: 'agent_api',
          prompt: { en: 'Which software handles final timeline cuts, J/L cuts, and audio ducking after ComfyUI generates clips?', ar: 'أي أداة تتولى المونتاج النهائي وقطعات J/L وموازنة الصوت بعد توليد المقاطع؟' },
          options: [
            { id: 'a', text: { en: 'A dedicated editor like DaVinci Resolve (or FFmpeg for simple cuts)', ar: 'برنامج مونتاج مثل DaVinci Resolve (أو FFmpeg للقص البسيط)' } },
            { id: 'b', text: { en: 'The Load Checkpoint node', ar: 'عقدة Load Checkpoint' } },
          ],
          correctId: 'a',
          explanation: { en: 'Right tool for the job: ComfyUI generates shots; DaVinci Resolve crafts the edit & mix.', ar: 'ComfyUI يولّد اللقطات وDaVinci Resolve يصنع المونتاج والمزج النهائي.' },
        },
      ],
    },
  ],
};
