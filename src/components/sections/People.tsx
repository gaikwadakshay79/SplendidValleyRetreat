import { Phone } from 'lucide-react';
import { WhatsAppIcon } from '@/components/brand/BrandIcons';
import { phoneHref, siteConfig, whatsappHref } from '@/config/site';

/** The people who take reservations, the primary contact first. `others` leaves the primary contact out. */
export function People({ others = false }: { others?: boolean }) {
  const people = others ? siteConfig.contacts.slice(1) : siteConfig.contacts;
  return (
    <ul className="rows">
      {people.map((person) => (
        <li key={person.phone} className="person">
          <div className="min-w-0">
            <p className="label">{person.name}</p>
            <a className="person__phone" href={phoneHref(person.phone)} aria-label={`Call ${person.name} on ${person.phone}`}>
              {person.phone}
            </a>
          </div>
          <div className="flex gap-xs">
            <a
              className="icon-btn"
              href={whatsappHref(person.phone)}
              target="_blank"
              rel="noreferrer"
              aria-label={`Message ${person.name} on WhatsApp`}
            >
              <WhatsAppIcon size={20} />
            </a>
            <a className="icon-btn" href={phoneHref(person.phone)} aria-label={`Call ${person.name}`}>
              <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}
