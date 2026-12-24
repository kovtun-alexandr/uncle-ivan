import { Link } from "react-router";
import type { Coin } from "../../types/coin";
import { formatPercentage, formatUSD } from "../../utils/formatters";

interface CoinCardProps {
    coin: Coin
    search: string
}

function CoinCard({ coin, search }: CoinCardProps) {
    const change = coin.price_change_percentage_24h
    const changeColor =
        change == null ? "text-muted" : change >= 0 ? "text-green-500" : "text-red-500";
    return (
        <Link
            to={`/coin/${coin.id}`}
            state={{ fromSearch: search }}
            className="rounded-xl border border-line p-4 transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(34,211,238,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
            <div
                className="mb-3 flex items-center gap-3"
            >
                <img
                    src={coin.image}
                    alt={coin.name}
                    loading="lazy"
                    className="size-10"
                />
                <div>
                    <h2 className="font-semibold">{coin.name}</h2>
                    <p className="text-sm text-muted">{coin.symbol.toUpperCase()}</p>
                </div>
            </div>
            <p>Rank: {coin.market_cap_rank != null ? `#${coin.market_cap_rank}` : "—"}</p>
            <p>Price: {formatUSD(coin.current_price)}</p>
            <p>Volume (24h): {formatUSD(coin.total_volume)}</p>
            <p>Change 24h: {' '}
                <span className={changeColor}>
                    {formatPercentage(change)}
                </span>
            </p>
            <p>Market Cap: {formatUSD(coin.market_cap)}</p>
        </Link>
    );
}

export default CoinCard;