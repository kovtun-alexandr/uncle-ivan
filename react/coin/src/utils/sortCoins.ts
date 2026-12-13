import type { Coin } from "../types/coin"

export const SORT_OPTIONS = {
    market_cap: {
        label: "Capitalization (from the larger)",
        compare: (a: Coin, b: Coin) => (b.market_cap ?? 0) - (a.market_cap ?? 0)
    },
    price_desc: {
        label: "Price (from the highest)",
        compare: (a: Coin, b: Coin) => (b.current_price ?? 0) - (a.current_price ?? 0)
    },
    price_asc: {
        label: "Price (from the lowest)",
        compare: (a: Coin, b: Coin) => (a.current_price ?? 0) - (b.current_price ?? 0)
    },
    volume_desc: {
        label: "Volume (from the largest)",
        compare: (a: Coin, b: Coin) => (b.total_volume ?? 0) - (a.total_volume ?? 0)
    },
    volume_asc: {
        label: "Volume (from the smallest)",
        compare: (a: Coin, b: Coin) => (a.total_volume ?? 0) - (b.total_volume ?? 0)
    },
    change_desc: {
        label: "Change 24h (from the highest)",
        compare: (a: Coin, b: Coin) => (b.price_change_percentage_24h ?? 0) - (a.price_change_percentage_24h ?? 0)
    },
    change_asc: {
        label: "Change 24h (from the lowest)", compare: (a: Coin, b: Coin) => (a.price_change_percentage_24h ?? 0) - (b.price_change_percentage_24h ?? 0)
    },
} as const

export type SortKey = keyof typeof SORT_OPTIONS