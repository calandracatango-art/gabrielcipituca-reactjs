
import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { FaMusic, FaBars, FaTimes } from "react-icons/fa";
import {
  getFirestore,
  collection,
  onSnapshot,
} from "firebase/firestore";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { getCartQuantity } = useCart();
  const totalItems = getCartQuantity();
  const { usuario, logout } = useAuth();

  const [servicios, setServicios] = useState([]);
  const [menuAbierto, setMenuAbierto] = useState(false);

  useEffect(() => {
    const db = getFirestore();
    const colRef = collection(db, "servicios");

    const unsubscribe = onSnapshot(
      colRef,
      (snapshot) => {
        const lista = snapshot.docs.map((documento) => ({
          id: documento.id,
          ...documento.data(),
        }));

        setServicios(lista);
      },
      (error) => {
        console.error("Error al obtener servicios del Navbar:", error);
        setServicios([]);
      }
    );

    return () => unsubscribe();
  }, []);

  const linkStyle = {
    color: "#888",
    textDecoration: "none",
    padding: "15px",
    display: "block",
    transition: "0.3s",
  };

  const activeStyle = ({ isActive }) => ({
    ...linkStyle,
    color: isActive ? "#fff" : "#888",
    borderBottom: isActive ? "2px solid #e67e22" : "none",
  });

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        backgroundColor: "#111",
        zIndex: 1000,
        height: "100px",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          width: "100%",
          padding: "0 40px",
          alignItems: "center",
        }}
      >
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              border: "2px solid #e67e22",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#e67e22",
            }}
          >
            <FaMusic />
          </div>

          <span style={{ color: "white", fontWeight: "bold" }}>
            GABRIEL CIPITUCA
          </span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuAbierto(!menuAbierto)}
          style={{
            background: "none",
            border: "none",
            color: "white",
            fontSize: "24px",
            cursor: "pointer",
            display: "none",
          }}
        >
          {menuAbierto ? <FaTimes /> : <FaBars />}
        </button>

        <div
          className={`nav-links ${menuAbierto ? "open" : ""}`}
          style={{
            display: "flex",
            gap: "20px",
            alignItems: "center",
          }}
        >
          <NavLink
            to="/"
            style={activeStyle}
            onClick={() => setMenuAbierto(false)}
          >
            Inicio
          </NavLink>

          <div className="dropdown" style={{ position: "relative" }}>
            <NavLink
              to="/cursos"
              style={activeStyle}
              onClick={() => setMenuAbierto(false)}
            >
              Cursos ▼
            </NavLink>

            <div
              className="submenu"
              style={{
                position: "absolute",
                top: "100%",
                left: 0,
                backgroundColor: "#1a1a1a",
                display: "none",
                flexDirection: "column",
                minWidth: "180px",
              }}
            >
              {servicios.map((curso) => (
                <Link
                  key={curso.id}
                  to={`/producto/${curso.id}`}
                  style={linkStyle}
                  onClick={() => setMenuAbierto(false)}
                >
                  {curso.nombre}
                </Link>
              ))}
            </div>
          </div>

          <NavLink
            to="/sobre-mi"
            style={activeStyle}
            onClick={() => setMenuAbierto(false)}
          >
            Sobre Mí
          </NavLink>

          {usuario?.rol === "admin" && (
            <>
              <NavLink
                to="/gestion"
                style={activeStyle}
                onClick={() => setMenuAbierto(false)}
              >
                Gestión
              </NavLink>

              <NavLink
                to="/admin/cupones"
                style={activeStyle}
                onClick={() => setMenuAbierto(false)}
              >
                Cupones
              </NavLink>
            </>
          )}

          <NavLink
            to="/carrito"
            style={activeStyle}
            onClick={() => setMenuAbierto(false)}
          >
            🛒 {totalItems > 0 && `(${totalItems})`}
          </NavLink>

          {usuario ? (
            <button
              onClick={() => {
                logout();
                setMenuAbierto(false);
              }}
              style={{
                ...linkStyle,
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#e74c3c",
              }}
            >
              Cerrar Sesión
            </button>
          ) : (
            <NavLink
              to="/login"
              style={activeStyle}
              onClick={() => setMenuAbierto(false)}
            >
              Ingresar
            </NavLink>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .menu-toggle { display: block !important; }
          .nav-links {
            display: none !important;
            flex-direction: column;
            position: absolute;
            top: 100px;
            left: 0;
            width: 100%;
            background: #111;
            padding: 20px;
            gap: 10px;
          }
          .nav-links.open { display: flex !important; }
          .dropdown { width: 100%; text-align: center; }
          .submenu { position: static !important; width: 100%; }
        }
        .dropdown:hover .submenu { display: flex !important; }
        .submenu a:hover { background: #333; color: white; }
      `}</style>
    </nav>
  );
};

export default Navbar;
