'use strict';

/**
 * Ecosystem loader ("Part of the UI5 ecosystem")
 * ----------------------------------------------
 * Loads the ecosystem project cards from data/ecosystem.md (the file
 * non-developers edit), then renders them into the card grid on the home page.
 * The data file uses the same "fenced YAML block + body text" format as
 * data/events.md:
 *
 *   ```yaml
 *   title: UI5 CLI
 *   url: 'https://...'      # optional, defaults to #
 *   tags: [Core, New]       # optional
 *   ```
 *   The description goes here, after the block.
 *
 * Requires js-yaml (loaded via <script> in index.html).
 */
(function () {
  const ECOSYSTEM_MD_URL = 'data/ecosystem.md';

  // Split a markdown file into { title, url, tags, description } items, one per
  // ```yaml fence. Same approach as js/events-loader.js.
  const FENCE_REGEX = /```yaml\r?\n([\s\S]*?)\r?\n```/g;

  function parseFencedYamlBlocks(markdown) {
    const matches = [];
    let m;
    while ((m = FENCE_REGEX.exec(markdown)) !== null) {
      matches.push({ yaml: m[1], start: m.index, end: m.index + m[0].length });
    }
    const items = [];
    for (let i = 0; i < matches.length; i++) {
      const curr = matches[i];
      const next = matches[i + 1];
      const body = markdown.slice(curr.end, next ? next.start : markdown.length);
      let meta = {};
      try {
        meta = jsyaml.load(curr.yaml) || {};
      } catch (e) {
        console.warn('[ecosystem] YAML parse error, skipping block:', e);
        continue;
      }
      items.push({ ...meta, description: body.trim() });
    }
    return items;
  }

  // Build one ecosystem card <li>.
  function createCardItem(item) {
    const li = document.createElement('li');
    li.className = 'card';

    const link = document.createElement('a');
    link.className = 'card-container';
    link.href = item.url || '#';
    link.setAttribute('rel', 'external nofollow');

    const head = document.createElement('div');
    head.className = 'card-head';

    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = item.title || '';
    head.appendChild(title);

    const tags = Array.isArray(item.tags) ? item.tags : (item.tags ? [item.tags] : []);
    tags.forEach(function (tag) {
      const span = document.createElement('span');
      // Known variants (Core, Community, New) map to card-tag-<variant>.
      span.className = 'card-tag card-tag-' + String(tag).toLowerCase();
      span.textContent = tag;
      head.appendChild(span);
    });

    const desc = document.createElement('p');
    desc.className = 'card-desc';
    desc.textContent = item.description;

    link.append(head, desc);
    li.appendChild(link);
    return li;
  }

  function render(items) {
    const grid = document.querySelector('.card-grid[data-ecosystem]');
    if (!grid) return;

    const fragment = document.createDocumentFragment();
    items.forEach(function (item) {
      if (item.title && item.description) fragment.appendChild(createCardItem(item));
    });
    grid.replaceChildren(fragment);
  }

  function init() {
    // Nothing to do if this page has no ecosystem grid
    if (!document.querySelector('.card-grid[data-ecosystem]')) return;

    fetch(ECOSYSTEM_MD_URL, { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('Fetch failed ' + ECOSYSTEM_MD_URL + ' ' + r.status);
        return r.text();
      })
      .then(function (md) {
        render(parseFencedYamlBlocks(md));
      })
      .catch(function (e) {
        console.error('[ecosystem] Failed to load ecosystem projects:', e);
      });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
