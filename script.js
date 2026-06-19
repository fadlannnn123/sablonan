/* ============================================
   SABLON, BORDIR & CLOTHING APPAREL
   Company Profile — Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* -----------------------------------------
     1. PRELOADER
     ----------------------------------------- */
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('hidden');
        // Remove from DOM after animation
        setTimeout(() => preloader.remove(), 600);
      }, 400);
    });
  }


  /* -----------------------------------------
     2. AOS (Animate On Scroll) INIT
     ----------------------------------------- */
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
      easing: 'ease-out-cubic',
    });
  }


  /* -----------------------------------------
     3. NAVBAR SCROLL EFFECT
     ----------------------------------------- */
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const SCROLL_THRESHOLD = 50;

  const handleNavbarScroll = () => {
    if (!navbar) return;
    const scrolled = window.scrollY > SCROLL_THRESHOLD;
    navbar.classList.toggle('navbar-scrolled', scrolled);

    // Update nav link colors based on scroll state
    navLinks.forEach(link => {
      if (link.closest('.mobile-menu')) return; // skip mobile menu links
      if (scrolled) {
        link.style.color = '';  // let CSS handle scrolled colors
      } else {
        // On hero (transparent navbar), links should be white
        if (navbar.dataset.transparent === 'true') {
          link.style.color = '';
        }
      }
    });
  };

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // initial check


  /* -----------------------------------------
     4. MOBILE MENU TOGGLE
     ----------------------------------------- */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileOverlay = document.querySelector('.mobile-menu-overlay');
  const mobileNavLinks = document.querySelectorAll('.mobile-menu .nav-link');

  const openMobileMenu = () => {
    if (!hamburger || !mobileMenu) return;
    hamburger.classList.add('active');
    mobileMenu.classList.add('open');
    if (mobileOverlay) mobileOverlay.classList.add('visible');
    document.body.style.overflow = 'hidden';
  };

  const closeMobileMenu = () => {
    if (!hamburger || !mobileMenu) return;
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    if (mobileOverlay) mobileOverlay.classList.remove('visible');
    document.body.style.overflow = '';
  };

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu?.classList.contains('open');
      isOpen ? closeMobileMenu() : openMobileMenu();
    });
  }

  // Close on nav link click
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  // Close on overlay click
  if (mobileOverlay) {
    mobileOverlay.addEventListener('click', closeMobileMenu);
  }

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (mobileMenu?.classList.contains('open') &&
        !mobileMenu.contains(e.target) &&
        !hamburger?.contains(e.target)) {
      closeMobileMenu();
    }
  });

  // Close on resize to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768 && mobileMenu?.classList.contains('open')) {
      closeMobileMenu();
    }
  });


  /* -----------------------------------------
     5. ACTIVE NAV LINK (Intersection Observer)
     ----------------------------------------- */
  const sections = document.querySelectorAll('section[id]');

  if (sections.length > 0) {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0,
    };

    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');

          // Update desktop nav links
          document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach(section => navObserver.observe(section));
  }


  /* -----------------------------------------
     6. SMOOTH SCROLL FOR ANCHOR LINKS
     ----------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#' || targetId === '#!') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();

      const navbarHeight = navbar ? navbar.offsetHeight : 0;
      const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - navbarHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    });
  });


  /* -----------------------------------------
     7. PORTFOLIO FILTER
     ----------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.dataset.filter || 'all';

      portfolioItems.forEach(item => {
        const category = item.dataset.category;

        if (filterValue === 'all' || category === filterValue) {
          item.classList.remove('hidden');
          item.style.animation = 'fadeInUp 0.5s ease forwards';
        } else {
          item.classList.add('hidden');
          item.style.animation = '';
        }
      });
    });
  });


  /* -----------------------------------------
     8. PORTFOLIO MODAL
     ----------------------------------------- */
  const modal = document.getElementById('portfolioModal');
  const modalContent = modal?.querySelector('.modal-content');
  const modalClose = modal?.querySelector('.modal-close');
  const modalBackdrop = modal?.querySelector('.modal-backdrop');
  const modalImage = modal?.querySelector('.modal-image');
  const modalTitle = modal?.querySelector('.modal-title');
  const modalDescription = modal?.querySelector('.modal-description');

  const openModal = (item) => {
    if (!modal) return;

    // Get data from clicked item
    const title = item.dataset.title || item.querySelector('h4')?.textContent || 'Portfolio Item';
    const description = item.dataset.description || '';
    const imgSrc = item.querySelector('img')?.src;

    // Populate modal
    if (modalTitle) modalTitle.textContent = title;
    if (modalDescription) modalDescription.textContent = description;

    if (modalImage) {
      if (imgSrc) {
        modalImage.innerHTML = `<img src="${imgSrc}" alt="${title}" class="w-full rounded-t-2xl">`;
      } else {
        modalImage.innerHTML = `
          <div class="img-placeholder" style="min-height: 350px; border-radius: var(--radius-lg) var(--radius-lg) 0 0;">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
            </svg>
            <span>Preview gambar</span>
          </div>`;
      }
    }

    modal.classList.add('active');
    document.body.classList.add('modal-open');
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
  };

  // Click portfolio items to open modal
  portfolioItems.forEach(item => {
    item.addEventListener('click', () => openModal(item));
  });

  // Close modal events
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

  // Close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('active')) {
      closeModal();
    }
  });


  /* -----------------------------------------
     9. COUNTER ANIMATION
     ----------------------------------------- */
  const counters = document.querySelectorAll('[data-counter]');

  if (counters.length > 0) {
    const animateCounter = (el) => {
      const target = parseInt(el.dataset.counter, 10);
      const suffix = el.dataset.suffix || '';
      const duration = 2000; // ms
      const startTime = performance.now();

      const update = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);

        el.textContent = current.toLocaleString('id-ID') + suffix;

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = target.toLocaleString('id-ID') + suffix;
        }
      };

      requestAnimationFrame(update);
    };

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach(counter => counterObserver.observe(counter));
  }


  /* -----------------------------------------
     10. SWIPER TESTIMONIALS
     ----------------------------------------- */
  if (typeof Swiper !== 'undefined') {
    const testimonialSwiper = new Swiper('.testimonial-swiper', {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
        },
        1024: {
          slidesPerView: 3,
        },
      },
    });
  }


  /* -----------------------------------------
     11. BACK TO TOP BUTTON
     ----------------------------------------- */
  const backToTop = document.querySelector('.back-to-top');
  const BACK_TOP_THRESHOLD = 500;

  if (backToTop) {
    const handleBackToTop = () => {
      backToTop.classList.toggle('visible', window.scrollY > BACK_TOP_THRESHOLD);
    };

    window.addEventListener('scroll', handleBackToTop, { passive: true });
    handleBackToTop(); // initial check

    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    });
  }


  /* -----------------------------------------
     12. CONTACT FORM VALIDATION
     ----------------------------------------- */
  const contactForm = document.querySelector('.contact-form');

  if (contactForm) {
    const validateField = (field) => {
      const value = field.value.trim();
      const errorEl = field.parentElement?.querySelector('.field-error');
      let isValid = true;

      // Required check
      if (field.hasAttribute('required') && !value) {
        isValid = false;
        field.classList.add('error');
        if (errorEl) {
          errorEl.textContent = 'Field ini wajib diisi';
          errorEl.classList.add('visible');
        }
      }
      // Email check
      else if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          isValid = false;
          field.classList.add('error');
          if (errorEl) {
            errorEl.textContent = 'Format email tidak valid';
            errorEl.classList.add('visible');
          }
        }
      }
      // Phone check
      else if (field.type === 'tel' && value) {
        const phoneRegex = /^[0-9+\-() ]{8,}$/;
        if (!phoneRegex.test(value)) {
          isValid = false;
          field.classList.add('error');
          if (errorEl) {
            errorEl.textContent = 'Format nomor telepon tidak valid';
            errorEl.classList.add('visible');
          }
        }
      }

      if (isValid) {
        field.classList.remove('error');
        if (errorEl) {
          errorEl.textContent = '';
          errorEl.classList.remove('visible');
        }
      }

      return isValid;
    };

    // Real-time validation on blur
    const formFields = contactForm.querySelectorAll('input, textarea, select');
    formFields.forEach(field => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.classList.contains('error')) {
          validateField(field);
        }
      });
    });

    // Form submit
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let allValid = true;
      formFields.forEach(field => {
        if (!validateField(field)) {
          allValid = false;
        }
      });

      if (allValid) {
        // Show success feedback
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        if (submitBtn) {
          const originalText = submitBtn.innerHTML;
          submitBtn.innerHTML = `
            <svg class="animate-spin -ml-1 mr-2 h-5 w-5 inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
            </svg>
            Mengirim...
          `;
          submitBtn.disabled = true;

          // Simulate sending (replace with actual form handling)
          setTimeout(() => {
            submitBtn.innerHTML = '✓ Pesan Terkirim!';
            submitBtn.classList.remove('bg-blue-600');
            submitBtn.classList.add('bg-green-500');

            setTimeout(() => {
              submitBtn.innerHTML = originalText;
              submitBtn.disabled = false;
              submitBtn.classList.remove('bg-green-500');
              submitBtn.classList.add('bg-blue-600');
              contactForm.reset();
            }, 2500);
          }, 1500);
        }
      }
    });
  }


  /* -----------------------------------------
     13. SCROLL PROGRESS (optional)
     ----------------------------------------- */
  const scrollProgress = document.querySelector('.scroll-progress');
  if (scrollProgress) {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      scrollProgress.style.width = `${progress}%`;
    }, { passive: true });
  }


  /* -----------------------------------------
     14. LAZY LOAD IMAGES (native fallback)
     ----------------------------------------- */
  if ('loading' in HTMLImageElement.prototype) {
    // Browser supports native lazy loading
    document.querySelectorAll('img[data-src]').forEach(img => {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    });
  } else {
    // Fallback: use IntersectionObserver
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    }, { rootMargin: '100px' });

    lazyImages.forEach(img => imageObserver.observe(img));
  }


  /* -----------------------------------------
     15. CURRENT YEAR (footer)
     ----------------------------------------- */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }


  /* -----------------------------------------
     16. LOG READY
     ----------------------------------------- */
  console.log('%c✦ Sablon, Bordir & Clothing Apparel — Website Ready', 'color: #2563EB; font-weight: bold; font-size: 14px;');

});
