/* =========================================================
   ANKA Digital Studio — Diamond Cursor + Hero Slide + Strip Tabs + Metrics + Horizontal Scroll
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('is-done');
      document.body.classList.add('is-loaded');
    }, 600);
  });
  setTimeout(() => {
    preloader.classList.add('is-done');
    document.body.classList.add('is-loaded');
  }, 1600);

  const progressBar = document.getElementById('scrollProgress');
  const header = document.getElementById('siteHeader');
  const heroWrapper = document.getElementById('top');
  const slides = document.querySelectorAll('.hero-slide');
  const heroLinks = document.querySelectorAll('.hero-slide .editorial-link');
  const railButtons = document.querySelectorAll('.rail-num');
  let currentSlide = 0;

  if (heroWrapper) {
    heroWrapper.setAttribute('data-active-slide', '0');
  }

  const hSection = document.querySelector('.projects-horizontal-wrapper');
  const hTrack = document.getElementById('projectsTrack');
  const hFill = document.getElementById('hProgressFill');
  const hCounter = document.getElementById('projectsCounter');
  const hCards = document.querySelectorAll('.h-project-card');
  let maxHorizontalMove = 0;

  const updateHorizontalHeight = () => {
    if (!hSection || !hTrack) return;
    maxHorizontalMove = Math.max(0, hTrack.scrollWidth - window.innerWidth + 140);
    hSection.style.height = `${window.innerHeight + maxHorizontalMove}px`;
  };

  window.addEventListener('resize', updateHorizontalHeight);
  window.addEventListener('load', updateHorizontalHeight);
  updateHorizontalHeight();

  const setActiveSlide = (nextIndex) => {
    if (nextIndex === currentSlide || !slides[nextIndex]) return;

    const prevEl = slides[currentSlide];
    const nextEl = slides[nextIndex];

    prevEl.classList.remove('is-active');
    prevEl.classList.add('is-exit');
    setTimeout(() => prevEl.classList.remove('is-exit'), 650);

    nextEl.classList.add('is-active');
    railButtons.forEach((btn, idx) => btn.classList.toggle('active', idx === nextIndex));

    if (heroWrapper) {
      heroWrapper.setAttribute('data-active-slide', String(nextIndex));
    }
    currentSlide = nextIndex;
  };

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = `${docHeight > 0 ? (scrollTop / docHeight) * 100 : 0}%`;

    header.classList.toggle('is-scrolled', scrollTop > 40);

    if (heroWrapper && slides.length > 0) {
      const scrollableHeroHeight = heroWrapper.offsetHeight - window.innerHeight;
      if (scrollableHeroHeight > 0) {
        const ratio = Math.min(Math.max(scrollTop / scrollableHeroHeight, 0), 1);
        const clampedRatio = Math.min(ratio, 0.999);
        setActiveSlide(Math.floor(clampedRatio * slides.length));

        const lineFill = (0.25 + ratio * 0.75).toFixed(3);
        heroLinks.forEach((link) => link.style.setProperty('--line-progress', lineFill));
      }
    }

    if (hSection && hTrack) {
      const sectionTop = hSection.offsetTop;
      const scrollable = hSection.offsetHeight - window.innerHeight;
      if (scrollable > 0) {
        const progress = Math.min(Math.max((scrollTop - sectionTop) / scrollable, 0), 1);
        hTrack.style.transform = `translate3d(${-progress * maxHorizontalMove}px, 0, 0)`;
        if (hFill) hFill.style.width = `${progress * 100}%`;

        if (hCounter && hCards.length > 0) {
          const activeCardIndex = Math.min(hCards.length, Math.floor(progress * hCards.length) + 1);
          const pad = (n) => String(n).padStart(2, '0');
          hCounter.textContent = `${pad(activeCardIndex)} / ${pad(hCards.length)}`;
        }
      }
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  railButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetIndex = Number(btn.dataset.slide);
      const scrollableHeroHeight = heroWrapper.offsetHeight - window.innerHeight;
      const step = scrollableHeroHeight / slides.length;
      window.scrollTo({ top: Math.round(step * targetIndex + 10), behavior: 'smooth' });
    });
  });

  // Hizmetler Sekmeleri
  const stripTabs = document.querySelectorAll('.strip-tab');
  const stripPanels = document.querySelectorAll('.strip-panel');
  const activateStripService = (id) => {
    stripTabs.forEach((tab) => {
      const active = tab.dataset.service === id;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    stripPanels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.dataset.detail === id);
    });
  };
  stripTabs.forEach((tab) => {
    tab.addEventListener('click', () => activateStripService(tab.dataset.service));
    tab.addEventListener('mouseenter', () => activateStripService(tab.dataset.service));
  });

  // Scroll Reveal
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // Rakamlarla Anka Sayacı (Sakin, kademeli ve yumuşak sayım)
  const metricsList = document.querySelector('.metrics-compact-list');
  if (metricsList) {
    const metricItems = metricsList.querySelectorAll('.metric-mini');
    let metricsStarted = false;

    const easeOutQuint = (t) => 1 - Math.pow(1 - t, 5);

    const animateMetrics = () => {
      if (metricsStarted) return;
      metricsStarted = true;
      metricsList.classList.add('is-animated');

      metricItems.forEach((item, idx) => {
        const target = Number(item.dataset.target || 0);
        const suffix = item.dataset.suffix || '';
        const numEl = item.querySelector('strong');
        if (!numEl) return;

        const delay = idx * 170;
        const duration = 1850;
        let lastText = '';

        setTimeout(() => {
          const start = performance.now();
          const tick = (now) => {
            const rawP = Math.min((now - start) / duration, 1);
            const blended = rawP * 0.25 + easeOutQuint(rawP) * 0.75;
            const current = rawP >= 1 ? target : Math.round(target * blended);
            const nextText = `${current}${suffix}`;

            if (nextText !== lastText) {
              numEl.textContent = nextText;
              lastText = nextText;
            }

            if (rawP < 1) {
              requestAnimationFrame(tick);
            }
          };
          requestAnimationFrame(tick);
        }, delay);
      });
    };

    const checkMetricsInView = () => {
      if (metricsStarted) return;
      const rect = metricsList.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        animateMetrics();
      }
    };

    if ('IntersectionObserver' in window) {
      const metricsObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            animateMetrics();
            metricsObserver.disconnect();
          }
        },
        { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
      );
      metricsObserver.observe(metricsList);
    }

    window.addEventListener('scroll', checkMetricsInView, { passive: true });
    window.addEventListener('resize', checkMetricsInView, { passive: true });
    requestAnimationFrame(checkMetricsInView);
  }

  // Diamond Cursor
  const core = document.querySelector('.cursor-core');
  const halo = document.querySelector('.cursor-halo');
  const label = document.querySelector('.cursor-label');

  if (core && halo && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = 0, mouseY = 0, haloX = 0, haloY = 0;
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      core.style.opacity = '1'; halo.style.opacity = '1';
      core.style.left = `${mouseX}px`; core.style.top = `${mouseY}px`;
    });
    const animateHalo = () => {
      haloX += (mouseX - haloX) * 0.12; haloY += (mouseY - haloY) * 0.12;
      halo.style.left = `${haloX}px`; halo.style.top = `${haloY}px`;
      requestAnimationFrame(animateHalo);
    };
    animateHalo();

    document.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('mouseenter', () => { halo.classList.add('is-link'); core.classList.add('is-link'); });
      el.addEventListener('mouseleave', () => { halo.classList.remove('is-link'); core.classList.remove('is-link'); });
    });
    document.querySelectorAll('[data-cursor]').forEach((el) => {
      el.addEventListener('mouseenter', () => { halo.classList.add('is-label'); core.classList.add('is-hidden'); label.textContent = el.dataset.cursor; });
      el.addEventListener('mouseleave', () => { halo.classList.remove('is-label'); core.classList.remove('is-hidden'); label.textContent = ''; });
    });
  }

  // Magnetic Buttons
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.magnetic').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - rect.left - rect.width / 2) * 0.2}px, ${(e.clientY - rect.top - rect.height / 2) * 0.2}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = 'translate(0, 0)'; });
    });
  }

  // Mobile Menu
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  menuToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  });
  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => { mobileMenu.classList.remove('is-open'); menuToggle.setAttribute('aria-expanded', 'false'); });
  });

  // Modals
  const PROJECT_SLUGS = {
    'Başarı Hastanesi': 'ozel-basari-hastanesi',
    'Bahadır Group': 'bahadir-group',
    'Öz Börek': 'oz-borek',
    'Dr. Recep Ceviz': 'dr-recep-ceviz-klinigi',
    'Tekirdağ Perde Sarayı': 'tekirdag-perde-sarayi',
  };

  const projectModal = document.getElementById('projectModal');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalMeta = document.getElementById('modalMeta');
  const modalDesc = document.getElementById('modalDesc');
  const modalDetailLink = document.getElementById('modalDetailLink');

  hCards.forEach((card) => {
    card.addEventListener('click', () => {
      const title = card.dataset.title || '';
      const slug = PROJECT_SLUGS[title] || 'bahadir-group';

      modalImg.src = card.dataset.img;
      modalImg.alt = title;
      modalTitle.textContent = title;
      modalMeta.textContent = `${card.dataset.category} — ${card.dataset.year}`;
      modalDesc.textContent = card.dataset.desc;

      if (modalDetailLink) {
        modalDetailLink.href = `proje-detay.html?proje=${slug}`;
      }

      projectModal.classList.add('is-open');
      projectModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeProjectModal = () => {
    projectModal.classList.remove('is-open');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  document.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeProjectModal));

  const contactModal = document.getElementById('contactModal');
  const openContactBtn = document.getElementById('openContactModal');
  const headerContactBtn = document.getElementById('headerContactBtn');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  const openContactModal = () => {
    if (!contactModal) return;
    contactModal.classList.add('is-open');
    contactModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  if (openContactBtn) {
    openContactBtn.addEventListener('click', openContactModal);
  }

  if (headerContactBtn) {
    headerContactBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openContactModal();
    });
  }

  const closeContactModal = () => {
    contactModal.classList.remove('is-open');
    contactModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  document.querySelectorAll('[data-close-contact]').forEach((el) => el.addEventListener('click', closeContactModal));

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formStatus.textContent = 'Mesajınız alındı. En kısa sürede dönüş yapacağız.';
    contactForm.reset();
    setTimeout(closeContactModal, 1800);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeProjectModal(); closeContactModal(); }
  });
});