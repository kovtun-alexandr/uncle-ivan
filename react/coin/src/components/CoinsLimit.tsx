import type { Limit } from "../constants/limits";

function CoinsLimit({ limit, onLimitChange }: { limit: Limit; onLimitChange: (newLimit: Limit) => void }) {
    const options = [5, 10, 25, 50];
    return (
        <label className="flex items-center gap-2 text-sm text-muted">
            <span>Show coins:</span>

            <select
                value={limit}
                onChange={(e) => onLimitChange(Number(e.target.value) as Limit)}
                className="cursor-pointer rounded-lg border border-line bg-page px-4 py-2 text-sm text-heading outline-none transition-colors hover:border-accent/60 focus:border-accent focus:ring-2 focus:ring-accent/25"
            >
                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </label>
    );
}

export default CoinsLimit;