import { Link } from "react-router-dom";

const SobreMi = () => {
  const tuNumero = "5491167572267";
  const mensajePredeterminado =
    "Hola Gabriel, vi tu web y quería consultarte por tus clases de música.";
  const urlWhatsApp = `https://wa.me/${tuNumero}?text=${encodeURIComponent(mensajePredeterminado)}`;

  return (
    
    <div
      style={{
        
        backgroundImage:
          'radial-gradient(circle at center, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%), url("/imagenes/estudio.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        padding: "60px 20px",
        minHeight: "100vh",
      }}
    >
      
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "20px",
          color: "#ffffff",
        }}
      >
        <Link
          to="/"
          style={{
            color: "#27ae60",
            textDecoration: "none",
            fontSize: "0.9em",
            display: "inline-block",
            marginBottom: "20px",
            fontWeight: "500",
          }}
        >
          ← Volver al catálogo
        </Link>

        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <h2
            style={{
              fontSize: "2.5em",
              fontWeight: "700",
              color: "#ffffff",
              marginBottom: "10px",
            }}
          >
            Más de 20 años enseñando música
          </h2>
          <div
            style={{
              width: "60px",
              height: "3px",
              backgroundColor: "#e67e22",
              margin: "0 auto",
              borderRadius: "2px",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            gap: "40px",
            flexWrap: "wrap",
            alignItems: "start",
          }}
        >
          
          <div
            style={{
              flex: "1.3",
              minWidth: "300px",
              fontSize: "1.1em",
              lineHeight: "1.7",
              color: "#ccc",
            }}
          >
            <p style={{ marginBottom: "20px" }}>
              Soy profesor de guitarra y piano con experiencia enseñando a
              alumnos de todas las edades, desde niños hasta adultos mayores. Mi
              enfoque es simple y efectivo: **aprendés tocando las canciones que
              te gustan**.
            </p>

            <p style={{ marginBottom: "20px" }}>
              Después, si te interesa la parte de lectoescritura o profundizar
              en herramientas avanzadas de armonía, podemos avanzar también en
              ese sentido. Eso queda estrictamente a criterio y ritmo de cada
              alumno.
            </p>

            <p
              style={{
                marginBottom: "25px",
                color: "#ffffff",
                fontWeight: "500",
              }}
            >
              Cada clase es dinámica y personalizada. Me adapto por completo a
              tu nivel, tus tiempos y tus objetivos musicales. La idea central
              es que disfrutes tocar desde el primer día.
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                marginTop: "30px",
                backgroundColor: "rgba(0,0,0,0.5)",
                padding: "15px",
                borderRadius: "8px",
                border: "1px solid #2d2d2d",
                width: "fit-content",
              }}
            >
              <span style={{ fontSize: "1.5em" }}>📞</span>
              <div>
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.8em",
                    color: "#888",
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                  }}
                >
                  Escribime directamente
                </p>
                <p
                  style={{
                    margin: 0,
                    fontSize: "1.2em",
                    fontWeight: "bold",
                    color: "#e67e22",
                  }}
                >
                  11 6757-2267
                </p>
              </div>
            </div>
          </div>

          
          <div
            style={{
              flex: "1",
              minWidth: "280px",
              backgroundColor: "rgba(22, 22, 22, 0.8)",
              padding: "30px",
              borderRadius: "12px",
              border: "1px solid #2d2d2d",
              boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
            }}
          >
            <h3
              style={{
                fontSize: "1.4em",
                color: "#ffffff",
                marginTop: 0,
                marginBottom: "15px",
                fontWeight: "600",
              }}
            >
              ¿Querés empezar?
            </h3>
            <p
              style={{
                color: "#ccc",
                fontSize: "0.95em",
                lineHeight: "1.6",
                marginBottom: "25px",
              }}
            >
              Contame qué instrumento querés aprender, tu nivel aproximado y si
              preferís clases presenciales o virtuales. Te respondo enseguida y
              coordinamos tu primera clase de prueba.
            </p>

            <a
              href={urlWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none" }}
            >
              <button
                style={{
                  backgroundColor: "#27ae60",
                  color: "white",
                  border: "none",
                  padding: "14px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  width: "100%",
                  fontWeight: "bold",
                  fontSize: "1em",
                }}
              >
                Contactar por WhatsApp
              </button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SobreMi;
