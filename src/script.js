import * as THREE from "three";
import init from "./init";
import "./style.css";
import gsap from "gsap";
import SplitType from "split-type";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { loadGLRF, loadHDRI } from "./core/loader";
import { InitComposer } from "./core/effects";
import { CrystalRotate, onMouseMove, OnScrollCrystal } from "./core/animations";
import skillList from "./isScroll/list";
import aboutMe, { staticTextAnimation } from "./isScroll/about";
import Swiper from 'swiper';
import { Autoplay } from 'swiper/modules';

const { sizes, camera, scene, canvas, controls, renderer } = init();

const initSwipers = () => {
  const swiperConfig = {
    loop: true,
    speed: 15000,
    autoplay: {
      delay: 0,
      disableOnInteraction: false,
      pauseOnMouseEnter: false,
    },
    modules: [Autoplay],
    slidesPerView: 'auto',
    spaceBetween: 50,
    allowTouchMove: false,
    resistanceRatio: 0,
  };

  new Swiper('.swiper__container', {
    ...swiperConfig,
    autoplay: { ...swiperConfig.autoplay, reverseDirection: false }
  });

  new Swiper('.swiper__container2', {
    ...swiperConfig,
    autoplay: { ...swiperConfig.autoplay, reverseDirection: true }
  });
};

const initScene = async () => {
  gsap.registerPlugin(ScrollTrigger);
  
  loadHDRI("./models/fantasy/Space_21.hdr", scene);
  const crystal = await loadGLRF("./models/crystal/scene.gltf", scene);
  const { composer } = InitComposer(renderer, scene, camera);

  camera.position.set(0, 0, 0);
  camera.rotation.set(Math.PI * 2.03, -Math.PI * 2.02, -0.08);
  controls.enabled = true;

  const rotationState = {
    rotationSpeed: 0,
    lastMouseX: null,
    lastTime: null,
  };

  const clock = new THREE.Clock();
  let isScroll = false;

  const tick = () => {
    const delta = clock.getDelta();
    const currentScroll = window.scrollY;
    
    window.requestAnimationFrame(tick);
    CrystalRotate(crystal, rotationState, delta, isScroll, currentScroll);
    composer.render();
  };

  const handleScroll = () => {
    const currentScroll = window.scrollY;
    OnScrollCrystal(currentScroll, crystal, camera, rotationState, canvas);
    
    isScroll = currentScroll > 300;
    
    aboutMe(currentScroll);
    skillList(currentScroll);
    staticTextAnimation();
  };

  const handleMouseMove = (event) => {
    onMouseMove(event, rotationState, isScroll);
  };

  const handleResize = () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;

    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();

    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(window.devicePixelRatio);
    composer.render(scene, camera);
  };

  const handleReadMore = () => {
    const aboutSection = document.querySelector('.about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  tick();

  window.addEventListener("scroll", handleScroll);
  window.addEventListener("mousemove", handleMouseMove);
  window.addEventListener("resize", handleResize);

  const readMoreButton = document.querySelector('.welcome__read--1');
  if (readMoreButton) {
    readMoreButton.addEventListener('click', handleReadMore);
  }
};

initSwipers();
initScene();

