/**
 * Keeps the preview at three CSS pixels above every responsive Newsreader
 * size. The comparison only changes coloured fragments of Playfair headings.
 * @param {HTMLElement} root
 * @param {'playfair' | 'newsreader'} variant
 */
export function typographyPreview(root, variant) {
  /** @type {Map<HTMLElement, Map<string, [string, string]>>} */
  const previous = new Map();
  let frame = 0;

  function restore() {
    for (const [node, styles] of previous) {
      for (const [name, [value, priority]] of styles) {
        if (value) node.style.setProperty(name, value, priority);
        else node.style.removeProperty(name);
      }
    }
    previous.clear();
  }

  /** @param {HTMLElement} node @param {string} name @param {string} value */
  function change(node, name, value) {
    const styles = previous.get(node) ?? new Map();
    styles.set(name, [node.style.getPropertyValue(name), node.style.getPropertyPriority(name)]);
    previous.set(node, styles);
    node.style.setProperty(name, value, 'important');
  }

  function apply() {
    frame = 0;
    restore();
    /** @type {{node: HTMLElement, renderedSize: number, weight: number, accent: boolean, accentLeading: string}[]} */
    const updates = [];
    const viewport = window.innerWidth;
    const mobile = viewport < 768;
    const wide = viewport >= 1024;
    for (const node of root.querySelectorAll('*')) {
      if (!(node instanceof HTMLElement) || !node.textContent?.trim() || node.matches('script, style, option') || node.closest('[data-newsreader-fixed]')) continue;
      const style = getComputedStyle(node);
      const isNewsreader = /^["']?Newsreader\b/.test(style.fontFamily);
      let accent = false;
      let accentLeading = '';
      if (/^["']?Playfair Display\b/.test(style.fontFamily) && node.matches('span, em, strong, b, i')) {
        const parent = node.closest('h1, h2, h3, h4, h5, h6, [role="heading"]');
        if (parent) {
          const title = getComputedStyle(parent);
          accent = /^["']?Playfair Display\b/.test(title.fontFamily) &&
            (parent.getAttribute('data-water-color') ?? title.color) !== (node.dataset.waterColor ?? style.color);
          if (accent) accentLeading = style.display === 'inline' ? '0' : title.lineHeight;
        }
      }
      if (!isNewsreader && !accent) continue;
      const pixels = parseFloat(style.fontSize);
      const size = pixels + 3;
      const mobileTitle = mobile && node.closest('h1, h2, h3, h4, h5, h6, [role="heading"]');
      const mobileAccentSize = mobile ? parseFloat(style.getPropertyValue('--newsreader-mobile-accent-size')) : NaN;
      const sectionAccent = accent && wide && Math.abs(pixels - 50) < .05 &&
        node.closest('.home-es-rhythm h2, .home-es-rhythm [role="heading"], .program-es-rhythm h2');
      const desktopAccentSize = accent && wide ? parseFloat(style.getPropertyValue('--newsreader-desktop-accent-size')) : NaN;
      const renderedSize = Number.isFinite(mobileAccentSize) ? mobileAccentSize
        : Number.isFinite(desktopAccentSize) ? desktopAccentSize
        : sectionAccent ? 54 : mobileTitle && Math.abs(size - 35) < .05 ? 36 : size;
      updates.push({ node, renderedSize, weight: Number(style.fontWeight), accent, accentLeading });
    }

    // Batch the computed-style reads above before any inline style write.
    for (const { node, accent, renderedSize, weight, accentLeading } of updates) {
      if (accent) {
        change(node, 'font-style', 'italic');
        change(node, 'line-height', accentLeading);
        if (variant === 'playfair') continue;
        change(node, 'font-optical-sizing', 'auto');
        change(node, 'letter-spacing', '-.026em');
      }
      change(node, 'font-family', 'Newsreader, "Iowan Old Style", "Palatino Linotype", Georgia, serif');
      if (accent || weight < 400) change(node, 'font-weight', '400');
      change(node, 'font-size', `${renderedSize}px`);
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(apply);
  }

  const observer = new MutationObserver(records => {
    if (records.some(record => [...record.addedNodes, ...record.removedNodes].some(node => node instanceof HTMLElement))) schedule();
  });
  observer.observe(root, { childList: true, subtree: true });
  window.addEventListener('resize', schedule);
  schedule();

  return {
    /** @param {'playfair' | 'newsreader'} next */
    update(next) { variant = next; schedule(); },
    destroy() {
      observer.disconnect();
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      restore();
    }
  };
}
