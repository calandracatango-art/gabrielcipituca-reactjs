
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Item = ({ prod }) => {
  const { cart, addToCart } = useCart();

  // Priorizar el ID real del documento de Firestore.
  const idProducto = (prod.firebaseId || prod.id)?.toString();

  const itemEnCarrito = cart.find(
    (item) =>
      (item.firebaseId || item.id)?.toString() === idProducto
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
        height: "450px",
        width: "100%",
        maxWidth: "350px",
        boxSizing: "border-box",
        textAlign: "center",
        position: "relative",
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
          src={prod.img}
          alt={prod.nombre}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      <h3
        style={{
          color: "#fff",
          fontSize: "1.3em",
          margin: "0 0 10px 0",
        }}
      >
        {prod.nombre}
      </h3>

      <p
        style={{
          color: "#aaa",
          fontSize: "0.95em",
          margin: "0 0 15px 0",
          flexGrow: 1,
          overflow: "hidden",
        }}
      >
        {prod.descripcion}
      </p>

      <p
        style={{
          fontSize: "1.4em",
          fontWeight: "900",
          color: "#fff",
          margin: "0 0 10px 0",
        }}
      >
        ${prod.precio}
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
          onClick={() => addToCart(prod, 1)}
        >
          Agregar al carrito
        </button>
      </div>
    </div>
  );
};

export default Item;
