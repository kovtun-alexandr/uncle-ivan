import CoinList from "../components/coin/CoinList";
import CoinsToolbar from "../components/CoinsToolbar";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import { useCoins } from "../hooks/useCoins";
import EmptyState from "../components/EmptyState";
import { useCoinsParams } from "../hooks/useCoinsParams";
import { useFilteredCoins } from "../hooks/useFilteredCoins";

function HomePage() {
    const { filter, sort, limit, setFilter, setSort, setLimit } = useCoinsParams();
    const { coins, loading, error, refetch } = useCoins(limit)
    const filteredCoins = useFilteredCoins(coins, filter, sort)

    const trimmedFilter = filter.trim();
    const isReady = !loading && !error;
    const isEmpty = isReady && filteredCoins.length === 0;

    return (
        <>
            <title>Coin</title>
            <section className="home-page space-y-4">
                <h1 className="text-2xl font-semibold">Coins</h1>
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

                {isEmpty && (
                    <EmptyState
                        message={
                            trimmedFilter
                                ? `No coins match "${trimmedFilter}"`
                                : "No coins available"
                        }
                        actionLabel={trimmedFilter ? "Clear search" : "Retry"}
                        onAction={trimmedFilter ? () => setFilter("") : refetch}
                    />
                )}

                {isReady && filteredCoins.length > 0 && (
                    <CoinList coins={filteredCoins} />
                )}
            </section>
        </>
    );
}

export default HomePage;