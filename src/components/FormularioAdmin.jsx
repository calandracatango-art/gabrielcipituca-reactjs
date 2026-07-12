import { useState, useEffect } from "react";
import { collection, addDoc, updateDoc, doc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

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
  const [tipoImg, setTipoImg] = useState("url");

  useEffect(() => {
    if (productoAEditar) {
      setNombre(productoAEditar.nombre || "");
      setPrecio(productoAEditar.precio || "");
      setCategoria(productoAEditar.categoria || "");
      setDescripcionLarga(productoAEditar.descripcionLarga || "");
      setImg(productoAEditar.img || "");
    } else {
      setNombre("");
      setPrecio("");
      setCategoria("");
      setDescripcionLarga("");
      setImg("");
    }
  }, [productoAEditar]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        nombre,
        precio: Number(precio),
        categoria,
        descripcionLarga,
        img,
      };

      if (productoAEditar && productoAEditar.firebaseId) {
        await updateDoc(doc(db, "servicios", productoAEditar.firebaseId), data);
        alert("¡Curso actualizado!");
      } else {
        await addDoc(collection(db, "servicios"), data);
        alert("¡Curso cargado!");
      }
      recargarLista();
      cancelarEdicion();
    } catch (error) {
      alert("Error: " + error.message);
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
        style={{ padding: "8px", minHeight: "80px", resize: "vertical" }}
      />

      <div style={{ display: "flex", gap: "10px" }}>
        <button
          type="button"
          onClick={() => setTipoImg("url")}
          style={{ flex: 1, padding: "5px" }}
        >
          URL
        </button>
        <button
          type="button"
          onClick={() => setTipoImg("archivo")}
          style={{ flex: 1, padding: "5px" }}
        >
          Archivo
        </button>
      </div>

      {tipoImg === "url" ? (
        <input
          type="text"
          placeholder="URL Imagen"
          value={img}
          onChange={(e) => setImg(e.target.value)}
          style={{ padding: "8px" }}
        />
      ) : (
        <input
          type="file"
          onChange={(e) => setImg(URL.createObjectURL(e.target.files[0]))}
          style={{ color: "white" }}
        />
      )}

      {img && (
        <img
          src={img}
          alt="preview"
          style={{
            width: "100px",
            borderRadius: "5px",
            border: "1px solid #444",
          }}
        />
      )}

      <button
        type="submit"
        style={{
          backgroundColor: "#27ae60",
          color: "white",
          padding: "12px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        {productoAEditar ? "Guardar Cambios" : "Cargar Curso"}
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
