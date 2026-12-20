import { LegalSections, type LegalSection } from '@/components/sections/LegalSections';
import { PageHero } from '@/components/sections/PageHero';
import { pageSeo } from '@/data/seo';
import { useSeo } from '@/hooks/useSeo';

/**
 * What happens to the details a guest sends with the booking form.
 *
 * Draft written for the retreat to read and approve (December 2026). It says
 * only what the site does: the form sends a copy of the enquiry to the booking
 * desk and opens WhatsApp with it written out. Change it here if the retreat
 * handles enquiries differently.
 */
const sections: LegalSection[] = [
  {
    title: 'What we ask for',
    body: [
      'When you send an enquiry we ask for your name, WhatsApp number, dates, room and number of guests. A note is optional.',
      'The site does not ask you to make an account, and it does not take payments.',
    ],
  },
  {
    title: 'Why we ask',
    body: [
      'Only to reply about your stay: to check the dates, tell you the rates and confirm your booking. We do not use your details for advertising, and we do not sell them.',
    ],
  },
  {
    title: 'Where it goes',
    body: [
      'When you press “Send on WhatsApp”, a copy of the form goes to our own booking system, which only our team can open. WhatsApp also opens with your enquiry written out, and that message goes when you press send there. We may reply to your number even if you do not.',
      'Some services handle these details for us: the companies that host our booking system, Telegram, which alerts our team to a new enquiry, and Anthropic, whose AI helps us draft replies. The AI and the alert do not get your phone number. WhatsApp’s own privacy terms apply to your chat with us.',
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
      'To see, correct or delete what you sent us, call reservations. We reply as soon as we can.',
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
