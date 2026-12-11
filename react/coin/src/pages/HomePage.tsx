import { useState } from "react";
import CoinList from "../components/coin/CoinList";
import CoinsToolbar from "../components/CoinsToolbar";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import { useCoins } from "../hooks/useCoins";

function HomePage() {
    const [limit, setLimit] = useState(10)
    const { coins, loading, error, refetch } = useCoins(limit)
    const [filter, setFilter] = useState('')
    const [sort, setSort] = useState('market_cap_desc')

    function handleLimitChange(newLimit: number) {
        setLimit(newLimit)
    }

    function handleFilterChange(newFilter: string) {
        setFilter(newFilter)
    }

    const handleSortChange = (newSort: string) => {
        setSort(newSort);
    }

    const filteredCoins = coins
        .filter((coin) => {
            const query = filter.toLowerCase().trim()
            return (
                coin.name.toLowerCase().includes(query) ||
                coin.symbol.toLowerCase().includes(query)
            )
        })
        .sort((a, b) => {
            switch (sort) {
                case 'market_cap_desc':
                    return (b.market_cap ?? 0) - (a.market_cap ?? 0)
                case 'price_desc':
                    return (b.current_price ?? 0) - (a.current_price ?? 0)
                case 'price_asc':
                    return (a.current_price ?? 0) - (b.current_price ?? 0)
                case 'change_desc':
                    return (b.price_change_percentage_24h ?? 0) - (a.price_change_percentage_24h ?? 0)
                case 'change_asc':
                    return (a.price_change_percentage_24h ?? 0) - (b.price_change_percentage_24h ?? 0)
                default:
                    return 0
            }
        })

    return (
        <section className="home-page space-y-4">
            {loading && <Loading />}
            {error && <ErrorMessage message={error} onRetry={refetch} />}
            {!loading && !error && (
                <>
                    <CoinsToolbar
                        filter={filter}
                        limit={limit}
                        sort={sort}
                        onFilterChange={handleFilterChange}
                        onLimitChange={handleLimitChange}
                        onSortChange={handleSortChange}
                    />
                    <CoinList coins={filteredCoins} />
                </>
            )}
        </section>
    );
}

export default HomePage;