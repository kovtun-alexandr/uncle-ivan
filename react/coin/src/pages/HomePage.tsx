import CoinList from "../components/coin/CoinList";
import CoinsToolbar from "../components/CoinsToolbar";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import { useCoins } from "../hooks/useCoins";
import EmptyState from "../components/EmptyState";
import { useCoinsParams } from "../hooks/useCoinParsms";
import { useFilteredCoins } from "../hooks/useFilteredCoins";

function HomePage() {
    const { filter, sort, limit, setFilter, setSort, setLimit } = useCoinsParams();
    const { coins, loading, error, refetch } = useCoins(limit)
    const filteredCoins = useFilteredCoins(coins, filter, sort)

    return (
        <section className="home-page space-y-4">
            <CoinsToolbar
                filter={filter}
                limit={limit}
                sort={sort}
                onFilterChange={setFilter}
                onLimitChange={setLimit}
                onSortChange={setSort}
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