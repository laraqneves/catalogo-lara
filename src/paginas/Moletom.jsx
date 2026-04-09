import "./Moletom.css";
import pessoa3 from "../imagem/produtos/pessoa3.png";
import pessoa4 from "../imagem/produtos/pessoa4.png";
import pessoa9 from "../imagem/produtos/pessoa9.png";

function Moletom() {
  return (
    <div className="moletom">
      <h2>MOLETOM</h2>
      <div className="cards">

        <div className="card">
          <img src={pessoa3} alt="Moletom 1" />
          <p className="card-nome">Moletom Oversized Off-white</p>
          <p className="card-preco">R$ 179,90</p>
        </div>

        <div className="card">
          <img src={pessoa4} alt="Moletom 2" />
          <p className="card-nome">Moletom Oversized Branco</p>
          <p className="card-preco">R$ 159,90</p>
         </div>
          <div className="card">
          <img src={pessoa9} alt="Moletom 3" />
          <p className="card-nome">Moletom Oversized Branco</p>
          <p className="card-preco">R$ 129,90</p>
          </div>

        </div>
    </div>
  );
}

export default Moletom;