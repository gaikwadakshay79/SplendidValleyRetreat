import { Icon } from '@/components/common/Icon';
import { Reveal } from '@/components/motion/Reveal';
import { facilityGroups, facilitiesSoon } from '@/data/facilities';

interface FacilitiesProps {
  headingLevel?: 2 | 3;
  /** Names only, in their groups, for the home page. The retreat page has the lines. */
  compact?: boolean;
}

/** What is open now, in groups, then what is coming, kept apart so nothing planned reads as ready. */
export function Facilities({ headingLevel = 3, compact = false }: FacilitiesProps) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';

  const soon = (
    <div className="soon-line">
      <p className="soon-line__label">Coming soon</p>
      <ul>
        {facilitiesSoon.map((item) => (
          <li key={item.title}>
            <Icon name={item.icon} size={20} />
            <span>
              {item.title}
              {!compact && <span className="soon-line__note">{item.line}</span>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );

  if (compact) {
    return (
      <Reveal className="flex flex-col gap-2xl">
        <div className="facility-groups">
          {facilityGroups.map((group) => (
            <div key={group.title}>
              <Heading className="facility-groups__title">{group.title}</Heading>
              <ul>
                {group.items.map((item) => (
                  <li key={item.title}>
                    <Icon name={item.icon} size={22} />
                    {item.title}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {soon}
      </Reveal>
    );
  }

  return (
    <div className="flex flex-col gap-xl">
      {facilityGroups.map((group, index) => (
        <Reveal key={group.title} index={index} className="facility-section">
          <Heading className="facility-section__title">{group.title}</Heading>
          <ul className="facility-grid">
            {group.items.map((item) => (
              <li key={item.title}>
                <Icon name={item.icon} size={24} className="text-accent" />
                <p className="facility__title">{item.title}</p>
                <p className="text-md">{item.line}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
      <Reveal>{soon}</Reveal>
    </div>
  );
}
