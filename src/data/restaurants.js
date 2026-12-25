// Curated Ugandan food data used when the Yelp API is not available.
// The shape matches the Yelp business object so the UI code stays the same.
// Every kitchen is top-rated (4.6+) and covers a different district of Uganda.

const africanTea = require('../../assets/food/african-tea.jpg');
const atapa = require('../../assets/food/atapa.jpg');
const beans = require('../../assets/food/beans.jpg');
const bufukye = require('../../assets/food/bufukye.jpg');
const chai = require('../../assets/food/chai.jpg');
const chapati = require('../../assets/food/chapati.jpg');
const chips = require('../../assets/food/chips.jpg');
const eshabwe = require('../../assets/food/eshabwe.jpg');
const eshabweDip = require('../../assets/food/eshabwe-dip.jpg');
const fish = require('../../assets/food/fish.jpg');
const fishFilletChips = require('../../assets/food/fish-fillet-chips.jpg');
const gonja = require('../../assets/food/gonja.jpg');
const greens = require('../../assets/food/greens.jpg');
const kachumbari = require('../../assets/food/kachumbari.jpg');
const kalo = require('../../assets/food/kalo.jpg');
const katogo = require('../../assets/food/katogo.jpg');
const kikomando = require('../../assets/food/kikomando.jpg');
const kikomandoSpecial = require('../../assets/food/kikomando-special.jpg');
const kwonKalMalakwang = require('../../assets/food/kwon-kal-malakwang.jpg');
const luwombo = require('../../assets/food/luwombo.jpg');
const malakwang = require('../../assets/food/malakwang.jpg');
const malakwangFish = require('../../assets/food/malakwang-fish.jpg');
const malewa = require('../../assets/food/malewa.jpg');
const matooke = require('../../assets/food/matooke.jpg');
const matookeGroundnut = require('../../assets/food/matooke-groundnut.jpg');
const matookePlain = require('../../assets/food/matooke-plain.jpg');
const milk = require('../../assets/food/milk.jpg');
const muchomo = require('../../assets/food/muchomo.jpg');
const nilePerch = require('../../assets/food/nile-perch.jpg');
const nsenene = require('../../assets/food/nsenene.jpg');
const obushera = require('../../assets/food/obushera.jpg');
const odii = require('../../assets/food/odii.jpg');
const pilau = require('../../assets/food/pilau.jpg');
const potokono = require('../../assets/food/potokono.jpg');
const rolex = require('../../assets/food/rolex.jpg');
const rolexChicken = require('../../assets/food/rolex-chicken.jpg');
const rolexJju = require('../../assets/food/rolex-jju.jpg');
const samosa = require('../../assets/food/samosa.jpg');
const smokedFishAtapa = require('../../assets/food/smoked-fish-atapa.jpg');
const ugandanMeal = require('../../assets/food/ugandan-meal.jpg');

export const REGIONS = [
  {
    id: 'all',
    name: 'All Uganda',
    districts: [],
  },
  {
    id: 'central',
    name: 'Central',
    districts: ['Kampala', 'Wakiso', 'Mukono', 'Masaka', 'Mityana'],
  },
  {
    id: 'eastern',
    name: 'Eastern',
    districts: ['Jinja', 'Mbale', 'Tororo', 'Soroti', 'Busia'],
  },
  {
    id: 'northern',
    name: 'Northern',
    districts: ['Gulu', 'Lira', 'Kitgum', 'Arua', 'Moroto'],
  },
  {
    id: 'western',
    name: 'Western',
    districts: ['Mbarara', 'Fort Portal', 'Kasese', 'Hoima', 'Kabale'],
  },
];

export const CATEGORIES = [
  { label: 'All', emoji: '🇺🇬' },
  { label: 'Rolex', emoji: '🌯' },
  { label: 'Matooke', emoji: '🍌' },
  { label: 'Luwombo', emoji: '🍃' },
  { label: 'Muchomo', emoji: '🍖' },
  { label: 'Kalo', emoji: '🥣' },
  { label: 'Malewa', emoji: '🎋' },
  { label: 'Malakwang', emoji: '🥬' },
  { label: 'Fish', emoji: '🐟' },
  { label: 'Pilau', emoji: '🍚' },
  { label: 'Nsenene', emoji: '🦗' },
  { label: 'Juice', emoji: '🥤' },
];

