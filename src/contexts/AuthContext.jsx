import { useCallback, useEffect, useMemo, useState } from 'react';
import AuthContext from './auth-context';
import api from '../services/api';

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const refreshUser = useCallback(async () => {
        const response = await api.get('/auth/me');
        setUser(response.data);
        return response.data;
    }, []);

    useEffect(() => {
        let active = true;
        const initialize = async () => {
            try {
                await api.get('/auth/csrf');
                const response = await api.get('/auth/me');
                if (active) setUser(response.data);
            } catch (requestError) {
                if (!active) return;
                if (requestError.response?.status === 401) {
                    setUser(null);
                } else {
                    setError('Não foi possível conectar à API. Verifique se o serviço está disponível.');
                }
            } finally {
                if (active) setLoading(false);
            }
        };

        initialize();
        return () => {
            active = false;
        };
    }, []);

    const login = useCallback(async (email, senha) => {
        const response = await api.post('/auth/login', { email, senha });
        setUser(response.data);
        setError('');
        return response.data;
    }, []);

    const logout = useCallback(async () => {
        await api.post('/auth/logout');
        setUser(null);
    }, []);

    const value = useMemo(() => ({
        user, loading, error, login, logout, refreshUser,
    }), [user, loading, error, login, logout, refreshUser]);

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
