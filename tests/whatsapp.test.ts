import { describe, expect, it } from 'vitest';
import { planMessage, waLink } from '../src/lib/whatsapp';
import { SITE } from '../src/consts';

describe('waLink', () => {
  it('builds a bare chat link', () => {
    expect(waLink('60175452345')).toBe('https://wa.me/60175452345');
  });

  it('strips formatting from the number', () => {
    expect(waLink('+60 17-545 2345')).toBe('https://wa.me/60175452345');
  });

  it('URL-encodes the message, including new lines and Malay text', () => {
    const link = waLink(SITE.phone.e164, 'Hai OpsNest,\nboleh servis 3 unit?');
    expect(link).toBe('https://wa.me/60175452345?text=Hai%20OpsNest%2C%0Aboleh%20servis%203%20unit%3F');
    expect(decodeURIComponent(link.split('text=')[1])).toBe('Hai OpsNest,\nboleh servis 3 unit?');
  });

  it('ignores a blank message', () => {
    expect(waLink('60175452345', '   ')).toBe('https://wa.me/60175452345');
  });

  it('refuses a number with no digits', () => {
    expect(() => waLink('abc')).toThrow();
  });

  it('uses the published business number', () => {
    expect(SITE.phone.e164).toBe('60175452345');
    expect(SITE.phone.display.replace(/\D/g, '')).toBe(SITE.phone.e164);
  });
});

describe('planMessage', () => {
  const base = {
    intro: "Hi OpsNest, I'd like a system for my business.",
    tradeLabel: 'Business',
    teamLabel: 'Team size',
    needsLabel: 'I want help with',
    outro: 'Can we arrange a short call?',
  };

  it('includes every answered question', () => {
    const msg = planMessage({ ...base, trade: 'Aircon servicing', team: '2 to 5', needs: ['Quotations', 'Invoices and receipts'] });
    expect(msg).toBe(
      [
        "Hi OpsNest, I'd like a system for my business.",
        '',
        'Business: Aircon servicing',
        'Team size: 2 to 5',
        'I want help with:',
        '- Quotations',
        '- Invoices and receipts',
        '',
        'Can we arrange a short call?',
      ].join('\n')
    );
  });

  it('drops unanswered questions without leaving gaps', () => {
    const msg = planMessage({ ...base, trade: '', team: '', needs: [] });
    expect(msg).toBe("Hi OpsNest, I'd like a system for my business.\n\nCan we arrange a short call?");
    expect(msg).not.toMatch(/\n{3,}/);
  });
});
