import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const RutaProtegida = ({ children, requiereAdmin = false }) => {
  const { usuario, cargando } = useContext(AuthContext);

  if (cargando) return <p style={{color: 'white', textAlign: 'center', marginTop: '100px'}}>Cargando...</p>;

  // Si no está logueado, al login
  if (!usuario) return <Navigate to="/login" />;

  // Si requiere ser admin y no lo es, al home o a cursos
  if (requiereAdmin && usuario.rol !== 'admin') return <Navigate to="/cursos" />;

  return children;
};

export default RutaProtegida;