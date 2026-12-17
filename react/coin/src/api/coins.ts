import type { Coin } from "../types/coin";
import type { CoinChartPoint } from "../types/coinChartPoint";
import type { CoinDetails } from "../types/coinDetails";

const API_URL = import.meta.env.VITE_COINS_API_URL as string;
const DETAILS_URL = import.meta.env.VITE_COINS_DETAILS_API_URL as string;

if (!API_URL || !DETAILS_URL) throw new Error('Missing environment variables for Coins API')

export async function fetchCoins(limit: number, signal?: AbortSignal): Promise<Coin[]> {
    const url = `${API_URL}&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`
    const res = await fetch(url, { signal })
    if (res.status === 429) throw new Error('Too many requests. Please try again later.')
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)
    return res.json()
}

export async function fetchCoinDetails(id: string, signal?: AbortSignal): Promise<CoinDetails> {
    const url = `${DETAILS_URL}${encodeURIComponent(id)}?localization=false&tickers=false&community_data=false&developer_data=false&sparkline=false`
    const res = await fetch(url, { signal })
    if (res.status === 429) throw new Error('Too many requests. Please try again later.')
    if (res.status === 404) throw new Error(`Coin with id ${id} not found`)
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)
    return res.json()
}

export async function fetchCoinChartData(id: string, days: number, signal?: AbortSignal): Promise<CoinChartPoint[]> {
    const url = `${DETAILS_URL}${encodeURIComponent(id)}/market_chart?vs_currency=usd&days=${days}`
    const res = await fetch(url, { signal })
    if (res.status === 429) throw new Error('Too many requests. Please try again later.')
    if (res.status === 404) throw new Error(`Coin with id ${id} not found`)
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)
    const data = await res.json()
    return data.prices
}