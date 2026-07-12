import { useState } from "react";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const FinalizarCompra = () => {
  const { cart, getCartTotal, clearCart } = useCart();
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [ordenId, setOrdenId] = useState(null);
  const [cargando, setCargando] = useState(false);

  const handleFinalizarCompra = async (e) => {
    e.preventDefault();
    setCargando(true);

    const db = getFirestore();
    const ordenesCollection = collection(db, "ordenes");

    const nuevaOrden = {
      comprador: {
        nombre: nombre || "Anónimo",
        email: email || "Sin email",
      },
      items: cart.map((p) => ({
        id: p.id || "sin-id",
        nombre: p.nombre || "Producto",
        precio: p.precio || 0,
        cantidad: p.quantity || 0,
      })),
      total: getCartTotal() || 0,
      date: serverTimestamp(),
      estado: "generada",
    };

    try {
      const docRef = await addDoc(ordenesCollection, nuevaOrden);
      setOrdenId(docRef.id);
      clearCart();
    } catch (error) {
      console.error("Error al guardar en Firebase:", error);
      alert("Error al procesar la compra. Revisa la consola (F12).");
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
        <h2 style={{ color: "#27ae60" }}>¡Gracias por tu compra!</h2>
        <p>Tu orden ha sido registrada con éxito.</p>
        <div
          style={{
            backgroundColor: "#161616",
            padding: "20px",
            borderRadius: "10px",
            marginTop: "20px",
          }}
        >
          <p>ID de seguimiento:</p>
          <h3 style={{ color: "#e67e22", wordBreak: "break-all" }}>
            {ordenId}
          </h3>
        </div>

        <Link
          to="/cursos"
          style={{
            display: "inline-block",
            marginTop: "30px",
            padding: "15px 30px",
            backgroundColor: "#e67e22",
            color: "#fff",
            textDecoration: "none",
            borderRadius: "8px",
            fontWeight: "bold",
          }}
        >
          ← Volver al catálogo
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
      <h2 style={{ textAlign: "center", color: "white" }}>Finalizar Compra</h2>

      <input
        type="text"
        placeholder="Nombre completo"
        required
        onChange={(e) => setNombre(e.target.value)}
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
        required
        onChange={(e) => setEmail(e.target.value)}
        style={{
          padding: "12px",
          borderRadius: "5px",
          border: "1px solid #444",
          backgroundColor: "#222",
          color: "white",
        }}
      />

      <button
        type="submit"
        disabled={cargando}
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
        {cargando ? "Procesando..." : "Confirmar Compra"}
      </button>
    </form>
  );
};

export default FinalizarCompra;
