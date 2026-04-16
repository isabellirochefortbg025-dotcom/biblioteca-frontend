import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/form.css";

function LivroEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [isbn, setIsbn] = useState("");
  const [categoria, setCategoria] = useState("");

  useEffect(() => {
    api.get("/livros").then((res) => {
      const livro = res.data.find((l) => l._id === id);
      if (livro) {
        setTitulo(livro.titulo);
        setAutor(livro.autor);
        setIsbn(livro.isbn);
        setCategoria(livro.categoria);
      }
    });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/livros/${id}`, { titulo, autor, isbn, categoria });
      alert("Livro atualizado!");
      navigate("/livros");
    } catch (error) {
      alert("Erro ao atualizar.");
    }
  };

  return (
    <div className="create-container">
      <h2>Editar Livro</h2>
      <form className="create-form" onSubmit={handleSubmit}>
        <div className="form-row"><label>Título</label><input type="text" value={titulo} onChange={(e) => setTitulo(e.target.value)} required /></div>
        <div className="form-row"><label>Autor</label><input type="text" value={autor} onChange={(e) => setAutor(e.target.value)} required /></div>
        <div className="form-row"><label>ISBN</label><input type="text" value={isbn} onChange={(e) => setIsbn(e.target.value)} required /></div>
        <div className="form-row"><label>Categoria</label><input type="text" value={categoria} onChange={(e) => setCategoria(e.target.value)} required /></div>
        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}
export default LivroEdit;