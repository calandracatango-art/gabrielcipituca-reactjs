import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { doc, getDoc, collection, query, where, getDocs } from "firebase/firestore"; // Importamos todo lo necesario
import { db } from "../firebase/firebaseConfig";

const ItemDetailContainer = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [cantidad, setCantidad] = useState(1);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const getProducto = async () => {
      // 1. Intentamos buscar por ID de documento (ID alfanumérico)
      let docRef = doc(db, "servicios", id);
      let docSnap = await getDoc(docRef);

      // 2. Si no existe, buscamos por el campo numérico 'id' (para documentos viejos)
      if (!docSnap.exists()) {
        const q = query(collection(db, "servicios"), where("id", "==", parseInt(id)));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
          docSnap = querySnapshot.docs[0];
        }
      }

      // 3. Si encontramos el producto, seteamos el estado
      if (docSnap && docSnap.exists()) {
        setProducto({ id: docSnap.id, ...docSnap.data() });
      } else {
        console.log("No existe el producto con ese ID");
        setProducto(null);
      }
    };
    
    if (id) {
      getProducto();
    }
  }, [id]);

  if (!producto) return <h2 style={{ color: 'white', textAlign: 'center', padding: '150px' }}>Cargando...</h2>;

  return (
    <div style={{ padding: '100px 20px', width: '100%', display: 'flex', justifyContent: 'center' }}>
      <div 
        className="grid-custom" 
        style={{ 
          maxWidth: "900px", 
          backgroundColor: "#161616", 
          borderRadius: "15px", 
          padding: '40px',
          color: 'white',
          alignItems: 'center' 
        }}
      >
        <img 
          src={producto.img} 
          alt={producto.nombre} 
          style={{ width: '100%', borderRadius: '10px', objectFit: 'cover', maxHeight: '400px' }} 
        />
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <Link to="/" style={{ color: "#e67e22", textDecoration: "none" }}>← Volver al catálogo</Link>
          <h2 style={{ fontSize: '2em', margin: 0 }}>{producto.nombre}</h2>
          
          <p style={{ color: '#ccc', fontSize: '1.1em', lineHeight: '1.6' }}>
            {producto.descripcionLarga}
          </p>
          
          <p style={{ fontSize: '2em', fontWeight: 'bold' }}>${producto.precio}</p>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{ display: 'flex', alignItems: 'center', background: '#222', borderRadius: '5px' }}>
              <button onClick={() => setCantidad(c => Math.max(c - 1, 1))} style={{ padding: '10px', background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>-</button>
              <span style={{ padding: '0 15px', fontWeight: 'bold' }}>{cantidad}</span>
              <button onClick={() => setCantidad(c => Math.min(c + 1, 5))} style={{ padding: '10px', background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>+</button>
            </div>
            <button 
              onClick={() => { addToCart(producto, cantidad); navigate("/carrito"); }}
              style={{ flexGrow: 1, backgroundColor: "#27ae60", color: "white", padding: "12px", borderRadius: "5px", border: 'none', cursor: 'pointer' }}
            >
              Agregar al carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetailContainer;