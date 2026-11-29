import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function ListaEscalas() {
    const [escalas, setEscalas] = useState([]);
    const [error, setError] = useState('');
    const [deletingId, setDeletingId] = useState(null);
    const navigate = useNavigate();

    const carregarEscalas = async () => {
        try {
            const response = await api.get('/escalas');
            setEscalas(response.data);
            setError('');
        } catch {
            setError('Não foi possível carregar as escalas.');
        }
    };

    useEffect(() => {
        carregarEscalas();
    }, []);

    const handleDelete = async (escala) => {
        if (!window.confirm(`Tem certeza que deseja excluir a escala "${escala.nome}"?`)) {
            return;
        }

        setDeletingId(escala.id);
        setError('');
        try {
            await api.delete(`/escalas/${escala.id}`);
            setEscalas((current) => current.filter((item) => item.id !== escala.id));
        } catch (requestError) {
            setError(requestError.response?.data?.detail
                || requestError.response?.data?.message
                || 'Não foi possível excluir a escala.');
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <main className="page">
            <section className="page-heading">
                <div>
                    <p className="eyebrow">Agenda</p>
                    <h1>Escalas cadastradas</h1>
                    <p className="muted">Consulte, edite ou exclua os turnos cadastrados.</p>
                </div>
                <button className="button" onClick={() => navigate('/nova')}>
                    Nova escala
                </button>
            </section>

            {error && <p className="notice error" role="alert">{error}</p>}

            {escalas.length === 0 ? (
                <section className="card empty-state">
                    <h2>Nenhuma escala cadastrada</h2>
                    <p className="muted">Crie uma escala para começar a organizar os turnos.</p>
                    <button className="button" onClick={() => navigate('/nova')}>Criar escala</button>
                </section>
            ) : (
                <ul className="schedule-list">
                    {escalas.map(escala => (
                        <li key={escala.id} className="card schedule-card">
                            <div>
                                <h2>{escala.nome}</h2>
                                <p>Data: {escala.data}</p>
                                <p>Horário: {escala.horaInicio} às {escala.horaFim}</p>
                                <p>Equipe: {escala.equipe?.nome || 'Sem equipe'}</p>
                            </div>
                            <div className="row-actions">
                                <button className="button secondary small"
                                    onClick={() => navigate(`/editar/${escala.id}`)}>
                                    Editar
                                </button>
                                <button className="button danger small"
                                    disabled={deletingId === escala.id}
                                    onClick={() => handleDelete(escala)}>
                                    {deletingId === escala.id ? 'Excluindo...' : 'Excluir'}
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
}