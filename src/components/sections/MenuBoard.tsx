import { useState } from 'react';
import { Link } from 'react-router-dom';
import { inr } from '@/config/site';
import { useMenu } from '@/hooks/useContent';
import type { Dish, MenuGroupId } from '@/types';
import { LoadError } from './LoadError';

function DishList({ dishes }: { dishes: Dish[] }) {
  return (
    <ul className="grid grid-cols-1 gap-x-col md:grid-cols-2">
      {dishes.map((dish) => (
        <li key={dish.name} className="dish">
          <p className="dish__name">{dish.name}</p>
          <p className="dish__line">{dish.line}</p>
          {dish.price ? <span className="dish__price num">{inr(dish.price)}</span> : <span className="dish__price dish__price--ask">Ask</span>}
        </li>
      ))}
    </ul>
  );
}

/**
 * The menu, switched between vegetarian and non-vegetarian. `short` shows only
 * the featured dishes, with a link to the full menu on the Food page.
 */
export function MenuBoard({ short = false }: { short?: boolean }) {
  const { data: menu, isError, refetch } = useMenu();
  const [active, setActive] = useState<MenuGroupId>('veg');
  if (isError) return <LoadError what="The menu" retry={() => void refetch()} />;
  const group = menu?.find((item) => item.id === active);
  const featured = group?.courses.flatMap((course) => course.dishes).filter((dish) => dish.featured) ?? [];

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
      <div key={active} className="route-fade mt-lg" aria-live="polite">
        {short ? (
          <>
            <DishList dishes={featured} />
            <p className="mt-lg">
              <Link to="/dining#menu" className="link text-md">
                See the full menu
              </Link>
            </p>
          </>
        ) : (
          <div className="flex flex-col gap-2xl">
            {group?.courses.map((course) => (
              <section key={course.title} aria-label={course.title}>
                <h3 className="mb-md">{course.title}</h3>
                <DishList dishes={course.dishes} />
              </section>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
