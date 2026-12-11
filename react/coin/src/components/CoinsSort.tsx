function CoinsSort({ sort, onSortChange }: { sort: string; onSortChange: (newSort: string) => void }) {
    const options = [
        { value: 'market_cap', label: 'Market capitalization (from highest to lowest)' },
        { value: 'price_desc', label: 'Price (from highest to lowest)' },
        { value: 'price_asc', label: 'Price (from lowest to highest)' },
        { value: 'volume_desc', label: 'Volume (from highest to lowest)' },
        { value: 'volume_asc', label: 'Volume (from lowest to highest)' },
    ];

    return (
        <label className="flex items-center gap-2 text-sm text-muted">
            <span className="shrink-0 whitespace-nowrap">Sort by:</span>
            <select
                value={sort}
                onChange={(e) => onSortChange(e.target.value)}
                className="min-w-0 flex-1 sm:flex-initial cursor-pointer rounded-lg border border-line bg-page px-4 py-2 text-sm text-heading outline-none transition-colors hover:border-accent/60 focus:border-accent focus:ring-2 focus:ring-accent/25"
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </label>
    );
}

export default CoinsSort;