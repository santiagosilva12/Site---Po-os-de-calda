/**
 * TRANSPORTE EXECUTIVO POÇOS DE CALDAS
 * Main Interactive Scripts (Cleaned for Single Page Landing Page)
 */

document.addEventListener('DOMContentLoaded', () => {
  // Dynamic pace for the hero background video (if enabled)
  const heroVideo = document.querySelector('.hero-video-bg video');
  if (heroVideo) {
    heroVideo.playbackRate = 1.35;
  }

  // Hero Multilingual Content (Subtitle & Highlights Bar)
  const heroTranslations = {
    pt: {
      items: [
        'Transfers para aeroportos (GRU, CGH e VCP) com monitoramento de voo',
        'Viagens corporativas com pontualidade, sigilo absoluto e nota fiscal',
        'Diárias e eventos com motorista particular em veículos de alto padrão'
      ],
      subline: 'Frota executiva revisada, conforto de primeira classe e um único contato dedicado — do orçamento imediato ao desembarque.',
      highlights: ['Atendimento 24h', 'Motoristas credenciados', 'Sul de Minas e São Paulo', 'Monitoramento de voo'],
      contactBtn: 'Fale conosco',
      mobileDesc: 'Transfers, viagens corporativas e diárias com motorista.'
    },
    en: {
      items: [
        'Airport transfers (GRU, CGH & VCP) with real-time flight monitoring',
        'Corporate travel with punctuality, full discretion, and invoicing',
        'Chauffeur by the day and events in high-standard executive vehicles'
      ],
      subline: 'Inspected executive fleet, first-class comfort, and a single dedicated contact — from quick quote to drop-off.',
      highlights: ['24/7 service', 'Vetted chauffeurs', 'Southern Minas & São Paulo', 'Flight monitoring'],
      contactBtn: 'Contact us',
      mobileDesc: 'Airport transfers, corporate travel, and chauffeur by the day.'
    },
    es: {
      items: [
        'Traslados a aeropuertos (GRU, CGH y VCP) con monitoreo de vuelo',
        'Viajes corporativos con puntualidad, discreción total y facturación',
        'Chofer por día y eventos en vehículos ejecutivos de alto nivel'
      ],
      subline: 'Flota ejecutiva revisada, confort de primera clase y un solo contacto dedicado — del presupuesto rápido al destino.',
      highlights: ['Atención 24h', 'Choferes acreditados', 'Sur de Minas y São Paulo', 'Monitoreo de vuelos'],
      contactBtn: 'Contáctenos',
      mobileDesc: 'Traslados al aeropuerto, viajes corporativos y chofer por día.'
    }
  };

  const updateHeroLang = (lang) => {
    const data = heroTranslations[lang] || heroTranslations.pt;
    const subList = document.getElementById('heroSubList');
    const subline = document.getElementById('heroSubline');
    const mobileDesc = document.querySelector('.hero-mobile-desc');
    if (mobileDesc && data.mobileDesc) {
      mobileDesc.textContent = data.mobileDesc;
    }
    if (subList) {
      const items = subList.querySelectorAll('li span');
      items.forEach((span, index) => {
        if (data.items[index]) span.textContent = data.items[index];
      });
    }
    if (subline) {
      subline.textContent = data.subline;
    }
    const highlightTexts = document.querySelectorAll('.hero-highlights-bar .highlight-text');
    if (highlightTexts.length && data.highlights) {
      highlightTexts.forEach((el, index) => {
        if (data.highlights[index]) el.textContent = data.highlights[index];
      });
    }
    const headerContactText = document.querySelector('.btn-header-contact .btn-contact-text');
    if (headerContactText && data.contactBtn) {
      headerContactText.textContent = data.contactBtn;
    }
  };

  // Language Selector (PT | EN | ES - sincronizado desktop, drawer e mobile dropdown)
  const allLangButtons = document.querySelectorAll('.lang-btn, .drawer-lang-btn, .mobile-lang-opt');
  const activeLangCode = document.getElementById('activeLangCode');
  const mobileLangDropdown = document.getElementById('mobileLangDropdown');
  const mobileLangTrigger = document.getElementById('mobileLangTrigger');

  if (mobileLangTrigger && mobileLangDropdown) {
    mobileLangTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = mobileLangDropdown.classList.toggle('open');
      mobileLangTrigger.setAttribute('aria-expanded', isOpen);
    });

    document.addEventListener('click', (e) => {
      if (!mobileLangDropdown.contains(e.target)) {
        mobileLangDropdown.classList.remove('open');
        mobileLangTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  allLangButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const lang = btn.getAttribute('data-lang');
      const inSubdir = /\/(en|es)(\/|$)/.test(window.location.pathname);

      if (lang === 'en') {
        window.location.href = inSubdir ? '../en/' : './en/';
      } else if (lang === 'es') {
        window.location.href = inSubdir ? '../es/' : './es/';
      } else {
        window.location.href = inSubdir ? '../' : './';
      }
    });
  });

  // Mobile Nav Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navLinks.classList.toggle('active');
      const isExpanded = navLinks.classList.contains('active');
      mobileToggle.setAttribute('aria-expanded', isExpanded);
    });

    // Close menu when clicking any nav link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('active') && !navLinks.contains(e.target) && !mobileToggle.contains(e.target)) {
        navLinks.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });

    // Auto-close on resize to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024 && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Header Scroll Effect (Navbar background and compact height on scroll)
  const header = document.querySelector('.header');
  const updateHeaderScrolled = () => {
    if (window.scrollY > 50) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', updateHeaderScrolled, { passive: true });
  updateHeaderScrolled();

  // Floating WhatsApp visibility on mobile (hide during Hero, show after scroll)
  const floatingWa = document.querySelector('.floating-whatsapp');
  const heroSection = document.getElementById('inicio');

  const checkFloatingWaVisibility = () => {
    if (window.innerWidth <= 768) {
      const heroBottom = heroSection ? heroSection.getBoundingClientRect().bottom : 500;
      if (heroBottom > 80) {
        // Hero is visible on mobile screen -> hide floating button
        floatingWa?.classList.add('mobile-hidden');
      } else {
        // Scrolled past hero -> show floating button
        floatingWa?.classList.remove('mobile-hidden');
      }
    } else {
      floatingWa?.classList.remove('mobile-hidden');
    }
  };

  window.addEventListener('scroll', checkFloatingWaVisibility, { passive: true });
  window.addEventListener('resize', checkFloatingWaVisibility);
  checkFloatingWaVisibility();

  // FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all
        faqItems.forEach(i => i.classList.remove('active'));
        
        // Open current if wasn't active
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });

  // Services Category Filter
  const filterButtons = document.querySelectorAll('.service-filter-btn');
  const serviceCards = document.querySelectorAll('.service-card[data-category]');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      serviceCards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCat === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
      const servicesGrid = document.getElementById('servicesGrid');
      if (servicesGrid) {
        servicesGrid.scrollTo({ left: 0, behavior: 'auto' });
      }

      setTimeout(() => {
        if (typeof window.__refreshServiceCarousel === 'function') {
          window.__refreshServiceCarousel(true);
        }
        if (typeof ScrollTrigger !== 'undefined') {
          ScrollTrigger.refresh();
        }
      }, 280);
    });
  });

  // Mobile Scroll-Snap Carousels (Reset para 1º card + Dots + Autoplay 5s suave 800ms compatível com iOS Safari e Android)
  const mobileCarouselConfigs = [
    { container: '.fleet-grid-slim', item: '.fleet-card-slim' },
    { container: '.real-places-grid', item: '.real-place-item' },
    { container: '.services-grid', item: '.service-card', isServices: true },
    { container: '.steps-journey-grid', item: '.step-journey-card' },
    { container: '.exp-grid', item: '.exp-card' }
  ];

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobileCarouselResetters = [];

  mobileCarouselConfigs.forEach(({ container: containerSel, item: itemSel, isServices }) => {
    const track = document.querySelector(containerSel);
    if (!track) return;

    const dotsWrap = document.createElement('div');
    dotsWrap.className = 'mobile-carousel-dots';
    dotsWrap.setAttribute('aria-hidden', 'true');
    track.insertAdjacentElement('afterend', dotsWrap);

    let visibleItems = [];
    let dotButtons = [];
    let activeIdx = 0;
    let scrollTicking = false;
    let isVisible = false;
    let autoplayTimer = null;
    let resumeTimer = null;
    let animFrameId = null;

    const getCardOffsetLeft = (el) => {
      if (!el) return 0;
      return Math.max(0, el.offsetLeft - 20);
    };

    const cancelSmoothAnim = () => {
      if (animFrameId) {
        cancelAnimationFrame(animFrameId);
        animFrameId = null;
        track.style.scrollSnapType = '';
      }
    };

    // Transição suave (~800ms) que funciona de forma confiável no Safari iOS e Chrome Android
    const animateScrollTo = (targetLeft, duration = 800) => {
      cancelSmoothAnim();
      const startLeft = track.scrollLeft;
      const diff = targetLeft - startLeft;
      if (Math.abs(diff) < 1) return;

      track.style.scrollSnapType = 'none';
      const startTime = performance.now();

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        track.scrollLeft = startLeft + diff * eased;

        if (progress < 1) {
          animFrameId = requestAnimationFrame(step);
        } else {
          animFrameId = null;
          track.scrollLeft = targetLeft;
          track.style.scrollSnapType = '';
          updateActiveDot();
        }
      };

      animFrameId = requestAnimationFrame(step);
    };

    const updateActiveDot = () => {
      if (!visibleItems.length || !dotButtons.length) return;
      const currentLeft = track.scrollLeft;
      let closestIdx = 0;
      let minDist = Infinity;

      visibleItems.forEach((el, idx) => {
        const dist = Math.abs(getCardOffsetLeft(el) - currentLeft);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      activeIdx = closestIdx;
      dotButtons.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === closestIdx);
      });
    };

    const stopAutoplay = () => {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    };

    const startAutoplay = () => {
      stopAutoplay();
      if (prefersReducedMotion.matches) return;
      if (window.innerWidth > 768) return;
      if (!isVisible || visibleItems.length <= 1) return;

      autoplayTimer = setInterval(() => {
        if (prefersReducedMotion.matches || window.innerWidth > 768 || !isVisible || visibleItems.length <= 1) {
          stopAutoplay();
          return;
        }
        const nextIdx = (activeIdx + 1) % visibleItems.length;
        activeIdx = nextIdx;
        const targetLeft = nextIdx === 0 ? 0 : getCardOffsetLeft(visibleItems[nextIdx]);
        dotButtons.forEach((dot, idx) => dot.classList.toggle('active', idx === nextIdx));
        animateScrollTo(targetLeft, 800);
      }, 5000);
    };

    const pauseForUser = () => {
      cancelSmoothAnim();
      stopAutoplay();
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        startAutoplay();
      }, 6000);
    };

    const resetToFirst = () => {
      cancelSmoothAnim();
      track.scrollLeft = 0;
      activeIdx = 0;
      dotButtons.forEach((dot, idx) => dot.classList.toggle('active', idx === 0));
    };

    const buildDots = (shouldReset = false) => {
      visibleItems = Array.from(track.querySelectorAll(itemSel)).filter(
        (el) => getComputedStyle(el).display !== 'none'
      );
      dotsWrap.innerHTML = '';
      dotButtons = [];

      if (visibleItems.length <= 1) {
        stopAutoplay();
        if (shouldReset) track.scrollLeft = 0;
        return;
      }

      visibleItems.forEach((el, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'mobile-carousel-dot' + (idx === 0 ? ' active' : '');
        dot.addEventListener('click', () => {
          pauseForUser();
          activeIdx = idx;
          const targetLeft = idx === 0 ? 0 : getCardOffsetLeft(el);
          dotButtons.forEach((d, i) => d.classList.toggle('active', i === idx));
          animateScrollTo(targetLeft, 650);
        });
        dotsWrap.appendChild(dot);
        dotButtons.push(dot);
      });

      if (shouldReset) {
        resetToFirst();
      } else {
        updateActiveDot();
      }

      startAutoplay();
    };

    track.addEventListener(
      'scroll',
      () => {
        if (animFrameId) return;
        if (!scrollTicking) {
          scrollTicking = true;
          requestAnimationFrame(() => {
            updateActiveDot();
            scrollTicking = false;
          });
        }
      },
      { passive: true }
    );

    ['touchstart', 'pointerdown', 'mousedown', 'wheel'].forEach((evt) => {
      track.addEventListener(evt, pauseForUser, { passive: true });
    });
    track.addEventListener('click', pauseForUser);

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isVisible = entry.isIntersecting;
            if (isVisible) {
              startAutoplay();
            } else {
              cancelSmoothAnim();
              stopAutoplay();
            }
          });
        },
        { threshold: 0.2 }
      );
      observer.observe(track);
    }

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        cancelSmoothAnim();
        stopAutoplay();
      } else {
        startAutoplay();
      }
    });

    buildDots(true);
    mobileCarouselResetters.push(resetToFirst);
    if (isServices) {
      window.__refreshServiceCarousel = buildDots;
    }
  });

  // Garante início no 1º card mesmo se o navegador restaurar a rolagem após load/pageshow
  const resetAllMobileCarousels = () => {
    if (window.innerWidth <= 768) {
      mobileCarouselResetters.forEach((fn) => fn());
    }
  };
  window.addEventListener('load', () => {
    resetAllMobileCarousels();
    setTimeout(resetAllMobileCarousels, 120);
  });
  window.addEventListener('pageshow', () => {
    resetAllMobileCarousels();
    setTimeout(resetAllMobileCarousels, 120);
  });

  // Smooth scroll for anchor links (with fixed header offset) + active nav tracking
  const headerNavLinks = Array.from(document.querySelectorAll('.nav-links .nav-link[href^="#"]'));
  const navTargets = headerNavLinks
    .map(link => {
      const id = link.getAttribute('href');
      const section = id && id !== '#' ? document.querySelector(id) : null;
      return section ? { id, link, section } : null;
    })
    .filter(Boolean);

  const setActiveNavLink = (targetId) => {
    headerNavLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === targetId);
    });
  };

  const updateActiveNavOnScroll = () => {
    const headerHeight = header ? header.offsetHeight : 80;
    const scrollPos = window.scrollY + headerHeight + 80;
    let currentId = '#inicio';

    navTargets.forEach(({ id, section }) => {
      if (section.offsetTop <= scrollPos) {
        currentId = id;
      }
    });

    // If user reached the bottom of the page, highlight the last nav section (#faq)
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40 && navTargets.length) {
      currentId = navTargets[navTargets.length - 1].id;
    }

    setActiveNavLink(currentId);
  };

  window.addEventListener('scroll', updateActiveNavOnScroll, { passive: true });
  updateActiveNavOnScroll();

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          const headerHeight = header ? header.offsetHeight : 80;
          const targetTop = targetId === '#inicio'
            ? 0
            : Math.max(0, targetElement.getBoundingClientRect().top + window.scrollY - headerHeight);

          window.scrollTo({
            top: targetTop,
            behavior: 'smooth'
          });

          if (navTargets.some(t => t.id === targetId)) {
            setActiveNavLink(targetId);
          }
        }
      }
    });
  });

  // Lightbox / Zoom for Real Trips Photos (#trajetos)
  const realPlaceItems = Array.from(document.querySelectorAll('.real-place-item'));
  const lightbox = document.getElementById('photoLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let activePhotoIdx = 0;

  if (lightbox && lightboxImg && realPlaceItems.length > 0) {
    const showLightboxPhoto = (index) => {
      activePhotoIdx = (index + realPlaceItems.length) % realPlaceItems.length;
      const item = realPlaceItems[activePhotoIdx];
      const img = item.querySelector('img');
      const caption = item.querySelector('h4');
      if (img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt || '';
      }
      if (lightboxCaption) {
        lightboxCaption.textContent = caption ? caption.textContent.trim() : '';
      }
    };

    const openLightbox = (index) => {
      showLightboxPhoto(index);
      lightbox.hidden = false;
      void lightbox.offsetWidth;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
      setTimeout(() => {
        if (!lightbox.classList.contains('open')) {
          lightbox.hidden = true;
        }
      }, 220);
    };

    realPlaceItems.forEach((item, idx) => {
      item.setAttribute('tabindex', '0');
      item.setAttribute('role', 'button');
      item.addEventListener('click', () => openLightbox(idx));
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    });

    lightboxClose?.addEventListener('click', closeLightbox);
    lightboxPrev?.addEventListener('click', (e) => {
      e.stopPropagation();
      showLightboxPhoto(activePhotoIdx - 1);
    });
    lightboxNext?.addEventListener('click', (e) => {
      e.stopPropagation();
      showLightboxPhoto(activePhotoIdx + 1);
    });

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showLightboxPhoto(activePhotoIdx - 1);
      if (e.key === 'ArrowRight') showLightboxPhoto(activePhotoIdx + 1);
    });
  }

  // Fleet Interactive Carousel
  const fleetTrack = document.getElementById('fleetTrack');
  const fleetSlides = document.querySelectorAll('.fleet-slide');
  const fleetPrev = document.getElementById('fleetPrev');
  const fleetNext = document.getElementById('fleetNext');
  const fleetDots = document.querySelectorAll('.fleet-dot');
  
  if (fleetTrack && fleetSlides.length > 0) {
    let currentSlide = 0;
    const totalSlides = fleetSlides.length;

    function goToSlide(index) {
      if (index < 0) {
        currentSlide = totalSlides - 1;
      } else if (index >= totalSlides) {
        currentSlide = 0;
      } else {
        currentSlide = index;
      }

      fleetTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

      // Update dots
      fleetDots.forEach((dot, i) => {
        if (i === currentSlide) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }

    if (fleetPrev) {
      fleetPrev.addEventListener('click', () => {
        goToSlide(currentSlide - 1);
      });
    }

    if (fleetNext) {
      fleetNext.addEventListener('click', () => {
        goToSlide(currentSlide + 1);
      });
    }

    fleetDots.forEach(dot => {
      dot.addEventListener('click', () => {
        const targetIndex = parseInt(dot.getAttribute('data-index'), 10);
        goToSlide(targetIndex);
      });
    });

    // Touch Swipe Support for Mobile
    let startX = 0;
    let endX = 0;
    fleetTrack.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });

    fleetTrack.addEventListener('touchend', (e) => {
      endX = e.changedTouches[0].clientX;
      const diffX = startX - endX;
      if (Math.abs(diffX) > 40) {
        if (diffX > 0) {
          goToSlide(currentSlide + 1);
        } else {
          goToSlide(currentSlide - 1);
        }
      }
    }, { passive: true });
  }

  // Fast Quote Form (FourVIP Style)
  const quoteForm = document.getElementById('fastQuoteForm');
  const quoteTabBtns = document.querySelectorAll('.quote-tab-btn');
  let currentQuoteType = 'Orçamento';

  if (quoteTabBtns.length > 0) {
    quoteTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        quoteTabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentQuoteType = btn.getAttribute('data-type') || 'Orçamento';
        
        const submitBtn = document.getElementById('btnSubmitQuote');
        if (submitBtn) {
          submitBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.586 1.841.879 2.791.879 3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.587-5.765-5.768-5.765zm3.385 8.163c-.145.411-.744.757-1.026.787-.278.029-.637.135-2.07-.464-1.724-.72-2.827-2.483-2.912-2.597-.085-.114-.701-.933-.701-1.776 0-.843.439-1.258.596-1.428.156-.17.341-.213.455-.213.114 0 .228.001.328.006.105.006.246-.04.385.293.145.349.497 1.213.54 1.301.043.088.072.19.014.305-.058.115-.087.187-.173.287-.086.1-.181.223-.258.299-.086.085-.176.178-.076.35.1.171.444.733.953 1.186.655.584 1.207.765 1.378.851.171.086.271.072.371-.043.1-.115.428-.499.542-.671.114-.171.228-.143.385-.086.157.057.999.471 1.17.557.171.086.285.128.328.199.043.072.043.414-.102.825z"/></svg>
            ${currentQuoteType === 'Reserva' ? 'Confirmar Reserva no WhatsApp' : 'Enviar pelo WhatsApp'}
          `;
        }
      });
    });
  }

  // Set default date and time if empty
  const quoteDateInput = document.getElementById('quoteData');
  const quoteTimeInput = document.getElementById('quoteHora');
  if (quoteDateInput && !quoteDateInput.value) {
    const today = new Date();
    today.setDate(today.getDate() + 1); // Tomorrow
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    quoteDateInput.value = `${yyyy}-${mm}-${dd}`;
  }
  if (quoteTimeInput && !quoteTimeInput.value) {
    quoteTimeInput.value = '08:00';
  }

  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('quoteNome')?.value.trim() || '';
      const origem = document.getElementById('quoteOrigem')?.value.trim() || '';
      const destino = document.getElementById('quoteDestino')?.value.trim() || '';
      const data = document.getElementById('quoteData')?.value || '';
      const hora = document.getElementById('quoteHora')?.value || '';
      const passageiros = document.getElementById('quotePassageiros')?.value || '';
      const veiculo = document.getElementById('quoteVeiculo')?.value || '';

      // Format date nicely (DD/MM/YYYY)
      let formattedDate = data;
      if (data && data.includes('-')) {
        const parts = data.split('-');
        formattedDate = `${parts[2]}/${parts[1]}/${parts[0]}`;
      }

      let msg = `Olá! Gostaria de um *${currentQuoteType}* de Transporte Executivo:\n\n`;
      if (nome) msg += `👤 *Nome:* ${nome}\n`;
      if (origem) msg += `📍 *Origem:* ${origem}\n`;
      if (destino) msg += `🏁 *Destino:* ${destino}\n`;
      if (formattedDate) msg += `📅 *Data:* ${formattedDate}\n`;
      if (hora) msg += `⏰ *Horário:* ${hora}\n`;
      if (passageiros) msg += `👥 *Passageiros:* ${passageiros}\n`;
      if (veiculo) msg += `🚗 *Veículo:* ${veiculo}\n`;
      msg += `\nAguardo proposta formal por escrito. Obrigado!`;

      const encoded = encodeURIComponent(msg);
      window.open(`https://wa.me/5535999990000?text=${encoded}`, '_blank');
    });
  }

  // ==========================================================================
  // PROGRESSIVE WEB APP (PWA) - SERVICE WORKER & INSTALL PROMPT
  // ==========================================================================
  // 1. Service Worker Registration
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      const swPath = /\/(en|es)(\/|$)/.test(window.location.pathname) ? '../sw.js' : './sw.js';
      navigator.serviceWorker.register(swPath)
        .then(reg => {
          console.log('[PWA] ServiceWorker registrado com sucesso:', reg.scope);
        })
        .catch(err => {
          console.warn('[PWA] Falha ao registrar ServiceWorker:', err);
        });
    });
  }

  // 2. Custom Install Banner Handling
  let deferredPrompt = null;
  const pwaInstallBanner = document.getElementById('pwaInstallBanner');
  const btnPwaInstall = document.getElementById('btnPwaInstall');
  const btnPwaDismiss = document.getElementById('btnPwaDismiss');

  window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent the mini-infobar from appearing on mobile
    e.preventDefault();
    deferredPrompt = e;

    // Check if user previously dismissed in this session
    if (sessionStorage.getItem('pwa_dismissed') === 'true') {
      return;
    }

    // Show the custom install banner with slight delay for smooth appearance
    if (pwaInstallBanner) {
      setTimeout(() => {
        pwaInstallBanner.style.display = 'flex';
      }, 2500);
    }
  });

  if (btnPwaInstall) {
    btnPwaInstall.addEventListener('click', async () => {
      if (!deferredPrompt) return;
      pwaInstallBanner.style.display = 'none';
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      console.log(`[PWA] Usuário respondeu ao prompt de instalação: ${outcome}`);
      deferredPrompt = null;
    });
  }

  if (btnPwaDismiss) {
    btnPwaDismiss.addEventListener('click', () => {
      if (pwaInstallBanner) {
        pwaInstallBanner.style.display = 'none';
        sessionStorage.setItem('pwa_dismissed', 'true');
      }
    });
  }

  window.addEventListener('appinstalled', () => {
    console.log('[PWA] Aplicativo instalado com sucesso na tela inicial!');
    if (pwaInstallBanner) {
      pwaInstallBanner.style.display = 'none';
    }
    deferredPrompt = null;
  });

  // ==========================================================================
  // ANIMAÇÕES SUAVES COM GSAP + SCROLLTRIGGER
  // Respeita prefers-reduced-motion; conteúdo sempre visível caso JS falhe.
  // ==========================================================================
  const initScrollAnimations = () => {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    try {
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true });

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: '(min-width: 769px) and (prefers-reduced-motion: no-preference)',
          isMobile: '(max-width: 768px) and (prefers-reduced-motion: no-preference)'
        },
        (context) => {
          const { isMobile } = context.conditions;
          const dur = isMobile ? 0.6 : 0.8;
          const titleDur = isMobile ? 0.65 : 0.85;
          const offsetY = isMobile ? 18 : 26;
          const cardStagger = isMobile ? 0.08 : 0.1;
          const ease = 'power3.out';
          const triggerStart = isMobile ? 'top 90%' : 'top 86%';

          // 1. CAPA (HERO) — sequência suave ao carregar a página
          const heroTl = gsap.timeline({ defaults: { ease, clearProps: 'transform,opacity' } });
          const heroTag = document.querySelector('.hero-tag');
          const heroTitle = document.querySelector('.hero-title');
          const heroChecks = document.querySelectorAll('.hero-sub-list li');
          const heroCta = document.querySelector('.hero-cta-group');

          if (heroTag) {
            heroTl.from(heroTag, { opacity: 0, duration: isMobile ? 0.55 : 0.65 });
          }
          if (heroTitle) {
            heroTl.from(
              heroTitle,
              { opacity: 0, y: offsetY, duration: titleDur },
              '-=0.35'
            );
          }
          if (heroChecks.length) {
            heroTl.from(
              heroChecks,
              { opacity: 0, y: isMobile ? 14 : 20, duration: isMobile ? 0.55 : 0.65, stagger: 0.09 },
              '-=0.45'
            );
          }
          if (heroCta) {
            heroTl.from(
              heroCta,
              { opacity: 0, y: isMobile ? 14 : 20, duration: isMobile ? 0.55 : 0.7 },
              '-=0.35'
            );
          }

          // Helper: elemento único com fade-up uma única vez
          const fadeUpSingle = (selector, customY = offsetY) => {
            document.querySelectorAll(selector).forEach((el) => {
              gsap.from(el, {
                opacity: 0,
                y: customY,
                duration: dur,
                ease,
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: el,
                  start: triggerStart,
                  once: true
                }
              });
            });
          };

          // Helper: grupo de cards/elementos com fade-up em sequência (stagger ~0.1s)
          const fadeUpGroup = (containerSelector, itemSelector, customStagger = cardStagger) => {
            document.querySelectorAll(containerSelector).forEach((container) => {
              const items = container.querySelectorAll(itemSelector);
              if (!items.length) return;
              gsap.from(items, {
                opacity: 0,
                y: offsetY,
                duration: dur,
                stagger: customStagger,
                ease,
                clearProps: 'transform,opacity',
                scrollTrigger: {
                  trigger: container,
                  start: triggerStart,
                  once: true
                }
              });
            });
          };

          // 2. SOBRE NÓS (#sobre)
          fadeUpGroup('.about-visual-stack', '.about-main-image, .about-stat-card', 0.12);
          fadeUpGroup('.about-text', '.section-tag, .section-title, .section-subtitle', 0.09);
          fadeUpGroup('.about-highlights-grid', '.about-highlight-box');
          fadeUpSingle('.about-text > .btn', isMobile ? 14 : 20);

          // 3. FROTA (#frota)
          fadeUpSingle('.fleet-section .section-header');
          fadeUpGroup('.fleet-grid-slim', '.fleet-card-slim');
          fadeUpSingle('.fleet-blindado-banner');

          // 4. TRAJETOS REAIS (#trajetos)
          fadeUpSingle('.real-places-section .section-header');
          fadeUpGroup('.real-places-grid', '.real-place-item');

          // 5. SERVIÇOS (#servicos)
          fadeUpSingle('.services-section .section-header');
          fadeUpSingle('.services-filter', isMobile ? 14 : 20);
          fadeUpGroup('.services-grid', '.service-card');

          // 6. COMO FUNCIONA (#passo-a-passo)
          fadeUpSingle('.steps-section .section-header');
          fadeUpGroup('.steps-journey-grid', '.step-journey-card');

          // 7. DIFERENCIAIS / POR QUE ESCOLHER (#diferenciais)
          fadeUpGroup('.why-text', '.section-tag, .section-title, .section-subtitle, .btn', 0.09);
          fadeUpGroup('.why-features', '.feature-box');

          // 8. EXPERIÊNCIA / AVALIAÇÕES (#experiencia)
          fadeUpSingle('.exp-header');
          fadeUpGroup('.exp-grid', '.exp-card');
          fadeUpSingle('.exp-footer', isMobile ? 14 : 20);

          // 9. PERGUNTAS FREQUENTES (#faq)
          fadeUpSingle('.faq-section .section-header');
          fadeUpGroup('.faq-accordion', '.faq-item', 0.08);

          // 10. CTA BANNER & RODAPÉ
          fadeUpGroup('.cta-banner-content', '.cta-text, .cta-buttons', 0.12);
          fadeUpGroup('.footer-grid', '.footer-col');
        }
      );

      window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    } catch (err) {
      console.warn('[GSAP] Fallback sem animações:', err);
    }
  };

  initScrollAnimations();
});
