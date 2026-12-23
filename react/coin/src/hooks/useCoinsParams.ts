import { useSearchParams } from "react-router";
import { SORT_OPTIONS, type SortKey } from "../utils/sortCoins";

const DEFAULT_SORT: SortKey = "market_cap";

export function useCoinsParams() {
    const [params, setParams] = useSearchParams();

    const filter = params.get("q") ?? "";

    const sortParam = params.get("sort");
    const sort: SortKey =
        sortParam && Object.hasOwn(SORT_OPTIONS, sortParam)
            ? (sortParam as SortKey)
            : DEFAULT_SORT;

    const update = (key: string, value: string | number, defaultValue: string | number) => {
        setParams(
            (prev) => {
                const next = new URLSearchParams(prev);
                if (value === defaultValue || value === "") next.delete(key);
                else next.set(key, String(value));
                return next;
            },
            { replace: true },
        );
    };

    return {
        filter,
        sort,
        setFilter: (value: string) => update("q", value, ""),
        setSort: (value: SortKey) => update("sort", value, DEFAULT_SORT),
    };
}