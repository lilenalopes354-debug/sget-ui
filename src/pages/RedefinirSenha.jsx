import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../services/api';

export default function RedefinirSenha() {
    const [params] = useSearchParams();
    const token = params.get('token') || '';
    const [senha, setSenha] = useState('');
    const [confirmacao, setConfirmacao] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const enviar = async (event) => {
        event.preventDefault();
        setError('');
        setMessage('');
        if (senha !== confirmacao) {
            setError('As senhas não coincidem.');
            return;
        }
        setSubmitting(true);
        try {
            await api.post('/auth/password-resets', { token, novaSenha: senha });
            setMessage('Senha alterada. Agora você já pode entrar com a nova senha.');
        } catch (requestError) {
            setError(requestError.response?.data?.detail || 'O link é inválido ou expirou.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <main className="auth-page">
            <form className="card auth-card" onSubmit={enviar}>
                <p className="eyebrow">Segurança da conta</p>
                <h1>Redefinir senha</h1>
                {message && <p className="notice success" role="status">{message}</p>}
                {error && <p className="notice error" role="alert">{error}</p>}
                {!token && <p className="notice error">Link sem token. Solicite uma nova redefinição.</p>}
                <label htmlFor="senha">Nova senha</label>
                <input id="senha" type="password" autoComplete="new-password" minLength="12"
                    maxLength="72" required disabled={!token || Boolean(message)}
                    value={senha} onChange={(event) => setSenha(event.target.value)} />
                <label htmlFor="confirmacao">Confirme a nova senha</label>
                <input id="confirmacao" type="password" autoComplete="new-password" minLength="12"
                    maxLength="72" required disabled={!token || Boolean(message)}
                    value={confirmacao} onChange={(event) => setConfirmacao(event.target.value)} />
                <button className="button" type="submit" disabled={!token || submitting || Boolean(message)}>
                    {submitting ? 'Salvando...' : 'Salvar nova senha'}
                </button>
                <Link className="text-link" to="/login">Voltar para o login</Link>
            </form>
        </main>
    );
}
