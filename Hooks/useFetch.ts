import { useEffect, useState } from "react";

export default function useFetch<T>(
  fetchFunc: () => Promise<T>,
  autofetch = true
) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [data, setData] = useState<T | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchFunc();
      setData(data);
      return data;
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (autofetch) {
      fetchData();
    }
    return () => {
      reset();
    };
  }, []);
  const reset = () => {
    setData(null);
    setError(null);
    setLoading(false);
  };
  return {
    loading,
    error,
    data,
    refetchData: fetchData,
    reset,
  };
}
