import { useState } from 'react';
import Navbar from '../layout/Navbar';

const Postular = () => {
  // 1. Estado para capturar los datos exactos del formulario
  const [formData, setFormData] = useState({
    codigo_perfil: `PRO-${Math.floor(Math.random() * 10000)}`,
    titular_profesional: '',
    resumen_competencias: '',
    anios_experiencia: '',
    nivel_educacion: 'Técnico Nivel Superior',
    disponibilidad: 'Inmediata',
    modalidad_preferida: 'Remoto',
    sector_industria_interes: ''
  });

  // 2. Estado para alertas reales del sistema
  const [mensaje, setMensaje] = useState({ tipo: '', texto: '' });

  // 3. Captura lo que escribes en tiempo real
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 4. Envío y validación contra tu API MySQL
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje({ tipo: 'info', texto: 'Procesando registro en el servidor...' });

    // Forzamos el tipo de dato que MySQL exige para los años
    const payloadFormateado = {
      ...formData,
      anios_experiencia: parseInt(formData.anios_experiencia, 10)
    };

    try {
      const response = await fetch('http://localhost:3000/api/v1/perfiles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payloadFormateado)
      });

      // Leemos exactamente qué nos responde el backend
      const data = await response.json();

      if (response.ok) {
        setMensaje({ tipo: 'exito', texto: '✅ Perfil registrado exitosamente en la base de datos.' });
        // Reseteamos el formulario para uno nuevo
        setFormData({ 
          ...formData, 
          titular_profesional: '', 
          resumen_competencias: '', 
          anios_experiencia: '', 
          sector_industria_interes: '', 
          codigo_perfil: `PRO-${Math.floor(Math.random() * 10000)}` 
        });
      } else {
        // Mostramos el motivo real del rechazo
        console.error("Error devuelto por el servidor:", data);
        const motivoError = data.error || data.message || JSON.stringify(data);
        setMensaje({ tipo: 'error', texto: `❌ Rechazado por el servidor. Motivo: ${motivoError}` });
      }
    } catch (error) {
      console.error("Error de conexión:", error);
      setMensaje({ tipo: 'error', texto: '❌ Error Crítico: No hay conexión con el Backend (Servidor apagado).' });
    }
  };

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: '600px', margin: '0 auto', background: 'rgba(255, 255, 255, 0.9)', padding: '40px', borderRadius: '20px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
        <h2 style={{ color: '#0f172a', marginBottom: '20px' }}>Ingreso de Nuevo Perfil</h2>
        
        {/* Alertas Dinámicas */}
        {mensaje.texto && (
          <div style={{ padding: '15px', marginBottom: '20px', borderRadius: '8px', fontWeight: 'bold', 
            background: mensaje.tipo === 'exito' ? '#dcfce7' : mensaje.tipo === 'error' ? '#fee2e2' : '#e0f2fe',
            color: mensaje.tipo === 'exito' ? '#166534' : mensaje.tipo === 'error' ? '#991b1b' : '#075985'
          }}>
            {mensaje.texto}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 'bold', marginBottom: '5px', fontSize: '0.9rem' }}>Titular Profesional</label>
            <input type="text" name="titular_profesional" value={formData.titular_profesional} onChange={handleChange} required placeholder="Ej: Desarrollador Backend Node.js" style={{ padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 'bold', marginBottom: '5px', fontSize: '0.9rem' }}>Años de Experiencia</label>
            <input type="number" name="anios_experiencia" value={formData.anios_experiencia} onChange={handleChange} required min="0" style={{ padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 'bold', marginBottom: '5px', fontSize: '0.9rem' }}>Sector de Interés</label>
            <input type="text" name="sector_industria_interes" value={formData.sector_industria_interes} onChange={handleChange} required placeholder="Ej: Tecnología, Logística, Salud" style={{ padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 'bold', marginBottom: '5px', fontSize: '0.9rem' }}>Resumen de Competencias</label>
            <textarea name="resumen_competencias" value={formData.resumen_competencias} onChange={handleChange} required rows="4" style={{ padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', resize: 'vertical' }}></textarea>
          </div>

          <button type="submit" style={{ background: '#0284c7', color: 'white', padding: '15px', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }}>
            Registrar Perfil en Base de Datos
          </button>

        </form>
      </div>
    </>
  );
};

export default Postular;