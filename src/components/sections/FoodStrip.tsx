import { Link } from 'react-router-dom';
import { Icon } from '@/components/common/Icon';
import { Reveal } from '@/components/motion/Reveal';
import { usePackage } from '@/hooks/useContent';
import { packageIcons } from './packageIcons';

/** The food package as the stay runs: when each meal comes and what it is. The Food page has the full menu. */
export function FoodStrip() {
  const { data: items } = usePackage();
  if (!items?.length) return null;

  return (
    <Reveal className="food-strip">
      <div className="food-strip__head">
        <h2 id="food-title">Five meals, included.</h2>
        <p className="lead">From a welcome drink when you arrive to breakfast the next morning. Dinner is unlimited.</p>
        <Link to="/dining" className="link text-md">
          See the full menu
        </Link>
      </div>
      <ol className="food-line">
        {items.map((item) => (
          <li key={item.id}>
            <span className="food-line__dot">
              <Icon name={packageIcons[item.icon]} size={24} />
            </span>
            <div className="food-line__text">
              <p className="food-line__when">{item.when}</p>
              <p className="food-line__title">
                {item.title}
                {item.tag && <span className="food-line__tag">{item.tag}</span>}
              </p>
              <p className="food-line__line">{item.line}</p>
            </div>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}
