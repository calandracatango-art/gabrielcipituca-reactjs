import { Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";
import Home from "./pages/Home";
import ItemDetailContainer from "./pages/ItemDetailContainer";
import Carrito from "./pages/Carrito";
import SobreMi from "./pages/SobreMi";
import ScrollToTop from "./components/ScrollToTop"; 

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="categoria/:categoria" element={<Home />} />
          <Route path="producto/:id" element={<ItemDetailContainer />} />
          <Route path="carrito" element={<Carrito />} />
          <Route path="sobre-mi" element={<SobreMi />} />
        </Route>
      </Routes>
    </>
  );
}
export default App;