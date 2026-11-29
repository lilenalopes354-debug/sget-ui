
import { Link } from 'react-router-dom';

export default function Navbar() {
    return (
        <nav className="navbar">
            <Link className="brand" to="/">SGET</Link>

            <div className="nav-links">
                <Link to="/">Painel</Link>
                <Link to="/escalas">Escalas</Link>
                <Link to="/nova">Nova escala</Link>
                <Link to="/usuarios">Usuários</Link>
            </div>

            <div className="nav-account">
                <span>Sistema SGET</span>
            </div>
        </nav>
    );
}
