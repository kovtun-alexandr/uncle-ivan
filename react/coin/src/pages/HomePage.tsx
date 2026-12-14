import { useState } from "react";
import CoinList from "../components/coin/CoinList";
import CoinsToolbar from "../components/CoinsToolbar";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import { useCoins } from "../hooks/useCoins";
import { SORT_OPTIONS, type SortKey } from "../utils/sortCoins";
import EmptyState from "../components/EmptyState";

function HomePage() {
    const [limit, setLimit] = useState(10)
    const { coins, loading, error, refetch } = useCoins(limit)
    const [filter, setFilter] = useState('')
    const [sort, setSort] = useState<SortKey>('market_cap')

    function handleLimitChange(newLimit: number) {
        setLimit(newLimit)
    }

    function handleFilterChange(newFilter: string) {
        setFilter(newFilter)
    }

    const handleSortChange = (newSort: SortKey) => {
        setSort(newSort);
    }

    console.log(coins)

    const filteredCoins = coins
        .filter((coin) => {
            const query = filter.toLowerCase().trim()
            return (
                coin.name.toLowerCase().includes(query) ||
                coin.symbol.toLowerCase().includes(query)
            )
        })
        .sort(SORT_OPTIONS[sort].compare)

    return (
        <section className="home-page space-y-4">
            <CoinsToolbar
                filter={filter}
                limit={limit}
                sort={sort}
                onFilterChange={handleFilterChange}
                onLimitChange={handleLimitChange}
                onSortChange={handleSortChange}
            />

            {loading && <Loading />}
            {error && <ErrorMessage message={error} onRetry={refetch} />}

            {!loading && !error && filteredCoins.length === 0 && filter && (
                <EmptyState
                    message={`No coins match "${filter}"`}
                    actionLabel="Clear search"
                    onAction={() => setFilter("")}
                />
            )}

            {!loading && !error && (
                <CoinList coins={filteredCoins} />
            )}
        </section>
    );
}

export default HomePage;