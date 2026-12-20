/* ==========================================================================
   PUNJABI NATION — CLIENT INTERACTIONS
   Landscape-only video · Offers carousel · Live IST hours · Searchable menu
   WhatsApp & phone booking · Focus-trapped modal & lightbox
   ========================================================================== */

const MENU_CATEGORIES = [
  {
    id: 'starters',
    title: 'Starters & Tandoor',
    items: [
      { name: 'Tandoori Chicken', price: '₹245 / pc', diet: 'nonveg', tag: 'House favorite', desc: 'Char-roasted chicken marinated in curd and spices; platters ₹490+.' },
      { name: 'Tandoori Momos', price: '₹280', diet: 'nonveg', desc: 'Momos marinated in tikka spices and cooked in the tandoor.' },
      { name: 'Chicken Chilly / Szechuan Momo', price: '₹270', diet: 'nonveg', desc: 'Chicken momos tossed in garlic-chili or Szechuan sauce.' },
      { name: 'Paneer Chilly / Szechuan Momo', price: '₹260', diet: 'veg', desc: 'Paneer momos tossed with peppers in chili or Szechuan sauce.' },
      { name: 'Veg Chilly Momo', price: '₹250', diet: 'veg', desc: 'Steamed vegetable momos tossed with peppers and spring onion.' },
      { name: 'Masala Papad', price: '₹55', diet: 'veg', desc: 'Roasted papad topped with onion, tomato, coriander, and chaat masala.' },
      { name: 'Roasted Papad', price: '₹30', diet: 'veg', desc: 'Crisp roasted lentil papad served with mint chutney.' }
    ]
  },
  {
    id: 'veg-curries',
    title: 'Vegetarian Curries',
    items: [
      { name: 'Dal Makhani', price: '₹340', diet: 'veg', tag: 'Popular', desc: 'Slow-cooked black lentils finished with butter, tomato, and cream.' },
      { name: 'Paneer Butter Masala', price: '₹400', diet: 'veg', tag: 'Popular', desc: 'Paneer cubes in a mild tomato, cashew, and butter gravy.' },
      { name: 'Kadai Paneer', price: '₹400', diet: 'veg', desc: 'Paneer tossed with bell peppers and pounded coriander-chili masala.' },
      { name: 'Malai Kofta (White Gravy)', price: '₹395', diet: 'veg', desc: 'Paneer-potato dumplings in a lightly spiced cashew cream gravy.' },
      { name: 'Amritsari Chole', price: '₹340', diet: 'veg', desc: 'Chickpeas simmered in spiced Punjabi onion-tomato masala.' },
      { name: 'Punjabi Nation Special Kofta', price: '₹340', diet: 'veg', desc: 'Vegetable kofta in house onion-tomato gravy.' },
      { name: 'Veg Kolhapuri', price: '₹335', diet: 'veg', tag: 'Spicy', desc: 'Mixed vegetables in a spiced red gravy.' },
      { name: 'Aloo Methi', price: '₹325', diet: 'veg', desc: 'Potatoes sautéed with fenugreek leaves and mild spices.' }
    ]
  },
  {
    id: 'nonveg-curries',
    title: 'Non-Veg & Egg Curries',
    items: [
      { name: 'Butter Chicken', price: '₹495', diet: 'nonveg', tag: 'Popular', desc: 'Tandoor-roasted chicken in a tomato, butter, and cashew gravy.' },
      { name: 'Punjabi Nation Special Chicken', price: '₹450', diet: 'nonveg', desc: 'House spiced chicken curry served warm for breads or rice.' },
      { name: 'Punjabi Nation Special Mutton', price: '₹550', diet: 'nonveg', desc: 'Slow-cooked mutton in a rich spiced gravy.' },
      { name: 'Egg Masala / Egg Keema Masala', price: '₹320', diet: 'nonveg', desc: 'Boiled or minced eggs in spiced onion-tomato masala.' }
    ]
  },
  {
    id: 'breads',
    title: 'Tandoori Breads',
    items: [
      { name: 'Garlic Naan', price: '₹120', diet: 'veg', tag: 'Popular', desc: 'Clay-oven naan topped with garlic and butter.' },
      { name: 'Butter Naan', price: '₹60', diet: 'veg', desc: 'Soft naan brushed with butter.' },
      { name: 'Onion Paratha / Stuffed Kulcha', price: '₹110', diet: 'veg', desc: 'Stuffed tandoori bread with spiced onion filling.' },
      { name: 'Makki Ki Roti', price: '₹70', diet: 'veg', desc: 'Maize flour flatbread served warm with ghee.' },
      { name: 'Tandoori Roti', price: '₹55', diet: 'veg', desc: 'Whole-wheat roti baked in the clay oven.' }
    ]
  },
  {
    id: 'rice',
    title: 'Rice, Pulao & Biryani',
    items: [
      { name: 'Mutton Biryani', price: '₹365', diet: 'nonveg', desc: 'Basmati rice layered with spiced cooked mutton.' },
      { name: 'Chicken Tikka Biryani', price: '₹340', diet: 'nonveg', desc: 'Tandoori chicken tikka folded into spiced basmati rice.' },
      { name: 'Chicken Biryani', price: '₹330', diet: 'nonveg', desc: 'Spiced chicken biryani served with raita.' },
      { name: 'Chicken Manchow Fried Rice', price: '₹340', diet: 'nonveg', desc: 'Wok-tossed fried rice with chicken and vegetables.' },
      { name: 'Egg Biryani', price: '₹300', diet: 'nonveg', desc: 'Masala eggs served with saffron-tinted basmati rice.' },
      { name: 'Schezwan Veg Fried Rice', price: '₹300', diet: 'veg', tag: 'Spicy', desc: 'Fried rice tossed in spicy Schezwan sauce.' },
      { name: 'Peas Pulao', price: '₹290', diet: 'veg', desc: 'Cumin-scented basmati rice with green peas.' }
    ]
  },
  {
    id: 'combos',
    title: 'Value Combos',
    items: [
      { name: 'Indian Veg Combo', price: '₹230', diet: 'veg', desc: 'Single-diner Punjabi meal suited for weekday lunch.' },
      { name: 'Chinese Veg Combo', price: '₹240', diet: 'veg', desc: 'Fried rice or noodles paired with a vegetarian gravy.' }
    ]
  },
  {
    id: 'desserts',
    title: 'Lassi, Raita & Sweets',
    items: [
      { name: 'Sweet Punjabi Lassi', price: '₹130', diet: 'veg', tag: 'Popular', desc: 'Thick chilled yogurt lassi.' },
      { name: 'Mango Lassi', price: '₹140', diet: 'veg', desc: 'Chilled blended mango and yogurt lassi.' },
      { name: 'Cucumber Raita', price: '₹110', diet: 'veg', desc: 'Chilled curd with grated cucumber and cumin.' },
      { name: 'Gulab Jamun with Rabri', price: '₹200', diet: 'veg', desc: 'Warm gulab jamun served in saffron rabri.' },
      { name: 'Kulfi Falooda', price: '₹180', diet: 'veg', desc: 'Kulfi served with rose syrup, vermicelli, and basil seeds.' },
      { name: 'Matka Kulfi / Kesar Malai Kulfi', price: '₹140', diet: 'veg', desc: 'Saffron-pistachio kulfi set in small earthen pots.' },
      { name: 'Gulab Jamun', price: '₹120', diet: 'veg', desc: 'Warm khoya dumplings in cardamom sugar syrup.' }
    ]
  }
];

