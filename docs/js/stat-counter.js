'use strict';

document.addEventListener('DOMContentLoaded', function () {

	const counters = document.querySelectorAll('.stat-item dt');
	if (!counters.length) {
		return;
	}

	const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const DURATION = 3000; // ms

	function parse(text) {
		const match = text.match(/^(\D*?)([\d.,]+)(\D*)$/);
		if (!match) {
			return null;
		}
		const value = parseFloat(match[2].replace(/,/g, ''));
		if (Number.isNaN(value)) {
			return null;
		}
		return {
			prefix: match[1],
			value: value,
			suffix: match[3],
			decimals: (match[2].split('.')[1] || '').length
		};
	}

	// easeInOutCubic — eases in and out so the count paces evenly,
	// avoiding the "crawl at the end" of a pure ease-out.
	function ease(t) {
		return t < 0.5
			? 4 * t * t * t
			: 1 - Math.pow(-2 * t + 2, 3) / 2;
	}

	function animate(el, parsed) {
		const start = performance.now();

		const factor = Math.pow(10, parsed.decimals);

		function frame(now) {
			const progress = Math.min((now - start) / DURATION, 1);
			// Snap to the display precision each frame so the number ticks
			// cleanly instead of jittering around rounding boundaries.
			const current = Math.round(parsed.value * ease(progress) * factor) / factor;
			el.textContent = parsed.prefix
				+ current.toLocaleString(undefined, {
					minimumFractionDigits: parsed.decimals,
					maximumFractionDigits: parsed.decimals
				})
				+ parsed.suffix;

			if (progress < 1) {
				requestAnimationFrame(frame);
			}
		}

		requestAnimationFrame(frame);
	}

	counters.forEach(function (el) {
		const parsed = parse(el.textContent.trim());
		if (!parsed) {
			return;
		}

		el.setAttribute('aria-label', el.textContent.trim());

		if (prefersReducedMotion) {
			return; 
		}

		el.textContent = parsed.prefix + '0' + parsed.suffix;
		el.dataset.counted = 'false';
	});

	const observer = new IntersectionObserver(function (entries, obs) {
		entries.forEach(function (entry) {
			const el = entry.target;
			if (entry.isIntersecting && el.dataset.counted === 'false') {
				el.dataset.counted = 'true';
				animate(el, parse(el.getAttribute('aria-label')));
				obs.unobserve(el);
			}
		});
	}, { threshold: 0.5 });

	if (!prefersReducedMotion) {
		counters.forEach(function (el) {
			if (el.dataset.counted === 'false') {
				observer.observe(el);
			}
		});
	}
}, false);
