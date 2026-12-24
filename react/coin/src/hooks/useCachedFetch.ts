import { useEffect, useRef, useState, useSyncExternalStore } from "react";

interface CacheEntry<T> {
    data: T;
    expiresAt: number;
}

const cache = new Map<string, CacheEntry<unknown>>();
const listeners = new Set<() => void>();
const DEFAULT_TTL = 60_000;

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}

function notify() {
    listeners.forEach((listener) => listener());
}

export function useCachedFetch<T>(
    key: string | null,
    fetcher: (signal: AbortSignal) => Promise<T>,
    ttl = DEFAULT_TTL
) {
    const entry = useSyncExternalStore(subscribe, () =>
        key ? (cache.get(key) as CacheEntry<T> | undefined) : undefined
    );

    const [errorState, setErrorState] = useState<{ key: string; message: string } | null>(null);
    const [attempt, setAttempt] = useState(0);

    const fetcherRef = useRef(fetcher);
    useEffect(() => {
        fetcherRef.current = fetcher;
    });

    useEffect(() => {
        if (!key) return;

        const currentKey = key;
        const existing = cache.get(currentKey);

        if (existing && existing.expiresAt > Date.now()) return;

        if (existing) {
            cache.delete(currentKey);
            notify();
        }

        const controller = new AbortController();

        async function load() {
            try {
                const result = await fetcherRef.current(controller.signal);
                if (controller.signal.aborted) return;

                cache.set(currentKey, { data: result, expiresAt: Date.now() + ttl });
                notify();
            } catch (err) {
                if (err instanceof Error && err.name === "AbortError") return;
                setErrorState({
                    key: currentKey,
                    message: err instanceof Error ? err.message : "Unknown error",
                });
            }
        }

        load();
        return () => controller.abort();
        // attempt is a retry trigger: changing it re-runs the effect
        // oxlint-disable-next-line react/exhaustive-effect-dependencies
    }, [key, ttl, attempt]);

    const refetch = () => {
        if (key) {
            cache.delete(key)
            notify()
        }
        setErrorState(null);
        setAttempt((n) => n + 1);
    };

    const error = key && errorState?.key === key ? errorState.message : null;

    return {
        data: entry?.data ?? null,
        loading: Boolean(key) && !entry && error === null,
        error,
        refetch,
    };
}