const TOTAL_DISHES = MENU_CATEGORIES.reduce((sum, c) => sum + c.items.length, 0);
const WHATSAPP_NUMBER = '919840594433';

document.addEventListener('DOMContentLoaded', () => {
  initLiveStatusIST();
  initHeroVideo();
  initPromoCarousel();
  initHeaderScroll();
  initScrollSpy();
  initMobileDrawer();
  initMenu();
  initMapUnlock();
  initBookingModal();
  initLightbox();

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

/* Live Chennai (IST) Open / Closed indicator */
function initLiveStatusIST() {
  const badges = document.querySelectorAll('[data-live-status]');
  if (!badges.length) return;

  const update = () => {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour12: false,
      hour: 'numeric',
      minute: 'numeric'
    }).formatToParts(new Date());

    const h = Number(parts.find(p => p.type === 'hour')?.value || 0) % 24;
    const m = Number(parts.find(p => p.type === 'minute')?.value || 0);
    const mins = h * 60 + m;

    let isOpen = false;
    let label = '';

    if (mins >= 690 && mins < 960) {
      isOpen = true;
      label = 'Open · Lunch until 4:00 PM';
    } else if (mins >= 1080 && mins < 1410) {
      isOpen = true;
      label = 'Open · Dinner until 11:30 PM';
    } else if (mins >= 960 && mins < 1080) {
      label = 'Closed · Opens at 6:00 PM';
    } else {
      label = 'Closed · Opens at 11:30 AM';
    }

    badges.forEach(badge => {
      badge.classList.toggle('is-open', isOpen);
      badge.classList.toggle('is-closed', !isOpen);
      const txt = badge.querySelector('.status-text');
      if (txt) txt.textContent = label;
    });
  };

  update();
  setInterval(update, 60000);
}

