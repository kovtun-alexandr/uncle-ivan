import type { CoinDetails } from "../../types/coinDetails";

interface CoinHeaderProps {
    coinDetails: CoinDetails;
}

function CoinHeader({ coinDetails }: CoinHeaderProps) {
    return (
        <header className="flex items-center gap-4">
            <img src={coinDetails.image.large} alt="" className="h-16 w-16" />
            <div>
                <h2 className="text-2xl font-semibold">
                    {coinDetails.name}{" "}
                    <span className="text-base text-muted">{coinDetails.symbol.toUpperCase()}</span>
                </h2>
                {coinDetails.market_cap_rank && (
                    <p className="text-sm text-muted">Rank #{coinDetails.market_cap_rank}</p>
                )}
            </div>
        </header>
    );
}

export default CoinHeader;