export interface CoinDetails {
    id: string
    symbol: string
    name: string
    image: { large: string }
    market_cap_rank: number | null
    genesis_date: string | null
    categories: string[]
    description: { en: string }
    links: {
        homepage: string[]
        whitepaper: string | null
    }
    market_data: {
        current_price: { usd: number | null }
        market_cap: { usd: number | null }
        total_volume: { usd: number | null }
        high_24h: { usd: number | null }
        low_24h: { usd: number | null }
        ath: { usd: number | null }
        ath_date: { usd: string | null }
        atl: { usd: number | null }
        price_change_percentage_24h: number | null
        price_change_percentage_7d: number | null
        price_change_percentage_30d: number | null
        price_change_percentage_1y: number | null
        circulating_supply: number | null
        total_supply: number | null
        max_supply: number | null
    }
}