/* Landscape-only Hero Video (portrait stays unchanged & skips downloading video) */
function initHeroVideo() {
  const video = document.getElementById('hero-video');
  if (!video) return;

  const landscapeMQ = window.matchMedia('(orientation: landscape)');
  const reducedMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  const src = video.dataset.src;
  if (!src) return;

  video.addEventListener('playing', () => {
    if (landscapeMQ.matches && !reducedMQ.matches) video.classList.add('is-playing');
  });

  video.addEventListener('canplay', () => {
    if (landscapeMQ.matches && !reducedMQ.matches && !video.paused) video.classList.add('is-playing');
  });

  const sync = () => {
    if (landscapeMQ.matches && !reducedMQ.matches) {
      if (!video.getAttribute('src')) {
        video.setAttribute('src', src);
        video.load();
      }
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => video.classList.remove('is-playing'));
      }
    } else {
      video.pause();
      video.classList.remove('is-playing');
    }
  };

  sync();
  if (typeof landscapeMQ.addEventListener === 'function') {
    landscapeMQ.addEventListener('change', sync);
    reducedMQ.addEventListener('change', sync);
  } else if (typeof landscapeMQ.addListener === 'function') {
    landscapeMQ.addListener(sync);
    reducedMQ.addListener(sync);
  }
}

