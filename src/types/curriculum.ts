export type Lang = 'en' | 'ar';
export type LevelTier = 'beginner' | 'intermediate' | 'advanced' | 'boss';

export interface BiText {
  en: string;
  ar: string;
}

export interface TokenChip {
  id: string;
  /** Prompt token kept in English (or native script where appropriate for Drama 3) */
  token: string;
  /** Plain-English / Arabic meaning underneath */
  label: BiText;
}

export interface SourceRef {
  id: string;
  title: string;
  publisher: string;
  url: string;
  category: 'camera' | 'comfyui' | 'model' | 'blender' | 'agent' | 'audio' | 'acting' | 'rights';
  verifiedDate: string;
  summary: BiText;
}

export interface SettingDialItem {
  id: string;
  name: string;
  recommended: string;
  range: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  unit?: string;
  whatItDoes: BiText;
  tooLow: BiText;
  tooHigh: BiText;
}

export interface ExampleBlock {
  weakPrompt?: string;
  weakNote: BiText;
  strongPrompt?: string;
  strongNote: BiText;
  /** Optional film scenario injection hint */
  arabicPromptExample?: string;
}

export type VisualizerId =
  | 'mood-compare'
  | 'camera-arri'
  | 'camera-anamorphic'
  | 'camera-moves'
  | 'lighting-studio'
  | 'focal-length'
  | 'continuity-180'
  | 'comfy-flow'
  | 'comfy-dials'
  | 'comfy-video-dials'
  | 'model-matrix'
  | 'blender-dials'
  | 'blender-passes'
  | 'agent-loop'
  | 'sound-layers'
  | 'drama3-tags'
  | 'acting-fear-image'
  | 'acting-lab'
  | 'character-sheet-img'
  | 'readiness-kit';

export interface QuizOption {
  id: string;
  text: BiText;
  ltrCode?: string;
}

export interface QuizDrill {
  type: 'quiz';
  id: string;
  conceptId: string;
  prompt: BiText;
  codeHint?: string;
  options: QuizOption[];
  correctId: string;
  explanation: BiText;
}

export interface PromptBuildDrill {
  type: 'prompt_build';
  id: string;
  conceptId: string;
  instruction: BiText;
  chips: TokenChip[];
  /** Valid token IDs that must all be included (in any order unless ordered=true) */
  requiredIds: string[];
  ordered?: boolean;
  /** Optional distracting/weak chip IDs that trigger a coaching explanation if picked */
  distractorIds: string[];
  modelResultExample: string;
  explanation: BiText;
}

export interface FixPromptDrill {
  type: 'fix_prompt';
  id: string;
  conceptId: string;
  instruction: BiText;
  brokenPrompt: string;
  weakChipLabel: string;
  options: QuizOption[];
  correctId: string;
  fixedPromptPreview: string;
  explanation: BiText;
}

export interface PipelineOrderDrill {
  type: 'pipeline_order';
  id: string;
  conceptId: string;
  instruction: BiText;
  steps: { id: string; code: string; sub: BiText }[];
  correctOrder: string[];
  explanation: BiText;
}

export type Drill = QuizDrill | PromptBuildDrill | FixPromptDrill | PipelineOrderDrill;

export interface Lesson {
  id: string;
  trackId: string;
  tier: LevelTier;
  title: BiText;
  minutes: number;
  sourceId: string;
  modelDate: string;
  /** Step 1: Explain before starting */
  explain: BiText[];
  keyTerms: { term: string; meaning: BiText }[];
  /** Step 2: Examples + visual comparison/simulator */
  visualizer: VisualizerId;
  example: ExampleBlock;
  /** Optional exact setting preset cards inside ComfyUI / Blender lessons */
  settingPresets?: {
    title: BiText;
    rows: { setting: string; value: string; note: BiText }[];
  };
  /** Step 3: Why it matters */
  whyItMatters: BiText;
  /** Shotbook tip added when completing this lesson */
  shotbookTip: BiText;
  /** Step 4: Interactive drills */
  drills: Drill[];
}

export interface TrackPack {
  id: string;
  order: number;
  accent: 'amber' | 'teal' | 'sky' | 'emerald' | 'rose' | 'gold';
  iconName: string;
  version: string;
  modelDate: string;
  status: 'active' | 'updated' | 'preview';
  title: BiText;
  shortTitle: BiText;
  description: BiText;
  lessons: Lesson[];
}

export interface FilmScenario {
  id: string;
  title: BiText;
  logline: BiText;
  mood: BiText;
  cameraLook: string;
  lightingMode: string;
  heroName: string;
  locationName: BiText;
  sampleLineEn: string;
  sampleLineAr: string;
  accentImage: string;
}

export interface GlossaryEntry {
  id: string;
  term: string;
  arTerm: string;
  category: 'camera' | 'comfyui' | 'model' | 'blender' | 'agent' | 'audio' | 'acting' | 'preprod';
  plain: BiText;
  analogy: BiText;
}

export interface DoctorCase {
  id: string;
  conceptId: string;
  symptomTitle: BiText;
  area: 'comfyui' | 'video' | 'acting' | 'audio' | 'continuity' | 'vram';
  description: BiText;
  clues: string[];
  options: QuizOption[];
  correctId: string;
  prescription: BiText;
}

export interface ShotEntry {
  id: string;
  title: string;
  camera: string;
  mood: string;
  actingCue: string;
  dialogue: string;
  targetModel: string;
  done: boolean;
}

export interface ReadinessItem {
  id: string;
  done: boolean;
}

export interface AppState {
  schemaVersion: number;
  lang: Lang;
  onboarded: boolean;
  dailyGoalMinutes: number;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  scenarioId: string;
  customFilm: {
    title: string;
    genre: string;
    heroName: string;
    location: string;
  };
  xp: number;
  todayXp: number;
  lastActiveDate: string;
  streak: number;
  hearts: number;
  completedLessons: string[];
  perfectLessons: string[];
  unlockedByTestOut: string[];
  solvedDoctorCases: string[];
  weakConcepts: Record<string, { misses: number; hits: number; lastSeen: number }>;
  reviewedCards: Record<string, number>;
  shotbook: {
    characterNotes: string;
    locationNotes: string;
    lightingMode: string;
    styleBibleNotes: string;
    shots: ShotEntry[];
    readiness: Record<string, boolean>;
  };
}
