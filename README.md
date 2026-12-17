# Food Finder — Mobile Food App

A React Native (Expo) app for browsing restaurants and viewing place details. It runs on iOS, Android, and the web.

**Live demo:** _deployed on Vercel_

## Features

- Search restaurants by name, cuisine, or dish.
- Results grouped by price: budget friendly, mid range, and treat yourself.
- Place details: rating, review count, price, categories, address, phone, and photos.
- Loading, empty, and error states.
- Works without an API key: the app falls back to built-in sample places when the Yelp API is not available.

## Tech stack

- React Native 0.71 + Expo 48
- React Navigation (native stack)
- Axios for the Yelp Fusion API
- Expo web export (`expo export:web`) for the browser build

## Run locally

```bash
npm install
npm start
```

Then press `i` for iOS, `a` for Android, or `w` for web. You can also run `npm run web` directly.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `EXPO_PUBLIC_YELP_API_KEY` | No | Enables live Yelp results. Without it, the app uses sample data. |

## Build for web

```bash
npm run build:web
```

The static site is written to `web-build/`. `vercel.json` sets the build command and output directory for Vercel.

## Project structure

```
App.js                       # Navigation stack
src/
├── api/yelp.js              # Yelp client (key from env)
├── components/              # SearchBar, ResultsList, ResultDetail
├── data/restaurants.js      # Sample places used as a fallback
├── hooks/useResults.js      # Search state, loading, and fallback logic
├── screens/                 # SearchScreen, ResultsShowScreen
└── theme.js                 # Colors and labels
```

## Deploy

Import the repo in Vercel. `vercel.json` runs `npx expo export:web` and publishes `web-build`. Add `EXPO_PUBLIC_YELP_API_KEY` in the project settings to use live Yelp data.
