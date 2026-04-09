# 📚 Biblioteca — Sistema de Gerenciamento de Acervo

Sistema web CRUD completo para gerenciamento de livros, desenvolvido com React, Node.js + Express e MySQL.

## 👤 Desenvolvedor

**João Pedro Bezerra**  
Pjbl— Desenvolvimento Web Full Stack

---

## 🛠 Tecnologias

- **Frontend:** React 18, React Router DOM, Axios, React Hot Toast
- **Backend:** Node.js, Express, mysql2, CORS, dotenv
- **Banco de Dados:** MySQL

---

## 🚀 Como rodar o projeto

### Pré-requisitos
- Node.js >= 16
- MySQL >= 8.0
- npm

---

### 1. Banco de Dados

1. Abra o **MySQL Workbench** (ou outro cliente MySQL)
2. Vá em **Server > Data Import**
3. Selecione **Import from Self-Contained File** e escolha o arquivo `banco.sql`
4. Clique em **Start Import**

Ou via terminal:
```bash
mysql -u root -p < banco.sql
```

---

### 2. Backend

```bash
cd backend
npm install
```

Crie o arquivo `.env` com base no `.env.example`:
```bash
cp .env.example .env
```

Edite o `.env` com suas credenciais do MySQL:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=biblioteca_db
DB_PORT=3306
PORT=3001
```

Inicie o servidor:
```bash
npm start
```

O backend estará disponível em: **http://localhost:3001**

---

### 3. Frontend

```bash
cd frontend
npm install
npm start
```

O frontend estará disponível em: **http://localhost:3000**

---

## 📋 Endpoints da API

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/livros` | Listar livros (com busca e paginação) |
| GET | `/livros/:id` | Buscar livro por ID |
| POST | `/livros` | Cadastrar novo livro |
| PUT | `/livros/:id` | Atualizar livro |
| DELETE | `/livros/:id` | Remover livro |
| GET | `/livros/generos` | Listar gêneros cadastrados |

### Parâmetros de busca (GET /livros)
- `page` — página atual (padrão: 1)
- `limit` — itens por página (padrão: 7)
- `search` — busca por título, autor ou ISBN
- `genero` — filtro por gênero

---

## 🗂 Estrutura do Projeto

```
biblioteca/
├── banco.sql                  # Script SQL do banco de dados
├── README.md
├── backend/
│   ├── server.js              # Entrada do servidor Express
│   ├── package.json
│   ├── .env.example
│   ├── config/
│   │   └── db.js              # Configuração do MySQL
│   ├── controllers/
│   │   └── livrosController.js # Lógica de negócio
│   └── routes/
│       └── livros.js          # Definição das rotas
└── frontend/
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── App.jsx             # Rotas da aplicação
        ├── index.js
        ├── index.css           # Estilos globais
        ├── services/
        │   └── api.js          # Configuração do Axios
        ├── components/
        │   ├── Sidebar.jsx
        │   ├── Modal.jsx
        │   └── LivroForm.jsx
        └── pages/
            ├── Acervo.jsx      # Listagem principal
            ├── NovoLivro.jsx   # Cadastro
            ├── DetalheLivro.jsx # Visualização detalhada
            └── Sobre.jsx       # Informações do sistema
```

---

## ✨ Funcionalidades

- **Listagem** com busca por título, autor e ISBN
- **Filtro** por gênero literário
- **Paginação** nos resultados
- **Cadastro** de novo livro via modal ou página dedicada
- **Edição** de livro via modal
- **Visualização detalhada** de cada livro
- **Exclusão** com confirmação
- **Controle de disponibilidade** (toggle disponível/indisponível)
- **Validações** no frontend e no backend
- **Tratamento de erros** com mensagens ao usuário (toast notifications)
