import type { Coin } from "../types/coin"

export const SORT_OPTIONS = {
    market_cap: {
        label: "Capitalization (from the largest)",
        compare: (a: Coin, b: Coin) =>
            compareNullable(a.market_cap, b.market_cap, -1)
    },
    price_desc: {
        label: "Price (from the highest)",
        compare: (a: Coin, b: Coin) =>
            compareNullable(a.current_price, b.current_price, -1)
    },
    price_asc: {
        label: "Price (from the lowest)",
        compare: (a: Coin, b: Coin) =>
            compareNullable(a.current_price, b.current_price, 1)
    },
    volume_desc: {
        label: "Volume (from the largest)",
        compare: (a: Coin, b: Coin) =>
            compareNullable(a.total_volume, b.total_volume, -1)
    },
    volume_asc: {
        label: "Volume (from the smallest)",
        compare: (a: Coin, b: Coin) =>
            compareNullable(a.total_volume, b.total_volume, 1)
    },
    change_desc: {
        label: "Change 24h (from the highest)",
        compare: (a: Coin, b: Coin) =>
            compareNullable(a.price_change_percentage_24h, b.price_change_percentage_24h, -1)
    },
    change_asc: {
        label: "Change 24h (from the lowest)",
        compare: (a: Coin, b: Coin) =>
            compareNullable(a.price_change_percentage_24h, b.price_change_percentage_24h, 1)
    },
} as const

export type SortKey = keyof typeof SORT_OPTIONS

function compareNullable(a: number | null, b: number | null, direction: 1 | -1) {
    if (a === null && b === null) return 0
    if (a === null) return 1
    if (b === null) return -1

    return (a - b) * direction
}