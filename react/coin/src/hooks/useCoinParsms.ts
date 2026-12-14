import { useSearchParams } from "react-router";
import { SORT_OPTIONS, type SortKey } from "../utils/sortCoins";
import { DEFAULT_LIMIT, isLimit, type Limit } from "../constants/limits";

const DEFAULT_SORT: SortKey = "market_cap";

export function useCoinsParams() {
    const [params, setParams] = useSearchParams();

    // читаємо й перевіряємо: з URL може прийти що завгодно
    const filter = params.get("q") ?? "";

    const sortParam = params.get("sort");
    const sort: SortKey =
        sortParam && Object.hasOwn(SORT_OPTIONS, sortParam)
            ? (sortParam as SortKey)
            : DEFAULT_SORT;

    const limitParam = Number(params.get("limit"));
    const limit: Limit = isLimit(limitParam) ? limitParam : DEFAULT_LIMIT;

    // значення за замовчуванням в URL не пишемо, щоб адреса лишалась чистою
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
        limit,
        setFilter: (value: string) => update("q", value, ""),
        setSort: (value: SortKey) => update("sort", value, DEFAULT_SORT),
        setLimit: (value: Limit) => update("limit", value, DEFAULT_LIMIT),
    };
}