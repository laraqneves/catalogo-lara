import { useState } from "react"
import Header from "./componentes/Header/Header"
import Slideshow from "./componentes/Slideshow/Slideshow"
import Camisetas from "./paginas/Camisetas"
import Footer from "./componentes/Footer/Footer"
import Moletom from "./paginas/Moletom"
import Bone from "./paginas/Bone"
import Lancamentos from "./paginas/Lancamentos" 

function App() {
  const [secao, setSsecao] = useState("home");

  return (
    
    <div>
      <Header setsecao={setSsecao} />
      {secao === "home" && <Slideshow />}
'''   {secao === "home" && <Lancamentos />} 
      {secao === "Camisetas" && <Camisetas />}
      {secao === "Moletom" && <Moletom />}
      {secao === "Bonés" && <Bone />}
      <Footer />
    </div>
  );
}

export default App;