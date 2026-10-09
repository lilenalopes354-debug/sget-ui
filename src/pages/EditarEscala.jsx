import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

export default function EditarEscala() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [equipes, setEquipes] = useState([]); // Estado para guardar a lista de equipas
    const [formData, setFormData] = useState({
        nome: '',
        data: '',
        horaInicio: '',
        horaFim: '',
        equipeId: ''
    });

    useEffect(() => {
        // 1. Vai buscar a lista de equipas para preencher o menu suspenso
        api.get('/equipes')
            .then(response => {
                setEquipes(response.data);
            })
            .catch(error => console.error("Erro ao carregar equipas:", error));

        // 2. Vai buscar os dados da escala atual para preencher o formulário
        api.get(`/escalas/${id}`)
            .then(response => {
                const escala = response.data;
                setFormData({
                    nome: escala.nome,
                    data: escala.data,
                    horaInicio: escala.horaInicio,
                    horaFim: escala.horaFim,
                    equipeId: escala.equipe ? escala.equipe.id : ''
                });
            })
            .catch(error => {
                console.error("Erro ao carregar escala:", error);
            });
    }, [id]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        const payload = {
            ...formData,
            equipeId: Number(formData.equipeId),
            colaboradorIds: []
        };

        api.put(`/escalas/${id}`, payload)
            .then(() => {
                alert('Escala atualizada com sucesso!');
                navigate('/');
            })
            .catch(error => {
                console.error("Erro ao atualizar escala:", error);
                alert('Erro ao guardar as alterações.');
            });
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h2>✏️ Editar Escala</h2>
            <hr />
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', maxWidth: '300px', gap: '10px' }}>
                <label>Nome da Escala:</label>
                <input type="text" name="nome" required value={formData.nome} onChange={handleChange} />

                <label>Data:</label>
                <input type="date" name="data" required value={formData.data} onChange={handleChange} />

                <label>Hora Início:</label>
                <input type="time" name="horaInicio" step="1" required value={formData.horaInicio} onChange={handleChange} />

                <label>Hora Fim:</label>
                <input type="time" name="horaFim" step="1" required value={formData.horaFim} onChange={handleChange} />

                <label>Equipa:</label>
                {/* Aqui está a magia: o select substitui o input manual */}
                <select name="equipeId" required value={formData.equipeId} onChange={handleChange}>
                    <option value="">Selecione uma equipa...</option>
                    {equipes.map(equipe => (
                        <option key={equipe.id} value={equipe.id}>
                            {equipe.nome}
                        </option>
                    ))}
                </select>

                <button type="submit" style={{ marginTop: '10px', padding: '10px', cursor: 'pointer', backgroundColor: '#2196F3', color: 'white', border: 'none', borderRadius: '4px' }}>
                    Guardar Alterações
                </button>
                <button type="button" onClick={() => navigate('/')} style={{ padding: '10px', cursor: 'pointer' }}>
                    Cancelar
                </button>
            </form>
        </div>
    );
}