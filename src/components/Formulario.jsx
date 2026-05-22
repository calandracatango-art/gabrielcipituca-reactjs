import { useState } from "react";

const Formulario = () => {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`¡Gracias ${nombre}! Tu consulta fue enviada con éxito.`);
    setNombre("");
    setEmail("");
    setMensaje("");
  };

  return (
    <div style={{ maxWidth: '500px', margin: '50px auto 20px auto', padding: '30px', backgroundColor: '#1e1e1e', borderRadius: '12px', border: '1px solid #333' }}>
      
      <h3 style={{ textAlign: 'center', marginBottom: '25px', color: '#27ae60', fontSize: '1.4em' }}>
        Dejanos tu consulta
      </h3>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="text" 
          placeholder="Tu Nombre" 
          value={nombre} 
          onChange={(e) => setNombre(e.target.value)} 
          required 
          style={{ padding: '12px', borderRadius: '6px', border: '1px solid #333', backgroundColor: '#121212', color: 'white' }}
        />
        <input 
          type="email" 
          placeholder="Tu Correo Electrónico" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
          style={{ padding: '12px', borderRadius: '6px', border: '1px solid #333', backgroundColor: '#121212', color: 'white' }}
        />
        <textarea 
          placeholder="Escribí tu consulta acá..." 
          value={mensaje} 
          onChange={(e) => setMensaje(e.target.value)} 
          rows="4"
          required
          style={{ padding: '12px', borderRadius: '6px', border: '1px solid #333', backgroundColor: '#121212', color: 'white', resize: 'none', lineHeight: '1.4' }}
        ></textarea>
        <button type="submit" style={{ backgroundColor: '#27ae60', color: 'white', border: 'none', padding: '12px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', fontSize: '1em', marginTop: '5px' }}>
          Enviar Consulta
        </button>
      </form>
    </div>
  );
};

export default Formulario;