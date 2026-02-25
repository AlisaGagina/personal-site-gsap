/**
 * Developer section component
 */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getAnimationConfig } from '../utils/reducedMotion.js';

gsap.registerPlugin(ScrollTrigger);

export class DeveloperSection {
  constructor() {
    this.section = null;
  }

  /**
   * Create developer section HTML
   * @param {Object} data - Developer profile data
   */
  create(data = {}) {
    const section = document.createElement('section');
    section.className = 'section developer-section';
    section.id = 'developer';
    
    const { 
      name = 'Alisa Gagina',
      title = 'Developer',
      bio = 'Passionate developer with expertise in modern web technologies.',
      image = '/assets/images/developer/profile.jpg',
      linkedin = 'https://linkedin.com/in/alisagagina'
    } = data;

    section.innerHTML = `
      <div class="section-container">
        <div class="developer-content">
          <div class="developer-image-wrapper">
            <img src="${image}" alt="${name}" class="developer-image" loading="lazy" />
          </div>
          <div class="developer-text">
            <h2 class="section-title">${name}</h2>
            <p class="developer-title">${title}</p>
            <p class="developer-bio">${bio}</p>
            <a href="${linkedin}" target="_blank" rel="noopener noreferrer" class="linkedin-link" data-cursor-hover>
              View LinkedIn Profile →
            </a>
          </div>
        </div>
      </div>
    `;

    this.section = section;
    return section;
  }

  /**
   * Animate section on scroll
   */
  animate() {
    if (!this.section) return;

    const image = this.section.querySelector('.developer-image');
    const text = this.section.querySelector('.developer-text');
    const title = this.section.querySelector('.section-title');

    // Image animation
    gsap.from(image, {
      ...getAnimationConfig(
        { opacity: 0, x: -50, duration: 1, ease: 'power3.out' },
        { opacity: 1, x: 0, duration: 0 }
      ),
      scrollTrigger: {
        trigger: image,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });

    // Text animation
    gsap.from(text, {
      ...getAnimationConfig(
        { opacity: 0, x: 50, duration: 1, ease: 'power3.out' },
        { opacity: 1, x: 0, duration: 0 }
      ),
      scrollTrigger: {
        trigger: text,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });

    // Title animation
    if (title) {
      gsap.from(title, {
        ...getAnimationConfig(
          { opacity: 0, y: 30, duration: 0.8, ease: 'power2.out' },
          { opacity: 1, y: 0, duration: 0 }
        ),
        scrollTrigger: {
          trigger: title,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    }
  }

  /**
   * Initialize developer section
   */
  init(data) {
    const section = this.create(data);
    document.querySelector('#app').appendChild(section);
    
    // Wait for next frame to ensure DOM is ready
    requestAnimationFrame(() => {
      this.animate();
    });
  }
}
