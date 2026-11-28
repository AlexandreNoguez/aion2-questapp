"use client";

import { Alert, Box, Chip, Link, Stack, Typography } from "@mui/material";
import { calculateGearRating, matchesArcanaSkill } from "../services/gear-rating";
import type { getGearReference } from "../services/gear-reference";
import type { EquipmentDetails } from "../types";

export function ArcanaRecommendations({ guide, details }: { guide: ReturnType<typeof getGearReference>; details: EquipmentDetails | null }) {
  const rating = calculateGearRating(details, guide);
  const modeLabel = guide.mode === "pve" ? "PvE" : "PvP";
  return <Box>
    <Stack direction="row" gap={1} alignItems="center" flexWrap="wrap"><Typography component="h4" variant="subtitle2" fontWeight={850}>Habilidades para {guide.classLabel}</Typography><Chip size="small" label={`Arcana · ${modeLabel}`} variant="outlined" color="primary" /></Stack>
    {guide.status !== "available" ? <Typography variant="body2" color="text.secondary" sx={{ mt: 1.25 }}>Ainda não há uma referência de habilidades para esta classe.</Typography> : <>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>O rank combina a prioridade das habilidades na amostra da classe com os níveis que esta carta concede. Cada habilidade conta uma vez, com contribuição até +4.</Typography>
      {details && !rating && <Alert severity="info" sx={{ mt: 1.5 }}>Sem nota: há habilidades sem correspondência na referência, níveis inválidos ou dados insuficientes. Confira as habilidades reais da carta ao lado ou acima.</Alert>}
      {details && details.skills.length > 0 && <Box sx={{ mt: 2 }}>
        <Typography variant="body2" fontWeight={850}>Contribuição da sua carta</Typography>
        <Stack gap={1} sx={{ mt: 1 }}>{details.skills.map((skill) => {
          const option = guide.options.find((entry) => matchesArcanaSkill(skill, entry));
          return <Box key={skill.id}><Stack direction="row" justifyContent="space-between" gap={1}><Typography variant="body2">{skill.name}</Typography><Typography variant="body2" fontWeight={800}>+{skill.level}</Typography></Stack><Typography variant="caption" color="text.secondary">{option ? `${option.share.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}% na referência · alvo de comparação +4` : "Sem correspondência validada na referência"}</Typography></Box>;
        })}</Stack>
      </Box>}
      <Typography variant="body2" fontWeight={850} sx={{ mt: 2 }}>Prioridades da classe · {modeLabel}</Typography>
      <Stack component="ol" gap={1} sx={{ pl: 2.5, my: 1.5 }}>{guide.options.slice(0, 6).map((option) => <Box component="li" key={option.iconKey}>
        <Stack direction="row" justifyContent="space-between" gap={1} alignItems="center"><Box><Typography variant="body2" fontWeight={700}>{option.name}</Typography>{details?.skills.some((skill) => matchesArcanaSkill(skill, option) && Number(skill.level) > 0) && <Typography variant="caption" color="primary.main">Na carta atual</Typography>}</Box><Typography variant="caption" color="text.secondary" sx={{ flexShrink: 0 }}>{option.share.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%</Typography></Stack>
      </Box>)}</Stack>
      <Typography variant="caption" component="p" color="text.secondary">A comparação usa as quatro maiores prioridades da classe, cada uma em +4, como base fixa de 100%. Essa base não garante uma combinação possível neste slot. Não avalia conjunto, atributos da carta, níveis finais da build ou especializações desbloqueadas.</Typography>
      <Typography variant="caption" component="p" color="text.secondary" sx={{ mt: 1 }}>A lista é da classe; as habilidades possíveis variam por tipo de carta. Percentuais são frequências na referência, sem estimar ganho de dano ou chance de roll. BiS* significa afinidade com esta comparação.</Typography>
    </>}
    <Typography variant="caption" component="p" color="text.secondary" sx={{ mt: 1.5 }}>Amostra {modeLabel} KR · {guide.sampleSize?.toLocaleString("pt-BR") ?? "—"} personagens · consultada em {guide.source.checkedDate.split("-").reverse().join("/")}. O patch Global e sua função na build podem diferir. Habilidades sem nome global conferido mantêm o nome da fonte. <Link href={guide.source.url} target="_blank" rel="noopener noreferrer" underline="hover">Fonte: Cielui</Link>.</Typography>
  </Box>;
}
