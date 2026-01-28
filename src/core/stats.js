import Stats from 'stats.js';
import * as dat from 'dat.gui';

const CAMERA_LIMITS = {
  POSITION: { min: -500, max: 500 },
  FOV: { min: 30, max: 120 },
  ROTATION: { min: -Math.PI, max: Math.PI }
};

export function initDebugUI(camera, crystal) {
  const gui = new dat.GUI();

  const cameraParams = {
    posX: camera.position.x,
    posY: camera.position.y,
    posZ: camera.position.z,
    fov: camera.fov,
    rotX: camera.rotation.x,
    rotY: camera.rotation.y,
    rotZ: camera.rotation.z
  };

  setupCameraControls(gui, camera, cameraParams);
  
  if (crystal) {
    setupCrystalControls(gui, crystal);
  }

  return initStats();
}

const setupCameraControls = (gui, camera, params) => {
  const cameraFolder = gui.addFolder('Camera');
  
  cameraFolder.add(params, 'posX', CAMERA_LIMITS.POSITION.min, CAMERA_LIMITS.POSITION.max)
    .onChange(value => camera.position.x = value);
  cameraFolder.add(params, 'posY', CAMERA_LIMITS.POSITION.min, CAMERA_LIMITS.POSITION.max)
    .onChange(value => camera.position.y = value);
  cameraFolder.add(params, 'posZ', CAMERA_LIMITS.POSITION.min, CAMERA_LIMITS.POSITION.max)
    .onChange(value => camera.position.z = value);
  cameraFolder.add(params, 'fov', CAMERA_LIMITS.FOV.min, CAMERA_LIMITS.FOV.max)
    .onChange(value => {
      camera.fov = value;
      camera.updateProjectionMatrix();
    });
  cameraFolder.add(params, 'rotX', CAMERA_LIMITS.ROTATION.min, CAMERA_LIMITS.ROTATION.max)
    .onChange(value => camera.rotation.x = value);
  cameraFolder.add(params, 'rotY', CAMERA_LIMITS.ROTATION.min, CAMERA_LIMITS.ROTATION.max)
    .onChange(value => camera.rotation.y = value);
  cameraFolder.add(params, 'rotZ', CAMERA_LIMITS.ROTATION.min, CAMERA_LIMITS.ROTATION.max)
    .onChange(value => camera.rotation.z = value);
};

const setupCrystalControls = (gui, crystal) => {
  const crystalFolder = gui.addFolder('Crystal');
  crystalFolder.add(crystal.rotation, 'x', CAMERA_LIMITS.ROTATION.min, CAMERA_LIMITS.ROTATION.max).name('rotX');
  crystalFolder.add(crystal.rotation, 'y', CAMERA_LIMITS.ROTATION.min, CAMERA_LIMITS.ROTATION.max).name('rotY');
  crystalFolder.add(crystal.rotation, 'z', CAMERA_LIMITS.ROTATION.min, CAMERA_LIMITS.ROTATION.max).name('rotZ');
};

const initStats = () => {
  const stats = new Stats();
  stats.showPanel(0);
  document.body.appendChild(stats.dom);
  return stats;
};