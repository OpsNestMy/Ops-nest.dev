/**
 * Custom cursor and magnetic buttons.
 *
 * The cursor is the mark taken apart: an amber dot (the lift) that tracks the
 * pointer exactly, and a forest dome that follows with a little lag. Over
 * anything clickable the dome widens to hold it; over sample screens it opens
 * into a small label. Over form fields it steps aside for the native caret.
 *
 * Only runs with a fine pointer that can hover (mouse or trackpad); touch
 * screens keep their native behaviour. With reduced motion the dome stops
 * trailing and buttons stop leaning.
 */

const INTERACTIVE = 'a, button, summary, label, select, [role="tab"], [data-cursor]';
const TEXT_ENTRY = 'input:not([type="radio"]):not([type="checkbox"]), textarea, [contenteditable="true"]';

export function initCursor(): void {
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (!fine.matches) return;
  // With reduced motion the dome sits exactly on the pointer instead of
  // trailing behind it.
  const follow = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0.2;

  const root = document.querySelector<HTMLElement>('[data-cursor-root]');
  if (!root) return;
  const ring = root.querySelector<HTMLElement>('.cursor__ring')!;
  const dot = root.querySelector<HTMLElement>('.cursor__dot')!;
  const label = root.querySelector<HTMLElement>('.cursor__label')!;

  document.documentElement.classList.add('has-cursor');

  let x = -100;
  let y = -100;
  let rx = x;
  let ry = y;
  let visible = false;
  let raf = 0;

  const loop = () => {
    // Critically damped follow for the dome.
    rx += (x - rx) * follow;
    ry += (y - ry) * follow;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    raf = requestAnimationFrame(loop);
  };

  const setState = (target: Element | null) => {
    const text = target?.closest(TEXT_ENTRY);
    const labelled = target?.closest<HTMLElement>('[data-cursor-label]');
    const interactive = target?.closest(INTERACTIVE);
    const dark = target?.closest('[data-tone="dark"]');

    root.classList.toggle('is-hidden', Boolean(text));
    root.classList.toggle('is-dark', Boolean(dark));
    root.classList.toggle('is-link', Boolean(interactive) && !labelled);

    // Labels only show over sample screens, and not while over a real control
    // inside them (the convert button stays a button).
    const showLabel = Boolean(labelled) && !interactive;
    root.classList.toggle('is-label', showLabel);
    if (showLabel && labelled) label.textContent = labelled.dataset.cursorLabel || '';
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (!visible) {
        visible = true;
        rx = x;
        ry = y;
        root.classList.add('is-visible');
      }
      setState(e.target as Element);
    },
    { passive: true }
  );

  document.addEventListener('pointerdown', () => root.classList.add('is-down'));
  document.addEventListener('pointerup', () => root.classList.remove('is-down'));
  document.documentElement.addEventListener('pointerleave', () => {
    visible = false;
    root.classList.remove('is-visible');
  });

  raf = requestAnimationFrame(loop);
  document.addEventListener('visibilitychange', () => {
    cancelAnimationFrame(raf);
    if (!document.hidden) raf = requestAnimationFrame(loop);
  });

  if (follow < 1) initMagnetic();
}

/** Primary CTAs lean toward the pointer, a few pixels at most. */
function initMagnetic(): void {
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const strength = 0.22;
    const max = 10;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const tx = Math.max(-max, Math.min(max, dx * strength));
      const ty = Math.max(-max, Math.min(max, dy * strength));
      el.style.transform = `translate(${tx}px, ${ty}px)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });
}
