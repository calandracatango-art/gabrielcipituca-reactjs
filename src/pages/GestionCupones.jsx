import { useState, useEffect } from "react";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

const GestionCupones = () => {
  const [cupones, setCupones] = useState([]);
  const [codigo, setCodigo] = useState("");
  const [descuento, setDescuento] = useState("");

  const fetchCupones = async () => {
    const querySnapshot = await getDocs(collection(db, "cupones"));
    setCupones(
      querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })),
    );
  };

  useEffect(() => {
    fetchCupones();
  }, []);

  const agregarCupon = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, "cupones"), {
      codigo,
      descuento: Number(descuento),
    });
    setCodigo("");
    setDescuento("");
    fetchCupones();
  };

  const eliminarCupon = async (id) => {
    await deleteDoc(doc(db, "cupones", id));
    fetchCupones();
  };

  return (
    <div
      style={{
        color: "white",
        padding: "50px",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
        Gestión de Cupones
      </h2>

      <form
        onSubmit={agregarCupon}
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "40px",
          backgroundColor: "#1a1a1a",
          padding: "20px",
          borderRadius: "10px",
          border: "1px solid #333",
        }}
      >
        <input
          placeholder="Código (ej: PROMO20)"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
          required
          style={{
            flex: 2,
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #444",
            backgroundColor: "#222",
            color: "white",
          }}
        />
        <input
          type="number"
          placeholder="%"
          value={descuento}
          onChange={(e) => setDescuento(e.target.value)}
          required
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #444",
            backgroundColor: "#222",
            color: "white",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            borderRadius: "5px",
            border: "none",
            backgroundColor: "#e67e22",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Crear
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {cupones.map((c) => (
          <li
            key={c.id}
            style={{
              backgroundColor: "#1a1a1a",
              padding: "15px 20px",
              borderRadius: "8px",
              marginBottom: "10px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              border: "1px solid #333",
            }}
          >
            <span style={{ fontSize: "1.1em" }}>
              <strong>{c.codigo}</strong>: {c.descuento}% OFF
            </span>
            <button
              onClick={() => eliminarCupon(c.id)}
              style={{
                backgroundColor: "transparent",
                border: "1px solid #e74c3c",
                color: "#e74c3c",
                padding: "5px 15px",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default GestionCupones;
