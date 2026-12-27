import type { TrackPack } from '../../types/curriculum';
import { track1Cinematography } from './track1_cinematography';
import { track2ComfyUI } from './track2_comfyui';
import { track3Models } from './track3_models';
import { track4Blender } from './track4_blender';
import { track5Agents } from './track5_agents';
import { track6Audio } from './track6_audio';
import { track7Acting } from './track7_acting';
import { track8Preprod } from './track8_preprod';

export const ALL_TRACKS: TrackPack[] = [
  track1Cinematography,
  track2ComfyUI,
  track3Models,
  track4Blender,
  track5Agents,
  track6Audio,
  track7Acting,
  track8Preprod,
];

export const TOTAL_LESSONS = ALL_TRACKS.reduce((sum, t) => sum + t.lessons.length, 0);
