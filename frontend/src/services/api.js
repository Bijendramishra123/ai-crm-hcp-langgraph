import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json' }
});

export const createInteraction = (data) => API.post('/interactions/', data);
export const getInteractions = () => API.get('/interactions/');
export const getInteraction = (id) => API.get(`/interactions/${id}`);
export const updateInteraction = (id, data) => API.put(`/interactions/${id}`, data);
export const deleteInteraction = (id) => API.delete(`/interactions/${id}`);

export default API;
