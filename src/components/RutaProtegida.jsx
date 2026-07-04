import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const RutaProtegida = ({ children }) => {
  const { usuario, cargando } = useContext(AuthContext);

  if (cargando) return <p>Cargando...</p>; // Spinner mientras Firebase verifica

  if (!usuario) {
    return <Navigate to="/login" />; // Si no hay usuario, lo manda al Login
  }

  return children; // Si está logueado, lo deja pasar
};

export default RutaProtegida;