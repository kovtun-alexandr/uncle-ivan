import type { SortKey } from "../utils/sortCoins";
import CoinsFilter from "./CoinsFilter";
import CoinsSort from "./CoinsSort";

function CoinsToolbar({
    filter,
    sort,
    onFilterChange,
    onSortChange
}: {
    filter: string;
    sort: SortKey;
    onFilterChange: (newFilter: string) => void;
    onSortChange: (newSort: SortKey) => void
}) {
    return (
        <div
            className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 p-4 rounded-md shadow-md border border-line bg-page"
        >
            <CoinsSort sort={sort} onSortChange={onSortChange} />
            <CoinsFilter filter={filter} onFilterChange={onFilterChange} />
        </div>
    );
}

export default CoinsToolbar;