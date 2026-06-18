import { useState } from 'react';
import { useWhatsApp } from '../hooks/useWhatsApp';
import '../styles/CtaForm.css';

const ASSUNTOS = [
  'Divórcio ou separação',
  'Guarda dos filhos',
  'Pensão alimentícia',
  'Partilha de bens',
  'Adoção',
  'União estável',
  'Outro assunto',
];

function CtaForm() {
  const { abrirWhatsApp } = useWhatsApp();
  const [nome, setNome] = useState('');
  const [assunto, setAssunto] = useState('');
  const [erros, setErros] = useState({});

  function validar() {
    const novosErros = {};
    if (!nome.trim()) novosErros.nome = true;
    if (!assunto) novosErros.assunto = true;
    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  }

  function handleSubmit() {
    if (!validar()) return;

    const mensagem =
      `Olá, meu nome é ${nome.trim()}.\n` +
      `Gostaria de receber orientação sobre: ${assunto}`;

    // [GA4 / GTM] Evento de lead gerado — descomentar após configurar
    // if (typeof window.gtag === 'function') {
    //   window.gtag('event', 'generate_lead', { event_category: 'Formulário', event_label: assunto });
    // }
    // if (typeof window.fbq === 'function') {
    //   window.fbq('track', 'Lead');
    // }

    abrirWhatsApp(mensagem, `form_lead_${assunto}`);
  }

  return (
    <section id="contato" aria-labelledby="cta-title" className="cta-section">
      <div className="cta-box">
        <h2 id="cta-title">
          Pronto para dar o <em>primeiro passo?</em>
        </h2>
        <p>Fale conosco sem compromisso. A primeira consulta é gratuita.</p>

        <div className="form-row">
          <input
            className="form-input"
            type="text"
            placeholder="Seu nome completo"
            autoComplete="name"
            aria-label="Nome completo"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
          {erros.nome && <div className="form-error">Por favor, informe seu nome.</div>}
        </div>

        <select
          className="form-select"
          aria-label="Assunto do atendimento"
          value={assunto}
          onChange={(e) => setAssunto(e.target.value)}
        >
          <option value="" disabled>Qual assunto você precisa resolver?</option>
          {ASSUNTOS.map((a) => (
            <option value={a} key={a}>{a}</option>
          ))}
        </select>
        {erros.assunto && <div className="form-error">Por favor, selecione o assunto.</div>}

        <button className="btn-cta" onClick={handleSubmit}>
          Quero uma consulta gratuita pelo WhatsApp →
        </button>

        <div className="cta-trust">
          <span>🔒 Dados protegidos</span>
          <span>✓ Sem spam</span>
          <span>✓ Retorno em até 24h</span>
        </div>
      </div>
    </section>
  );
}

export default CtaForm;
