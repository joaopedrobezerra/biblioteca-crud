import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { livrosService } from '../services/api';
import LivroForm from '../components/LivroForm';

export default function NovoLivro() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);

  const handleSave = async (formData) => {
    setSaving(true);
    try {
      const { data } = await livrosService.criar(formData);
      toast.success('Livro cadastrado com sucesso!');
      navigate(`/livros/${data.livro.id}`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Novo Livro</h1>
        <p>Cadastre um novo título no acervo</p>
      </div>
      <div className="card" style={{ maxWidth: 720 }}>
        <LivroForm
          livro={null}
          onSubmit={handleSave}
          onCancel={() => navigate('/')}
          loading={saving}
        />
      </div>
    </div>
  );
}
