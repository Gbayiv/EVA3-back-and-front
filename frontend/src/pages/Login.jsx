import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <form onSubmit={handleLogin} style={{ background: 'white', padding: '40px', borderRadius: '20px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)', width: '300px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <h2 style={{ textAlign: 'center', margin: 0, color: '#0f172a' }}>Iniciar Sesión</h2>
        <input type="email" placeholder="Correo" required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
        <input type="password" placeholder="Contraseña" required style={{ padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' }} />
        <button type="submit" style={{ background: '#0284c7', color: 'white', padding: '12px', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>Entrar</button>
      </form>
    </div>
  );
};

export default Login;