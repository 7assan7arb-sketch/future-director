export const APP_CONFIG = {
  /** Single source of truth: rename here to rebrand the entire app */
  brandName: {
    en: 'FutureDirector',
    ar: 'مخرج المستقبل',
  },
  tagline: {
    en: 'Interactive AI Film Studio Trainer',
    ar: 'مدرّب استوديو السينما بالذكاء الاصطناعي',
  },
  version: '1.0.0',
  schemaVersion: 1,
  storageKey: 'futuredirector_state_v1',
  maxHearts: 5,
  refillQuizLength: 3,
  dailyGoalOptions: [
    { minutes: 5, xp: 30, label: { en: 'Casual', ar: 'خفيف' } },
    { minutes: 10, xp: 60, label: { en: 'Regular', ar: 'منتظم' } },
    { minutes: 20, xp: 120, label: { en: 'Director', ar: 'مخرج' } },
  ],
  defaultDailyMinutes: 10,
  xpRewards: {
    lesson: 25,
    boss: 50,
    testOut: 40,
    perfectBonus: 10,
    doctorCase: 15,
    flashcardReview: 5,
  },
} as const;
