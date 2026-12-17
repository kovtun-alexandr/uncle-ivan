function CoinsFilter({ filter, onFilterChange }: { filter: string; onFilterChange: (newFilter: string) => void }) {
    return (
        <label className="block">
            <span className="sr-only">Filter coins by name or symbol</span>
            <input
                type="text"
                placeholder="Filter by name or symbol..."
                value={filter}
                onChange={(e) => onFilterChange(e.target.value)}
                className="w-full sm:w-72 px-4 py-2 text-sm text-heading bg-page border border-line rounded-lg placeholder:text-muted hover:border-accent/60 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/25 transition-colors"
            />
        </label>
    );
}

export default CoinsFilter;