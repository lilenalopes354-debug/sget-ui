import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../contexts/useAuth';

export default function ListaEscalas() {
    const [escalas, setEscalas] = useState([]);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { user } = useAuth();

    const carregarEscalas = () => {
        api.get('/escalas')
            .then(response => {
                setEscalas(response.data);
            })
            .catch(error => {
                console.error("Erro ao buscar escalas:", error);
                setError('Não foi possível carregar as escalas.');
            });
    };

    useEffect(() => {
        carregarEscalas();
    }, []);

    const handleDelete = (id) => {
        if (window.confirm("Tem certeza que deseja excluir esta escala?")) {
            api.delete(`/escalas/${id}`)
                .then(() => {
                    carregarEscalas();
                })
                .catch(error => {
                    console.error("Erro ao eliminar escala:", error);
                    setError('Não foi possível excluir a escala.');
                });
        }
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h2>📋 Sistema de Gestão de Escalas de Trabalho (SGET)</h2>
            <hr />
            
            <h3>Escalas Cadastradas</h3>
            {error && <p className="notice error" role="alert">{error}</p>}
            
            <button onClick={() => navigate('/nova')} style={{ marginBottom: '20px', padding: '10px', cursor: 'pointer', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px' }}>
                + Nova Escala
            </button>
            
            {escalas.length === 0 ? (
                <p>Nenhuma escala encontrada. O banco está vazio!</p>
            ) : (
                <ul style={{ listStyleType: 'none', padding: 0 }}>
                    {escalas.map(escala => (
                        <li key={escala.id} style={{ marginBottom: '15px', padding: '15px', border: '1px solid #ccc', borderRadius: '5px', backgroundColor: '#f9f9f9' }}>
                            <strong>{escala.nome}</strong> <br />
                            📅 Data: {escala.data} | ⏰ {escala.horaInicio} às {escala.horaFim} <br />
                            👥 Equipe: {escala.equipe ? escala.equipe.nome : 'Sem equipe'} <br />
                            
                            <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
                                <button 
                                    onClick={() => navigate(`/editar/${escala.id}`)} 
                                    style={{ padding: '5px 10px', cursor: 'pointer', backgroundColor: '#2196F3', color: 'white', border: 'none', borderRadius: '3px' }}
                                >
                                    ✏️ Editar
                                </button>

                                {user?.perfil === 'ADMIN' && (
                                    <button
                                        onClick={() => handleDelete(escala.id)}
                                        style={{ padding: '5px 10px', cursor: 'pointer', backgroundColor: '#ff4d4d', color: 'white', border: 'none', borderRadius: '3px' }}
                                    >
                                        🗑️ Excluir
                                    </button>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}