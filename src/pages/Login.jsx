import { useState, useContext } from "react";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const auth = getAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/gestion");
    } catch (error) {
      alert("Error al iniciar sesión: " + error.message);
    }
  };

  return (
    <div style={{ padding: "80px 20px", display: "flex", flexDirection: "column", alignItems: "center", color: "white" }}>
      <h2 style={{ marginBottom: "30px", fontSize: "2rem" }}>Acceso Administrativo</h2>
      
      <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "15px", width: "100%", maxWidth: "400px" }}>
        <input 
          type="email" 
          placeholder="Email" 
          onChange={(e) => setEmail(e.target.value)} 
          style={{ padding: "12px", borderRadius: "5px", border: "1px solid #444", backgroundColor: "#1e1e1e", color: "white" }} 
        />
        <input 
          type="password" 
          placeholder="Contraseña" 
          onChange={(e) => setPassword(e.target.value)} 
          style={{ padding: "12px", borderRadius: "5px", border: "1px solid #444", backgroundColor: "#1e1e1e", color: "white" }} 
        />
        <button 
          type="submit" 
          style={{ 
            backgroundColor: "#e67e22", // Un color tipo "naranja/música" que resalte
            color: "white", 
            padding: "12px", 
            border: "none", 
            borderRadius: "5px", 
            fontWeight: "bold", 
            cursor: "pointer",
            marginTop: "10px"
          }}
        >
          Ingresar
        </button>
      </form>
    </div>
  );
};

export default Login;