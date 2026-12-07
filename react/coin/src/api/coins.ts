const API_URL = import.meta.env.VITE_COINS_API_URL as string;

export async function fetchCoins(signal?: AbortSignal) {
    const res = await fetch(API_URL, { signal })
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)
    return res.json()
}