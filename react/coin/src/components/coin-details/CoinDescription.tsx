import { useState } from "react";

function CoinDescription({ description }: { description: string }) {
    const [expanded, setExpanded] = useState(false)
    return (
        <div>
            <h3 className="mb-2 text-lg font-semibold">Description</h3>
            <p className={`whitespace-pre-line ${expanded ? "" : "line-clamp-6"}`}>
                {description}
            </p>
            <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="mt-2 text-accent hover:underline"
            >
                {expanded ? "Show less" : "Show more"}
            </button>
        </div>
    );
}

export default CoinDescription;