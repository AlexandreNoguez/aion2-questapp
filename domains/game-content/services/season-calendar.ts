// YYYY-MM-DD permite comparar datas civis sem depender do fuso do navegador.
export function getBrtDate(now: Date): string {
  const shifted = new Date(now.getTime() - 3 * 60 * 60 * 1000);
  return shifted.toISOString().slice(0, 10);
}

export function formatSeasonDate(date: string): string {
  return date.split("-").reverse().join("/");
}

export function getCampaignStatus(campaign: { startsOn: string; endsOn: string }, today: string) {
  if (today < campaign.startsOn) return "upcoming";
  if (today > campaign.endsOn) return "ended";
  if (today === campaign.endsOn) return "maintenance";
  return "active";
}
