import type { FilmScenario } from '../types/curriculum';

export const SCENARIOS: FilmScenario[] = [
  {
    id: 'cafe',
    title: { en: 'Late-Night Café Encounter', ar: 'لقاء المقهى المتأخر' },
    logline: {
      en: 'At 2 AM during a rainstorm, a courier slides a sealed envelope across a dim booth and disappears before the waiter returns.',
      ar: 'عند الساعة الثانية فجراً وسط المطر، يضع ساعٍ مظروفاً مختوماً على طاولة مقهى خافت ثم يختفي قبل عودة النادل.',
    },
    mood: { en: 'Warm tungsten vs. rainy blue window, quiet tension', ar: 'تنجستن دافئ مقابل نافذة مطر زرقاء، توتر هادئ' },
    cameraLook: 'Super 35 filmic soft highlight roll-off, natural skin tones, gentle 500T grain',
    lightingMode: 'Night Practical (Amber 2800K key + Cool rain 6000K rim)',
    heroName: 'Nadia',
    locationName: { en: 'Corner Rainy Café Booth', ar: 'ركن مقهى ليلي ممطر' },
    sampleLineEn: '[quiet, uneasy, slight breath] Did anyone follow you past the corner window?',
    sampleLineAr: '[بهمس متوتر، ونَفَس متقطّع] هل تبعك أحدٌ من خلف نافذة الزاوية؟',
    accentImage: './assets/mood-strong.webp',
  },
  {
    id: 'desert',
    title: { en: 'Desert Highway Outpost', ar: 'محطة طريق الصحراء' },
    logline: {
      en: 'At blue hour, a lone driver spots headlights stalling behind her at an empty retro-futuristic fuel station miles from any signal.',
      ar: 'عند ساعة الشفق الأزرق، تلاحظ سائقةٌ وحيدةٌ أضواء سيارة تتوقف خلفها في محطة وقود نائية بلا أي تغطية.',
    },
    mood: { en: 'Vast stillness, sodium amber vs. deep teal dusk, dust haze', ar: 'سكون واسع، كهرماني صوديوم مقابل شفق أزرق مخضر وغبار خفيف' },
    cameraLook: 'Large-format clean low-light sensor look, subtle horizontal anamorphic flare, oval bokeh',
    lightingMode: 'Blue Hour Twilight (Sodium overhead + Car headlight rim)',
    heroName: 'Tariq',
    locationName: { en: 'Abandoned Desert Fuel Stop', ar: 'محطة وقود صحراوية مهجورة' },
    sampleLineEn: '[calm but alert, pausing] Keep the engine running. Don’t open that door yet.',
    sampleLineAr: '[بهدوء حذر مع وقفة] أبقِ المحرك يعمل. لا تفتح ذلك الباب الآن.',
    accentImage: './assets/camera-anamorphic.webp',
  },
  {
    id: 'hallway',
    title: { en: 'Hallway Evidence Drop', ar: 'مواجهة الممر الضيق' },
    logline: {
      en: 'Under one flickering corridor bulb, an investigator hears footsteps around the corner and has ten seconds to decide whether to knock.',
      ar: 'تحت مصباح ممر خافت، يسمع محققٌ خطواتٍ خلف الزاوية وأمامه عشر ثوانٍ فقط ليقرر إن كان سيطرق الباب.',
    },
    mood: { en: 'Claustrophobic concrete, harsh overhead pool, raw breath', ar: 'خرسانة خانقة، بقعة ضوء علوية، توتر وأنفاس مسموعة' },
    cameraLook: 'Tungsten 3200K rich shadow grain, soft halation on bulb, tight 50mm–85mm portrait compression',
    lightingMode: 'Dim Corridor Practical (Single overhead warm pool)',
    heroName: 'Karim',
    locationName: { en: 'Narrow Concrete Apartment Hallway', ar: 'ممر شقق خرساني ضيق' },
    sampleLineEn: '[barely above a whisper, tense] Wait... <whisper>did you hear that lock turn?</whisper>',
    sampleLineAr: '[يكاد يُسمع، بتوتر شديد] انتظر... <whisper>هل سمعت صوت القفل يدور؟</whisper>',
    accentImage: './assets/acting-fear-eyes.webp',
  },
];
