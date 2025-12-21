// utils/publicApi.ts - Pour les appels sans token
import axios from "axios";

const API_URL = "http://localhost:3000/api";

const publicApi = axios.create({
  baseURL: API_URL,
  withCredentials: false,
});

// Pas d'intercepteur de token pour les routes publiques
export default publicApi;