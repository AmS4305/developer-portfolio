// Main JavaScript Entry Point

document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
});

function initializeApp() {
  // Scroll-based fade-in animations (requirements 8.1, 8.2)
  if (typeof window.initScrollAnimations === 'function') {
    window.initScrollAnimations();
  }

  // Load and render project cards (requirement 4.x)
  if (typeof window.initProjects === 'function') {
    window.initProjects();
  }
}
