# AION 2 — Companion

Companion responsivo para AION 2, com consulta de personagem e equipamentos, checklist e agenda de atividades. O progresso do checklist e o personagem favorito são salvos somente no `localStorage` do navegador.

O usuário também pode selecionar uma das nove classes disponíveis no AION 2 Global, incluindo Brawler; a preferência fica salva junto com o checklist.

## Season 2 Global / América do Sul

Conteúdo revisado em **29/12/2026**, com base nas atualizações Global de 16/12 e
23/12 e na prévia da temporada. A revisão cobre catálogo, agenda, checklist,
classes e equipamentos. Detalhes, fontes e pontos que exigem nova conferência
estão em [docs/season-2.md](docs/season-2.md).

Campanhas com prazo ficam em `domains/game-content/data/season-2.ts` e alimentam
a agenda e o checklist. Datas usam BRT; no dia de encerramento, a interface pede
conferência da manutenção. No dia seguinte, a tarefa sai do checklist sem apagar
suas marcações. Conteúdos futuros permanecem como previstos até revisão manual.
Para validar essas regras: `npm run test:season`.

## Rodar localmente

Requer Node.js 22.13 ou superior.

```bash
npm install
npm run dev
```

Para validar o bundle de produção:

```bash
npm run build
```

O projeto usa o runtime nativo do Next.js e pode ser implantado diretamente na Vercel. O build usa Webpack explicitamente para manter comportamento consistente entre o ambiente local e o CI.

## Estrutura

- `app/`: entrada e metadados do Next.js
- `domains/checklist/data`: catálogo estático de quests
- `domains/checklist/hooks`: estado, filtros, progresso e persistência
- `domains/checklist/components`: componentes visuais sem regra de negócio

## Avisos da agenda

Na agenda, use **Ativar avisos** e permita as notificações do site. O botão
**Testar notificação** permite conferir a exibição pelo sistema operacional.
Os avisos cobrem todos os eventos com horário definido, independentemente dos
filtros, e a preferência é salva neste navegador. Eventos de respawn sem horário
conhecido não geram avisos.

O site precisa permanecer aberto, podendo estar em outra aba ou minimizado.
O agendador continua funcionando nas outras páginas do painel. A verificação
ocorre a cada 15 segundos; abas suspensas, suspensão do computador e bloqueios
do sistema podem atrasar ou impedir avisos. Ao retomar, eventos que ainda vão
começar nos próximos 10 minutos podem gerar um aviso com o tempo restante.
O histórico local e Web Locks evitam duplicações entre abas nos navegadores
compatíveis; a tag da notificação também identifica cada ocorrência.

É necessário HTTPS (ou localhost), Notifications API e Service Workers.
O service worker em `public/agenda-notifications/sw.js` exibe as notificações
persistentes e abre a agenda ao clicar. Ele não agenda envios com o site fechado.
Para isso, ainda será necessário implementar Web Push com assinaturas, chaves
VAPID e um serviço de envio agendado no servidor.

## Personagem e equipamentos

O módulo **Personagem**, em `/personagem`, consulta o armory oficial da NCSOFT para
buscar personagens do AION 2 Global por região, servidor opcional e nome. Selecione
um resultado para ver perfil, equipamentos agrupados por categoria e atributos.
A busca inicial vem preenchida com Hadamiri, LA/Triniel, como exemplo.

Use **Salvar como favorito** para guardar um personagem neste navegador. O favorito
é consultado automaticamente ao voltar ao módulo, usando a chave
`aion2-character:v1`. Não é necessário login, senha do jogo ou addon. Nomes e
atributos usam o inglês disponibilizado pela fonte.

As rotas `/api/characters/servers`, `/api/characters/search`,
`/api/characters/profile` e `/api/characters/equipment` consultam somente os hosts fixos da NCSOFT. Há validação
de entradas/respostas, timeout, espaçamento de chamadas, tratamento de `429` e
cache limitado por processo (1 hora para servidores, 1 minuto para busca e
5 minutos para perfil/equipamentos), com deduplicação de chamadas simultâneas.
O botão **Atualizar equipamentos** respeita esse cache. Em implantações com várias
instâncias, cada uma possui seu próprio cache; para tráfego elevado será necessário
cache e controle de chamadas compartilhados.

O horário mostrado é o da consulta feita pelo Companion. O armory pode apresentar
informações anteriores ao estado do jogo. Os endpoints oficiais usados pelo site
da NCSOFT não possuem garantia de estabilidade para esta integração.

Clique em um equipamento para expandir seus detalhes: atributos base, gravações,
habilidades e pedras. A consulta ocorre quando uma peça com referência se aproxima
da área visível para calcular seu rank, ou quando seus detalhes são abertos;
o servidor confere o ID e o slot contra o perfil consultado antes de buscar os
detalhes. O cache de detalhes também dura até cinco minutos.

