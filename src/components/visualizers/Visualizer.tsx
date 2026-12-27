import React from 'react';
import type { Lang, VisualizerId } from '../../types/curriculum';
import {
  CameraMoveSim,
  Continuity180Sim,
  FocalLengthSim,
  ImageCompareCard,
  LightingSim,
} from './CameraVisualizers';
import {
  AgentLoopSim,
  BlenderPassesSim,
  ComfyFlowSim,
  ModelMatrixSim,
  SettingsDialExplorer,
} from './TechVisualizers';
import { ActingLabSim, Drama3TagsSim, ReadinessKitSim, SoundLayerSim } from './ActingAudioVisualizers';

export const Visualizer: React.FC<{ id: VisualizerId; lang: Lang }> = ({ id, lang }) => {
  switch (id) {
    case 'mood-compare': return <ImageCompareCard lang={lang} mode="mood-compare" />;
    case 'camera-arri': return <ImageCompareCard lang={lang} mode="camera-arri" />;
    case 'camera-anamorphic': return <ImageCompareCard lang={lang} mode="camera-anamorphic" />;
    case 'acting-fear-image': return <ImageCompareCard lang={lang} mode="acting-fear" />;
    case 'character-sheet-img': return <ImageCompareCard lang={lang} mode="character-sheet" />;
    case 'camera-moves': return <CameraMoveSim lang={lang} />;
    case 'lighting-studio': return <LightingSim lang={lang} />;
    case 'focal-length': return <FocalLengthSim lang={lang} />;
    case 'continuity-180': return <Continuity180Sim lang={lang} />;
    case 'comfy-flow': return <ComfyFlowSim lang={lang} />;
    case 'comfy-dials': return <SettingsDialExplorer lang={lang} mode="comfy" />;
    case 'comfy-video-dials': return <SettingsDialExplorer lang={lang} mode="comfy-video" />;
    case 'blender-dials': return <SettingsDialExplorer lang={lang} mode="blender" />;
    case 'blender-passes': return <BlenderPassesSim lang={lang} />;
    case 'model-matrix': return <ModelMatrixSim lang={lang} />;
    case 'agent-loop': return <AgentLoopSim lang={lang} />;
    case 'sound-layers': return <SoundLayerSim lang={lang} />;
    case 'drama3-tags': return <Drama3TagsSim lang={lang} />;
    case 'acting-lab': return <ActingLabSim lang={lang} />;
    case 'readiness-kit': return <ReadinessKitSim lang={lang} />;
    default: return null;
  }
};
