// Local AI-style recommendation engine for Ugandan food discovery.
// It reads a natural-language craving and matches it to curated dishes.
// No API key is needed, so the demo works offline and on web or mobile.

import {
  DEMO_BUSINESSES,
  REGIONS,
  getDishesForRegion,
  getRegionName,
} from '../data/restaurants';

const DISH_WORDS = [
  'rolex', 'chapati', 'matooke', 'luwombo', 'muchomo', 'pilau', 'nsenene', 'kalo',
  'malewa', 'malakwang', 'eshabwe', 'atapa', 'eboo', 'boo', 'katogo', 'kikomando',
  'firinda', 'emondi', 'fish', 'tilapia', 'perch', 'gonja', 'juice', 'samosa',
  'anyoya', 'agira', 'odii', 'omukaro', 'bufukye', 'kwon', 'chips', 'beans', 'beef',
  'chicken', 'goat', 'milk', 'shabwe',
];

const TAG_WORDS = {
  spicy: ['spicy', 'pepper', 'hot', 'pilau', 'muchomo'],
  budget: ['cheap', 'budget', 'affordable', 'low price', 'broke', 'student', 'under'],
  breakfast: ['breakfast', 'morning', 'early'],
  lunch: ['lunch', 'midday', 'noon'],
  dinner: ['dinner', 'evening', 'night', 'supper'],
  snack: ['snack', 'quick bite', 'small', 'light', 'street'],
  late: ['late', 'midnight', 'after party'],
  treat: ['treat', 'special', 'date', 'celebration', 'best', 'premium', 'fancy'],
  filling: ['filling', 'heavy', 'hungry', 'full', 'hearty', 'energy'],
  vegetarian: ['vegetarian', 'veg', 'no meat', 'meatless', 'greens', 'plant'],
  protein: ['protein', 'high protein', 'energy'],
  traditional: ['traditional', 'local', 'authentic', 'home', 'village', 'culture'],
  quick: ['quick', 'fast', 'hurry'],
  grill: ['grill', 'grilled', 'bbq', 'charcoal', 'roast', 'roasted'],
  fish: ['fish', 'tilapia', 'perch', 'lake'],
  beef: ['beef', 'cow'],
  chicken: ['chicken'],
  goat: ['goat'],
  home: ['home style', 'homemade', 'comfort', 'grandma', 'mum'],
};

const AREA_WORDS = [
  ...DEMO_BUSINESSES.map((business) => business.district),
  ...DEMO_BUSINESSES.map((business) => business.subregion),
  ...REGIONS.filter((region) => region.id !== 'all').map((region) => region.name),
].filter(Boolean);

function detectPrice(text) {
  const lower = text.toLowerCase();
  const kMatch = lower.match(/(?:under|below|less than|within|max|<=)?\s*(?:ugx\s*)?(\d+(?:\.\d+)?)\s*k\b/);
  if (kMatch) return Number(kMatch[1]) * 1000;

  const numberMatch = lower.match(/(?:under|below|less than|within|max|<=)\s*(?:ugx\s*)?(\d[\d,]{3,})/);
  if (numberMatch) return Number(numberMatch[1].replace(/,/g, ''));

  if (/\b(cheap|budget|affordable|broke|student)\b/.test(lower)) return 8000;
  return null;
}

export function parseCraving(text) {
  const lower = (text || '').toLowerCase();
  const tokens = lower.replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean);
  const tags = new Set();

  for (const [tag, words] of Object.entries(TAG_WORDS)) {
    if (words.some((word) => lower.includes(word))) tags.add(tag);
  }

  const dishWords = DISH_WORDS.filter((word) => lower.includes(word));
  const areaWords = AREA_WORDS.filter((word) => lower.includes(word.toLowerCase()));

  return {
    text,
    tokens,
    tags,
    dishWords,
    areaWords,
    maxPrice: detectPrice(lower),
  };
}

function scoreDish(dish, parsed, business) {
  let score = 0;
  const reasons = [];
  const haystack = `${dish.name} ${dish.description} ${business.name} ${business.district} ${business.subregion} ${(business.categories || []).map((item) => item.title).join(' ')}`.toLowerCase();
  const dishTags = new Set(dish.tags || []);

  for (const word of parsed.dishWords) {
    if (haystack.includes(word)) {
      score += 5;
      reasons.push(`matches ${word}`);
    }
  }

  for (const token of parsed.tokens) {
    if (token.length > 3 && haystack.includes(token)) score += 1.5;
  }

  for (const tag of parsed.tags) {
    if (dishTags.has(tag) || (business.aiTags || []).includes(tag)) {
      score += 2.5;
    }
    if (tag === 'budget' && dish.price <= 8000) {
      score += 2;
      reasons.push('budget friendly');
    }
    if (tag === 'vegetarian' && dishTags.has('vegetarian')) {
      score += 2;
      reasons.push('vegetarian');
    }
  }

  if (parsed.maxPrice) {
    if (dish.price <= parsed.maxPrice) {
      score += 4;
      reasons.push(`under UGX ${parsed.maxPrice.toLocaleString('en-UG')}`);
    } else {
      score -= 6;
    }
  }

  if (parsed.areaWords.length > 0) {
    const areaHit = parsed.areaWords.some((area) =>
      `${business.district} ${business.subregion} ${getRegionName(business.region)}`
        .toLowerCase()
        .includes(area.toLowerCase())
    );
    if (areaHit) {
      score += 5;
      reasons.push(`in ${business.district}`);
    } else {
      score -= 2;
    }
  }

  // Reward quality: higher rated kitchens and signature dishes win ties.
  score += (business.rating - 4.5) * 4;
  if (business.signature === dish.name) score += 1.5;

  return { score, reasons };
}

