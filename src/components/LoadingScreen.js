/**
 * Loading screen component with morphing SVG animation
 */

import { gsap } from 'gsap';
import { prefersReducedMotion } from '../utils/reducedMotion.js';

export class LoadingScreen {
  constructor() {
    this.loader = null;
    this.isReducedMotion = prefersReducedMotion();
  }

  /**
   * Create the loading screen HTML
   */
  create() {
    const loader = document.createElement('div');
    loader.className = 'loading-screen';
    loader.innerHTML = `
      <div class="loading-content">
        <svg class="morph-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path class="morph-path" d="M50,100 Q100,50 150,100 T250,100" fill="none" stroke="currentColor" stroke-width="2"/>
          <circle class="morph-circle" cx="100" cy="100" r="30" fill="currentColor"/>
        </svg>
        <div class="loading-text">Loading...</div>
      </div>
    `;
    
    document.body.appendChild(loader);
    this.loader = loader;
    
    return loader;
  }

  /**
   * Animate the morphing SVG
   */
  animate() {
    if (!this.loader) return;

    const path = this.loader.querySelector('.morph-path');
    const circle = this.loader.querySelector('.morph-circle');

    if (this.isReducedMotion) {
      // Simple fade animation for reduced motion
      gsap.to(this.loader, {
        opacity: 0,
        duration: 0.5,
        delay: 0.5,
        onComplete: () => this.remove(),
      });
      return;
    }

    // Morphing animation paths
    const paths = [
      'M50,100 Q100,50 150,100 T250,100',
      'M50,100 Q100,150 150,100 T250,100',
      'M100,50 Q150,100 100,150 T100,250',
      'M100,50 Q50,100 100,150 T100,250',
    ];

    // Animate path morphing
    const pathTl = gsap.timeline({ repeat: -1 });
    paths.forEach((pathData, index) => {
      pathTl.to(path, {
        attr: { d: pathData },
        duration: 1,
        ease: 'power2.inOut',
      });
    });

    // Animate circle scaling
    gsap.to(circle, {
      scale: 1.5,
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: 'power2.inOut',
    });

    // Rotate the entire SVG
    gsap.to(this.loader.querySelector('.morph-svg'), {
      rotation: 360,
      duration: 3,
      repeat: -1,
      ease: 'none',
    });
  }

  /**
   * Hide and remove the loading screen
   */
  hide() {
    if (!this.loader) return;

    const duration = this.isReducedMotion ? 0.3 : 1;

    gsap.to(this.loader, {
      opacity: 0,
      duration,
      ease: 'power2.inOut',
      onComplete: () => this.remove(),
    });
  }

  /**
   * Remove the loading screen from DOM
   */
  remove() {
    if (this.loader && this.loader.parentNode) {
      this.loader.parentNode.removeChild(this.loader);
      this.loader = null;
    }
  }

  /**
   * Initialize and show loading screen
   */
  init() {
    this.create();
    this.animate();
    
    // Hide after page loads
    if (document.readyState === 'complete') {
      setTimeout(() => this.hide(), 1000);
    } else {
      window.addEventListener('load', () => {
        setTimeout(() => this.hide(), 1000);
      });
    }
  }
}
