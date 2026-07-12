import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const CardProducto = ({ producto }) => {
  const { cart, addToCart } = useCart();

  const idProducto = (producto.id || producto.firebaseId)?.toString();

  const textoDescripcion =
    producto.descripcion ||
    producto.descripcionLarga ||
    producto.detalle ||
    producto.info ||
    "";

  const itemEnCarrito = cart?.find(
    (item) => (item.id || item.firebaseId)?.toString() === idProducto,
  );
  const cantidad = itemEnCarrito ? itemEnCarrito.quantity : 0;

  return (
    <div
      style={{
        border: "2px solid #e67e22",
        borderRadius: "15px",
        padding: "20px",
        backgroundColor: "#161616",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        height: "480px",
        width: "100%",
        maxWidth: "350px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {cantidad > 0 && (
        <div
          style={{
            position: "absolute",
            top: "15px",
            right: "15px",
            backgroundColor: "#27ae60",
            color: "#fff",
            padding: "5px 12px",
            borderRadius: "20px",
            fontWeight: "bold",
            fontSize: "0.9em",
            zIndex: 10,
            boxShadow: "0 2px 5px rgba(0,0,0,0.5)",
          }}
        >
          En carrito: {cantidad}
        </div>
      )}

      <div
        style={{
          width: "100%",
          height: "200px",
          borderRadius: "8px",
          marginBottom: "15px",
          overflow: "hidden",
        }}
      >
        <img
          src={producto.img}
          alt={producto.nombre}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      <h3 style={{ color: "#fff", fontSize: "1.3em", margin: "0 0 10px 0" }}>
        {producto.nombre}
      </h3>

      {textoDescripcion && (
        <p
          style={{
            color: "#aaa",
            fontSize: "0.9em",
            margin: "0 0 15px 0",
            flexGrow: 1,
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
          }}
        >
          {textoDescripcion}
        </p>
      )}

      <p
        style={{
          fontSize: "1.4em",
          fontWeight: "900",
          color: "#fff",
          margin: "0 0 10px 0",
        }}
      >
        ${producto.precio}
      </p>

      <div
        style={{
          display: "flex",
          gap: "10px",
          width: "100%",
          marginTop: "auto",
        }}
      >
        <Link
          to={`/producto/${idProducto}`}
          style={{ flex: 1, textDecoration: "none" }}
        >
          <button
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#333",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            Detalles
          </button>
        </Link>
        <button
          onClick={() => addToCart(producto, 1)}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#27ae60",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Agregar al carrito
        </button>
      </div>
    </div>
  );
};

export default CardProducto;
