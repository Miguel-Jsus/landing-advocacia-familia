import { useState } from 'react';
import '../styles/Faq.css';

const FAQ_ITEMS = [
  {
    question: 'Quanto custa a consulta?',
    answer:
      'A primeira consulta é totalmente gratuita e sem compromisso. Nesse encontro, analisamos o seu caso, esclarecemos suas dúvidas e apresentamos as possíveis estratégias. Somente após essa avaliação apresentamos uma proposta de honorários transparente e adequada à sua situação.',
  },
  {
    question: 'Quanto tempo demora um divórcio?',
    answer:
      'O divórcio consensual extrajudicial (em cartório) pode ser concluído em 2 a 4 semanas quando não há filhos menores e as partes estão de acordo. O divórcio judicial consensual costuma levar de 2 a 6 meses. Já o divórcio litigioso, com disputas não resolvidas, pode levar de 1 a 3 anos dependendo da complexidade. Trabalhamos sempre para agilizar ao máximo cada etapa.',
  },
  {
    question: 'Como funciona a guarda compartilhada?',
    answer:
      'Na guarda compartilhada, ambos os pais participam igualmente das decisões importantes sobre a vida dos filhos — escola, saúde, atividades. A residência principal pode ser definida de acordo com o melhor interesse da criança. É o modelo preferido pela legislação brasileira e, quando bem estruturado, traz os melhores resultados para o desenvolvimento dos filhos.',
  },
  {
    question: 'Preciso comparecer ao fórum?',
    answer:
      'Nem sempre. Em muitos casos de divórcio consensual sem filhos menores, todo o processo pode ser feito em cartório, sem audiências. Para processos judiciais, a presença física é necessária apenas em audiências específicas, que são agendadas com antecedência. Cuidamos de toda a burocracia para que sua participação seja a mínima necessária.',
  },
  {
    question: 'Como funciona o atendimento?',
    answer:
      'Você pode iniciar pelo WhatsApp, telefone ou presencialmente. Após o primeiro contato, agendamos a consulta gratuita para entender seu caso em detalhes. A partir daí, você terá um canal direto com a equipe e receberá atualizações regulares sobre o andamento do processo. Atendemos de forma presencial em São Paulo e por videochamada para todo o Brasil.',
  },
];

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className={`faq-item ${isOpen ? 'open' : ''}`} role="listitem">
      <button className="faq-question" aria-expanded={isOpen} onClick={onToggle}>
        <span>{item.question}</span>
        <div className="faq-icon" aria-hidden="true">+</div>
      </button>
      <div className="faq-answer" role="region">
        <div className="faq-answer-inner">{item.answer}</div>
      </div>
    </div>
  );
}

function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  function handleToggle(index) {
    setOpenIndex((current) => (current === index ? null : index));
  }

  return (
    <section id="faq" aria-labelledby="faq-title" className="faq-wrapper">
      <div className="section">
        <div className="section-label">Dúvidas frequentes</div>
        <h2 id="faq-title">
          Perguntas que <em>todo cliente faz</em>
        </h2>
        <p className="section-sub">
          Respostas diretas para ajudá-lo a dar o próximo passo com segurança.
        </p>
        <div className="faq-list" role="list">
          {FAQ_ITEMS.map((item, index) => (
            <FaqItem
              key={item.question}
              item={item}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Faq;
