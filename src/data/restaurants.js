// Demo data used when the Yelp API is not available (no key, expired key, or CORS).
// The shape matches the Yelp business object so the UI code stays the same.

const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const DEMO_BUSINESSES = [
  {
    id: 'demo-1',
    name: 'Nori & Rice',
    rating: 4.7,
    review_count: 412,
    price: '$$',
    categories: [{ title: 'Sushi Bars' }, { title: 'Japanese' }],
    image_url: photo('photo-1579871494447-9811cf80d66c'),
    photos: [
      photo('photo-1579871494447-9811cf80d66c'),
      photo('photo-1553621042-f6e147245754'),
      photo('photo-1569718212165-3a8278d5f624'),
    ],
    location: { display_address: ['88 Market Street', 'San Jose, CA 95113'] },
    display_phone: '(408) 555-0142',
    url: 'https://www.yelp.com/',
  },
  {
    id: 'demo-2',
    name: 'Casa Taco',
    rating: 4.5,
    review_count: 286,
    price: '$',
    categories: [{ title: 'Mexican' }, { title: 'Tacos' }],
    image_url: photo('photo-1551504734-5ee1c4a1479b'),
    photos: [
      photo('photo-1551504734-5ee1c4a1479b'),
      photo('photo-1572802419224-296b0aeee0d9'),
      photo('photo-1565299585323-38d6b0865b47'),
    ],
    location: { display_address: ['214 S 1st Street', 'San Jose, CA 95113'] },
    display_phone: '(408) 555-0178',
    url: 'https://www.yelp.com/',
  },
  {
    id: 'demo-3',
    name: 'The Copper Skillet',
    rating: 4.8,
    review_count: 521,
    price: '$$$',
    categories: [{ title: 'American' }, { title: 'Breakfast & Brunch' }],
    image_url: photo('photo-1414235077428-338989a2e8c0'),
    photos: [
      photo('photo-1414235077428-338989a2e8c0'),
      photo('photo-1504754524776-8f4f37790ca0'),
      photo('photo-1504674900247-0877df9cc836'),
    ],
    location: { display_address: ['410 Almaden Boulevard', 'San Jose, CA 95110'] },
    display_phone: '(408) 555-0119',
    url: 'https://www.yelp.com/',
  },
  {
    id: 'demo-4',
    name: 'Green Bowl Kitchen',
    rating: 4.6,
    review_count: 198,
    price: '$$',
    categories: [{ title: 'Salad' }, { title: 'Vegan' }],
    image_url: photo('photo-1546069901-ba9599a7e63c'),
    photos: [
      photo('photo-1546069901-ba9599a7e63c'),
      photo('photo-1512621776951-a57141f2eefd'),
      photo('photo-1540189549336-e6e99c3679fe'),
    ],
    location: { display_address: ['55 S 3rd Street', 'San Jose, CA 95112'] },
    display_phone: '(408) 555-0163',
    url: 'https://www.yelp.com/',
  },
  {
    id: 'demo-5',
    name: 'Smash & Stack',
    rating: 4.4,
    review_count: 634,
    price: '$',
    categories: [{ title: 'Burgers' }, { title: 'Fast Food' }],
    image_url: photo('photo-1568901346375-23c9450c58cd'),
    photos: [
      photo('photo-1568901346375-23c9450c58cd'),
      photo('photo-1550547660-d9450f859349'),
      photo('photo-1571091718767-18b5b1457add'),
    ],
    location: { display_address: ['1290 The Alameda', 'San Jose, CA 95126'] },
    display_phone: '(408) 555-0184',
    url: 'https://www.yelp.com/',
  },
  {
    id: 'demo-6',
    name: 'Trattoria Lucca',
    rating: 4.7,
    review_count: 347,
    price: '$$$',
    categories: [{ title: 'Italian' }, { title: 'Pasta' }],
    image_url: photo('photo-1551183053-bf91a1d81141'),
    photos: [
      photo('photo-1551183053-bf91a1d81141'),
      photo('photo-1563379926898-05f4575a45d8'),
      photo('photo-1555396273-367ea4eb4db5'),
    ],
    location: { display_address: ['320 Santana Row', 'San Jose, CA 95128'] },
    display_phone: '(408) 555-0126',
    url: 'https://www.yelp.com/',
  },
  {
    id: 'demo-7',
    name: 'Morning Ritual Coffee',
    rating: 4.6,
    review_count: 275,
    price: '$',
    categories: [{ title: 'Coffee & Tea' }, { title: 'Bakeries' }],
    image_url: photo('photo-1509042239860-f550ce710b93'),
    photos: [
      photo('photo-1509042239860-f550ce710b93'),
      photo('photo-1554118811-1e0d58224f24'),
      photo('photo-1565958011703-44f9829ba187'),
    ],
    location: { display_address: ['72 E Santa Clara Street', 'San Jose, CA 95113'] },
    display_phone: '(408) 555-0195',
    url: 'https://www.yelp.com/',
  },
  {
    id: 'demo-8',
    name: 'Ramen Yokocho',
    rating: 4.5,
    review_count: 389,
    price: '$$',
    categories: [{ title: 'Ramen' }, { title: 'Japanese' }],
    image_url: photo('photo-1569718212165-3a8278d5f624'),
    photos: [
      photo('photo-1569718212165-3a8278d5f624'),
      photo('photo-1559847844-5315695dadae'),
      photo('photo-1547592180-85f173990554'),
    ],
    location: { display_address: ['605 N 4th Street', 'San Jose, CA 95112'] },
    display_phone: '(408) 555-0137',
    url: 'https://www.yelp.com/',
  },
  {
    id: 'demo-9',
    name: 'Pizza Forno',
    rating: 4.3,
    review_count: 452,
    price: '$$',
    categories: [{ title: 'Pizza' }, { title: 'Italian' }],
    image_url: photo('photo-1513104890138-7c749659a591'),
    photos: [
      photo('photo-1513104890138-7c749659a591'),
      photo('photo-1565299624946-b28f40a0ae38'),
      photo('photo-1565299585323-38d6b0865b47'),
    ],
    location: { display_address: ['940 Lincoln Avenue', 'San Jose, CA 95125'] },
    display_phone: '(408) 555-0151',
    url: 'https://www.yelp.com/',
  },
  {
    id: 'demo-10',
    name: 'Sweet Scoop Creamery',
    rating: 4.8,
    review_count: 163,
    price: '$',
    categories: [{ title: 'Ice Cream & Frozen Yogurt' }, { title: 'Desserts' }],
    image_url: photo('photo-1563805042-7684c019e1cb'),
    photos: [
      photo('photo-1563805042-7684c019e1cb'),
      photo('photo-1565958011703-44f9829ba187'),
      photo('photo-1567620905732-2d1ec7ab7445'),
    ],
    location: { display_address: ['1180 Lincoln Avenue', 'San Jose, CA 95125'] },
    display_phone: '(408) 555-0108',
    url: 'https://www.yelp.com/',
  },
  {
    id: 'demo-11',
    name: 'Smoke & Oak BBQ',
    rating: 4.4,
    review_count: 308,
    price: '$$$',
    categories: [{ title: 'Barbeque' }, { title: 'American' }],
    image_url: photo('photo-1544025162-d76694265947'),
    photos: [
      photo('photo-1544025162-d76694265947'),
      photo('photo-1552566626-52f8b828add9'),
      photo('photo-1476224203421-9ac39bcb3327'),
    ],
    location: { display_address: ['177 W Santa Clara Street', 'San Jose, CA 95113'] },
    display_phone: '(408) 555-0172',
    url: 'https://www.yelp.com/',
  },
  {
    id: 'demo-12',
    name: 'Pho Saigon Noodle',
    rating: 4.6,
    review_count: 421,
    price: '$$',
    categories: [{ title: 'Vietnamese' }, { title: 'Noodles' }],
    image_url: photo('photo-1547592180-85f173990554'),
    photos: [
      photo('photo-1547592180-85f173990554'),
      photo('photo-1559847844-5315695dadae'),
      photo('photo-1540189549336-e6e99c3679fe'),
    ],
    location: { display_address: ['300 S 2nd Street', 'San Jose, CA 95113'] },
    display_phone: '(408) 555-0190',
    url: 'https://www.yelp.com/',
  },
];

export function searchDemoBusinesses(term = '') {
  const query = term.trim().toLowerCase();
  if (!query) return DEMO_BUSINESSES;

  return DEMO_BUSINESSES.filter((business) => {
    const haystack = [
      business.name,
      ...business.categories.map((category) => category.title),
      ...business.location.display_address,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  });
}

export function findDemoBusiness(id) {
  return DEMO_BUSINESSES.find((business) => business.id === id) || null;
}
