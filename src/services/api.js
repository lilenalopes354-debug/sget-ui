import axios from 'axios';

const api = axios.create({
    // Este é o endereço onde o seu backend Spring Boot está rodando
    baseURL: 'http://localhost:8080/api',
});

export default api;