interface ErrorMessageProps {
    message: string
    onRetry?: () => void;
}
function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
    return (
        <div
            role="alert"
            className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900 dark:bg-red-950"
        >
            <svg
                viewBox="0 0 24 24"
                className="h-10 w-10 text-red-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>

            <h2 className="font-semibold text-red-700 dark:text-red-300">
                Something went wrong
            </h2>
            <p className="text-sm text-red-600 dark:text-red-400">{message}</p>

            {onRetry && (
                <button
                    type="button"
                    onClick={onRetry}
                    className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600 cursor-pointer"
                >
                    Try again
                </button>
            )}
        </div>
    )
}

export default ErrorMessage;