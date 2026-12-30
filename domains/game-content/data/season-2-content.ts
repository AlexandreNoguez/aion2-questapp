import type { GameContent } from "../types";
import { SEASON_2_SOURCES } from "./season-2";

const base = {
  region: "Global · América do Sul" as const,
  lastVerifiedAt: "29 de dezembro de 2026",
  schedule: [],
};

export const SEASON_2_CONTENT: GameContent[] = [
  {
    ...base, id: "cradle-of-nihility", title: "Cradle of Nihility", eyebrow: "Expedição · Season 2", category: "PvE",
    summary: "Nova expedição com Bakarma, recompensas heroicas e materiais de progressão.",
    release: { date: "2026-12-16", status: "live" }, requirements: ["Poder de Combate: Normal 180.000 · Hard 220.000"],
    description: ["A entrada usa Poder de Combate. Consulte a dificuldade e as cargas de recompensa antes de formar o grupo."],
    rewards: ["Equipamentos Ancient Spirit (Heroic) e Afflicted Bakarma", "Fragmentos de Marchutan, materiais, asas e pinturas"],
    tips: ["Escolha a dificuldade pelo poder do grupo e pelas mecânicas do encontro."],
    sources: [SEASON_2_SOURCES.patch16],
  },
  {
    ...base, id: "dying-dramatas-nest", title: "Dying Dramata’s Nest", eyebrow: "Expedição · atualização de 23/12", category: "PvE",
    summary: "Expedição Normal/Hard com novos equipamentos, asas e fragmentos de Marchutan.",
    release: { date: "2026-12-23", status: "live" },
    requirements: ["Referência da prévia: Normal 180.000 · Hard 220.000 de Poder de Combate; confirme no cliente."],
    description: ["O chefe entra em Frenzy após cinco minutos no Normal e quatro no Hard. No chefe final do Hard, cada jogador tem três ressurreições."],
    rewards: ["Peças Ancient Spirit (Heroic), equipamentos Durvati e vouchers", "Fragmentos de Marchutan, pinturas e asas"],
    tips: ["Combine as ressurreições e o dano necessário para o tempo de Frenzy."],
    sources: [SEASON_2_SOURCES.patch23, SEASON_2_SOURCES.preview],
  },
  {
    ...base, id: "submerged-life-temple", title: "Submerged Life Temple", eyebrow: "Transcendência · Season 2", category: "PvE",
    summary: "Nova Transcendência para obter Arcanas e avançar a coleção da temporada.",
    release: { date: "2026-12-16", status: "live" },
    requirements: ["Poder de Combate: estágio 1 · 180.000; estágio 2 · 210.000", "Estágio 3: referência de 240.000; confira a liberação no jogo."],
    description: ["A Season 2 adiciona o sexto slot de Arcana, Scales. As habilidades das cartas e os efeitos de conjunto devem ser considerados junto da build."],
    rewards: ["Arcanas e progresso de recompensa garantida"],
    tips: ["Confira o estágio liberado e as cargas disponíveis no menu de Transcendência."],
    sources: [SEASON_2_SOURCES.patch16, SEASON_2_SOURCES.preview],
  },
  {
    ...base, id: "progressao-season-2", title: "Progressão da Season 2", eyebrow: "Equipamentos, habilidades e apoio", category: "Sistema",
    summary: "Brawler, equipamentos Heroic, Marchutan, seis Arcanas e seis habilidades de Estigma.",
    release: { date: "2026-12-16", status: "live" },
    description: ["Brawler usa manoplas. A conta passa a ter cinco slots gratuitos de personagem.", "A progressão inclui o tabuleiro Marchutan, Growth Support e Pesadelo Layer II. A atualização de 23/12 permite equipar seis habilidades de Estigma.", "Expedições e Transcendências verificam Poder de Combate. Confira receitas e materiais antes de transferir equipamentos para Heroic."],
    rewards: ["Missões de apoio ao crescimento", "Equipamentos e novas opções de build"],
    tips: ["Revise as habilidades após os ajustes de classe de 16/12 e 23/12.", "As referências de afinidade do Companion continuam sendo amostras KR anteriores à Season 2 Global; confira as datas exibidas."],
    sources: [SEASON_2_SOURCES.patch16, SEASON_2_SOURCES.patch23],
  },
  {
    ...base, id: "outland", title: "Outland", eyebrow: "Previsto · PvP de sobrevivência", category: "PvP", minimumLevel: 45,
    summary: "Battle royale para até 100 jogadores, com condições iniciais equalizadas.",
    release: { date: "2026-12-30", status: "announced" },
    description: ["Os participantes começam no nível 1 dentro da partida e evoluem com saques e combate até restar um vencedor."],
    rewards: ["Recompensas a confirmar no lançamento Global"], tips: ["Consulte os horários da fila após a atualização; não há alerta programado no Companion."],
    sources: [SEASON_2_SOURCES.preview],
  },
  {
    ...base, id: "abismo-intermediario", title: "Abismo Intermediário", eyebrow: "Previsto · nova camada", category: "PvP",
    summary: "Nova camada terrestre com artefatos e Enraged Guardian Lord Nahma.",
    release: { date: "2026-12-30", status: "announced" }, requirements: ["Prévia: aproximadamente 200.000 de Poder de Combate; requisito sujeito a revisão."],
    description: ["A camada anunciada não permite voo. O calendário dos novos encontros precisa ser confirmado no lançamento Global."],
    rewards: ["Objetivos do Abismo e de cerco"], tips: ["Não use os horários do Nahma atual como confirmação para o novo chefe."],
    sources: [SEASON_2_SOURCES.preview],
  },
  {
    ...base, id: "housing", title: "Housing", eyebrow: "Previsto · moradia", category: "Sistema",
    summary: "Espaço próprio para decorar e receber visitas.", release: { date: "2027-01-13", status: "announced" },
    description: ["O sistema de moradia está no calendário de janeiro. A prévia apresenta uma atividade de personalização sem Poder de Combate."],
    rewards: ["Personalização de moradia"], tips: ["Confira os custos e recursos finais no aviso de lançamento."], sources: [SEASON_2_SOURCES.preview],
  },
  ...([
    ["hall-of-illusion", "Hall of Illusion", "2027-01-13", "Expedição", "PvE"],
    ["azure-breath-island", "Azure Breath Island", "2027-01-20", "Expedição", "PvE"],
    ["chalice-of-muspel", "Chalice of Muspel", "2027-01-27", "Santuário", "PvE"],
    ["mirror-of-scarlet-desire", "Mirror of Scarlet Desire", "2027-02-03", "Transcendência", "PvE"],
  ] as const).map(([id, title, date, kind, category]): GameContent => ({
    ...base, id, title, category, eyebrow: `Previsto · ${kind}`,
    summary: `${kind} anunciado no calendário da Season 2. Requisitos e recompensas finais dependem do lançamento.`,
    release: { date, status: "announced" },
    description: ["Conteúdo da prévia Global. A data anunciada está sujeita a alteração; a disponibilidade não é confirmada automaticamente quando a data chega."],
    rewards: ["Consulte as notas finais de lançamento"], tips: ["Confira a manutenção e o menu de entrada do jogo antes de planejar o grupo."],
    sources: [SEASON_2_SOURCES.preview],
  })),
];
