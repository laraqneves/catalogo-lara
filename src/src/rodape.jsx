
import senailogo from './imagem/senailogo.png';

function Rodape (){
    return(
        <footer> 
            <div className="rodape">
                
             
                <img src={senailogo} alt="" className="logo-rodape" />
                
                <h1>Lara Neves. 2026</h1>

            </div>
        </footer>
    );
}

export default Rodape;