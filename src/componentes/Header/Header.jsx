import "./Header.css";
import logo from "../../imagem/logo/logo.png"


function Header({ setsecao }) {
    

    return (
        <>
        <header className="header"> 
          <input type="text" placeholder="O que você está buscando?" />
        <div className="header-centro">
        <a href="/">
        <img src={logo} alt="Logo" />
        </a>
        
          <nav>
            <button onClick={() => setsecao("Camisetas")}>Camisetas</button>
            <button onClick={() => setsecao("Moletom")}>Moletom</button>
            <button onClick={() => setsecao("Bonés")}>Bonés</button>
          </nav>  
          </div>

            
        </header>
           
        </>
    );
}
   
export default Header;