/**
 * Analytics shim.
 *
 * No tracker ships with the site today. This module gives every conversion
 * moment a stable name and a single choke point, so a lightweight provider
 * (Cloudflare Web Analytics, Plausible, Fathom, GA4) can be added later
 * without touching a single component.
 *
 * To wire a provider up, implement one of the hooks below — nothing else in
 * the codebase needs to change.
 */

type EventProps = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    /** Buffer of everything tracked this session. Always populated. */
    opsnestEvents?: Array<{ event: string; ts: number } & EventProps>;
    /** GTM / GA4 compatible queue, used only if a provider defines it. */
    dataLayer?: unknown[];
    /** Plausible, if it is ever added via a script tag. */
    plausible?: (event: string, opts?: { props?: EventProps }) => void;
  }
}

export function track(event: string, props: EventProps = {}): void {
  if (typeof window === 'undefined') return;

  const payload = { event, ts: Date.now(), ...props };

  (window.opsnestEvents ??= []).push(payload);

  // Forward to whichever provider happens to be present. All optional.
  window.dataLayer?.push(payload);
  window.plausible?.(event, { props });
}

/**
 * Declarative tracking: add `data-event="name"` to any element and it is
 * reported on click. Extra data attributes prefixed `data-event-` become
 * event properties.
 */
export function initAnalytics(): void {
  document.addEventListener(
    'click',
    (e) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        '[data-event]'
      );
      if (!target) return;

      const props: EventProps = {};
      for (const { name, value } of Array.from(target.attributes)) {
        if (name.startsWith('data-event-')) {
          props[name.slice('data-event-'.length).replace(/-/g, '_')] = value;
        }
      }
      track(target.dataset.event!, props);
    },
    { passive: true }
  );
}
