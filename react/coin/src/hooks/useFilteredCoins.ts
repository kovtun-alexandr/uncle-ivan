import { useMemo } from "react"
import type { Coin } from "../types/coin"
import { SORT_OPTIONS, type SortKey } from "../utils/sortCoins"

export function useFilteredCoins(coins: Coin[], filter: string, sort: SortKey): Coin[] {
    return useMemo(() => {
        const query = filter.toLowerCase().trim()

        return coins
            .filter(
                (coin) =>
                    coin.name.toLowerCase().includes(query) ||
                    coin.symbol.toLowerCase().includes(query),
            )
            .sort(SORT_OPTIONS[sort].compare)
    }, [coins, filter, sort])
}