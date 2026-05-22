import React from 'react';

export function FormularioProducto({ datosForm, loading, manejarCambio, manejarEnvio, manejarCambioImagen }) {
  
  const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    maxWidth: '28rem',
    margin: '3rem auto',
    padding: '2rem',
    backgroundColor: '#1e1e1e',
    border: '1px solid #333',
    borderRadius: '12px',
    gap: '20px',
    color: 'white'
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '8px',
    color: '#aaa',
    fontSize: '0.9em',
    fontWeight: '500'
  };

  const inputStyle = {
    width: '100%',
    padding: '10px',
    backgroundColor: '#121212',
    border: '1px solid #444',
    borderRadius: '6px',
    color: 'white',
    fontSize: '1em',
    boxSizing: 'border-box'
  };

  return (
    <form style={formStyle} onSubmit={manejarEnvio}>
      
      <h3 style={{ margin: '0 0 10px 0', color: '#27ae60', textAlign: 'center' }}>
        Añadir Nuevo Curso / Taller
      </h3>
      
      
      <div>
        <label style={labelStyle}>Nombre del Curso:</label>
        <input
          type="text"
          placeholder="Ej: Ensamble de Rock, Tango en Guitarra, etc."
          name="nombre"
          value={datosForm.nombre}
          onChange={manejarCambio}
          style={inputStyle}
          required
        />
      </div>

      
      <div>
        <label style={labelStyle}>Arancel Mensual ($):</label>
        <input
          type="number"
          placeholder="Ej: 30000"
          name="precio"
          value={datosForm.precio}
          onChange={manejarCambio}
          style={inputStyle}
          required
        />
      </div>

      
      <div>
        <label style={labelStyle}>Cupos / Vacantes Disponibles:</label>
        <input
          type="number"
          placeholder="Ej: 5"
          name="stock"
          value={datosForm.stock}
          onChange={manejarCambio}
          style={inputStyle}
          required
        />
      </div>

      <div>
        <label style={labelStyle}>Imagen de Portada del Curso:</label>
        <input
          type="file"
          accept="image/*"
          onChange={manejarCambioImagen}
          style={{ ...inputStyle, padding: '8px' }}
          required
        />
      </div>

      
      <button 
        type="submit" 
        disabled={loading}
        style={{
          backgroundColor: loading ? '#555' : '#27ae60',
          color: 'white',
          border: 'none',
          padding: '12px',
          borderRadius: '6px',
          fontSize: '1em',
          fontWeight: 'bold',
          cursor: loading ? 'not-allowed' : 'pointer',
          transition: 'background-color 0.3s ease',
          marginTop: '10px'
        }}
      >
        {loading ? 'Subiendo material del curso...' : 'Publicar Curso'}
      </button>
    </form>
  );
}