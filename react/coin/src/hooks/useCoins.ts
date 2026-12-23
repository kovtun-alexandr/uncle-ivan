import { fetchCoins } from "../api/coins"
import type { Coin } from "../types/coin"
import { useCachedFetch } from "./useCachedFetch";

const COINS_FETCH_LIMIT = 250;

export function useCoins() {
    const { data, loading, error, refetch } = useCachedFetch<Coin[]>(
        `coins:all`,
        (signal) => fetchCoins(COINS_FETCH_LIMIT, signal)
    );

    return { coins: data ?? [], loading, error, refetch };
}