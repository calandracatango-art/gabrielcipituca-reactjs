const Footer = () => {
  const staff = [
    {
      name: "Gabriel C.",
      role: "Director & Guitarra",
      bio: "Especialista en Armonía, Tango y Rock.",
      bgColor: "#3498db",
    },
    {
      name: "Martín G.",
      role: "Prof. de Teoría Musical",
      bio: "Compositor y arreglador académico.",
      bgColor: "#e67e22",
    },
    {
      name: "Elena R.",
      role: "Clases Online & Piano",
      bio: "Especialista en pedagogía musical remota.",
      bgColor: "#27ae60",
    },
  ];

  return (
    <footer
      style={{
        backgroundColor: "#111",
        color: "#aaa",
        padding: "40px 20px",
        borderTop: "1px solid #2d2d2d",
        marginTop: "60px",
        fontSize: "0.9em",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "30px",
        }}
      >
        <div
          style={{
            textAlign: "center",
            borderBottom: "1px solid #222",
            paddingBottom: "20px",
          }}
        >
          <h3 style={{ color: "white", margin: "0 0 10px 0" }}>
            🎸 Gabriel Cipituca{" "}
          </h3>
          <p style={{ margin: "5px 0" }}>
            Formación integral para músicos, guitarristas y productores
            contemporáneos.
          </p>
          <p style={{ color: "#666", fontSize: "0.85em" }}>
            📍 Capital Federal, Buenos Aires, Argentina | ©{" "}
            {new Date().getFullYear()} Todos los derechos reservados.
          </p>
        </div>

        <div>
          <h4
            style={{
              color: "white",
              textAlign: "center",
              marginBottom: "30px",
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}
          >
            Nuestro Staff Docente
          </h4>
          <div
            style={{
              display: "flex",
              gap: "30px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            {staff.map((profe, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: "transparent",
                  border: "none",
                  width: "260px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    backgroundColor: profe.bgColor,
                    borderRadius: "50%",
                    margin: "0 auto 15px auto",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontSize: "24px" /* Tamaño fijo */,
                    fontWeight: "bold",
                    flexShrink: 0,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "clip" /* Asegura corte limpio */,
                    boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
                  }}
                >
                  {profe.name.charAt(0)}
                </div>

                <h5
                  style={{
                    color: "white",
                    margin: "0 0 5px 0",
                    fontSize: "1.1em",
                  }}
                >
                  {profe.name}
                </h5>
                <p
                  style={{
                    color: profe.bgColor,
                    fontWeight: "bold",
                    margin: "0 0 10px 0",
                    fontSize: "0.85em",
                  }}
                >
                  {profe.role}
                </p>
                <p
                  style={{
                    color: "#888",
                    margin: 0,
                    fontSize: "0.85em",
                    lineHeight: "1.4",
                  }}
                >
                  {profe.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
