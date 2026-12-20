'use strict';

/**
 * Testimonials loader
 * -------------------
 * Loads the quotes from data/testimonials.md (the file non-developers edit),
 * then renders them into the testimonials carousel. The data file uses the
 * same "fenced YAML block + body text" format as data/events.md:
 *
 *   ```yaml
 *   name: Jane Doe
 *   role: Developer          # optional
 *   image: jane-doe.jpg      # optional, file in images/quotes/
 *   ```
 *   The quote text goes here, after the block.
 *
 * Requires js-yaml (loaded via <script> in index.html).
 */
(function () {
  const TESTIMONIALS_MD_URL = 'data/testimonials.md';

  // Split a markdown file into { ...yaml, body } blocks, one per ```yaml fence.
  // Same approach as js/events-loader.js.
  const FENCE_REGEX = /```yaml\r?\n([\s\S]*?)\r?\n```/g;

  function parseFencedYamlBlocks(markdown) {
    const matches = [];
    let m;
    while ((m = FENCE_REGEX.exec(markdown)) !== null) {
      matches.push({ yaml: m[1], start: m.index, end: m.index + m[0].length });
    }
    const blocks = [];
    for (let i = 0; i < matches.length; i++) {
      const curr = matches[i];
      const next = matches[i + 1];
      const body = markdown.slice(curr.end, next ? next.start : markdown.length);
      let meta = {};
      try {
        meta = jsyaml.load(curr.yaml) || {};
      } catch (e) {
        console.warn('[testimonials] YAML parse error, skipping block:', e);
        continue;
      }
      blocks.push({ ...meta, quote: body.trim() });
    }
    return blocks;
  }

  // Build one testimonial <li>. `role` and `image` are optional.
  function createTestimonialItem(t) {
    const li = document.createElement('li');
    const figure = document.createElement('figure');

    const blockquote = document.createElement('blockquote');
    blockquote.textContent = t.quote;

    const caption = document.createElement('figcaption');
    caption.className = 'carousel-meta';

    if (t.image) {
      const img = document.createElement('img');
      img.src = 'images/quotes/' + t.image;
      img.alt = t.name || '';
      img.loading = 'lazy';
      caption.appendChild(img);
    }

    const p = document.createElement('p');
    const name = document.createElement('b');
    name.textContent = t.name || '';
    p.appendChild(name);

    if (t.role) {
      const role = document.createElement('span');
      role.textContent = t.role;
      p.appendChild(role);
    }

    caption.appendChild(p);
    figure.append(blockquote, caption);
    li.appendChild(figure);
    return li;
  }

  function render(testimonials) {
    document.querySelectorAll('.carousel[data-testimonials]').forEach(function (list) {
      const fragment = document.createDocumentFragment();
      testimonials.forEach(function (t) {
        if (t.quote) fragment.appendChild(createTestimonialItem(t));
      });
      list.replaceChildren(fragment);
    });
  }

  function init() {
    if (!document.querySelector('.carousel[data-testimonials]')) return;

    fetch(TESTIMONIALS_MD_URL, { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('Fetch failed ' + TESTIMONIALS_MD_URL + ' ' + r.status);
        return r.text();
      })
      .then(function (md) {
        render(parseFencedYamlBlocks(md));
      })
      .catch(function (e) {
        console.error('[testimonials] Failed to load testimonials:', e);
      });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
