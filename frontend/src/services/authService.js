import api from '../api';

export const login = (form) => api.post('/auth/login', form);
export const register = (form) => api.post('/auth/register', form);