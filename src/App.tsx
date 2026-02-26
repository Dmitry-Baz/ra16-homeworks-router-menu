// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Menu from './components/Menu';
import Home from './pages/Home';
import Drift from './pages/Drift';
import TimeAttack from './pages/TimeAttack';
import Forza from './pages/Forza';
import './style.css';

export default function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Menu />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/drift" element={<Drift />} />
            <Route path="/timeattack" element={<TimeAttack />} />
            <Route path="/forza" element={<Forza />} />
            {/* Опционально: 404 */}
            <Route path="*" element={
              <div className="container">
                <h1 className="page-title">Страница не найдена</h1>
                <p className="page-content">
                  К сожалению, такой страницы нет. <br />
                  <a href="/" style={{ color: '#ff9800', fontWeight: 'bold' }}>Вернуться на главную</a>
                </p>
              </div>
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
}