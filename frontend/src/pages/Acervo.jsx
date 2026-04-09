import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { livrosService } from '../services/api';
import Modal from '../components/Modal';
import LivroForm from '../components/LivroForm';

export default function Acervo() {
  const navigate = useNavigate();
  const [livros, setLivros] = useState([]);
  const [paginacao, setPaginacao] = useState({ total: 0, totalPages: 1, currentPage: 1 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [generoFiltro, setGeneroFiltro] = useState('');
  const [generos, setGeneros] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingLivro, setEditingLivro] = useState(null);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [page, setPage] = useState(1);

  const fetchLivros = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await livrosService.listar({ page, limit: 7, search, genero: generoFiltro });
      setLivros(data.livros);
      setPaginacao(data.paginacao);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, [page, search, generoFiltro]);

  useEffect(() => {
    fetchLivros();
  }, [fetchLivros]);

  useEffect(() => {
    livrosService.listarGeneros().then(({ data }) => setGeneros(data)).catch(() => {});
  }, []);

  useEffect(() => {
    setPage(1);
  }, [search, generoFiltro]);

  const handleEdit = (livro) => { setEditingLivro(livro); setModalOpen(true); };
  const handleNovoLivro = () => { setEditingLivro(null); setModalOpen(true); };

  const handleSave = async (formData) => {
    setSaving(true);
    try {
      if (editingLivro) {
        await livrosService.atualizar(editingLivro.id, formData);
        toast.success('Livro atualizado com sucesso!');
      } else {
        await livrosService.criar(formData);
        toast.success('Livro cadastrado com sucesso!');
      }
      setModalOpen(false);
      fetchLivros();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    try {
      await livrosService.deletar(confirmDelete.id);
      toast.success(`"${confirmDelete.titulo}" removido!`);
      setConfirmDelete(null);
      fetchLivros();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const totalDisp = livros.filter(l => l.disponivel).length;

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h1>Acervo</h1>
          <p>Gerencie todos os livros da biblioteca</p>
        </div>
        <button className="btn btn-primary" onClick={handleNovoLivro}>＋ Novo Livro</button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total de Livros</div>
          <div className="stat-value">{paginacao.total}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Disponíveis (pág. atual)</div>
          <div className="stat-value">{totalDisp}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Gêneros Cadastrados</div>
          <div className="stat-value">{generos.length}</div>
        </div>
      </div>

      <div className="card">
        <div className="search-bar">
          <div className="search-input-wrapper" style={{ flex: 1 }}>
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Buscar por título, autor ou ISBN..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="form-input"
              style={{ paddingLeft: 38 }}
            />
          </div>
          <select
            value={generoFiltro}
            onChange={e => setGeneroFiltro(e.target.value)}
            className="form-select"
            style={{ width: 180 }}
          >
            <option value="">Todos os gêneros</option>
            {generos.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>

        {loading ? (
          <div className="loading-center"><div className="spinner" /></div>
        ) : livros.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>Nenhum livro encontrado</h3>
            <p>{search ? 'Tente outra busca.' : 'Cadastre o primeiro livro!'}</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Título</th>
                  <th>Autor</th>
                  <th>Ano</th>
                  <th>Gênero</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {livros.map(livro => (
                  <tr key={livro.id}>
                    <td>
                      <span
                        style={{ fontWeight: 500, cursor: 'pointer', color: 'var(--text)' }}
                        onClick={() => navigate(`/livros/${livro.id}`)}
                      >
                        {livro.titulo}
                      </span>
                      {livro.editora && <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{livro.editora}</div>}
                    </td>
                    <td style={{ color: 'var(--text-soft)' }}>{livro.autor}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{livro.ano_publicacao}</td>
                    <td><span className="badge badge-genero">{livro.genero}</span></td>
                    <td>
                      <span className={`badge ${livro.disponivel ? 'badge-disponivel' : 'badge-indisponivel'}`}>
                        {livro.disponivel ? 'Disponível' : 'Indisponível'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button className="btn btn-secondary btn-sm" onClick={() => navigate(`/livros/${livro.id}`)}>Ver</button>
                        <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(livro)}>Editar</button>
                        <button className="btn btn-danger btn-sm" onClick={() => setConfirmDelete(livro)}>Excluir</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!loading && paginacao.totalPages > 1 && (
          <div className="pagination">
            <div className="pagination-info">
              {(page - 1) * 7 + 1}–{Math.min(page * 7, paginacao.total)} de {paginacao.total} livros
            </div>
            <div className="pagination-controls">
              <button className="page-btn" disabled={page === 1} onClick={() => setPage(p => p - 1)}>‹</button>
              {Array.from({ length: paginacao.totalPages }, (_, i) => i + 1).map(p => (
                <button key={p} className={`page-btn ${p === page ? 'active' : ''}`} onClick={() => setPage(p)}>{p}</button>
              ))}
              <button className="page-btn" disabled={page === paginacao.totalPages} onClick={() => setPage(p => p + 1)}>›</button>
            </div>
          </div>
        )}
      </div>

      {/* Modal Criar/Editar */}
      <Modal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditingLivro(null); }}
        title={editingLivro ? `Editar: ${editingLivro.titulo}` : 'Cadastrar Novo Livro'}
      >
        <LivroForm
          livro={editingLivro}
          onSubmit={handleSave}
          onCancel={() => { setModalOpen(false); setEditingLivro(null); }}
          loading={saving}
        />
      </Modal>

      {/* Modal Confirmar Exclusão */}
      {confirmDelete && (
        <div className="modal-overlay" onClick={() => setConfirmDelete(null)}>
          <div className="confirm-dialog" onClick={e => e.stopPropagation()}>
            <div className="confirm-icon">🗑️</div>
            <h3>Remover Livro</h3>
            <p>Tem certeza que deseja remover <strong>"{confirmDelete.titulo}"</strong>? Esta ação não pode ser desfeita.</p>
            <div className="confirm-actions">
              <button className="btn btn-secondary" onClick={() => setConfirmDelete(null)}>Cancelar</button>
              <button className="btn btn-danger" onClick={handleDelete}>Confirmar Exclusão</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
