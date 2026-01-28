const SHAKE_CONFIG = {
  DEFAULT_DURATION: 80,
  FRAME_RATE: 32,
  INTENSITY_MULTIPLIER: 0.5
};

export default function applyShake(object, intensity, duration = SHAKE_CONFIG.DEFAULT_DURATION) {
  const originalPosition = {
    x: object.position.x,
    y: object.position.y,
    z: object.position.z,
  };

  const shake = () => {
    const shakeX = (Math.random() - SHAKE_CONFIG.INTENSITY_MULTIPLIER) * intensity;
    const shakeY = (Math.random() - SHAKE_CONFIG.INTENSITY_MULTIPLIER) * intensity;
    const shakeZ = (Math.random() - SHAKE_CONFIG.INTENSITY_MULTIPLIER) * intensity;

    object.position.x = originalPosition.x + shakeX;
    object.position.y = originalPosition.y + shakeY;
    object.position.z = originalPosition.z + shakeZ;
  };

  const interval = setInterval(shake, SHAKE_CONFIG.FRAME_RATE);

  setTimeout(() => {
    clearInterval(interval);
    object.position.set(originalPosition.x, originalPosition.y, originalPosition.z);
  }, duration);
}