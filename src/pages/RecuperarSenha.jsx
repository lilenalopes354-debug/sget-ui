import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function RecuperarSenha() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const enviar = async (event) => {
        event.preventDefault();
        setMessage('');
        setError('');
        setSubmitting(true);
        try {
            await api.post('/auth/password-reset-requests', { email });
            setMessage('Se a conta estiver ativa, você receberá um link de redefinição no e-mail cadastrado.');
        } catch (requestError) {
            setError(requestError.response?.data?.detail
                || 'Não foi possível solicitar a redefinição. Tente novamente mais tarde.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <main className="auth-page">
            <form className="card auth-card" onSubmit={enviar}>
                <p className="eyebrow">Recuperação de acesso</p>
                <h1>Esqueceu a senha?</h1>
                <p className="muted">Informe o e-mail da sua conta para receber um link seguro.</p>
                {message && <p className="notice success" role="status">{message}</p>}
                {error && <p className="notice error" role="alert">{error}</p>}
                <label htmlFor="email">E-mail</label>
                <input id="email" type="email" autoComplete="email" required
                    value={email} onChange={(event) => setEmail(event.target.value)} />
                <button className="button" type="submit" disabled={submitting}>
                    {submitting ? 'Enviando...' : 'Enviar link'}
                </button>
                <Link className="text-link" to="/login">Voltar para o login</Link>
            </form>
        </main>
    );
}
