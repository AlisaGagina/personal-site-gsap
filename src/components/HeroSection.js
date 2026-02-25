/**
 * Hero section with TV and floating draggable SVGs
 */

import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { prefersReducedMotion } from '../utils/reducedMotion.js';

gsap.registerPlugin(Draggable, InertiaPlugin);

export class HeroSection {
  constructor() {
    // Images to cycle through - each image already contains the TV frame
    this.tvImages = ['/assets/main/tv_1.png', '/assets/main/tv_2.png', '/assets/main/tv_3.png'];
    this.currentImageIndex = 0;
    this.tvImageElement = null;
    this.svgs = [
      { file: 'camera.svg', name: 'Camera' },
      { file: 'hey i\'m.svg', name: 'Hey I\'m' },
      { file: 'red_button.svg', name: 'Red Button' },
      { file: 'sewing machine.svg', name: 'Sewing Machine' },
    ];
    this.popup = null;
  }

  /**
   * Create the hero section HTML
   */
  create() {
    const hero = document.createElement('div');
    hero.className = 'hero-section';
    
    // Create TV container
    const tvContainer = document.createElement('div');
    tvContainer.className = 'tv-container';
    
    // TV image (the frame is already inside each image)
    this.tvImageElement = document.createElement('img');
    this.tvImageElement.src = this.tvImages[0]; // Start with tv_1
    this.tvImageElement.className = 'tv-image';
    this.tvImageElement.alt = 'TV';
    
    tvContainer.appendChild(this.tvImageElement);
    
    // Create floating SVGs
    const svgContainer = document.createElement('div');
    svgContainer.className = 'svg-container';
    
    this.svgs.forEach((svg, index) => {
      const svgElement = document.createElement('div');
      svgElement.className = 'floating-svg';
      svgElement.dataset.svgName = svg.name;
      svgElement.innerHTML = `<img src="/assets/main/${svg.file}" alt="${svg.name}" />`;
      svgContainer.appendChild(svgElement);
    });
    
    // Create popup
    const popup = document.createElement('div');
    popup.className = 'svg-popup';
    popup.innerHTML = `
      <div class="popup-content">
        <button class="popup-close">&times;</button>
        <div class="popup-body"></div>
      </div>
    `;
    this.popup = popup;
    
    hero.appendChild(tvContainer);
    hero.appendChild(svgContainer);
    hero.appendChild(popup);
    
    return hero;
  }

  /**
   * Setup TV image cycling
   * Cycles: tv_1 → tv_2 → tv_3 → tv_1 (loop)
   */
  setupTVCycle() {
    if (prefersReducedMotion()) {
      return; // Don't cycle if reduced motion
    }

    // Start with tv_1 (index 0)
    this.currentImageIndex = 0;
    
    // Make sure image is visible
    if (this.tvImageElement) {
      gsap.set(this.tvImageElement, { opacity: 1 });
    }
    
    // Preload all images
    this.tvImages.forEach(src => {
      const img = new Image();
      img.src = src;
    });
    
    // Cycle function: tv_1 → tv_2 → tv_3 → tv_1
    const cycleToNext = () => {
      // Move to next image (0→1→2→0)
      this.currentImageIndex = (this.currentImageIndex + 1) % this.tvImages.length;
      
      // Change image instantly (no fade)
      this.tvImageElement.src = this.tvImages[this.currentImageIndex];
    };
    
    // Start cycling after initial load, then repeat every 0.3 seconds
    setTimeout(() => {
      cycleToNext(); // First cycle (tv_1 → tv_2)
      // Then repeat every 0.3 seconds
      this.cycleInterval = setInterval(cycleToNext, 300);
    }, 1000);
  }

  /**
   * Setup floating animation for SVGs
   * Each SVG gets assigned to a quarter of the page
   */
  setupFloatingSVGs() {
    const svgElements = document.querySelectorAll('.floating-svg');
    const quarters = [
      { x: 0.25, y: 0.25 }, // Top-left
      { x: 0.75, y: 0.25 }, // Top-right
      { x: 0.25, y: 0.75 }, // Bottom-left
      { x: 0.75, y: 0.75 }, // Bottom-right
    ];
    
    svgElements.forEach((svg, index) => {
      const quarter = quarters[index] || quarters[0];
      
      // Get SVG dimensions (position from top-left corner, not center)
      const svgWidth = svg.offsetWidth || 120;
      const svgHeight = svg.offsetHeight || 120;
      
      // Position in assigned quarter (centered in quarter, but positioned from top-left)
      const startX = (window.innerWidth * quarter.x) - (svgWidth / 2);
      const startY = (window.innerHeight * quarter.y) - (svgHeight / 2);
      
      // Position from top-left corner (no centering transform)
      gsap.set(svg, {
        x: startX,
        y: startY,
      });
      
      // Make draggable with inertia - matching GSAP sample parameters
      
      Draggable.create(svg, {
        type: 'x,y',
        inertia: true,
        bounds: {
          minX: 0,
          minY: 0,
          maxX: window.innerWidth - svgWidth,
          maxY: window.innerHeight - svgHeight,
        },
        edgeResistance: 0.65,
        autoScroll: true,
        onDrag: function() {
          // Stop any floating animation while dragging
          gsap.killTweensOf(svg);
        },
        onThrowUpdate: function() {
          // Check bounds during throw and bounce back
          // Bounce back if hitting edges
          if (this.x < 0) {
            this.x = 0;
            if (this.vx) this.vx *= -0.8; // Reverse and dampen velocity
          }
          if (this.x > window.innerWidth - svgWidth) {
            this.x = window.innerWidth - svgWidth;
            if (this.vx) this.vx *= -0.8;
          }
          if (this.y < 0) {
            this.y = 0;
            if (this.vy) this.vy *= -0.8;
          }
          if (this.y > window.innerHeight - svgHeight) {
            this.y = window.innerHeight - svgHeight;
            if (this.vy) this.vy *= -0.8;
          }
        },
      });
      
      // Click handler
      svg.addEventListener('click', () => {
        this.showPopup(svg.dataset.svgName);
      });
    });
  }

  /**
   * Show popup for clicked SVG
   */
  showPopup(svgName) {
    const popupBody = this.popup.querySelector('.popup-body');
    popupBody.textContent = `You clicked on ${svgName}!`;
    
    // Show popup
    gsap.fromTo(this.popup,
      { opacity: 0, display: 'flex' },
      { opacity: 1, duration: 0.3 }
    );
    
    // Close button
    const closeBtn = this.popup.querySelector('.popup-close');
    closeBtn.onclick = () => this.hidePopup();
    
    // Close on background click
    this.popup.onclick = (e) => {
      if (e.target === this.popup) {
        this.hidePopup();
      }
    };
  }

  /**
   * Hide popup
   */
  hidePopup() {
    gsap.to(this.popup, {
      opacity: 0,
      duration: 0.3,
      onComplete: () => {
        this.popup.style.display = 'none';
      },
    });
  }

  /**
   * Setup dynamic background
   */
  setupDynamicBackground() {
    const hero = document.querySelector('.hero-section');
    
    if (prefersReducedMotion()) {
      return;
    }
    
    // Create animated gradient background
    gsap.to(hero, {
      backgroundPosition: '200% 200%',
      duration: 20,
      repeat: -1,
      ease: 'none',
    });
  }

  /**
   * Initialize hero section
   */
  init() {
    const hero = this.create();
    document.querySelector('#app').appendChild(hero);
    
    this.setupTVCycle();
    this.setupFloatingSVGs();
    this.setupDynamicBackground();
  }
}
