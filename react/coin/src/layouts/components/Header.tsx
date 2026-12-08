import logo from "../../assets/logo.svg";

function Header() {
    return (
        <header
            className="flex items-center gap-3 border-b border-gray-200 p-4 dark:border-gray-700"
        >
            <img
                src={logo}
                alt="Coin Logo"
                className="h-8 w-8"
            />
            <span className="text-xl font-semibold">Coin</span>
        </header>
    );
}

export default Header;