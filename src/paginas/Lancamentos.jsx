import "./Lancamentos.css";
import pessoa13 from "../imagem/produtos/pessoa13.png";
import pessoa12 from "../imagem/produtos/pessoa12.png";
import pessoa3 from "../imagem/produtos/pessoa3.png";

function Lancamentos() {
  return (
    <div className="lancamentos">
      <h2>LANÇAMENTOS</h2>
      <div className="cards">

        <div className="card">
          <img src={pessoa13} alt="Produto 13" />
          <p className="card-nome">Camiseta Over Cinza Brasil</p>
          <p className="card-preco">R$ 229,00</p>
        </div>

        <div className="card">
          <img src={pessoa12} alt="Produto 12" />
          <p className="card-nome">Camiseta Surface Classic</p>
          <p className="card-preco">R$ 89,90</p>
        </div>

        <div className="card">
          <img src={pessoa3} alt="Produto 3" />
          <p className="card-nome">Moletom Oversized Bege</p>
          <p className="card-preco">R$ 110,90</p>
        </div>

      </div>
    </div>
  );
}

export default Lancamentos;