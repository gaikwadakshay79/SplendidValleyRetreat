import { Link } from 'react-router-dom';
import { Icon } from '@/components/common/Icon';
import { Reveal } from '@/components/motion/Reveal';
import { usePackage } from '@/hooks/useContent';
import { LoadError } from './LoadError';
import { packageIcons } from './packageIcons';

/** The poster's "Included in package" list: the offer on green, the five servings on cream. */
export function PackageCard() {
  const { data: items, isError, refetch } = usePackage();
  if (isError) return <LoadError what="The package" retry={() => void refetch()} />;

  return (
    <Reveal className="card-print">
      <div className="card-print__head">
        <div>
          <h2 id="package-title">Included in every stay</h2>
          <p className="mt-sm text-md">Five servings, from your arrival to the next morning.</p>
        </div>
        <div className="flex flex-col items-start gap-md">
          <p className="text-sm">Food is included in every stay.</p>
          <Link to="/contact" className="btn">
            Book your stay
          </Link>
        </div>
      </div>
      <ol className="card-print__list">
        {items?.map((item, index) => {
          return (
            <li key={item.id} className="serving">
              <span className="serving__no" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0">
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
              <Icon name={packageIcons[item.icon]} className="serving__icon" size={28} />
            </li>
          );
        })}
      </ol>
    </Reveal>
  );
}
