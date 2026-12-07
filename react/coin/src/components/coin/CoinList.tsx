import type { Coin } from "../../types/coin";
import CoinCard from "./CoinCard";

interface CoinListProps {
    coins: Coin[]
}

function CoinList({ coins }: CoinListProps) {
    return (
        <div
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
            {coins.map((coin) => (
                <CoinCard key={coin.id} coin={coin} />
            ))}
        </div>
    );
}

export default CoinList;