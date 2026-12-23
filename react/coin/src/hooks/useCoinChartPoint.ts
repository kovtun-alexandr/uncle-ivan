import type { CoinChartPoint } from "../types/coinChartPoint"
import { fetchCoinChartData } from "../api/coins"
import { useCachedFetch } from "./useCachedFetch";

export function useCoinChartPoint(id: string | undefined, days: number) {
    const { data, loading, error, refetch } = useCachedFetch<CoinChartPoint[]>(
        id ? `coin-chart:${id}:${days}` : null,
        (signal) => fetchCoinChartData(id!, days, signal)
    );

    return { chartData: data, loading, error, refetch };
}