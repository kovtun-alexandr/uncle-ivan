import { Link } from "react-router";

function BackToCoinsLink({ children }: { children?: React.ReactNode }) {
    return (
        <Link
            to="/"
            className="inline-flex self-start items-center gap-2 rounded-lg border border-cyan-400/20 bg-cyan-400/5 px-4 py-2.5 text-sm font-medium text-cyan-400 transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:shadow-[0_8px_25px_rgba(34,211,238,0.15)]"
        >
            {children}
        </Link>
    );
}

export default BackToCoinsLink;