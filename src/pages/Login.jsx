import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/useAuth';

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const enviar = async (event) => {
        event.preventDefault();
        setError('');
        setSubmitting(true);
        try {
            await login(email, senha);
            navigate('/', { replace: true });
        } catch (requestError) {
            setError(requestError.response?.status === 401
                ? 'E-mail ou senha inválidos.'
                : 'Não foi possível entrar. Verifique a conexão com a API.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <main className="auth-page">
            <form className="card auth-card" onSubmit={enviar}>
                <p className="eyebrow">Sistema de Gestão de Escalas</p>
                <h1>Entrar no SGET</h1>
                <p className="muted">Use sua conta para acessar o painel.</p>
                {error && <p className="notice error" role="alert">{error}</p>}
                <label htmlFor="email">E-mail</label>
                <input id="email" type="email" autoComplete="username" required
                    value={email} onChange={(event) => setEmail(event.target.value)} />
                <label htmlFor="senha">Senha</label>
                <input id="senha" type="password" autoComplete="current-password" required
                    value={senha} onChange={(event) => setSenha(event.target.value)} />
                <button className="button" type="submit" disabled={submitting}>
                    {submitting ? 'Entrando...' : 'Entrar'}
                </button>
                <Link className="text-link" to="/recuperar-senha">Esqueci minha senha</Link>
                <p className="muted small-text">A criação de contas é feita por administradores.</p>
            </form>
        </main>
    );
}
