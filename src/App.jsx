import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";

import LeitorList from "./pages/LeitorList";
import LeitorCreate from "./pages/LeitorCreate";
import LeitorEdit from "./pages/LeitorEdit";

import LivroList from "./pages/LivroList";
import LivroCreate from "./pages/LivroCreate";
import LivroEdit from "./pages/LivroEdit";

import EmprestimoList from "./pages/EmprestimoList";
import EmprestimoCreate from "./pages/EmprestimoCreate";
import EmprestimoEdit from "./pages/EmprestimoEdit";

import "./styles/global.css";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        {/* Agrupamento de Leitores */}
        <div className="nav-group">
          <Link to="/leitores" className="nav-main">Leitores</Link>
          <Link to="/leitores/create" className="nav-add">    Criar Leitor</Link>
        </div>

        {/* Agrupamento de Livros */}
        <div className="nav-group">
          <Link to="/livros" className="nav-main">Livros</Link>
          <Link to="/livros/create" className="nav-add">    Criar Livro</Link>
        </div>

        {/* Agrupamento de Empréstimos */}
        <div className="nav-group">
          <Link to="/emprestimos" className="nav-main">Empréstimos</Link>
          <Link to="/emprestimos/create" className="nav-add">     Criar Emprestimo</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/emprestimos" />} />

        {/* Rotas de Leitores */}
        <Route path="/leitores" element={<LeitorList />} />
        <Route path="/leitores/create" element={<LeitorCreate />} />
        <Route path="/leitores/edit/:id" element={<LeitorEdit />} />

        {/* Rotas de Livros */}
        <Route path="/livros" element={<LivroList />} />
        <Route path="/livros/create" element={<LivroCreate />} />
        <Route path="/livros/edit/:id" element={<LivroEdit />} />

        {/* Rotas de Empréstimos */}
        <Route path="/emprestimos" element={<EmprestimoList />} />
        <Route path="/emprestimos/create" element={<EmprestimoCreate />} />
        <Route path="/emprestimos/edit/:id" element={<EmprestimoEdit />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;