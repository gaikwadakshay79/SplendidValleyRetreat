import { CtaClose } from '@/components/sections/CtaClose';
import { PageHero } from '@/components/sections/PageHero';
import { RoomLedger } from '@/components/sections/RoomLedger';
import { pageSeo } from '@/data/seo';
import { useSeo } from '@/hooks/useSeo';

export function Component() {
  useSeo(pageSeo.rooms);
  return (
    <>
      <PageHero
        title="For two, or for the whole group."
        lead="Five kinds of stay, all with the food package. They are being built, so here is what each one has. Ask us for rates for your dates."
      />
      <section className="section pt-0!" aria-label="Rooms">
        <div className="shell">
          <RoomLedger />
        </div>
      </section>
      <CtaClose title="Ask for rates for your dates." />
    </>
  );
}
