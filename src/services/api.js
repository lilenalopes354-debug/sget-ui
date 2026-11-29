import axios from 'axios';

const configuredApiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';
const normalizedApiUrl = configuredApiUrl.replace(/\/+$/, '');
const apiBaseUrl = /\/api$/i.test(normalizedApiUrl)
    ? normalizedApiUrl
    : `${normalizedApiUrl}/api`;

const api = axios.create({
    baseURL: apiBaseUrl,
    withCredentials: true,
    withXSRFToken: true,
});

function readCookie(name) {
    const cookie = document.cookie
        .split('; ')
        .find((entry) => entry.startsWith(`${name}=`));

    return cookie ? decodeURIComponent(cookie.slice(name.length + 1)) : null;
}

api.interceptors.request.use(async (config) => {
    const method = config.method?.toLowerCase();
    if (['post', 'put', 'patch', 'delete'].includes(method)) {
        let token = readCookie('XSRF-TOKEN');
        if (!token && !config.url?.includes('/auth/csrf')) {
            await api.get('/auth/csrf');
            token = readCookie('XSRF-TOKEN');
        }
        if (token) {
            config.headers.set('X-XSRF-TOKEN', token);
        }
    }

    return config;
});

export default api;
