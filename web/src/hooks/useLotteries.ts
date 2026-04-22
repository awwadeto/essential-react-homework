import { useCallback, useEffect, useState } from 'react';
import { fetchLotteries } from '../api/fetchLotteries';
import type { Lottery } from '../types';

export function useLotteries() {
  const [lotteries, setLotteries] = useState<Lottery[]>([]);
  const [loading, setLoading] = useState(true);

  const loadLotteries = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchLotteries();
      setLotteries(data);
    } catch {
      setLotteries([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadLotteries();
  }, [loadLotteries]);

  return { lotteries, loading, loadLotteries };
}
