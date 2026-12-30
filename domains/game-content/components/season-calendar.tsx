"use client";

import Link from "next/link";
import { Box, Button, Chip, Paper, Stack, Typography } from "@mui/material";
import { SEASON_2, SEASON_2_CAMPAIGNS, SEASON_2_SOURCES } from "../data/season-2";
import { SEASON_2_CONTENT } from "../data/season-2-content";
import { useSeasonDate } from "../hooks/use-season-date";
import { formatSeasonDate, getCampaignStatus } from "../services/season-calendar";

export function SeasonNotice() {
  return <Paper component="section" aria-label="Temporada atual" variant="outlined" sx={{ mt: 3, p: 2.5, borderColor: "rgba(75,214,208,.3)", bgcolor: "rgba(75,214,208,.05)" }}>
    <Stack direction={{ xs: "column", sm: "row" }} gap={2} justifyContent="space-between" alignItems={{ sm: "center" }}>
      <Box>
        <Typography fontWeight={900}>{SEASON_2.title}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: .5 }}>{formatSeasonDate(SEASON_2.startsOn)} até a manutenção de {formatSeasonDate(SEASON_2.endsOn)} · rankings do Abismo: virada em {formatSeasonDate(SEASON_2.abyssSplitOn)}.</Typography>
        <Typography variant="caption" color="text.secondary">Revisão de conteúdo: {formatSeasonDate(SEASON_2.checkedOn)}. Datas futuras são previsões.</Typography>
      </Box>
      <Button component={Link} href="/conteudos/progressao-season-2" sx={{ flexShrink: 0 }}>O que mudou</Button>
    </Stack>
  </Paper>;
}

const STATUS_LABELS = { upcoming: "Em breve", active: "Em andamento", maintenance: "Manutenção hoje · confira no jogo", ended: "Encerrado" };

export function SeasonCalendar() {
  const today = useSeasonDate();
  return <Box component="section" aria-label="Calendário da Season 2" sx={{ mt: 3 }}>
    <SeasonNotice />
    <Typography component="h2" variant="h5" fontWeight={900} sx={{ mt: 3 }}>Campanhas com prazo limitado</Typography>
    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Datas de encerramento em BRT, antes da manutenção indicada. Confira o horário e a disponibilidade no cliente; estes prazos não geram avisos de 10 minutos.</Typography>
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2,minmax(0,1fr))" }, gap: 1.5, mt: 2 }}>
      {SEASON_2_CAMPAIGNS.map((campaign) => {
        const status = today ? getCampaignStatus(campaign, today) : null;
        return <Paper key={campaign.id} variant="outlined" sx={{ p: 2, opacity: status === "ended" ? .65 : 1 }}>
          <Stack direction="row" gap={1} flexWrap="wrap" alignItems="center" justifyContent="space-between">
            <Typography component="h3" variant="subtitle2" fontWeight={850}>{campaign.title}</Typography>
            <Chip size="small" variant="outlined" label={status ? STATUS_LABELS[status] : "Conferindo data…"} color={status === "active" ? "primary" : status === "maintenance" ? "warning" : "default"} />
          </Stack>
          <Typography variant="body2" color="secondary.main" sx={{ mt: 1 }}>Até a manutenção de {formatSeasonDate(campaign.endsOn)}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>{campaign.note}</Typography>
          <Button component="a" href={campaign.source.url} target="_blank" rel="noopener noreferrer" size="small" sx={{ mt: 1, px: 0 }}>Ver regras oficiais</Button>
        </Paper>;
      })}
    </Box>
    <Paper component="details" variant="outlined" sx={{ mt: 2, p: 2.5 }}>
      <Typography component="summary" fontWeight={850} sx={{ cursor: "pointer" }}>Próximas liberações anunciadas</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>A prévia pode mudar. Uma data alcançada exige conferir as notas de lançamento antes de marcar o conteúdo como disponível.</Typography>
      <Stack spacing={1} sx={{ mt: 2 }}>
        {SEASON_2_CONTENT.filter((content) => content.release?.status === "announced").map((content) => <Stack key={content.id} direction={{ xs: "column", sm: "row" }} gap={.5} justifyContent="space-between">
          <Button component={Link} href={`/conteudos/${content.id}`} size="small" sx={{ justifyContent: "flex-start" }}>{content.title}</Button>
          <Typography variant="body2" color="text.secondary">Previsto: {formatSeasonDate(content.release!.date)}</Typography>
        </Stack>)}
      </Stack>
      <Button component="a" href={SEASON_2_SOURCES.preview.url} target="_blank" rel="noopener noreferrer" size="small" sx={{ mt: 2 }}>Consultar prévia da NCSOFT</Button>
    </Paper>
  </Box>;
}
