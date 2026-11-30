import { useEffect, useState } from 'react';
import { getProductById, getProducts } from '../api/productsApi';

export default function useProductData(productId) {
  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const request = productId === undefined
      ? getProducts(controller.signal)
      : getProductById(productId, controller.signal);

    request
      .then((data) => {
        if (!controller.signal.aborted) {
          setResult({ productId, data });
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setResult({ productId, error: true });
        }
      });

    return () => controller.abort();
  }, [productId, attempt]);

  function reload() {
    setResult(null);
    setAttempt((previous) => previous + 1);
  }

  const current = result?.productId === productId ? result : null;
  return {
    data: current?.data,
    isLoading: current === null,
    error: current?.error,
    reload,
  };
}
