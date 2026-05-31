import { Link, useNavigate } from 'react-router-dom';
import '../index.css';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <nav style={{ background: 'rgba(255, 255, 255, 0.8)', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderRadius: '0 0 20px 20px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
      <h2 style={{ margin: 0, color: '#0284c7' }}>ProviEmplea</h2>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <Link to="/dashboard" style={{ textDecoration: 'none', color: '#334155', fontWeight: 'bold' }}>Red de Talentos</Link>
        <Link to="/postular" style={{ textDecoration: 'none', color: '#334155', fontWeight: 'bold' }}>Registrar Perfil</Link>
        <button onClick={handleLogout} style={{ background: '#ef4444', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
          Cerrar Sesión
        </button>
      </div>
    </nav>
  );
};

export default Navbar;