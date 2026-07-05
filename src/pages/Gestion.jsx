import { useState, useEffect } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { getAuth, signOut } from "firebase/auth";
import { db } from "../firebase/firebaseConfig";
import FormularioAdmin from "../components/FormularioAdmin";
import { useNavigate } from "react-router-dom";

const Gestion = () => {
  const [servicios, setServicios] = useState([]);
  const [productoAEditar, setProductoAEditar] = useState(null);
  const navigate = useNavigate();

  const fetchServicios = async () => {
    const querySnapshot = await getDocs(collection(db, "servicios"));
    const data = querySnapshot.docs.map((doc) => ({
      firebaseId: doc.id,
      ...doc.data(),
    }));
    setServicios(data);
  };

  useEffect(() => {
    fetchServicios();
  }, []);

  const eliminarServicio = async (firebaseId) => {
    if (window.confirm("¿Seguro que querés eliminar este servicio?")) {
      await deleteDoc(doc(db, "servicios", firebaseId));
      fetchServicios();
    }
  };

  const handleLogout = async () => {
    const auth = getAuth();
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div style={{ 
      paddingTop: "80px", // Ajustado para igualar la altura de inicio
      paddingBottom: "50px", 
      paddingLeft: "50px",
      paddingRight: "50px",
      color: "white", 
      maxWidth: "900px", 
      margin: "0 auto" 
    }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ margin: 0 }}>Panel de Gestión</h2>
        <button onClick={handleLogout} style={{ backgroundColor: '#c0392b', color: 'white', padding: '8px 15px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Cerrar Sesión
        </button>
      </div>
      
      <div id="formulario-admin-container">
        <FormularioAdmin 
          productoAEditar={productoAEditar} 
          recargarLista={fetchServicios} 
          cancelarEdicion={() => setProductoAEditar(null)} 
        />
      </div>

      <hr style={{ margin: "40px 0", borderColor: "#333" }} />
      
      <h3>Lista de Cursos</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {servicios.map((s) => (
          <div key={s.firebaseId} style={{ display: "flex", alignItems: "center", gap: "15px", backgroundColor: "#1e1e1e", padding: "10px", borderRadius: "8px" }}>
            <img src={s.img} alt={s.nombre} style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "5px" }} />
            <div style={{ flexGrow: 1 }}>
              <p style={{ margin: 0, fontWeight: "bold" }}>{s.nombre}</p>
              <p style={{ margin: 0, fontSize: "0.9em", color: "#aaa" }}>${s.precio} - {s.categoria}</p>
            </div>
            <button 
              onClick={() => {
                setProductoAEditar(s);
                document.getElementById("formulario-admin-container")?.scrollIntoView({ 
                  behavior: 'smooth', 
                  block: 'center' 
                });
              }}
              style={{ padding: "8px 12px", cursor: "pointer" }}
            >
              Editar
            </button>
            <button 
              onClick={() => eliminarServicio(s.firebaseId)} 
              style={{ backgroundColor: "#c0392b", color: "white", border: "none", padding: "8px 12px", cursor: "pointer" }}
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gestion;