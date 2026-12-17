# Kampala Eats — Ugandan Food App

A React Native (Expo) food discovery app focused on Ugandan local food. Browse kitchens across Kampala, search by dish, and open a kitchen to see its menu, prices in UGX, delivery time, and photos. The layout follows the fast, visual food-discovery patterns of leading delivery apps.

**Live demo:** [https://quick-delta-usc9644.tmp.now](https://quick-delta-usc9644.tmp.now)

## Features

- **Ugandan food first** — Rolex, matooke, luwombo, muchomo, pilau, nsenene, kikomando, chapati, groundnut sauce, fresh juice, and grilled tilapia.
- **Kampala kitchens** — 12 sample kitchens across Wandegeya, Ntinda, Kololo, Kabalagala, Bugolobi, Makerere, Gaba, Nakawa, Nansana, Kireka, and Entebbe.
- **Category chips** — tap a dish category to filter kitchens.
- **Trending dishes** — a horizontal row of popular dishes with UGX prices.
- **Kitchen page** — hero photo, rating, delivery time and fee, address, phone, menu with prices, and photo grid.
- **Call to order** — opens the phone dialer with the kitchen number.
- **Demo fallback** — works without a Yelp key. Add `EXPO_PUBLIC_YELP_API_KEY` for live Yelp results around Kampala.

## Tech stack

- Expo 48 + React Native 0.71 + React Navigation
- React Native Web for the browser build
- Yelp Fusion API (optional) with local demo data fallback
- Deployed on Vercel

## Run locally

```bash
npm install
npm start
```

Press `w` for web, `a` for Android, or `i` for iOS.

## Build for web

```bash
npx expo export:web
npx serve web-build
```

The web build goes to `web-build/`.

## Environment variables

```env
EXPO_PUBLIC_YELP_API_KEY=your_yelp_key_here
```

Without a key, the app uses the built-in Ugandan demo kitchens.

## Project structure

```
App.js
assets/food/                 # Ugandan dish photos
src/
├── api/yelp.js              # Yelp client (optional)
├── components/
│   ├── ResultDetail.js      # Full-width kitchen card
│   ├── ResultsList.js       # Kitchen list section
│   └── SearchBar.js
├── data/restaurants.js      # Ugandan demo kitchens, menus, categories
├── hooks/useResults.js      # Search + demo fallback
├── screens/
│   ├── SearchScreen.js      # Home, hero, categories, trending dishes
│   └── ResultsShowScreen.js # Kitchen detail and menu
└── theme.js                 # Colors and UGX formatter
```

## Deploy

Import the repo on Vercel. `vercel.json` sets the build command to `npx expo export:web` and the output directory to `web-build`.

## License

MIT
