import { Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";
import Home from "./pages/Home";
import ItemDetailContainer from "./pages/ItemDetailContainer";
import Carrito from "./pages/Carrito";
import SobreMi from "./pages/SobreMi";
import ScrollToTop from "./components/ScrollToTop"; 
import Gestion from "./pages/Gestion";
import Login from "./pages/Login"; 
import RutaProtegida from "./components/RutaProtegida"; 
import GestionCupones from "./pages/GestionCupones";
import Cursos from "./pages/Cursos"; // Ya está importado

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="categoria/:categoria" element={<Home />} />
          <Route path="cursos" element={<Cursos />} /> {/* AQUI ESTABA EL ERROR: Faltaba esta línea */}
          <Route path="producto/:id" element={<ItemDetailContainer/>} />
          <Route path="carrito" element={<Carrito />} />
          <Route path="sobre-mi" element={<SobreMi />} />
          <Route path="login" element={<Login />} />
          
          {/* Rutas protegidas de administración */}
          <Route path="/admin/cupones" element={
            <RutaProtegida>
              <GestionCupones />
            </RutaProtegida>
          } />
          
          <Route path="gestion" element={
            <RutaProtegida>
              <Gestion />
            </RutaProtegida>
          } />
        </Route>
      </Routes>
    </>
  );
}

export default App;