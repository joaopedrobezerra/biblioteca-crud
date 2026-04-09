import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Sidebar from './components/Sidebar';
import Acervo from './pages/Acervo';
import NovoLivro from './pages/NovoLivro';
import DetalheLivro from './pages/DetalheLivro';
import Sobre from './pages/Sobre';
import './index.css';

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1e1e1e',
            color: '#f0ede8',
            border: '1px solid #2a2a2a',
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '14px',
          },
          success: { iconTheme: { primary: '#27ae60', secondary: '#000' } },
          error: { iconTheme: { primary: '#c0392b', secondary: '#fff' } },
        }}
      />
      <div className="layout">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Acervo />} />
            <Route path="/novo" element={<NovoLivro />} />
            <Route path="/livros/:id" element={<DetalheLivro />} />
            <Route path="/sobre" element={<Sobre />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
