import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SKILL_ANIMATION_CONFIG = {
  DURATION: 20,
  EASE: "none",
  REPEAT: -1
};

let skillListInitialized = false;

const skillList = (currentScroll) => {
  if (skillListInitialized) return;
  
  skillListInitialized = true;
  initializeSkillAnimations();
};

const initializeSkillAnimations = () => {
  const skillContainers = gsap.utils.toArray(".skills__container");

  skillContainers.forEach((container, index) => {
    const skillItems = container.querySelectorAll(".skills__item");
    
    if (skillItems.length === 0) return;

    const listWidth = calculateListWidth(skillItems);
    const clonedItems = cloneSkillItems(skillItems, container);
    const direction = index % 2 === 0 ? -1 : 1;

    setupInitialPosition(skillItems, clonedItems, listWidth, index);
    animateSkillItems(skillItems, clonedItems, direction, listWidth);
  });
};

const calculateListWidth = (skillItems) => {
  return Array.from(skillItems).reduce((width, item) => width + item.offsetWidth, 0);
};

const cloneSkillItems = (skillItems, container) => {
  const clonedItems = Array.from(skillItems).map(item => item.cloneNode(true));
  container.append(...clonedItems);
  return clonedItems;
};

const setupInitialPosition = (skillItems, clonedItems, listWidth, index) => {
  if (index % 2 !== 0) {
    gsap.set([skillItems, clonedItems], { x: listWidth });
  }
};

const animateSkillItems = (skillItems, clonedItems, direction, listWidth) => {
  gsap.to([skillItems, clonedItems], {
    x: direction * listWidth,
    duration: SKILL_ANIMATION_CONFIG.DURATION,
    ease: SKILL_ANIMATION_CONFIG.EASE,
    repeat: SKILL_ANIMATION_CONFIG.REPEAT,
    modifiers: {
      x: gsap.utils.unitize((x) => parseFloat(x) % listWidth),
    },
  });
};

export default skillList;