import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import Item from "../components/Item";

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
    <div style={{ 
      paddingTop: "40px",      // Reducido de 120px a 40px para subir todo el bloque
      paddingBottom: "50px", 
      maxWidth: "1200px", 
      margin: "0 auto", 
      color: "white" 
    }}>
      <h1 style={{ textAlign: "center", marginBottom: "40px" }}>Nuestros Cursos</h1>
      <div className="grid-custom" style={{ display: 'grid', gap: '20px', padding: '20px' }}>
        {productos.length > 0 ? (
          productos.map((prod) => <Item key={prod.firebaseId} prod={prod} />)
        ) : (
          <p style={{ textAlign: "center" }}>Cargando cursos...</p>
        )}
      </div>
    </div>
  );
};

export default Cursos;