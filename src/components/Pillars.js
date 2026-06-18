import '../styles/Pillars.css';

const PILLARS = [
  {
    num: '15+',
    title: 'Anos de experiência',
    text: 'Especialização exclusiva em direito de família — nada além disso.',
  },
  {
    num: '98%',
    title: 'Clientes satisfeitos',
    text: 'A maior parte dos clientes vem por indicação de quem já atendemos.',
  },
  {
    num: '1ª',
    title: 'Consulta gratuita',
    text: 'Entenda seu caso antes de qualquer compromisso financeiro.',
  },
];

function Pillars() {
  return (
    <section aria-label="Pilares do escritório" className="pillars">
      {PILLARS.map((p) => (
        <div className="pillar" key={p.title}>
          <div className="pillar-num">{p.num}</div>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
        </div>
      ))}
    </section>
  );
}

export default Pillars;
