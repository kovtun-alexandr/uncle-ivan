import type { CoinDetails } from "../../types/coinDetails";
import { formatPercentage, formatUSD } from "../../utils/formatters";

interface CoinPriceProps {
    coinDetails: CoinDetails;
}

function CoinPrice({ coinDetails }: CoinPriceProps) {
    const m = coinDetails.market_data;
    return (
        <div>
            <p className="text-4xl font-bold">{formatUSD(m.current_price.usd)}</p>
            <p>
                <span
                    className={
                        (m.price_change_percentage_24h ?? 0) >= 0 ? "text-green-500" : "text-red-500"
                    }
                >
                    {formatPercentage(m.price_change_percentage_24h)}
                </span>
                {' in 24 hours'}
            </p>
        </div>
    );
}

export default CoinPrice;