/* Full-width promotional offers carousel: stacked leftward slide (zero GPU eviction / blank tab bug) */
function initPromoCarousel() {
  const carousel = document.getElementById('offers');
  const track = document.getElementById('promo-track');
  const slides = Array.from(track?.querySelectorAll('.promo-slide') || []);
  const dots = Array.from(carousel?.querySelectorAll('.promo-dot') || []);
  const prevBtn = document.getElementById('promo-prev');
  const nextBtn = document.getElementById('promo-next');
  if (!carousel || !track || slides.length < 2) return;

  const count = slides.length;
  const reducedMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  const TRANSITION_MS = 640;

  let current = 0;
  let hoverPaused = false;
  let focusPaused = false;
  let windowBlurred = false;
  let animating = false;
  let animTimeout = null;
  let timer = null;
  let touchStartX = 0;
  let touchStartY = 0;

  const STATE_CLASSES = [
    'is-active',
    'is-entering',
    'is-exiting',
    'prep-from-right',
    'prep-from-left',
    'exit-to-left',
    'exit-to-right',
    'enter-center'
  ];

  const clearAnimTimeout = () => {
    if (animTimeout) {
      clearTimeout(animTimeout);
      animTimeout = null;
    }
  };

  const syncDotsAndA11y = activeIdx => {
    slides.forEach((slide, i) => {
      const isCurrent = i === activeIdx;
      slide.setAttribute('aria-hidden', String(!isCurrent));
      slide.querySelectorAll('a, button').forEach(el => {
        if (isCurrent) el.removeAttribute('tabindex');
        else el.setAttribute('tabindex', '-1');
      });
    });
    dots.forEach((dot, i) => {
      const isCurrent = i === activeIdx;
      dot.classList.toggle('is-active', isCurrent);
      dot.setAttribute('aria-selected', String(isCurrent));
    });
  };

  // Hard-settle every slide to exact rest state (active at transform: none, others hidden)
  const settle = activeIdx => {
    clearAnimTimeout();
    current = ((activeIdx % count) + count) % count;
    animating = false;
    slides.forEach((slide, i) => {
      slide.classList.remove(...STATE_CLASSES);
      if (i === current) {
        slide.classList.add('is-active');
      }
    });
    syncDotsAndA11y(current);
  };

  // Guarantee active slide image stays painted & decoded when returning to tab
  const ensureVisiblePaint = () => {
    const activeSlide = slides[current];
    const img = activeSlide?.querySelector('img');
    if (img && img.getAttribute('src')) {
      if (!img.complete || img.naturalWidth === 0) {
        const src = img.getAttribute('src');
        img.src = '';
        img.src = src;
      }
    }
  };

  const go = (targetIdx, direction = 'left') => {
    const nextIdx = ((targetIdx % count) + count) % count;
    if (nextIdx === current && !animating) return;

    // If an animation was still running or tab is hidden or reduced motion is on, settle immediately
    if (animating || document.hidden || windowBlurred || reducedMQ.matches) {
      settle(nextIdx);
      ensureVisiblePaint();
      return;
    }

    const outgoing = slides[current];
    const incoming = slides[nextIdx];
    const fromClass = direction === 'left' ? 'prep-from-right' : 'prep-from-left';
    const exitClass = direction === 'left' ? 'exit-to-left' : 'exit-to-right';

    animating = true;
    current = nextIdx;
    syncDotsAndA11y(current);

    incoming.classList.remove(...STATE_CLASSES);
    incoming.classList.add(fromClass);
    void incoming.offsetWidth; // commit starting offset

    outgoing.classList.remove('is-active');
    outgoing.classList.add('is-exiting', exitClass);
    incoming.classList.remove(fromClass);
    incoming.classList.add('is-entering', 'enter-center');

    clearAnimTimeout();
    animTimeout = setTimeout(() => {
      settle(current);
      ensureVisiblePaint();
    }, TRANSITION_MS);
  };

  const next = () => go(current + 1, 'left');
  const prev = () => go(current - 1, 'right');

  const stopTimer = () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  };

  const startTimer = () => {
    stopTimer();
    if (document.hidden || windowBlurred || hoverPaused || focusPaused || reducedMQ.matches) return;
    timer = setInterval(next, 5000);
  };

  const recoverOnReturn = () => {
    settle(current);
    ensureVisiblePaint();
    startTimer();
  };

  // Pause & recover cleanly across tab switches, Alt+Tab, and bfcache returns
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopTimer();
      settle(current);
    } else {
      windowBlurred = false;
      recoverOnReturn();
    }
  });

  window.addEventListener('blur', () => {
    windowBlurred = true;
    stopTimer();
    settle(current);
  });

  window.addEventListener('focus', () => {
    windowBlurred = false;
    recoverOnReturn();
  });

  window.addEventListener('pageshow', () => {
    windowBlurred = false;
    recoverOnReturn();
  });

  prevBtn?.addEventListener('click', () => { prev(); startTimer(); });
  nextBtn?.addEventListener('click', () => { next(); startTimer(); });

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      const dir = idx < current ? 'right' : 'left';
      go(idx, dir);
      startTimer();
    });
  });

  // Keyboard navigation
  carousel.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
      startTimer();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
      startTimer();
    } else if (e.key === 'Home') {
      e.preventDefault();
      go(0, 'right');
      startTimer();
    } else if (e.key === 'End') {
      e.preventDefault();
      go(count - 1, 'left');
      startTimer();
    }
  });

  // Pause on hover & keyboard focus
  carousel.addEventListener('mouseenter', () => { hoverPaused = true; stopTimer(); });
  carousel.addEventListener('mouseleave', () => { hoverPaused = false; startTimer(); });
  carousel.addEventListener('focusin', () => { focusPaused = true; stopTimer(); });
  carousel.addEventListener('focusout', e => {
    if (!carousel.contains(e.relatedTarget)) {
      focusPaused = false;
      startTimer();
    }
  });

  // Mobile swipe support
  carousel.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });
  carousel.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      dx < 0 ? next() : prev();
      startTimer();
    }
  }, { passive: true });

  // Category jump links inside promo slides
  carousel.querySelectorAll('[data-select-category]').forEach(link => {
    link.addEventListener('click', () => {
      const cat = link.dataset.selectCategory;
      const tab = document.querySelector(`.tab-btn[data-category="${cat}"]`);
      if (tab) tab.click();
    });
  });

  settle(0);
  startTimer();
}

/* Sticky header color change on scroll */
function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const toggle = () => header.classList.toggle('scrolled', window.scrollY > 36);
  toggle();
  window.addEventListener('scroll', toggle, { passive: true });
}

