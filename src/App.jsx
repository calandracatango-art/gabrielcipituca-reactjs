import { Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";
import Home from "./pages/Home";
import ItemDetailContainer from "./pages/ItemDetailContainer";
import Carrito from "./pages/Carrito";
import SobreMi from "./pages/SobreMi";
import ScrollToTop from "./components/ScrollToTop"; // Importamos el componente
import Gestion from "./pages/Gestion";
import Login from "./pages/Login"; 
import Registro from "./pages/Registro"; 
import RutaProtegida from "./components/RutaProtegida"; 
import GestionCupones from "./pages/GestionCupones";
import Cursos from "./pages/Cursos";
import FinalizarCompra from "./components/FinalizarCompra";

function App() {
  return (
    <>
      <ScrollToTop /> {/* Esto escucha el cambio de ruta y hace scroll */}
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="categoria/:categoria" element={<Home />} />
          <Route path="cursos" element={<Cursos />} />
          <Route path="producto/:id" element={<ItemDetailContainer/>} />
          <Route path="carrito" element={<Carrito />} />
          <Route path="sobre-mi" element={<SobreMi />} />
          <Route path="login" element={<Login />} />
          <Route path="registro" element={<Registro />} />
          <Route path="/finalizar-compra" element={<FinalizarCompra />} />
          <Route path="admin/cupones" element={
            <RutaProtegida requiereAdmin={true}>
              <GestionCupones />
            </RutaProtegida>
          } />
          
          <Route path="gestion" element={
            <RutaProtegida requiereAdmin={true}>
              <Gestion />
            </RutaProtegida>
          } />
        </Route>
      </Routes>
    </>
  );
}

export default App;