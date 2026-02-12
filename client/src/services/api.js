import axios from 'axios';

const API_URL = '/api';

export const getUsers = () => {
  return axios.get(`${API_URL}/users`);
};

export const getUser = (id) => {
  return axios.get(`${API_URL}/users/${id}`);
};

export const createUser = (userData) => {
  return axios.post(`${API_URL}/users`, userData);
};

export const updateUser = (id, userData) => {
  return axios.patch(`${API_URL}/users/${id}`, userData);
};

export const deleteUser = (id) => {
  return axios.delete(`${API_URL}/users/${id}`);
};

export const checkHealth = () => {
  return axios.get(`${API_URL}/health`);
};
