import api from '../api/api';

const getAll = async () => {
  const resp = await api.get('/api/ToDos');
  return resp.data;
};

const getById = async id => {
  const resp = await api.get(`/api/ToDos/${id}`);
  return resp.data;
};

const createTodo = async payload => {
  const resp = await api.post('/api/ToDos', payload);
  return resp.data;
};

const updateTodo = async (id, payload) => {
  const resp = await api.put(`/api/ToDos/${id}`, payload);
  return resp.data;
};

const deleteTodo = async id => {
  const resp = await api.delete(`/api/ToDos/${id}`);
  return resp.data;
};

export default { getAll, getById, createTodo, updateTodo, deleteTodo };