import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Item = ({ prod }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleComprar = () => {
    addToCart(prod, 1);
    navigate("/carrito");
  };
  const imageUrl = prod.img ? prod.img.replace(/^\//, "") : "";
  console.log("Datos del producto:", prod);
  console.log("Ruta de imagen:", prod.img); // O prod.imagen, según lo que diga el log
  return (
    <div
      style={{
        border: "2px solid #e67e22",
        borderRadius: "15px",
        padding: "20px", 
        backgroundColor: "#161616",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        height: "420px", 
        width: "100%", 
        maxWidth: "350px", 
        boxSizing: "border-box",
        textAlign: "center"
      }}
    >
      
      <div style={{ 
        width: "100%", 
        height: "200px", 
        borderRadius: "8px", 
        marginBottom: "15px", 
        overflow: "hidden" 
      }}>
        <img 
          src={prod.img} 
          alt={prod.nombre} 
          style={{ 
            width: "100%", 
            height: "100%", 
            objectFit: "cover", 
            objectPosition: "center" 
          }} 
        />
      </div>

      <h3 style={{ color: "#fff", fontSize: "1.3em", margin: "0 0 10px 0" }}>{prod.nombre}</h3>
      
      <p style={{ 
        color: "#aaa", 
        fontSize: "0.95em", 
        margin: "0 0 15px 0", 
        flexGrow: 1,
        display: "-webkit-box",
        WebkitLineClamp: 3, 
        WebkitBoxOrient: "vertical",
        overflow: "hidden"
      }}>
        {prod.descripcion}
      </p>

      <p style={{ fontSize: "1.4em", fontWeight: "900", color: "#fff", margin: "0 0 20px 0" }}>
        ${prod.precio}
      </p>

      <div style={{ display: "flex", gap: "10px", width: "100%", marginTop: "auto" }}>
        <Link to={`/producto/${prod.id}`} style={{ flex: 1, textDecoration: "none" }}>
          <button style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "none", backgroundColor: "#333", color: "#fff", cursor: "pointer", fontSize: "1em" }}>
            Detalles
          </button>
        </Link>
        <button
          style={{ flex: 1, padding: "10px", borderRadius: "8px", border: "none", backgroundColor: "#27ae60", color: "#fff", cursor: "pointer", fontWeight: "bold", fontSize: "1em" }}
          onClick={handleComprar}
        >
          Comprar
        </button>
      </div>
    </div>
  );
};

export default Item;