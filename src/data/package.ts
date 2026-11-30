import type { PackageItem } from '@/types';

/** The food package, as printed on the retreat's poster. */
export const packageItems: PackageItem[] = [
  {
    id: 'welcome-drink',
    title: 'Welcome drink',
    line: 'A refreshing start to your happy stay.',
    icon: 'drink',
    image: 'food-welcome-drink',
  },
  {
    id: 'evening-snacks',
    title: 'Evening tea and snacks',
    line: 'Tea with kanda bhaji, batata bhaji and batata wada.',
    icon: 'tea',
    image: 'food-evening-snacks',
  },
  {
    id: 'barbecue',
    title: 'Barbecue',
    line: 'Paneer tikka or chicken tikka.',
    tag: 'Limited',
    icon: 'grill',
    image: 'food-barbecue',
  },
  {
    id: 'dinner',
    title: 'Dinner',
    line: 'A veg thali or a chicken thali.',
    tag: 'Unlimited',
    icon: 'dinner',
    image: 'food-dinner',
    options: [
      {
        name: 'Veg thali',
        items: 'Paneer masala, sukki bhaji (as available), dal, rice, chapati or bhakri, sweet, papad, pickle.',
      },
      {
        name: 'Chicken thali',
        items: 'Chicken masala, sukka, rassa, alani, dal, rice, sweet, papad, pickle, chapati or bhakri.',
      },
    ],
  },
  {
    id: 'breakfast',
    title: 'Breakfast',
    line: 'Pohe, upma or idli chutney, with tea or coffee.',
    icon: 'breakfast',
    image: 'food-breakfast',
  },
];
