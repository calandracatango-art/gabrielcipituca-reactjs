import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import CardProducto from "../components/CardProducto";

const Cursos = () => {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    const fetchProductos = async () => {
      const querySnapshot = await getDocs(collection(db, "servicios"));
      const data = querySnapshot.docs.map((doc) => ({
        firebaseId: doc.id,
        ...doc.data(),
      }));
      setProductos(data);
    };
    fetchProductos();
  }, []);

  return (
    <div style={{ paddingTop: "40px", maxWidth: "1200px", margin: "0 auto", color: "white" }}>
      <h1 style={{ textAlign: "center", marginBottom: "40px" }}>Nuestros Cursos</h1>
      
      {/* CORRECCIÓN: Grid más estricto para que no se rompa la estética */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', // Ajuste a 300px min
        gap: '20px', 
        padding: '0 20px 50px 20px' 
      }}>
        {productos.length > 0 ? (
          productos.map((prod) => (
            <CardProducto key={prod.firebaseId} producto={prod} />
          ))
        ) : (
          <p style={{ textAlign: "center" }}>Cargando cursos...</p>
        )}
      </div>
    </div>
  );
};

export default Cursos;