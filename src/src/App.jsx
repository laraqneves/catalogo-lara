import { useState } from 'react';
import './App.css'
import Cartao from './cartao';
import Topo from './topo.jsx';
import Rodape from './rodape.jsx';
import CartaoLaboratorios from './cartao_laboratorios.jsx';
import CartaoProfessores from './cartao_professores.jsx';
import Alunos from './dados_aluno.jsx';
import Professores from './dados_professores.jsx';
import Laboratorios from './dados_laboratorio.jsx';
import Home from "./home.jsx";
import Slideshow from './slideshow.jsx';


function App() {
  const [secao, setSecao] = useState("Alunos");
 
 
  return (
 <>
  <Topo/>

  <div className='menu'>
    <button onClick={()=> setSecao("Home")}>Home</button>
    <button onClick={()=> setSecao("Alunos")}>Alunos</button>
    <button onClick={()=> setSecao("Professores")}>Professores</button>
    <button onClick={()=> setSecao("Laboratorios")}>Laboratórios</button>
 
  </div>
        <Slideshow /> 
  <div className='container-cartoes'>
    {secao === "Alunos" && Alunos.map((aluno,index) => (
      <Cartao
        key={index}
        foto={aluno.foto}
        nome={aluno.nome}
        idade={aluno.idade}
        email={aluno.email}
        telefone={aluno.telefone}
      />
    ))}

    {secao === "Professores" && Professores.map((professor,index) => (
      <CartaoProfessores
        key={index}
        foto={professor.foto}
        nome={professor.nome}
        idade={professor.idade}
        area={professor.area}
        telefone={professor.telefone}
        email={professor.email}
      />
    ))}

    {secao === "Laboratorios" && Laboratorios.map((laboratorio,index) => (
      <CartaoLaboratorios
        key={index}
        foto={laboratorio.foto1}
        nome={laboratorio.nome}
        sala={laboratorio.sala}
        localidade={laboratorio.localidade}
      />
    ))}

  </div>
  <Rodape/>

    </>  

  );
}

export default App
