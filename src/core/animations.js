import gsap from "gsap";

const CRYSTAL_CONSTANTS = {
  BASE_ROTATION_SPEED: 0.001,
  DAMPING_FACTOR: 0.99,
  ROTATION_ANGLE: Math.PI / 32,
  MIN_INTENSITY: 0.5,
  MAX_INTENSITY: 30,
  MOUSE_SENSITIVITY: 0.0003,
  MAX_ROTATION_SPEED: 10,
  SCROLL_THRESHOLD: 300,
  ANIMATION_DURATION: 0.5
};

export const CrystalRotate = (crystal, rotationState, delta, isScroll, currentScroll) => {
  if (!crystal) return;

  crystal.rotation.y += rotationState.rotationSpeed * delta;
  
  if (rotationState.rotationSpeed < 1) {
    crystal.rotation.y += CRYSTAL_CONSTANTS.BASE_ROTATION_SPEED * Math.max(1, currentScroll / 3);
  }

  rotationState.rotationSpeed *= CRYSTAL_CONSTANTS.DAMPING_FACTOR;
  crystal.rotation.x = CRYSTAL_CONSTANTS.ROTATION_ANGLE;

  crystal.traverse((child) => {
    if (child.isMesh && child.material && !isScroll) {
      let intensity = Math.abs(rotationState.rotationSpeed) / 2;
      intensity = Math.max(intensity, CRYSTAL_CONSTANTS.MIN_INTENSITY);
      intensity = Math.min(intensity, CRYSTAL_CONSTANTS.MAX_INTENSITY);
      child.material.emissiveIntensity = intensity;
    }
  });
};

export function onMouseMove(event, rotationState, isScroll) {
  const currentTime = performance.now();

  if (rotationState.lastMouseX !== null && rotationState.lastTime !== null && !isScroll) {
    const deltaTime = (currentTime - rotationState.lastTime) / 1000;
    const deltaX = event.clientX - rotationState.lastMouseX;
    const speed = deltaX / deltaTime;

    rotationState.rotationSpeed += speed * CRYSTAL_CONSTANTS.MOUSE_SENSITIVITY;
    rotationState.rotationSpeed = Math.max(
      -CRYSTAL_CONSTANTS.MAX_ROTATION_SPEED,
      Math.min(rotationState.rotationSpeed, CRYSTAL_CONSTANTS.MAX_ROTATION_SPEED)
    );
  }

  rotationState.lastMouseX = event.clientX;
  rotationState.lastTime = currentTime;
}

const state = { value: 0 };
let tween;
let tl = gsap.timeline();

const planeBG = document.querySelector(".change__bg__color--plane");
const aboutSection = document.querySelector(".about");
const aboutTextBox = document.querySelector(".about__text__box");

export const OnScrollCrystal = (currentScroll, crystal, camera, rotationState, canvas) => {
  if (tween) tween.kill();
  
  tween = gsap.to(state, {
    value: currentScroll,
    duration: CRYSTAL_CONSTANTS.ANIMATION_DURATION,
    ease: "power2.out",
    onUpdate: () => {
      updateCrystalPosition(crystal, state.value);
      updateCameraFOV(camera, state.value);
      updateMaterialProperties(crystal, rotationState, state.value);
      updateBackgroundEffects(planeBG, state.value);
      updateSectionVisibility(canvas, aboutSection, aboutTextBox, state.value, tl);
    },
  });
};

const updateCrystalPosition = (crystal, scrollValue) => {
  const crystalRotation = CRYSTAL_CONSTANTS.ROTATION_ANGLE;
  const crystalY = 5;
  
  crystal.position.y = crystalY - scrollValue / 250;
  crystal.rotation.z = crystalRotation + scrollValue / 500;
  crystal.position.z = scrollValue / 50 - 40;
};

const updateCameraFOV = (camera, scrollValue) => {
  camera.fov = 50 - scrollValue / 20;
  camera.updateProjectionMatrix();
};

const updateMaterialProperties = (crystal, rotationState, scrollValue) => {
  crystal.traverse((child) => {
    if (child.isMesh && child.material) {
      let intensity = Math.abs(rotationState.rotationSpeed) / 2;
      intensity = Math.max(intensity, CRYSTAL_CONSTANTS.MIN_INTENSITY);
      intensity = Math.min(intensity, CRYSTAL_CONSTANTS.MAX_INTENSITY);
      
      child.material.emissiveIntensity = intensity * Math.pow(scrollValue / 300, 3);
      child.material.roughness = (intensity * scrollValue) / 800;
    }
  });
};

const updateBackgroundEffects = (planeBG, scrollValue) => {
  planeBG.style.backgroundColor = "#fff";
  
  if (scrollValue > 650) {
    planeBG.style.opacity = Math.pow((scrollValue - 650) / 600, 3);
  } else {
    planeBG.style.opacity = 0;
  }
};

const updateSectionVisibility = (canvas, aboutSection, aboutTextBox, scrollValue, timeline) => {
  if (scrollValue > 1350) {
    planeBG.style.opacity = 0;
    canvas.style.display = "none";
    aboutSection.style.opacity = 1;

    if (!timeline.isActive()) {
      timeline.to(".char", {
        y: 0,
        stagger: 0.05,
        duration: 0.1,
      });
      aboutTextBox.classList.add("animate__width");
    } else {
      timeline.play();
    }
  } else {
    canvas.style.display = "block";
    aboutSection.style.opacity = 0;
  }
};