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
    if (!codigo || !descuento) return;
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
    <div className="admin-cupones-container">
      <h2 style={{ textAlign: "center", marginBottom: "30px", color: "white" }}>
        Gestión de Cupones
      </h2>

      <form onSubmit={agregarCupon} className="form-cupones">
        <input
          type="text"
          placeholder="Código (ej: PROMO20)"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
          required
          className="input-cupon"
        />
        <input
          type="number"
          placeholder="%"
          value={descuento}
          onChange={(e) => setDescuento(e.target.value)}
          required
          className="input-cupon"
        />
        <button type="submit" className="btn-crear">
          Crear
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {cupones.map((c) => (
          <li key={c.id} className="lista-cupones-item">
            <span style={{ color: "white" }}>
              <strong>{c.codigo}</strong>: {c.descuento}% OFF
            </span>
            <button
              onClick={() => eliminarCupon(c.id)}
              className="btn-eliminar"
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
