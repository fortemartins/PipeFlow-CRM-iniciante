import type { CSSProperties } from "react";

import { getStage } from "@/lib/deals";
import type { DealStage } from "@/lib/types";

/**
 * Expõe a cor da etapa como `--stage` (apontando para o token `--stage-N`), para as
 * classes de sombra, realce e tint usarem `color-mix` sobre ela sem cores fixas.
 */
export function stageStyle(stage: DealStage, extra?: Record<string, string | number>) {
  const { index } = getStage(stage);
  return { "--stage": `var(--stage-${index + 1})`, ...extra } as CSSProperties;
}
