import { Link } from "react-router";

function NotFoundPage() {
    return (
        <>
            <title>Page not found — Coin</title>
            <section className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
                <span className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
                    Error 404
                </span>

                <h1 className="mb-4 text-8xl font-bold tracking-tight text-heading sm:text-9xl">
                    404
                </h1>

                <h2 className="mb-3 text-2xl font-semibold text-heading">
                    Page not found
                </h2>

                <p className="mb-8 max-w-md text-muted">
                    Sorry, the page you are looking for doesn't exist or has been moved.
                </p>

                <Link
                    to="/"
                    className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
                >
                    Back to home
                </Link>
            </section>
        </>
    );
}

export default NotFoundPage;