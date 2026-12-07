import CoinList from "./components/coin/CoinList"
import ErrorMessage from "./components/ErrorMessage"
import Loading from "./components/Loading"
import { useCoins } from "./hooks/useCoins"

function App() {
  const { coins, loading, error, refetch } = useCoins(10)
  return (
    <>
      <header> Coin</header>
      <main>
        {loading && <Loading />}
        {error && <ErrorMessage message={error} onRetry={refetch} />}
        {!loading && !error && (
          <section>
            <CoinList coins={coins} />
          </section>
        )}
      </main>
    </>
  )
}

export default App
