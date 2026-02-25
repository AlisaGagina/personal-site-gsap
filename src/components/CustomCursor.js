/**
 * Custom cursor component with GSAP animations
 */

import { gsap } from 'gsap';
import { prefersReducedMotion } from '../utils/reducedMotion.js';

export class CustomCursor {
  constructor() {
    this.cursor = null;
    this.cursorFollower = null;
    this.mouseX = 0;
    this.mouseY = 0;
    this.followerX = 0;
    this.followerY = 0;
    this.isReducedMotion = prefersReducedMotion();
    this.isHovering = false;
  }

  /**
   * Create the custom cursor elements
   */
  create() {
    // Hide default cursor
    document.body.style.cursor = 'none';

    // Create cursor dot
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);
    this.cursor = cursor;

    // Create cursor follower (larger circle that follows)
    if (!this.isReducedMotion) {
      const follower = document.createElement('div');
      follower.className = 'custom-cursor-follower';
      document.body.appendChild(follower);
      this.cursorFollower = follower;
    }

    // Set initial positions
    gsap.set(this.cursor, { xPercent: -50, yPercent: -50 });
    if (this.cursorFollower) {
      gsap.set(this.cursorFollower, { xPercent: -50, yPercent: -50 });
    }
  }

  /**
   * Update cursor position
   */
  updatePosition() {
    // Update cursor position immediately
    gsap.to(this.cursor, {
      x: this.mouseX,
      y: this.mouseY,
      duration: 0,
    });

    // Update follower with smooth animation
    if (this.cursorFollower) {
      gsap.to(this.cursorFollower, {
        x: this.mouseX,
        y: this.mouseY,
        duration: 0.5,
        ease: 'power2.out',
      });
    }
  }

  /**
   * Handle mouse move
   */
  handleMouseMove(e) {
    this.mouseX = e.clientX;
    this.mouseY = e.clientY;
    this.updatePosition();
  }

  /**
   * Handle hover on interactive elements
   */
  handleHover(isHovering) {
    this.isHovering = isHovering;
    
    if (this.isReducedMotion) return;

    if (isHovering) {
      gsap.to(this.cursor, { scale: 1.5, duration: 0.3 });
      if (this.cursorFollower) {
        gsap.to(this.cursorFollower, { scale: 1.5, duration: 0.3 });
      }
    } else {
      gsap.to(this.cursor, { scale: 1, duration: 0.3 });
      if (this.cursorFollower) {
        gsap.to(this.cursorFollower, { scale: 1, duration: 0.3 });
      }
    }
  }

  /**
   * Handle click animation
   */
  handleClick() {
    if (this.isReducedMotion) return;

    gsap.to(this.cursor, {
      scale: 0.8,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
    });

    if (this.cursorFollower) {
      gsap.to(this.cursorFollower, {
        scale: 0.8,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
      });
    }
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    // Mouse move
    document.addEventListener('mousemove', (e) => this.handleMouseMove(e));

    // Click
    document.addEventListener('click', () => this.handleClick());

    // Hover on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, [data-cursor-hover]');
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', () => this.handleHover(true));
      el.addEventListener('mouseleave', () => this.handleHover(false));
    });

    // Hide cursor when mouse leaves window
    document.addEventListener('mouseleave', () => {
      if (this.cursor) gsap.to(this.cursor, { opacity: 0, duration: 0.3 });
      if (this.cursorFollower) gsap.to(this.cursorFollower, { opacity: 0, duration: 0.3 });
    });

    document.addEventListener('mouseenter', () => {
      if (this.cursor) gsap.to(this.cursor, { opacity: 1, duration: 0.3 });
      if (this.cursorFollower) gsap.to(this.cursorFollower, { opacity: 1, duration: 0.3 });
    });
  }

  /**
   * Initialize custom cursor
   */
  init() {
    // Don't show custom cursor on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      return;
    }

    this.create();
    this.setupEventListeners();
  }

  /**
   * Destroy custom cursor
   */
  destroy() {
    document.body.style.cursor = '';
    if (this.cursor) {
      this.cursor.remove();
      this.cursor = null;
    }
    if (this.cursorFollower) {
      this.cursorFollower.remove();
      this.cursorFollower = null;
    }
  }
}
