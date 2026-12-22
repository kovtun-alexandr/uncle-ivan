import { formatDate, formatNumber, formatPercentage, formatUSD } from "../../utils/formatters";
import type { CoinDetails } from "../../types/coinDetails";

interface CoinStatsProps {
    coinDetails: CoinDetails;
}

function Stat({ label, value, colored }: { label: string; value: string; colored?: number | null }) {
    const color =
        colored == null ? "" : colored >= 0 ? "text-green-500" : "text-red-500";
    return (
        <div className="rounded-lg border border-line p-3">
            <p className="text-sm text-muted">{label}</p>
            <p className={`font-semibold ${color}`}>{value}</p>
        </div>
    );
}

function CoinStats({ coinDetails }: CoinStatsProps) {
    const m = coinDetails.market_data;
    const homepage = coinDetails.links.homepage.find((url) =>
        /^https?:\/\//i.test(url.trim())
    );
    return (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <Stat label="Max 24h" value={formatUSD(m.high_24h.usd)} />
            <Stat label="Min 24h" value={formatUSD(m.low_24h.usd)} />
            <Stat label="Change 7d" value={formatPercentage(m.price_change_percentage_7d)} colored={m.price_change_percentage_7d} />
            <Stat label="Change 30d" value={formatPercentage(m.price_change_percentage_30d)} colored={m.price_change_percentage_30d} />
            <Stat label="Change 1y" value={formatPercentage(m.price_change_percentage_1y)} colored={m.price_change_percentage_1y} />
            <Stat label="Market Cap" value={formatUSD(m.market_cap.usd)} />
            <Stat label="Total Volume" value={formatUSD(m.total_volume.usd)} />
            <Stat label="All-Time High" value={`${formatUSD(m.ath.usd)} (${formatDate(m.ath_date.usd)})`} />
            <Stat label="Circulating Supply" value={formatNumber(m.circulating_supply)} />
            <Stat label="Max Supply" value={m.max_supply == null ? "∞" : formatNumber(m.max_supply)} />
            <Stat label="Genesis Date" value={formatDate(coinDetails.genesis_date)} />
            {homepage && (
                <a
                    href={homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col justify-between rounded-lg border border-line p-3 text-accent hover:underline"
                >
                    <span className="text-sm text-muted">Official Website</span>
                    <span className="font-semibold">Visit Website ↗</span>
                </a>
            )}
        </div>
    );
}

export default CoinStats;