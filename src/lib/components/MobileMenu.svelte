<script>
  import { selectedSituation } from '$lib/data/situation';
  import { createPageStore } from '$lib/page-store';
  import LanguageSelector from '$lib/components/LanguageSelector.svelte';
  import { getCopy, getWhatsAppHref } from '$lib/i18n/copy';
  import { language } from '$lib/i18n/language';
  import { getLanguageFromPath } from '$lib/i18n/routes';
  import { getHeaderLinks } from '$lib/i18n/headerLinks';
  import PrimaryCta from '$lib/components/PrimaryCta.svelte';
  import { dialog } from '$lib/actions/dialog';

  const page = createPageStore();

  export let mobileMenuOpen = false;
  export let mobileMenuDark = false;
  export let onClose = () => {};

  /** @param {string} path */
  function normalizePath(path) {
    let decoded = path;
    try { decoded = decodeURIComponent(path); } catch { /* Keep malformed error routes safe. */ }
    const normalized = decoded.replace(/\/+$/, '');
    return normalized === '' ? '/' : normalized;
  }

  /**
   * @param {string} currentPath
   * @param {string} href
   */
  function isActive(currentPath, href) {
    const pathname = normalizePath(currentPath);
    const target = normalizePath(href);
    const homePaths = ['/', '/ca', '/en'];
    if (homePaths.includes(target)) return pathname === target;

    return pathname === target || pathname.startsWith(`${target}/`);
  }

  $: pathname = $page.url.pathname;
  $: isBlog = ['/blog', '/ca/blog', '/en/blog'].some((path) => pathname === path || pathname.startsWith(`${path}/`));
  $: routeLanguage = getLanguageFromPath(pathname);
  $: currentLanguage = routeLanguage ?? $language;
  $: copy = getCopy(currentLanguage);
  $: links = getHeaderLinks(currentLanguage);
  $: whatsappHref = getWhatsAppHref(currentLanguage, pathname === '/', $selectedSituation);
</script>

<div
  id="mobile-menu"
  use:dialog={{ active: mobileMenuOpen, close: onClose, include: 'header' }}
  inert={!mobileMenuOpen}
  tabindex="-1"
  class="mobile-menu fixed inset-0 z-30"
  class:mobile-menu--open={mobileMenuOpen}
  class:mobile-menu--dark={mobileMenuDark}
  role="dialog"
  aria-modal="true"
  aria-label={copy.nav.menuLabel}
  aria-hidden={!mobileMenuOpen}
>
  <div class="menu-panel absolute inset-0 overflow-y-auto overscroll-contain">
  <nav class="mt-24 mb-10 flex flex-col gap-2 px-8">
    {#each links as link, index (link.href)}
      <a
        href={link.href}
        aria-current={isActive($page.url.pathname, link.href) ? 'page' : undefined}
        class="menu-link border-b py-2 text-xl
          {isActive($page.url.pathname, link.href)
            ? 'font-bold'
            : 'font-light'}"
        style={`--menu-link-delay: ${75 + index * 24}ms`}
        on:click={onClose}
      >
        {link.label}
      </a>
    {/each}

    <div class="menu-controls mt-5 flex justify-center">
      <LanguageSelector compact light={mobileMenuDark} onSelect={onClose} />
    </div>

    <PrimaryCta href={whatsappHref} target="_blank" rel="noopener noreferrer" label={copy.nav.contact} onClick={onClose} surface={mobileMenuDark ? 'dark' : 'light'} class="mt-6 self-center" />
  </nav>
  </div>
</div>

<style>
  .menu-panel {
    background: #f8f4f0;
    color: #233f4e;
    transform: translateX(100%);
    transition: transform 260ms cubic-bezier(.4,0,.7,.25);
  }
  .mobile-menu--dark .menu-panel { background: #233f4e; color: white; }
  @supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
    .menu-panel {
      background: rgb(248 244 240 / 64%);
      -webkit-backdrop-filter: blur(22px) saturate(115%);
      backdrop-filter: blur(22px) saturate(115%);
    }
    .mobile-menu--dark .menu-panel { background: rgb(20 40 52 / 58%); }
  }
  .mobile-menu { pointer-events: none; visibility: hidden; transition: visibility 0s 260ms; }
  .mobile-menu--open { pointer-events: auto; visibility: visible; transition-delay: 0s; }
  .mobile-menu--open .menu-panel { transform: translateX(0); transition: transform 380ms var(--ease-calma); }
  .menu-link { border-color: color-mix(in srgb, currentColor 22%, transparent); }
  .menu-link, .menu-controls { opacity: 0; transform: translateY(8px); transition: opacity 140ms ease, transform 140ms var(--ease-calma); }
  .mobile-menu--open .menu-link, .mobile-menu--open .menu-controls { opacity: 1; transform: none; transition-duration: 240ms; transition-delay: var(--menu-link-delay, 170ms); }
  @media (prefers-reduced-motion: reduce) {
    .mobile-menu, .mobile-menu .menu-panel, .mobile-menu .menu-link, .mobile-menu .menu-controls { transition: none; }
  }
</style>
