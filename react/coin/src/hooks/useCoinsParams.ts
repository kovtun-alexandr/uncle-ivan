import { useSearchParams } from "react-router";
import { SORT_OPTIONS, type SortKey } from "../utils/sortCoins";

const DEFAULT_SORT: SortKey = "market_cap";
const DEFAULT_PAGE = 1;

export function useCoinsParams() {
    const [params, setParams] = useSearchParams();

    const filter = params.get("q") ?? "";

    const sortParam = params.get("sort");
    const sort: SortKey =
        sortParam && Object.hasOwn(SORT_OPTIONS, sortParam)
            ? (sortParam as SortKey)
            : DEFAULT_SORT;

    const pageParam = Number(params.get("page"));
    const page =
        Number.isInteger(pageParam) && pageParam >= 1 ? pageParam : DEFAULT_PAGE;

    const update = (
        key: string,
        value: string | number,
        defaultValue: string | number,
        resetPage = false,
    ) => {
        setParams(
            (prev) => {
                const next = new URLSearchParams(prev);
                if (value === defaultValue || value === "") next.delete(key);
                else next.set(key, String(value));

                if (resetPage) next.delete("page");
                return next;
            },
            { replace: true },
        );
    };

    return {
        filter,
        sort,
        page,
        setFilter: (value: string) => update("q", value, "", true),
        setSort: (value: SortKey) => update("sort", value, DEFAULT_SORT, true),
        setPage: (value: number) => update("page", value, DEFAULT_PAGE),
    };
}