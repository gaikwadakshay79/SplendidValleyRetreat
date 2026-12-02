import { Carousel } from '@/components/common/Carousel';
import { Reveal } from '@/components/motion/Reveal';
import { CtaClose } from '@/components/sections/CtaClose';
import { Facilities } from '@/components/sections/Facilities';
import { LoadError } from '@/components/sections/LoadError';
import { PageHero } from '@/components/sections/PageHero';
import { Reviews } from '@/components/sections/Reviews';
import { PanoViewer } from '@/components/three-d/PanoViewer';
import { pageSeo } from '@/data/seo';
import { usePanoramas } from '@/hooks/useContent';
import { useSeo } from '@/hooks/useSeo';

export function Component() {
  useSeo(pageSeo.amenities);
  const { data: panoramas, isError, refetch } = usePanoramas();

  return (
    <>
      <PageHero title="Look around before you come." lead="Five views from the air, taken in November 2026. Drag to turn." />
      <section className="pb-3xl" aria-label="360° view">
        <div className="shell">
          {isError ? <LoadError what="The 360° view" retry={() => void refetch()} /> : null}
          {panoramas && panoramas.length > 0 ? <PanoViewer panoramas={panoramas} showProjects={false} /> : null}
        </div>
      </section>

      <section className="section" aria-labelledby="places-title">
        <div className="shell flex flex-col gap-2xl">
          <Reveal className="grid grid-cols-1 gap-x-col gap-y-xl lg:grid-cols-12">
            <div className="flex flex-col gap-md lg:col-span-5">
              <h2 id="places-title" className="level-top">
                Where you spend the day
              </h2>
              <p className="lead">A shared pool with shacks, a gazebo and a baby pool. The café and its roof terrace, the treehouse, and evenings round the bonfire.</p>
            </div>
            <div className="pic-fill lg:col-span-7">
              <Carousel
                images={['dusk-deck', 'cafe-treehouse', 'roof-terrace', 'treehouse', 'gardens', 'ridge']}
                label="Pictures of the retreat"
                sizes="(min-width: 64rem) 55vw, 100vw"
                frameClassName="h-full"
              />
            </div>
          </Reveal>
          <Facilities />
        </div>
      </section>
      <Reviews />
      <CtaClose />
    </>
  );
}
