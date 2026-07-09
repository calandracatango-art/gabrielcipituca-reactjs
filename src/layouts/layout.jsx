import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar"; 
import UserBadge from "../components/UserBadge"; 
import Footer from "../components/Footer";

function Layout() {
  return (
    /* CAMBIO 1: Agregamos minHeight: '100vh' y display: 'flex' 
       Esto asegura que el footer siempre esté al fondo si la página tiene poco contenido.
    */
    <div className="layout-container" style={{ paddingTop: '100px', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      <Navbar />
      
      {/* CAMBIO 2: UserBadge ahora es parte del flujo normal.
         Al no tener 'position: absolute', empuja suavemente el <main> hacia abajo.
         Esto garantiza que en celulares, tablets o PCs, el saludo esté siempre 
         bien posicionado sin encimarse con otros elementos.
      */}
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