/**
 * Photography section component - Manual photo gallery
 */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getAnimationConfig, prefersReducedMotion } from '../utils/reducedMotion.js';

gsap.registerPlugin(ScrollTrigger);

export class PhotographySection {
  constructor() {
    this.section = null;
    this.images = [];
    this.lightbox = null;
  }

  /**
   * Create photography section HTML
   * @param {Array} photos - Array of photo objects with image path and optional caption
   */
  create(photos = []) {
    const section = document.createElement('section');
    section.className = 'section photography-section';
    section.id = 'photography';
    
    let photosHTML = '';
    
    if (photos.length === 0) {
      photosHTML = '<div class="photography-empty">Add your photos to display them here</div>';
    } else {
      photosHTML = photos.map((photo, index) => `
        <div class="photography-item" data-index="${index}">
          <div class="photo-wrapper">
            <img 
              src="${photo.image}" 
              alt="${photo.caption || `Photo ${index + 1}`}" 
              class="photo-image"
              loading="lazy"
              data-full-image="${photo.image}"
              data-caption="${photo.caption || ''}"
            />
            ${photo.caption ? `<div class="photo-caption">${photo.caption}</div>` : ''}
          </div>
        </div>
      `).join('');
    }

    section.innerHTML = `
      <div class="section-container">
        <h2 class="section-title">Photography</h2>
        <p class="section-subtitle">Captured with my Fuji camera</p>
        <div class="photography-grid">
          ${photosHTML}
        </div>
      </div>
      <div class="lightbox" id="photo-lightbox">
        <div class="lightbox-content">
          <button class="lightbox-close" aria-label="Close lightbox">&times;</button>
          <button class="lightbox-prev" aria-label="Previous photo">‹</button>
          <button class="lightbox-next" aria-label="Next photo">›</button>
          <img class="lightbox-image" src="" alt="" />
          <div class="lightbox-caption"></div>
        </div>
      </div>
    `;

    this.section = section;
    this.images = section.querySelectorAll('.photo-image');
    this.lightbox = section.querySelector('#photo-lightbox');
    return section;
  }

  /**
   * Setup lightbox functionality
   */
  setupLightbox(photos) {
    if (!this.section || photos.length === 0) return;

    const items = this.section.querySelectorAll('.photography-item');
    const lightboxImage = this.lightbox.querySelector('.lightbox-image');
    const lightboxCaption = this.lightbox.querySelector('.lightbox-caption');
    const closeBtn = this.lightbox.querySelector('.lightbox-close');
    const prevBtn = this.lightbox.querySelector('.lightbox-prev');
    const nextBtn = this.lightbox.querySelector('.lightbox-next');
    
    let currentIndex = 0;

    const openLightbox = (index) => {
      currentIndex = index;
      const photo = photos[index];
      lightboxImage.src = photo.image;
      lightboxImage.alt = photo.caption || `Photo ${index + 1}`;
      lightboxCaption.textContent = photo.caption || '';
      
      gsap.fromTo(this.lightbox, 
        { opacity: 0, display: 'flex' },
        { opacity: 1, duration: 0.3 }
      );
      
      gsap.fromTo(lightboxImage,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: 'power2.out' }
      );

      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      gsap.to(this.lightbox, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
          this.lightbox.style.display = 'none';
          document.body.style.overflow = '';
        }
      });
    };

    const showNext = () => {
      currentIndex = (currentIndex + 1) % photos.length;
      openLightbox(currentIndex);
    };

    const showPrev = () => {
      currentIndex = (currentIndex - 1 + photos.length) % photos.length;
      openLightbox(currentIndex);
    };

    // Click on photo to open lightbox
    items.forEach((item, index) => {
      item.addEventListener('click', () => openLightbox(index));
      item.style.cursor = 'pointer';
    });

    // Close button
    closeBtn.addEventListener('click', closeLightbox);

    // Navigation buttons
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      showNext();
    });

    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      showPrev();
    });

    // Close on background click
    this.lightbox.addEventListener('click', (e) => {
      if (e.target === this.lightbox) {
        closeLightbox();
      }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (this.lightbox.style.display === 'flex' || this.lightbox.style.display === '') {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') showNext();
        if (e.key === 'ArrowLeft') showPrev();
      }
    });

    // Hide lightbox initially
    this.lightbox.style.display = 'none';
  }

  /**
   * Animate section on scroll
   */
  animate() {
    if (!this.section) return;

    const title = this.section.querySelector('.section-title');
    const items = this.section.querySelectorAll('.photography-item');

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

    // Stagger item animations
    items.forEach((item, index) => {
      const image = item.querySelector('.photo-image');
      
      gsap.from(item, {
        ...getAnimationConfig(
          { 
            opacity: 0, 
            y: 50, 
            duration: 0.8, 
            ease: 'power2.out',
            delay: index * 0.05 
          },
          { opacity: 1, y: 0, duration: 0 }
        ),
        scrollTrigger: {
          trigger: item,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });

      // Hover effect
      if (!prefersReducedMotion()) {
        item.addEventListener('mouseenter', () => {
          gsap.to(image, {
            scale: 1.05,
            duration: 0.3,
            ease: 'power2.out',
          });
        });

        item.addEventListener('mouseleave', () => {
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
   * Initialize photography section
   * @param {Array} photos - Array of photo objects: [{ image: '/path/to/image.jpg', caption: 'Optional caption' }]
   */
  init(photos = []) {
    const section = this.create(photos);
    document.querySelector('#app').appendChild(section);
    
    if (photos.length > 0) {
      this.setupLightbox(photos);
    }
    
    requestAnimationFrame(() => {
      this.animate();
    });
  }
}
