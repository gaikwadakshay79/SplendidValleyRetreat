import { Frame } from '@/components/common/Picture';
import { Reveal } from '@/components/motion/Reveal';
import { CtaClose } from '@/components/sections/CtaClose';
import { LoadError } from '@/components/sections/LoadError';
import { PageHero } from '@/components/sections/PageHero';
import { PanoViewer } from '@/components/three-d/PanoViewer';
import { pageSeo } from '@/data/seo';
import { usePanoramas } from '@/hooks/useContent';
import { useSeo } from '@/hooks/useSeo';

const places = [
  { title: 'Open-air café', line: 'Covered, railed and open to the lawns.' },
  { title: 'Roof terrace', line: 'Tables and tents above the café, with the hills around.' },
  { title: 'Treehouse deck', line: 'A railed platform built around a living tree.' },
  { title: 'Pool', line: 'Ask us about pool timings when you book.' },
  { title: 'Wi-Fi', line: 'For when you need to check in with the world.' },
];

export function Component() {
  useSeo(pageSeo.amenities);
  const { data: panoramas, isError, refetch } = usePanoramas();

  return (
    <>
      <PageHero title="Look around before you come." lead="Three views from the air, taken on 28 November 2026. Drag to turn." />
      <section className="pb-3xl" aria-label="360° view">
        <div className="shell">
          {isError ? <LoadError what="The 360° view" retry={() => void refetch()} /> : null}
          {panoramas && panoramas.length > 0 ? <PanoViewer panoramas={panoramas} showProjects={false} /> : null}
        </div>
      </section>

      <section className="section" aria-labelledby="places-title">
        <div className="shell grid grid-cols-1 gap-x-col gap-y-xl lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <Frame media="cafe-treehouse" sizes="(min-width: 64rem) 48vw, 100vw" frameClassName="aspect-[4/3] w-full" />
          </Reveal>
          <Reveal index={1} className="lg:col-span-5 lg:col-start-8">
            <h2 id="places-title">Where you spend the day</h2>
            <ul className="rows mt-xl">
              {places.map((place) => (
                <li key={place.title} className="py-md">
                  <h3>{place.title}</h3>
                  <p className="mt-2xs text-md">{place.line}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
      <section className="section" aria-label="Photographs of the retreat">
        <div className="shell grid grid-cols-1 gap-col sm:grid-cols-2 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <Frame media="roof-terrace" sizes="(min-width: 64rem) 55vw, 100vw" frameClassName="aspect-[4/3] w-full" />
          </Reveal>
          <Reveal index={1} className="lg:col-span-5">
            <Frame media="treehouse" sizes="(min-width: 64rem) 40vw, 100vw" frameClassName="aspect-[4/3] w-full lg:aspect-auto lg:h-full" />
          </Reveal>
          <Reveal className="lg:col-span-5">
            <Frame media="gardens" sizes="(min-width: 64rem) 40vw, 100vw" frameClassName="aspect-[4/3] w-full" />
          </Reveal>
          <Reveal index={1} className="lg:col-span-7">
            <Frame media="ridge" sizes="(min-width: 64rem) 55vw, 100vw" frameClassName="aspect-[4/3] w-full lg:aspect-auto lg:h-full" />
          </Reveal>
        </div>
      </section>
      <CtaClose />
    </>
  );
}
