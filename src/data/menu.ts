import type { MenuGroup } from '@/types';

/** Dishes and prices as published on the previous site. */
export const menu: MenuGroup[] = [
  {
    id: 'veg',
    label: 'Vegetarian',
    dishes: [
      { name: 'Pitla bhakri', line: 'Bajra flatbread with besan pitla, a Maharashtrian staple', price: 180 },
      { name: 'Paneer kadhai', line: 'Paneer and bell peppers in a bold kadhai masala', price: 320 },
      { name: 'Paneer tikka', line: 'Marinated paneer from the tandoor, with mint chutney', price: 350 },
      { name: 'Varan bhat', line: 'Toor dal and steamed rice with ghee and lemon', price: 160 },
      { name: 'Bharli vangi', line: 'Baby brinjals stuffed with peanut and coconut masala', price: 280 },
      { name: 'Misal pav', line: 'Spicy sprouted lentil curry with farsan and pav', price: 200 },
    ],
  },
  {
    id: 'non-veg',
    label: 'Non-vegetarian',
    dishes: [
      { name: 'Chicken tikka', line: 'Chicken marinated in spiced yogurt, then grilled', price: 420 },
      { name: 'Chicken sukka', line: 'Dry spiced chicken with grated coconut, Kolhapuri style', price: 400 },
      { name: 'Chicken thali', line: 'Chicken curry, bhakri, rice and sides', price: 550 },
      { name: 'Kombdi vade', line: 'Chicken curry with fluffy deep-fried vade', price: 480 },
      { name: 'Mutton Kolhapuri', line: 'Fiery mutton curry in Kolhapuri masala', price: 580 },
      { name: 'Fish thali', line: 'River fish curry with rice, sol kadhi and papad', price: 500 },
    ],
  },
];
