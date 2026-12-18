# Njala — Ugandan Food Discovery

Njala means "I eat" in Luganda. This is a React Native (Expo) food discovery app for Ugandan food across the country. It features curated top-rated kitchens (4.6+ rating) in 24 kitchens across 19 districts in Central, Eastern, Northern, and Western Uganda, with UGX menus and an AI craving finder.

## What it does

- **District-to-district discovery** — pick a region (Central, Eastern, Northern, Western) and then a district. The list updates to show only top-rated kitchens in that area.
- **Explore all districts** — the hero button opens a sheet with every district grouped by region, with a kitchen count for each. Tap a district to see its kitchens.
- **Quick motion** — the hero crossfades through food and serving photos with a slow zoom. Content reveals fade in fast (about 0.3s) and honor the device reduce-motion setting.
- **Curated top kitchens** — 24 kitchens, all rated 4.6 or higher, each known for a regional signature: rolex in Jinja, malewa in Mbale, kalo and malakwang in Gulu, eshabwe in Mbarara, muchomo in Kampala, and more.
- **AI craving finder** — type what you feel like eating, for example "spicy dinner under 15k in Gulu" or "cheap vegetarian lunch", and get matched dishes with the reason for each pick.
- **AI picks for you** — top dishes in the selected region or district.
- **AI kitchen profile** — each kitchen detail page explains what the kitchen is known for and what to order.
- **Search** — search by dish, kitchen, district, or sub-region.
- **Mobile web and native** — works in Expo Go on Android and iOS, and as a mobile-first web app. On desktop web it is centred in a phone-width frame.

## Regional coverage

| Region | Districts | Signature dishes |
| --- | --- | --- |
| Central | Kampala, Wakiso, Mukono, Masaka, Mityana | Rolex, luwombo, matooke, katogo, muchomo, nsenene, gonja, tilapia |
| Eastern | Jinja, Mbale, Tororo, Soroti, Busia | Malewa, bufukye, malakwang, atapa, eboo, pilau, samosa, rolex |
| Northern | Gulu, Lira, Arua, Moroto | Kwon kal, malakwang, boo, odii, agira, kalo, anyoya, atapa, angodich |
| Western | Mbarara, Fort Portal, Kasese, Hoima, Kabale | Eshabwe, firinda, omukaro, ekitobe, emondi, kalo, obundwe |

## Tech stack

- React Native 0.71 + Expo 48
- React Navigation (native stack)
- Local AI recommender in `src/ai/recommender.js` (no API key needed)
- Yelp API integration with an automatic curated Ugandan fallback

## Run locally

```bash
npm install --legacy-peer-deps
npm start
```

Then scan the QR code with Expo Go, or press `w` for web.

## Build the web version

```bash
npm run build:web
npm run serve:web
```

The static build is written to `web-build/`.

## How the AI craving finder works

`parseCraving()` reads budget (for example "under 10k"), meal time, taste tags (spicy, vegetarian, filling), protein, dish names, and district or region names. `scoreDish()` scores every curated dish on those signals plus kitchen rating, then returns the top three with a short reason.

## Project structure

```
App.js
src/
├── ai/recommender.js     # Craving parser and dish recommender
├── api/yelp.js
├── components/           # HeroReel, Reveal, PressableScale, SearchBar, ResultsList, ResultDetail
├── data/restaurants.js   # Regions, districts, 24 kitchens, menus
├── hooks/useResults.js
├── screens/              # SearchScreen, ResultsShowScreen
└── theme.js
assets/food/              # Dish photos
```

## Deploy

The web build is static. Deploy `web-build/` to Vercel, Netlify, or any static host. `vercel.json` sets the build command and output folder for Vercel.
