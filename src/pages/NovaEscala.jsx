import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function NovaEscala() {
    const navigate = useNavigate();
    const [equipes, setEquipes] = useState([]);
    const [equipesLoading, setEquipesLoading] = useState(true);
    const [equipesError, setEquipesError] = useState('');
    const [showNewTeamForm, setShowNewTeamForm] = useState(false);
    const [newTeam, setNewTeam] = useState({ nome: '', descricao: '' });
    const [creatingTeam, setCreatingTeam] = useState(false);
    const [teamMessage, setTeamMessage] = useState('');
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        nome: '',
        data: '',
        horaInicio: '',
        horaFim: '',
        equipeId: ''
    });

    useEffect(() => {
        api.get('/equipes')
            .then(response => {
                setEquipes(response.data);
            })
            .catch(() => setEquipesError('Não foi possível carregar as equipes. A API pode estar indisponível.'))
            .finally(() => setEquipesLoading(false));
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCreateTeam = async (event) => {
        event.preventDefault();
        setTeamMessage('');
        setEquipesError('');
        setCreatingTeam(true);

        try {
            const response = await api.post('/equipes', {
                nome: newTeam.nome.trim(),
                descricao: newTeam.descricao.trim() || null,
            });
            setEquipes((current) => [...current, response.data]);
            setFormData((current) => ({ ...current, equipeId: String(response.data.id) }));
            setNewTeam({ nome: '', descricao: '' });
            setShowNewTeamForm(false);
            setTeamMessage('Equipe criada e selecionada.');
        } catch (requestError) {
            setEquipesError(requestError.response?.data?.detail || 'Não foi possível criar a equipe.');
        } finally {
            setCreatingTeam(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.equipeId) {
            setError('Selecione ou cadastre uma equipe para continuar.');
            return;
        }

        setError('');
        const payload = {
            ...formData,
            equipeId: Number(formData.equipeId),
            colaboradorIds: []
        };

        api.post('/escalas', payload)
            .then(() => {
                alert('Escala criada com sucesso!');
                navigate('/');
            })
            .catch(error => {
                console.error("Erro ao criar escala:", error);
                alert('Erro ao salvar. Verifique os dados.');
            });
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h2>➕ Cadastrar Nova Escala</h2>
            <hr />
            
            <form id="escala-form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', maxWidth: '300px', gap: '10px' }}>
                <label>Nome da Escala:</label>
                <input type="text" name="nome" required value={formData.nome} onChange={handleChange} />

                <label>Data:</label>
                <input type="date" name="data" required value={formData.data} onChange={handleChange} />

                <label>Hora Início:</label>
                <input type="time" name="horaInicio" step="1" required value={formData.horaInicio} onChange={handleChange} />

                <label>Hora Fim:</label>
                <input type="time" name="horaFim" step="1" required value={formData.horaFim} onChange={handleChange} />

                <label>Equipa:</label>
                <select name="equipeId" value={formData.equipeId} onChange={handleChange}>
                    <option value="">Selecione uma equipa...</option>
                    {equipes.map(equipe => (
                        <option key={equipe.id} value={equipe.id}>
                            {equipe.nome}
                        </option>
                    ))}
                </select>

            </form>

            <div style={{ maxWidth: '300px', display: 'grid', gap: '10px', marginTop: '10px' }}>
                {equipesLoading && <p role="status">Carregando equipes...</p>}
                {equipesError && <p className="notice error" role="alert">{equipesError}</p>}
                {teamMessage && <p className="notice success" role="status">{teamMessage}</p>}
                <button
                    className="button secondary"
                    type="button"
                    onClick={() => setShowNewTeamForm((visible) => !visible)}
                >
                    {showNewTeamForm ? 'Cancelar cadastro de equipe' : 'Cadastrar nova equipe'}
                </button>

                {showNewTeamForm && (
                    <form className="card form-card" onSubmit={handleCreateTeam}>
                        <h3>Nova equipe</h3>
                        <label htmlFor="equipe-nome">Nome da equipe</label>
                        <input
                            id="equipe-nome"
                            required
                            maxLength="100"
                            value={newTeam.nome}
                            onChange={(event) => setNewTeam({ ...newTeam, nome: event.target.value })}
                        />
                        <label htmlFor="equipe-descricao">Descrição (opcional)</label>
                        <input
                            id="equipe-descricao"
                            maxLength="255"
                            value={newTeam.descricao}
                            onChange={(event) => setNewTeam({ ...newTeam, descricao: event.target.value })}
                        />
                        <button className="button" type="submit" disabled={creatingTeam}>
                            {creatingTeam ? 'Criando equipe...' : 'Salvar equipe'}
                        </button>
                    </form>
                )}

                {error && <p className="notice error" role="alert">{error}</p>}
                <button className="button" type="submit" form="escala-form">Salvar Escala</button>
                <button className="button secondary" type="button" onClick={() => navigate('/')}>
                    Cancelar
                </button>
            </div>
        </div>
    );
}