import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import "../styles/list.css";

function LivroList() {
  const [livros, setLivros] = useState([]);

  const fetchLivros = async () => {
    const response = await api.get("/livros");
    setLivros(response.data);
  };

  useEffect(() => { fetchLivros(); }, []);

  const deleteLivro = async (id) => {
    if (window.confirm("Deseja excluir este livro?")) {
      await api.delete(`/livros/${id}`);
      fetchLivros();
    }
  };

  return (
    <div className="container">
      <h1>Lista de Livros</h1>
      {livros.map((l) => (
        <div className="card" key={l._id}>
          <div>
            <strong>{l.titulo}</strong>
            <p>Autor: {l.autor} | ISBN: {l.isbn}</p>
            <p>Categoria: {l.categoria}</p>
          </div>
          <div className="actions">
            <Link to={`/livros/edit/${l._id}`}><button className="edit-btn">Editar</button></Link>
            <button className="delete-btn" onClick={() => deleteLivro(l._id)}>Excluir</button>
          </div>
        </div>
      ))}
    </div>
  );
}
export default LivroList;