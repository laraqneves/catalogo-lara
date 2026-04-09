import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-info">
        <h3>Surface Streetwear</h3>
        <p>Moda urbana com identidade</p>
      </div>

      <div className="footer-contato">
        <h4>Contato</h4>
        <p>surfacew@gmail.com</p>
        <p>Instagram: @surface</p>
      </div>

      <div className="footer-links">
        <h4>Categorias</h4>
        <p>Camisetas</p>
        <p>Moletons</p>
        <p>Bonés</p>
      </div>
    </footer>
  );
}

export default Footer;