import { Link } from "react-router";

function BackToCoinsLink({ children }: { children?: React.ReactNode }) {
    return (
        <Link
            to="/"
            className="text-accent hover:underline"
        >
            {children}
        </Link>
    );
}

export default BackToCoinsLink;