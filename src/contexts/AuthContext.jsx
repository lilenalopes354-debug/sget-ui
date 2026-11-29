import { useCallback, useMemo, useState } from 'react';
import AuthContext from './auth-context';
import api from '../services/api';

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const loading = false;
    const error = '';

    const refreshUser = useCallback(async () => {
        const response = await api.get('/auth/me');
        setUser(response.data);
        return response.data;
    }, []);

    const login = useCallback(async (email, senha) => {
        const response = await api.post('/auth/login', { email, senha });
        setUser(response.data);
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
