
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const FinalizarCompra = () => {
  const { cart, clearCart } = useCart();

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [ordenId, setOrdenId] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const handleFinalizarCompra = async (e) => {
    e.preventDefault();
    setError("");

    if (!cart || cart.length === 0) {
      setError("El carrito está vacío.");
      return;
    }

    setCargando(true);

    const nuevaOrden = {
      comprador: {
        nombre: nombre.trim(),
        email: email.trim(),
        whatsapp: whatsapp.trim(),
      },
      items: cart.map((p) => ({
        id: String(p.firebaseId || p.id || ""),
        cantidad: Number(p.quantity),
      })),
    };

    if (nuevaOrden.items.some((item) => !item.id)) {
      setError(
        "No se pudo identificar uno de los servicios del carrito. Volvé al catálogo e intentá agregarlo nuevamente."
      );
      setCargando(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(nuevaOrden),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "No se pudo registrar la orden."
        );
      }

      if (!data.orden || !data.orden.id) {
        throw new Error(
          "El servidor no devolvió el ID de la orden."
        );
      }

      const checkoutUrl = data.orden.mercadoPago?.checkoutUrl;

      if (!checkoutUrl) {
        throw new Error(
          "La orden se creó, pero el servidor no devolvió el enlace de pago. Contactanos antes de volver a intentar la compra."
        );
      }

      setOrdenId(data.orden.id);

      clearCart();

      // Redirigir al checkout de Mercado Pago.
      window.location.href = checkoutUrl;

    } catch (error) {
      console.error("Error al crear la orden:", error);

      setError(
        error.message || "Error de conexión con el servidor."
      );

    } finally {
      setCargando(false);
    }
  };

  if (ordenId) {
    return (
      <div
        style={{
          padding: "80px 20px",
          color: "white",
          textAlign: "center",
          maxWidth: "600px",
          margin: "auto",
        }}
      >
        <h2 style={{ color: "#27ae60" }}>
          ¡Orden registrada!
        </h2>

        <p>
          Tu orden se registró correctamente.
          Estamos redirigiéndote a Mercado Pago.
        </p>

        <p>ID de seguimiento: {ordenId}</p>

        <Link to="/cursos">
          Volver al catálogo
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleFinalizarCompra}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        maxWidth: "400px",
        margin: "80px auto",
        padding: "30px",
        backgroundColor: "#111",
        borderRadius: "15px",
        border: "1px solid #333",
      }}
    >
      <h2 style={{ textAlign: "center", color: "white" }}>
        Finalizar compra
      </h2>

      <input
        type="text"
        placeholder="Nombre completo"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
        maxLength={100}
        style={{
          padding: "12px",
          borderRadius: "5px",
          border: "1px solid #444",
          backgroundColor: "#222",
          color: "white",
        }}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        maxLength={254}
        style={{
          padding: "12px",
          borderRadius: "5px",
          border: "1px solid #444",
          backgroundColor: "#222",
          color: "white",
        }}
      />

      <input
        type="tel"
        placeholder="WhatsApp (ej. +54 9 11 1234 5678)"
        value={whatsapp}
        onChange={(e) => setWhatsapp(e.target.value)}
        required
        maxLength={25}
        style={{
          padding: "12px",
          borderRadius: "5px",
          border: "1px solid #444",
          backgroundColor: "#222",
          color: "white",
        }}
      />

      {error && (
        <p
          role="alert"
          style={{
            color: "#ff6b6b",
            backgroundColor: "#2a1515",
            padding: "12px",
            borderRadius: "5px",
            margin: 0,
          }}
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={cargando || cart.length === 0}
        style={{
          padding: "15px",
          background: cargando ? "#555" : "#e67e22",
          border: "none",
          color: "white",
          fontWeight: "bold",
          cursor: cargando ? "not-allowed" : "pointer",
          borderRadius: "5px",
          marginTop: "10px",
        }}
      >
        {cargando ? "Registrando orden..." : "Confirmar orden"}
      </button>
    </form>
  );
};

export default FinalizarCompra;
