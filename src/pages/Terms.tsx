import { LegalSections, type LegalSection } from '@/components/sections/LegalSections';
import { PageHero } from '@/components/sections/PageHero';
import { terms } from '@/data/policies';
import { pageSeo } from '@/data/seo';
import { useSeo } from '@/hooks/useSeo';

/**
 * The booking terms in one place. Every line comes from `terms` in
 * src/data/policies.ts, which the FAQ on the Contact page reads too.
 */
const sections: LegalSection[] = [
  { title: 'Booking and advance', body: [terms.advance] },
  { title: 'Cancelling', body: [terms.cancel] },
  { title: 'Changing your dates', body: [terms.change] },
  { title: 'If we have to close', body: [terms.closure] },
  { title: 'Check-in and check-out', body: [terms.times] },
  { title: 'Rates and what is included', body: [terms.rates] },
  { title: 'Children and pets', body: [terms.guests] },
];

export function Component() {
  useSeo(pageSeo.terms);

  return (
    <>
      <PageHero title="Booking terms" lead="How booking, paying and cancelling work, in plain words." />
      <LegalSections sections={sections} label="Terms" />
    </>
  );
}
