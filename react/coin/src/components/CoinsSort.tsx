import { SORT_OPTIONS, type SortKey } from "../utils/sortCoins";

function CoinsSort({ sort, onSortChange }: { sort: SortKey; onSortChange: (newSort: SortKey) => void }) {


    return (
        <label className="flex items-center gap-2 text-sm text-muted" >
            <span className="shrink-0 whitespace-nowrap">Sort by:</span>
            <select
                value={sort}
                onChange={(e) => onSortChange(e.target.value as SortKey)}
                className="min-w-0 flex-1 sm:flex-initial cursor-pointer rounded-lg border border-line bg-page px-4 py-2 text-sm text-heading outline-none transition-colors hover:border-accent/60 focus:border-accent focus:ring-2 focus:ring-accent/25"
            >
                {Object.entries(SORT_OPTIONS).map(([value, { label }]) => (
                    <option key={value} value={value}>{label}</option>
                ))}
            </select>
        </label >
    );
}

export default CoinsSort;