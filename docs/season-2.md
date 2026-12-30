# Revisão da Season 2 Global / SA

Revisão em 29/12/2026. A temporada Global começou em 16/12/2026 e está prevista
até a manutenção de 10/03/2027. As atualizações KR/TW têm outro calendário e não
foram tratadas como lançamentos Global.

## Fontes

- [NCSOFT: patch de 16/12](https://aion2.plaync.com/en-us/board/update/view?articleId=6b224500b91033e0fd9468f2)
- [NCSOFT / Steam: patch de 23/12](https://store.steampowered.com/news/app/3393110/view/478108116433504356)
- [NCSOFT: prévia da Season 2, atualizada em 21/12](https://aion2.plaync.com/en-us/board/notice/view?articleId=6b1c01e04e6662e14249edd3)
- [Transcrição comunitária do patch Global de 16/12](https://daevaos.com/news/global-2026-12-16-patch-notes-50001359)
- [Conferência do patch Global de 23/12](https://aion2guide.org/guides/aion-2-december-23-update-2026-12-23/)
- [Conferência do calendário da prévia](https://aion2hub.com/news/aion-2-season-2-preview-outland-housing-gift-code)

Os artigos oficiais dependem de JavaScript e não expuseram o corpo textual ao
navegador de pesquisa. A leitura das regras foi cruzada com as transcrições e
conferências acima; os links oficiais ficam disponíveis no aplicativo.

## Áreas revisadas

| Área | Resultado |
| --- | --- |
| Checklist | Rito de Ascensão por servidor; tempo base do Abismo; recarga Shugo; missões de chefes; rankings; Sprout Badge; campanhas com prazo. |
| Conteúdos | Cradle of Nihility, Dying Dramata’s Nest, Submerged Life Temple e guia de progressão, com Poder de Combate e fontes. |
| Agenda | Campanhas e próximos lançamentos separados dos contadores de eventos recorrentes. |
| Abismo e Shugo | Chaves e entrada pela base nos corredores, Stormslumber Snowfield e novas regras de recompensa. |
| Classes | Brawler no seletor, usando o identificador existente Fighter nas referências KR. |
| Personagem / equipamentos | Sexta Arcana no slot 46, nome Scales, rótulo Heroic e aviso sobre as referências anteriores ao balanceamento Global. Contratos já aceitam classes, raridades e slots adicionais. |
| Navegação / páginas | Links para novos guias; rotas e metadados gerados pelo catálogo. |
| Persistência | Mantida a chave v1; tarefas cuja regra mudou têm IDs novos, evitando herdar uma conclusão antiga. Tarefas não alteradas mantêm suas marcações. |
| Notificações | Continuam usando somente horários recorrentes cadastrados. Datas de manutenção e previsões não disparam alertas de horário. |

## Conteúdo previsto

Outland e Abismo Intermediário: 30/12. Housing e Hall of Illusion: 13/01.
Azure Breath Island: 20/01. Chalice of Muspel: 27/01. Mirror of Scarlet Desire:
03/02. Todos permanecem `announced`: alcançar a data não confirma lançamento.
Revalidar as notas Global antes de mudar para `live`, incluindo requisitos,
dificuldades, recompensas e horários de fila.

## Manutenção dos dados

- `domains/game-content/data/season-2.ts`: fontes, datas e campanhas; o checklist
  deriva as tarefas da mesma lista. Datas `endsOn` são dias de manutenção,
  não horários exatos. O dia final mostra um aviso e o seguinte remove a tarefa.
- `domains/game-content/data/season-2-content.ts`: conteúdos lançados e previstos.
- `domains/checklist/data/quests.ts`: rotinas permanentes e limites.
- Os horários recorrentes ainda usam a referência comunitária de 17/10/2026.
  Não foram apresentados como reconfirmados para a Season 2.
- As amostras PvE/PvP e de habilidades continuam com suas datas originais KR.
  A compatibilidade com Brawler e Scales não recalibra prioridades nem valida
  builds para o balanceamento Global de dezembro.
- Eventos de comunidade, Twitch Drops e promoções externas não fazem parte
  desta agenda de atividades dentro do jogo.

## Validação

`npm run test:character`, `npm run test:season`, `npm run lint` e `npm run build`.
Os testes de temporada cobrem limites de data em BRT, dia de manutenção e
retirada independente de campanhas. Os testes de personagem cobrem o sexto
slot, o alias Brawler/Fighter e equipamentos Heroic.
