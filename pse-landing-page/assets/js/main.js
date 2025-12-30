/**
 * Main Application Script
 * Initializes all components and utilities
 */

// Import Utilities
import initAccessibility from './utils/accessibility.js';
import initReducedMotion from './utils/reduced-motion.js';

// Import Components
import initDualAxisSlider from './components/dual-axis-slider.js';
import initSchoolSlider from './components/school-slider.js';
import initLogoCarousel from './components/logo-carousel.js';

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Utilities
    initAccessibility();
    initReducedMotion();

    // Initialize Components
    initDualAxisSlider();
    initSchoolSlider();
    initLogoCarousel();

    // Remove no-js class if it exists
    document.documentElement.classList.remove('no-js');
    document.documentElement.classList.add('js-enabled');

    console.log('Premier Schools Exhibition landing page initialized');
});
