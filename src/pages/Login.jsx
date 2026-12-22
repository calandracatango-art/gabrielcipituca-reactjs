
import { useState } from "react";
import {
  getAuth,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import { getFirestore, doc, getDoc } from "firebase/firestore";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notificacion, setNotificacion] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [enviandoRecuperacion, setEnviandoRecuperacion] = useState(false);

  const navigate = useNavigate();
  const auth = getAuth();
  const db = getFirestore();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setCargando(true);
      setNotificacion(null);

      const userCredential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password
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
      console.error("Error al iniciar sesión:", error);

      setNotificacion({
        tipo: "error",
        mensaje: "No se pudo iniciar sesión. Verificá tu email y contraseña.",
      });
    } finally {
      setCargando(false);
    }
  };

  const handleRecuperarPassword = async () => {
    const emailLimpio = email.trim();

    // Validar que el email no esté vacío
    if (!emailLimpio) {
      setNotificacion({
        tipo: "error",
        mensaje: "Ingresá tu email para recuperar la contraseña.",
      });
      return;
    }

    // Validar formato del email
    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoEmail.test(emailLimpio)) {
      setNotificacion({
        tipo: "error",
        mensaje: "Ingresá una dirección de email válida.",
      });
      return;
    }

    // Solicitar recuperación a Firebase
    try {
      setEnviandoRecuperacion(true);
      setNotificacion(null);

      await sendPasswordResetEmail(auth, emailLimpio);

      setNotificacion({
        tipo: "exito",
        mensaje:
          "Si el email está registrado, recibirás un mensaje con las instrucciones para recuperar tu contraseña.",
      });
    } catch (error) {
      console.error("Error al recuperar contraseña:", error);

      let mensaje =
        "No se pudo procesar la solicitud. Intentá nuevamente.";

      if (error.code === "auth/invalid-email") {
        mensaje = "La dirección de email no es válida.";
      } else if (error.code === "auth/too-many-requests") {
        mensaje =
          "Demasiados intentos. Esperá un momento antes de volver a probar.";
      }

      setNotificacion({
        tipo: "error",
        mensaje,
      });
    } finally {
      setEnviandoRecuperacion(false);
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
      <h2 style={{ marginBottom: "30px", fontSize: "2rem" }}>
        Acceso
      </h2>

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
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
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
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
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
          disabled={cargando || enviandoRecuperacion}
          style={{
            backgroundColor: "#e67e22",
            color: "white",
            padding: "12px",
            border: "none",
            borderRadius: "5px",
            fontWeight: "bold",
            cursor: "pointer",
            opacity: cargando ? 0.7 : 1,
          }}
        >
          {cargando ? "Ingresando..." : "Ingresar"}
        </button>

        <button
          type="button"
          onClick={handleRecuperarPassword}
          disabled={enviandoRecuperacion || cargando}
          style={{
            background: "none",
            border: "none",
            color: "#e67e22",
            cursor: "pointer",
            fontSize: "0.95rem",
            textDecoration: "underline",
          }}
        >
          {enviandoRecuperacion
            ? "Enviando solicitud..."
            : "¿Olvidaste tu contraseña?"}
        </button>

        {notificacion && (
          <div
            role="alert"
            style={{
              padding: "12px",
              borderRadius: "5px",
              textAlign: "center",
              fontSize: "0.9rem",
              lineHeight: "1.4",
              backgroundColor:
                notificacion.tipo === "exito" ? "#173d2b" : "#4a2020",
              color:
                notificacion.tipo === "exito" ? "#8ee0ae" : "#ffaaaa",
              border:
                notificacion.tipo === "exito"
                  ? "1px solid #287548"
                  : "1px solid #8a3838",
            }}
          >
            {notificacion.mensaje}
          </div>
        )}

        <p
          style={{
            textAlign: "center",
            marginTop: "15px",
            color: "white",
          }}
        >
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
