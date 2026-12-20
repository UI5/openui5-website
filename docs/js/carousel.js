'use strict';

/**
 * ------------------------------------------------
 * Community carousel images — EDIT HERE
 * ------------------------------------------------
 * To add, remove, or reorder photos, just change the `files` list below.
 * Paths are relative to the images folder. 
 */
const COMMUNITY_CAROUSEL = {
  folder: 'images/carousel/',
  alt: 'OpenUI5 community members at event',
  files: [
    'img1.JPG', 'img2.JPG', 'img3.JPG', 'img4.JPG', 'img5.JPG',
    'img6.JPG', 'img7.JPG', 'img8.JPG', 'img9.JPG', 'img10.JPG',
    'img11.JPG', 'img12.JPG', 'img13.jpg', 'img14.JPG', 'img15.JPG',
    'img16.JPG', 'img17.JPG', 'img18.jpg', 'img19.JPG', 'img20.JPG',
    'img21.JPG', 'img22.JPG', 'img23.JPG', 'img24.JPG', 'img25.JPG'
  ]
};

document.addEventListener('DOMContentLoaded', function () {
  // Initialize community carousel with random images
  initializeCommunityCarousel();

  // Initialize every carousel on the page
  document.querySelectorAll('.carousel-wrap').forEach(initCarousel);
  observeLateCarousels();
});


function observeLateCarousels() {
  const pending = document.querySelectorAll('.carousel-wrap .carousel:empty');
  if (pending.length === 0) {
    return;
  }

  const observer = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      const track = mutation.target;
      if (track.children.length > 0) {
        const wrap = track.closest('.carousel-wrap');
        if (wrap) {
          initCarousel(wrap);
        }
      }
    });
  });

  pending.forEach(function (track) {
    observer.observe(track, { childList: true });
  });
}

// Initialize a single carousel
function initCarousel(wrap) {
    const track = wrap.querySelector('.carousel');
    const dotsNav = wrap.querySelector('.carousel-dots');

    if (!track || !dotsNav || track.children.length === 0 || track.dataset.initialized) {
      return;
    }
    track.dataset.initialized = 'true';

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
}

function initializeCommunityCarousel() {
  const track = document.getElementById('community-carousel-track');
  if (!track) {
    return;
  }

  const files = COMMUNITY_CAROUSEL.files;
  const randomCount = parseInt(track.dataset.random, 10);
  const count = !isNaN(randomCount) ? Math.min(randomCount, files.length) : files.length;
  const selected = getRandomItems(files, count);

  // Duplicate the slides into 2 sets so the scroll can loop seamlessly
  const fragment = document.createDocumentFragment();
  for (let set = 0; set < 2; set++) {
    selected.forEach(function (file) {
      fragment.appendChild(createCommunitySlide(file, set === 0));
    });
  }

  track.replaceChildren(fragment);

  // Start the smooth infinite scroll animation
  startInfiniteScroll(track, selected.length);
}

// Create a single community carousel slide element.
function createCommunitySlide(file, visibleToA11y) {
  const slide = document.createElement('div');
  slide.className = 'community-carousel-slide';

  const img = document.createElement('img');
  img.src = COMMUNITY_CAROUSEL.folder + file;
  img.loading = 'lazy';
  img.alt = visibleToA11y ? COMMUNITY_CAROUSEL.alt : '';
  if (!visibleToA11y) {
    slide.setAttribute('aria-hidden', 'true');
  }

  slide.appendChild(img);
  return slide;
}

// Randomly select n items from an array without duplicates
function getRandomItems(array, count) {
  const shuffled = array.slice(); // Create a copy

  // Fisher-Yates shuffle algorithm
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, count);
}

// Start smooth infinite scrolling for the community carousel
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
