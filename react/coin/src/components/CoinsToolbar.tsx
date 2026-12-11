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
    limit: number;
    sort: string;
    onFilterChange: (newFilter: string) => void;
    onLimitChange: (newLimit: number) => void;
    onSortChange: (newSort: string) => void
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