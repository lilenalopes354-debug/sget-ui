import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/useAuth';

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const sair = async () => {
        try {
            await logout();
            navigate('/login');
        } catch {
            window.alert('Não foi possível encerrar a sessão. Tente novamente.');
        }
    };

    return (
        <nav className="navbar">
            <Link className="brand" to="/">SGET</Link>
            <div className="nav-links">
                <Link to="/">Painel</Link>
                <Link to="/escalas">Escalas</Link>
                <Link to="/nova">Nova escala</Link>
                {user?.perfil === 'ADMIN' && <Link to="/usuarios">Usuários</Link>}
            </div>
            <div className="nav-account">
                <span>{user?.nome}</span>
                <button className="button secondary small" onClick={sair}>Sair</button>
            </div>
        </nav>
    );
}
