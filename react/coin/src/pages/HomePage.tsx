import CoinList from "../components/coin/CoinList";
import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import { useCoins } from "../hooks/useCoins";

function HomePage() {
    const { coins, loading, error, refetch } = useCoins(10)
    return (
        <section>
            {loading && <Loading />}
            {error && <ErrorMessage message={error} onRetry={refetch} />}
            {!loading && !error && (
                <CoinList coins={coins} />
            )}
        </section>
    );
}

export default HomePage;