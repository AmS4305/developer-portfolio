/**
 * Navigation Component
 * Handles smooth scrolling, active section highlighting, mobile menu,
 * aria-expanded state, and focus trapping for accessibility.
 */

(function() {
  'use strict';

  // DOM Elements
  const nav = document.getElementById('navigation');
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  /**
   * Smooth Scroll to Section
   */
  function smoothScrollToSection(targetId) {
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      const navHeight = nav ? nav.offsetHeight : 0;
      const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - navHeight;

      // Use smooth scrolling if supported, otherwise jump directly
      if ('scrollBehavior' in document.documentElement.style) {
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      } else {
        window.scrollTo(0, targetPosition);
      }

      // Move focus to the section for screen readers
      targetSection.setAttribute('tabindex', '-1');
      targetSection.focus({ preventScroll: true });
      targetSection.addEventListener('blur', function onBlur() {
        targetSection.removeAttribute('tabindex');
        targetSection.removeEventListener('blur', onBlur);
      });
    }
  }

  /**
   * Handle Navigation Link Clicks
   */
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      
      // Close mobile menu if open
      if (navMenu.classList.contains('active')) {
        closeMobileMenu();
      }
      
      // Smooth scroll to section
      smoothScrollToSection(targetId);
    });
  });

  /**
   * Focus Trapping for Mobile Menu
   * Keeps keyboard focus inside the nav menu when it's open.
   */
  function getFocusableElements() {
    return Array.from(
      navMenu.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  function trapFocus(e) {
    if (!navMenu.classList.contains('active')) return;

    const focusable = getFocusableElements();
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.key === 'Tab') {
      if (e.shiftKey) {
        // Shift+Tab: if focus is on first element, wrap to last
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        // Tab: if focus is on last element, wrap to first
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    // Close menu on Escape
    if (e.key === 'Escape') {
      closeMobileMenu();
      navToggle.focus();
    }
  }

  /**
   * Mobile Menu Toggle
   */
  function toggleMobileMenu() {
    const isOpen = navMenu.classList.contains('active');

    if (isOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  }

  function openMobileMenu() {
    navToggle.classList.add('active');
    navMenu.classList.add('active');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', trapFocus);

    // Move focus to first nav link
    const firstLink = navMenu.querySelector('.nav-link');
    if (firstLink) {
      setTimeout(() => firstLink.focus(), 50);
    }
  }

  /**
   * Close Mobile Menu
   */
  function closeMobileMenu() {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    document.removeEventListener('keydown', trapFocus);
  }

  // Mobile menu toggle event
  if (navToggle) {
    navToggle.addEventListener('click', toggleMobileMenu);
  }

  // Close mobile menu when clicking outside
  document.addEventListener('click', function(e) {
    if (navMenu.classList.contains('active') && 
        !navMenu.contains(e.target) && 
        !navToggle.contains(e.target)) {
      closeMobileMenu();
    }
  });

  // Close mobile menu on window resize if it's open
  window.addEventListener('resize', function() {
    if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
      closeMobileMenu();
    }
  });

  /**
   * Active Section Highlighting using Intersection Observer
   */
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  function setActiveLink(id) {
    navLinks.forEach(link => {
      const isActive = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', isActive);
      link.setAttribute('aria-current', isActive ? 'true' : 'false');
    });
  }

  // Active Section Highlighting using Intersection Observer
  // (falls back to scroll-based detection if IntersectionObserver is unavailable)
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(function(entries) {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    }, observerOptions);

    // Observe all sections
    sections.forEach(section => {
      sectionObserver.observe(section);
    });
  }

  /**
   * Add scrolled class to navigation on scroll
   */
  const backToTopButton = document.querySelector('.back-to-top');
  
  window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add scrolled class when scrolled down
    if (nav) {
      if (scrollTop > 50) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }
    
    // Show/hide back to top button
    if (backToTopButton) {
      if (scrollTop > 300) {
        backToTopButton.classList.add('visible');
      } else {
        backToTopButton.classList.remove('visible');
      }
    }
  });

  /**
   * Back to Top Button
   */
  if (backToTopButton) {
    backToTopButton.addEventListener('click', function() {
      if ('scrollBehavior' in document.documentElement.style) {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      } else {
        window.scrollTo(0, 0);
      }
      // Return focus to the top of the page
      const heroSection = document.getElementById('hero');
      if (heroSection) {
        heroSection.setAttribute('tabindex', '-1');
        heroSection.focus({ preventScroll: true });
        heroSection.addEventListener('blur', function onBlur() {
          heroSection.removeAttribute('tabindex');
          heroSection.removeEventListener('blur', onBlur);
        });
      }
    });
  }

  /**
   * Initialize - Set active link on page load
   */
  function initializeActiveLink() {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
    const navHeight = nav ? nav.offsetHeight : 0;
    
    let currentSection = 'hero';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - navHeight - 100;
      const sectionBottom = sectionTop + section.offsetHeight;
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
        currentSection = section.id;
      }
    });
    
    setActiveLink(currentSection);
  }

  window.addEventListener('load', initializeActiveLink);

})();