/* Active section highlight in desktop nav */
function initScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav a[href^="#"]'));
  if (!navLinks.length || !('IntersectionObserver' in window)) return;

  const map = new Map();
  navLinks.forEach(link => {
    const section = document.getElementById(link.getAttribute('href').slice(1));
    if (section) map.set(section, link);
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('is-active'));
        map.get(entry.target)?.classList.add('is-active');
      }
    });
  }, { rootMargin: '-38% 0px -54% 0px', threshold: 0 });

  map.forEach((_, section) => observer.observe(section));
}

/* Mobile drawer */
function initMobileDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const toggleBtn = document.getElementById('nav-toggle');
  if (!drawer || !toggleBtn) return;

  const open = () => {
    drawer.hidden = false;
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    setTimeout(() => drawer.querySelector('.icon-close')?.focus(), 40);
  };

  const close = (restoreFocus = true) => {
    drawer.hidden = true;
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (restoreFocus) toggleBtn.focus();
  };

  toggleBtn.addEventListener('click', open);
  drawer.querySelectorAll('[data-close-drawer]').forEach(el => {
    el.addEventListener('click', () => close(!el.hasAttribute('data-open-booking')));
  });
  document.addEventListener('keydown', e => {
    if (drawer.hidden) return;
    if (e.key === 'Escape') close(true);
    if (e.key === 'Tab') trapFocus(drawer, e);
  });
}

/* Menu filtering & search */
function initMenu() {
  const groupsContainer = document.getElementById('menu-groups');
  const tabBtns = Array.from(document.querySelectorAll('.tab-btn'));
  const dietBtns = document.querySelectorAll('.diet-btn');
  const searchInput = document.getElementById('menu-search');
  const searchClear = document.getElementById('search-clear');
  const countEl = document.getElementById('menu-count');
  const resetBtn = document.getElementById('reset-filters');
  if (!groupsContainer) return;

  let activeCategory = 'all';
  let activeDiet = 'all';
  let searchQuery = '';

  const render = () => {
    const q = searchQuery.trim().toLowerCase();
    let visibleCount = 0;

    const html = MENU_CATEGORIES
      .filter(cat => q ? true : (activeCategory === 'all' || cat.id === activeCategory))
      .map(cat => {
        const filteredItems = cat.items.filter(item => {
          const matchDiet = activeDiet === 'all' || item.diet === activeDiet;
          const matchSearch = !q ||
            item.name.toLowerCase().includes(q) ||
            item.desc.toLowerCase().includes(q) ||
            cat.title.toLowerCase().includes(q) ||
            (item.tag && item.tag.toLowerCase().includes(q));
          return matchDiet && matchSearch;
        });

        if (!filteredItems.length) return '';
        visibleCount += filteredItems.length;

        const itemsMarkup = filteredItems.map(item => `
          <div class="menu-item">
            <div class="menu-item-row">
              <span class="menu-item-title">
                <span class="diet-dot ${item.diet === 'veg' ? 'diet-veg' : 'diet-nonveg'}" title="${item.diet === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}" aria-label="${item.diet === 'veg' ? 'Vegetarian' : 'Non-Vegetarian'}"></span>
                <span>${item.name}</span>
                ${item.tag ? `<span class="menu-tag">&middot; ${item.tag}</span>` : ''}
              </span>
              <span class="menu-item-price">${item.price}</span>
            </div>
            <p class="menu-item-desc">${item.desc}</p>
          </div>
        `).join('');

        return `
          <section class="menu-group">
            <div class="menu-group-header">
              <h3 class="menu-group-title">${cat.title}</h3>
              <span class="menu-group-count">${filteredItems.length} ${filteredItems.length === 1 ? 'dish' : 'dishes'}</span>
            </div>
            <div class="menu-grid">${itemsMarkup}</div>
          </section>
        `;
      })
      .join('');

    groupsContainer.innerHTML = html || `
      <div class="menu-empty">
        <p style="margin:0 0 10px;">No dishes match &ldquo;<strong>${escapeHtml(searchQuery)}</strong>&rdquo;.</p>
        <button class="btn btn-outline-dark btn-sm" type="button" id="empty-reset-btn">Show full menu</button>
      </div>
    `;

    document.getElementById('empty-reset-btn')?.addEventListener('click', resetAll);

    const hasFilters = activeCategory !== 'all' || activeDiet !== 'all' || Boolean(q);
    if (countEl) {
      if (q && activeCategory !== 'all') {
        countEl.textContent = `Showing ${visibleCount} of ${TOTAL_DISHES} dishes (all categories)`;
      } else if (hasFilters) {
        countEl.textContent = `Showing ${visibleCount} of ${TOTAL_DISHES} dishes`;
      } else {
        countEl.textContent = `${TOTAL_DISHES} dishes`;
      }
    }
    if (resetBtn) resetBtn.hidden = !hasFilters;
    if (searchClear) searchClear.hidden = !searchQuery.length;
    if (searchInput) searchInput.classList.toggle('has-value', searchQuery.length > 0);
  };

  const resetAll = () => {
    activeCategory = 'all';
    activeDiet = 'all';
    searchQuery = '';
    if (searchInput) {
      searchInput.value = '';
      searchInput.classList.remove('has-value');
    }
    tabBtns.forEach(b => {
      const isAll = b.dataset.category === 'all';
      b.classList.toggle('active', isAll);
      b.setAttribute('aria-selected', String(isAll));
    });
    dietBtns.forEach(b => b.classList.toggle('active', b.dataset.diet === 'all'));
    document.getElementById('category-tabs')?.scrollTo({ left: 0, behavior: 'smooth' });
    render();
  };

  tabBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeCategory = btn.dataset.category;
      btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      render();
    });
    btn.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + tabBtns.length) % tabBtns.length;
        tabBtns[nextIdx].focus();
        tabBtns[nextIdx].click();
      }
    });
  });

  dietBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      dietBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeDiet = btn.dataset.diet;
      render();
    });
  });

  searchInput?.addEventListener('input', () => {
    searchQuery = searchInput.value;
    render();
  });

  searchClear?.addEventListener('click', () => {
    searchQuery = '';
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }
    render();
  });

  resetBtn?.addEventListener('click', resetAll);

  render();
}

