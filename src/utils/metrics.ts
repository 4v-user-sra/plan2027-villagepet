export function calculateChannelShare(primaryValue: number, secondaryValue: number): number {
  const total = primaryValue + secondaryValue;
  if (total <= 0) return 0;
  return Math.round((primaryValue / total) * 100);
}

export function calculatePipelineConversionTarget(pipelineValue: number, closeRatePercent: number): number {
  if (pipelineValue <= 0 || closeRatePercent <= 0) return 0;
  return Math.round((pipelineValue * closeRatePercent) / 100);
}

export function sumBudgetValues(budgets: number[]): number {
  return budgets.reduce((acc, val) => acc + (Number.isFinite(val) && val > 0 ? val : 0), 0);
}

export function formatBRL(value: number, decimals = 0): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}
