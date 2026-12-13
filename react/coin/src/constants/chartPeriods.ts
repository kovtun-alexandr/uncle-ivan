export const CHART_PERIODS = [
    { days: 1, label: "24H" },
    { days: 7, label: "7D" },
    { days: 30, label: "30D" },
    { days: 90, label: "90D" },
    { days: 365, label: "1Y" },
] as const;

export type ChartPeriod = (typeof CHART_PERIODS)[number]["days"]; // 1 | 7 | 30 | 90 | 365

export const DEFAULT_CHART_PERIOD: ChartPeriod = 7;

export const isChartPeriod = (value: number): value is ChartPeriod =>
    CHART_PERIODS.some((p) => p.days === value)