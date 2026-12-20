import { MapPin, Phone } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { GmailIcon, InstagramIcon, WhatsAppIcon } from '@/components/brand/BrandIcons';
import { BookingForm } from '@/components/sections/BookingForm';
import { Faq } from '@/components/sections/Faq';
import { PageHero } from '@/components/sections/PageHero';
import { People } from '@/components/sections/People';
import { mainContact, phoneHref, siteConfig, whatsappMain } from '@/config/site';
import { pageSeo } from '@/data/seo';
import { useSeo } from '@/hooks/useSeo';

export function Component() {
  useSeo(pageSeo.contact);
  const [searchParams] = useSearchParams();
  const { address, checkIn, checkOut, drive, email, instagram } = siteConfig;

  return (
    <>
      <PageHero
        title="Book your stay."
        lead={`Send your dates on WhatsApp, or call us. Check in ${checkIn.shown}, check out ${checkOut.shown}.`}
      />
      <section className="pb-3xl" aria-label="Booking">
        <div className="shell grid grid-cols-1 gap-x-col gap-y-xl lg:grid-cols-12 lg:gap-y-2xl">
          <div className="lg:col-span-7">
            <h2 className="text-title!">Your dates</h2>
            <div className="mt-lg">
              <BookingForm initialRoom={searchParams.get('room')} />
            </div>
          </div>
          <div className="contact-side lg:col-span-4 lg:col-start-9">
            <div className="main-contact">
              <p className="label">Reservations</p>
              <p className="main-contact__name">{mainContact.name}</p>
              <a className="main-contact__phone" href={phoneHref(mainContact.phone)} aria-label={`Call ${mainContact.name} on ${mainContact.phone}`}>
                {mainContact.phone}
              </a>
              <div className="main-contact__actions">
                <a className="btn" href={phoneHref(mainContact.phone)}>
                  <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
                  Call
                </a>
                <a className="btn btn--line" href={whatsappMain()} target="_blank" rel="noreferrer">
                  <WhatsAppIcon size={18} />
                  WhatsApp
                </a>
              </div>
            </div>
            {siteConfig.contacts.length > 1 && (
              <div>
                <h2 className="side-head">Or call</h2>
                <People others />
              </div>
            )}
            <div>
              <h2 className="side-head">Find us</h2>
              <address className="side-text not-italic">
                Backwaters, {address.line}, {address.town}, {address.state} {address.postcode}
              </address>
              <p className="side-text text-ink-2">
                {drive.time} by car from {drive.from}
              </p>
              <ul className="foot-list mt-xs">
                <li>
                  <a className="foot-link" href={siteConfig.mapUrl} target="_blank" rel="noreferrer">
                    <MapPin size={18} strokeWidth={1.5} aria-hidden="true" />
                    Directions on Google Maps
                  </a>
                </li>
                <li>
                  <a className="foot-link min-w-0 break-all" href={instagram.url} aria-label={`Instagram ${instagram.handle}`} target="_blank" rel="noreferrer">
                    <InstagramIcon size={18} />
                    {instagram.handle}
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
          </div>
        </div>
      </section>

      <section id="before-you-come" className="section" aria-labelledby="faq-title">
        <div className="shell grid grid-cols-1 gap-x-col gap-y-xl lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="faq-title">Before you come</h2>
            <p className="lead mt-lg">Rates, timings, the advance and the rest. Ask us anything that is not here.</p>
          </div>
          <div className="lg:col-span-8">
            <Faq />
          </div>
        </div>
      </section>
    </>
  );
}
