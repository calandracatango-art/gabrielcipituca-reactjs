import { useParams } from "react-router-dom";
import Item from "../components/Item";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

const Home = () => {
  const [productos, setProductos] = useState([]);
  const { categoria } = useParams();

  useEffect(() => {
    getDocs(collection(db, "servicios")).then((snapshot) => {
      setProductos(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
  }, []);

  const listaMostrada = categoria
    ? productos.filter(
        (p) => p.categoria?.toLowerCase() === categoria.toLowerCase(),
      )
    : [];

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
      {!categoria && (
        <div
          style={{
            textAlign: "center",
            marginBottom: "50px",
            marginTop: "20px",
          }}
        >
          <h1
            style={{ color: "#fff", fontSize: "2.5em", marginBottom: "10px" }}
          >
            Bienvenidos a la Escuela de Música
          </h1>
          <p style={{ color: "#aaa", fontSize: "1.1em", marginBottom: "30px" }}>
            Transforma tu pasión por la música en una técnica profesional.
          </p>

          <div
            style={{
              backgroundImage: "url(/imagenes/Home.jpg)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              padding: "60px 20px",
              borderRadius: "20px",
              border: "1px solid #e67e22",
              maxWidth: "900px",
              margin: "0 auto",
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(0,0,0,0.4)",
                backdropFilter: "blur(8px)",
                padding: "30px",
                borderRadius: "15px",
                display: "inline-block",
              }}
            >
              <h2
                style={{ color: "#fff", fontSize: "2em", margin: "0 0 10px 0" }}
              >
                CLASE DE PRUEBA 🔥 GRATIS!
              </h2>
              <p
                style={{ color: "#fff", fontSize: "1em", margin: "0 0 20px 0" }}
              >
                Desde cualquier parte del mundo vía Zoom.
              </p>
              <a
                href="https://wa.me/5491167572267"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: "none" }}
              >
                <button
                  style={{
                    backgroundColor: "#27ae60",
                    color: "#fff",
                    padding: "12px 30px",
                    border: "none",
                    borderRadius: "8px",
                    fontWeight: "bold",
                    cursor: "pointer",
                    transition: "transform 0.3s",
                  }}
                  onMouseOver={(e) =>
                    (e.target.style.transform = "scale(1.05)")
                  }
                  onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
                >
                  Consultar por WhatsApp
                </button>
              </a>
            </div>
          </div>
        </div>
      )}

      {categoria && (
        <div className="grid-custom" style={{ marginTop: "40px" }}>
          {listaMostrada.length > 0 ? (
            listaMostrada.map((prod) => <Item key={prod.id} prod={prod} />)
          ) : (
            <p style={{ color: "white", textAlign: "center" }}>
              Cargando cursos de esta categoría...
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default Home;
