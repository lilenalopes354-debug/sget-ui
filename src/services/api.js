import axios from 'axios';

const configuredApiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';
const normalizedApiUrl = configuredApiUrl.replace(/\/+$/, '');
const apiBaseUrl = /\/api$/i.test(normalizedApiUrl)
    ? normalizedApiUrl
    : `${normalizedApiUrl}/api`;

const api = axios.create({
    baseURL: apiBaseUrl,
    withCredentials: true,
});

let csrfToken = null;

function rememberCsrfToken(response) {
    if (response.config.url?.endsWith('/auth/csrf')) {
        if (typeof response.data !== 'string' || !response.data) {
            throw new Error('A API retornou um token CSRF inválido.');
        }
        csrfToken = response.data;
    }

    return response;
}

api.interceptors.response.use(rememberCsrfToken);

api.interceptors.request.use(async (config) => {
    const method = config.method?.toLowerCase();
    if (['post', 'put', 'patch', 'delete'].includes(method)) {
        if (!csrfToken && !config.url?.endsWith('/auth/csrf')) {
            await api.get('/auth/csrf');
        }
        if (csrfToken) {
            config.headers.set('X-XSRF-TOKEN', csrfToken);
        }
    }

    return config;
});

export default api;
