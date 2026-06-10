/**
 * Main script for home page animations
 * Handles hero section entrance and decorative elements animations
 */

'use strict';

/**
 * Initialize all animations when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
  initHeroAnimation();
  initFlowerAnimations();
  initParallaxEffect();
});

/**
 * Animate hero section entrance with fade-in and slide effect
 */
function initHeroAnimation() {
  const heroContent = document.querySelector('.hero-content');

  if (!heroContent) return;

  heroContent.animate(
    [
      {
        opacity: 0,
        transform: 'translateY(-30px)',
      },
      {
        opacity: 1,
        transform: 'translateY(0)',
      },
    ],
    {
      duration: 1200,
      easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      fill: 'forwards',
    }
  );
}

/**
 * Animate all decorative flowers with staggered delays
 */
function initFlowerAnimations() {
  const flowers = document.querySelectorAll('.flower');

  if (flowers.length === 0) return;

  flowers.forEach((flower, index) => {
    // Each flower gets its own animation with delay
    const delay = index * 200;

    setTimeout(() => {
      flower.animate(
        [
          { transform: 'scale(1) rotate(0deg)', opacity: 0 },
          { transform: 'scale(1.05) rotate(2deg)', opacity: 1 },
          { transform: 'scale(1) rotate(0deg)', opacity: 1 },
        ],
        {
          duration: 3000,
          easing: 'ease-in-out',
          fill: 'forwards',
          iterations: Infinity,
        }
      );
    }, delay);
  });
}

/**
 * Add subtle parallax effect to decorative elements on mouse movement
 */
function initParallaxEffect() {
  const hero = document.querySelector('.hero');
  const decorativeFlowers = document.querySelectorAll('.decorative-flowers');

  if (!hero || decorativeFlowers.length === 0) return;

  document.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();

    // Only apply parallax if mouse is over hero section
    if (e.clientY > rect.top && e.clientY < rect.bottom) {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;

      decorativeFlowers.forEach((group, index) => {
        const strength = index === 0 ? 15 : 10;
        group.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
      });
    }
  });

  // Reset on mouse leave
  hero.addEventListener('mouseleave', () => {
    decorativeFlowers.forEach((group) => {
      group.style.transform = 'translate(0, 0)';
    });
  });
}