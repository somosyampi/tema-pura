# Pura

Tema da vitrine nova da Yampi para lojas de skincare, beleza limpa e dermocosméticos: limpo e clínico, mas
acolhedor, com tons pastel, cantos bem arredondados, ícones de linha e títulos em serifa suave.

## Usar numa loja

Instale o Pura pela página Temas do painel da Yampi. O código do tema instalado se edita no editor de código
do painel ou pela [Yampi CLI](https://github.com/somosyampi/yampi-cli):

```console
$ yampi theme pull --store minhaloja --installation <id>
$ yampi theme push -m "Troca o título do banner"
```

## O que o tema traz

- **Seções do nicho:** rotina em passos (cada passo com os seus produtos), glossário de ingredientes ativos,
  compra por tipo de pele (em botões ou cards), antes e depois com comparação arrastável e selos circulares
  (vegano, cruelty-free, dermatologicamente testado).
- **Seções de vitrine:** banner principal (texto e imagem, texto sobre a imagem ou só a arte), banners
  promocionais, chamada promocional com cupom, carrossel de imagens, vitrine de coleção, produtos em destaque,
  lista de categorias, imagem com texto, texto, depoimentos, perguntas frequentes, benefícios e vídeo.
- **Páginas:** início, categoria e coleção com filtros, ordenação e paginação em links, busca, produto
  (galeria, variações, parcelas, Pix, kits, compre junto, avaliações) e páginas de conteúdo.
- **Personalização:** cores de cada área (fundo, superfície, texto, acento, botões, bordas, selo de promoção,
  cabeçalho, rodapé e barra de aviso), fontes, escala e peso dos títulos, largura, espaçamento, cantos e formato
  dos botões e das fotos. Em cada seção, layout e cores.
- **Estilos à escolha:**
  - cabeçalho clássico, centralizado ou mínimo, fixo ao rolar, transparente sobre o banner principal e com o
    menu do celular em gaveta ou em tela cheia;
  - sacola em gaveta lateral, em janela central ou sob o ícone;
  - rodapé em colunas, mínimo ou com a marca grande;
  - card de produto com a foto em bloco, com botão ou editorial;
  - galeria do produto com as miniaturas ao lado, embaixo ou em grade, e as informações em acordeão ou em abas;
  - filtros da listagem na lateral, no topo ou num painel, com 2 a 5 produtos por linha;
  - banner principal dividido, com o texto sobre a imagem ou só a arte; categorias em círculos, cards ou botões.
- **Três presets, que combinam esses estilos:** Menta (o padrão), Pêssego (cabeçalho centralizado e
  transparente, sacola em janela, galeria em grade com abas, filtros no topo e a marca grande no rodapé) e
  Lavanda (cabeçalho mínimo, sacola sob o ícone, cards editoriais, cinco por linha e rodapé mínimo).

Num título, a palavra entre asteriscos ganha destaque: `Pele leve, rotina *simples*`.

## Fontes

As fontes saem do próprio tema, em `public/fonts/`, só nos subconjuntos `latin` e `latin-ext`:

- [Fraunces](https://fonts.google.com/specimen/Fraunces), dos títulos, com as serifas suaves (`SOFT` 100);
- [Nunito](https://fonts.google.com/specimen/Nunito), do texto;
- [DM Sans](https://fonts.google.com/specimen/DM+Sans), a opção mais clínica, usada no preset Lavanda.

As três têm a licença [SIL Open Font License 1.1](https://openfontlicense.org).

## Estrutura

- `theme.json`: nome, versão, os hosts externos que as seções usam e o que o catálogo de temas mostra.
- `config/`: as configurações globais e os presets.
- `sections/<nome>/`: o `schema.json`, que o editor mostra, e o `index.tsx`, com o HTML da seção.
  As do kit da landing page (`kit-*`) levam só o `index.tsx`, porque o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`, `styles/` e `public/`: o código que as seções dividem, o CSS, as fontes e os ícones.

O build é o do núcleo, [`@useyampi/storefront-core`](https://github.com/somosyampi/storefront-core):
`npm install`, `npm run build` e `npm test`. Os componentes de compra vêm do
[store-components](https://github.com/somosyampi/store-components). O [AGENTS.md](AGENTS.md) diz como
trabalhar no tema.

## Versões e licença

Cada versão do catálogo tem uma tag `vX.Y.Z` e uma release neste repositório. A licença é a MIT
([`LICENSE`](LICENSE)).
