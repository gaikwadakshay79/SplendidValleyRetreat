import { useState } from 'react';
import { Frame } from '@/components/common/Picture';
import { inr } from '@/config/site';
import { useMenu } from '@/hooks/useContent';
import type { MenuGroupId } from '@/types';
import { LoadError } from './LoadError';

/** The menu with its prices, switched between vegetarian and non-vegetarian. */
export function MenuBoard() {
  const { data: menu, isError, refetch } = useMenu();
  const [active, setActive] = useState<MenuGroupId>('veg');
  if (isError) return <LoadError what="The menu" retry={() => void refetch()} />;
  const group = menu?.find((item) => item.id === active);

  return (
    <>
      <div className="seg" role="group" aria-label="Choose a menu">
        {menu?.map((item) => (
          <button
            key={item.id}
            type="button"
            className="seg__item"
            aria-pressed={item.id === active}
            onClick={() => setActive(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {/* Both dishes are vegetarian, so they stand beside that menu only. */}
      <div className="mt-lg grid grid-cols-2 gap-col" hidden={active !== 'veg'}>
        <Frame media="food-pithla" sizes="(min-width: 64rem) 32vw, 50vw" frameClassName="aspect-[3/2]" alt="" />
        <Frame media="food-misal" sizes="(min-width: 64rem) 32vw, 50vw" frameClassName="aspect-[3/2]" alt="" />
      </div>
      <ul key={active} className="route-fade mt-lg grid grid-cols-1 gap-x-col md:grid-cols-2" aria-live="polite">
        {group?.dishes.map((dish) => (
          <li key={dish.name} className="dish">
            <h3>{dish.name}</h3>
            <p>{dish.line}</p>
            <span className="dish__price num">{inr(dish.price)}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
