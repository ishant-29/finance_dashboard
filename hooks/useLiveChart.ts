'use client';

import { useState, useEffect, useRef } from 'react';

interface LiveChartData {
  month: string;
  balance: number;
}

export function useLiveChart(initialData: LiveChartData[]) {
  const [data, setData] = useState<LiveChartData[]>(initialData);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setData(prev => {
        const last = prev[prev.length - 1];
        const delta = (Math.random() - 0.48) * 200;
        const newBalance = Math.max(0, last.balance + delta);
        const newData = [...prev.slice(-11), { month: 'Live', balance: newBalance }];
        return newData;
      });
    }, 5000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return data;
}