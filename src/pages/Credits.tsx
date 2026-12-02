import { Frame } from '@/components/common/Picture';
import { PageHero } from '@/components/sections/PageHero';
import { pageSeo } from '@/data/seo';
import { useSeo } from '@/hooks/useSeo';
import { listCredits } from '@/lib/media';

/**
 * Attribution for every stand-in photograph, as the Creative Commons licences
 * require. Built from src/data/media.ts, so a picture leaves the page the
 * moment the retreat's own photograph replaces it.
 */
export function Component() {
  useSeo(pageSeo.credits);
  const credits = listCredits();

  return (
    <>
      <PageHero
        title="Photo credits"
        lead={
          credits.length
            ? 'These stand-ins are shown until the retreat’s own photographs replace them. Each is resized and cropped.'
            : 'Every picture on the site is the retreat’s own, or a design view of it.'
        }
      />
      <section className="pb-3xl" aria-label="Credits">
        <div className="shell">
          <ul className="rows">
            {credits.map(({ key, item }) => (
              <li
                key={key}
                className="grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-x-lg gap-y-xs py-md sm:grid-cols-[8rem_minmax(0,2fr)_minmax(0,1fr)]"
              >
                <Frame media={key} sizes="8rem" alt="" frameClassName="aspect-[3/2]" />
                <p className="text-md">{item.alt}</p>
                <p className="col-start-2 text-sm text-ink-2 sm:col-start-3">
                  {item.credit?.author}, {item.credit?.licence}.{' '}
                  <a className="link" href={item.credit?.source} target="_blank" rel="noreferrer">
                    Source file
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
