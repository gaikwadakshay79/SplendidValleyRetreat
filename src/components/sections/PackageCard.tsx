import { Coffee, ConciergeBell, CupSoda, Flame, Sunrise, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Picture } from '@/components/common/Picture';
import { Reveal } from '@/components/motion/Reveal';
import { usePackage } from '@/hooks/useContent';
import type { PackageIcon } from '@/types';
import { LoadError } from './LoadError';

const icons: Record<PackageIcon, LucideIcon> = {
  drink: CupSoda,
  tea: Coffee,
  grill: Flame,
  dinner: ConciergeBell,
  breakfast: Sunrise,
};

/** The poster's "Included in package" list, printed on cream. */
export function PackageCard() {
  const { data: items, isError, refetch } = usePackage();
  if (isError) return <LoadError what="The package" retry={() => void refetch()} />;

  return (
    <Reveal className="card-print">
      <div className="card-print__head">
        <h2 id="package-title">Included in package</h2>
        <p className="text-md font-normal">Five servings, from your arrival to the next morning.</p>
      </div>
      <ol>
        {items?.map((item, index) => {
          const Icon = icons[item.icon];
          return (
            <li key={item.id} className="serving">
              <span className="serving__no" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="serving__icon" aria-hidden="true">
                <Icon size={28} strokeWidth={1.25} />
              </span>
              <div className="serving__copy">
                <div className="serving__title">
                  <h3>{item.title}</h3>
                  {item.tag ? <span className="serving__tag">{item.tag}</span> : null}
                </div>
                <p>{item.line}</p>
                {item.options ? (
                  <dl className="thalis">
                    {item.options.map((option) => (
                      <div key={option.name}>
                        <dt>{option.name}</dt>
                        <dd>{option.items}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
              </div>
              <figure className="serving__pic" data-slot={item.image}>
                <Picture media={item.image} sizes="(min-width: 60rem) 340px, 100vw" />
              </figure>
            </li>
          );
        })}
      </ol>
      <div className="card-print__foot">
        <p className="text-md">
          Ask for the package rate when you book. Pictures are stand-ins,{' '}
          <Link to="/credits" className="underline">
            credited here
          </Link>
          .
        </p>
        <Link to="/contact" className="btn">
          Book your stay
        </Link>
      </div>
    </Reveal>
  );
}
