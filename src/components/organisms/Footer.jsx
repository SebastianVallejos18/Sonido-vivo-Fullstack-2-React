import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-auto d-print-none">
      <nav aria-label="Enlaces del sitio" className="mb-2">
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <Link to="/nosotros" className="link-light">Nosotros</Link>
          </li>
          <li className="list-inline-item">
            <Link to="/blog" className="link-light">Blog</Link>
          </li>
          <li className="list-inline-item">
            <Link to="/contact" className="link-light">Contacto</Link>
          </li>
        </ul>
      </nav>
      <p className="m-0">© 2026 Sonido Vivo - Viña del Mar, Chile</p>
    </footer>
  );
}

export default Footer;