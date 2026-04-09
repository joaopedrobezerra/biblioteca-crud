import { useState, useEffect } from 'react';

const GENEROS = [
  'Ficção Científica', 'Fantasia', 'Romance', 'Distopia', 'Sátira',
  'Realismo Mágico', 'Não-ficção', 'Biografia', 'Aventura', 'Terror',
  'Mistério', 'Policial', 'Drama', 'Filosófico', 'Histórico', 'Ficção',
];

const EMPTY_FORM = {
  titulo: '', autor: '', isbn: '', ano_publicacao: '',
  genero: '', editora: '', num_paginas: '', disponivel: true, sinopse: '',
};

export default function LivroForm({ livro, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (livro) {
      setForm({
        titulo: livro.titulo || '',
        autor: livro.autor || '',
        isbn: livro.isbn || '',
        ano_publicacao: livro.ano_publicacao || '',
        genero: livro.genero || '',
        editora: livro.editora || '',
        num_paginas: livro.num_paginas || '',
        disponivel: livro.disponivel === 1 || livro.disponivel === true,
        sinopse: livro.sinopse || '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [livro]);

  const validate = () => {
    const e = {};
    if (!form.titulo.trim() || form.titulo.trim().length < 2) e.titulo = 'Título obrigatório (mín. 2 caracteres)';
    if (!form.autor.trim() || form.autor.trim().length < 2) e.autor = 'Autor obrigatório';
    if (!form.isbn.trim() || form.isbn.trim().length < 10) e.isbn = 'ISBN inválido (mín. 10 caracteres)';
    const ano = parseInt(form.ano_publicacao);
    if (!ano || ano < 1000 || ano > new Date().getFullYear()) e.ano_publicacao = 'Ano inválido';
    if (!form.genero) e.genero = 'Selecione um gênero';
    if (form.num_paginas && (isNaN(form.num_paginas) || parseInt(form.num_paginas) < 1)) e.num_paginas = 'Número de páginas inválido';
    return e;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    onSubmit({ ...form, ano_publicacao: parseInt(form.ano_publicacao), num_paginas: form.num_paginas ? parseInt(form.num_paginas) : null });
  };

  const field = (name, label, required, type = 'text', placeholder = '') => (
    <div className="form-group">
      <label className="form-label">
        {label} {required && <span className="required">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={handleChange}
        placeholder={placeholder}
        className={`form-input ${errors[name] ? 'error' : ''}`}
      />
      {errors[name] && <div className="form-error">{errors[name]}</div>}
    </div>
  );

  return (
    <div>
      <div className="form-row">
        {field('titulo', 'Título', true, 'text', 'Ex: O Senhor dos Anéis')}
        {field('autor', 'Autor', true, 'text', 'Ex: J.R.R. Tolkien')}
      </div>
      <div className="form-row">
        {field('isbn', 'ISBN', true, 'text', 'Ex: 978-8533613379')}
        {field('ano_publicacao', 'Ano de Publicação', true, 'number', 'Ex: 1954')}
      </div>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label">Gênero <span className="required">*</span></label>
          <select name="genero" value={form.genero} onChange={handleChange} className={`form-select ${errors.genero ? 'error' : ''}`}>
            <option value="">Selecione...</option>
            {GENEROS.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
          {errors.genero && <div className="form-error">{errors.genero}</div>}
        </div>
        {field('editora', 'Editora', false, 'text', 'Ex: Companhia das Letras')}
      </div>
      <div className="form-row">
        {field('num_paginas', 'Nº de Páginas', false, 'number', 'Ex: 416')}
        <div className="form-group" style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: '4px' }}>
          <div className="toggle-wrapper">
            <label className="toggle">
              <input type="checkbox" name="disponivel" checked={form.disponivel} onChange={handleChange} />
              <span className="toggle-slider" />
            </label>
            <span style={{ fontSize: 14, color: form.disponivel ? 'var(--success)' : 'var(--text-muted)' }}>
              {form.disponivel ? 'Disponível' : 'Indisponível'}
            </span>
          </div>
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Sinopse</label>
        <textarea name="sinopse" value={form.sinopse} onChange={handleChange} placeholder="Breve descrição do livro..." className="form-textarea" rows={4} />
      </div>
      <div className="modal-footer" style={{ padding: '0', marginTop: '8px' }}>
        <button className="btn btn-secondary" onClick={onCancel} disabled={loading}>Cancelar</button>
        <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
          {loading ? <><div className="spinner" style={{ width: 14, height: 14 }} /> Salvando...</> : (livro ? '✓ Salvar Alterações' : '+ Cadastrar Livro')}
        </button>
      </div>
    </div>
  );
}
