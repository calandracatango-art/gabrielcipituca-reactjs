import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import Item from "../components/Item";

const Home = () => {
  const [productos, setProductos] = useState([]);
  const { categoria } = useParams();

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "servicios"));
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProductos(data);
      } catch (error) {
        console.error("Error al obtener productos:", error);
      }
    };
    fetchProductos();
  }, []);

  const listaMostrada = categoria
    ? productos.filter((p) => p.categoria && p.categoria.toLowerCase() === categoria.toLowerCase())
    : productos;

  const bannerOnline = productos.find((p) => p.categoria === "online");

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px 20px", width: "100%" }}>
      
      {/* SECCIÓN DE BIENVENIDA MÁS COMPACTA */}
      {!categoria && (
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <h1 style={{ color: "#fff", fontSize: "2.5em", margin: "0 0 10px 0" }}>Bienvenidos a la Escuela de Música</h1>
          <p style={{ color: "#aaa", fontSize: "1.1em", margin: "0" }}>Explora nuestras clases diseñadas para todos los niveles.</p>
        </div>
      )}

      {/* BANNER DE CLASE GRATIS MÁS ARRIBA */}
      {!categoria && bannerOnline && (
        <div style={{ 
          backgroundImage: 'url(/imagenes/Home.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          padding: '40px 20px', // Reducido el padding para ganar espacio
          borderRadius: '15px',
          marginBottom: '30px',
          textAlign: 'center',
          border: '2px solid #e67e22',
          position: 'relative'
        }}>
          <div style={{ backgroundColor: "rgba(0,0,0,0.7)", padding: "15px", borderRadius: "10px" }}>
            <h2 style={{ color: "#fff", fontSize: "2em", margin: "0 0 5px 0" }}>CLASE DE PRUEBA 🔥 GRATIS!</h2>
            <p style={{ color: "#fff", fontSize: "1em", margin: "0 0 15px 0" }}>Desde cualquier parte del mundo vía Zoom.</p>
            <a href="https://wa.me/5491167572267" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
              <button style={{ backgroundColor: "#27ae60", color: "#fff", padding: "10px 25px", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>
                Consultar por WhatsApp
              </button>
            </a>
          </div>
        </div>
      )}

      {/* GRID DE PRODUCTOS */}
      <div className="grid-custom" style={{ marginTop: "10px" }}>
        {listaMostrada.length > 0 ? (
          listaMostrada.map((prod) => <Item key={prod.id} prod={prod} />)
        ) : (
          <p style={{ color: "white", textAlign: "center" }}>Cargando servicios...</p>
        )}
      </div>
    </div>
  );
};

export default Home;