import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useCart } from "../context/CartContext"; 
import { FaMusic } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); 
  const { getCartQuantity } = useCart();
  const totalItems = getCartQuantity(); 
  const toggleMenu = () => setIsOpen(!isOpen);

  const linkStyle = {
    color: '#888888', textDecoration: 'none', fontWeight: '500',
    padding: '12px', transition: 'all 0.25s ease',
    display: 'block', borderBottom: '2px solid transparent' 
  };

  const activeStyle = ({ isActive }) => 
    isActive ? { ...linkStyle, color: '#ffffff', borderBottom: '2px solid #e67e22' } : linkStyle;

  return (
    <>
      <div style={{ height: '100px', width: '100%' }}></div>

      <nav style={{ 
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100px', 
        zIndex: 1000, backgroundColor: '#111111',
        borderBottom: '1px solid #222222', display: 'flex', alignItems: 'center'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto', width: '100%', padding: '0 40px' }}>
          
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '14px', textDecoration: 'none' }} onClick={() => setIsOpen(false)}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '38px', height: '38px', backgroundColor: '#1a1a1a', border: '2px solid #e67e22', borderRadius: '50%', color: '#e67e22' }}>
                <FaMusic size={16} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', lineHeight: '1.2' }}>
                <span style={{ color: '#ffffff', fontSize: '1.25em', fontWeight: 'bold', letterSpacing: '0.8px' }}>GABRIEL CIPITUCA</span>
                <span style={{ color: '#888888', fontSize: '0.72em', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1.5px', marginTop: '2px' }}>Formación Musical</span>
              </div>
            </Link>
          </div>
          
          <button onClick={toggleMenu} className="menu-hamburger-btn" style={{ 
            background: 'none', border: 'none', color: 'white', fontSize: '2em', cursor: 'pointer', display: 'none', padding: '10px' 
          }}>
            {isOpen ? "✕" : "☰"}
          </button>
          
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }} className="nav-links-desktop">
            <NavLink to="/" end style={activeStyle}>Inicio</NavLink>
            <NavLink to="/categoria/principiante" style={activeStyle}>Principiantes</NavLink>
            <NavLink to="/categoria/teoria" style={activeStyle}>Teoría</NavLink>
            <NavLink to="/categoria/online" style={activeStyle}>Clases Online</NavLink>
            <NavLink to="/categoria/ensamble" style={activeStyle}>Ensamble</NavLink>
            <NavLink to="/sobre-mi" style={activeStyle}>Sobre Mí</NavLink>
            {/* ENLACE DE GESTIÓN */}
            <NavLink to="/gestion" style={activeStyle}>Gestión</NavLink>
            <NavLink to="/carrito" style={activeStyle}>
              🛒 Carrito {totalItems > 0 && <span style={{ backgroundColor: '#e67e22', color: 'white', padding: '2px 8px', borderRadius: '10px', fontSize: '0.8em', marginLeft: '5px', fontWeight: 'bold' }}>{totalItems}</span>}
            </NavLink>
          </div>
        </div>

        {isOpen && (
          <div style={{ 
            position: 'absolute', top: '100px', left: 0, width: '100%', 
            height: 'calc(100vh - 100px)', backgroundColor: '#111111', 
            padding: '20px', display: 'flex', flexDirection: 'column', 
            gap: '10px', zIndex: 9999, overflowY: 'auto' 
          }}>
            <NavLink to="/" end style={activeStyle} onClick={toggleMenu}>Inicio</NavLink>
            <NavLink to="/categoria/principiante" style={activeStyle} onClick={toggleMenu}>Principiantes</NavLink>
            <NavLink to="/categoria/teoria" style={activeStyle} onClick={toggleMenu}>Teoría</NavLink>
            <NavLink to="/categoria/online" style={activeStyle} onClick={toggleMenu}>Clases Online</NavLink>
            <NavLink to="/categoria/ensamble" style={activeStyle} onClick={toggleMenu}>Ensamble</NavLink>
            <NavLink to="/sobre-mi" style={activeStyle} onClick={toggleMenu}>Sobre Mí</NavLink>
            {/* ENLACE DE GESTIÓN MÓVIL */}
            <NavLink to="/gestion" style={activeStyle} onClick={toggleMenu}>Gestión</NavLink>
            <NavLink to="/carrito" style={activeStyle} onClick={toggleMenu}>🛒 Carrito ({totalItems})</NavLink>
          </div>
        )}

        <style>{`
          @media (max-width: 768px) {
            .nav-links-desktop { display: none !important; }
            .menu-hamburger-btn { display: block !important; }
          }
        `}</style>
      </nav>
    </>
  );
};

export default Navbar;