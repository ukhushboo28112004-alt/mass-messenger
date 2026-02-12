import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000' });

export const sendMessages = (data) => API.post('/api/messages/send', data);
export const loginUser = (credentials) => API.post('/api/auth/login', credentials);