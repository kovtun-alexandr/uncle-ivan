import { useState, useEffect } from "react"
import { fetchCoins } from "../api/coins"
import type { Coin } from "../types/coin"

export function useCoins(limit: number) {
    const [coins, setCoins] = useState<Coin[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        const controller = new AbortController()

        async function loadCoins() {
            setLoading(true)
            setError(null)
            try {
                setCoins(await fetchCoins(limit, controller.signal))
            } catch (err) {
                if (err instanceof Error && err.name === "AbortError") return
                setError(err instanceof Error ? err.message : "Unknown error")
            } finally {
                if (!controller.signal.aborted) setLoading(false)
            }
        }

        loadCoins()
        return () => controller.abort()
        // attempt is a retry trigger: changing it re-runs the effect
        // oxlint-disable-next-line react/exhaustive-effect-dependencies
    }, [limit, attempt])

    const refetch = () => setAttempt((n) => n + 1)

    return { coins, loading, error, refetch }
}