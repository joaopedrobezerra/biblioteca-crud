import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const mensagem =
      error.response?.data?.erro ||
      error.response?.data?.message ||
      'Erro ao conectar com o servidor';
    return Promise.reject(new Error(mensagem));
  }
);

export const livrosService = {
  listar: (params) => api.get('/livros', { params }),
  buscarPorId: (id) => api.get(`/livros/${id}`),
  criar: (data) => api.post('/livros', data),
  atualizar: (id, data) => api.put(`/livros/${id}`, data),
  deletar: (id) => api.delete(`/livros/${id}`),
  listarGeneros: () => api.get('/livros/generos'),
};

export default api;
