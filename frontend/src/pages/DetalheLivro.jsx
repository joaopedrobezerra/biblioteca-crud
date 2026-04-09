import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { livrosService } from '../services/api';
import Modal from '../components/Modal';
import LivroForm from '../components/LivroForm';

export default function Detalhelivro() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [livro, setLivro] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const fetchLivro = async () => {
    setLoading(true);
    try {
      const { data } = await livrosService.buscarPorId(id);
      setLivro(data);
    } catch (err) {
      toast.error(err.message);
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchLivro(); }, [id]);

  const handleSave = async (formData) => {
    setSaving(true);
    try {
      const { data } = await livrosService.atualizar(id, formData);
      setLivro(data.livro);
      toast.success('Livro atualizado!');
      setModalOpen(false);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Remover "${livro.titulo}"? Esta ação não pode ser desfeita.`)) return;
    try {
      await livrosService.deletar(id);
      toast.success('Livro removido!');
      navigate('/');
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;
  if (!livro) return null;

  const campoInfo = (label, value) => (
    <div className="detail-field">
      <div className="detail-label">{label}</div>
      <div className="detail-value">{value || <span style={{ color: 'var(--text-muted)' }}>—</span>}</div>
    </div>
  );

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 32 }}>
        <button className="btn btn-secondary btn-sm" onClick={() => navigate(-1)}>← Voltar</button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4, letterSpacing: 1, textTransform: 'uppercase' }}>Detalhe do Livro</div>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 28, margin: 0 }}>{livro.titulo}</h1>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-secondary" onClick={() => setModalOpen(true)}>✎ Editar</button>
          <button className="btn btn-danger" onClick={handleDelete}>🗑 Remover</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 24 }}>
        {/* Coluna esquerda */}
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div style={{
              width: '100%', aspectRatio: '2/3', background: 'var(--surface2)',
              borderRadius: 8, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', marginBottom: 20,
              border: '1px solid var(--border)', color: 'var(--text-muted)',
            }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>📖</div>
              <div style={{ fontSize: 12 }}>Sem capa</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <span className={`badge ${livro.disponivel ? 'badge-disponivel' : 'badge-indisponivel'}`} style={{ fontSize: 13, padding: '6px 16px' }}>
                {livro.disponivel ? '✓ Disponível' : '✕ Indisponível'}
              </span>
            </div>
          </div>
          <div className="card">
            {campoInfo('ISBN', livro.isbn)}
            {campoInfo('Nº de Páginas', livro.num_paginas ? `${livro.num_paginas} páginas` : null)}
            {campoInfo('Editora', livro.editora)}
            <div className="detail-field">
              <div className="detail-label">Gênero</div>
              <span className="badge badge-genero" style={{ marginTop: 4 }}>{livro.genero}</span>
            </div>
          </div>
        </div>

        {/* Coluna direita */}
        <div>
          <div className="card" style={{ marginBottom: 16 }}>
            <div style={{ marginBottom: 20 }}>
              <div className="detail-label">Autor</div>
              <div className="detail-value" style={{ fontSize: 18, fontFamily: 'Playfair Display, serif' }}>{livro.autor}</div>
            </div>
            {campoInfo('Ano de Publicação', livro.ano_publicacao)}
          </div>

          {livro.sinopse && (
            <div className="card" style={{ marginBottom: 16 }}>
              <div className="detail-label" style={{ marginBottom: 10 }}>Sinopse</div>
              <p style={{ color: 'var(--text-soft)', lineHeight: 1.8, fontSize: 14 }}>{livro.sinopse}</p>
            </div>
          )}

          <div className="card">
            <div className="detail-label" style={{ marginBottom: 12 }}>Informações do Registro</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {campoInfo('Cadastrado em', new Date(livro.created_at).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' }))}
              {campoInfo('Última atualização', new Date(livro.updated_at).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' }))}
            </div>
          </div>
        </div>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={`Editar: ${livro.titulo}`}>
        <LivroForm livro={livro} onSubmit={handleSave} onCancel={() => setModalOpen(false)} loading={saving} />
      </Modal>
    </div>
  );
}
