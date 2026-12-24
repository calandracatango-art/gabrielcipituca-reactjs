
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import FormularioAdmin from "../components/FormularioAdmin";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:3000"}/api/services`;

const Gestion = () => {
  const [servicios, setServicios] = useState([]);
  const [productoAEditar, setProductoAEditar] = useState(null);
  const [notificacion, setNotificacion] = useState(null);
  const [cargando, setCargando] = useState(false);

  const { obtenerToken } = useAuth();

  // GET: obtener servicios desde Node
  const fetchServicios = async () => {
    try {
      setCargando(true);

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("No se pudieron cargar los servicios");
      }

      const data = await response.json();

      setServicios(
        data.map((servicio) => ({
          ...servicio,
          firebaseId: servicio.id,
        }))
      );

    } catch (error) {
      console.error("Error al cargar servicios:", error);

      setNotificacion({
        tipo: "error",
        mensaje: error.message,
      });

    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    fetchServicios();
  }, []);

  // DELETE: eliminar servicio mediante Node
  const eliminarServicio = async (firebaseId) => {
    if (!window.confirm("¿Seguro que querés eliminar este curso?")) {
      return;
    }

    setNotificacion(null);

    try {
      const token = await obtenerToken();

      const response = await fetch(`${API_URL}/${firebaseId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Error al eliminar el servicio"
        );
      }

      await fetchServicios();

      setNotificacion({
        tipo: "exito",
        mensaje: "Servicio eliminado correctamente.",
      });

      if (productoAEditar?.firebaseId === firebaseId) {
        setProductoAEditar(null);
      }

    } catch (error) {
      console.error("Error al eliminar:", error);

      setNotificacion({
        tipo: "error",
        mensaje: error.message,
      });
    }
  };

  // Estilo de las notificaciones
  const estiloNotificacion = {
    padding: "12px 15px",
    borderRadius: "6px",
    marginTop: "12px",
    marginBottom: "15px",
    backgroundColor:
      notificacion?.tipo === "exito" ? "#173d2b" : "#482323",
    border:
      notificacion?.tipo === "exito"
        ? "1px solid #27ae60"
        : "1px solid #e74c3c",
    color: "white",
    fontSize: "14px",
    lineHeight: "1.5",
  };

  return (
    <div className="gestion-container">
      <div className="panel-form">
        <h2>Panel de Gestión</h2>

        {notificacion && (
          <div
            role={notificacion.tipo === "error" ? "alert" : "status"}
            aria-live="polite"
            style={estiloNotificacion}
          >
            {notificacion.mensaje}
          </div>
        )}

        <div id="formulario-admin-container">
          <FormularioAdmin
            productoAEditar={productoAEditar}
            recargarLista={fetchServicios}
            cancelarEdicion={() => setProductoAEditar(null)}
          />
        </div>
      </div>

      <div className="panel-list">
        <h3>Lista de Cursos</h3>

        {cargando && <p>Cargando servicios...</p>}

        <div className="lista-items">
          {servicios.map((s) => (
            <div key={s.firebaseId} className="servicio-card">
              <img
                src={s.img}
                alt={s.nombre}
                className="servicio-img"
              />

              <div className="servicio-info">
                <p className="servicio-nombre">{s.nombre}</p>

                <p className="servicio-detalle">
                  ${s.precio} - {s.categoria}
                </p>
              </div>

              <button
                onClick={() => {
                  setNotificacion(null);
                  setProductoAEditar(s);

                  document
                    .getElementById("formulario-admin-container")
                    ?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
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
