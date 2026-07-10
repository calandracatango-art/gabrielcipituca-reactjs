import { useState, useEffect } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import FormularioAdmin from "../components/FormularioAdmin";

const Gestion = () => {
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
    fetchServicios();
  }, []);

  const eliminarServicio = async (firebaseId) => {
    if (window.confirm("¿Seguro que querés eliminar este curso?")) {
      await deleteDoc(doc(db, "servicios", firebaseId));
      fetchServicios();
    }
  };

  return (
    <div className="gestion-container">
      {/* Columna Izquierda: Formulario */}
      <div className="panel-form">
        <h2>Panel de Gestión</h2>
        <div id="formulario-admin-container">
          <FormularioAdmin 
            productoAEditar={productoAEditar} 
            recargarLista={fetchServicios} 
            cancelarEdicion={() => setProductoAEditar(null)} 
          />
        </div>
      </div>

      {/* Columna Derecha: Lista de Cursos */}
      <div className="panel-list">
        <h3>Lista de Cursos</h3>
        <div className="lista-items">
          {servicios.map((s) => (
            <div key={s.firebaseId} className="servicio-card">
              <img src={s.img} alt={s.nombre} className="servicio-img" />
              <div className="servicio-info">
                <p className="servicio-nombre">{s.nombre}</p>
                <p className="servicio-detalle">${s.precio} - {s.categoria}</p>
              </div>
              <button 
                onClick={() => {
                  setProductoAEditar(s);
                  document.getElementById("formulario-admin-container")?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="btn-editar"
              >
                Editar
              </button>
              <button 
                onClick={() => eliminarServicio(s.firebaseId)} 
                className="btn-eliminar"
              >
                Eliminar
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gestion;