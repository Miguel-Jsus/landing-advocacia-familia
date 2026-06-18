import '../styles/Testimonials.css';

const TESTIMONIALS = [
  {
    quote:
      '"Em um momento muito delicado da minha vida, encontrei no escritório não só competência jurídica, mas um acolhimento que fez toda a diferença. O processo de divórcio foi conduzido com muita humanidade."',
    name: 'Mariana T.',
    caseType: 'Divórcio consensual · São Paulo',
    avatarColor: '#D4B9A6',
  },
  {
    quote:
      '"Meu maior medo era perder a guarda dos meus filhos. A equipe me explicou cada etapa com paciência e lutou pelos meus direitos. Hoje tenho guarda compartilhada e estou em paz."',
    name: 'Roberto A.',
    caseType: 'Guarda compartilhada · Campinas',
    avatarColor: '#A8BFD4',
  },
];

function Testimonials() {
  return (
    <section id="depoimentos" aria-labelledby="depoimentos-title">
      <div className="section">
        <div className="section-label">Depoimentos</div>
        <h2 id="depoimentos-title">
          O que nossos clientes <em>dizem</em>
        </h2>
        <p className="section-sub">
          Histórias reais de pessoas que passaram por momentos difíceis e encontraram suporte.
        </p>
        <div className="testimonials-grid">
          {TESTIMONIALS.map((t) => (
            <blockquote className="testimonial" key={t.name}>
              <div className="stars" aria-label="5 estrelas">★★★★★</div>
              <p className="testimonial-quote">{t.quote}</p>
              <footer className="testimonial-author">
                <div
                  className="author-avatar"
                  style={{ background: t.avatarColor }}
                  aria-hidden="true"
                ></div>
                <div>
                  <div className="author-name">{t.name}</div>
                  <div className="author-case">{t.caseType}</div>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
