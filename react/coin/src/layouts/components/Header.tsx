import { Link, useLocation } from "react-router";
import logo from "../../assets/logo.svg";

function Header() {
    const location = useLocation();
    const isHomePage = location.pathname === "/";

    const content = (
        <>
            <img
                src={logo}
                alt="Coin Logo"
                className="h-8 w-8"
            />
            <span className="text-xl font-semibold">Coin</span>
        </>
    );

    return (
        <header className="flex items-center gap-3 border-b p-4 border-line">
            {isHomePage ? (
                content
            ) : (
                <Link to="/" className="flex items-center gap-3">
                    {content}
                </Link>
            )}
        </header>
    );
}

export default Header;