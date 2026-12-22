import { useEffect, useState } from "react"
import type { CoinDetails } from "../types/coinDetails"
import { fetchCoinDetails } from "../api/coins"

export function useCoinDetails(id: string | undefined) {
    const [coinDetails, setCoinDetails] = useState<CoinDetails | null>(null)
    const [loading, setLoading] = useState(Boolean(id))
    const [error, setError] = useState<string | null>(null)
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        if (!id) return;

        const coinId = id
        const controller = new AbortController()

        async function loadCoinDetails() {
            setLoading(true)
            setError(null)

            try {
                setCoinDetails(await fetchCoinDetails(coinId, controller.signal))
            } catch (err) {
                if (err instanceof Error && err.name === "AbortError") return
                setError(err instanceof Error ? err.message : "Unknown error")
            } finally {
                if (!controller.signal.aborted) setLoading(false)
            }
        }

        loadCoinDetails()
        return () => controller.abort()
        // attempt is a retry trigger: changing it re-runs the effect
        // oxlint-disable-next-line react/exhaustive-effect-dependencies
    }, [id, attempt])

    const refetch = () => setAttempt((n) => n + 1)

    return {
        coinDetails,
        loading: Boolean(id) && loading,
        error,
        refetch
    }
}