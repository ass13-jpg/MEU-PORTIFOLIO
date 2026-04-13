import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/home';
import Sobre from './pages/Sobre';
import Portfolio from './pages/Portfolio';

function App() {
  return (
    <BrowserRouter basename="/~ass13"> 
      <nav style={{ display: 'flex', justifyContent: 'center', gap: '30px', padding: '20px' }}>
        <Link to="/">Início</Link>
        <Link to="/sobre">Sobre mim</Link>
        <Link to="/portfolio">Portfólio</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/portfolio" element={<Portfolio />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;