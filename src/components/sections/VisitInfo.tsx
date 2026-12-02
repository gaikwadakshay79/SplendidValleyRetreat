import { Link } from 'react-router-dom';
import { Icon } from '@/components/common/Icon';
import { Reveal } from '@/components/motion/Reveal';
import { siteConfig } from '@/config/site';

/** Getting here and the four things to know first. The full answers are on the Contact page. */
export function VisitInfo() {
  const { address, checkIn, checkOut, drive, mapUrl } = siteConfig;
  const items = [
    { icon: 'car' as const, title: `${drive.km} km from ${drive.from}`, line: `${drive.time} by road to ${address.line}, on the Panshet backwaters. Free parking.` },
    { icon: 'clock' as const, title: `Check in ${checkIn.shown}, out ${checkOut.shown}`, line: 'The package starts with a welcome drink when you arrive and ends with breakfast.' },
    { icon: 'paw' as const, title: 'Children and pets welcome', line: 'There is a baby pool. Tell us about your pet when you book.' },
    { icon: 'signal' as const, title: 'Weak mobile signal', line: 'Download music and maps before you leave. Wi-Fi is free.' },
  ];

  return (
    <section className="section" aria-labelledby="visit-title">
      <div className="shell grid grid-cols-1 gap-x-col gap-y-xl lg:grid-cols-12">
        <Reveal className="flex flex-col items-start gap-md lg:col-span-4">
          <h2 id="visit-title">Before you come</h2>
          <div className="flex flex-wrap gap-x-lg gap-y-sm">
            <a className="link text-md" href={mapUrl} target="_blank" rel="noreferrer">
              Directions on Google Maps
            </a>
            <Link to="/contact#before-you-come" className="link text-md">
              Rates, advance and cancellation
            </Link>
          </div>
        </Reveal>
        <ul className="visit-grid lg:col-span-8">
          {items.map(({ icon, title, line }, index) => (
            <Reveal as="li" key={title} index={index} className="visit-card">
              <span className="visit-card__icon">
                <Icon name={icon} size={22} />
              </span>
              <div className="flex min-w-0 flex-col gap-2xs">
                <p className="facility__title">{title}</p>
                <p className="text-sm text-ink-2">{line}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
