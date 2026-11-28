import type { EquipmentDetails } from "../types";
import type { getGearReference, ReferenceOption } from "./gear-reference";

export const GEAR_RANKS = [
  { label: "D", minimum: 0, color: "#e38a86" },
  { label: "C", minimum: 5, color: "#b1bac8" },
  { label: "B", minimum: 12, color: "#79b6ff" },
  { label: "A", minimum: 22, color: "#4bd6d0" },
  { label: "S", minimum: 35, color: "#f5c45e" },
  { label: "S+", minimum: 55, color: "#ffdc83" },
  { label: "BiS", minimum: 90, color: "#ffe9aa" },
] as const;

export function rankFromScore(score: number) {
  if (!Number.isFinite(score) || score < 0 || score > 100) return null;
  return [...GEAR_RANKS].reverse().find((rank) => score >= rank.minimum) ?? null;
}

type Guide = ReturnType<typeof getGearReference>;
type Rank = (typeof GEAR_RANKS)[number];
export type GearRating = { kind: "attributes" | "skills"; rank: Rank; score: number; matched: number; total: number };
export const ARCANA_SKILL_TARGET = 4;
export const ARCANA_LINE_TARGET = 4;

function normalizeSkillName(value: string): string {
  return value.normalize("NFKC").trim().toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ");
}

export function matchesArcanaSkill(skill: EquipmentDetails["skills"][number], option: ReferenceOption): boolean {
  return (option.aliases ?? [option.name]).some((name) => normalizeSkillName(name) === normalizeSkillName(skill.name)) ||
    (!!skill.icon && !!option.iconKey && skill.icon.split("/").pop()?.split(".")[0].toLowerCase() === option.iconKey);
}

/** A fixed comparison benchmark, not an optimum for a slot or a complete build. */
function calculateArcanaRating(details: EquipmentDetails, guide: Guide): GearRating | null {
  if (!details.skills.length) return null;
  const options = guide.options.filter((option) => Number.isFinite(option.share) && option.share > 0);
  const benchmark = [...options].sort((a, b) => b.share - a.share).slice(0, ARCANA_LINE_TARGET).reduce((sum, option) => sum + option.share, 0);
  if (!benchmark) return null;
  const levels = new Map<ReferenceOption, number>();
  for (const skill of details.skills) {
    const level = /^\+?\d+$/.test(skill.level.trim()) ? Number(skill.level) : null;
    const option = options.find((entry) => matchesArcanaSkill(skill, entry));
    // Unknown translations and missing reference skills must not become a fake D.
    if (level === null || !Number.isInteger(level) || level < 0 || !option) return null;
    levels.set(option, Math.max(levels.get(option) ?? 0, level));
  }
  if (levels.size > ARCANA_LINE_TARGET) return null;
  const earned = [...levels].reduce((sum, [option, level]) => sum + option.share * Math.min(level / ARCANA_SKILL_TARGET, 1), 0);
  const rawScore = Math.min(100, Math.max(0, earned / benchmark * 100));
  return { kind: "skills", rank: rankFromScore(rawScore)!, score: Math.round(rawScore * 10) / 10, matched: [...levels.values()].filter((level) => level > 0).length, total: ARCANA_LINE_TARGET };
}

export function isGoldenRank(rank: Rank | null): boolean {
  return rank !== null && (rank.label === "S" || rank.label === "S+" || rank.label === "BiS");
}

function numericValue(value: string): number | null {
  const cleaned = value.trim().replace(/%$/, "").replace(",", ".");
  if (!/^[+-]?\d+(?:\.\d+)?$/.test(cleaned)) return null;
  const number = Number(cleaned);
  return Number.isFinite(number) ? number : null;
}

/** Weighted coverage of the reference's stat names, not a power or roll-value score. */
export function calculateGearRating(details: EquipmentDetails | null, guide: Guide): GearRating | null {
  if (!details || guide.status !== "available") return null;
  if (guide.kind === "skills") return calculateArcanaRating(details, guide);
  const options = guide.options.filter((option) => Number.isFinite(option.share) && option.share > 0);
  const weight = options.reduce((sum, option) => sum + option.share, 0);
  if (!weight || details.subStats.some((stat) => numericValue(stat.value) === null)) return null;
  let earned = 0;
  let matched = 0;
  for (const option of options) {
    const found = details.subStats.some((stat) =>
      (option.id ? stat.id === option.id : stat.name.trim().toLowerCase() === option.name.trim().toLowerCase()) &&
      numericValue(stat.value)! > 0,
    );
    if (found) { earned += option.share; matched++; }
  }
  const rawScore = Math.min(100, Math.max(0, earned / weight * 100));
  const rank = rankFromScore(rawScore)!;
  return { kind: "attributes", rank, score: Math.round(rawScore * 10) / 10, matched, total: options.length };
}
