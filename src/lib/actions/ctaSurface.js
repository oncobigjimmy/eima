/** Find the nearest painted background, ignoring translucent decorative layers.
 * @param {Element | null} node */
export function surfaceIsDark(node, useRenderedPalette = false) {
  for (let parent = node; parent; parent = parent.parentElement) {
    const waterSurface = parent.getAttribute('data-water-tone') ?? parent.getAttribute('data-water-surface');
    if (waterSurface) {
      const phase = useRenderedPalette && parent.closest('.site-water-layout')?.getAttribute('data-water-phase');
      return phase ? phase === 'deep' : waterSurface === 'deep';
    }
    const values = getComputedStyle(parent).backgroundColor.match(/[\d.]+/g)?.map(Number);
    if (!values || (values.length > 3 && values[3] < .9)) continue;
    return (values[0] * .2126 + values[1] * .7152 + values[2] * .0722) < 150;
  }
  return false;
}

/** @param {HTMLElement} node @param {'auto'|'light'|'dark'|'hero'} surface */
export function ctaSurface(node, surface) {
  function sync() {
    const dark = surface === 'dark' || surface === 'hero' || (surface === 'auto' && surfaceIsDark(node.parentElement, true));
    node.style.setProperty('--cta-hover', dark ? '#233f4e' : '#245b7d');
    node.toggleAttribute('data-cta-dark', dark);
  }
  sync();
  const waterLayout = node.closest('.site-water-layout');
  const touch = window.matchMedia('(hover: none), (pointer: coarse)');
  const waterObserver = new MutationObserver(() => {
    if (surface === 'auto' && touch.matches) sync();
  });
  if (waterLayout) {
    waterObserver.observe(waterLayout, { attributes: true, attributeFilter: ['data-water-phase'] });
  }
  touch.addEventListener('change', sync);
  node.addEventListener('pointerenter', sync);
  node.addEventListener('focus', sync);
  return {
    /** @param {'auto'|'light'|'dark'|'hero'} value */
    update(value) { surface = value; sync(); },
    destroy() {
      waterObserver.disconnect();
      touch.removeEventListener('change', sync);
      node.removeEventListener('pointerenter', sync);
      node.removeEventListener('focus', sync);
    }
  };
}
