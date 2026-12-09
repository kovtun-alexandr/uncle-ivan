import { Link } from "react-router";
import type { Coin } from "../../types/coin";

interface CoinCardProps {
    coin: Coin
}

function CoinCard({ coin }: CoinCardProps) {
    const change = coin.price_change_percentage_24h
    return (
        <Link
            to={`/coin/${coin.id}`}
            key={coin.id}
            className="rounded-xl border p-4 border-line transition-all duration-300  ease-in-out hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(34,211,238,0.2)]"
        >
            <div
                className="mb-3 flex items-center gap-3"
            >
                <img src={coin.image} alt={coin.name} className="h-10 w-10" />
                <div>
                    <h2 className="font-semibold">{coin.name}</h2>
                    <p className="text-sm text-muted">{coin.symbol.toUpperCase()}</p>
                </div>
            </div>
            <p>Price: ${coin.current_price?.toLocaleString() ?? "—"}</p>
            <p className={change !== null && change >= 0 ? "text-green-500" : "text-red-500"}>
                Change 24h: {change !== null ? `${change.toFixed(2)}%` : "—"}
            </p>
            <p>Market Cap: ${coin.market_cap?.toLocaleString() ?? "—"}</p>
        </Link>
    );
}

export default CoinCard;