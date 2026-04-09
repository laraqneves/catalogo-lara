import "./Camisetas.css";

import pessoa1 from "../imagem/produtos/pessoa1.png";
import pessoa2 from "../imagem/produtos/pessoa2.png";
import pessoa7 from "../imagem/produtos/pessoa7.png";
import pessoa11 from "../imagem/produtos/pessoa11.png";


function Camisetas() {
    return (
        <div className="camisetas">
            <h2>CAMISAS OVERSIZED</h2>
        <div className="cards">

            <div className="card">
                <img src={pessoa1} alt="Pessoa 1" />
                <p className="card-nome">Camiseta Oversized Branca</p>
                <p className="card-preco">R$ 89,90</p>
            </div>

            <div className="card">  
                <img src={pessoa2} alt="Pessoa 2" />
                <p className="card-nome">Camiseta Oversized Cinza Estampada</p>
                <p className="card-preco">R$ 89,90</p>
             </div>
                
                <div className="card">  
                <img src={pessoa7} alt="Pessoa 7" />
                <p className="card-nome">Camiseta Oversized Branca Estampada</p>
                <p className="card-preco">R$ 119,00</p>
             </div>

                <div className="card">  
                <img src={pessoa11} alt="Pessoa 11" />
                <p className="card-nome">Camiseta Oversized Branca Estampada</p>
                <p className="card-preco">R$ 89,90</p>
            </div>


         </div>
        </div>
    );
}

export default Camisetas;