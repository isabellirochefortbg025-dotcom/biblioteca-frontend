import { useState } from "react";
import api from "../services/api";
import "../styles/form.css";

function LivroCreate() {
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [isbn, setIsbn] = useState("");
  const [categoria, setCategoria] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/livros", { titulo, autor, isbn, categoria });
      setTitulo(""); setAutor(""); setIsbn(""); setCategoria("");
      alert("Livro cadastrado com sucesso!");
    } catch (error) {
      alert("Erro ao cadastrar livro.");
    }
  };

  return (
    <div className="create-container">
      <h2>Cadastrar Livro</h2>
      <form className="create-form" onSubmit={handleSubmit}>
        <div className="form-row"><label>Título</label>
          <input type="text" value={titulo} onChange={(e) => setTitulo(e.target.value)} required />
        </div>
        <div className="form-row"><label>Autor</label>
          <input type="text" value={autor} onChange={(e) => setAutor(e.target.value)} required />
        </div>
        <div className="form-row"><label>ISBN</label>
          <input type="text" value={isbn} onChange={(e) => setIsbn(e.target.value)} required />
        </div>
        <div className="form-row"><label>Categoria</label>
          <input type="text" value={categoria} onChange={(e) => setCategoria(e.target.value)} required />
        </div>
        <button type="submit">Salvar Livro</button>
      </form>
    </div>
  );
}

export default LivroCreate;