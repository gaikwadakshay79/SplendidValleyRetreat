import data from '../../content/policies.json' with { type: 'json' };
import { business } from './business.ts';

/**
 * "Before you come": the booking terms and the answers guests ask for before
 * they book. Edit content/policies.json.
 */
export interface Answer {
  question: string;
  answer: string;
}

const values: Record<string, string | number> = {
  checkIn: business.checkIn.shown,
  checkOut: business.checkOut.shown,
  driveKm: business.drive.km,
  driveFrom: business.drive.from,
  driveTime: business.drive.time,
};

/** Fills {checkIn} and the like from content/site.json and content/location.json. */
const fill = (text: string): string =>
  text.replace(/\{(\w+)\}/g, (match, key: string) => (key in values ? String(values[key]) : match));

type TermKey = keyof typeof data.terms;

/** The booking terms, word for word. The FAQ and the Terms page both read these. */
export const terms = Object.fromEntries(Object.entries(data.terms).map(([key, text]) => [key, fill(text)])) as Record<TermKey, string>;

export const policies: Answer[] = data.faq.map((item) => ({
  question: item.question,
  answer: 'terms' in item && item.terms ? item.terms.map((key) => terms[key as TermKey]).join(' ') : fill(('answer' in item && item.answer) || ''),
}));
