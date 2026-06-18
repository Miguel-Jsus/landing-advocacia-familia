import { useWhatsApp } from '../hooks/useWhatsApp';
import '../styles/WhatsAppFloat.css';

function WhatsAppFloat() {
  const { abrirWhatsApp } = useWhatsApp();

  function handleClick(e) {
    e.preventDefault();
    abrirWhatsApp(
      'Olá, encontrei seu escritório pelo site e gostaria de receber orientação sobre meu caso.',
      'whatsapp_float'
    );
  }

  return (
    <a
      className="whatsapp-float"
      href="#"
      onClick={handleClick}
      aria-label="Falar pelo WhatsApp"
      role="button"
    >
      <div className="whatsapp-tooltip">Falar pelo WhatsApp</div>
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
          d="M24 4C13 4 4 13 4 24c0 3.6 1 7 2.7 9.9L4 44l10.4-2.7C17.2 43 20.5 44 24 44c11 0 20-9 20-20S35 4 24 4z"
          fill="#fff"
        />
        <path
          d="M33.5 28.2c-.5-.2-2.8-1.4-3.2-1.5-.4-.2-.7-.2-1 .2-.3.4-1.2 1.5-1.4 1.8-.3.3-.5.4-1 .1-.5-.2-2-.7-3.8-2.3-1.4-1.2-2.3-2.8-2.6-3.2-.3-.5 0-.7.2-1 .2-.2.5-.5.7-.8.2-.3.3-.5.4-.8.1-.3 0-.6-.1-.8-.1-.2-1-2.5-1.4-3.4-.4-.9-.7-.8-1-.8h-.8c-.3 0-.8.1-1.2.6-.4.5-1.6 1.5-1.6 3.7s1.6 4.3 1.8 4.6c.2.3 3.2 4.9 7.7 6.8 1.1.5 1.9.7 2.6.9 1.1.3 2.1.3 2.9.2.9-.1 2.8-1.1 3.2-2.2.4-1.1.4-2 .3-2.2-.1-.2-.4-.4-.9-.6z"
          fill="#25D366"
        />
      </svg>
    </a>
  );
}

export default WhatsAppFloat;
