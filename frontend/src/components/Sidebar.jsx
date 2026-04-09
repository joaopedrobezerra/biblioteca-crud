import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">📚</div>
        <div>
          <div className="logo-text">Biblioteca</div>
          <div className="logo-sub">Sistema de acervo</div>
        </div>
      </div>

      <div className="nav-section-label">Menu</div>

      <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
        <span className="nav-icon">⊞</span> Acervo
      </NavLink>

      <NavLink to="/novo" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
        <span className="nav-icon">＋</span> Novo Livro
      </NavLink>

      <NavLink to="/sobre" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
        <span className="nav-icon">◎</span> Sobre
      </NavLink>

      <div className="sidebar-footer">
        <strong>Biblioteca v1.0</strong><br />
        Gerenciamento de Acervo<br />
        © 2025
      </div>
    </aside>
  );
}
