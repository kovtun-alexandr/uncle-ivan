import type { Coin } from "../../types/coin";

interface CoinCardProps {
    coin: Coin
}

function CoinCard({ coin }: CoinCardProps) {
    const change = coin.price_change_percentage_24h
    return (
        <div
            key={coin.id}
            className="rounded-xl border border-gray-200 p-4 dark:border-gray-700"
        >
            <div
                className="mb-3 flex items-center gap-3"
            >
                <img src={coin.image} alt={coin.name} className="h-10 w-10" />
                <div>
                    <h2 className="font-semibold">{coin.name}</h2>
                    <p className="text-sm text-gray-500">{coin.symbol.toUpperCase()}</p>
                </div>
            </div>
            <p>Price: ${coin.current_price?.toLocaleString() ?? "—"}</p>
            <p className={change !== null && change >= 0 ? "text-green-500" : "text-red-500"}>
                Change (24h): {change !== null ? `${change.toFixed(2)}%` : "—"}
            </p>
            <p>Market Cap: ${coin.market_cap?.toLocaleString() ?? "—"}</p>
        </div>
    );
}

export default CoinCard;