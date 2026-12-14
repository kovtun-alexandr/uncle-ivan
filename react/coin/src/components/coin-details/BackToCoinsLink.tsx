import { Link, useLocation } from "react-router";

function BackToCoinsLink({ children }: { children?: React.ReactNode }) {
    const location = useLocation();
    const fromSearch = (location.state as { fromSearch?: string } | null)?.fromSearch ?? "";

    return (
        <Link to={{ pathname: "/", search: fromSearch }} className="text-accent hover:underline">
            {children}
        </Link>
    );
}

export default BackToCoinsLink;