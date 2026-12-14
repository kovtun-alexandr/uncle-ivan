import { useLocation } from "react-router";
import type { Coin } from "../../types/coin";
import CoinCard from "./CoinCard";

interface CoinListProps {
    coins: Coin[]
}

function CoinList({ coins }: CoinListProps) {
    const location = useLocation();

    return (
        <div
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
            {coins.map((coin) => (
                <CoinCard
                    key={coin.id}
                    coin={coin}
                    search={location.search}
                />
            ))}
        </div>
    );
}

export default CoinList;