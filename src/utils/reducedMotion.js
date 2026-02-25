/**
 * Utility functions for handling reduced motion preferences
 */

/**
 * Check if user prefers reduced motion
 * @returns {boolean} True if user prefers reduced motion
 */
export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Get animation duration based on motion preference
 * @param {number} normalDuration - Normal animation duration in seconds
 * @param {number} reducedDuration - Reduced motion duration in seconds (default: 0)
 * @returns {number} Appropriate duration based on preference
 */
export function getAnimationDuration(normalDuration, reducedDuration = 0) {
  return prefersReducedMotion() ? reducedDuration : normalDuration;
}

/**
 * Get animation config object with reduced motion support
 * @param {Object} normalConfig - Normal animation config
 * @param {Object} reducedConfig - Reduced motion config (default: { duration: 0 })
 * @returns {Object} Animation config based on preference
 */
export function getAnimationConfig(normalConfig, reducedConfig = { duration: 0 }) {
  return prefersReducedMotion() ? reducedConfig : normalConfig;
}
