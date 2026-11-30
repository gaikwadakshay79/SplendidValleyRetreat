import type { MenuGroup } from '@/types';

/**
 * Dishes with a price carry the one published on the previous site. The rest
 * show "Ask" until their price is added here.
 */
export const menu: MenuGroup[] = [
  {
    id: 'veg',
    label: 'Vegetarian',
    courses: [
      {
        title: 'Starters and snacks',
        dishes: [
          { name: 'Paneer tikka', line: 'Marinated paneer from the tandoor, with mint chutney', price: 350, featured: true },
          { name: 'Misal pav', line: 'Spicy sprouted lentil curry with farsan and pav', price: 200, featured: true },
          { name: 'Kanda bhaji', line: 'Crisp onion fritters with chutney' },
          { name: 'Batata wada', line: 'Spiced potato fritters with green chilli' },
          { name: 'Kothimbir vadi', line: 'Steamed and fried coriander and gram flour squares' },
          { name: 'Sabudana wada', line: 'Crisp sago and peanut patties with curd' },
        ],
      },
      {
        title: 'Mains',
        dishes: [
          { name: 'Pitla bhakri', line: 'Bajra flatbread with besan pitla, a Maharashtrian staple', price: 180, featured: true },
          { name: 'Paneer kadhai', line: 'Paneer and bell peppers in a bold kadhai masala', price: 320, featured: true },
          { name: 'Bharli vangi', line: 'Baby brinjals stuffed with peanut and coconut masala', price: 280, featured: true },
          { name: 'Paneer masala', line: 'Paneer in a rich onion and tomato gravy' },
          { name: 'Shev bhaji', line: 'Thick gram flour shev in a hot, spicy gravy' },
          { name: 'Akkha masoor', line: 'Whole red lentils in an onion and garlic masala' },
          { name: 'Matki usal', line: 'Sprouted moth beans with goda masala' },
          { name: 'Zunka', line: 'Dry besan with onion, mustard and green chilli' },
        ],
      },
      {
        title: 'Dal, rice and bread',
        dishes: [
          { name: 'Varan bhat', line: 'Toor dal and steamed rice with ghee and lemon', price: 160, featured: true },
          { name: 'Dal tadka', line: 'Yellow dal finished with garlic and red chilli' },
          { name: 'Masale bhat', line: 'Spiced rice with vegetables and goda masala' },
          { name: 'Jeera rice', line: 'Basmati rice with cumin and ghee' },
          { name: 'Bhakri', line: 'Jowar or bajra flatbread, off the tava' },
          { name: 'Chapati', line: 'Soft whole wheat flatbread' },
        ],
      },
      {
        title: 'Thali',
        dishes: [
          { name: 'Veg thali', line: 'Two vegetables, dal, rice, chapati or bhakri, sweet, papad and pickle' },
        ],
      },
      {
        title: 'Breakfast',
        dishes: [
          { name: 'Kanda pohe', line: 'Flattened rice with onion, peanuts and lemon' },
          { name: 'Upma', line: 'Semolina with vegetables, mustard and curry leaves' },
          { name: 'Idli chutney', line: 'Steamed rice cakes with coconut chutney' },
          { name: 'Thalipeeth', line: 'Multigrain flatbread with butter and curd' },
        ],
      },
      {
        title: 'Sweets and drinks',
        dishes: [
          { name: 'Gulab jamun', line: 'Warm milk dumplings in sugar syrup' },
          { name: 'Shrikhand', line: 'Sweet strained curd with cardamom and saffron' },
          { name: 'Sol kadhi', line: 'Kokum and coconut milk, served cold' },
          { name: 'Taak', line: 'Spiced buttermilk with coriander and cumin' },
        ],
      },
    ],
  },
  {
    id: 'non-veg',
    label: 'Non-vegetarian',
    courses: [
      {
        title: 'Starters',
        dishes: [
          { name: 'Chicken tikka', line: 'Chicken marinated in spiced yogurt, then grilled', price: 420, featured: true },
          { name: 'Tandoori chicken', line: 'Chicken on the bone, marinated and charred' },
          { name: 'Chicken lollipop', line: 'Fried chicken wings in a hot, garlicky coat' },
          { name: 'Fish fry', line: 'Fish in a rava crust with red masala' },
          { name: 'Anda bhurji', line: 'Scrambled egg with onion, tomato and chilli' },
        ],
      },
      {
        title: 'Chicken',
        dishes: [
          { name: 'Chicken sukka', line: 'Dry spiced chicken with grated coconut, Kolhapuri style', price: 400, featured: true },
          { name: 'Kombdi vade', line: 'Chicken curry with fluffy deep-fried vade', price: 480, featured: true },
          { name: 'Chicken masala', line: 'Chicken in a thick onion and coconut gravy' },
          { name: 'Gavran chicken rassa', line: 'Country-style chicken in a thin, fiery curry' },
          { name: 'Chicken handi', line: 'Chicken slow-cooked in a clay pot' },
        ],
      },
      {
        title: 'Mutton, fish and egg',
        dishes: [
          { name: 'Mutton Kolhapuri', line: 'Fiery mutton curry in Kolhapuri masala', price: 580, featured: true },
          { name: 'Mutton sukka', line: 'Dry mutton with roasted coconut and spice' },
          { name: 'Tambda rassa', line: 'Red mutton broth with Kolhapuri chilli' },
          { name: 'Pandhra rassa', line: 'White mutton broth with coconut and cashew' },
          { name: 'Fish curry', line: 'Fish in a coconut and kokum curry' },
          { name: 'Egg curry', line: 'Boiled eggs in a spiced onion gravy' },
        ],
      },
      {
        title: 'Biryani',
        dishes: [
          { name: 'Chicken biryani', line: 'Layered rice and chicken with mint and fried onion' },
          { name: 'Mutton biryani', line: 'Layered rice and mutton, cooked on dum' },
          { name: 'Egg biryani', line: 'Spiced rice with boiled eggs' },
        ],
      },
      {
        title: 'Thali',
        dishes: [
          { name: 'Chicken thali', line: 'Chicken curry, bhakri, rice and sides', price: 550, featured: true },
          { name: 'Fish thali', line: 'River fish curry with rice, sol kadhi and papad', price: 500, featured: true },
          { name: 'Mutton thali', line: 'Mutton curry, sukka, rassa, bhakri and rice' },
        ],
      },
    ],
  },
];
