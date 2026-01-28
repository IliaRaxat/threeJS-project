# Three.js Crystal Portfolio

Interactive 3D portfolio website built with Three.js featuring a crystal model with dynamic animations and scroll-based interactions.

## Features

- **Interactive 3D Crystal**: Mouse-controlled rotation with physics-based momentum
- **Scroll Animations**: Dynamic camera movements and material property changes
- **Text Animations**: GSAP-powered text splitting and animation effects
- **Skill Carousel**: Infinite scrolling skill showcase with Swiper.js
- **Post-processing Effects**: Bloom and anti-aliasing for enhanced visuals
- **Responsive Design**: Optimized for all screen sizes

## Tech Stack

- **Three.js** - 3D graphics and WebGL rendering
- **GSAP** - High-performance animations
- **Swiper.js** - Touch-enabled carousels
- **Webpack** - Module bundling and development server
- **PostProcessing** - Visual effects pipeline

## Project Structure

```
src/
├── core/
│   ├── animations.js    # Crystal rotation and scroll animations
│   ├── effects.js       # Post-processing effects setup
│   ├── loader.js        # 3D model and texture loading
│   ├── shake.js         # Camera shake utility
│   └── stats.js         # Debug UI and performance monitoring
├── isScroll/
│   ├── about.js         # About section text animations
│   └── list.js          # Skills carousel animations
├── assets/
│   └── fonts/           # Custom fonts
├── init.js              # Three.js scene initialization
├── script.js            # Main application entry point
├── style.css            # Styles and responsive design
└── index.html           # HTML structure
```

## Installation & Setup

```bash
npm install
npm run dev    # Development server
npm run build  # Production build
```

## Key Implementation Details

### Crystal Animation System
- Physics-based rotation with momentum and damping
- Mouse interaction with velocity calculation
- Scroll-triggered position and material changes
- Dynamic emissive intensity based on rotation speed

### Performance Optimizations
- Efficient animation loops with requestAnimationFrame
- Modular code structure for better maintainability
- Optimized material updates and DOM manipulations
- Lazy initialization of animations

### Responsive Design
- Adaptive canvas sizing
- Mobile-optimized touch interactions
- Flexible layout system

## Browser Support

- Modern browsers with WebGL support
- Chrome 60+, Firefox 55+, Safari 12+, Edge 79+

## Development Approach

This project demonstrates:
- Clean, modular JavaScript architecture
- Modern ES6+ features and best practices
- Efficient 3D graphics programming
- Smooth user experience design
- Performance-conscious development