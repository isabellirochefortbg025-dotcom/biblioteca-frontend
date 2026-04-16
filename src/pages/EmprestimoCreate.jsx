import { useState, useEffect } from "react";
import api from "../services/api";
import "../styles/form.css";

function EmprestimoCreate() {
  const [livroId, setLivroId] = useState("");
  const [leitorId, setLeitorId] = useState("");
  const [dataDevolucao, setDataDevolucao] = useState("");
  const [livros, setLivros] = useState([]);
  const [leitores, setLeitores] = useState([]);

  useEffect(() => {
    api.get("/livros").then(res => setLivros(res.data));
    api.get("/leitores").then(res => setLeitores(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/emprestimos", { 
        livro: livroId, 
        leitor: leitorId, 
        dataDevolucao 
      });
      alert("Empréstimo realizado!");
    } catch (error) {
      alert("Erro ao realizar empréstimo.");
    }
  };

  return (
    <div className="create-container">
      <h2>Novo Empréstimo</h2>
      <form className="create-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>Livro</label>
          <select value={livroId} onChange={(e) => setLivroId(e.target.value)} required>
            <option value="">Selecione um livro</option>
            {livros.map(l => <option key={l._id} value={l._id}>{l.titulo}</option>)}
          </select>
        </div>
        <div className="form-row">
          <label>Leitor</label>
          <select value={leitorId} onChange={(e) => setLeitorId(e.target.value)} required>
            <option value="">Selecione um leitor</option>
            {leitores.map(le => <option key={le._id} value={le._id}>{le.nome}</option>)}
          </select>
        </div>
        <div className="form-row">
          <label>Data de Devolução</label>
          <input type="date" value={dataDevolucao} onChange={(e) => setDataDevolucao(e.target.value)} required />
        </div>
        <button type="submit">Confirmar Empréstimo</button>
      </form>
    </div>
  );
}

export default EmprestimoCreate;