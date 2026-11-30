import { CtaClose } from '@/components/sections/CtaClose';
import { PageHero } from '@/components/sections/PageHero';
import { RoomLedger } from '@/components/sections/RoomLedger';
import { pageSeo } from '@/data/seo';
import { useSeo } from '@/hooks/useSeo';

export function Component() {
  useSeo(pageSeo.rooms);
  return (
    <>
      <PageHero title="For two, or for the whole group." lead="Five kinds of stay, two of each. Sizes are approximate." />
      <section className="pb-3xl" aria-label="Rooms">
        <div className="shell">
          <RoomLedger />
        </div>
      </section>
      <CtaClose title="Ask for your dates." />
    </>
  );
}
