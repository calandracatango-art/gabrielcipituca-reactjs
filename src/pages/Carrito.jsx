
import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";

const Carrito = () => {
  const {
    cart,
    getCartTotal,
    eliminarProducto,
    updateQuantity,
  } = useCart();

  const navigate = useNavigate();

  return (
    <div
      style={{
        color: "white",
        maxWidth: "900px",
        margin: "40px auto",
        padding: "0 20px",
      }}
    >
      {cart.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "80px",
            background: "#161616",
            borderRadius: "15px",
          }}
        >
          <h1>Tu carrito está vacío</h1>

          <p style={{ color: "#888" }}>
            Parece que aún no elegiste ningún curso.
          </p>

          <Link
            to="/cursos"
            style={{
              marginTop: "20px",
              display: "inline-block",
              padding: "12px 30px",
              background: "#27ae60",
              color: "white",
              textDecoration: "none",
              borderRadius: "5px",
            }}
          >
            Ver catálogo de cursos
          </Link>
        </div>
      ) : (
        <>
          <Link
            to="/cursos"
            style={{ color: "#27ae60", textDecoration: "none" }}
          >
            ← Volver al catálogo
          </Link>

          <h1 style={{ margin: "20px 0" }}>Tu Carrito</h1>

          {cart.map((p) => {
            const idProducto = (
              p.firebaseId || p.id
            )?.toString();

            return (
              <div
                key={idProducto}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "20px",
                  background: "#161616",
                  marginBottom: "15px",
                  borderRadius: "10px",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "20px",
                  }}
                >
                  <img
                    src={p.img}
                    alt={p.nombre}
                    style={{
                      width: "80px",
                      height: "80px",
                      borderRadius: "5px",
                      objectFit: "cover",
                    }}
                  />

                  <div>
                    <h3 style={{ margin: 0 }}>{p.nombre}</h3>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        marginTop: "10px",
                      }}
                    >
                      <span>Cantidad:</span>

                      <button
                        disabled={p.quantity <= 1}
                        onClick={() =>
                          updateQuantity(idProducto, p.quantity - 1)
                        }
                      >
                        -
                      </button>

                      <strong>{p.quantity}</strong>

                      <button
                        onClick={() =>
                          updateQuantity(idProducto, p.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>

                    <p style={{ color: "#aaa", margin: "8px 0 0" }}>
                      ${p.precio} por unidad
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => eliminarProducto(idProducto)}
                  style={{
                    color: "#e74c3c",
                    background: "none",
                    border: "1px solid #e74c3c",
                    padding: "8px 15px",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  Eliminar
                </button>
              </div>
            );
          })}

          <div style={{ textAlign: "right", marginTop: "30px" }}>
            <h2>Total: ${getCartTotal()}</h2>

            <div
              style={{
                display: "flex",
                gap: "10px",
                justifyContent: "flex-end",
              }}
            >
              <Link
                to="/cursos"
                style={{
                  padding: "15px 30px",
                  background: "#333",
                  color: "white",
                  textDecoration: "none",
                  borderRadius: "5px",
                }}
              >
                Seguir comprando
              </Link>

              <button
                onClick={() => navigate("/finalizar-compra")}
                style={{
                  padding: "15px 30px",
                  background: "#27ae60",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Finalizar Compra
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Carrito;
