import { useState, useEffect } from 'react';
import TalentFilters from './TalentFilters';
import TalentCard from './TalentCard';

const DashboardContainer = () => {
  const [perfiles, setPerfiles] = useState([]);
  const [filtrados, setFiltrados] = useState([]);
  const [cargando, setCargando] = useState(true);
  
  // Estado para el modal de edición
  const [perfilEditando, setPerfilEditando] = useState(null);
  
  const [filtros, setFiltros] = useState({
    experiencia: '',
    formacion: 'Todos los niveles',
    sector: ''
  });

  // 1. LEER (La "R" del CRUD)
  const cargarPerfiles = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/v1/perfiles');
      const data = await response.json();
      const perfilesDB = Array.isArray(data) ? data : data.data || [];
      setPerfiles(perfilesDB);
      setFiltrados(perfilesDB);
      setCargando(false);
    } catch (error) {
      console.error("Error al traer datos:", error);
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarPerfiles();
  }, []);

  // FILTRADO DINÁMICO (IGNORA TILDES Y MAYÚSCULAS)
  useEffect(() => {
    let resultado = perfiles;
    
    if (filtros.experiencia) {
      resultado = resultado.filter(p => p.anios_experiencia >= parseInt(filtros.experiencia));
    }
    
    if (filtros.formacion !== 'Todos los niveles') {
      resultado = resultado.filter(p => p.nivel_educacion === filtros.formacion);
    }
    
    if (filtros.sector) {
      // Función para limpiar acentos
      const limpiarTexto = (texto) => 
        texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

      resultado = resultado.filter(p => 
        limpiarTexto(p.sector_industria_interes).includes(limpiarTexto(filtros.sector))
      );
    }
    
    setFiltrados(resultado);
  }, [filtros, perfiles]);

  // 2. ELIMINAR (La "D" del CRUD)
  const handleEliminar = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este perfil? Esto aplicará un borrado lógico.')) return;
    try {
      const response = await fetch(`http://localhost:3000/api/v1/perfiles/${id}`, { method: 'DELETE' });
      if (response.ok) {
        setPerfiles(perfiles.filter(p => p.id !== id && p.id_perfil !== id));
      } else {
        alert('Error al eliminar en el backend.');
      }
    } catch (error) {
      console.error('Error eliminando:', error);
    }
  };

  // 3. ACTUALIZAR (La "U" del CRUD)
  const handleEditar = (perfil) => {
    setPerfilEditando(perfil);
  };

  const guardarEdicion = async (e) => {
    e.preventDefault();
    const id = perfilEditando.id || perfilEditando.id_perfil;
    
    // Empaquetamos solo los datos permitidos
    const datosParaActualizar = {
      titular_profesional: perfilEditando.titular_profesional,
      anios_experiencia: perfilEditando.anios_experiencia,
      sector_industria_interes: perfilEditando.sector_industria_interes,
      resumen_competencias: perfilEditando.resumen_competencias
    };
    
    try {
      const response = await fetch(`http://localhost:3000/api/v1/perfiles/${id}`, {
        method: 'PATCH', // Coincide con tu router.patch
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datosParaActualizar)
      });

      if (response.ok) {
        setPerfiles(perfiles.map(p => 
          (p.id === id || p.id_perfil === id) ? { ...p, ...datosParaActualizar } : p
        ));
        setPerfilEditando(null); 
      } else {
        alert('❌ Error del servidor al intentar actualizar.');
      }
    } catch (error) {
      console.error('Error editando:', error);
    }
  };

  return (
    <div className="dashboard-layout">
      <TalentFilters filtros={filtros} setFiltros={setFiltros} />
      
      <div className="dashboard-main">
        {cargando ? (
          <h3 style={{ color: '#0284c7' }}>Cargando base de talentos...</h3>
        ) : filtrados.length === 0 ? (
          <div style={{ background: 'white', padding: '30px', borderRadius: '12px', textAlign: 'center' }}>
            <h3 style={{ color: '#475569' }}>No se encontraron perfiles con esos filtros.</h3>
          </div>
        ) : (
          <div className="cards-grid">
            {filtrados.map((perfil, index) => (
              <TalentCard 
                key={perfil.id || perfil.id_perfil || index} 
                perfil={perfil} 
                onEliminar={handleEliminar}
                onEditar={handleEditar}
              />
            ))}
          </div>
        )}
      </div>

      {/* MODAL DE EDICIÓN */}
      {perfilEditando && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(15, 23, 42, 0.7)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ background: 'white', padding: '40px', borderRadius: '20px', width: '90%', maxWidth: '500px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}>
            <h2 style={{ color: '#0f172a', marginTop: 0, marginBottom: '20px' }}>Editar Perfil</h2>
            
            <form onSubmit={guardarEdicion} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <label style={{ fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '5px' }}>Titular Profesional</label>
                <input type="text" value={perfilEditando.titular_profesional} onChange={(e) => setPerfilEditando({...perfilEditando, titular_profesional: e.target.value})} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} required />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <label style={{ fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '5px' }}>Años de Experiencia</label>
                <input type="number" value={perfilEditando.anios_experiencia} onChange={(e) => setPerfilEditando({...perfilEditando, anios_experiencia: parseInt(e.target.value, 10)})} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} required min="0" />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <label style={{ fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '5px' }}>Sector</label>
                <input type="text" value={perfilEditando.sector_industria_interes} onChange={(e) => setPerfilEditando({...perfilEditando, sector_industria_interes: e.target.value})} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }} required />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <label style={{ fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '5px' }}>Resumen</label>
                <textarea value={perfilEditando.resumen_competencias} onChange={(e) => setPerfilEditando({...perfilEditando, resumen_competencias: e.target.value})} style={{ padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', resize: 'vertical' }} rows="3" required />
              </div>

              <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
                <button type="submit" style={{ flex: 1, background: '#0284c7', color: 'white', padding: '12px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
                  Guardar Cambios
                </button>
                <button type="button" onClick={() => setPerfilEditando(null)} style={{ flex: 1, background: '#ef4444', color: 'white', padding: '12px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardContainer;