import { Link } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav style={{ 
            backgroundColor: '#282c34', 
            padding: '15px 30px', 
            color: 'white', 
            display: 'flex', 
            alignItems: 'center',
            gap: '30px', 
            marginBottom: '20px',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
            <h2 style={{ margin: 0, color: '#61dafb' }}>📅 SGET</h2>
            
            <div style={{ display: 'flex', gap: '15px' }}>
                <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
                    📋 Listar Escalas
                </Link>
                <Link to="/nova" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
                    ➕ Nova Escala
                </Link>
            </div>
        </nav>
    );
}