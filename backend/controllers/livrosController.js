const db = require('../config/db');

// GET /livros - Listar todos com paginação e busca
const listarLivros = (req, res) => {
  const { page = 1, limit = 6, search = '', genero = '' } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);

  let baseWhere = 'WHERE 1=1';
  const params = [];

  if (search) {
    baseWhere += ' AND (titulo LIKE ? OR autor LIKE ? OR isbn LIKE ?)';
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  if (genero) {
    baseWhere += ' AND genero = ?';
    params.push(genero);
  }

  const countQuery = `SELECT COUNT(*) as total FROM livros ${baseWhere}`;
  const dataQuery = `SELECT * FROM livros ${baseWhere} ORDER BY created_at DESC LIMIT ? OFFSET ?`;

  db.query(countQuery, params, (errCount, countResult) => {
    if (errCount) {
      return res.status(500).json({ erro: 'Erro ao contar registros', detalhes: errCount.message });
    }

    const total = countResult[0].total;
    const totalPages = Math.ceil(total / parseInt(limit));

    db.query(dataQuery, [...params, parseInt(limit), offset], (errData, livros) => {
      if (errData) {
        return res.status(500).json({ erro: 'Erro ao buscar livros', detalhes: errData.message });
      }

      res.json({
        livros,
        paginacao: {
          total,
          totalPages,
          currentPage: parseInt(page),
          limit: parseInt(limit),
        },
      });
    });
  });
};

// GET /livros/:id - Buscar por ID
const buscarLivroPorId = (req, res) => {
  const { id } = req.params;

  if (!id || isNaN(id)) {
    return res.status(400).json({ erro: 'ID inválido' });
  }

  db.query('SELECT * FROM livros WHERE id = ?', [id], (err, resultado) => {
    if (err) {
      return res.status(500).json({ erro: 'Erro ao buscar livro', detalhes: err.message });
    }
    if (resultado.length === 0) {
      return res.status(404).json({ erro: 'Livro não encontrado' });
    }
    res.json(resultado[0]);
  });
};

