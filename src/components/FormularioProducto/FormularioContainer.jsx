import React, { useState } from 'react';
import { FormularioProducto } from './FormularioProducto';

export function FormularioContainer() {
 
  const [datosForm, setDatosForm] = useState({
    nombre: '',
    precio: '',
    stock: ''
  });

  
  const [imagenFile, setImagenFile] = useState(null);

  
  const [loading, setLoading] = useState(false);

 
  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    setDatosForm({
      ...datosForm,
      [name]: value 
    });
  };

  
  const manejarCambioImagen = (evento) => {
    
    setImagenFile(evento.target.files[0]);
  };

  
  const manejarEnvio = async (evento) => {
    evento.preventDefault(); 

    
    if (!imagenFile) {
      alert("Por favor, selecciona una imagen para el producto.");
      return;
    }

    
    setLoading(true);

    
    const formData = new FormData();
    formData.append('image', imagenFile);

   
    const apiKey = '037a9e0f6237c197e1c83a1850d2700d'; 

    try {
      console.log("Iniciando subida de imagen a Imgbb...");
      
      
      const respuestaImgbb = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
        method: 'POST',
        body: formData,
      });

      const datosImgbb = await respuestaImgbb.json();

      if (datosImgbb.success) {
        console.log("¡Imagen subida con éxito! URL obtenida:", datosImgbb.data.url);

       
        const productoCompleto = {
          ...datosForm,
          urlImagen: datosImgbb.data.url
        };

        
        console.log('Objeto FINAL listo para el Backend:', productoCompleto);
        alert(`¡Producto "${datosForm.nombre}" guardado con éxito! (Chequeá la consola del navegador)`);
        
        
        setDatosForm({ nombre: '', precio: '', stock: '' });
        setImagenFile(null);
        
      } else {
        throw new Error('La respuesta de Imgbb no fue exitosa.');
      }

    } catch (error) {
      console.error("Error crítico en el proceso de envío:", error);
      alert("Hubo un error al subir la imagen. Por favor, intentá de nuevo.");
    } finally {
      
      setLoading(false);
    }
  };

  
  return (
    <FormularioProducto
      datosForm={datosForm}
      loading={loading}
      manejarCambio={manejarCambio}
      manejarEnvio={manejarEnvio}
      manejarCambioImagen={manejarCambioImagen}
    />
  );
}