O painel inclui uma referência **PvE** por classe e slot, com os seis atributos
mais usados na amostra publicada pelo [Kisk](https://kisk.app/scoring), baseada
em dados KR do Cielui de **19/10/2026**, conferidos em **12/11/2026**. Os dados
numéricos ficam em `domains/character/data/pve-reference.json`; não há consultas
ao Kisk durante o uso do app nem envio de dados de usuários a esse serviço.
Não se trata de atualização automática: futuras revisões precisam conferir a
fonte e atualizar o snapshot e suas datas.

Use o seletor **PvE / PvP**, acima das peças, para alterar o foco de todos os
painéis. A preferência fica na chave local `aion2-gear-mode:v1`. Trocar o foco
atualiza as recomendações, mantendo os atributos reais da peça e sem gerar
nova consulta de equipamento.

Há três visualizações: **Grade**, com cards expansíveis; **Comparação**, com uma
peça por linha e os atributos desejados à direita (abaixo no mobile); e **Virar
cards**, com a peça na frente e a referência no verso. A escolha é salva em
`aion2-equipment-view:v1`. Cada card também possui seu próprio toggle PvE/PvP;
as escolhas individuais duram enquanto o perfil está aberto e são mantidas ao
trocar layout ou aba. Os botões de aplicar a todas substituem essas escolhas.

Os três layouts mostram **rank de afinidade** D, C, B, A, S, S+ ou BiS*. A nota
é a cobertura ponderada dos seis atributos de referência nas gravações atuais,
contando cada atributo positivo uma vez. Não mede os valores dos rolls,
habilidades, pedras, encantamento ou força total, e não equivale à nota do Kisk.
BiS* indica afinidade com esta referência, sem garantir o melhor item do jogo.
Peças sem referência, falhas ou dados insuficientes não recebem nota inventada.
As consultas de detalhes entram em fila no navegador, uma por vez, com cache
limitado para evitar rajadas ao calcular vários ranks.

Os cards destacam o ícone da peça, a letra do rank e a porcentagem de afinidade,
com barra de progresso e indicação do próximo rank. A moldura, o nome e o emblema
usam dourado somente nos ranks **S, S+ e BiS***, independentemente da raridade.
Ranks D a A usam tons mais discretos; uma peça Única com rank A não recebe o
tratamento dourado. As transições respeitam a preferência de movimento reduzido.

O modo **PvP** usa uma amostra independente do Cielui, consultada em
**13/11/2026**, em `domains/character/data/pvp-reference.json`. A coleta consultou
`https://cielui.com/api/item-stats?mode=pvp&job=...` para cada uma das nove classes.
Cada slot possui sua própria contagem de jogadores; a porcentagem é calculada
com o número de jogadores daquele slot, não com o total da classe. O endpoint
não informa a data da coleta original, por isso a interface mostra a data da
consulta. Nenhum registro individual de jogador foi incluído no snapshot.
As linhas PvP são identificadas pelo ID oficial de atributo para destacar
gravações presentes mesmo quando o texto difere entre idiomas.

As porcentagens indicam adoção na amostra, não bônus de atributo, chance de reroll
ou ganho estimado. A marcação **Na gravação atual** considera somente as linhas
de gravação da peça, sem confundir atributos base ou pedras com gravações.
A referência não separa funções de cura/tanque/dano, não considera limites pessoais
de atributos e pode diferir do patch Global. A disponibilidade de cada opção
depende do item. Slots sem referência validada, incluindo cinto, runas e amuleto,
mostram os dados reais sem inventar prioridades. Avaliação completa
de poder do gear e cálculos de reroll ainda não estão disponíveis.

As **Arcanas (cartas)** dos slots 41 a 46, incluindo Scales da Season 2, possuem rank de afinidade de habilidades
por classe, separado por **PvE/PvP**, nos três layouts. A nota usa a frequência
das habilidades na referência e o bônus de nível concedido pela carta, até +4.
Como base fixa de 100%, usa as quatro maiores prioridades da classe em +4;
essa base não garante uma combinação possível no slot nem representa uma build
ótima. Habilidades repetidas contam uma vez, usando o maior bônus. As mesmas
faixas D a BiS* e o destaque dourado de S em diante são usados nas cartas.

A referência está em `domains/character/data/arcana-reference.json`, com dados
agregados do [Cielui](https://cielui.com/stats/stigma) consultados em **27/11/2026**,
para nove classes e dois modos. Os pesos são `count / sampleCount` de cada
classe/modo: ativas vêm de `skillBreaks.active[20]`; passivas são as entradas
com ícone `Passive` em `stigma20`. Não se inferem frequências de skills ausentes.
Os nomes globais foram relacionados pelos ícones nas tabelas públicas do
[Xtopolis PvE](https://aion.xtopolis.com/meta/pve/) e
[PvP](https://aion.xtopolis.com/meta/pvp/); nomes sem correspondência preservam
o coreano da fonte. O app confere nome global, nome original ou ícone oficial,
quando informado pelo armory. Uma habilidade sem correspondência deixa a
carta sem nota, em vez de presumir afinidade zero.

O rank das cartas não inclui conjuntos, atributos, pedras, o nível final das
habilidades na build ou desbloqueios de especialização. As prioridades são da
classe, sem filtrar a disponibilidade por tipo de carta, e podem diferir do
patch Global e da função de tanque/cura/dano. BiS* significa afinidade com a
base de comparação. Não há consultas ao Cielui durante o uso, dados individuais
no snapshot ou atualização automática. Para atualizar manualmente e revisar o
snapshot: `node scripts/update-arcana-reference.mjs AAAA-MM-DD`.

O código fica em `domains/character`, com rotas em `app/api/characters` e página em
`app/(dashboard)/personagem`. O plano está em
[`docs/plans/character-module.md`](docs/plans/character-module.md).
Para verificar contratos, normalização e cache: `npm run test:character`.

## Persistência do checklist

As marcações e a classe selecionada usam a chave versionada `aion2-checklist:v1`. Cada aba pode ser reiniciada separadamente, preservando o progresso da outra e a classe escolhida.
