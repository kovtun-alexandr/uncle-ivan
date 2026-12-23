interface EmptyStateProps {
    message: string;
    actionLabel?: string;
    onAction?: () => void;
}

function EmptyState({ message, actionLabel, onAction }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center gap-3 py-12 text-center">
            <svg
                viewBox="0 0 24 24"
                className="h-10 w-10 text-muted"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>

            <p className="text-muted">{message}</p>

            {actionLabel && onAction && (
                <button
                    type="button"
                    onClick={onAction}
                    className="rounded-lg border border-line px-4 py-2 text-sm text-heading transition-colors hover:bg-line/40 cursor-pointer"
                >
                    {actionLabel}
                </button>
            )}
        </div>
    );
}

export default EmptyState;