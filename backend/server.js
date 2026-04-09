const express = require('express');
const cors = require('cors');
require('dotenv').config();

const livrosRoutes = require('./routes/livros');

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type'],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Log de requisições
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString('pt-BR')}] ${req.method} ${req.url}`);
  next();
});

// Rotas
app.use('/livros', livrosRoutes);

// Rota raiz
app.get('/', (req, res) => {
  res.json({
    mensagem: '📚 API Biblioteca funcionando!',
    versao: '1.0.0',
    endpoints: {
      listar: 'GET /livros',
      buscar: 'GET /livros/:id',
      criar: 'POST /livros',
      atualizar: 'PUT /livros/:id',
      deletar: 'DELETE /livros/:id',
      generos: 'GET /livros/generos',
    },
  });
});

// Rota não encontrada
app.use((req, res) => {
  res.status(404).json({ erro: 'Rota não encontrada' });
});

// Handler de erros globais
app.use((err, req, res, next) => {
  console.error('Erro inesperado:', err);
  res.status(500).json({ erro: 'Erro interno do servidor' });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📚 API Biblioteca pronta!\n`);
});
