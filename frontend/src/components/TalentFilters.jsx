const TalentFilters = ({ filtros, setFiltros }) => {
  
  const handleChange = (e) => {
    setFiltros({
      ...filtros,
      [e.target.name]: e.target.value
    });
  };

  return (
    <aside className="talent-filters">
      <h2 style={{ marginBottom: '20px', color: '#0f172a' }}>Filtrar Búsqueda</h2>

      <div className="filter-group">
        <label>Experiencia mínima (años)</label>
        <input 
          type="number" 
          name="experiencia" 
          min="0" 
          value={filtros.experiencia} 
          onChange={handleChange}
          placeholder="Ej: 3"
        />
      </div>

      <div className="filter-group">
        <label>Formación Académica</label>
        <select name="formacion" value={filtros.formacion} onChange={handleChange}>
          <option value="Todos los niveles">Todos los niveles</option>
          <option value="Técnico Nivel Medio">Técnico Nivel Medio</option>
          <option value="Técnico Nivel Superior">Técnico Nivel Superior</option>
          <option value="Profesional">Profesional</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Sector de Interés</label>
        <input 
          type="text" 
          name="sector" 
          value={filtros.sector} 
          onChange={handleChange}
          placeholder="Ej: Tecnología, Salud..."
        />
      </div>
    </aside>
  );
};

export default TalentFilters;