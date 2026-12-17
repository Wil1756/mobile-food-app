// Demo data used when the Yelp API is not available (no key, expired key, or CORS).
// The shape matches the Yelp business object so the UI code stays the same.
// Restaurants, dishes, and prices focus on Ugandan local food in Kampala.

const rolex = require('../../assets/food/rolex.jpg');
const matooke = require('../../assets/food/matooke.jpg');
const luwombo = require('../../assets/food/luwombo.jpg');
const muchomo = require('../../assets/food/muchomo.jpg');
const pilau = require('../../assets/food/pilau.jpg');
const nsenene = require('../../assets/food/nsenene.jpg');
const kikomando = require('../../assets/food/kikomando.jpg');
const juice = require('../../assets/food/juice.jpg');
const fish = require('../../assets/food/fish.jpg');

export const DEMO_BUSINESSES = [
  {
    id: 'demo-1',
    name: 'Rolex Republic',
    rating: 4.8,
    review_count: 1240,
    price: '$',
    categories: [{ title: 'Rolex' }, { title: 'Chapati' }, { title: 'Breakfast' }],
    image: rolex,
    photos: [rolex, kikomando, juice],
    location: { display_address: ['Bombo Road, Wandegeya', 'Kampala, Uganda'] },
    display_phone: '+256 772 555 101',
    deliveryTime: '15–25 min',
    deliveryFee: 2000,
    tags: ['Top rated', 'Fast delivery'],
    menu: [
      { name: 'Rolex ya Nyama', description: 'Chapati rolled with beef, eggs, cabbage and tomato', price: 9000 },
      { name: 'Rolex ya Jju', description: 'Vegetable rolex with eggs, cabbage, tomato and onion', price: 6000 },
      { name: 'Chapati', description: 'Soft layered chapati, cooked to order', price: 1500 },
      { name: 'African Tea', description: 'Spiced milk tea', price: 2000 },
    ],
  },
  {
    id: 'demo-2',
    name: 'Mama Matooke Kitchen',
    rating: 4.7,
    review_count: 860,
    price: '$$',
    categories: [{ title: 'Matooke' }, { title: 'Groundnut Sauce' }, { title: 'Local Food' }],
    image: matooke,
    photos: [matooke, luwombo, juice],
    location: { display_address: ['Ntinda Road, Ntinda', 'Kampala, Uganda'] },
    display_phone: '+256 772 555 102',
    deliveryTime: '25–35 min',
    deliveryFee: 3000,
    tags: ['Home style', 'Local favourite'],
    menu: [
      { name: 'Matooke & Groundnut', description: 'Steamed matooke with rich binyebwa sauce', price: 12000 },
      { name: 'Matooke & Beans', description: 'Steamed matooke with beans in tomato sauce', price: 9000 },
      { name: 'Binyebwa Bowl', description: 'Groundnut sauce with smoked fish', price: 8000 },
      { name: 'Greens', description: 'Steamed dodo and nakati', price: 5000 },
    ],
  },
  {
    id: 'demo-3',
    name: 'Luwombo House',
    rating: 4.9,
    review_count: 512,
    price: '$$$',
    categories: [{ title: 'Luwombo' }, { title: 'Traditional' }, { title: 'Chicken' }],
    image: luwombo,
    photos: [luwombo, matooke, pilau],
    location: { display_address: ['Prince Charles Drive, Kololo', 'Kampala, Uganda'] },
    display_phone: '+256 772 555 103',
    deliveryTime: '35–45 min',
    deliveryFee: 4000,
    tags: ['Best in Kampala', 'Banana leaf'],
    menu: [
      { name: 'Chicken Luwombo', description: 'Chicken steamed in banana leaf with groundnut sauce', price: 28000 },
      { name: 'Beef Luwombo', description: 'Beef steamed in banana leaf with mushrooms', price: 24000 },
      { name: 'Mushroom Luwombo', description: 'Mushrooms and groundnut sauce in banana leaf', price: 18000 },
      { name: 'Matooke', description: 'Steamed matooke side', price: 5000 },
    ],
  },
  {
    id: 'demo-4',
    name: 'Muchomo Corner',
    rating: 4.6,
    review_count: 1530,
    price: '$$',
    categories: [{ title: 'Muchomo' }, { title: 'BBQ' }, { title: 'Nsenene' }],
    image: muchomo,
    photos: [muchomo, nsenene, pilau],
    location: { display_address: ['Ggaba Road, Kabalagala', 'Kampala, Uganda'] },
    display_phone: '+256 772 555 104',
    deliveryTime: '20–30 min',
    deliveryFee: 2500,
    tags: ['Charcoal grill', 'Late night'],
    menu: [
      { name: 'Beef Muchomo', description: 'Charcoal grilled beef skewers with kachumbari', price: 12000 },
      { name: 'Goat Muchomo', description: 'Grilled goat ribs with pepper and onions', price: 15000 },
      { name: 'Roasted Plantain', description: 'Gonja roasted over charcoal', price: 5000 },
      { name: 'Kachumbari', description: 'Tomato, onion and coriander salad', price: 3000 },
    ],
  },
  {
    id: 'demo-5',
    name: 'Kampala Pilau Point',
    rating: 4.5,
    review_count: 740,
    price: '$$',
    categories: [{ title: 'Pilau' }, { title: 'Chapati' }, { title: 'Rice' }],
    image: pilau,
    photos: [pilau, rolex, juice],
    location: { display_address: ['Port Bell Road, Bugolobi', 'Kampala, Uganda'] },
    display_phone: '+256 772 555 105',
    deliveryTime: '20–30 min',
    deliveryFee: 2000,
    tags: ['Lunch rush', 'Spiced rice'],
    menu: [
      { name: 'Beef Pilau', description: 'Spiced rice with beef and kachumbari', price: 10000 },
      { name: 'Chicken Pilau', description: 'Spiced rice with chicken and avocado', price: 12000 },
      { name: 'Pilau & Chapati', description: 'Pilau plate with a soft chapati', price: 13000 },
      { name: 'Avocado', description: 'Fresh avocado slices', price: 3000 },
    ],
  },
  {
    id: 'demo-6',
    name: 'Nsenene Hub',
    rating: 4.4,
    review_count: 390,
    price: '$',
    categories: [{ title: 'Nsenene' }, { title: 'Snacks' }, { title: 'Street Food' }],
    image: nsenene,
    photos: [nsenene, muchomo, juice],
    location: { display_address: ['Ntinda Trading Centre', 'Kampala, Uganda'] },
    display_phone: '+256 772 555 106',
    deliveryTime: '15–25 min',
    deliveryFee: 1500,
    tags: ['Seasonal', 'Crunchy'],
    menu: [
      { name: 'Cup of Nsenene', description: 'Fried grasshoppers with salt and onion', price: 5000 },
      { name: 'Large Nsenene', description: 'Sharing bowl of fried nsenene', price: 10000 },
      { name: 'Nsenene & Groundnut', description: 'Nsenene mixed with roasted groundnuts', price: 7000 },
    ],
  },
  {
    id: 'demo-7',
    name: 'Kikomando Joint',
    rating: 4.7,
    review_count: 2100,
    price: '$',
    categories: [{ title: 'Kikomando' }, { title: 'Chapati' }, { title: 'Beans' }],
    image: kikomando,
    photos: [kikomando, rolex, juice],
    location: { display_address: ['Makerere Hill Road, Makerere', 'Kampala, Uganda'] },
    display_phone: '+256 772 555 107',
    deliveryTime: '15–20 min',
    deliveryFee: 1500,
    tags: ['Student favourite', 'Fast delivery'],
    menu: [
      { name: 'Kikomando', description: 'Chopped chapati mixed with beans and vegetables', price: 5000 },
      { name: 'Kikomando Special', description: 'Kikomando with egg and avocado', price: 8000 },
      { name: 'Chapati', description: 'Soft layered chapati', price: 1500 },
      { name: 'Beans', description: 'Beans in tomato sauce', price: 3000 },
    ],
  },
  {
    id: 'demo-8',
    name: 'Gaba Fresh Juice',
    rating: 4.6,
    review_count: 280,
    price: '$',
    categories: [{ title: 'Juice' }, { title: 'Fruit' }, { title: 'Drinks' }],
    image: juice,
    photos: [juice, matooke, fish],
    location: { display_address: ['Ggaba Road, Gaba', 'Kampala, Uganda'] },
    display_phone: '+256 772 555 108',
    deliveryTime: '20–30 min',
    deliveryFee: 2000,
    tags: ['Fresh daily', 'No added sugar'],
    menu: [
      { name: 'Passion Juice', description: 'Fresh passion fruit juice', price: 4000 },
      { name: 'Mango Juice', description: 'Ripe mango blended with water', price: 4000 },
      { name: 'Cocktail Juice', description: 'Passion, mango and pineapple mix', price: 6000 },
      { name: 'Fruit Smoothie', description: 'Banana, mango and yoghurt', price: 8000 },
    ],
  },
  {
    id: 'demo-9',
    name: 'Entebbe Lakeside Grill',
    rating: 4.8,
    review_count: 620,
    price: '$$$',
    categories: [{ title: 'Fish' }, { title: 'Muchomo' }, { title: 'Grill' }],
    image: fish,
    photos: [fish, muchomo, juice],
    location: { display_address: ['Kitoro, Entebbe', 'Wakiso, Uganda'] },
    display_phone: '+256 772 555 109',
    deliveryTime: '40–55 min',
    deliveryFee: 6000,
    tags: ['Lakeside', 'Fresh tilapia'],
    menu: [
      { name: 'Whole Grilled Tilapia', description: 'Tilapia with chips, kachumbari and lemon', price: 25000 },
      { name: 'Fish Fillet & Chips', description: 'Nile perch fillet with chips', price: 18000 },
      { name: 'Nile Perch', description: 'Grilled Nile perch with matooke', price: 30000 },
      { name: 'Chips', description: 'Hand-cut potato chips', price: 5000 },
    ],
  },
  {
    id: 'demo-10',
    name: 'Jinja Road Bites',
    rating: 4.3,
    review_count: 450,
    price: '$',
    categories: [{ title: 'Rolex' }, { title: 'Snacks' }, { title: 'Fast Food' }],
    image: rolex,
    photos: [rolex, kikomando, juice],
    location: { display_address: ['Jinja Road, Nakawa', 'Kampala, Uganda'] },
    display_phone: '+256 772 555 110',
    deliveryTime: '15–25 min',
    deliveryFee: 1500,
    tags: ['Quick bite', 'Open late'],
    menu: [
      { name: 'Classic Rolex', description: 'Chapati, eggs, cabbage and tomato', price: 6000 },
      { name: 'Chicken Rolex', description: 'Chapati with chicken and eggs', price: 10000 },
      { name: 'Sausage Rolex', description: 'Chapati with sausage and eggs', price: 7000 },
      { name: 'Samosa', description: 'Beef samosa, two pieces', price: 2000 },
    ],
  },
  {
    id: 'demo-11',
    name: 'Posho & Greens',
    rating: 4.5,
    review_count: 310,
    price: '$',
    categories: [{ title: 'Posho' }, { title: 'Local Food' }, { title: 'Greens' }],
    image: matooke,
    photos: [matooke, kikomando, juice],
    location: { display_address: ['Nansana Main Road', 'Wakiso, Uganda'] },
    display_phone: '+256 772 555 111',
    deliveryTime: '25–35 min',
    deliveryFee: 2500,
    tags: ['Home style', 'Budget'],
    menu: [
      { name: 'Posho & Beans', description: 'Maize meal with beans in tomato sauce', price: 7000 },
      { name: 'Posho & Greens', description: 'Maize meal with dodo and nakati', price: 6000 },
      { name: 'Posho & Groundnut', description: 'Maize meal with binyebwa sauce', price: 8000 },
    ],
  },
  {
    id: 'demo-12',
    name: 'Binyebwa Bowl',
    rating: 4.6,
    review_count: 220,
    price: '$$',
    categories: [{ title: 'Groundnut Sauce' }, { title: 'Matooke' }, { title: 'Local Food' }],
    image: matooke,
    photos: [matooke, luwombo, juice],
    location: { display_address: ['Kireka Trading Centre', 'Kampala, Uganda'] },
    display_phone: '+256 772 555 112',
    deliveryTime: '25–35 min',
    deliveryFee: 2500,
    tags: ['Groundnut lovers', 'Homemade'],
    menu: [
      { name: 'Binyebwa & Matooke', description: 'Groundnut sauce with steamed matooke', price: 11000 },
      { name: 'Binyebwa & Posho', description: 'Groundnut sauce with maize meal', price: 9000 },
      { name: 'Binyebwa & Cassava', description: 'Groundnut sauce with boiled cassava', price: 8000 },
    ],
  },
];

