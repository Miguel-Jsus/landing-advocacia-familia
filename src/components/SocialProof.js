import '../styles/SocialProof.css';

const INDICATORS = [
  {
    number: '+100',
    label: 'Famílias Atendidas',
    sub: 'Casos resolvidos com dedicação e humanidade',
  },
  {
    number: '4+',
    label: 'Anos de Experiência',
    sub: 'Especialização exclusiva em Direito de Família',
  },
  {
    number: '98%',
    label: 'de Satisfação',
    sub: 'A maioria dos clientes vem por indicação',
  },
  {
    number: '♡',
    label: 'Atendimento Humanizado',
    sub: 'Você é ouvido e acompanhado em cada etapa',
    isIcon: true,
  },
];

function SocialProof() {
  return (
    <section aria-label="Números e diferenciais" className="social-proof">
      <div className="social-proof-inner">
        {INDICATORS.map((item) => (
          <article className="sp-card" key={item.label}>
            <div className={`sp-number ${item.isIcon ? 'sp-number-icon' : ''}`}>
              {item.number}
            </div>
            <div className="sp-label">{item.label}</div>
            <div className="sp-sub">{item.sub}</div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default SocialProof;