/* Touch map unlock/relock */
function initMapUnlock() {
  const frame = document.getElementById('map-frame');
  const unlockBtn = document.getElementById('map-unlock-btn');
  const relockBtn = document.getElementById('map-relock-btn');
  if (!frame || !unlockBtn) return;

  unlockBtn.addEventListener('click', () => {
    frame.classList.add('unlocked');
    if (relockBtn) relockBtn.hidden = false;
  });

  relockBtn?.addEventListener('click', () => {
    frame.classList.remove('unlocked');
    relockBtn.hidden = true;
  });
}

/* Focus trap (visible elements only) */
function trapFocus(container, e) {
  const focusable = Array.from(container.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )).filter(el => el.offsetParent !== null);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

/* Booking modal */
function initBookingModal() {
  const modal = document.getElementById('booking-modal');
  const titleEl = document.getElementById('booking-title');
  const form = document.getElementById('booking-form');
  const errorEl = document.getElementById('booking-error');
  const confirmation = document.getElementById('booking-confirmation');
  const summaryEl = document.getElementById('confirm-summary');
  const waLink = document.getElementById('whatsapp-booking-link');
  const copyBtn = document.getElementById('copy-booking-btn');
  const editBtn = document.getElementById('edit-booking-btn');
  const dateInput = document.getElementById('booking-date');
  const guestsSelect = document.getElementById('booking-guests');
  const noteInput = document.getElementById('booking-note');
  if (!modal || !form) return;

  const istDateStr = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date());

  if (dateInput) {
    dateInput.value = istDateStr;
    dateInput.min = istDateStr;
  }

  let lastSummaryText = '';
  let lastFocusedEl = null;

  const open = trigger => {
    const insideDrawer = trigger?.closest('#mobile-drawer');
    lastFocusedEl = insideDrawer ? document.getElementById('nav-toggle') : (trigger || document.activeElement);

    form.hidden = false;
    confirmation.hidden = true;
    errorEl.hidden = true;

    const isGroup = trigger?.dataset?.bookingMode === 'group';

    if (isGroup) {
      if (titleEl) titleEl.textContent = 'Group Table Inquiry';
      if (guestsSelect) guestsSelect.value = '8+';
      if (noteInput) noteInput.value = '';
    } else {
      if (titleEl) titleEl.textContent = 'Book a Table';
      if (guestsSelect) guestsSelect.value = '4';
      if (noteInput) noteInput.value = '';
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => document.getElementById('booking-name')?.focus(), 60);
  };

  const close = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    lastFocusedEl?.focus();
  };

  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-open-booking]');
    if (btn) open(btn);
  });

  modal.querySelectorAll('[data-close-booking]').forEach(el => {
    el.addEventListener('click', close);
  });

  document.addEventListener('keydown', e => {
    if (modal.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') trapFocus(modal, e);
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('booking-name').value.trim();
    const phoneEl = document.getElementById('booking-phone');
    const phone = phoneEl.value.trim();
    const date = dateInput.value;
    const guests = guestsSelect.value;
    const slot = document.getElementById('booking-slot').value;
    const note = noteInput.value.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (!name || !phone || !date) {
      errorEl.textContent = 'Please enter your name, phone number, and date.';
      errorEl.hidden = false;
      return;
    }

    if (digitsOnly.length < 8 || digitsOnly.length > 15) {
      errorEl.textContent = 'Please enter a valid phone number (8–15 digits).';
      errorEl.hidden = false;
      phoneEl.focus();
      return;
    }

    if (date < istDateStr) {
      errorEl.textContent = 'Please choose today or a future date.';
      errorEl.hidden = false;
      dateInput.focus();
      return;
    }

    errorEl.hidden = true;
    const formattedDate = new Date(date + 'T00:00:00').toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });

    lastSummaryText = [
      'Hello Punjabi Nation (Guindy), I would like to request a table:',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Date: ${formattedDate}`,
      `Guests: ${guests}`,
      `Time: ${slot}`,
      note ? `Note: ${note}` : ''
    ].filter(Boolean).join('\n');

    if (waLink) {
      waLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lastSummaryText)}`;
    }

    summaryEl.innerHTML = `
      <strong>${escapeHtml(name)}</strong> &middot; ${escapeHtml(phone)}<br />
      ${escapeHtml(formattedDate)} &middot; ${escapeHtml(slot)} &middot; ${escapeHtml(guests)}
      ${note ? `<br /><em>Note: ${escapeHtml(note)}</em>` : ''}
    `;

    form.hidden = true;
    confirmation.hidden = false;
  });

  editBtn?.addEventListener('click', () => {
    confirmation.hidden = true;
    form.hidden = false;
  });

  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(lastSummaryText);
      const original = copyBtn.textContent;
      copyBtn.textContent = 'Copied';
      setTimeout(() => { copyBtn.textContent = original; }, 1800);
    } catch {
      copyBtn.textContent = 'Call +91 98405 94433';
    }
  });
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, s => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[s]));
}

