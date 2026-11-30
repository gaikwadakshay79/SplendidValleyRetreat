import { Link } from 'react-router-dom';
import { GmailIcon, InstagramIcon } from '@/components/brand/BrandIcons';
import { LogoFull } from '@/components/brand/Mark';
import { primaryNav } from '@/config/navigation';
import { phoneHref, siteConfig } from '@/config/site';

const year = new Date().getFullYear();

/** Statement footer: the poster's closing line set large, then the real links. */
export function Footer() {
  const { address, contacts, email, instagram } = siteConfig;
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="flex flex-col-reverse items-start justify-between gap-xl sm:flex-row sm:items-end">
          <p className="statement">{siteConfig.closing}</p>
          <LogoFull className="footer-mark" />
        </div>

        <div className="mt-2xl grid grid-cols-2 gap-x-col gap-y-xl lg:grid-cols-12">
          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="label">Pages</p>
            <ul className="mt-sm flex flex-col gap-xs">
              {primaryNav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="link text-md">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="label">Find us</p>
            <address className="mt-sm text-md not-italic">
              {address.line}, {address.town}
              <br />
              {address.postcode}
            </address>
            <p className="mt-xs">
              <a className="link text-md" href={siteConfig.mapUrl} target="_blank" rel="noreferrer">
                Open the map
              </a>
            </p>
            <p className="mt-xs flex items-center gap-xs">
              <InstagramIcon size={18} className="shrink-0 text-accent" />
              <a className="link text-md" href={instagram.url} target="_blank" rel="noreferrer">
                Instagram
              </a>
            </p>
          </div>

          <div className="col-span-2 lg:col-span-5 lg:col-start-8">
            <p className="label">Reservations</p>
            <ul className="mt-sm flex flex-col gap-xs">
              {contacts.map((person) => (
                <li key={person.phone} className="flex flex-wrap justify-between gap-x-md text-md">
                  <span>{person.name}</span>
                  <a className="link num" href={phoneHref(person.phone)}>
                    {person.phone}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-xs text-md">
                <GmailIcon size={18} className="shrink-0 text-accent" />
                <a className="link min-w-0 break-words" href={`mailto:${email}`}>
                  {email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-2xl flex flex-col gap-xs border-t border-rule pt-lg text-sm text-muted sm:flex-row sm:justify-between">
          <p>
            © {year} {siteConfig.name}, {siteConfig.place}
          </p>
          <p>
            <Link to="/credits" className="link text-muted">
              Photo credits
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
