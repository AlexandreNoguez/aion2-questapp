export type GameContentId =
  | "fenda-espaco-temporal"
  | "chefes"
  | "shugo-festa"
  | "invasao-dimensional"
  | "abismo-e-cerco"
  | "cradle-of-nihility"
  | "dying-dramatas-nest"
  | "submerged-life-temple"
  | "progressao-season-2"
  | "outland"
  | "abismo-intermediario"
  | "housing"
  | "hall-of-illusion"
  | "azure-breath-island"
  | "chalice-of-muspel"
  | "mirror-of-scarlet-desire";

type ScheduleBase = {
  id: string;
  title: string;
  durationMinutes?: number;
  note?: string;
};

export type ScheduleRule =
  | (ScheduleBase & { kind: "daily-times"; times: string[] })
  | (ScheduleBase & { kind: "weekly"; weekdays: number[]; time: string })
  | (ScheduleBase & { kind: "hourly"; minute: number })
  | (ScheduleBase & { kind: "daily-window"; startTime: string; endTime: string })
  | (ScheduleBase & { kind: "respawn"; intervalsMinutes: number[] });

export type ContentSource = {
  label: string;
  url: string;
};

export type GameContent = {
  id: GameContentId;
  title: string;
  eyebrow: string;
  summary: string;
  category: "Evento" | "Chefe" | "PvP" | "PvE" | "Sistema";
  release?: { date: string; status: "live" | "announced" };
  requirements?: string[];
  minimumLevel?: number;
  location?: string;
  schedule: ScheduleRule[];
  description: string[];
  rewards: string[];
  tips: string[];
  warnings?: string[];
  region: "Global · América do Sul";
  lastVerifiedAt: string;
  scheduleVerifiedAt?: string;
  sources: ContentSource[];
};

export type ScheduleViewModel = {
  id: string;
  title: string;
  scheduleLabel: string;
  nextLabel: string | null;
  countdownLabel: string | null;
  durationLabel: string | null;
  note?: string;
};

export type GameContentViewModel = GameContent & {
  schedules: ScheduleViewModel[];
};

export type AgendaEvent = {
  id: string;
  title: string;
  category: GameContent["category"];
  href: string;
  imagePath: string | null;
  rule: ScheduleRule;
};

export type AgendaEventViewModel = Omit<AgendaEvent, "rule"> & {
  nextOccurrenceAt: number | null;
  countdownLabel: string;
  nextLabel: string;
  hasSchedule: boolean;
};

export type AgendaFilters = {
  search: string;
  category: "all" | GameContent["category"];
  schedule: "all" | "scheduled" | "respawn";
  sort: "default" | "next" | "name";
};

