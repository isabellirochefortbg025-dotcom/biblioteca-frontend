import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import "../styles/list.css";

function LeitorList() {
  const [leitores, setLeitores] = useState([]);

  const fetchLeitores = async () => {
    const response = await api.get("/leitores");
    setLeitores(response.data);
  };

  useEffect(() => { fetchLeitores(); }, []);

  const deleteLeitor = async (id) => {
    if (window.confirm("Deseja excluir este leitor?")) {
      await api.delete(`/leitores/${id}`);
      fetchLeitores();
    }
  };

  return (
    <div className="container">
      <h1>Lista de Leitores</h1>
      {leitores.map((l) => (
        <div className="card" key={l._id}>
          <div>
            <strong>{l.nome}</strong>
            <p>{l.email} | CPF: {l.cpf}</p>
          </div>
          <div className="actions">
            <Link to={`/leitores/edit/${l._id}`}><button className="edit-btn">Editar</button></Link>
            <button className="delete-btn" onClick={() => deleteLeitor(l._id)}>Excluir</button>
          </div>
        </div>
      ))}
    </div>
  );
}
export default LeitorList;