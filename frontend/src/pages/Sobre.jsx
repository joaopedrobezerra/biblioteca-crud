export default function Sobre() {
  return (
    <div>
      <div className="page-header">
        <h1>Sobre o Sistema</h1>
        <p>Informações sobre o projeto e o desenvolvedor</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="card">
          <div style={{ fontSize: 32, marginBottom: 16 }}>📚</div>
          <h2 style={{ fontSize: 22, marginBottom: 10 }}>Biblioteca Digital</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.8, marginBottom: 16 }}>
            Sistema completo de gerenciamento de acervo bibliográfico. Permite cadastrar, consultar, 
            editar e remover livros com controle de disponibilidade.
          </p>
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16 }}>
            <div style={{ fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 12 }}>Funcionalidades</div>
            {['CRUD completo de livros', 'Busca por título, autor e ISBN', 'Filtro por gênero literário', 'Paginação de resultados', 'Controle de disponibilidade'].map(f => (
              <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontSize: 14, color: 'var(--text-soft)' }}>
                <span style={{ color: 'var(--accent)' }}>✓</span> {f}
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ borderColor: 'var(--accent-dim)', background: 'var(--accent-bg)' }}>
          <div style={{ fontSize: 32, marginBottom: 16 }}>👤</div>
          <div style={{ fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 8, fontWeight: 600 }}>Desenvolvedor</div>
          <h2 style={{ fontSize: 26, fontFamily: 'Playfair Display, serif', color: 'var(--accent)', marginBottom: 6 }}>
            João Pedro Bezerra
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Estudante — Desenvolvimento Web</p>
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16, marginTop: 20 }}>
            <div style={{ fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 12 }}>Tecnologias utilizadas</div>
            {[
              { label: 'Frontend', value: 'React + React Router' },
              { label: 'Backend', value: 'Node.js + Express' },
              { label: 'Banco de Dados', value: 'MySQL' },
              { label: 'HTTP Client', value: 'Axios' },
            ].map(({ label, value }) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 14 }}>
                <span style={{ color: 'var(--text-muted)' }}>{label}</span>
                <span style={{ color: 'var(--text-soft)', fontWeight: 500 }}>{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ gridColumn: '1 / -1' }}>
          <div style={{ fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 16 }}>Stack Técnica</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {[
              { icon: '⚛️', name: 'React 18', desc: 'Interface do usuário' },
              { icon: '🟢', name: 'Node.js', desc: 'Runtime JavaScript' },
              { icon: '🚂', name: 'Express', desc: 'Framework web' },
              { icon: '🐬', name: 'MySQL', desc: 'Banco de dados relacional' },
            ].map(({ icon, name, desc }) => (
              <div key={name} style={{ textAlign: 'center', padding: 16, background: 'var(--surface2)', borderRadius: 10, border: '1px solid var(--border)' }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>{icon}</div>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
