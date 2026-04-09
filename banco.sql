-- ============================================================
-- BIBLIOTECA - Sistema de Gerenciamento de Livros
-- ============================================================

CREATE DATABASE IF NOT EXISTS biblioteca_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE biblioteca_db;

DROP TABLE IF EXISTS livros;

CREATE TABLE livros (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(255) NOT NULL,
  autor VARCHAR(255) NOT NULL,
  isbn VARCHAR(20) UNIQUE NOT NULL,
  ano_publicacao YEAR NOT NULL,
  genero VARCHAR(100) NOT NULL,
  editora VARCHAR(150),
  num_paginas INT,
  disponivel TINYINT(1) DEFAULT 1,
  sinopse TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO livros (titulo, autor, isbn, ano_publicacao, genero, editora, num_paginas, disponivel, sinopse) VALUES
('O Senhor dos Anéis', 'J.R.R. Tolkien', '978-8533613379', 1954, 'Fantasia', 'Martins Fontes', 1200, 1, 'A épica jornada de Frodo e seus companheiros para destruir o Um Anel e salvar a Terra-média das garras de Sauron.'),
('1984', 'George Orwell', '978-8535914849', 1949, 'Distopia', 'Companhia das Letras', 416, 1, 'Em um futuro sombrio, Winston Smith vive sob o regime totalitário do Partido, onde o Grande Irmão vigia a todos.'),
('Dom Casmurro', 'Machado de Assis', '978-8535902776', 1899, 'Romance', 'Companhia das Letras', 256, 1, 'Bentinho, o Dom Casmurro, relembra sua juventude e seu amor por Capitu, levantando a dúvida sobre sua fidelidade.'),
('Sapiens', 'Yuval Noah Harari', '978-8535919691', 2011, 'Não-ficção', 'Companhia das Letras', 464, 0, 'Uma breve história da humanidade, desde os primeiros humanos até os dias atuais.'),
('O Alquimista', 'Paulo Coelho', '978-8504018028', 1988, 'Ficção', 'HarperCollins', 208, 1, 'A história de Santiago, um jovem pastor que viaja pelo mundo em busca de seu tesouro pessoal.'),
('Cem Anos de Solidão', 'Gabriel García Márquez', '978-8501012036', 1967, 'Realismo Mágico', 'Record', 448, 1, 'A saga da família Buendía ao longo de sete gerações na cidade fictícia de Macondo.'),
('Duna', 'Frank Herbert', '978-8576572008', 1965, 'Ficção Científica', 'Aleph', 680, 0, 'Em um futuro distante, o jovem Paul Atreides luta pela sobrevivência no planeta deserto Arrakis.'),
('A Revolução dos Bichos', 'George Orwell', '978-8535906776', 1945, 'Sátira', 'Companhia das Letras', 152, 1, 'Uma alegoria política sobre a Revolução Russa, contada através de animais que tomam controle de uma fazenda.');
