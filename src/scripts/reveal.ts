/**
 * Scroll reveal.
 *
 * Elements marked `.reveal` fade and rise once when they enter the viewport.
 * Content is visible by default in CSS; the hidden state is only applied when
 * JavaScript is running (`html.js`), so a failed script can never blank the
 * page. `prefers-reduced-motion` disables the transform entirely in CSS.
 */

export function initReveal(): void {
  const items = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
  if (items.length === 0) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduced || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;

        // Stagger siblings that opt in via data-reveal-group on the parent.
        const group = el.parentElement?.dataset.revealGroup;
        if (group) {
          const index = Array.prototype.indexOf.call(el.parentElement!.children, el);
          el.style.setProperty(
            '--reveal-delay',
            `${Math.min(index, 6) * Number(group || 70)}ms`
          );
        }

        el.classList.add('is-visible');
        observer.unobserve(el);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );

  items.forEach((el) => observer.observe(el));
}
