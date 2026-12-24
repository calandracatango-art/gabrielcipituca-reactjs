
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:3000"}/api/services`;

const FormularioAdmin = ({
  productoAEditar,
  recargarLista,
  cancelarEdicion,
}) => {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [categoria, setCategoria] = useState("");
  const [descripcionLarga, setDescripcionLarga] = useState("");
  const [img, setImg] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [notificacion, setNotificacion] = useState(null);

  const { obtenerToken } = useAuth();

  useEffect(() => {
    if (productoAEditar) {
      setNombre(productoAEditar.nombre || "");
      setPrecio(productoAEditar.precio || "");
      setCategoria(productoAEditar.categoria || "");
      setDescripcionLarga(productoAEditar.descripcionLarga || "");
      setImg(productoAEditar.img || "");
    } else {
      limpiarFormulario();
    }
  }, [productoAEditar]);

  const limpiarFormulario = () => {
    setNombre("");
    setPrecio("");
    setCategoria("");
    setDescripcionLarga("");
    setImg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (guardando) return;

    setNotificacion(null);

    try {
      setGuardando(true);

      const token = await obtenerToken();

      const data = {
        nombre,
        precio: Number(precio),
        categoria,
        descripcionLarga,
        img,
      };

      const estaEditando =
        productoAEditar && productoAEditar.firebaseId;

      const url = estaEditando
        ? `${API_URL}/${productoAEditar.firebaseId}`
        : API_URL;

      const response = await fetch(url, {
        method: estaEditando ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      const resultado = await response.json();

      if (!response.ok) {
        throw new Error(
          resultado.error ||
          resultado.message ||
          "No se pudo guardar el servicio"
        );
      }

      limpiarFormulario();
      cancelarEdicion();

      setNotificacion({
        tipo: "exito",
        mensaje: estaEditando
          ? "Curso actualizado correctamente."
          : "Curso cargado correctamente.",
      });

      await recargarLista();

    } catch (error) {
      console.error("Error al guardar servicio:", error);

      setNotificacion({
        tipo: "error",
        mensaje: error.message.replace(
          "VALIDATION_ERROR: ",
          ""
        ),
      });

    } finally {
      setGuardando(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        maxWidth: "400px",
        backgroundColor: "#222",
        padding: "20px",
        borderRadius: "10px",
      }}
    >
      <h3 style={{ color: "white" }}>
        {productoAEditar ? "Editar Curso" : "Nuevo Curso"}
      </h3>

      {notificacion && (
        <div
          role={notificacion.tipo === "error" ? "alert" : "status"}
          style={{
            padding: "12px",
            borderRadius: "6px",
            backgroundColor:
              notificacion.tipo === "exito" ? "#173d2b" : "#482323",
            border:
              notificacion.tipo === "exito"
                ? "1px solid #27ae60"
                : "1px solid #e74c3c",
            color: "white",
            fontSize: "14px",
          }}
        >
          {notificacion.mensaje}
        </div>
      )}

      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        required
        style={{ padding: "8px" }}
      />

      <input
        type="number"
        placeholder="Precio"
        value={precio}
        onChange={(e) => setPrecio(e.target.value)}
        required
        min="0"
        style={{ padding: "8px" }}
      />

      <input
        type="text"
        placeholder="Categoría"
        value={categoria}
        onChange={(e) => setCategoria(e.target.value)}
        required
        style={{ padding: "8px" }}
      />

      <textarea
        placeholder="Descripción Larga"
        value={descripcionLarga}
        onChange={(e) => setDescripcionLarga(e.target.value)}
        required
        style={{
          padding: "8px",
          minHeight: "80px",
          resize: "vertical",
        }}
      />

      <label style={{ color: "white" }}>
        Ruta o URL de la imagen
      </label>

      <input
        type="text"
        placeholder="/imagenes/NombreArchivo.jpg"
        value={img}
        onChange={(e) => setImg(e.target.value)}
        style={{ padding: "8px" }}
      />

      <small style={{ color: "#bbb" }}>
        Las imágenes locales deben estar dentro de public/imagenes.
        También podés utilizar una URL externa.
      </small>

      {img && (
        <img
          src={img}
          alt="Vista previa"
          style={{
            width: "120px",
            borderRadius: "5px",
            border: "1px solid #444",
          }}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          onLoad={(e) => {
            e.currentTarget.style.display = "block";
          }}
        />
      )}

      <button
        type="submit"
        disabled={guardando}
        style={{
          backgroundColor: guardando ? "#777" : "#27ae60",
          color: "white",
          padding: "12px",
          border: "none",
          borderRadius: "5px",
          cursor: guardando ? "not-allowed" : "pointer",
          fontWeight: "bold",
        }}
      >
        {guardando
          ? "Guardando..."
          : productoAEditar
            ? "Guardar Cambios"
            : "Cargar Curso"}
      </button>

      {productoAEditar && (
        <button
          type="button"
          onClick={cancelarEdicion}
          style={{
            padding: "10px",
            backgroundColor: "#7f8c8d",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Cancelar
        </button>
      )}
    </form>
  );
};

export default FormularioAdmin;

