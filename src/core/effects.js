import {
  EffectComposer,
  RenderPass,
  BloomEffect,
  EffectPass,
  SMAAEffect,
} from "postprocessing";

const EFFECT_CONFIG = {
  BLOOM: {
    intensity: 0.3,
    kernelSize: 2,
    luminanceThreshold: 0,
    luminanceSmoothing: 1,
    mipmapBlur: true,
  }
};

export function InitComposer(renderer, scene, camera) {
  const composer = new EffectComposer(renderer);
  
  composer.addPass(new RenderPass(scene, camera));
  
  const bloomEffect = new BloomEffect(EFFECT_CONFIG.BLOOM);
  const fxaaEffect = new SMAAEffect();
  
  composer.addPass(new EffectPass(camera, bloomEffect, fxaaEffect));

  return { composer };
}