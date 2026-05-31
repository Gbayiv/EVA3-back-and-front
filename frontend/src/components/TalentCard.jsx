import { useState } from 'react';

const TalentCard = ({ perfil, onEliminar, onEditar }) => {
  // Estado para controlar si el texto está expandido o no
  const [expandido, setExpandido] = useState(false);

  return (
    <div className="talent-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="talent-card__header">
        <span className="talent-card__codigo">{perfil.codigo_perfil}</span>
        <span className="badge">{perfil.disponibilidad}</span>
      </div>
      
      <h3 className="talent-card__titulo">{perfil.titular_profesional}</h3>
      
      <ul className="talent-card__meta">
        <li><strong>Experiencia:</strong> {perfil.anios_experiencia} años</li>
        <li><strong>Formación:</strong> {perfil.nivel_educacion}</li>
        <li><strong>Sector:</strong> {perfil.sector_industria_interes}</li>
      </ul>

      {/* Aquí funciona el "Ver más" */}
      <div className="talent-card__resumen" style={{ flexGrow: 1 }}>
        <p className={expandido ? "" : "truncado"}>
          {perfil.resumen_competencias}
        </p>
      </div>

      <button className="btn-toggle" onClick={() => setExpandido(!expandido)}>
        {expandido ? 'Ver menos ↑' : 'Ver más ↓'}
      </button>

      {/* Botones del CRUD requeridos por la evaluación */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '15px', borderTop: '1px solid #e2e8f0', paddingTop: '15px' }}>
        <button 
          onClick={() => onEditar(perfil)}
          style={{ flex: 1, background: '#f59e0b', color: 'white', padding: '10px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
          Editar
        </button>
        <button 
          onClick={() => onEliminar(perfil.id)}
          style={{ flex: 1, background: '#ef4444', color: 'white', padding: '10px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default TalentCard;