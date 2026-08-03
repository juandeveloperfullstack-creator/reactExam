import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Header from "../components/Header";
import Footer from "../components/Footer";

const MainLayout = () => {
    return (
        <div>
            <Navbar />
            
            <Header />

            <main>
                <Outlet />
            </main>
            <br />
            <Footer />
        </div>
    )
}
export default MainLayout;