/* Gallery Lightbox */
function initLightbox() {
  const modal = document.getElementById('lightbox-modal');
  const imgEl = document.getElementById('lightbox-img');
  const captionEl = document.getElementById('lightbox-caption');
  const counterEl = document.getElementById('lightbox-counter');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const tiles = Array.from(document.querySelectorAll('[data-lightbox-src]'));
  if (!modal || !tiles.length) return;

  let currentIndex = 0;
  let lastTrigger = null;
  let touchStartX = 0;

  const show = index => {
    currentIndex = (index + tiles.length) % tiles.length;
    const tile = tiles[currentIndex];
    const thumb = tile.querySelector('img');
    imgEl.src = tile.dataset.lightboxSrc;
    imgEl.alt = thumb ? thumb.alt : '';
    captionEl.textContent = tile.dataset.lightboxCaption || '';
    if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${tiles.length}`;
  };

  const open = (index, trigger) => {
    lastTrigger = trigger;
    show(index);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modal.querySelector('.lightbox-close')?.focus();
  };

  const close = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    lastTrigger?.focus();
  };

  tiles.forEach((tile, idx) => tile.addEventListener('click', () => open(idx, tile)));
  prevBtn?.addEventListener('click', () => show(currentIndex - 1));
  nextBtn?.addEventListener('click', () => show(currentIndex + 1));
  modal.querySelectorAll('[data-close-lightbox]').forEach(el => el.addEventListener('click', close));

  modal.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  modal.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) show(dx < 0 ? currentIndex + 1 : currentIndex - 1);
  }, { passive: true });

  document.addEventListener('keydown', e => {
    if (modal.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(currentIndex - 1);
    if (e.key === 'ArrowRight') show(currentIndex + 1);
    if (e.key === 'Tab') trapFocus(modal, e);
  });
}
