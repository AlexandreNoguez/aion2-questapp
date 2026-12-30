import type { ChecklistPeriod, QuestGroup } from "../types";
import { SEASON_2_CAMPAIGNS } from "../../game-content/data/season-2";

export const QUEST_GROUPS: Record<ChecklistPeriod, QuestGroup[]> = {
  daily: [{
    id: "daily-core", eyebrow: "Todo dia", quests: [
      { id: "d-duty", title: "Diário (J): 5 missões DUTY/Dever", scope: "Servidor" },
      { id: "d-presence", title: "Presença diária, correio e recompensas gratuitas", scope: "Principal" },
      { id: "d-od", title: "Conferir Energia de Od e gastar antes de atingir 560", scope: "Personagem", note: "Limite sem assinatura." },
      { id: "d-nightmare", title: "Pesadelo: conferir tentativas e o novo Layer II", scope: "Personagem", note: "Confira as missões de temporada de Layer II e os contadores no jogo." },
      { id: "d-expedition", title: "Expedição › Conquista: verificar cargas de recompensa", scope: "Personagem", note: "Não deixe chegar ao limite." },
      { id: "d-transcendence", title: "Transcendência: verificar cargas de recompensa", scope: "Personagem", note: "Não deixe chegar ao limite." },
      { id: "d-supplies", title: "Pedido de Suprimentos (Alt+J): ver entregas que compensem", scope: "Opcional" },
      { id: "d-kinah", title: "Farm de Kinah em monstros, se precisar", scope: "Opcional", note: "Observe o limite diário." },
    ],
  }],
  weekly: [
    { id: "weekly-priority", eyebrow: "Prioridade alta", title: "Contadores que exigem atenção ao reset", quests: [
      { id: "w-ascension-s2", title: "Rito de Ascensão: 3 entradas por servidor", scope: "Servidor", note: "Movido para Growth Dungeon; limite compartilhado na Season 2. Entrada por Poder de Combate." },
      { id: "w-dungeon", title: "Masmorra Diária: 14 entradas por semana", scope: "Servidor", note: "Faça perto do fim da semana para maximizar a pontuação." },
      { id: "w-exploration", title: "Expedição › Exploração: até 7 resgates por masmorra", scope: "Personagem", note: "Escolha masmorras úteis; recompensas consomem Energia de Od." },
      { id: "w-transmutation", title: "Transmutação › fabricar Energia de Od", scope: "Conferir receitas", note: "16 por servidor + 4 por personagem." },
      { id: "w-open-scrolls", title: "Comprar Pergaminhos de Ordem do mundo aberto", scope: "Servidor", note: "Limite semanal anunciado de 12." },
      { id: "w-abyss-scrolls", title: "Comprar Pergaminhos de Ordem do Abismo", scope: "Conferir loja", note: "Até 20; custam Pontos do Abismo." },
      { id: "w-abyss-s2", title: "Abismo: planejar o tempo semanal disponível", scope: "Personagem", note: "Base na Season 2: 1 h no Inferior e 1 h no Exterior por semana. Saldos e recargas anteriores são mantidos." },
      { id: "w-supplies", title: "Pedido de Suprimentos (Alt+J): conferir a aba semanal", note: "Entregue apenas itens com bom custo/benefício." },
    ]},
    { id: "weekly-shops", eyebrow: "Compras e resgates", title: "Antes que as lojas renovem", quests: [
      { id: "w-shop-abyss", title: "Loja do Abismo: Estilhaços de Estigma e outros itens semanais" },
      { id: "w-shop-nightmare", title: "Loja do Pesadelo: materiais de habilidade/Daevanion" },
      { id: "w-shop-other", title: "Outras lojas de troca: consultar limites antes do reset", note: "Não gaste moedas à toa." },
      { id: "w-rankings-s2", title: "Conferir recompensas semanais de ranking", note: "Arenas, Abismo, Transcendência e Pesadelo; distribuição após a manutenção semanal." },
      { id: "w-sprout-s2", title: "Conferir bônus ao concluir masmorras com Sprout Badge", scope: "Opcional", note: "Até 14 recompensas de Od de gratidão por semana; veja o contador de entrada." },
    ]},
    { id: "weekly-pvp", eyebrow: "PvP e conteúdo avançado", quests: [
      { id: "w-battlefield-s2", title: "Stormslumber Snowfield: conferir recompensas de participação e vitória", scope: "Personagem", note: "Novo campo de batalha de captura de bandeiras da Season 2." },
      { id: "w-arena", title: "Arena: conferir limites de recompensas semanais", scope: "Opcional" },
      { id: "w-raids", title: "Raids / Santuário", scope: "Opcional", note: "Confira disponibilidade e poder recomendado." },
    ]},
    { id: "weekly-alt", eyebrow: "Se tiver alt", title: "Só faça se jogar com outro personagem", quests: [
      { id: "w-alt-transmutation", title: "Transmutação de Energia de Od 4× por alt", note: "Confira as receitas." },
      { id: "w-alt-od", title: "Gastar Energia de Od do alt, se atingir o limite" },
      { id: "w-alt-nightmare", title: "Pesadelo do alt: conferir tentativas acumuladas e Layer II" },
      { id: "w-alt-battlefield-s2", title: "Stormslumber Snowfield no alt: conferir recompensas", note: "Apenas se compensar." },
      { id: "w-alt-expedition", title: "Expedição e Corredores do Abismo com o alt", note: "Apenas se compensar." },
    ]},
  ],
  events: [
    { id: "events-daily", eyebrow: "Recorrência diária", title: "Eventos e oportunidades do dia", quests: [
      { id: "d-shugo-s2", title: "Shugo Festa: usar chaves antes do limite", scope: "Servidor", note: "+2/dia na Season 2; capacidade mantida e recompensas ×1,5." },
      { id: "d-invasion", title: "Invasão Dimensional: evitar atingir 7 chaves", scope: "Servidor", note: "+1 chave por dia." },
      { id: "d-world", title: "Chefe de mundo, Fenda Espaço-Temporal e Mercador Nuvem Negra", scope: "Oportunidade", note: "O estoque do mercador renova a cada 1 h." },
    ]},
    { id: "events-weekly", eyebrow: "Recorrência semanal", title: "Eventos e resgates antes do reset", quests: [
      { id: "w-shop-shugo", title: "Loja da Shugo Festa: Cristais de Daevanion e Estigmas", scope: "Servidor" },
      { id: "w-shop-season", title: "Temporada / Passe de Daeva: resgatar recompensas e missões" },
      { id: "w-siege-s2", title: "Cerco de Artefatos: obter chaves e abrir baús nos Corredores", scope: "Opcional", note: "Duas chaves por corredor conquistado, uma por perdido. Entrada pela interface na base segura; duração de 5 min." },
      { id: "w-bosses-s2", title: "Chefes de campo: conferir Clash with the Mighty (1–5 abates)", scope: "Opcional", note: "Missões semanais da Season 2 com moedas de temporada e Sync Stones." },
    ]},
    { id: "events-season-2", eyebrow: "Season 2 · prazo limitado", title: "Campanhas e resgates da temporada", quests: SEASON_2_CAMPAIGNS.map((campaign) => ({
      id: campaign.id, title: campaign.task, startsOn: campaign.startsOn, endsOn: campaign.endsOn,
      note: `${campaign.note} Até a manutenção de ${campaign.endsOn.split("-").reverse().join("/")}.`,
    })) },
  ],
};

export const ROUTINE = [
  { day: "Quarta", text: "Compre pergaminhos, confira lojas e Transmutação; faça 5 Duty e planeje masmorras." },
  { day: "Qui — Seg", text: "Faça as Duty e cuide para Energia de Od, chaves e tentativas não atingirem o limite." },
  { day: "Terça", text: "Revise as 3 entradas de Rito por servidor, masmorras, lojas e prazos das campanhas da Season 2." },
];
