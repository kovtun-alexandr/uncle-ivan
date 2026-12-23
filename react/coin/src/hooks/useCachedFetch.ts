import { useEffect, useRef, useState } from "react";

interface CacheEntry<T> {
    data: T;
    expiresAt: number;
}

const cache = new Map<string, CacheEntry<unknown>>();
const DEFAULT_TTL = 60_000;

export function useCachedFetch<T>(
    key: string | null,
    fetcher: (signal: AbortSignal) => Promise<T>,
    ttl = DEFAULT_TTL
) {
    const cached = key ? (cache.get(key) as CacheEntry<T> | undefined) : undefined;
    const isFresh = cached !== undefined && cached.expiresAt > Date.now();

    const [data, setData] = useState<T | null>(isFresh ? cached.data : null);
    const [loading, setLoading] = useState(Boolean(key) && !isFresh);
    const [error, setError] = useState<string | null>(null);
    const [attempt, setAttempt] = useState(0);

    const fetcherRef = useRef(fetcher);
    useEffect(() => {
        fetcherRef.current = fetcher;
    });

    useEffect(() => {
        if (!key) return;

        const currentKey = key;
        const entry = cache.get(currentKey) as CacheEntry<T> | undefined;

        if (attempt === 0 && entry && entry.expiresAt > Date.now()) {
            setData(entry.data);
            setLoading(false);
            setError(null);
            return;
        }

        const controller = new AbortController();

        async function load() {
            setLoading(true);
            setError(null);
            try {
                const result = await fetcherRef.current(controller.signal);
                if (!controller.signal.aborted) {
                    cache.set(currentKey, {
                        data: result,
                        expiresAt: Date.now() + ttl,
                    });
                    setData(result);
                }
            } catch (err) {
                if (err instanceof Error && err.name === "AbortError") return;
                setError(err instanceof Error ? err.message : "Unknown error");
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }

        load();
        return () => controller.abort();
        // attempt is a retry trigger: changing it re-runs the effect
        // oxlint-disable-next-line react/exhaustive-effect-dependencies
    }, [key, ttl, attempt]);

    const refetch = () => {
        if (key) cache.delete(key);
        setAttempt((n) => n + 1);
    };

    return {
        data: key ? data : null,
        loading: Boolean(key) && loading,
        error: key ? error : null,
        refetch,
    };
}