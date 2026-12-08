import logo from "../../assets/logo.svg";

function Header() {
    return (
        <header
            className="flex items-center gap-3 border-b p-4 border-line"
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