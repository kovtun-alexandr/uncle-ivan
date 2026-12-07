import type { Coin } from "../types/coin";

const API_URL = import.meta.env.VITE_COINS_API_URL as string;

export async function fetchCoins(limit: number, signal?: AbortSignal): Promise<Coin[]> {
    const url = `${API_URL}&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`
    const res = await fetch(url, { signal })
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)
    return res.json()
}