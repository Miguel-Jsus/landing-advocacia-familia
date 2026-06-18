// Centraliza a lógica de abrir o WhatsApp e disparar eventos de conversão.
const WA_NUMBER = '5516994609664';

export function useWhatsApp() {
  function abrirWhatsApp(mensagem, eventLabel) {
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank', 'noopener,noreferrer');

    // [GA4 / GTM] Disparo de evento de conversão — descomentar após configurar o tag manager
    // if (typeof window.gtag === 'function') {
    //   window.gtag('event', 'whatsapp_click', { event_category: 'CTA', event_label: eventLabel || mensagem.slice(0, 50) });
    // }
    // if (typeof window.dataLayer !== 'undefined') {
    //   window.dataLayer.push({ event: 'whatsapp_click', cta_text: eventLabel || mensagem.slice(0, 50) });
    // }
    // [META PIXEL]
    // if (typeof window.fbq === 'function') {
    //   window.fbq('track', 'Contact');
    // }
  }

  return { abrirWhatsApp };
}
