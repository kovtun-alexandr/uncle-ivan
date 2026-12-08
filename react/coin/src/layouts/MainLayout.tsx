import { Outlet } from "react-router";
import Header from "./components/Header";

function MainLayout() {
    return (
        <>
            <Header />
            <main
                className="p-4"
            >
                <Outlet />
            </main>
        </>
    );
}

export default MainLayout;