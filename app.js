/**
 * Kosai Studio — Interactive Engine (MPA Edition)
 * Zero dependencies, works on any static host or local file:// protocol.
 */

// ============================================================================
// CENTRALIZED APPLE APP STORE LINKS
// Paste your live App Store URLs below; every button on index.html and
// breath.html updates automatically.
// ============================================================================
const KOSAI_APP_STORE_LINKS = {
  breath: 'https://apps.apple.com/',   // Replace with Breath App Store URL (e.g. https://apps.apple.com/app/id...)
  rolo: 'https://apps.apple.com/',     // Replace with Rolo App Store URL
  waystone: 'https://apps.apple.com/', // Replace with Waystone App Store URL
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Hydrate Apple App Store Links
  document.querySelectorAll('a[data-app-store]').forEach((link) => {
    const appKey = link.getAttribute('data-app-store');
    const configuredUrl = KOSAI_APP_STORE_LINKS[appKey];
    if (configuredUrl) {
      link.setAttribute('href', configuredUrl);
    }
  });

  // 2. Sticky Header Scroll State
  const header = document.querySelector('.site-header');
  if (header) {
    const updateHeaderState = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 16);
    };
    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });
  }

  // 3. Accessible Mobile Menu Drawer
  const menuToggle = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-menu');

  if (menuToggle && mobileDrawer) {
    const setDrawerOpen = (isOpen) => {
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.hidden = !isOpen;
    };

    menuToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!currentlyOpen);
    });

    document.addEventListener('click', (event) => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      if (isOpen && !event.target.closest('.site-header')) {
        setDrawerOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  // 4. Interactive Breath Screenshot Carousel (index.html & breath.html)
  const slidesTrack = document.getElementById('carousel-slides');
  if (slidesTrack) {
    const slides = slidesTrack.querySelectorAll('.carousel-slide');
    const screenTabs = document.querySelectorAll('.screen-tab');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const captionEl = document.getElementById('showcase-caption');
    const frameContainer = slidesTrack.closest('.device-frame');

    const captions = [
      'Breath launch screen — calm dark interface',
      'Curated somatic rhythms with inhale/exhale timings',
      'Local-only daily reminder scheduling',
      'Session completion & optional Apple Health sync',
    ];

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const totalSlides = slides.length;
    let currentIndex = 0;
    let autoplayId = null;

    const updateCarousel = () => {
      slidesTrack.style.transform = `translateX(-${currentIndex * 100}%)`;

      screenTabs.forEach((tab, idx) => {
        const active = idx === currentIndex;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });

      if (captionEl && captions[currentIndex]) {
        captionEl.textContent = captions[currentIndex];
      }
    };

    const goToSlide = (index) => {
      currentIndex = (index + totalSlides) % totalSlides;
      updateCarousel();
    };

    const startAutoplay = () => {
      if (prefersReducedMotion || autoplayId !== null) return;
      autoplayId = window.setInterval(() => goToSlide(currentIndex + 1), 5500);
    };

    const stopAutoplay = () => {
      if (autoplayId !== null) {
        window.clearInterval(autoplayId);
        autoplayId = null;
      }
    };

    const restartAutoplay = () => {
      stopAutoplay();
      startAutoplay();
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goToSlide(currentIndex - 1);
        restartAutoplay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goToSlide(currentIndex + 1);
        restartAutoplay();
      });
    }

    screenTabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        goToSlide(idx);
        restartAutoplay();
      });
    });

    if (frameContainer) {
      frameContainer.addEventListener('mouseenter', stopAutoplay);
      frameContainer.addEventListener('mouseleave', startAutoplay);
      frameContainer.addEventListener('focusin', stopAutoplay);
      frameContainer.addEventListener('focusout', startAutoplay);
      frameContainer.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') {
          goToSlide(currentIndex - 1);
          restartAutoplay();
        } else if (event.key === 'ArrowRight') {
          goToSlide(currentIndex + 1);
          restartAutoplay();
        }
      });
    }

    // Touch swipe support
    let touchStartX = 0;
    slidesTrack.addEventListener(
      'touchstart',
      (event) => {
        touchStartX = event.changedTouches[0].screenX;
        stopAutoplay();
      },
      { passive: true }
    );

    slidesTrack.addEventListener(
      'touchend',
      (event) => {
        const touchEndX = event.changedTouches[0].screenX;
        const delta = touchStartX - touchEndX;
        if (Math.abs(delta) > 45) {
          goToSlide(delta > 0 ? currentIndex + 1 : currentIndex - 1);
        }
        startAutoplay();
      },
      { passive: true }
    );

    updateCarousel();
    startAutoplay();
  }

  // 5. Copy Support Email Button
  const copyBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-email-status');
  if (copyBtn && copyStatus) {
    const emailAddress = 'naveenprakash1321@iCloud.com';
    let resetTimer = null;

    const showCopiedState = () => {
      copyStatus.textContent = 'Copied to clipboard';
      if (resetTimer) window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        copyStatus.textContent = '';
      }, 2500);
    };

    copyBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(emailAddress);
          showCopiedState();
        } else {
          const tempInput = document.createElement('input');
          tempInput.value = emailAddress;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
          showCopiedState();
        }
      } catch {
        copyStatus.textContent = 'Email: ' + emailAddress;
      }
    });
  }

  // 6. Privacy Policy Page: Print Button & Scroll-Spy (privacy.html)
  const printBtn = document.getElementById('print-policy-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  const policySections = document.querySelectorAll('.policy-section[id]');
  const tocLinks = document.querySelectorAll('.privacy-toc__link');
  const regionPills = document.querySelectorAll('.region-pill');

  if (policySections.length > 0 && (tocLinks.length > 0 || regionPills.length > 0)) {
    const setActiveSection = (sectionId) => {
      tocLinks.forEach((link) => {
        const matches = link.getAttribute('href') === `#${sectionId}`;
        link.classList.toggle('is-active', matches);
      });
      regionPills.forEach((pill) => {
        const matches = pill.getAttribute('href') === `#${sectionId}`;
        pill.classList.toggle('is-active', matches);
      });
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        {
          rootMargin: '-18% 0px -68% 0px',
          threshold: 0,
        }
      );

      policySections.forEach((section) => observer.observe(section));
    }

    // Immediate highlight feedback on click
    [...tocLinks, ...regionPills].forEach((anchor) => {
      anchor.addEventListener('click', () => {
        const href = anchor.getAttribute('href');
        if (href && href.startsWith('#')) {
          setActiveSection(href.slice(1));
        }
      });
    });
  }
});
