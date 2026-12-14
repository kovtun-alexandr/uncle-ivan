import type { SortKey } from "../utils/sortCoins";
import type { Limit } from "../constants/limits";
import CoinsFilter from "./CoinsFilter";
import CoinsLimit from "./CoinsLimit";
import CoinsSort from "./CoinsSort";

function CoinsToolbar({
    filter,
    limit,
    sort,
    onFilterChange,
    onLimitChange,
    onSortChange
}: {
    filter: string;
    limit: Limit;
    sort: SortKey;
    onFilterChange: (newFilter: string) => void;
    onLimitChange: (newLimit: Limit) => void;
    onSortChange: (newSort: SortKey) => void
}) {
    return (
        <div
            className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 p-4 rounded-md shadow-md border border-line bg-page"
        >
            <CoinsSort sort={sort} onSortChange={onSortChange} />
            <CoinsFilter filter={filter} onFilterChange={onFilterChange} />
            <CoinsLimit limit={limit} onLimitChange={onLimitChange} />
        </div>
    );
}

export default CoinsToolbar;