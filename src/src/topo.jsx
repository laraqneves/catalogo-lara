import senailogo from './imagem/senailogo.png';
function Topo (){
    return(
        <header>
            <div className="topo">
                <img src={senailogo} alt="Logo SENAI" style={{ height: '50px' }} />
           

            </div>
        </header>
    );
}
export default Topo;
