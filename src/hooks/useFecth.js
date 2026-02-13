import { useState, useEffect, useCallback } from 'react';

const useFetch = (fetchFunction, immediate = true, ...params) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = useCallback(async (...execParams) => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchFunction(...execParams);
      setData(result.data);
      return result.data;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [fetchFunction]);

  useEffect(() => {
    if (immediate) {
      execute(...params);
    }
  }, [execute, immediate, ...params]);

  const refetch = useCallback(() => {
    return execute(...params);
  }, [execute, ...params]);

  return {
    data,
    loading,
    error,
    execute,
    refetch
  };
};

export default useFetch;