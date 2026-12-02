import { LegalSections, type LegalSection } from '@/components/sections/LegalSections';
import { PageHero } from '@/components/sections/PageHero';
import { pageSeo } from '@/data/seo';
import { useSeo } from '@/hooks/useSeo';

/**
 * What happens to the details a guest sends with the booking form.
 *
 * Draft written for the retreat to read and approve (December 2026). It says
 * only what the site does: the form emails the enquiry through Web3Forms, or
 * WhatsApp opens with it written out. Change it here if the retreat handles
 * enquiries differently.
 */
const sections: LegalSection[] = [
  {
    title: 'What we ask for',
    body: [
      'When you send an enquiry we ask for your name, phone number, dates, room and number of guests. Your email address and a note are optional.',
      'The site does not ask you to make an account, and it does not take payments.',
    ],
  },
  {
    title: 'Why we ask',
    body: [
      'Only to reply about your stay: to check the dates, tell you the rates and confirm your booking. We do not use your details for advertising, and we do not sell or share them with anyone else.',
    ],
  },
  {
    title: 'Where it goes',
    body: [
      'The form sends your enquiry to the retreat’s email inbox through Web3Forms, an email service that passes the message on.',
      'If you choose WhatsApp instead, WhatsApp opens with your enquiry written out, and nothing is sent until you press send there. WhatsApp’s own privacy terms apply to that chat.',
    ],
  },
  {
    title: 'How long we keep it',
    body: [
      'We keep your enquiry only while we need it to reply and to keep a record of your booking. Ask us and we will delete it.',
    ],
  },
  {
    title: 'Asking about your details',
    body: [
      'To see, correct or delete what you sent us, email us or call reservations. We reply as soon as we can.',
    ],
  },
];

export function Component() {
  useSeo(pageSeo.privacy);

  return (
    <>
      <PageHero title="Privacy policy" lead="What happens to what you send us with the booking form, in plain words." />
      <LegalSections sections={sections} label="Privacy" />
    </>
  );
}
