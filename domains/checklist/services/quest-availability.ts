import type { QuestGroup } from "../types";

export function getAvailableQuestGroups(groups: QuestGroup[], today: string | null): QuestGroup[] {
  return groups.map((group) => ({
    ...group,
    quests: group.quests.filter((quest) => {
      if (!quest.startsOn && !quest.endsOn) return true;
      if (!today) return false;
      return (!quest.startsOn || today >= quest.startsOn) && (!quest.endsOn || today <= quest.endsOn);
    }).map((quest) => quest.endsOn === today
      ? { ...quest, note: `Manutenção hoje: confirme se ainda está disponível no jogo. ${quest.note ?? ""}` }
      : quest),
  })).filter((group) => group.quests.length > 0);
}
