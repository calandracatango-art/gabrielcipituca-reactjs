import { useAuth } from "../context/AuthContext";

const UserBadge = () => {
  const { usuario } = useAuth();

  // Si no hay usuario, no renderizamos nada (invisible)
  if (!usuario) return null;

  return (
    <div style={{ 
      width: '100%', 
      display: 'flex', 
      justifyContent: 'flex-end', // Alinea a la derecha
      padding: '10px 40px',
      backgroundColor: '#111',
      boxSizing: 'border-box'
    }}>
      <div style={{ 
        padding: '6px 15px', 
        backgroundColor: '#1a1a1a', 
        border: '1px solid #e67e22',
        borderRadius: '20px', 
        color: '#e67e22',
        fontSize: '0.9rem',
        fontWeight: 'bold'
      }}>
        Hola, {usuario.nombre || "Usuario"} 👋
      </div>
    </div>
  );
};

export default UserBadge;