// Scroll Animations and Intersection Observers

/**
 * Returns true if the user has requested reduced motion.
 * @returns {boolean}
 */
function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Initialise the Intersection Observer that adds the `.visible` class
 * to any element carrying an animation class when it enters the viewport.
 *
 * Supported classes:
 *   .animate-on-scroll      — fade + slide up (default)
 *   .animate-slide-left     — slide in from left
 *   .animate-slide-right    — slide in from right
 *   .animate-scale-in       — scale + fade in
 *   .stagger-animation      — reveals children with staggered delays
 *
 * Respects prefers-reduced-motion: when reduced motion is preferred,
 * elements are made visible immediately without transitions.
 */
function initScrollAnimations() {
  const selector = [
    '.animate-on-scroll',
    '.stagger-animation',
    '.animate-slide-left',
    '.animate-slide-right',
    '.animate-scale-in',
    '.animate-project-card',
  ].join(', ');

  const animatedEls = document.querySelectorAll(selector);
  if (!animatedEls.length) return;

  // If the user prefers reduced motion, skip all transitions and reveal immediately
  if (prefersReducedMotion()) {
    animatedEls.forEach((el) => {
      el.classList.add('visible');
      // Trigger counters for any stagger sections that contain stats
      const counters = el.querySelectorAll('.stat-number[data-target]');
      counters.forEach((counter) => animateCounter(counter));
    });
    return;
  }

  // Fallback for browsers without IntersectionObserver support
  if (!('IntersectionObserver' in window)) {
    animatedEls.forEach((el) => {
      el.classList.add('visible');
      const counters = el.querySelectorAll('.stat-number[data-target]');
      counters.forEach((counter) => animateCounter(counter));
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');

          // Trigger counter animation when a stagger section with stats becomes visible
          if (entry.target.classList.contains('stagger-animation')) {
            const counters = entry.target.querySelectorAll('.stat-number[data-target]');
            counters.forEach((el) => animateCounter(el));
          }

          // Unobserve after animating — each element only animates once
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px', // trigger slightly before element fully enters
    }
  );

  animatedEls.forEach((el) => observer.observe(el));
}

/**
 * Animate a numeric counter from 0 up to the value in `data-target`.
 * Appends the optional `data-suffix` string after the number.
 *
 * @param {HTMLElement} el - The element whose text content will be animated.
 */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const suffix = el.dataset.suffix || '';
  const duration = 1500; // ms
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    el.textContent = current + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

// Expose for use in main.js
window.initScrollAnimations = initScrollAnimations;
window.animateCounter = animateCounter;
