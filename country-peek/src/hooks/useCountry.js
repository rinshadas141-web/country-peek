import { useState, useEffect } from 'react';

export function useCountry(code) {
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!code) {
      setCountry(null);
      setError('');
      return;
    }

    const fetchCountry = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await fetch(
          `https://restcountries.com/v3.1/alpha/${code}`
        );

        if (!response.ok) {
          throw new Error('Country not found');
        }

        const data = await response.json();

        if (!data || data.length === 0) {
          throw new Error('Country not found');
        }

        // The API returns an array, we need the first element
        setCountry(data[0]);
      } catch (err) {
        setCountry(null);
        setError(err.message || 'Failed to fetch country data');
      } finally {
        setLoading(false);
      }
    };

    fetchCountry();
  }, [code]);

  return { country, loading, error };
}
