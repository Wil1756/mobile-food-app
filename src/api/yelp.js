import axios from 'axios';

// Set EXPO_PUBLIC_YELP_API_KEY in your environment to use the live Yelp API.
// Without a key, the app uses the built-in demo data so the demo always works.
const apiKey = process.env.EXPO_PUBLIC_YELP_API_KEY;

export const hasYelpKey = Boolean(apiKey);

export default axios.create({
  baseURL: 'https://api.yelp.com/v3/businesses',
  headers: apiKey ? { Authorization: `Bearer ${apiKey}` } : {},
});
