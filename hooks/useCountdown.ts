import { useState, useEffect } from "react";

interface CountdownResult {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isWeddingDay: boolean;
  isPast: boolean;
}

export function useCountdown(targetDate: string): CountdownResult {
  const [countdown, setCountdown] = useState<CountdownResult>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isWeddingDay: false,
    isPast: false,
  });

  useEffect(() => {
    const target = new Date(targetDate).getTime();
    
    // Check if valid date
    if (isNaN(target)) return;

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = target - now;

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      // We define "Wedding Day" as the 24 hours of the target date.
      // E.g., if targetDate is "2026-12-10T00:00:00", then from 00:00:00 to 23:59:59 it's the wedding day.
      const isWeddingDay = distance <= 0 && distance > -(1000 * 60 * 60 * 24);
      const isPast = distance <= -(1000 * 60 * 60 * 24);

      setCountdown({
        days: Math.max(0, days),
        hours: Math.max(0, hours),
        minutes: Math.max(0, minutes),
        seconds: Math.max(0, seconds),
        isWeddingDay,
        isPast,
      });

    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return countdown;
}
