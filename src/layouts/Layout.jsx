import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import UserBadge from "../components/UserBadge";
import Footer from "../components/Footer";

function Layout() {
  return (
    <div
      className="layout-container"
      style={{
        paddingTop: "100px",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Navbar />

      <UserBadge />

      <main className="main-content" style={{ flex: 1 }}>
        <div className="page-container">
          <Outlet />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Layout;
