import { PIPELINE_STAGES, type Deal, type DealStage } from "@/lib/types";

/** Campos preenchidos no formulário; o restante é definido ao salvar. */
export type DealInput = Omit<Deal, "id" | "workspaceId">;

/** Etapas em que o negócio ainda está em andamento. */
const CLOSED_STAGES: readonly DealStage[] = ["fechado_ganho", "fechado_perdido"];

export function isOpenDeal(deal: Pick<Deal, "stage">) {
  return !CLOSED_STAGES.includes(deal.stage);
}

export function getStage(stage: DealStage) {
  const index = PIPELINE_STAGES.findIndex((item) => item.id === stage);
  return { ...PIPELINE_STAGES[index], index };
}

/** Negócios agrupados por etapa, mantendo a ordem em que aparecem na lista. */
export function groupDealsByStage(deals: Deal[]) {
  const groups = Object.fromEntries(
    PIPELINE_STAGES.map((stage) => [stage.id, [] as Deal[]]),
  ) as Record<DealStage, Deal[]>;
  for (const deal of deals) groups[deal.stage].push(deal);
  return groups;
}

export function sumDealValues(deals: Deal[]) {
  return deals.reduce((total, deal) => total + deal.value, 0);
}

export type DueState = "vencido" | "proximo" | "ok";

/** Quantos dias faltam para o prazo (negativo quando já passou). Datas ISO, sem fuso. */
export function daysUntil(isoDate: string, today: string) {
  const toUtc = (iso: string) => {
    const [year, month, day] = iso.split("-").map(Number);
    return Date.UTC(year, month - 1, day);
  };
  return Math.round((toUtc(isoDate) - toUtc(today)) / 86_400_000);
}

export const DUE_SOON_DAYS = 7;

/**
 * Situação do prazo. Negócios fechados não são cobrados, e sem a data de hoje
 * (renderização no servidor) o prazo aparece neutro.
 */
export function getDueState(deal: Pick<Deal, "dueDate" | "stage">, today: string): DueState {
  if (!today || !isOpenDeal(deal)) return "ok";
  const days = daysUntil(deal.dueDate, today);
  if (days < 0) return "vencido";
  if (days <= DUE_SOON_DAYS) return "proximo";
  return "ok";
}

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const currencyWithCentsFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** R$ 3.200 para valores inteiros; R$ 1.850,50 quando há centavos. */
export function formatCurrency(value: number) {
  return Number.isInteger(value)
    ? currencyFormatter.format(value)
    : currencyWithCentsFormatter.format(value);
}

/** Valor para exibir no campo do formulário, como "1850,5". */
export function formatCurrencyInput(value: number) {
  return value.toLocaleString("pt-BR", {
    useGrouping: false,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

/**
 * Lê o que a pessoa digitou ("1.250,90", "1250,9", "R$ 3200", "1250.90").
 * Devolve `null` quando não dá para entender como número.
 */
export function parseCurrencyInput(text: string) {
  let normalized = text.replace(/R\$|\s/g, "");
  if (!normalized || !/^[\d.,]+$/.test(normalized)) return null;

  if (normalized.includes(",")) {
    // Vírgula é o separador decimal; pontos são milhar.
    normalized = normalized.replace(/\./g, "").replace(",", ".");
  } else if (/^\d{1,3}(\.\d{3})+$/.test(normalized)) {
    // "1.250" é mil duzentos e cinquenta, não um e vinte e cinco.
    normalized = normalized.replace(/\./g, "");
  }

  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null;
  return Number(normalized);
}
