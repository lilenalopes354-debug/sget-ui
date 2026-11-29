import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Equipes() {
    const [equipes, setEquipes] = useState([]);
    const [form, setForm] = useState({ nome: '', descricao: '' });
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const [editingForm, setEditingForm] = useState({ nome: '', descricao: '' });

    const carregarEquipes = async () => {
        const response = await api.get('/equipes');
        setEquipes(response.data);
    };

    useEffect(() => {
        carregarEquipes()
            .catch(() => setError('Não foi possível carregar as equipes.'))
            .finally(() => setLoading(false));
    }, []);

    const criarEquipe = async (event) => {
        event.preventDefault();
        setError('');
        setMessage('');
        setSaving(true);

        try {
            const response = await api.post('/equipes', {
                nome: form.nome.trim(),
                descricao: form.descricao.trim() || null,
            });
            setEquipes((current) => [...current, response.data]);
            setForm({ nome: '', descricao: '' });
            setMessage('Equipe criada com sucesso.');
        } catch (requestError) {
            setError(requestError.response?.data?.detail
                || requestError.response?.data?.message
                || 'Não foi possível criar a equipe. Verifique a conexão e tente novamente.');
        } finally {
            setSaving(false);
        }
    };

    const excluirEquipe = async (equipe) => {
        if (!window.confirm(`Deseja excluir a equipe "${equipe.nome}"?`)) {
            return;
        }

        setError('');
        setMessage('');
        setDeletingId(equipe.id);
        try {
            await api.delete(`/equipes/${equipe.id}`);
            setEquipes((current) => current.filter((item) => item.id !== equipe.id));
            setMessage('Equipe excluída com sucesso.');
        } catch (requestError) {
            setError(requestError.response?.data?.detail
                || requestError.response?.data?.message
                || (requestError.response?.status === 403
                    ? 'A API ainda não foi atualizada para permitir esta ação. Aguarde o deploy do Render.'
                    : 'Não foi possível excluir a equipe.'));
        } finally {
            setDeletingId(null);
        }
    };

    const iniciarEdicao = (equipe) => {
        setError('');
        setMessage('');
        setEditingId(equipe.id);
        setEditingForm({ nome: equipe.nome, descricao: equipe.descricao || '' });
    };

    const salvarEdicao = async (event, equipeId) => {
        event.preventDefault();
        setError('');
        setMessage('');
        setSaving(true);
        try {
            const response = await api.put(`/equipes/${equipeId}`, {
                nome: editingForm.nome.trim(),
                descricao: editingForm.descricao.trim() || null,
            });
            setEquipes((current) => current.map((equipe) => (
                equipe.id === equipeId ? response.data : equipe
            )));
            setEditingId(null);
            setMessage('Equipe atualizada com sucesso.');
        } catch (requestError) {
            setError(requestError.response?.data?.detail
                || requestError.response?.data?.message
                || (requestError.response?.status === 403
                    ? 'A API ainda não foi atualizada para permitir esta ação. Aguarde o deploy do Render.'
                    : 'Não foi possível atualizar a equipe.'));
        } finally {
            setSaving(false);
        }
    };

    return (
        <main className="page">
            <section className="page-heading">
                <div>
                    <p className="eyebrow">Cadastros</p>
                    <h1>Equipes</h1>
                    <p className="muted">Cadastre equipes e mantenha os grupos do SGET organizados.</p>
                </div>
            </section>

            {message && <p className="notice success" role="status">{message}</p>}
            {error && <p className="notice error" role="alert">{error}</p>}

            <section className="users-layout">
                <form className="card form-card" onSubmit={criarEquipe}>
                    <h2>Criar equipe</h2>
                    <label htmlFor="equipe-nome">Nome da equipe</label>
                    <input
                        id="equipe-nome"
                        required
                        maxLength="100"
                        value={form.nome}
                        onChange={(event) => setForm({ ...form, nome: event.target.value })}
                    />
                    <label htmlFor="equipe-descricao">Descrição (opcional)</label>
                    <input
                        id="equipe-descricao"
                        maxLength="255"
                        value={form.descricao}
                        onChange={(event) => setForm({ ...form, descricao: event.target.value })}
                    />
                    <button className="button" type="submit" disabled={saving}>
                        {saving ? 'Salvando...' : 'Criar equipe'}
                    </button>
                </form>

                <section className="card table-card">
                    <h2>Equipes cadastradas</h2>
                    {loading ? (
                        <p role="status">Carregando equipes...</p>
                    ) : (
                        <div className="table-scroll">
                            <table>
                                <thead>
                                    <tr><th>Nome</th><th>Descrição</th><th>Ações</th></tr>
                                </thead>
                                <tbody>
                                    {equipes.map((equipe) => (
                                        <tr key={equipe.id}>
                                            {editingId === equipe.id ? (
                                                <td colSpan="3">
                                                    <form
                                                        className="team-edit-form"
                                                        onSubmit={(event) => salvarEdicao(event, equipe.id)}
                                                    >
                                                        <label htmlFor={`equipe-nome-${equipe.id}`}>Nome</label>
                                                        <input
                                                            id={`equipe-nome-${equipe.id}`}
                                                            required
                                                            maxLength="100"
                                                            value={editingForm.nome}
                                                            onChange={(event) => setEditingForm({
                                                                ...editingForm,
                                                                nome: event.target.value,
                                                            })}
                                                        />
                                                        <label htmlFor={`equipe-descricao-${equipe.id}`}>
                                                            Descrição
                                                        </label>
                                                        <input
                                                            id={`equipe-descricao-${equipe.id}`}
                                                            maxLength="255"
                                                            value={editingForm.descricao}
                                                            onChange={(event) => setEditingForm({
                                                                ...editingForm,
                                                                descricao: event.target.value,
                                                            })}
                                                        />
                                                        <div className="row-actions">
                                                            <button className="button small" type="submit"
                                                                disabled={saving}>
                                                                {saving ? 'Salvando...' : 'Salvar'}
                                                            </button>
                                                            <button className="button secondary small" type="button"
                                                                onClick={() => setEditingId(null)}>
                                                                Cancelar
                                                            </button>
                                                        </div>
                                                    </form>
                                                </td>
                                            ) : (
                                                <>
                                                    <td>{equipe.nome}</td>
                                                    <td>{equipe.descricao || '—'}</td>
                                                    <td>
                                                        <div className="row-actions">
                                                            <button
                                                                className="button secondary small"
                                                                type="button"
                                                                onClick={() => iniciarEdicao(equipe)}
                                                            >
                                                                Editar
                                                            </button>
                                                            <button
                                                                className="button danger small"
                                                                type="button"
                                                                disabled={deletingId === equipe.id}
                                                                onClick={() => excluirEquipe(equipe)}
                                                            >
                                                                {deletingId === equipe.id
                                                                    ? 'Excluindo...'
                                                                    : 'Excluir'}
                                                            </button>
                                                        </div>
                                                    </td>
                                                </>
                                            )}
                                        </tr>
                                    ))}
                                    {equipes.length === 0 && (
                                        <tr><td colSpan="3">Nenhuma equipe cadastrada.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </section>
        </main>
    );
}
