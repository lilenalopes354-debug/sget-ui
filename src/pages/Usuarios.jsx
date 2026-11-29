import { useEffect, useState } from 'react';
import api from '../services/api';

const initialForm = { nome: '', email: '', senha: '', perfil: 'USUARIO' };

export default function Usuarios() {
    const [usuarios, setUsuarios] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const carregar = async () => {
        const response = await api.get('/usuarios');
        return response.data;
    };

    useEffect(() => {
        carregar()
            .then((dados) => setUsuarios(dados))
            .catch(() => setError('Não foi possível carregar os usuários.'));
    }, []);

    const criar = async (event) => {
        event.preventDefault();
        setError('');
        setMessage('');
        try {
            await api.post('/usuarios', form);
            setForm(initialForm);
            setMessage('Conta criada com sucesso.');
            setUsuarios(await carregar());
        } catch (requestError) {
            setError(requestError.response?.data?.detail || 'Não foi possível criar a conta.');
        }
    };

    const alterarStatus = async (usuario) => {
        setError('');
        try {
            await api.put(`/usuarios/${usuario.id}/status?ativo=${!usuario.ativo}`);
            setUsuarios(await carregar());
        } catch (requestError) {
            setError(requestError.response?.data?.detail || 'Não foi possível alterar o status da conta.');
        }
    };

    const alterarPerfil = async (usuario) => {
        setError('');
        const perfil = usuario.perfil === 'ADMIN' ? 'USUARIO' : 'ADMIN';
        try {
            await api.patch(`/usuarios/${usuario.id}/perfil?perfil=${perfil}`);
            setUsuarios(await carregar());
        } catch (requestError) {
            setError(requestError.response?.data?.detail || 'Não foi possível alterar o perfil da conta.');
        }
    };

    return (
        <main className="page">
            <section className="page-heading">
                <div>
                    <p className="eyebrow">Administração</p>
                    <h1>Usuários</h1>
                    <p className="muted">Somente administradores podem criar e gerenciar contas.</p>
                </div>
            </section>
            {message && <p className="notice success" role="status">{message}</p>}
            {error && <p className="notice error" role="alert">{error}</p>}
            <section className="users-layout">
                <form className="card form-card" onSubmit={criar}>
                    <h2>Criar conta</h2>
                    <label htmlFor="nome">Nome</label>
                    <input id="nome" required maxLength="120" value={form.nome}
                        onChange={(event) => setForm({ ...form, nome: event.target.value })} />
                    <label htmlFor="email">E-mail</label>
                    <input id="email" type="email" required value={form.email}
                        onChange={(event) => setForm({ ...form, email: event.target.value })} />
                    <label htmlFor="senha">Senha temporária (mínimo 12 caracteres)</label>
                    <input id="senha" type="password" required minLength="12" maxLength="72"
                        value={form.senha}
                        onChange={(event) => setForm({ ...form, senha: event.target.value })} />
                    <label htmlFor="perfil">Perfil</label>
                    <select id="perfil" value={form.perfil}
                        onChange={(event) => setForm({ ...form, perfil: event.target.value })}>
                        <option value="USUARIO">Usuário</option>
                        <option value="ADMIN">Administrador</option>
                    </select>
                    <button className="button" type="submit">Criar conta</button>
                </form>
                <section className="card table-card">
                    <h2>Contas cadastradas</h2>
                    <div className="table-scroll">
                        <table>
                            <thead><tr><th>Nome</th><th>E-mail</th><th>Perfil</th><th>Status</th><th>Ações</th></tr></thead>
                            <tbody>
                                {usuarios.map((usuario) => (
                                    <tr key={usuario.id}>
                                        <td>{usuario.nome}</td>
                                        <td>{usuario.email}</td>
                                        <td>{usuario.perfil}</td>
                                        <td>{usuario.ativo ? 'Ativo' : 'Inativo'}</td>
                                        <td>
                                            <div className="row-actions">
                                                <button className="button secondary small"
                                                    onClick={() => alterarPerfil(usuario)}>
                                                    {usuario.perfil === 'ADMIN' ? 'Tornar usuário' : 'Tornar admin'}
                                                </button>
                                                <button className="button secondary small"
                                                    onClick={() => alterarStatus(usuario)}>
                                                    {usuario.ativo ? 'Desativar' : 'Ativar'}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {usuarios.length === 0 && <tr><td colSpan="5">Nenhuma conta cadastrada.</td></tr>}
                            </tbody>
                        </table>
                    </div>
                </section>
            </section>
        </main>
    );
}
