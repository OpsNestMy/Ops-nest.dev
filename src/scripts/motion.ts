/**
 * Site-wide motion: smooth scrolling, text and block reveals, parallax,
 * section transitions and the marquee that leans with scroll speed.
 *
 * Built on GSAP (ScrollTrigger, SplitText) and Lenis. GSAP, including every
 * plugin, is free for commercial use under its standard licence (2025).
 *
 * Attributes it reads:
 *   data-split            Headline: words rise out of a mask when it scrolls in.
 *   data-rise             Block: fades up when it scrolls in.
 *   data-rise="stagger"   Same, one child at a time.
 *   data-parallax="0.15"  Drifts against the scroll by that fraction.
 *   data-expand           Dark section: grows from an inset card to full
 *                         width as it arrives.
 *   data-fill             Paragraph: words fill from faint to solid as you
 *                         scroll through it.
 *
 * When the visitor asks for reduced motion the site still moves, but calmly:
 * no smooth-scroll inertia, no parallax or leaning, shorter and smaller
 * reveals. Nothing is switched off outright.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

export interface Motion {
  lenis: Lenis | null;
  reduced: boolean;
}

declare global {
  interface Window {
    __motion?: Motion;
  }
}

export function initMotion(): Motion {
  gsap.registerPlugin(ScrollTrigger, SplitText);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const motion: Motion = { lenis: null, reduced };
  window.__motion = motion;

  // ---------------------------------------------------------------- Smooth scroll
  if (!reduced) {
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1, smoothWheel: true });
    motion.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    document.documentElement.classList.add('has-smooth-scroll');

    // In-page links glide instead of jumping.
    document.addEventListener('click', (event) => {
      const link = (event.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
      if (!link || event.defaultPrevented) return;
      const url = new URL(link.href, location.href);
      if (url.pathname !== location.pathname || !url.hash) return;
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, { offset: -72, duration: 1.4 });
      history.pushState(null, '', url.hash);
    });
  }

  // Arriving with #section in the address: land there once things settle.
  if (location.hash) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) {
      window.setTimeout(() => {
        if (motion.lenis) motion.lenis.scrollTo(target, { offset: -72, immediate: true });
        else target.scrollIntoView();
      }, 60);
    }
  }

  const distance = reduced ? 12 : 1;

  // ---------------------------------------------------------------- Headlines
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines,words',
      mask: 'lines',
      autoSplit: true,
      onSplit(self) {
        return reduced
          ? gsap.from(self.words, {
              opacity: 0,
              y: distance,
              duration: 0.5,
              stagger: 0.015,
              ease: 'power2.out',
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            })
          : gsap.from(self.words, {
              yPercent: 115,
              rotate: 3,
              duration: 1.1,
              stagger: 0.045,
              ease: 'expo.out',
              scrollTrigger: { trigger: el, start: 'top 86%', once: true },
            });
      },
    });
  });

  // ---------------------------------------------------------------- Blocks
  document.querySelectorAll<HTMLElement>('[data-rise]').forEach((el) => {
    const targets = el.dataset.rise === 'stagger' ? Array.from(el.children) : [el];
    gsap.from(targets, {
      opacity: 0,
      y: reduced ? distance : 48,
      duration: reduced ? 0.5 : 1.1,
      stagger: reduced ? 0.04 : 0.09,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  // ---------------------------------------------------------------- Word fill
  document.querySelectorAll<HTMLElement>('[data-fill]').forEach((el) => {
    // aria 'none': only wraps words in spans, so the paragraph reads as normal.
    const split = SplitText.create(el, { type: 'words', wordsClass: 'fill-word', aria: 'none' });
    gsap.fromTo(
      split.words,
      { opacity: 0.16 },
      {
        opacity: 1,
        stagger: 0.08,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: reduced ? true : 0.6 },
      }
    );
  });

  if (!reduced) {
    // ---------------------------------------------------------------- Parallax
    document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
      const speed = Number(el.dataset.parallax || 0.12);
      gsap.fromTo(
        el,
        { yPercent: speed * 50 },
        {
          yPercent: speed * -50,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      );
    });

    // ---------------------------------------------------------------- Dark sections arrive as a card that widens
    document.querySelectorAll<HTMLElement>('[data-expand]').forEach((el) => {
      gsap.fromTo(
        el,
        { clipPath: 'inset(0% 4% 0% 4% round 2.5rem)' },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0rem)',
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 25%', scrub: true },
        }
      );
    });

    // ---------------------------------------------------------------- Marquee leans with scroll speed
    const track = document.querySelector<HTMLElement>('.trades__track');
    if (track && motion.lenis) {
      const skew = gsap.quickTo(track, 'skewX', { duration: 0.5, ease: 'power3.out' });
      motion.lenis.on('scroll', ({ velocity }: { velocity: number }) => {
        skew(gsap.utils.clamp(-8, 8, velocity * -0.35));
      });
    }

    // ---------------------------------------------------------------- Footer rises out from under the page
    const footer = document.querySelector<HTMLElement>('.ftr > .wrap');
    if (footer) {
      gsap.from(footer, {
        yPercent: -22,
        opacity: 0.3,
        ease: 'none',
        scrollTrigger: { trigger: footer.parentElement, start: 'top bottom', end: 'bottom bottom', scrub: true },
      });
    }
  }

  // Layout settles once web fonts arrive; measure again then.
  if ('fonts' in document) document.fonts.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());

  return motion;
}
