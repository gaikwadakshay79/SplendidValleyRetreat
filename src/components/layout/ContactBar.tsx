import { MapPin, Phone } from 'lucide-react';
import { GmailIcon, InstagramIcon, WhatsAppIcon } from '@/components/brand/BrandIcons';
import { mainContact, phoneHref, siteConfig, whatsappMain } from '@/config/site';

/** Reservations held at the bottom of every page: the map, Instagram, email, WhatsApp and a call. */
export function ContactBar() {
  const { name, phone } = mainContact;
  const icon = { size: 18, strokeWidth: 1.5, 'aria-hidden': true } as const;

  return (
    <aside className="contact-bar" aria-label="Reservations">
      <div className="shell contact-bar__inner">
        <div className="contact-bar__details">
          <a className="contact-bar__email num" href={phoneHref(phone)} aria-label={`Call ${name} on ${phone}`}>
            {phone}
          </a>
          <p className="contact-bar__person"><span className="max-sm:hidden">Reservations, </span>{name}</p>
        </div>
        <ul className="contact-bar__actions">
          <li>
            <a className="icon-btn contact-bar__btn" href={siteConfig.mapUrl} aria-label="Open the map" title="Map" target="_blank" rel="noreferrer">
              <MapPin {...icon} />
            </a>
          </li>
          <li>
            <a className="icon-btn contact-bar__btn" href={siteConfig.instagram.url} aria-label="Instagram" title="Instagram" target="_blank" rel="noreferrer">
              <InstagramIcon size={18} />
            </a>
          </li>
          {siteConfig.email && (
            <li>
              <a className="icon-btn contact-bar__btn" href={`mailto:${siteConfig.email}`} aria-label="Email" title="Email">
                <GmailIcon size={18} />
              </a>
            </li>
          )}
          <li>
            <a className="icon-btn contact-bar__btn" href={whatsappMain()} aria-label="WhatsApp" title="WhatsApp" target="_blank" rel="noreferrer">
              <WhatsAppIcon size={18} />
            </a>
          </li>
          <li>
            <a className="icon-btn contact-bar__btn" href={phoneHref(phone)} aria-label="Call" title="Call">
              <Phone {...icon} />
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
}
