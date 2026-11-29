import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function NovaEscala() {
    const navigate = useNavigate();
    const [equipes, setEquipes] = useState([]);
    const [equipesLoading, setEquipesLoading] = useState(true);
    const [equipesError, setEquipesError] = useState('');
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        nome: '',
        data: '',
        horaInicio: '',
        horaFim: '',
        equipeId: '',
    });

    useEffect(() => {
        api.get('/equipes')
            .then((response) => setEquipes(response.data))
            .catch(() => setEquipesError('Não foi possível carregar as equipes.'))
            .finally(() => setEquipesLoading(false));
    }, []);

    const handleChange = (event) => {
        setFormData({ ...formData, [event.target.name]: event.target.value });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');
        setSaving(true);

        try {
            await api.post('/escalas', {
                ...formData,
                equipeId: Number(formData.equipeId),
                colaboradorIds: [],
            });
            navigate('/escalas');
        } catch (requestError) {
            setError(requestError.response?.data?.detail
                || requestError.response?.data?.message
                || 'Não foi possível salvar a escala.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <main className="page">
            <section className="page-heading">
                <div>
                    <p className="eyebrow">Escalas</p>
                    <h1>Nova escala</h1>
                    <p className="muted">Preencha os dados do turno e associe uma equipe.</p>
                </div>
            </section>

            {error && <p className="notice error" role="alert">{error}</p>}
            {equipesError && <p className="notice error" role="alert">{equipesError}</p>}

            <form className="card form-card schedule-form" onSubmit={handleSubmit}>
                <label htmlFor="escala-nome">Nome da escala</label>
                <input
                    id="escala-nome"
                    name="nome"
                    required
                    maxLength="100"
                    value={formData.nome}
                    onChange={handleChange}
                />

                <label htmlFor="escala-data">Data</label>
                <input
                    id="escala-data"
                    name="data"
                    type="date"
                    required
                    value={formData.data}
                    onChange={handleChange}
                />

                <label htmlFor="escala-hora-inicio">Hora de início</label>
                <input
                    id="escala-hora-inicio"
                    name="horaInicio"
                    type="time"
                    required
                    value={formData.horaInicio}
                    onChange={handleChange}
                />

                <label htmlFor="escala-hora-fim">Hora de fim</label>
                <input
                    id="escala-hora-fim"
                    name="horaFim"
                    type="time"
                    required
                    value={formData.horaFim}
                    onChange={handleChange}
                />

                <label htmlFor="escala-equipe">Equipe</label>
                <select
                    id="escala-equipe"
                    name="equipeId"
                    required
                    value={formData.equipeId}
                    onChange={handleChange}
                >
                    <option value="">
                        {equipesLoading ? 'Carregando equipes...' : 'Selecione uma equipe'}
                    </option>
                    {equipes.map((equipe) => (
                        <option key={equipe.id} value={equipe.id}>{equipe.nome}</option>
                    ))}
                </select>

                {!equipesLoading && equipes.length === 0 && (
                    <p className="muted">
                        Nenhuma equipe cadastrada. <Link to="/equipes">Criar uma equipe</Link>.
                    </p>
                )}

                <div className="row-actions">
                    <button className="button" type="submit" disabled={saving || equipes.length === 0}>
                        {saving ? 'Salvando...' : 'Salvar escala'}
                    </button>
                    <Link className="button secondary" to="/equipes">Gerenciar equipes</Link>
                </div>
            </form>
        </main>
    );
}