/** Return dish recommendations for a natural-language craving. */
export function recommendDishes(text, { region = 'all', district = 'all', limit = 3 } = {}) {
  const parsed = parseCraving(text);
  if (!parsed.tokens.length) return [];

  const dishes = getDishesForRegion(region).filter(
    (dish) => district === 'all' || dish.district === district
  );

  const scored = dishes
    .map((dish) => {
      const business = DEMO_BUSINESSES.find((item) => item.id === dish.restaurantId);
      const { score, reasons } = scoreDish(dish, parsed, business);
      return { dish, business, score, reasons };
    })
    .filter((item) => item.score > 3)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  return scored.map(({ dish, business, reasons }) => ({
    ...dish,
    restaurantId: business.id,
    restaurantName: business.name,
    district: business.district,
    region: business.region,
    rating: business.rating,
    reviewCount: business.review_count,
    reason: buildReason(dish, business, reasons),
  }));
}

function buildReason(dish, business, reasons) {
  const parts = [];
  const tagText = (business.aiTags || []).slice(0, 2).join(' and ');
  if (tagText) parts.push(`${tagText} pick`);
  const unique = Array.from(new Set(reasons)).slice(0, 2);
  if (unique.length > 0) parts.push(unique.join(', '));
  parts.push(`rated ${business.rating} in ${business.district}`);
  return parts.join(' · ');
}

/** Top picks for the selected area, spread across districts for variety. */
export function getAiPicks({ region = 'all', district = 'all', limit = 3 } = {}) {
  const businesses = DEMO_BUSINESSES.filter((business) => {
    if (region !== 'all' && business.region !== region) return false;
    if (district !== 'all' && business.district !== district) return false;
    return true;
  }).sort((a, b) => b.rating - a.rating || b.review_count - a.review_count);

  const seenDistricts = new Set();
  const picks = [];

  for (const business of businesses) {
    if (picks.length >= limit) break;
    if (district === 'all' && seenDistricts.has(business.district)) continue;
    seenDistricts.add(business.district);

    const signature = (business.menu || []).find((dish) => dish.name === business.signature)
      || (business.menu || [])[0];
    if (!signature) continue;

    picks.push({
      ...signature,
      restaurantId: business.id,
      restaurantName: business.name,
      district: business.district,
      region: business.region,
      rating: business.rating,
      reviewCount: business.review_count,
      reason: `${business.tags?.[0] || 'Top rated'} · ${business.subregion} · rated ${business.rating}`,
    });
  }

  return picks;
}

/** Short AI-style profile used on the kitchen detail screen. */
export function describeKitchen(business) {
  if (!business) return '';
  const dishes = (business.menu || []).slice(0, 3).map((dish) => dish.name);
  const tags = (business.aiTags || []).slice(0, 3).join(', ');
  return [
    `${business.name} is a top-rated ${business.subregion} kitchen in ${business.district}, rated ${business.rating} by ${business.review_count} guests.`,
    `Known for ${business.signature}.`,
    dishes.length > 0 ? `Popular orders: ${dishes.join(', ')}.` : '',
    tags ? `Good match for ${tags.replace(/, ([^,]*)$/, ' and $1')} cravings.` : '',
  ]
    .filter(Boolean)
    .join(' ');
}

export function getCravingExamples(region = 'all') {
  if (region === 'eastern') {
    return ['Cheap malewa lunch in Mbale', 'Something spicy under 10k', 'Vegetarian atapa dinner'];
  }
  if (region === 'northern') {
    return ['Traditional kalo dinner in Gulu', 'Vegetarian boo under 10k', 'Filling kalo lunch'];
  }
  if (region === 'western') {
    return ['Eshabwe treat in Mbarara', 'Fish dinner under 25k', 'Budget kalo lunch in Kabale'];
  }
  if (region === 'central') {
    return ['Rolex breakfast under 10k', 'Luwombo treat in Kampala', 'Spicy muchomo tonight'];
  }
  return ['Spicy muchomo under 15k', 'Cheap rolex breakfast in Jinja', 'Vegetarian malakwang in Gulu'];
}
