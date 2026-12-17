import type { CoinDetails } from "../../types/coinDetails";
import { formatPercentage, formatUSD } from "../../utils/formatters";

interface CoinPriceProps {
    coinDetails: CoinDetails;
}

function CoinPrice({ coinDetails }: CoinPriceProps) {
    const m = coinDetails.market_data;
    const price_24h = m.price_change_percentage_24h
    const color = price_24h == null ? "" : price_24h >= 0 ? "text-green-500" : "text-red-500";
    return (
        <div>
            <p className="text-4xl font-bold">{formatUSD(m.current_price.usd)}</p>
            <p>
                <span
                    className={
                        color
                    }
                >
                    {formatPercentage(price_24h)}
                </span>
                {' in 24 hours'}
            </p>
        </div>
    );
}

export default CoinPrice;