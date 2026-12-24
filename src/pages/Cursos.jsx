
import { useEffect, useState } from "react";
import CardProducto from "../components/CardProducto";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const Cursos = () => {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        setCargando(true);
        setError("");

        const response = await fetch(`${API_URL}/api/services`);

        if (!response.ok) {
          throw new Error("No se pudieron cargar los cursos.");
        }

        const data = await response.json();
        setProductos(data);
      } catch (err) {
        console.error("Error al obtener servicios:", err);
        setError("No se pudieron cargar los cursos. Intentá nuevamente.");
      } finally {
        setCargando(false);
      }
    };

    fetchProductos();
  }, []);

  return (
    <div
      style={{
        paddingTop: "40px",
        maxWidth: "1200px",
        margin: "0 auto",
        color: "white",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "40px" }}>
        Nuestros Cursos
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "20px",
          padding: "0 20px 50px 20px",
        }}
      >
        {cargando ? (
          <p style={{ textAlign: "center" }}>Cargando cursos...</p>
        ) : error ? (
          <p style={{ textAlign: "center", color: "#e74c3c" }}>{error}</p>
        ) : productos.length > 0 ? (
          productos.map((prod) => (
            <CardProducto
              key={prod.id || prod.firebaseId}
              producto={prod}
            />
          ))
        ) : (
          <p style={{ textAlign: "center" }}>No hay cursos disponibles.</p>
        )}
      </div>
    </div>
  );
};

export default Cursos;
