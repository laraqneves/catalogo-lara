import "./Bone.css";
import bone1 from "../imagem/produtos/pessoa5.png";
import bone2 from "../imagem/produtos/pessoa6.png";
import bone10 from "../imagem/produtos/pessoa10.png";

function Bones() {
  return (
    <div className="bone">
      <h2>BONÉS</h2>
      <div className="cards">

        <div className="card">
          <img src={bone1} alt="Boné 1" />
          <p className="card-nome">Snapback Bicolor Bege</p>
          <p className="card-preco">R$ 79,90</p>
        </div>

        <div className="card">
          <img src={bone2} alt="Boné 2" />
          <p className="card-nome">Boné Preto Estonado</p>
          <p className="card-preco">R$ 90,00</p>
            </div>

          <div className="card">
          <img src={bone10} alt="Boné 3" />
          <p className="card-nome">Boné Branco Urbano</p>
          <p className="card-preco">R$ 79,90</p>
        </div>

        </div>
      </div>
  
  );
}

export default Bones;