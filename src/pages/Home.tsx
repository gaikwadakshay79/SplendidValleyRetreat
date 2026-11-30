import { Link } from 'react-router-dom';
import { Picture } from '@/components/common/Picture';
import { Reveal } from '@/components/motion/Reveal';
import { CtaClose } from '@/components/sections/CtaClose';
import { MenuBoard } from '@/components/sections/MenuBoard';
import { PackageCard } from '@/components/sections/PackageCard';
import { RoomCards } from '@/components/sections/RoomCards';
import { ValleyCloud } from '@/components/three-d/ValleyCloud';
import { mainContact, siteConfig } from '@/config/site';
import { pageSeo } from '@/data/seo';
import { useRooms } from '@/hooks/useContent';
import { useSeo } from '@/hooks/useSeo';

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'LodgingBusiness',
  name: siteConfig.name,
  description: siteConfig.description,
  slogan: siteConfig.tagline,
  telephone: mainContact.phone.replace(/\s/g, ''),
  email: siteConfig.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.address.line,
    addressLocality: siteConfig.address.town,
    postalCode: siteConfig.address.postcode,
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
  ...(siteConfig.url ? { url: siteConfig.url, logo: `${siteConfig.url}/brand/logo.png` } : {}),
};

export function Component() {
  useSeo({ ...pageSeo.home, jsonLd: structuredData });
  const { data: rooms } = useRooms();
  const stays = rooms?.reduce((sum, room) => sum + room.units, 0);

  return (
    <>
      <section className="stage-hero" data-enter>
        <div className="shell">
          <div className="stage-hero__copy">
            <h1 className="enter">{siteConfig.tagline}</h1>
            <p className="lead enter">A hillside stay at Wadghar, Panshet, with forest all around.</p>
            <div className="enter flex flex-wrap gap-sm">
              <Link to="/contact" className="btn">
                Book your stay
              </Link>
              <a href="#package" className="btn btn--line">
                See the package
              </a>
            </div>
            <dl className="enter ticks facts">
              <div>
                <dt>Stays</dt>
                <dd className="num">
                  {stays} <span className="u">in all</span>
                </dd>
              </div>
              <div>
                <dt>To choose from</dt>
                <dd className="num">
                  {rooms?.length} <span className="u">types</span>
                </dd>
              </div>
              <div>
                <dt>Food package</dt>
                <dd className="num">
                  5 <span className="u">servings</span>
                </dd>
              </div>
            </dl>
          </div>
        </div>
        <ValleyCloud callout={{ label: 'Small cottage', figure: '8 × 16', unit: 'ft' }} />
      </section>

      <section id="package" className="section" aria-labelledby="package-title">
        <div className="shell">
          <PackageCard />
        </div>
      </section>

      <section className="wide-photo" aria-labelledby="valley-title">
        <Picture media="valley" sizes="100vw" />
        <Reveal className="shell flex flex-col items-start gap-lg pb-2xl">
          <h2 id="valley-title" className="statement">
            Forest on every side.
          </h2>
          <Link to="/amenities" className="btn btn--line">
            Look around in 360°
          </Link>
        </Reveal>
      </section>

      <section className="section" aria-labelledby="rooms-title">
        <div className="shell">
          <Reveal className="mb-2xl flex flex-wrap items-end justify-between gap-md">
            <h2 id="rooms-title">Cottages, dorms and duplexes</h2>
            <Link to="/rooms" className="link text-md">
              Compare the rooms
            </Link>
          </Reveal>
          <RoomCards />
        </div>
      </section>

      <section className="section" aria-labelledby="menu-title">
        <div className="shell grid grid-cols-1 gap-x-col gap-y-xl lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 id="menu-title">Maharashtrian dishes</h2>
            <p className="lead mt-lg">More from the kitchen, priced per plate.</p>
          </Reveal>
          <div className="lg:col-span-8">
            <MenuBoard short />
          </div>
        </div>
      </section>

      <CtaClose />
    </>
  );
}
