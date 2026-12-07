import { useState, useEffect } from "react"
import { fetchCoins } from "../api/coins"

export function useCoins() {
    const [coins, setCoins] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const controller = new AbortController()

        async function loadCoins() {
            try {
                const data = await fetchCoins(controller.signal)
                setCoins(data)
            } catch (err) {
                if (err instanceof Error && err.name === "AbortError") return
                setError(err instanceof Error ? err.message : "Unknown error")
            } finally {
                if (!controller.signal.aborted) setLoading(false)
            }
        }

        loadCoins()
        return () => controller.abort()
    }, [])

    return { coins, loading, error }
}