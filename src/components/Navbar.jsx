import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { FaMusic } from "react-icons/fa";

const Navbar = () => {
  const { getCartQuantity } = useCart();
  const totalItems = getCartQuantity();

  const linkStyle = { color: '#888', textDecoration: 'none', padding: '15px', display: 'block', transition: '0.3s' };
  
  // Función para estilos activos (resalta el enlace actual)
  const activeStyle = ({ isActive }) => ({ 
    ...linkStyle, 
    color: isActive ? '#fff' : '#888', 
    borderBottom: isActive ? '2px solid #e67e22' : 'none' 
  });

  return (
    <nav style={{ position: 'fixed', top: 0, width: '100%', backgroundColor: '#111', zIndex: 1000, height: '100px', display: 'flex', alignItems: 'center' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', width: '100%', padding: '0 40px' }}>
        
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
           <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid #e67e22', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#e67e22' }}><FaMusic /></div>
           <span style={{ color: 'white', fontWeight: 'bold' }}>GABRIEL CIPITUCA</span>
        </Link>

        {/* MENÚ DESKTOP */}
        <div className="nav-links-desktop" style={{ display: 'flex', gap: '20px' }}>
          <NavLink to="/" style={activeStyle}>Inicio</NavLink>
          
          {/* BOTÓN CURSOS CON DESPLEGABLE Y CLICKEABLE */}
          <div className="dropdown" style={{ position: 'relative' }}>
            <NavLink to="/cursos" style={activeStyle}>Cursos ▼</NavLink>
            <div className="submenu" style={{ position: 'absolute', top: '100%', left: 0, backgroundColor: '#1a1a1a', display: 'none', flexDirection: 'column', minWidth: '180px' }}>
              <NavLink to="/categoria/principiante" style={linkStyle}>Principiantes</NavLink>
              <NavLink to="/categoria/teoria" style={linkStyle}>Teoría</NavLink>
              <NavLink to="/categoria/online" style={linkStyle}>Clases Online</NavLink>
              <NavLink to="/categoria/ensamble" style={linkStyle}>Ensamble</NavLink>
            </div>
          </div>

          <NavLink to="/sobre-mi" style={activeStyle}>Sobre Mí</NavLink>
          <NavLink to="/gestion" style={activeStyle}>Gestión</NavLink>
          <NavLink to="/admin/cupones" style={activeStyle}>Cupones</NavLink>
          <NavLink to="/carrito" style={activeStyle}>🛒 {totalItems > 0 && `(${totalItems})`}</NavLink>
        </div>
      </div>

      <style>{`
        .dropdown:hover .submenu { display: flex !important; }
        .submenu a:hover { background: #333; color: white; }
        @media (max-width: 768px) { .nav-links-desktop { display: none !important; } }
      `}</style>
    </nav>
  );
};

export default Navbar;