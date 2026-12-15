'use strict';

/**
 * Features loader ("What's already in the box")
 * ---------------------------------------------
 * Loads the feature list from data/features.md (the file non-developers edit),
 * then renders it into the feature list on the home page. The data file uses
 * the same "fenced YAML block + body text" format as data/events.md:
 *
 *   ```yaml
 *   title: UI Controls
 *   ```
 *   The description goes here, after the block.
 *
 * Requires js-yaml (loaded via <script> in index.html).
 */
(function () {
  const FEATURES_MD_URL = 'data/features.md';

  // Split a markdown file into { title, description } items, one per ```yaml
  // fence. Same approach as js/events-loader.js.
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
        console.warn('[features] YAML parse error, skipping block:', e);
        continue;
      }
      items.push({ ...meta, description: body.trim() });
    }
    return items;
  }

  // Build one feature <li> with an <h3> title and a <p> description.
  function createFeatureItem(f) {
    const li = document.createElement('li');

    const heading = document.createElement('h3');
    heading.textContent = f.title || '';

    const p = document.createElement('p');
    p.textContent = f.description;

    li.append(heading, p);
    return li;
  }

  function render(features) {
    const list = document.querySelector('.feature-list[data-features]');
    if (!list) return;

    const fragment = document.createDocumentFragment();
    features.forEach(function (f) {
      if (f.title && f.description) fragment.appendChild(createFeatureItem(f));
    });
    list.replaceChildren(fragment);
  }

  function init() {
    if (!document.querySelector('.feature-list[data-features]')) return;

    fetch(FEATURES_MD_URL, { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('Fetch failed ' + FEATURES_MD_URL + ' ' + r.status);
        return r.text();
      })
      .then(function (md) {
        render(parseFencedYamlBlocks(md));
      })
      .catch(function (e) {
        console.error('[features] Failed to load features:', e);
      });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
