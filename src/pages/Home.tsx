import { Link } from 'react-router-dom';
import { Icon } from '@/components/common/Icon';
// import { Picture } from '@/components/common/Picture';
import { Reveal } from '@/components/motion/Reveal';
import { CtaClose } from '@/components/sections/CtaClose';
import { Facilities } from '@/components/sections/Facilities';
import { FoodStrip } from '@/components/sections/FoodStrip';
import { Reviews } from '@/components/sections/Reviews';
import { RoomCards } from '@/components/sections/RoomCards';
import { VisitInfo } from '@/components/sections/VisitInfo';
import { ViewCloud } from '@/components/three-d/ViewCloud';
import { siteConfig } from '@/config/site';
import { pageSeo } from '@/data/seo';
import { useSeo } from '@/hooks/useSeo';

/** The three stays to show first. The Rooms page has every kind. */
const FEATURED_ROOMS = ['small-cottage', 'cottage', 'dormitory'];

export function Component() {
  useSeo(pageSeo.home);
  const { drive, google } = siteConfig;

  return (
    <>
      <section className="stage-hero" data-enter>
        <ViewCloud />
        <div className="shell">
          <div className="stage-hero__copy">
            <h1 className="enter">A forest resort at Panshet, near Pune.</h1>
            <p className="lead enter">Cottages and dorms on a hillside above the backwaters, with a shared pool and every meal included.</p>
            <div className="enter flex flex-wrap gap-sm">
              <Link to="/contact" className="btn">
                Book your stay
              </Link>
              <Link to="/rooms" className="btn btn--line">
                See the rooms
              </Link>
            </div>
            <dl className="enter ticks facts">
              <div>
                <dt>On Google</dt>
                <dd className="num">
                  <Icon name="star" className="facts__star" size={14} /> {google.rating}{' '}
                  <span className="u">{google.count} reviews</span>
                </dd>
              </div>
              <div>
                <dt>Drive from {drive.from}</dt>
                <dd className="num">{drive.time}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="food-title">
        <div className="shell">
          <FoodStrip />
        </div>
      </section>

      <section className="section" aria-labelledby="rooms-title">
        <div className="shell">
          <Reveal className="mb-lg flex flex-wrap items-end justify-between gap-md sm:mb-2xl">
            <h2 id="rooms-title">Where you’ll stay</h2>
            <Link to="/rooms" className="link text-md">
              Compare every room
            </Link>
          </Reveal>
          <RoomCards only={FEATURED_ROOMS} />
          <Reveal className="mt-xl">
            <p className="text-md">
              Also deluxe rooms for up to three. Duplexes with their own pool inside are <span className="text-accent">opening soon</span>.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Temporarily hidden. Restore the Picture import when re-enabling this section.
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

      */}

      <section className="section" aria-labelledby="retreat-title">
        <div className="shell">
          <Reveal className="mb-lg flex flex-wrap items-end justify-between gap-md sm:mb-2xl">
            <div className="flex flex-col gap-md">
              <h2 id="retreat-title">At the retreat</h2>
              <p className="lead">A shared pool with shacks and a baby pool, the café and roof terrace, the treehouse, and bonfire and music nights.</p>
            </div>
            <Link to="/amenities" className="link text-md">
              See the retreat
            </Link>
          </Reveal>
          <Facilities compact />
        </div>
      </section>

      <Reviews />
      <VisitInfo />
      <CtaClose />
    </>
  );
}
