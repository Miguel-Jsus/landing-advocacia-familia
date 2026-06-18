import { useWhatsApp } from '../hooks/useWhatsApp';
import '../styles/Services.css';

const SERVICES = [
  {
    icon: '⚖',
    title: 'Divórcio e Separação',
    text: 'Consensual ou litigioso, conduzimos o processo com agilidade e proteção dos seus direitos.',
  },
  {
    icon: '👨‍👩‍👧',
    title: 'Guarda e Visitação',
    text: 'Priorizamos o bem-estar dos filhos em acordos de guarda compartilhada ou unilateral.',
  },
  {
    icon: '📋',
    title: 'Pensão Alimentícia',
    text: 'Fixação, revisão ou execução de alimentos com suporte jurídico completo.',
  },
  {
    icon: '🏠',
    title: 'Partilha de Bens',
    text: 'Inventário, herança e divisão de patrimônio com clareza e segurança jurídica.',
  },
  {
    icon: '🤝',
    title: 'Adoção',
    text: 'Acompanhamento em todas as etapas do processo de adoção nacional.',
  },
  {
    icon: '📜',
    title: 'União Estável',
    text: 'Reconhecimento, dissolução e regularização jurídica de uniões estáveis.',
  },
];

function Services() {
  const { abrirWhatsApp } = useWhatsApp();

  return (
    <section id="servicos" aria-labelledby="servicos-title">
      <div className="section">
        <div className="section-label">O que fazemos</div>
        <h2 id="servicos-title">
          Cada <em>caso</em> tem sua história
        </h2>
        <p className="section-sub">
          Atuamos nas principais áreas do direito de família, com atenção individualizada a cada situação.
        </p>
        <div className="services-grid" role="list">
          {SERVICES.map((s) => (
            <article
              className="service-card"
              role="listitem"
              key={s.title}
              onClick={() => abrirWhatsApp(`Olá, gostaria de orientação sobre ${s.title}.`, `service_${s.title}`)}
            >
              <div className="service-icon" aria-hidden="true">{s.icon}</div>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
              <span className="service-link">Saiba mais →</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
