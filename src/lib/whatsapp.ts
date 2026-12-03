/**
 * WhatsApp click-to-chat links.
 *
 * Pure functions so they can run at build time (Astro frontmatter) and in the
 * browser (the plan builder), and be unit tested without a DOM.
 */

/** https://wa.me/<number>?text=<message>, with the message URL-encoded. */
export function waLink(e164: string, message = ''): string {
  const number = e164.replace(/\D/g, '');
  if (!number) throw new Error('waLink: phone number has no digits');
  const base = `https://wa.me/${number}`;
  const text = message.trim();
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export interface PlanInput {
  /** Greeting line, already localised. */
  intro: string;
  /** Label for the trade line, already localised. */
  tradeLabel: string;
  trade: string;
  /** Label for the team line, already localised. */
  teamLabel: string;
  team: string;
  /** Label for the list of chosen systems, already localised. */
  needsLabel: string;
  needs: string[];
  /** Closing line, already localised. */
  outro: string;
}

/**
 * Builds the pre-filled WhatsApp message from the plan builder.
 * Lines with no value are dropped, so a half-filled plan still reads cleanly.
 */
export function planMessage(input: PlanInput): string {
  const lines: string[] = [input.intro, ''];
  if (input.trade) lines.push(`${input.tradeLabel}: ${input.trade}`);
  if (input.team) lines.push(`${input.teamLabel}: ${input.team}`);
  if (input.needs.length) {
    lines.push(`${input.needsLabel}:`);
    for (const need of input.needs) lines.push(`- ${need}`);
  }
  lines.push('', input.outro);
  return lines
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
