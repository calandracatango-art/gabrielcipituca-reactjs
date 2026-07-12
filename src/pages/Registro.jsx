import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Registro = () => {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { registro } = useContext(AuthContext);
  const navigate = useNavigate();
  const db = getFirestore();

  const handleRegistro = async (e) => {
    e.preventDefault();
    try {
      const res = await registro(email, password);
      await setDoc(doc(db, "usuarios", res.user.uid), {
        nombre,
        email,
        rol: "user",
      });
      navigate("/cursos");
    } catch (error) {
      alert("Error: " + error.message);
    }
  };

  return (
    <div
      style={{
        paddingTop: "150px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        color: "white",
      }}
    >
      <h2>Crear Cuenta</h2>
      <form
        onSubmit={handleRegistro}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          width: "100%",
          maxWidth: "400px",
          backgroundColor: "#1a1a1a",
          padding: "30px",
          borderRadius: "10px",
        }}
      >
        <input
          type="text"
          placeholder="Tu Nombre"
          onChange={(e) => setNombre(e.target.value)}
          style={{
            padding: "12px",
            backgroundColor: "#222",
            border: "1px solid #444",
            color: "white",
            borderRadius: "5px",
          }}
        />
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          style={{
            padding: "12px",
            backgroundColor: "#222",
            border: "1px solid #444",
            color: "white",
            borderRadius: "5px",
          }}
        />
        <input
          type="password"
          placeholder="Contraseña"
          onChange={(e) => setPassword(e.target.value)}
          style={{
            padding: "12px",
            backgroundColor: "#222",
            border: "1px solid #444",
            color: "white",
            borderRadius: "5px",
          }}
        />
        <button
          type="submit"
          style={{
            backgroundColor: "#e67e22",
            color: "white",
            padding: "12px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Registrarse
        </button>
      </form>
    </div>
  );
};
export default Registro;
