import { MapPin, Navigation } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GmailIcon, InstagramIcon } from '@/components/brand/BrandIcons';
import { LogoFull } from '@/components/brand/Mark';
import { primaryNav } from '@/config/navigation';
import { phoneHref, siteConfig } from '@/config/site';
import { listCredits } from '@/lib/media';

const year = new Date().getFullYear();

/** Footer: the logo with the poster's closing line, then pages, where to find us and who to call. */
export function Footer() {
  const { address, contacts, email, instagram } = siteConfig;
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="foot-brand">
          <LogoFull className="footer-mark" />
          <p className="foot-brand__line">{siteConfig.closing}</p>
        </div>

        <div className="foot-cols">
          <nav aria-label="Footer" className="foot-col">
            <p className="label">Pages</p>
            <ul className="foot-list">
              {primaryNav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="foot-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="foot-col">
            <p className="label">Find us</p>
            <ul className="foot-list">
              <li className="foot-text">
                <MapPin size={18} strokeWidth={1.5} aria-hidden="true" />
                <address className="not-italic">
                  {address.line}, {address.town} {address.postcode}
                </address>
              </li>
              <li>
                <a className="foot-link" href={siteConfig.mapUrl} target="_blank" rel="noreferrer">
                  <Navigation size={18} strokeWidth={1.5} aria-hidden="true" />
                  Open the map
                </a>
              </li>
              <li>
                <a className="foot-link" href={instagram.url} target="_blank" rel="noreferrer">
                  <InstagramIcon size={18} />
                  Instagram
                </a>
              </li>
              {email && (
                <li>
                  <a className="foot-link min-w-0 break-all" href={`mailto:${email}`}>
                    <GmailIcon size={18} />
                    {email}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="foot-col foot-col--wide">
            <p className="label">Reservations</p>
            <ul className="foot-list foot-list--people">
              {contacts.map((person) => (
                <li key={person.phone}>
                  <span className="foot-name">{person.name}</span>
                  <a className="foot-link num" href={phoneHref(person.phone)}>
                    {person.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-2xl flex flex-col gap-xs border-t border-rule pt-lg text-sm text-muted sm:flex-row sm:justify-between">
          <p>
            © {year} {siteConfig.name}, {siteConfig.place}
          </p>
          <nav aria-label="Terms and privacy">
            <ul className="flex flex-wrap gap-x-lg gap-y-xs">
              <li>
                <Link to="/terms" className="link text-ink-2">
                  Booking terms
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="link text-ink-2">
                  Privacy policy
                </Link>
              </li>
              {listCredits().length > 0 ? (
                <li>
                  <Link to="/credits" className="link text-ink-2">
                    Photo credits
                  </Link>
                </li>
              ) : null}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
