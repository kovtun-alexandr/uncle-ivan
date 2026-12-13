function Loading() {
    return (
        <output
            role="status"
            aria-live="polite"
            className="flex items-center justify-center py-16"
        >
            <svg
                viewBox="0 0 100 100"
                className="h-20 w-20 motion-safe:animate-coin-flip"
                aria-hidden="true"
            >
                <defs>
                    <linearGradient id="coin-gradient" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#fde68a" />
                        <stop offset="100%" stopColor="#f59e0b" />
                    </linearGradient>
                </defs>
                <circle cx="50" cy="50" r="46" fill="url(#coin-gradient)" stroke="#b45309" strokeWidth="4" />
                <circle cx="50" cy="50" r="36" fill="none" stroke="#b45309" strokeWidth="2" strokeDasharray="3 4" />
                <text
                    x="50"
                    y="64"
                    textAnchor="middle"
                    fontSize="40"
                    fontWeight="700"
                    fill="#92400e"
                >
                    $
                </text>
            </svg>
            <span className="sr-only">Loading...</span>
        </output>
    );
}

export default Loading;