import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/form.css";

function LeitorEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");

  useEffect(() => {
    api.get("/leitores").then((res) => {
      const leitor = res.data.find((u) => u._id === id);
      if (leitor) {
        setNome(leitor.nome);
        setEmail(leitor.email);
        setCpf(leitor.cpf);
        setTelefone(leitor.telefone);
      }
    });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/leitores/${id}`, { nome, email, cpf, telefone });
      alert("Leitor atualizado!");
      navigate("/leitores");
    } catch (error) {
      alert("Erro ao atualizar.");
    }
  };

  return (
    <div className="create-container">
      <h2>Editar Leitor</h2>
      <form className="create-form" onSubmit={handleSubmit}>
        <div className="form-row"><label>Nome</label><input type="text" value={nome} onChange={(e) => setNome(e.target.value)} required /></div>
        <div className="form-row"><label>Email</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
        <div className="form-row"><label>CPF</label><input type="text" value={cpf} onChange={(e) => setCpf(e.target.value)} required /></div>
        <div className="form-row"><label>Telefone</label><input type="text" value={telefone} onChange={(e) => setTelefone(e.target.value)} required /></div>
        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}
export default LeitorEdit;