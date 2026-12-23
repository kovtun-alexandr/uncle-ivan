import { fetchCoins } from "../api/coins"
import type { Coin } from "../types/coin"
import { useCachedFetch } from "./useCachedFetch";

export function useCoins(limit: number) {
    const { data, loading, error, refetch } = useCachedFetch<Coin[]>(
        `coins:${limit}`,
        (signal) => fetchCoins(limit, signal)
    );

    return { coins: data ?? [], loading, error, refetch };
}