import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function NovaEscala() {
    const navigate = useNavigate();

    const [equipes, setEquipes] = useState([]); // Estado para as equipas
    const [formData, setFormData] = useState({
        nome: '',
        data: '',
        horaInicio: '',
        horaFim: '',
        equipeId: ''
    });

    // Vai buscar as equipas assim que a página abre
    useEffect(() => {
        api.get('/equipes')
            .then(response => {
                setEquipes(response.data);
            })
            .catch(error => console.error("Erro ao carregar equipas:", error));
    }, []);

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
                <select name="equipeId" required value={formData.equipeId} onChange={handleChange}>
                    <option value="">Selecione uma equipa...</option>
                    {equipes.map(equipe => (
                        <option key={equipe.id} value={equipe.id}>
                            {equipe.nome}
                        </option>
                    ))}
                </select>

                <button type="submit" style={{ marginTop: '10px', padding: '10px', cursor: 'pointer', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px' }}>
                    Salvar Escala
                </button>
                <button type="button" onClick={() => navigate('/')} style={{ padding: '10px', cursor: 'pointer' }}>
                    Cancelar
                </button>
            </form>
        </div>
    );
}