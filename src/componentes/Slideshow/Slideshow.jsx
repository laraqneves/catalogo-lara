import "./Slideshow.css";
import slideshow1 from "../../imagem/slideshow/slideshow1.png";

function Slideshow() {
  return (
    <div className="slideshow">
      <img src={slideshow1} alt="Banner" />
    </div>
  );
}

export default Slideshow;