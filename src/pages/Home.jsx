import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Item from "../components/Item";
import Formulario from "../components/Formulario";
import { FormularioContainer } from "../components/FormularioProducto/FormularioContainer";

const Home = () => {
  const [productos, setProductos] = useState([]);
  const { categoria } = useParams();

  useEffect(() => {
    fetch("/data/productos.json")
      .then((res) => res.json())
      .then((data) => setProductos(data));
  }, []);

  const listaMostrada = categoria
    ? productos.filter((p) => p.categoria.toLowerCase() === categoria.toLowerCase())
    : productos;

  const bannerOnline = productos.find((p) => p.categoria === "online");

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 20px", width: "100%" }}>
      
      {!categoria && bannerOnline && (
        <div style={{ 
          backgroundImage: 'url(/imagenes/Home.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          padding: '60px 40px',
          borderRadius: '15px',
          marginBottom: '50px',
          textAlign: 'center',
          border: '2px solid #e67e22',
          position: 'relative'
        }}>
          <div style={{ backgroundColor: "rgba(0,0,0,0.6)", padding: "20px", borderRadius: "10px" }}>
            <h2 style={{ color: "#fff", fontSize: "2.5em", margin: "0 0 10px 0" }}>CLASE DE PRUEBA 🔥 GRATIS!</h2>
            <p style={{ color: "#fff", fontSize: "1.2em", margin: "0 0 20px 0" }}>Desde cualquier parte del mundo vía Zoom.</p>
            <a href="https://wa.me/5491167572267" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
              <button style={{ backgroundColor: "#27ae60", color: "#fff", padding: "15px 35px", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>
                Consultar por WhatsApp
              </button>
            </a>
          </div>
        </div>
      )}

      <div className="grid-custom">
        {listaMostrada.length > 0 ? (
          listaMostrada.map((prod) => <Item key={prod.id} prod={prod} />)
        ) : (
          <p style={{ color: "white", textAlign: "center", gridColumn: "1/-1" }}>
            No se encontraron productos.
          </p>
        )}
      </div>

      <hr style={{ margin: "50px 0", borderColor: "#333" }} />
      <FormularioContainer />
      <hr style={{ margin: "50px 0", borderColor: "#333" }} />
      <Formulario />
    </div>
  );
};

export default Home;