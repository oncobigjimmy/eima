/** Ease discrete desktop wheel steps. Fine-grained gestures keep their native inertia. */
export function desktopWheel() {
  const enabled = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const root = document.documentElement;
  let frame = 0;
  let target = 0;
  let position = 0;
  let previousTime = 0;
  let nativeUntil = 0;

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  /** @param {number} time */
  function tick(time) {
    if (!enabled.matches || Math.abs(scrollY - position) > 1) return stop();
    const elapsed = Math.max(0, time - previousTime);
    previousTime = time;
    position += (target - position) * (1 - Math.exp(-elapsed / 75));
    const finished = Math.abs(target - position) < .6;
    if (finished) position = target;
    window.scrollTo({ top: position, behavior: 'instant' });
    frame = finished ? 0 : requestAnimationFrame(tick);
  }

  /** @param {WheelEvent} event */
  function wheel(event) {
    if (event.defaultPrevented || !event.cancelable || event.ctrlKey || event.shiftKey ||
        event.altKey || event.metaKey || event.deltaX || !event.deltaY) return stop();
    const now = performance.now();
    // Browsers expose deltas, not the device type. Leave high-resolution streams native.
    if (event.deltaMode === 0 && (Math.abs(event.deltaY) < 48 || !Number.isInteger(event.deltaY))) {
      nativeUntil = now + 250;
    }
    if (now < nativeUntil || event.deltaMode === 2) return stop();
    for (const element of event.composedPath()) {
      if (!(element instanceof HTMLElement) || element === root || element === document.body) continue;
      if (element.matches('dialog, [role="dialog"], input, select, textarea, [contenteditable="true"]') ||
          (element.scrollHeight > element.clientHeight &&
           /auto|scroll/.test(getComputedStyle(element).overflowY))) return stop();
    }
    if ([root, document.body].some(el => /hidden|clip/.test(getComputedStyle(el).overflowY))) return stop();
    const delta = event.deltaY * (event.deltaMode === 1 ? 16 : 1);
    if (frame && (Math.abs(scrollY - position) > 1 || Math.sign(delta) !== Math.sign(target - position))) stop();
    if (!frame) {
      position = target = scrollY;
      previousTime = now;
    }
    target = Math.max(0, Math.min(root.scrollHeight - root.clientHeight, target + delta));
    if (target === position) return stop();
    event.preventDefault();
    if (!frame) frame = requestAnimationFrame(tick);
  }

  function configure() {
    stop();
    window.removeEventListener('wheel', wheel);
    if (enabled.matches) window.addEventListener('wheel', wheel, { passive: false });
  }
  const interrupts = ['keydown', 'pointerdown', 'touchstart', 'pagehide', 'popstate'];
  for (const type of interrupts) window.addEventListener(type, stop, { passive: true });
  enabled.addEventListener('change', configure);
  configure();
  return () => {
    stop();
    window.removeEventListener('wheel', wheel);
    enabled.removeEventListener('change', configure);
    for (const type of interrupts) window.removeEventListener(type, stop);
  };
}
