# Landing Page — Advocacia Direito de Família

Projeto React pronto para campanhas de tráfego pago (Google Ads / Meta Ads).

## Como rodar

```bash
npm install
npm start
```

Abre em `http://localhost:3000`.

## Para gerar a versão de produção

```bash
npm run build
```

Gera a pasta `build/` pronta para subir em qualquer hospedagem estática (Vercel, Netlify, etc).

## Estrutura

```
src/
  components/       um arquivo por seção da página
  styles/           um CSS por componente (mesmo nome)
  hooks/
    useWhatsApp.js  lógica central de abertura do WhatsApp + tracking
  App.js            monta a página juntando os componentes
public/
  index.html        meta tags, SEO, schema.org, slots de tracking
```

## Antes de publicar — checklist

1. **Número de WhatsApp**: trocar `WA_NUMBER` em `src/hooks/useWhatsApp.js` pelo número real (DDI + DDD + número, sem espaços).
2. **Foto da advogada/escritório**: em `src/components/Hero.js`, trocar o bloco placeholder pela tag `<img>` comentada no código, com a foto em `public/`.
3. **Dados do escritório**: nome, OAB, endereço — aparecem em `public/index.html` (schema.org) e em `src/components/Footer.js`.
4. **Scripts de tracking**: GTM, GA4, Meta Pixel e Clarity têm os comentários indicando exatamente onde colar cada snippet, em `public/index.html`. Os eventos de conversão (clique no WhatsApp, lead enviado) já estão comentados dentro de `useWhatsApp.js` e `CtaForm.js` — só descomentar depois de instalar as tags.
5. **Teste A/B do Hero**: em `src/components/Hero.js`, o botão de alternância entre Versão A/B serve só para você visualizar as duas opções durante o desenvolvimento. Remova o bloco `.ab-toggle` antes de publicar, e deixe fixo a variante escolhida (ou substitua por uma ferramenta de experimentos real, como o Google Optimize ou um teste A/B via GTM).
6. **Domínio e URLs**: ajustar `og:url`, `canonical` e demais URLs absolutas no `index.html` para o domínio real.

## Notas de design

Paleta, tipografia (Playfair Display + Inter) e identidade visual seguem o mesmo sistema de design definido no mockup original — todos os tokens de cor estão centralizados em `src/styles/theme.css` como variáveis CSS, então qualquer ajuste de cor é feito em um lugar só.
