
# BohoTails — Site estático com loja simulada

Como publicar grátis (2 opções rápidas):

1) **Netlify Drop**
   - Vai a https://app.netlify.com/drop
   - Arrasta a pasta `bohotails_site` (ou o ZIP) para a janela.
   - O site fica online e recebes um URL.

2) **GitHub Pages**
   - Cria um repositório novo (ex: bohotails-site).
   - Faz upload de todos os ficheiros da pasta `bohotails_site`.
   - Em Settings > Pages, escolhe "Deploy from branch" e a branch principal. Guarda.
   - O site ficará disponível em `https://o_teu_utilizador.github.io/bohotails-site/`.

Checkout / Pagamentos:
- O carrinho funciona em `localStorage`. O botão "Finalizar" é simulado.
- Para ligar a Stripe/Shopify, adiciona um serviço de checkout e substitui a ação do botão em `assets/js/app.js`.