export const DEMO_BUSINESSES = [
  // ---------------- CENTRAL ----------------
  {
    id: 'demo-1',
    name: 'Rolex Republic',
    rating: 4.8,
    review_count: 1240,
    price: '$',
    region: 'central',
    district: 'Kampala',
    subregion: 'Buganda',
    categories: [{ title: 'Rolex' }, { title: 'Chapati' }, { title: 'Breakfast' }],
    image: rolex,
    photos: [rolex, rolexJju, chapati, africanTea],
    location: { display_address: ['Bombo Road, Wandegeya', 'Kampala, Uganda'] },
    display_phone: '+256 772 555 101',
    deliveryTime: '15–25 min',
    deliveryFee: 2000,
    tags: ['Top rated', 'Fast delivery'],
    aiTags: ['budget', 'breakfast', 'street', 'vegetarian', 'quick'],
    signature: 'Rolex ya Mayai',
    menu: [
      { name: 'Rolex ya Mayai', description: 'Chapati rolled with eggs, tomato, cabbage and onion', price: 5000, image: rolex, tags: ['vegetarian', 'street', 'egg'] },
      { name: 'Rolex ya Jju', description: 'Vegetable rolex with eggs, cabbage, tomato and onion', price: 6000, image: rolexJju, tags: ['vegetarian', 'budget'] },
      { name: 'Chapati', description: 'Soft layered chapati, cooked to order', price: 1500, image: chapati, tags: ['vegetarian', 'budget'] },
      { name: 'African Tea', description: 'Spiced milk tea', price: 2000, image: africanTea, tags: ['drink', 'budget'] },
    ],
  },
  {
    id: 'demo-2',
    name: 'Mama Matooke Kitchen',
    rating: 4.7,
    review_count: 860,
    price: '$$',
    region: 'central',
    district: 'Kampala',
    subregion: 'Buganda',
    categories: [{ title: 'Matooke' }, { title: 'Groundnut Sauce' }, { title: 'Local Food' }],
    image: matookeGroundnut,
    photos: [matookeGroundnut, katogo, matooke, greens, smokedFishAtapa],
    location: { display_address: ['Ntinda Road, Ntinda', 'Kampala, Uganda'] },
    display_phone: '+256 772 555 102',
    deliveryTime: '25–35 min',
    deliveryFee: 3000,
    tags: ['Home style', 'Local favourite'],
    aiTags: ['lunch', 'dinner', 'home', 'vegetarian', 'filling'],
    signature: 'Matooke & Groundnut',
    menu: [
      { name: 'Matooke & Groundnut', description: 'Steamed matooke with rich binyebwa sauce', price: 12000, image: matookeGroundnut, tags: ['vegetarian', 'filling'] },
      { name: 'Matooke & Beans', description: 'Steamed matooke with beans in tomato sauce', price: 9000, image: katogo, tags: ['vegetarian', 'budget'] },
      { name: 'Binyebwa & Smoked Fish', description: 'Groundnut sauce with smoked fish and atapa', price: 8000, image: smokedFishAtapa, tags: ['fish'] },
      { name: 'Greens', description: 'Steamed dodo and nakati', price: 5000, image: greens, tags: ['vegetarian'] },
    ],
  },
  {
    id: 'demo-3',
    name: 'Luwombo House',
    rating: 4.9,
    review_count: 512,
    price: '$$$',
    region: 'central',
    district: 'Kampala',
    subregion: 'Buganda',
    categories: [{ title: 'Luwombo' }, { title: 'Traditional' }, { title: 'Chicken' }],
    image: luwombo,
    photos: [luwombo, matookePlain, matookeGroundnut],
    location: { display_address: ['Prince Charles Drive, Kololo', 'Kampala, Uganda'] },
    display_phone: '+256 772 555 103',
    deliveryTime: '35–45 min',
    deliveryFee: 4000,
    tags: ['Best in Kampala', 'Banana leaf'],
    aiTags: ['dinner', 'treat', 'chicken', 'traditional'],
    signature: 'Chicken Luwombo',
    menu: [
      { name: 'Chicken Luwombo', description: 'Chicken steamed in banana leaf with groundnut sauce, served with spiced rice', price: 28000, image: luwombo, tags: ['chicken', 'treat'] },
      { name: 'Matooke & Groundnut', description: 'Steamed matooke with rich binyebwa sauce', price: 12000, image: matookeGroundnut, tags: ['vegetarian', 'filling'] },
      { name: 'Matooke', description: 'Steamed matooke side', price: 5000, image: matookePlain, tags: ['vegetarian'] },
    ],
  },
  {
    id: 'demo-4',
    name: 'Muchomo Corner',
    rating: 4.6,
    review_count: 1530,
    price: '$$',
    region: 'central',
    district: 'Kampala',
    subregion: 'Buganda',
    categories: [{ title: 'Muchomo' }, { title: 'BBQ' }, { title: 'Grill' }],
    image: muchomo,
    photos: [muchomo, gonja, kachumbari],
    location: { display_address: ['Ggaba Road, Kabalagala', 'Kampala, Uganda'] },
    display_phone: '+256 772 555 104',
    deliveryTime: '20–30 min',
    deliveryFee: 2500,
    tags: ['Charcoal grill', 'Late night'],
    aiTags: ['dinner', 'late', 'meat', 'spicy', 'grill'],
    signature: 'Beef Muchomo',
    menu: [
      { name: 'Beef Muchomo', description: 'Charcoal grilled beef skewers with kachumbari', price: 12000, image: muchomo, tags: ['beef', 'grill'] },
      { name: 'Roasted Plantain', description: 'Gonja roasted over charcoal', price: 5000, image: gonja, tags: ['vegetarian', 'snack'] },
      { name: 'Kachumbari', description: 'Tomato, onion and coriander salad', price: 3000, image: kachumbari, tags: ['vegetarian'] },
    ],
  },
  {
    id: 'demo-5',
    name: 'Nsenene Hub Masaka',
    rating: 4.7,
    review_count: 390,
    price: '$',
    region: 'central',
    district: 'Masaka',
    subregion: 'Buganda',
    categories: [{ title: 'Nsenene' }, { title: 'Snacks' }, { title: 'Street Food' }],
    image: nsenene,
    photos: [nsenene, gonja, africanTea],
    location: { display_address: ['Masaka Town Centre', 'Masaka, Uganda'] },
    display_phone: '+256 772 555 106',
    deliveryTime: '15–25 min',
    deliveryFee: 1500,
    tags: ['Seasonal', 'Masaka favourite'],
    aiTags: ['snack', 'budget', 'seasonal', 'protein'],
    signature: 'Cup of Nsenene',
    menu: [
      { name: 'Cup of Nsenene', description: 'Fried grasshoppers with salt and onion', price: 5000, image: nsenene, tags: ['snack', 'budget'] },
      { name: 'Roasted Gonja', description: 'Sweet plantain roasted over charcoal', price: 2000, image: gonja, tags: ['snack', 'vegetarian'] },
      { name: 'African Tea', description: 'Spiced milk tea', price: 2000, image: africanTea, tags: ['drink'] },
    ],
  },
  {
    id: 'demo-6',
    name: 'Entebbe Lakeside Grill',
    rating: 4.8,
    review_count: 620,
    price: '$$$',
    region: 'central',
    district: 'Wakiso',
    subregion: 'Buganda',
    categories: [{ title: 'Fish' }, { title: 'Muchomo' }, { title: 'Grill' }],
    image: fish,
    photos: [fish, fishFilletChips, nilePerch, chips],
    location: { display_address: ['Kitoro, Entebbe', 'Wakiso, Uganda'] },
    display_phone: '+256 772 555 109',
    deliveryTime: '40–55 min',
    deliveryFee: 6000,
    tags: ['Lakeside', 'Fresh tilapia'],
    aiTags: ['dinner', 'fish', 'treat', 'grill', 'lake'],
    signature: 'Whole Grilled Tilapia',
    menu: [
      { name: 'Whole Grilled Tilapia', description: 'Tilapia with chips and kachumbari', price: 25000, image: fish, tags: ['fish', 'treat'] },
      { name: 'Fish Fillet & Chips', description: 'Nile perch fillet with chips', price: 18000, image: fishFilletChips, tags: ['fish'] },
      { name: 'Nile Perch', description: 'Grilled Nile perch with spiced rice and kachumbari', price: 30000, image: nilePerch, tags: ['fish', 'treat'] },
      { name: 'Chips', description: 'Hand-cut potato chips', price: 5000, image: chips, tags: ['vegetarian'] },
    ],
  },
  {
    id: 'demo-7',
    name: 'Katogo Kafe',
    rating: 4.7,
    review_count: 480,
    price: '$',
    region: 'central',
    district: 'Wakiso',
    subregion: 'Buganda',
    categories: [{ title: 'Katogo' }, { title: 'Matooke' }, { title: 'Breakfast' }],
    image: matookeGroundnut,
    photos: [matookeGroundnut, matooke, rolexJju, africanTea],
    location: { display_address: ['Kampala Road, Entebbe', 'Wakiso, Uganda'] },
    display_phone: '+256 772 555 111',
    deliveryTime: '20–30 min',
    deliveryFee: 2000,
    tags: ['Breakfast', 'One pot'],
    aiTags: ['breakfast', 'budget', 'filling', 'home'],
    signature: 'Katogo ya Binyebwa',
    menu: [
      { name: 'Katogo ya Binyebwa', description: 'Matooke simmered in rich groundnut sauce', price: 8000, image: matookeGroundnut, tags: ['breakfast', 'vegetarian'] },
      { name: 'Matooke & Greens', description: 'Steamed matooke with greens and groundnut sauce', price: 10000, image: matooke, tags: ['breakfast', 'filling'] },
      { name: 'Rolex ya Jju', description: 'Vegetable rolex with eggs and cabbage', price: 6000, image: rolexJju, tags: ['breakfast', 'vegetarian'] },
      { name: 'African Tea', description: 'Spiced milk tea', price: 2000, image: africanTea, tags: ['drink'] },
    ],
  },
  {
    id: 'demo-8',
    name: 'Kikomando Joint Mukono',
    rating: 4.6,
    review_count: 2100,
    price: '$',
    region: 'central',
    district: 'Mukono',
    subregion: 'Buganda',
    categories: [{ title: 'Kikomando' }, { title: 'Chapati' }, { title: 'Beans' }],
    image: kikomando,
    photos: [kikomando, kikomandoSpecial, beans, chapati],
    location: { display_address: ['Jinja Road, Mukono Town', 'Mukono, Uganda' ] },
    display_phone: '+256 772 555 107',
    deliveryTime: '15–20 min',
    deliveryFee: 1500,
    tags: ['Student favourite', 'Fast delivery'],
    aiTags: ['budget', 'lunch', 'quick', 'vegetarian', 'filling'],
    signature: 'Kikomando Special',
    menu: [
      { name: 'Kikomando', description: 'Chopped chapati mixed with beans and vegetables', price: 5000, image: kikomando, tags: ['budget', 'vegetarian'] },
      { name: 'Kikomando Special', description: 'Kikomando topped with fried egg and avocado', price: 8000, image: kikomandoSpecial, tags: ['vegetarian', 'filling'] },
      { name: 'Chapati', description: 'Soft layered chapati', price: 1500, image: chapati, tags: ['budget', 'vegetarian'] },
      { name: 'Beans & Mash', description: 'Beans in tomato sauce with mashed sweet potato and cassava', price: 6000, image: beans, tags: ['vegetarian', 'filling'] },
    ],
  },
  {
    id: 'demo-9',
    name: 'Mityana Gonja & Grill',
    rating: 4.6,
    review_count: 260,
    price: '$',
    region: 'central',
    district: 'Mityana',
    subregion: 'Buganda',
    categories: [{ title: 'Muchomo' }, { title: 'Gonja' }, { title: 'Street Food' }],
    image: muchomo,
    photos: [muchomo, gonja, kachumbari],
    location: { display_address: ['Mityana Road', 'Mityana, Uganda'] },
    display_phone: '+256 772 555 112',
    deliveryTime: '20–30 min',
    deliveryFee: 2000,
    tags: ['Roadside grill', 'Fresh gonja'],
    aiTags: ['snack', 'budget', 'grill', 'meat', 'street'],
    signature: 'Roasted Gonja & Beef',
    menu: [
      { name: 'Roasted Gonja', description: 'Sweet plantain roasted over charcoal', price: 2000, image: gonja, tags: ['snack', 'vegetarian', 'budget'] },
      { name: 'Beef Muchomo', description: 'Charcoal grilled beef with kachumbari', price: 10000, image: muchomo, tags: ['beef', 'grill'] },
      { name: 'Kachumbari', description: 'Tomato, onion and coriander salad', price: 3000, image: kachumbari, tags: ['vegetarian'] },
    ],
  },

  // ---------------- EASTERN ----------------
  {
    id: 'demo-10',
    name: 'Jinja Chapati House',
    rating: 4.8,
    review_count: 940,
    price: '$',
    region: 'eastern',
    district: 'Jinja',
    subregion: 'Busoga',
    categories: [{ title: 'Rolex' }, { title: 'Chapati' }, { title: 'Breakfast' }],
    image: rolex,
    photos: [rolex, rolexChicken, kikomando, africanTea],
    location: { display_address: ['Main Street, Jinja', 'Jinja, Uganda'] },
    display_phone: '+256 772 555 113',
    deliveryTime: '15–25 min',
    deliveryFee: 2000,
    tags: ['Home of the rolex', 'Busoga'],
    aiTags: ['budget', 'breakfast', 'street', 'vegetarian', 'quick'],
    signature: 'Jinja Rolex Special',
    menu: [
      { name: 'Jinja Rolex Special', description: 'Chapati with eggs, tomato, onion and cabbage', price: 6000, image: rolex, tags: ['breakfast', 'vegetarian'] },
      { name: 'Chicken Rolex', description: 'Chapati with chicken and eggs', price: 10000, image: rolexChicken, tags: ['chicken'] },
      { name: 'Kikomando', description: 'Chopped chapati mixed with beans and vegetables', price: 5000, image: kikomando, tags: ['vegetarian', 'budget'] },
      { name: 'African Tea', description: 'Spiced milk tea', price: 2000, image: africanTea, tags: ['drink'] },
    ],
  },
  {
    id: 'demo-11',
    name: 'Mbale Malewa Kitchen',
    rating: 4.9,
    review_count: 410,
    price: '$$',
    region: 'eastern',
    district: 'Mbale',
    subregion: 'Bugisu',
    categories: [{ title: 'Malewa' }, { title: 'Traditional' }, { title: 'Bugisu' }],
    image: malewa,
    photos: [malewa, atapa, bufukye, eshabweDip],
    location: { display_address: ['Republic Street, Mbale', 'Mbale, Uganda' ] },
    display_phone: '+256 772 555 114',
    deliveryTime: '25–35 min',
    deliveryFee: 3000,
    tags: ['Bugisu signature', 'Bamboo shoots'],
    aiTags: ['lunch', 'dinner', 'traditional', 'vegetarian', 'protein'],
    signature: 'Malewa & Atapa',
    menu: [
      { name: 'Malewa & Atapa', description: 'Smoked bamboo shoots in groundnut sauce with millet atapa', price: 15000, image: malewa, tags: ['traditional', 'vegetarian'] },
      { name: 'Eboo & Atapa', description: 'Cowpea leaves in groundnut sauce with millet atapa', price: 9000, image: atapa, tags: ['vegetarian', 'traditional'] },
      { name: 'Bufukye', description: 'Mashed sweet potato, cassava and beans', price: 8000, image: bufukye, tags: ['vegetarian', 'filling'] },
      { name: 'Eshabwe Dip', description: 'Whipped ghee sauce with rock salt', price: 5000, image: eshabweDip, tags: ['vegetarian'] },
    ],
  },
  {
    id: 'demo-12',
    name: 'Tororo Malakwang Pot',
    rating: 4.7,
    review_count: 330,
    price: '$',
    region: 'eastern',
    district: 'Tororo',
    subregion: 'Bugisu',
    categories: [{ title: 'Malakwang' }, { title: 'Atapa' }, { title: 'Local Food' }],
    image: malakwang,
    photos: [malakwang, malakwangFish, atapa, greens],
    location: { display_address: ['Station Road, Tororo', 'Tororo, Uganda' ] },
    display_phone: '+256 772 555 115',
    deliveryTime: '25–35 min',
    deliveryFee: 2500,
    tags: ['Sour greens', 'Home cooked'],
    aiTags: ['lunch', 'dinner', 'vegetarian', 'traditional', 'budget'],
    signature: 'Malakwang with Smoked Fish',
    menu: [
      { name: 'Malakwang with Smoked Fish', description: 'Sour hibiscus leaf sauce with smoked fish and atapa', price: 12000, image: malakwang, tags: ['fish', 'traditional'] },
      { name: 'Malakwang with Mukene', description: 'Sour hibiscus leaf sauce with silver fish and atapa', price: 12000, image: malakwangFish, tags: ['fish', 'traditional'] },
      { name: 'Eboo & Atapa', description: 'Cowpea leaves with groundnut paste and millet atapa', price: 9000, image: atapa, tags: ['vegetarian', 'traditional'] },
      { name: 'Greens', description: 'Steamed dodo and nakati', price: 5000, image: greens, tags: ['vegetarian'] },
    ],
  },
  {
    id: 'demo-13',
    name: 'Teso Atapa & Eboo',
    rating: 4.8,
    review_count: 290,
    price: '$',
    region: 'eastern',
    district: 'Soroti',
    subregion: 'Teso',
    categories: [{ title: 'Atapa' }, { title: 'Eboo' }, { title: 'Local Food' }],
    image: atapa,
    photos: [atapa, smokedFishAtapa, malakwang],
    location: { display_address: ['Soroti Main Market', 'Soroti, Uganda' ] },
    display_phone: '+256 772 555 116',
    deliveryTime: '25–35 min',
    deliveryFee: 2500,
    tags: ['Teso classic', 'Sorghum atapa'],
    aiTags: ['lunch', 'dinner', 'traditional', 'vegetarian', 'budget'],
    signature: 'Atapa with Eboo',
    menu: [
      { name: 'Atapa with Eboo', description: 'Sorghum atapa with cowpea leaves and groundnut paste', price: 9000, image: atapa, tags: ['vegetarian', 'traditional'] },
      { name: 'Atapa with Malakwang & Smoked Fish', description: 'Sorghum atapa with malakwang and smoked fish', price: 12000, image: malakwang, tags: ['fish', 'traditional'] },
      { name: 'Smoked Fish & Atapa', description: 'Lake Kyoga smoked fish in groundnut sauce with atapa', price: 13000, image: smokedFishAtapa, tags: ['fish', 'protein'] },
    ],
  },
  {
    id: 'demo-14',
    name: 'Busia Pilau & Samosa',
    rating: 4.7,
    review_count: 520,
    price: '$',
    region: 'eastern',
    district: 'Busia',
    subregion: 'Busia',
    categories: [{ title: 'Pilau' }, { title: 'Samosa' }, { title: 'Street Food' }],
    image: pilau,
    photos: [pilau, samosa, kachumbari, chai],
    location: { display_address: ['Customs Road, Busia', 'Busia, Uganda' ] },
    display_phone: '+256 772 555 117',
    deliveryTime: '20–30 min',
    deliveryFee: 2000,
    tags: ['Border town spice', 'Quick bite'],
    aiTags: ['lunch', 'budget', 'spicy', 'quick', 'beef'],
    signature: 'Beef Pilau',
    menu: [
      { name: 'Beef Pilau', description: 'Spiced rice with beef and chapati', price: 8000, image: pilau, tags: ['beef', 'spicy'] },
      { name: 'Beef Samosa', description: 'Crisp fried pastry with spiced beef, served with dipping sauce', price: 2000, image: samosa, tags: ['snack', 'beef', 'budget'] },
      { name: 'Kachumbari', description: 'Tomato, onion and coriander salad', price: 2000, image: kachumbari, tags: ['vegetarian', 'budget'] },
      { name: 'Chai', description: 'Sweet spiced tea', price: 1500, image: chai, tags: ['drink'] },
    ],
  },

  // ---------------- NORTHERN ----------------
  {
    id: 'demo-15',
    name: 'Gulu Kwon Kal Kitchen',
    rating: 4.8,
    review_count: 460,
    price: '$$',
    region: 'northern',
    district: 'Gulu',
    subregion: 'Acholi',
    categories: [{ title: 'Kalo' }, { title: 'Kwon Kal' }, { title: 'Traditional' }],
    image: kalo,
    photos: [kalo, kwonKalMalakwang, odii],
    location: { display_address: ['Acholi Road, Gulu', 'Gulu, Uganda' ] },
    display_phone: '+256 772 555 118',
    deliveryTime: '25–35 min',
    deliveryFee: 3000,
    tags: ['Acholi kitchen', 'Millet bread'],
    aiTags: ['lunch', 'dinner', 'traditional', 'filling', 'vegetarian'],
    signature: 'Kwon Kal & Boo',
    menu: [
      { name: 'Kwon Kal & Boo', description: 'Millet bread with cowpea leaves and groundnut paste', price: 11000, image: kalo, tags: ['traditional', 'vegetarian'] },
      { name: 'Kwon Kal & Malakwang with Smoked Fish', description: 'Millet bread with malakwang and smoked fish', price: 15000, image: kwonKalMalakwang, tags: ['fish', 'protein'] },
      { name: 'Odii', description: 'Groundnut and sesame paste side', price: 4000, image: odii, tags: ['vegetarian'] },
    ],
  },
  {
    id: 'demo-16',
    name: 'Acholi Malakwang House',
    rating: 4.7,
    review_count: 310,
    price: '$',
    region: 'northern',
    district: 'Gulu',
    subregion: 'Acholi',
    categories: [{ title: 'Malakwang' }, { title: 'Kalo' }, { title: 'Local Food' }],
    image: malakwang,
    photos: [malakwang, malakwangFish, kalo],
    location: { display_address: ['Gulu Main Market', 'Gulu, Uganda' ] },
    display_phone: '+256 772 555 119',
    deliveryTime: '20–30 min',
    deliveryFee: 2500,
    tags: ['Market fresh', 'Home style'],
    aiTags: ['lunch', 'dinner', 'vegetarian', 'traditional', 'budget'],
    signature: 'Malakwang with Smoked Fish',
    menu: [
      { name: 'Malakwang with Smoked Fish', description: 'Sour hibiscus leaf sauce with smoked fish, groundnut paste and atapa', price: 14000, image: malakwang, tags: ['fish', 'traditional'] },
      { name: 'Malakwang with Mukene', description: 'Malakwang sauce with small silver fish and atapa', price: 12000, image: malakwangFish, tags: ['fish'] },
      { name: 'Kwon Kal & Boo', description: 'Millet bread with cowpea leaves and groundnut paste', price: 10000, image: kalo, tags: ['vegetarian', 'traditional'] },
    ],
  },
  {
    id: 'demo-17',
    name: 'Lira Odii & Boo',
    rating: 4.7,
    review_count: 280,
    price: '$',
    region: 'northern',
    district: 'Lira',
    subregion: 'Lango',
    categories: [{ title: 'Odii' }, { title: 'Boo' }, { title: 'Traditional' }],
    image: odii,
    photos: [odii, kalo, potokono, malakwang],
    location: { display_address: ['Lira Town Centre', 'Lira, Uganda' ] },
    display_phone: '+256 772 555 120',
    deliveryTime: '25–35 min',
    deliveryFee: 2500,
    tags: ['Lango kitchen', 'Groundnut paste'],
    aiTags: ['lunch', 'dinner', 'traditional', 'vegetarian', 'protein'],
    signature: 'Odii & Boo',
    menu: [
      { name: 'Odii', description: 'Groundnut and sesame paste side', price: 4000, image: odii, tags: ['vegetarian', 'protein'] },
      { name: 'Boo & Kalo', description: 'Cowpea leaves with groundnut paste and millet bread', price: 9000, image: kalo, tags: ['vegetarian'] },
      { name: 'Potokono', description: 'Pumpkin leaves cooked with groundnut paste', price: 7000, image: potokono, tags: ['vegetarian'] },
      { name: 'Smoked Fish in Malakwang', description: 'Smoked fish in sour hibiscus sauce with atapa', price: 14000, image: malakwang, tags: ['fish'] },
    ],
  },
  {
    id: 'demo-18',
    name: 'Arua Kalo & Fish',
    rating: 4.7,
    review_count: 240,
    price: '$',
    region: 'northern',
    district: 'Arua',
    subregion: 'West Nile',
    categories: [{ title: 'Kalo' }, { title: 'Fish' }, { title: 'Local Food' }],
    image: kalo,
    photos: [kalo, malakwang, ugandanMeal],
    location: { display_address: ['Arua Hill Road', 'Arua, Uganda' ] },
    display_phone: '+256 772 555 121',
    deliveryTime: '25–35 min',
    deliveryFee: 2500,
    tags: ['West Nile', 'Kalo'],
    aiTags: ['lunch', 'dinner', 'traditional', 'fish', 'budget'],
    signature: 'Kalo & Osubi',
    menu: [
      { name: 'Kalo & Osubi', description: 'Kalo with bean leaves and groundnut paste', price: 9000, image: kalo, tags: ['vegetarian', 'traditional'] },
      { name: 'Kalo & Smoked Fish', description: 'Cassava kalo with smoked fish in greens', price: 13000, image: malakwang, tags: ['fish', 'traditional'] },
      { name: 'Fried Fish & Chips', description: 'Fish fillet with chips, salad and avocado', price: 14000, image: ugandanMeal, tags: ['fish', 'filling'] },
    ],
  },
  {
    id: 'demo-19',
    name: 'Moroto Sorghum Table',
    rating: 4.6,
    review_count: 180,
    price: '$$',
    region: 'northern',
    district: 'Moroto',
    subregion: 'Karamoja',
    categories: [{ title: 'Atapa' }, { title: 'Sorghum' }, { title: 'Traditional' }],
    image: atapa,
    photos: [atapa, kalo, odii, muchomo],
    location: { display_address: ['Moroto Town', 'Moroto, Uganda' ] },
    display_phone: '+256 772 555 122',
    deliveryTime: '30–40 min',
    deliveryFee: 3500,
    tags: ['Karamoja', 'Sorghum bread'],
    aiTags: ['lunch', 'dinner', 'traditional', 'vegetarian', 'filling'],
    signature: 'Atapa & Edodo',
    menu: [
      { name: 'Atapa & Edodo', description: 'Stiff sorghum bread with amaranth greens and groundnut paste', price: 12000, image: atapa, tags: ['traditional', 'vegetarian'] },
      { name: 'Angodich', description: 'Sorghum bread made with cow ghee, served with greens and groundnut sauce', price: 10000, image: kalo, tags: ['vegetarian'] },
      { name: 'Emuna', description: 'Roasted pounded groundnuts with cow ghee', price: 8000, image: odii, tags: ['snack', 'vegetarian', 'protein'] },
      { name: 'Roasted Beef', description: 'Charcoal roasted beef with gonja and kachumbari', price: 16000, image: muchomo, tags: ['beef', 'grill'] },
    ],
  },

  // ---------------- WESTERN ----------------
  {
    id: 'demo-20',
    name: 'Mbarara Eshabwe House',
    rating: 4.9,
    review_count: 580,
    price: '$$$',
    region: 'western',
    district: 'Mbarara',
    subregion: 'Ankole',
    categories: [{ title: 'Eshabwe' }, { title: 'Kalo' }, { title: 'Traditional' }],
    image: eshabwe,
    photos: [eshabwe, eshabweDip, kalo, milk],
    location: { display_address: ['Highway Road, Mbarara', 'Mbarara, Uganda' ] },
    display_phone: '+256 772 555 123',
    deliveryTime: '30–40 min',
    deliveryFee: 3500,
    tags: ['Ankole classic', 'Ceremonial dish'],
    aiTags: ['lunch', 'dinner', 'traditional', 'treat', 'beef'],
    signature: 'Eshabwe & Steamed Beef',
    menu: [
      { name: 'Eshabwe & Steamed Beef', description: 'Ghee sauce with slow steamed Ankole beef and millet bread', price: 20000, image: eshabwe, tags: ['beef', 'treat'] },
      { name: 'Eshabwe', description: 'Whipped ghee sauce with rock salt', price: 5000, image: eshabweDip, tags: ['vegetarian'] },
      { name: 'Kalo & Greens', description: 'Millet bread with greens and groundnut sauce', price: 10000, image: kalo, tags: ['vegetarian'] },
      { name: 'Milk', description: 'Fresh Ankole milk', price: 3000, image: milk, tags: ['drink'] },
    ],
  },
  {
    id: 'demo-21',
    name: 'Tooro Matooke Kitchen',
    rating: 4.8,
    review_count: 370,
    price: '$$',
    region: 'western',
    district: 'Fort Portal',
    subregion: 'Tooro',
    categories: [{ title: 'Matooke' }, { title: 'Local Food' }, { title: 'Traditional' }],
    image: matooke,
    photos: [matooke, matookeGroundnut, bufukye, kalo],
    location: { display_address: ['Boma Road, Fort Portal', 'Fort Portal, Uganda' ] },
    display_phone: '+256 772 555 124',
    deliveryTime: '25–35 min',
    deliveryFee: 3000,
    tags: ['Tooro kitchen', 'Home style'],
    aiTags: ['lunch', 'dinner', 'traditional', 'vegetarian', 'filling'],
    signature: 'Matooke & Greens',
    menu: [
      { name: 'Matooke & Greens', description: 'Steamed matooke with greens and groundnut sauce', price: 10000, image: matooke, tags: ['vegetarian', 'traditional'] },
      { name: 'Matooke & Groundnut', description: 'Steamed matooke with rich binyebwa sauce', price: 12000, image: matookeGroundnut, tags: ['vegetarian', 'filling'] },
      { name: 'Bufukye & Beans', description: 'Mashed sweet potato, cassava and beans in ghee', price: 9000, image: bufukye, tags: ['vegetarian', 'filling'] },
      { name: 'Kalo', description: 'Millet bread with greens and groundnut sauce', price: 4000, image: kalo, tags: ['vegetarian'] },
    ],
  },
  {
    id: 'demo-22',
    name: 'Kasese Rwenzori Grill',
    rating: 4.7,
    review_count: 300,
    price: '$$',
    region: 'western',
    district: 'Kasese',
    subregion: 'Rwenzori',
    categories: [{ title: 'Muchomo' }, { title: 'Fish' }, { title: 'Grill' }],
    image: fish,
    photos: [fish, muchomo, bufukye],
    location: { display_address: ['Rwenzori Road, Kasese', 'Kasese, Uganda' ] },
    display_phone: '+256 772 555 125',
    deliveryTime: '25–35 min',
    deliveryFee: 3000,
    tags: ['Mountain views', 'Charcoal grill'],
    aiTags: ['dinner', 'grill', 'fish', 'meat', 'spicy'],
    signature: 'Grilled Tilapia',
    menu: [
      { name: 'Grilled Tilapia', description: 'Whole tilapia with chips and kachumbari', price: 22000, image: fish, tags: ['fish', 'treat'] },
      { name: 'Beef Muchomo', description: 'Charcoal grilled beef with pepper', price: 14000, image: muchomo, tags: ['beef', 'grill'] },
      { name: 'Bufukye & Beans', description: 'Mashed cassava, sweet potato and beans in ghee', price: 9000, image: bufukye, tags: ['vegetarian', 'filling'] },
    ],
  },
  {
    id: 'demo-23',
    name: 'Hoima Matooke Kitchen',
    rating: 4.7,
    review_count: 260,
    price: '$$',
    region: 'western',
    district: 'Hoima',
    subregion: 'Bunyoro',
    categories: [{ title: 'Matooke' }, { title: 'Local Food' }, { title: 'Traditional' }],
    image: matooke,
    photos: [matooke, bufukye, greens],
    location: { display_address: ['Main Street, Hoima', 'Hoima, Uganda' ] },
    display_phone: '+256 772 555 126',
    deliveryTime: '25–35 min',
    deliveryFee: 3000,
    tags: ['Bunyoro kitchen', 'Home style'],
    aiTags: ['lunch', 'dinner', 'traditional', 'vegetarian', 'filling'],
    signature: 'Matooke & Greens',
    menu: [
      { name: 'Matooke & Greens', description: 'Steamed matooke with greens and groundnut sauce', price: 12000, image: matooke, tags: ['vegetarian', 'traditional'] },
      { name: 'Bufukye', description: 'Mashed sweet potato, cassava and beans in ghee', price: 11000, image: bufukye, tags: ['vegetarian', 'filling'] },
      { name: 'Greens', description: 'Steamed dodo and nakati', price: 5000, image: greens, tags: ['vegetarian'] },
    ],
  },
  {
    id: 'demo-24',
    name: 'Kabale Kalo & Fish',
    rating: 4.7,
    review_count: 230,
    price: '$',
    region: 'western',
    district: 'Kabale',
    subregion: 'Kigezi',
    categories: [{ title: 'Kalo' }, { title: 'Fish' }, { title: 'Local Food' }],
    image: kalo,
    photos: [kalo, ugandanMeal, eshabweDip, obushera],
    location: { display_address: ['Kabale Town Centre', 'Kabale, Uganda' ] },
    display_phone: '+256 772 555 127',
    deliveryTime: '25–35 min',
    deliveryFee: 2500,
    tags: ['Kigezi highlands', 'Lake fish'],
    aiTags: ['lunch', 'dinner', 'traditional', 'fish', 'budget'],
    signature: 'Kalo & Greens',
    menu: [
      { name: 'Kalo & Greens', description: 'Millet bread with greens and groundnut sauce', price: 9000, image: kalo, tags: ['vegetarian', 'traditional'] },
      { name: 'Fried Fish & Chips', description: 'Fish fillet with chips, salad and avocado', price: 14000, image: ugandanMeal, tags: ['fish', 'filling'] },
      { name: 'Eshabwe', description: 'Whipped ghee sauce with rock salt', price: 5000, image: eshabweDip, tags: ['vegetarian'] },
      { name: 'Obushera', description: 'Refreshing sorghum drink', price: 3000, image: obushera, tags: ['drink'] },
    ],
  },
];