export const CATEGORIES = [
  { label: 'All', emoji: '✨' },
  { label: 'Rolex', emoji: '🌯' },
  { label: 'Matooke', emoji: '🍌' },
  { label: 'Luwombo', emoji: '🍃' },
  { label: 'Muchomo', emoji: '🍖' },
  { label: 'Pilau', emoji: '🍚' },
  { label: 'Nsenene', emoji: '🦗' },
  { label: 'Chapati', emoji: '🫓' },
  { label: 'Juice', emoji: '🥤' },
];

export function searchDemoBusinesses(term = '') {
  const query = term.trim().toLowerCase();
  if (!query) return DEMO_BUSINESSES;

  return DEMO_BUSINESSES.filter((business) => {
    const haystack = [
      business.name,
      ...business.categories.map((category) => category.title),
      ...business.location.display_address,
      ...(business.menu || []).map((dish) => dish.name),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  });
}

export function findDemoBusiness(id) {
  return DEMO_BUSINESSES.find((business) => business.id === id) || null;
}

export function getTrendingDishes(limit = 8) {
  return DEMO_BUSINESSES.flatMap((business) =>
    (business.menu || []).slice(0, 2).map((dish) => ({
      ...dish,
      restaurantId: business.id,
      restaurantName: business.name,
      image: business.image,
      rating: business.rating,
      deliveryTime: business.deliveryTime,
    }))
  ).slice(0, limit);
}
