import '../styles/HowItWorks.css';

const STEPS = [
  {
    num: '1',
    title: 'Consulta gratuita',
    text: 'Conte sua situação por telefone, WhatsApp ou presencialmente. Sem compromisso.',
  },
  {
    num: '2',
    title: 'Análise do caso',
    text: 'Avaliamos sua situação e apresentamos uma estratégia clara, com prazo e custo estimados.',
  },
  {
    num: '3',
    title: 'Acompanhamento',
    text: 'Você é informado a cada passo. Cuidamos de tudo para que você cuide da sua vida.',
  },
];

function HowItWorks() {
  return (
    <section id="como-funciona" aria-labelledby="processo-title" className="steps-wrapper">
      <div className="section">
        <div className="section-label">Como funciona</div>
        <h2 id="processo-title">
          Do primeiro contato à <em>resolução</em>
        </h2>
        <p className="section-sub">
          Um processo simples, transparente e pensado para reduzir seu estresse.
        </p>
        <div className="steps-row">
          {STEPS.map((s) => (
            <div className="step" key={s.num}>
              <div className="step-circle" aria-hidden="true">{s.num}</div>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
