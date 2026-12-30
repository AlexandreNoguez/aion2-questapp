"use client";

import { useEffect, useState } from "react";
import { getBrtDate } from "../services/season-calendar";

export function useSeasonDate() {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => {
    const update = () => setToday(getBrtDate(new Date()));
    const initial = window.setTimeout(update, 0);
    const timer = window.setInterval(update, 60_000);
    window.addEventListener("focus", update);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(timer);
      window.removeEventListener("focus", update);
    };
  }, []);
  return today;
}
