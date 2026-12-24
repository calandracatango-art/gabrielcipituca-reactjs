
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const CardProducto = ({ producto }) => {
  const { cart, addToCart } = useCart();

  // Utilizar el ID real devuelto por la API de Node.
  const idProducto = producto.id?.toString();

  const textoDescripcion =
    producto.descripcion ||
    producto.descripcionLarga ||
    producto.detalle ||
    producto.info ||
    "";

  // Buscar si el producto ya está en el carrito.
  const itemEnCarrito = cart?.find(
    (item) =>
      (item.firebaseId || item.id)?.toString() === idProducto
  );

  const cantidad = itemEnCarrito ? itemEnCarrito.quantity : 0;

  // Diagnóstico temporal: comparar los IDs de la tarjeta y del carrito.
  console.log("COMPARACIÓN CARD:", {
    nombre: producto.nombre,
    idCard: idProducto,
    productosEnCarrito: cart.map((item) => ({
      nombre: item.nombre,
      id: item.id,
      firebaseId: item.firebaseId,
      quantity: item.quantity,
    })),
    cantidad,
  });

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
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      <h3
        style={{
          color: "#fff",
          fontSize: "1.3em",
          margin: "0 0 10px 0",
        }}
      >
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
          to={idProducto ? `/producto/${idProducto}` : "#"}
          style={{
            flex: 1,
            textDecoration: "none",
            pointerEvents: idProducto ? "auto" : "none",
          }}
        >
          <button
            disabled={!idProducto}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#333",
              color: "#fff",
              cursor: idProducto ? "pointer" : "not-allowed",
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
