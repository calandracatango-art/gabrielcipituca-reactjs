import { useState, useEffect } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import FormularioAdmin from "../components/FormularioAdmin";

const Gestion = () => {
  const [clave, setClave] = useState("");
  const [esAdmin, setEsAdmin] = useState(false);
  const [servicios, setServicios] = useState([]);
  const [productoAEditar, setProductoAEditar] = useState(null);

  const fetchServicios = async () => {
    const querySnapshot = await getDocs(collection(db, "servicios"));
    const data = querySnapshot.docs.map((doc) => ({
      firebaseId: doc.id,
      ...doc.data(),
    }));
    setServicios(data);
  };

  useEffect(() => {
    if (esAdmin) fetchServicios();
  }, [esAdmin]);

  const eliminarServicio = async (firebaseId) => {
    if (window.confirm("¿Seguro que querés eliminar este servicio?")) {
      await deleteDoc(doc(db, "servicios", firebaseId));
      fetchServicios();
    }
  };

  const handleIngresar = (e) => {
    e.preventDefault();
    if (clave === "123") setEsAdmin(true);
    else alert("Clave incorrecta");
  };

  return (
    // Ajustado el padding para que el contenido empiece más arriba
    <div style={{ padding: "20px 50px", color: "white", maxWidth: "900px", margin: "0 auto" }}>
      {!esAdmin ? (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <h2 style={{ marginBottom: "20px" }}>Acceso Administrativo</h2>
          <form onSubmit={handleIngresar} style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
            <input 
              type="password" 
              value={clave} 
              onChange={(e) => setClave(e.target.value)} 
              placeholder="Contraseña" 
              style={{ padding: "10px", borderRadius: "5px", border: "1px solid #444", backgroundColor: "#222", color: "white" }} 
            />
            <button type="submit" style={{ backgroundColor: '#27ae60', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
              Ingresar
            </button>
          </form>
        </div>
      ) : (
        // marginTop negativo para subir el panel de gestión
        <div style={{ marginTop: "-20px" }}>
          <h2>Panel de Gestión</h2>
          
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
                  <p style={{ margin: "5px 0 0 0", fontSize: "0.85em", color: "#eee" }}>{s.descripcionLarga}</p>
                </div>
                <button onClick={() => {
                  setProductoAEditar(s);
                  document.getElementById("formulario-admin-container")?.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'center' 
                  });
                }}>
                  Editar
                </button>
                <button onClick={() => eliminarServicio(s.firebaseId)} style={{ backgroundColor: "#c0392b", color: "white", border: "none" }}>Eliminar</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Gestion;