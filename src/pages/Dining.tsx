import { Reveal } from '@/components/motion/Reveal';
import { CtaClose } from '@/components/sections/CtaClose';
import { MenuBoard } from '@/components/sections/MenuBoard';
import { PackageCard } from '@/components/sections/PackageCard';
import { PageHero } from '@/components/sections/PageHero';
import { pageSeo } from '@/data/seo';
import { useSeo } from '@/hooks/useSeo';

export function Component() {
  useSeo(pageSeo.dining);
  return (
    <>
      <PageHero
        title="Eat with us, from welcome drink to breakfast."
        lead="Five meals come with every stay. The menu below is extra: ask us for prices. Food photographs are coming soon."
      />
      <section className="pb-3xl" aria-labelledby="package-title">
        <div className="shell">
          <PackageCard />
        </div>
      </section>
      <section id="menu" className="section" aria-labelledby="menu-title">
        <div className="shell grid grid-cols-1 gap-x-col gap-y-xl lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 id="menu-title">The menu</h2>
            <p className="lead mt-lg">Maharashtrian dishes, made to order. Ask us for prices when you book.</p>
          </Reveal>
          <div className="lg:col-span-8">
            <MenuBoard />
          </div>
        </div>
      </section>
      <CtaClose title="Tell us veg or chicken when you book." />
    </>
  );
}
