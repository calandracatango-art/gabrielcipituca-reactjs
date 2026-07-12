import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import { getAuth } from "firebase/auth";
import { getFirestore, doc, getDoc } from "firebase/firestore";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const auth = getAuth();
  const db = getFirestore();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );
      const user = userCredential.user;

      const userDoc = await getDoc(doc(db, "usuarios", user.uid));
      const rol = userDoc.exists() ? userDoc.data().rol : "user";

      if (rol === "admin") {
        navigate("/gestion");
      } else {
        navigate("/cursos");
      }
    } catch (error) {
      alert("Error al iniciar sesión: " + error.message);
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
      <h2 style={{ marginBottom: "30px", fontSize: "2rem" }}>Acceso</h2>

      <form
        onSubmit={handleLogin}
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
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "5px",
            border: "1px solid #444",
            backgroundColor: "#222",
            color: "white",
          }}
        />
        <input
          type="password"
          placeholder="Contraseña"
          onChange={(e) => setPassword(e.target.value)}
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
          style={{
            backgroundColor: "#e67e22",
            color: "white",
            padding: "12px",
            border: "none",
            borderRadius: "5px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Ingresar
        </button>

        <p style={{ textAlign: "center", marginTop: "15px", color: "white" }}>
          ¿No tenés cuenta?{" "}
          <Link to="/registro" style={{ color: "#e67e22" }}>
            Registrate aquí
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
