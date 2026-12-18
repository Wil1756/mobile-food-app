import { useState, useEffect, useCallback } from 'react';
import yelp, { hasYelpKey } from '../api/yelp';
import { searchDemoBusinesses } from '../data/restaurants';

export default () => {
  const [results, setResults] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isDemo, setIsDemo] = useState(!hasYelpKey);

  const searchApi = useCallback(async (searchTerm) => {
    setIsLoading(true);
    setErrorMessage('');

    if (!hasYelpKey) {
      setResults(searchDemoBusinesses(searchTerm));
      setIsDemo(true);
      setIsLoading(false);
      return;
    }

    try {
      const response = await yelp.get('/search', {
        params: {
          limit: 50,
          term: searchTerm,
          location: 'Kampala, Uganda',
        },
      });
      setResults(response.data.businesses || []);
      setIsDemo(false);
    } catch (err) {
      // The Yelp key can be missing, expired, or blocked by CORS in the browser.
      // Fall back to demo data so the app still works.
      setResults(searchDemoBusinesses(searchTerm));
      setIsDemo(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    searchApi('');
  }, [searchApi]);

  return { searchApi, results, errorMessage, isLoading, isDemo };
};
