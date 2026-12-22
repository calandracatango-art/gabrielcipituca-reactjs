
const Footer = () => {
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
            paddingBottom: "20px",
          }}
        >
          <h3 style={{ color: "white", margin: "0 0 10px 0" }}>
            🎸 Gabriel Cipituca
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
      </div>
    </footer>
  );
};

export default Footer;
