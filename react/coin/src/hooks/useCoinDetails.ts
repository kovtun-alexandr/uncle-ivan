import type { CoinDetails } from "../types/coinDetails"
import { fetchCoinDetails } from "../api/coins"
import { useCachedFetch } from "./useCachedFetch";

export function useCoinDetails(id: string | undefined) {
    const { data, loading, error, refetch } = useCachedFetch<CoinDetails>(
        id ? `coin-details:${id}` : null,
        (signal) => fetchCoinDetails(id!, signal)
    );

    return { coinDetails: data, loading, error, refetch };
}