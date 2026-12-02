import { Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { WhatsAppIcon } from '@/components/brand/BrandIcons';
import { Icon } from '@/components/common/Icon';
import { Reveal } from '@/components/motion/Reveal';
import { mainContact, phoneHref, siteConfig, whatsappHref } from '@/config/site';

interface CtaCloseProps {
  title?: string;
  line?: string;
}

/**
 * The close of a page, as one card: the words and the two buttons together on
 * the left, and on the right the number to call with the three facts people
 * ask before they book.
 */
export function CtaClose({
  title = 'Pick your dates. We will keep the tea hot.',
  line = 'Send your dates and we reply on WhatsApp or by phone.',
}: CtaCloseProps) {
  const { checkIn, checkOut, drive } = siteConfig;
  return (
    <section className="section-close" aria-labelledby="close-title">
      <Reveal className="shell">
        <div className="close-card">
          <div className="close-card__main">
            <h2 id="close-title" className="close-card__title">
              {title}
            </h2>
            <p className="lead">{line}</p>
            <div className="cta-actions">
              <Link to="/contact" className="btn">
                Book your stay
              </Link>
              <a className="btn btn--line" href={whatsappHref(mainContact.phone)} target="_blank" rel="noreferrer">
                <WhatsAppIcon size={18} />
                WhatsApp us
              </a>
            </div>
          </div>
          <div className="close-card__side">
            <p className="label">Or call reservations</p>
            <a className="close-card__phone num" href={phoneHref(mainContact.phone)}>
              <Phone size={20} strokeWidth={1.5} aria-hidden="true" />
              {mainContact.phone}
            </a>
            <ul className="close-card__facts">
              <li>
                <Icon name="clock" size={18} />
                Check in {checkIn.shown}, out {checkOut.shown}
              </li>
              <li>
                <Icon name="thali" size={18} />
                Five meals included
              </li>
              <li>
                <Icon name="car" size={18} />
                {drive.km} km from Pune
              </li>
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
