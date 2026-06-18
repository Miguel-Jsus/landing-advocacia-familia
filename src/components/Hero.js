import { useWhatsApp } from '../hooks/useWhatsApp';
import '../styles/Hero.css';

function Hero() {
  const { abrirWhatsApp } = useWhatsApp();

  return (
    <section aria-labelledby="hero-title">
      <div className="hero-wrapper">
        <div className="hero">
          <div>
            <div className="hero-eyebrow">Direito de Família</div>
            <h1 id="hero-title">
              Advogada Especialista em <em>Direito de Família</em>
            </h1>
            <p>
              Divórcio, Guarda dos Filhos, Pensão Alimentícia e Partilha de Bens com atendimento
              humanizado e acompanhamento completo do seu caso.
            </p>
            <div className="hero-ctas">
              <button
                className="btn-primary"
                onClick={() =>
                  abrirWhatsApp(
                    'Olá, encontrei seu escritório pelo site e gostaria de receber orientação sobre meu caso.',
                    'hero_cta'
                  )
                }
              >
                Falar com uma Advogada →
              </button>
              <a href="#servicos" className="btn-secondary">
                Conheça os serviços
              </a>
            </div>
          </div>

          <div className="hero-img" aria-label="Foto da advogada">
            <img
              src="/images/foto_profissional.png"
              alt="Dra. Maria Eduarda Barbosa, advogada especialista em direito de família"
            />
            <div className="hero-badge" role="note">
              <div className="badge-dot"></div>
              <div>
                <div className="badge-text">+100 famílias atendidas</div>
                <div className="badge-sub">mais de 4 anos de experiência</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
