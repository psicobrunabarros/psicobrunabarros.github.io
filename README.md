# Bruna Barros | Psicóloga

## Abrir no computador

Extraia o ZIP inteiro em uma pasta e abra index.html no navegador. Mantenha site.css, site.js e as imagens ao lado do HTML. O site funciona sem instalação e sem compilação.

Para testar por HTTP, abra um terminal na pasta que contém index.html. Com Python instalado, execute:

    python -m http.server 8000 --bind 127.0.0.1

Acesse http://127.0.0.1:8000 e encerre com Ctrl+C.

## Publicar no GitHub Pages

1. Abra o repositório que hospedará o site. Em uma conta GitHub Free, use um repositório público.
2. Envie os arquivos extraídos, incluindo os retratos WebP, os SVGs e .nojekyll, para a raiz da branch main. O index.html deve aparecer no primeiro nível do repositório.
3. Em Settings → Pages → Build and deployment, escolha Deploy from a branch.
4. Selecione main e /(root), clique em Save e acompanhe a execução em Actions.
5. Quando a publicação terminar, abra o endereço apresentado pelo próprio GitHub em Settings → Pages. Confira as imagens, o menu e o destino do WhatsApp pelo celular.

[Documentação do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Manutenção

- index.html contém as seções, os textos, a identificação profissional, os links e os metadados de busca. Se mudar endereço ou telefone, atualize também os dados estruturados no início do arquivo. Os links wa.me usam o código do país, DDD e número.
- site.css concentra as cores, a tipografia e o layout. site.js controla o menu móvel. As perguntas frequentes usam controles nativos do HTML.
- A raiz contém duas resoluções WebP de cada retrato e os 18 SVGs originais. A página usa a marca completa no cabeçalho e no rodapé e o símbolo como ícone da aba.
- compartilhamento.jpg (1200×630) é a imagem da prévia ao compartilhar o link; apple-touch-icon.png é o ícone usado ao salvar o site na tela do celular.
- Endereço de publicação preparado em https://psicobrunabarros.github.io/. Ao adotar domínio próprio, atualize canonical, og:url, og:image e sitemap.xml, além do endereço no robots.txt e nos dados estruturados.
- analytics.js controla o aviso de cookies e o Google Analytics (desativado até haver um ID). Instruções em docs/guia-analytics.md.
