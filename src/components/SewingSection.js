/**
 * Sewing projects section component
 */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getAnimationConfig, prefersReducedMotion } from '../utils/reducedMotion.js';

gsap.registerPlugin(ScrollTrigger);

export class SewingSection {
  constructor() {
    this.section = null;
    this.images = [];
  }

  /**
   * Create sewing section HTML
   * @param {Array} projects - Array of project objects with image paths
   */
  create(projects = []) {
    const section = document.createElement('section');
    section.className = 'section sewing-section';
    section.id = 'sewing';
    
    // If no projects provided, use placeholder
    if (projects.length === 0) {
      projects = [
        { image: '/assets/images/sewing/project1.png', title: 'Project 1' },
        { image: '/assets/images/sewing/project2.png', title: 'Project 2' },
        { image: '/assets/images/sewing/project3.png', title: 'Project 3' },
      ];
    }

    const projectsHTML = projects.map((project, index) => `
      <div class="sewing-project" data-index="${index}">
        <div class="project-image-wrapper">
          <img 
            src="${project.image}" 
            alt="${project.title || `Sewing Project ${index + 1}`}" 
            class="project-image"
            loading="lazy"
          />
          ${project.title ? `<div class="project-title">${project.title}</div>` : ''}
        </div>
      </div>
    `).join('');

    section.innerHTML = `
      <div class="section-container">
        <h2 class="section-title">Sewing Projects</h2>
        <div class="sewing-grid">
          ${projectsHTML}
        </div>
      </div>
    `;

    this.section = section;
    this.images = section.querySelectorAll('.project-image');
    return section;
  }

  /**
   * Animate section on scroll
   */
  animate() {
    if (!this.section) return;

    const title = this.section.querySelector('.section-title');
    const projects = this.section.querySelectorAll('.sewing-project');

    // Title animation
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

    // Stagger project animations
    projects.forEach((project, index) => {
      const image = project.querySelector('.project-image');
      
      gsap.from(project, {
        ...getAnimationConfig(
          { 
            opacity: 0, 
            y: 50, 
            duration: 0.8, 
            ease: 'power2.out',
            delay: index * 0.1 
          },
          { opacity: 1, y: 0, duration: 0 }
        ),
        scrollTrigger: {
          trigger: project,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });

      // Hover effect
      if (!prefersReducedMotion()) {
        project.addEventListener('mouseenter', () => {
          gsap.to(image, {
            scale: 1.05,
            duration: 0.3,
            ease: 'power2.out',
          });
        });

        project.addEventListener('mouseleave', () => {
          gsap.to(image, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out',
          });
        });
      }
    });
  }

  /**
   * Initialize sewing section
   */
  init(projects) {
    const section = this.create(projects);
    document.querySelector('#app').appendChild(section);
    
    requestAnimationFrame(() => {
      this.animate();
    });
  }
}
