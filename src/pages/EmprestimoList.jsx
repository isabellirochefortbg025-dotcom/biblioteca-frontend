import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import "../styles/list.css";

function EmprestimoList() {
  const [emprestimos, setEmprestimos] = useState([]);

  const fetchEmprestimos = async () => {
    const response = await api.get("/emprestimos");
    setEmprestimos(response.data);
  };

  useEffect(() => { fetchEmprestimos(); }, []);

  const deleteEmprestimo = async (id) => {
    if (window.confirm("Excluir registro?")) {
      await api.delete(`/emprestimos/${id}`);
      fetchEmprestimos();
    }
  };

  return (
    <div className="container">
      <h1>Gestão de Empréstimos</h1>
      
      {/* Elemento Extra: Contador */}
      <div className="stats-box" style={{margin: '20px 0', padding: '10px', background: '#e3e3e3', borderRadius: '8px'}}>
        <strong>Total de Registros:</strong> {emprestimos.length}
      </div>

      {emprestimos.map((emp) => (
        <div className="card" key={emp._id} style={{ borderLeft: emp.status === 'Devolvido' ? '8px solid green' : '8px solid orange' }}>
          <div>
            <strong>Livro: {emp.livro?.titulo}</strong>
            <p>Leitor: {emp.leitor?.nome}</p>
            <p>Devolução: {emp.dataDevolucao}</p>
            <p>Status: <strong>{emp.status}</strong></p>
          </div>
          <div className="actions">
            <Link to={`/emprestimos/edit/${emp._id}`}><button className="edit-btn">Editar</button></Link>
            <button className="delete-btn" onClick={() => deleteEmprestimo(emp._id)}>Excluir</button>
          </div>
        </div>
      ))}
    </div>
  );
}
export default EmprestimoList;