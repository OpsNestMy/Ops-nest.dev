/**
 * Page curtain (see src/components/site/Curtain.astro).
 *
 * First visit in a session: the mark draws, then the curtain lifts. Later
 * pages: a quick lift. Following a link to another page drops the curtain
 * first, then navigates, so pages never cut abruptly.
 *
 * The page's own intro animations wait for <html class="is-revealed">, which
 * this script sets as the curtain starts to lift. A failsafe lifts it after
 * three seconds whatever happens, so the page can never stay covered.
 */

const SEEN_KEY = 'opsnest:seen';

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

export function initCurtain(onReveal: () => void = () => {}): void {
  const root = document.documentElement;
  const curtain = document.querySelector<HTMLElement>('[data-curtain]');

  let revealed = false;
  const reveal = () => {
    if (revealed) return;
    revealed = true;
    root.classList.add('is-revealed');
    onReveal();
  };

  if (!curtain) {
    reveal();
    return;
  }

  let first = false;
  try {
    first = !sessionStorage.getItem(SEEN_KEY);
    sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    // Storage can be blocked; a quick lift is fine then.
  }

  curtain.classList.add(first ? 'is-drawing' : 'is-quick');

  let lifted = false;
  const lift = () => {
    if (lifted) return;
    lifted = true;
    curtain.classList.add('is-lifting');
    window.setTimeout(reveal, 180);
    window.setTimeout(() => curtain.classList.add('is-gone'), 950);
  };

  const fontsReady = 'fonts' in document ? Promise.race([document.fonts.ready, wait(1500)]) : wait(0);
  Promise.all([fontsReady, wait(first ? 950 : 260)]).then(lift);
  window.setTimeout(lift, 3000);

  // Leaving for another page on this site.
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element | null)?.closest?.('a');
    if (!link || !link.href) return;
    if (link.target && link.target !== '_self') return;
    if (link.hasAttribute('download')) return;

    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin) return;
    // Same page, different section: smooth scrolling handles it.
    if (url.pathname === location.pathname && url.search === location.search) return;

    event.preventDefault();
    curtain.className = 'curtain is-out is-quick';
    void curtain.offsetWidth;
    curtain.classList.add('is-covering');
    window.setTimeout(() => {
      location.href = url.href;
    }, 640);
  });

  // Back and forward restore pages from memory with the curtain still down.
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      curtain.className = 'curtain is-gone';
      reveal();
    }
  });
}
