import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import Footer from "./Footer";
import "./layout.css";

export default function Layout() {

    return(
        <div className="app-shell">
            <NavBar />
            <main className="app-main">
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}