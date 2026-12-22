import { useEffect, useState } from "react"
import type { CoinChartPoint } from "../types/coinChartPoint"
import { fetchCoinChartData } from "../api/coins"

export function useCoinChartPoint(id: string | undefined, days: number) {
    const [chartData, setChartData] = useState<CoinChartPoint[] | null>(null)
    const [loading, setLoading] = useState(Boolean(id))
    const [error, setError] = useState<string | null>(null)
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        if (!id) return

        const coinId = id
        const controller = new AbortController()

        async function loadCoinChartData() {
            setLoading(true)
            setError(null)
            try {
                setChartData(await fetchCoinChartData(coinId, days, controller.signal))
            } catch (err) {
                if (err instanceof Error && err.name === "AbortError") return
                setError(err instanceof Error ? err.message : "Unknown error")
            } finally {
                if (!controller.signal.aborted) setLoading(false)
            }
        }

        loadCoinChartData()
        return () => controller.abort()
        // attempt is a retry trigger: changing it re-runs the effect
        // oxlint-disable-next-line react/exhaustive-effect-dependencies
    }, [id, days, attempt])

    const refetch = () => setAttempt((n) => n + 1)

    return {
        chartData,
        loading: Boolean(id) && loading,
        error,
        refetch
    }
}