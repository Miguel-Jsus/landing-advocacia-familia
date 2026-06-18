import { useWhatsApp } from '../hooks/useWhatsApp';
import '../styles/Navbar.css';

function Navbar() {
  const { abrirWhatsApp } = useWhatsApp();

  return (
    <header>
      <nav aria-label="Navegação principal">
        <div className="logo">
          Maria Eduarda Barbosa <span>Advocacia e Consultoria Jurídica</span>
        </div>
        <ul className="nav-links">
          <li><a href="#servicos">Serviços</a></li>
          <li><a href="#como-funciona">Como Funciona</a></li>
          <li><a href="#depoimentos">Depoimentos</a></li>
          <li><a href="#contato">Contato</a></li>
        </ul>
        <button
          className="btn-nav"
          onClick={() => abrirWhatsApp('Olá, gostaria de agendar uma consulta gratuita.', 'nav_cta')}
        >
          Consulta gratuita
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
