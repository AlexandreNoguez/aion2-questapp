"use client";

import { useEffect, useMemo, useState } from "react";
import type { ScheduleRule, ScheduleViewModel } from "../types";
import { formatCountdown, formatDuration, formatOccurrence, formatScheduleRule, getNextOccurrence } from "../services/schedule-calculator";

export function useEventSchedule(rules: ScheduleRule[]): ScheduleViewModel[] {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const update = () => setNow(new Date());
    const initial = window.setTimeout(update, 0);
    const timer = window.setInterval(update, 30_000);
    window.addEventListener("focus", update);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(timer);
      window.removeEventListener("focus", update);
    };
  }, []);

  return useMemo(() => rules.map((rule) => {
    const next = now ? getNextOccurrence(rule, now) : null;
    return {
      id: rule.id,
      title: rule.title,
      scheduleLabel: formatScheduleRule(rule),
      nextLabel: next && now ? formatOccurrence(next, now) : null,
      countdownLabel: next && now ? formatCountdown(next, now) : null,
      durationLabel: formatDuration(rule.durationMinutes),
      note: rule.note,
    };
  }), [now, rules]);
}

