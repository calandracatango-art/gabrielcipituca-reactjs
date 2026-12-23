
import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://proyecto-final-backend-nodejs.vercel.app";

const ItemDetailContainer = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducto = async () => {
      setLoading(true);
      setError(false);

      try {
        const response = await fetch(
          `${API_URL}/api/services/${id}`
        );

        if (response.status === 404) {
          setProducto(null);
          return;
        }

        if (!response.ok) {
          throw new Error("Error al obtener el servicio");
        }

        const data = await response.json();
        setProducto(data);
      } catch (error) {
        console.error("Error buscando servicio:", error);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProducto();
  }, [id]);

  if (loading)
    return (
      <h2 style={{ color: "white", textAlign: "center", marginTop: "100px" }}>
        Cargando...
      </h2>
    );

  if (error)
    return (
      <h2 style={{ color: "white", textAlign: "center", marginTop: "100px" }}>
        No se pudo cargar el servicio. Intentá nuevamente.
      </h2>
    );

  if (!producto)
    return (
      <h2 style={{ color: "white", textAlign: "center", marginTop: "100px" }}>
        Producto no encontrado.
      </h2>
    );

  return (
    <div
      style={{
        padding: "60px 20px",
        display: "flex",
        justifyContent: "center",
        color: "white",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          background: "#161616",
          padding: "40px",
          borderRadius: "15px",
          display: "flex",
          gap: "30px",
          flexWrap: "wrap",
        }}
      >
        <img
          src={producto.img}
          alt={producto.nombre}
          style={{
            width: "100%",
            maxWidth: "350px",
            height: "300px",
            objectFit:
              producto.nombre === "Armonía para Todos" ? "contain" : "cover",
            backgroundColor:
              producto.nombre === "Armonía para Todos"
                ? "#161616"
                : "transparent",
            borderRadius: "10px",
          }}
        />

        <div style={{ flex: "1", minWidth: "300px" }}>
          <Link to="/cursos" style={{ color: "#27ae60" }}>
            ← Volver
          </Link>

          <h1>{producto.nombre}</h1>
          <p>{producto.descripcionLarga}</p>
          <h2>${producto.precio}</h2>

          <button
            onClick={() => {
              addToCart(producto, 1);
              navigate("/carrito");
            }}
            style={{
              padding: "12px 25px",
              background: "#27ae60",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              marginTop: "20px",
            }}
          >
            Agregar al carrito
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemDetailContainer;
