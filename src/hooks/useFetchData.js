// src/hooks/useFetchData.js
import { useState, useEffect, useCallback } from 'react';

const useFetchData = (fetchFunction) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchFunction();
      setData(result);
      return result; // Return data for manual refetch
    } catch (err) {
      setError(err.message || 'Error fetching data');
      throw err; // Propagate error for manual refetch
    } finally {
      setLoading(false);
    }
  }, [fetchFunction]);

  useEffect(() => {
    let isMounted = true;
    const loadData = async () => {
      try {
        const result = await fetchFunction();
        if (isMounted) setData(result);
      } catch (err) {
        if (isMounted) setError(err.message || 'Error fetching data');
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    loadData();
    return () => {
      isMounted = false;
    };
  }, [fetchFunction]);

  return { data, loading, error, refetch: fetchData };
};

export default useFetchData;