// POST /livros - Criar novo livro
const criarLivro = (req, res) => {
  const { titulo, autor, isbn, ano_publicacao, genero, editora, num_paginas, disponivel, sinopse } = req.body;

  // Validações
  if (!titulo || titulo.trim().length < 2) {
    return res.status(400).json({ erro: 'Título é obrigatório e deve ter pelo menos 2 caracteres' });
  }
  if (!autor || autor.trim().length < 2) {
    return res.status(400).json({ erro: 'Autor é obrigatório e deve ter pelo menos 2 caracteres' });
  }
  if (!isbn || isbn.trim().length < 10) {
    return res.status(400).json({ erro: 'ISBN é obrigatório e deve ter pelo menos 10 caracteres' });
  }
  // DEPOIS
if (!ano_publicacao || isNaN(ano_publicacao) || ano_publicacao < 1800 || ano_publicacao > new Date().getFullYear()) {
  }
  if (!genero || genero.trim().length < 2) {
    return res.status(400).json({ erro: 'Gênero é obrigatório' });
  }

  const sql = `
    INSERT INTO livros (titulo, autor, isbn, ano_publicacao, genero, editora, num_paginas, disponivel, sinopse)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    titulo.trim(),
    autor.trim(),
    isbn.trim(),
    parseInt(ano_publicacao),
    genero.trim(),
    editora ? editora.trim() : null,
    num_paginas ? parseInt(num_paginas) : null,
    disponivel !== undefined ? (disponivel ? 1 : 0) : 1,
    sinopse ? sinopse.trim() : null,
  ];

  db.query(sql, values, (err, resultado) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ erro: 'ISBN já cadastrado no sistema' });
      }
      return res.status(500).json({ erro: 'Erro ao cadastrar livro', detalhes: err.message });
    }

    db.query('SELECT * FROM livros WHERE id = ?', [resultado.insertId], (errSelect, novoLivro) => {
      if (errSelect) {
        return res.status(201).json({ mensagem: 'Livro cadastrado com sucesso!', id: resultado.insertId });
      }
      res.status(201).json({ mensagem: 'Livro cadastrado com sucesso!', livro: novoLivro[0] });
    });
  });
};

// PUT /livros/:id - Atualizar livro
const atualizarLivro = (req, res) => {
  const { id } = req.params;

  if (!id || isNaN(id)) {
    return res.status(400).json({ erro: 'ID inválido' });
  }

  const { titulo, autor, isbn, ano_publicacao, genero, editora, num_paginas, disponivel, sinopse } = req.body;

  if (!titulo || titulo.trim().length < 2) {
    return res.status(400).json({ erro: 'Título é obrigatório e deve ter pelo menos 2 caracteres' });
  }
  if (!autor || autor.trim().length < 2) {
    return res.status(400).json({ erro: 'Autor é obrigatório e deve ter pelo menos 2 caracteres' });
  }
  if (!isbn || isbn.trim().length < 10) {
    return res.status(400).json({ erro: 'ISBN é obrigatório e deve ter pelo menos 10 caracteres' });
  }
  if (!ano_publicacao || isNaN(ano_publicacao) || ano_publicacao < 1000 || ano_publicacao > new Date().getFullYear()) {
    return res.status(400).json({ erro: 'Ano de publicação inválido' });
  }
  if (!genero || genero.trim().length < 2) {
    return res.status(400).json({ erro: 'Gênero é obrigatório' });
  }

  db.query('SELECT id FROM livros WHERE id = ?', [id], (errCheck, check) => {
    if (errCheck) return res.status(500).json({ erro: 'Erro interno', detalhes: errCheck.message });
    if (check.length === 0) return res.status(404).json({ erro: 'Livro não encontrado' });

    const sql = `
      UPDATE livros SET titulo=?, autor=?, isbn=?, ano_publicacao=?, genero=?, editora=?, num_paginas=?, disponivel=?, sinopse=?
      WHERE id=?
    `;

    const values = [
      titulo.trim(),
      autor.trim(),
      isbn.trim(),
      parseInt(ano_publicacao),
      genero.trim(),
      editora ? editora.trim() : null,
      num_paginas ? parseInt(num_paginas) : null,
      disponivel !== undefined ? (disponivel ? 1 : 0) : 1,
      sinopse ? sinopse.trim() : null,
      id,
    ];

    db.query(sql, values, (err) => {
      if (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(409).json({ erro: 'ISBN já pertence a outro livro cadastrado' });
        }
        return res.status(500).json({ erro: 'Erro ao atualizar livro', detalhes: err.message });
      }

      db.query('SELECT * FROM livros WHERE id = ?', [id], (errSelect, livroAtualizado) => {
        res.json({ mensagem: 'Livro atualizado com sucesso!', livro: livroAtualizado[0] });
      });
    });
  });
};

// DELETE /livros/:id - Remover livro
const deletarLivro = (req, res) => {
  const { id } = req.params;

  if (!id || isNaN(id)) {
    return res.status(400).json({ erro: 'ID inválido' });
  }

  db.query('SELECT titulo FROM livros WHERE id = ?', [id], (errCheck, check) => {
    if (errCheck) return res.status(500).json({ erro: 'Erro interno', detalhes: errCheck.message });
    if (check.length === 0) return res.status(404).json({ erro: 'Livro não encontrado' });

    db.query('DELETE FROM livros WHERE id = ?', [id], (err) => {
      if (err) {
        return res.status(500).json({ erro: 'Erro ao deletar livro', detalhes: err.message });
      }
      res.json({ mensagem: `Livro "${check[0].titulo}" removido com sucesso!` });
    });
  });
};

// GET /livros/generos - Listar gêneros únicos
const listarGeneros = (req, res) => {
  db.query('SELECT DISTINCT genero FROM livros ORDER BY genero ASC', (err, resultado) => {
    if (err) return res.status(500).json({ erro: 'Erro ao buscar gêneros' });
    res.json(resultado.map(r => r.genero));
  });
};

module.exports = { listarLivros, buscarLivroPorId, criarLivro, atualizarLivro, deletarLivro, listarGeneros };