/** Districts that have at least one curated kitchen. */
export function getDistricts(regionId) {
  if (!regionId || regionId === 'all') {
    return Array.from(new Set(DEMO_BUSINESSES.map((item) => item.district))).sort();
  }
  const region = REGIONS.find((item) => item.id === regionId);
  return region ? region.districts : [];
}

export function getRegionName(regionId) {
  const region = REGIONS.find((item) => item.id === regionId);
  return region ? region.name : 'Uganda';
}

export function findDemoBusiness(id) {
  return DEMO_BUSINESSES.find((item) => item.id === id) || null;
}

export function searchDemoBusinesses(term = '') {
  const query = term.trim().toLowerCase();
  if (!query) return DEMO_BUSINESSES;

  return DEMO_BUSINESSES.filter((business) => {
    const haystack = [
      business.name,
      business.district,
      business.subregion,
      business.signature,
      ...(business.categories || []).map((item) => item.title),
      ...(business.menu || []).flatMap((dish) => [dish.name, dish.description]),
      ...(business.tags || []),
    ]
      .join(' ')
      .toLowerCase();
    return query.split(/\s+/).every((word) => haystack.includes(word));
  });
}

export function getTrendingDishes(limit = 8) {
  const dishes = DEMO_BUSINESSES.flatMap((business) =>
    (business.menu || []).map((dish) => ({
      ...dish,
      restaurantId: business.id,
      restaurantName: business.name,
      district: business.district,
      region: business.region,
      rating: business.rating,
      reviewCount: business.review_count,
    }))
  );

  return dishes
    .sort((a, b) => b.rating * Math.log10(b.reviewCount + 10) - a.rating * Math.log10(a.reviewCount + 10))
    .slice(0, limit);
}

export function getDishesForRegion(regionId) {
  return DEMO_BUSINESSES.filter(
    (business) => !regionId || regionId === 'all' || business.region === regionId
  ).flatMap((business) =>
    (business.menu || []).map((dish) => ({
      ...dish,
      restaurantId: business.id,
      restaurantName: business.name,
      district: business.district,
      region: business.region,
      rating: business.rating,
      reviewCount: business.review_count,
    }))
  );
}
