import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/form.css";

function EmprestimoEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Estados para os campos do formulário
  const [livroId, setLivroId] = useState("");
  const [leitorId, setLeitorId] = useState("");
  const [dataDevolucao, setDataDevolucao] = useState("");
  const [status, setStatus] = useState("Pendente");

  // Estados para as listagens de seleção
  const [livros, setLivros] = useState([]);
  const [leitores, setLeitores] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1. Busca os dados do empréstimo específico para editar
        const response = await api.get("/emprestimos");
        const emp = response.data.find((item) => item._id === id);

        if (emp) {
          setLivroId(emp.livro?._id || "");
          setLeitorId(emp.leitor?._id || "");
          setDataDevolucao(emp.dataDevolucao || "");
          setStatus(emp.status || "Pendente");
        }

        // 2. Busca livros e leitores para preencher os selects
        const resLivros = await api.get("/livros");
        setLivros(resLivros.data);

        const resLeitores = await api.get("/leitores");
        setLeitores(resLeitores.data);

      } catch (error) {
        console.error("Erro ao carregar dados para edição:", error);
      }
    };

    fetchData();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/emprestimos/${id}`, {
        livro: livroId,
        leitor: leitorId,
        dataDevolucao,
        status
      });

      alert("Empréstimo atualizado com sucesso!");
      navigate("/emprestimos");

    } catch (error) {
      console.error("Erro ao atualizar:", error);
      alert("Erro ao atualizar empréstimo.");
    }
  };

  return (
    <div className="create-container">
      <h2>Editar Empréstimo</h2>

      <form className="create-form" onSubmit={handleSubmit}>
        
        <div className="form-row">
          <label>Livro</label>
          <select value={livroId} onChange={(e) => setLivroId(e.target.value)} required>
            <option value="">Selecione um livro</option>
            {livros.map((l) => (
              <option key={l._id} value={l._id}>{l.titulo}</option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <label>Leitor</label>
          <select value={leitorId} onChange={(e) => setLeitorId(e.target.value)} required>
            <option value="">Selecione um leitor</option>
            {leitores.map((le) => (
              <option key={le._id} value={le._id}>{le.nome}</option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <label>Data de Devolução</label>
          <input 
            type="date" 
            value={dataDevolucao} 
            onChange={(e) => setDataDevolucao(e.target.value)} 
            required 
          />
        </div>

        <div className="form-row">
          <label>Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="Pendente">Pendente ⏳</option>
            <option value="Devolvido">Devolvido ✅</option>
          </select>
        </div>

        <div className="form-row button-row">
          <button type="submit">Salvar Alterações</button>
        </div>
      </form>
    </div>
  );
}

export default EmprestimoEdit;