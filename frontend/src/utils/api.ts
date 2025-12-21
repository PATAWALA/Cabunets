import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';

const API_URL = 'http://localhost:3000/api';

const api: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Intercepteur pour les requêtes
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('token');
    
    console.log('📤 API Request:', config.method?.toUpperCase(), config.url);
    console.log('📤 Token exists:', !!token);
    console.log('📤 Request headers:', config.headers);
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('📤 Authorization header added');
    }
    
    return config;
  },
  (error) => {
    console.error('📤 API Request Error:', error);
    return Promise.reject(error);
  }
);

// Intercepteur pour les réponses - VERSION CORRIGÉE
api.interceptors.response.use(
  (response) => {
    console.log('📥 API Response', response.status, ':', response.config.url);
    return response;
  },
  (error) => {
    console.error('📥 API Response Error:');
    console.error('📥 URL:', error.config?.url);
    console.error('📥 Status:', error.response?.status);
    console.error('📥 Message:', error.message);
    console.error('📥 Full error:', error);
    
    // NE PAS rediriger automatiquement vers /login
    // Cela casse l'expérience utilisateur
    
    // À la place, on peut juste rejeter l'erreur
    // et laisser chaque composant gérer les erreurs 401
    
    // Vous pouvez aussi vérifier si c'est une route d'authentification
    // pour éviter les redirections inutiles
    const isAuthRoute = error.config?.url?.includes('/auth/');
    
    if (error.response?.status === 401 && !isAuthRoute) {
      console.warn('⚠️ Token invalide ou expiré');
      // NE PAS rediriger ici
      // La déconnexion sera gérée par le composant qui attrape l'erreur
    }
    
    return Promise.reject(error);
  }
);

export default api;