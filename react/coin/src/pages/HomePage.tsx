import CoinList from "../components/coin/CoinList";
import CoinsToolbar from "../components/CoinsToolbar";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import { useCoins } from "../hooks/useCoins";
import EmptyState from "../components/EmptyState";
import { useCoinsParams } from "../hooks/useCoinsParams";
import { useFilteredCoins } from "../hooks/useFilteredCoins";
import Pagination from "../components/Pagination";

const ITEMS_PER_PAGE = 12;
const COINS_FETCH_LIMIT = 250

function HomePage() {
    const { filter, sort, page, setFilter, setSort, setPage } = useCoinsParams();
    const { coins, loading, error, refetch } = useCoins(COINS_FETCH_LIMIT)
    const filteredCoins = useFilteredCoins(coins, filter, sort)

    const totalPages = Math.max(1, Math.ceil(filteredCoins.length / ITEMS_PER_PAGE));
    const currentPage = Math.min(page, totalPages);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedCoins = filteredCoins.slice(startIndex, startIndex + ITEMS_PER_PAGE);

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
                    sort={sort}
                    onFilterChange={setFilter}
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

                {isReady && paginatedCoins.length > 0 && (
                    <>
                        <CoinList coins={paginatedCoins} />
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={setPage}
                        />
                    </>
                )}
            </section>
        </>
    );
}

export default HomePage;