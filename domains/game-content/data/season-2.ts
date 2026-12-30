import type { ContentSource } from "../types";

export const SEASON_2 = {
  title: "Season 2 · Global / SA",
  startsOn: "2026-12-16",
  endsOn: "2027-03-10",
  checkedOn: "2026-12-29",
  abyssSplitOn: "2027-01-27",
};

export const SEASON_2_SOURCES: Record<"patch16" | "patch23" | "preview", ContentSource> = {
  patch16: { label: "NCSOFT · atualização de 16/12", url: "https://aion2.plaync.com/en-us/board/update/view?articleId=6b224500b91033e0fd9468f2" },
  patch23: { label: "NCSOFT / Steam · atualização de 23/12", url: "https://store.steampowered.com/news/app/3393110/view/478108116433504356" },
  preview: { label: "NCSOFT · prévia da Season 2", url: "https://aion2.plaync.com/en-us/board/notice/view?articleId=6b1c01e04e6662e14249edd3" },
};

export type SeasonCampaign = {
  id: string;
  title: string;
  startsOn: string;
  endsOn: string;
  task: string;
  note: string;
  source: ContentSource;
};

// Datas de manutenção do calendário Global (CET), também na mesma data em BRT.
// Não representam um horário exato de encerramento nem geram notificações.
export const SEASON_2_CAMPAIGNS: SeasonCampaign[] = [
  { id: "s2-winter-quests", title: "Blessings upon Atreia / Santa for a Day", startsOn: "2026-12-16", endsOn: "2026-12-30", task: "Concluir missões de inverno de Santaru e conferir a bênção nas vilas", note: "Missões a partir do nível 10, uma vez por personagem. Resgate os cosméticos antes da manutenção.", source: SEASON_2_SOURCES.patch16 },
  { id: "s2-winter-currency", title: "Winter’s Blessing", startsOn: "2026-12-16", endsOn: "2026-12-30", task: "Conferir missões de Winter’s Blessing e gastar Festive Bells / Snowflake Crystals", note: "Moedas temporárias: confira as trocas e a remoção dos itens no aviso do jogo.", source: SEASON_2_SOURCES.patch16 },
  { id: "s2-winter-attendance", title: "A Joyous Winter", startsOn: "2026-12-16", endsOn: "2027-01-06", task: "Resgatar a presença de A Joyous Winter", note: "Trilha de 14 dias com cosméticos e chaves de Hidden Cube.", source: SEASON_2_SOURCES.patch16 },
  { id: "s2-shugo-winter", title: "Winter Festival in Atreia", startsOn: "2026-12-16", endsOn: "2027-01-06", task: "Participar dos novos jogos Shugo e gastar Festival Coins na loja do evento", note: "Festival Coins são removidas ao fim do evento. Confira a rotação no cliente.", source: SEASON_2_SOURCES.patch16 },
  { id: "s2-second-journey", title: "Record of the Second Journey", startsOn: "2026-12-16", endsOn: "2027-01-20", task: "Resgatar a presença de Record of the Second Journey", note: "Trilha de 28 dias com consumíveis e tickets de conteúdo.", source: SEASON_2_SOURCES.patch16 },
  { id: "s2-attendance", title: "Presença da Season 2", startsOn: "2026-12-16", endsOn: "2027-03-10", task: "Resgatar os sete dias da presença comemorativa da Season 2", note: "O sétimo dia inclui cinco Sync Stones vinculadas.", source: SEASON_2_SOURCES.patch16 },
  { id: "s2-growth", title: "Growth Support", startsOn: "2026-12-16", endsOn: "2027-03-10", task: "Conferir as três trilhas de Growth Support no principal ou em um alt", note: "Ativação uma vez por conta em cada trilha; Slow But Steady exige Membership. Confira os requisitos antes de escolher o personagem.", source: SEASON_2_SOURCES.patch16 },
  { id: "s2-pass-call", title: "Daeva Pass: AION’s Call", startsOn: "2026-12-16", endsOn: "2027-01-13", task: "Conferir missões e resgates do Daeva Pass: AION’s Call", note: "Passe com trilha básica gratuita e recompensas por personagem.", source: SEASON_2_SOURCES.patch16 },
  { id: "s2-pass-tide", title: "Daeva Pass: New Tide", startsOn: "2026-12-16", endsOn: "2027-03-10", task: "Conferir missões e resgates do Daeva Pass: New Tide", note: "Passe da temporada com trilha básica gratuita. Confira o prazo de resgate no cliente.", source: SEASON_2_SOURCES.patch16 },
  { id: "s2-celebration-code", title: "Cupom SEASON2CELEBRATION", startsOn: "2026-12-11", endsOn: "2027-03-10", task: "Resgatar o cupom SEASON2CELEBRATION no jogo", note: "Código comemorativo da prévia da temporada; confira a elegibilidade e o resgate na conta.", source: SEASON_2_SOURCES.preview },
];
