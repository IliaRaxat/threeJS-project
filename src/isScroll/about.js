import gsap from "gsap";
import SplitType from "split-type";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ANIMATION_CONFIG = {
  DURATION: 4,
  SCALE: 1.8,
  EASE: "power3.out",
  RANDOM_RANGE: {
    X: { min: -700, max: 700 },
    Y: { min: -500, max: 500 },
    ROTATION: { min: -360, max: 360 }
  },
  STATIC_TEXT: {
    X: { min: -150, max: 150 },
    Y: { min: -100, max: 100 },
    ROTATION: { min: -45, max: 45 },
    DURATION: 1.5,
    REPEAT_DELAY: { min: 0.3, max: 1.5 }
  }
};

let aboutMeInitialized = false;
let staticTextInitialized = false;

export default function aboutMe(currentScroll) {
  if (aboutMeInitialized) return;
  
  aboutMeInitialized = true;
  initializeAboutMeAnimation();
}

export const staticTextAnimation = () => {
  if (staticTextInitialized) return;
  
  staticTextInitialized = true;
  initializeStaticTextAnimation();
};

const initializeAboutMeAnimation = () => {
  const timeline = gsap.timeline();
  const splitText = new SplitType(".random__text", { type: "words,chars" });
  const words = splitText.words;

  const initialValues = words.map(() => ({
    x: gsap.utils.random(ANIMATION_CONFIG.RANDOM_RANGE.X.min, ANIMATION_CONFIG.RANDOM_RANGE.X.max),
    y: gsap.utils.random(ANIMATION_CONFIG.RANDOM_RANGE.Y.min, ANIMATION_CONFIG.RANDOM_RANGE.Y.max),
    rotation: gsap.utils.random(ANIMATION_CONFIG.RANDOM_RANGE.ROTATION.min, ANIMATION_CONFIG.RANDOM_RANGE.ROTATION.max),
  }));

  timeline.from(splitText.words, {
    duration: ANIMATION_CONFIG.DURATION,
    scale: ANIMATION_CONFIG.SCALE,
    x: (index) => initialValues[index].x,
    rotation: (index) => initialValues[index].rotation,
    ease: ANIMATION_CONFIG.EASE,
  });
};

const initializeStaticTextAnimation = () => {
  const split = new SplitType(".static-text", { types: "words,chars" });

  gsap.set(split.words, {
    x: () => gsap.utils.random(ANIMATION_CONFIG.STATIC_TEXT.X.min, ANIMATION_CONFIG.STATIC_TEXT.X.max),
    y: () => gsap.utils.random(ANIMATION_CONFIG.STATIC_TEXT.Y.min, ANIMATION_CONFIG.STATIC_TEXT.Y.max),
    rotation: () => gsap.utils.random(ANIMATION_CONFIG.STATIC_TEXT.ROTATION.min, ANIMATION_CONFIG.STATIC_TEXT.ROTATION.max),
    opacity: 0,
  });

  split.words.forEach((word) => {
    gsap.to(word, {
      opacity: 1,
      duration: ANIMATION_CONFIG.STATIC_TEXT.DURATION,
      repeat: -1,
      yoyo: true,
      repeatDelay: gsap.utils.random(ANIMATION_CONFIG.STATIC_TEXT.REPEAT_DELAY.min, ANIMATION_CONFIG.STATIC_TEXT.REPEAT_DELAY.max),
      ease: "sine.inOut",
    });
  });
};