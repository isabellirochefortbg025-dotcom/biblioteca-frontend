import { useState } from 'react';
import axios from 'axios';

const LeitorCreate = () => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefone, setTelefone] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/leitores', {
        nome,
        email,
        cpf,
        telefone
      });
      alert("Leitor criado com sucesso!");
      // Limpa os campos após criar
      setNome(''); setEmail(''); setCpf(''); setTelefone('');
    } catch (error) {
      console.error(error);
      alert("Erro ao criar leitor.");
    }
  };

  // Estilos baseados na sua foto de "Cadastrar Livro"
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#333' }}>Criar Leitor</h2>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#666' }}>Nome</label>
            <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} style={inputStyle} required />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#666' }}>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} required />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#666' }}>CPF</label>
            <input type="text" value={cpf} onChange={(e) => setCpf(e.target.value)} style={inputStyle} required />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#666' }}>Telefone</label>
            <input type="text" value={telefone} onChange={(e) => setTelefone(e.target.value)} style={inputStyle} required />
          </div>

          <button type="submit" style={{ padding: '10px', backgroundColor: '#e0e0e0', border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer', marginTop: '10px' }}>
            Salvar Leitor
          </button>
        </form>
      </div>
    </div>
  );
};

// Estilo padrão dos inputs para ficar igual ao da foto
const inputStyle = {
  width: '100%',
  padding: '8px',
  borderRadius: '4px',
  border: '1px solid #ccc',
  boxSizing: 'border-box'
};

export default LeitorCreate;