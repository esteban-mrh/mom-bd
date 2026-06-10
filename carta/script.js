/**
 * Letter page animations
 * Handles scroll-triggered fade-in animations for each page section
 */

'use strict';

/**
 * Configuration for Intersection Observer
 */
const OBSERVER_CONFIG = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px',
};

/**
 * Animation keyframes for page sections
 */
const ANIMATION_FRAMES = [
  {
    opacity: 0,
    transform: 'translateY(50px)',
  },
  {
    opacity: 1,
    transform: 'translateY(0)',
  },
];

/**
 * Animation options
 */
const ANIMATION_OPTIONS = {
  duration: 800,
  fill: 'forwards',
  easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
};

/**
 * Initialize scroll-triggered animations for all page sections
 */
function initializeSectionAnimations() {
  const sections = document.querySelectorAll('.page');

  if (sections.length === 0) return;

  // Create Intersection Observer to trigger animations when sections come into view
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      // Only animate when the section becomes visible
      if (entry.isIntersecting) {
        entry.target.animate(ANIMATION_FRAMES, ANIMATION_OPTIONS);
        // Unobserve to avoid re-animating
        observer.unobserve(entry.target);
      }
    });
  }, OBSERVER_CONFIG);

  // Observe all sections
  sections.forEach((section) => observer.observe(section));
}

/**
 * Add smooth scroll behavior and track which section is in view
 */
function initializeScrollTracking() {
  const sections = document.querySelectorAll('.page');

  window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (window.scrollY >= sectionTop - 200) {
        current = section.getAttribute('id') || section.className;
      }
    });
  });
}

// Initialize animations when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initializeSectionAnimations();
    initializeScrollTracking();
  });
} else {
  // DOM is already loaded
  initializeSectionAnimations();
  initializeScrollTracking();
}