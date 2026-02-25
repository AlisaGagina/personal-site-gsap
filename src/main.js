/**
 * Main entry point for the personal website
 * Single hero section with TV and floating SVGs
 */

import { gsap } from 'gsap';
import './styles/main.css';
import './styles/animations.css';
import './styles/cursor.css';

// Import components
import { LoadingScreen } from './components/LoadingScreen.js';
import { CustomCursor } from './components/CustomCursor.js';
import { HeroSection } from './components/HeroSection.js';

/**
 * Initialize the application
 */
async function init() {
  // Show loading screen
  const loadingScreen = new LoadingScreen();
  loadingScreen.init();

  // Initialize custom cursor
  const customCursor = new CustomCursor();
  customCursor.init();

  // Initialize Hero Section
  const heroSection = new HeroSection();
  heroSection.init();
}

/**
 * Initialize app when DOM is ready
 */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Export for potential use in other modules
export { init };
