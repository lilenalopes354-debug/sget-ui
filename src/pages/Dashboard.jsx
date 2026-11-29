import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../contexts/useAuth';

export default function Dashboard() {
    const { user } = useAuth();
    const [counts, setCounts] = useState({ escalas: 0, equipes: 0, colaboradores: 0 });
    const [error, setError] = useState('');

    useEffect(() => {
        Promise.all([api.get('/escalas'), api.get('/equipes'), api.get('/colaboradores')])
            .then(([escalas, equipes, colaboradores]) => {
                setCounts({
                    escalas: escalas.data.length,
                    equipes: equipes.data.length,
                    colaboradores: colaboradores.data.length,
                });
            })
            .catch(() => setError('Não foi possível carregar os indicadores do painel.'));
    }, []);

    return (
        <main className="page">
            <section className="page-heading">
                <div>
                    <p className="eyebrow">Visão geral</p>
                    <h1>Olá, {user?.nome}</h1>
                    <p className="muted">Acompanhe as informações do sistema de escalas.</p>
                </div>
                <Link className="button" to="/nova">Criar escala</Link>
            </section>
            {error && <p className="notice error" role="alert">{error}</p>}
            <section className="stats-grid" aria-label="Indicadores">
                <article className="card stat-card"><span>Escalas</span><strong>{counts.escalas}</strong><Link to="/escalas">Ver escalas</Link></article>
                <article className="card stat-card"><span>Equipes</span><strong>{counts.equipes}</strong></article>
                <article className="card stat-card"><span>Colaboradores</span><strong>{counts.colaboradores}</strong></article>
            </section>
            <section className="card dashboard-tip">
                <h2>Gestão de escalas</h2>
                <p>Consulte, crie e atualize as escalas de trabalho em um único lugar.</p>
                <Link className="text-link" to="/escalas">Acessar escalas</Link>
            </section>
        </main>
    );
}
