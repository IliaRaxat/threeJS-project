import * as THREE from 'three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';

const CRYSTAL_CONFIG = {
  POSITION: { x: 2, y: 5, z: -40 },
  SCALE: { x: 200, y: 200, z: 200 },
  ROTATION_Z: Math.PI / 32,
  EMISSIVE_COLOR: 0x33c9ff,
  INITIAL_INTENSITY: 0,
  ROUGHNESS: 0
};

const loaders = {
  gltf: new GLTFLoader(),
  rgbe: new RGBELoader(),
  fbx: new FBXLoader()
};

export function loadHDRI(path, scene, onLoad, onError) {
  loaders.rgbe.load(
    path,
    (texture) => {
      texture.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = texture;
      if (onLoad) onLoad(texture);
    },
    undefined,
    onError
  );
}

export function loadGLRF(path, scene) {
  return new Promise((resolve, reject) => {
    loaders.gltf.load(
      path,
      (gltf) => {
        setupCrystalModel(gltf.scene, scene);
        resolve(gltf.scene);
      },
      undefined,
      reject
    );
  });
}

export function loadFBX(modelPath, texturePath, scene) {
  return new Promise((resolve, reject) => {
    const texture = texturePath ? loadTexture(texturePath) : null;

    loaders.fbx.load(
      modelPath,
      (object) => {
        if (texture) {
          applyTextureToModel(object, texture);
        }
        scene.add(object);
        resolve(object);
      },
      undefined,
      reject
    );
  });
}

const setupCrystalModel = (model, scene) => {
  model.position.set(CRYSTAL_CONFIG.POSITION.x, CRYSTAL_CONFIG.POSITION.y, CRYSTAL_CONFIG.POSITION.z);
  model.scale.set(CRYSTAL_CONFIG.SCALE.x, CRYSTAL_CONFIG.SCALE.y, CRYSTAL_CONFIG.SCALE.z);
  model.rotation.z = CRYSTAL_CONFIG.ROTATION_Z;
  
  scene.add(model);
  addLightToModel(model, scene);
};

const addLightToModel = (model, scene) => {
  model.traverse((child) => {
    if (child.isMesh) {
      child.material = new THREE.MeshPhysicalMaterial({
        map: child.material.map,
        emissive: new THREE.Color(CRYSTAL_CONFIG.EMISSIVE_COLOR),
        emissiveIntensity: CRYSTAL_CONFIG.INITIAL_INTENSITY,
        envMap: scene.environment,
        emissiveMap: child.material.map,
        roughness: CRYSTAL_CONFIG.ROUGHNESS,
      });
    }
  });
};

const loadTexture = (texturePath) => {
  const textureLoader = new THREE.TextureLoader();
  return textureLoader.load(texturePath);
};

const applyTextureToModel = (model, texture) => {
  model.traverse((child) => {
    if (child.isMesh) {
      child.material.map = texture;
      child.material.needsUpdate = true;
    }
  });
};