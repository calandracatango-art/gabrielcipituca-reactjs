import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const Carrito = () => {
  const { cart, getCartTotal, eliminarProducto } = useCart();

  const buttonHover = {
    transition: "0.3s",
    cursor: "pointer",
  };

  return (
    <div
      style={{
        color: "white",
        maxWidth: "900px",
        margin: "0 auto",
        paddingTop: "40px", // Ajustado de 120px a 40px para subir el contenido
        paddingBottom: "40px",
        paddingLeft: "20px",
        paddingRight: "20px",
      }}
    >
      <Link
        to="/"
        style={{
          color: "#27ae60",
          textDecoration: "none",
          fontWeight: "600",
          display: "inline-block",
          marginBottom: "20px",
        }}
      >
        ← Volver al catálogo
      </Link>

      <h1
        style={{
          fontSize: "2.5em",
          fontWeight: "800",
          marginBottom: "30px",
          borderBottom: "2px solid #333",
          paddingBottom: "10px",
        }}
      >
        Tu Carrito
      </h1>

      {cart.length === 0 ? (
        <div
          style={{
            padding: "60px",
            textAlign: "center",
            backgroundColor: "#161616",
            borderRadius: "15px",
          }}
        >
          <p style={{ fontSize: "1.2em" }}>Tu carrito está vacío.</p>
          <Link
            to="/cursos"
            style={{
              color: "#e67e22",
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Ir a comprar ahora
          </Link>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {cart.map((p) => (
            <div
              key={p.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "20px",
                backgroundColor: "#161616",
                borderRadius: "12px",
                border: "1px solid #222",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "20px" }}
              >
                <img
                  src={p.img}
                  alt={p.nombre}
                  style={{
                    width: "100px",
                    height: "100px",
                    borderRadius: "8px",
                    objectFit: "cover",
                    border: "1px solid #333",
                  }}
                />
                <div>
                  <h3 style={{ margin: 0, fontSize: "1.4em" }}>{p.nombre}</h3>
                  <p style={{ margin: "8px 0", color: "#aaa" }}>
                    Cantidad: <strong>{p.quantity}</strong>
                  </p>
                  <p
                    style={{ margin: 0, fontWeight: "bold", color: "#e67e22" }}
                  >
                    ${p.precio * p.quantity}
                  </p>
                </div>
              </div>
              <button
                onClick={() => eliminarProducto(p.id)}
                onMouseOver={(e) => (
                  (e.target.style.backgroundColor = "#e74c3c"),
                  (e.target.style.color = "white")
                )}
                onMouseOut={(e) => (
                  (e.target.style.backgroundColor = "transparent"),
                  (e.target.style.color = "#e74c3c")
                )}
                style={{
                  ...buttonHover,
                  backgroundColor: "transparent",
                  color: "#e74c3c",
                  border: "1px solid #e74c3c",
                  padding: "8px 16px",
                  borderRadius: "6px",
                }}
              >
                Eliminar
              </button>
            </div>
          ))}

          <div
            style={{
              backgroundColor: "#161616",
              padding: "30px",
              borderRadius: "12px",
              textAlign: "right",
              marginTop: "20px",
            }}
          >
            <h2
              style={{
                fontSize: "2em",
                fontWeight: "800",
                margin: "0 0 20px 0",
              }}
            >
              Total: ${getCartTotal()}
            </h2>

            <div
              style={{
                display: "flex",
                gap: "15px",
                justifyContent: "flex-end",
              }}
            >
              <Link
                to="/cursos"
                onMouseOver={(e) => (e.target.style.backgroundColor = "#444")}
                onMouseOut={(e) => (e.target.style.backgroundColor = "#333")}
                style={{
                  ...buttonHover,
                  padding: "18px 30px",
                  borderRadius: "8px",
                  fontSize: "1.1em",
                  fontWeight: "bold",
                  textDecoration: "none",
                  backgroundColor: "#333",
                  color: "white",
                }}
              >
                Seguir comprando
              </Link>
              <button
                onMouseOver={(e) =>
                  (e.target.style.backgroundColor = "#2ecc71")
                }
                onMouseOut={(e) => (e.target.style.backgroundColor = "#27ae60")}
                style={{
                  ...buttonHover,
                  backgroundColor: "#27ae60",
                  color: "white",
                  border: "none",
                  padding: "18px 40px",
                  borderRadius: "8px",
                  fontSize: "1.2em",
                  fontWeight: "bold",
                }}
                onClick={() => alert("¡Gracias por tu compra!")}
              >
                Finalizar Compra
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Carrito;