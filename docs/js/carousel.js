'use strict';

document.addEventListener('DOMContentLoaded', function () {
  // Initialize community carousel with random images
  initializeCommunityCarousel();

  // Initialize regular carousels
  document.querySelectorAll('.carousel-wrap').forEach(function (wrap) {
    const track = wrap.querySelector('.carousel');
    const dotsNav = wrap.querySelector('.carousel-dots');

    if (!track || !dotsNav || track.children.length === 0) {
      return;
    }

    // Optionally show a random subset of slides (e.g. data-random="6")
    const randomCount = parseInt(track.dataset.random, 10);
    if (!isNaN(randomCount) && randomCount < track.children.length) {
      const keep = getRandomItems(Array.from(track.children), randomCount);
      track.replaceChildren(...keep);
    }

    const items = Array.from(track.children);

    let itemsPerView = 1;
    let pageCount = 1;

    function layoutItems() {
      const trackWidth = track.clientWidth;
      const gap = parseFloat(getComputedStyle(items[0]).marginLeft) +
        parseFloat(getComputedStyle(items[0]).marginRight);

      itemsPerView = Math.max(1, Math.min(3, Math.floor(trackWidth / (260 + gap))));
      const itemWidth = trackWidth / itemsPerView - gap;
      track.style.setProperty('--carousel-item-width', itemWidth + 'px');
    }

    function buildDots() {
      layoutItems();
      pageCount = Math.ceil(items.length / itemsPerView);

      dotsNav.classList.toggle('is-hidden', itemsPerView <= 1);
      dotsNav.innerHTML = '';
      for (let page = 0; page < pageCount; page++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Page ' + (page + 1));
        dot.addEventListener('click', function () {
          items[page * itemsPerView].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
        });
        dotsNav.appendChild(dot);
      }
      updateActiveDot();
    }

    function updateActiveDot() {
      const page = Math.min(pageCount - 1, Math.round(track.scrollLeft / track.clientWidth));
      dotsNav.querySelectorAll('button').forEach(function (dot, index) {
        dot.classList.toggle('active', index === page);
      });
    }

    let resizeTimeout;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(buildDots, 150);
    });

    track.addEventListener('scroll', function () {
      clearTimeout(track._scrollTimeout);
      track._scrollTimeout = setTimeout(updateActiveDot, 100);
    });

    buildDots();
  });
});

/**
 * Initialize the community carousel: pick a random subset of the image slides
 * already present in the HTML, then duplicate them into 3 sets for seamless scroll.
 */
function initializeCommunityCarousel() {
  const track = document.getElementById('community-carousel-track');
  if (!track) {
    return;
  }

  // Slides authored in the HTML form the pool to choose from
  const pool = Array.from(track.children);
  if (pool.length === 0) {
    return;
  }

  // How many to show (data-random="15"); fall back to the whole pool
  const randomCount = parseInt(track.dataset.random, 10);
  const count = !isNaN(randomCount) ? Math.min(randomCount, pool.length) : pool.length;
  const selected = getRandomItems(pool, count);

  // Build 3 identical sets so the scroll can loop seamlessly.
  // The middle set (set === 1) keeps the real alt text; the duplicated
  // sets are decorative and hidden from assistive tech.
  const fragment = document.createDocumentFragment();
  for (let set = 0; set < 3; set++) {
    selected.forEach(function (slide) {
      const clone = slide.cloneNode(true);
      if (set !== 1) {
        clone.setAttribute('aria-hidden', 'true');
        const img = clone.querySelector('img');
        if (img) {
          img.alt = '';
        }
      }
      fragment.appendChild(clone);
    });
  }

  track.replaceChildren(fragment);

  // Start the smooth infinite scroll animation
  startInfiniteScroll(track, selected.length);
}

/**
 * Randomly select n items from an array without duplicates
 * @param {Array} array - Source array
 * @param {number} count - Number of items to select
 * @returns {Array} - Array of randomly selected items
 */
function getRandomItems(array, count) {
  const shuffled = array.slice(); // Create a copy

  // Fisher-Yates shuffle algorithm
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, count);
}

/**
 * Start smooth infinite scrolling for the community carousel
 * @param {HTMLElement} track - The carousel track element
 * @param {number} itemCount - Number of unique images
 */
function startInfiniteScroll(track, itemCount) {
  // Disable CSS animation and handle with JavaScript instead
  track.style.animation = 'none';

  let scrollPosition = 0;
  let isPaused = false;

  // Calculate the width of one complete set of images
  function getSetWidth() {
    const slides = track.querySelectorAll('.community-carousel-slide');
    if (slides.length === 0) return 0;

    const slideWidth = slides[0].offsetWidth;
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    return (slideWidth + gap) * itemCount;
  }

  // Smooth animation loop
  function animate() {
    if (!isPaused) {
      const setWidth = getSetWidth();

      // Scroll speed: adjust this value to change speed (pixels per frame)
      const speed = window.innerWidth >= 768 ? 1.2 : 1.5;

      scrollPosition += speed;

      // Reset position seamlessly when we've scrolled one full set
      if (scrollPosition >= setWidth) {
        scrollPosition = 0;
      }

      track.style.transform = `translateX(-${scrollPosition}px)`;
    }

    requestAnimationFrame(animate);
  }

  // Pause on hover
  track.addEventListener('mouseenter', function() {
    isPaused = true;
  });

  track.addEventListener('mouseleave', function() {
    isPaused = false;
  });

  // Handle window resize
  let resizeTimeout;
  window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function() {
      // Recalculate on resize
      scrollPosition = scrollPosition % getSetWidth();
    }, 150);
  });

  // Respect reduced motion preferences
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return; // Don't start animation
  }

  // Start the animation
  animate();
}
