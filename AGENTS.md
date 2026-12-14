# tema-pura

O Pura é um tema da vitrine nova da Yampi, para skincare e beleza limpa. A plataforma da Yampi monta o modelo de
cada página com o núcleo (`@useyampi/storefront-core`), e o tema só devolve o HTML. O [README](README.md) explica o
uso; este arquivo, como trabalhar no tema.

## Onde fica cada coisa

- `theme.json`: nome, versão (semver), os hosts externos que as seções usam e o `catalog`, com o que o catálogo de
  temas mostra: descrição, destaques, novidades da versão, imagens de `public/catalogo/` e a loja de demonstração.
- `config/`: as configurações globais (`settings_schema.json`) e os presets Menta, Pêssego e Lavanda. As que têm
  `css` viram variáveis em `:root`; as outras chegam ao HTML pelo `model.settings`. Os estilos de cabeçalho,
  sacola, rodapé, card, galeria e filtros moram ali, e não nas seções, porque o preset só leva configurações
  globais: é assim que ele os combina. O HTML os marca em atributos `data-*`, que o CSS segue.
- `sections/<nome>/`: o `schema.json`, que é o que o editor mostra, e o `index.tsx`, com o HTML da seção, que
  recebe as `SectionProps` do núcleo.
  As do kit de conversão da landing page (`kit-*`) levam só o `index.tsx`: o schema delas vem do núcleo.
- `templates/` e `groups/`: as seções iniciais de cada página, o cabeçalho e o rodapé.
- `src/`: o Worker (`index.tsx`), a montagem da página (`page.tsx`), o código do navegador e as ilhas
  (`client.tsx`), o que mais de uma seção usa (`shared.tsx`), o card de produto (`card.tsx`), a listagem de
  categoria e busca (`listing.tsx`), os ícones de linha (`icons.tsx`) e os substitutos de `next/*` (`shims/`).
- `styles/`: um CSS só (`theme.css`), com os tokens em `:root`, e as fontes (`fonts.css`).
- `public/`: fontes, ícones e imagens, servidos em `/_yampi/tema/`.

## Regras

1. **O tema só desenha.** Recebe o modelo pronto e devolve HTML; não busca dados nem chama API. Os valores
   de cada loja vêm do editor, pela API, e nunca moram no tema.
2. **O HTML de cada seção mora na pasta dela.** Do `@useyampi/store-components`, use só as peças de comportamento
   (preço, carrinho, compra rápida, variação, filtros, `https`), não seções inteiras.
3. **Só quatro pacotes:** `react`, `react-dom`, `@useyampi/store-components` e `@useyampi/storefront-core`, além dos
   arquivos do tema. O build roda sem rede, com as versões que a plataforma escolhe, e recusa qualquer outro
   import.
4. **JavaScript no navegador só onde HTML e CSS não chegam.** Menu e filtros são popover, a sacola é `<dialog>`,
   as perguntas frequentes são `<details>` e os carrosséis são `scroll-snap`. Uma ilha é um componente
   `'use client'`, exportado pelo nome, com duas pontas que usam o mesmo nome:
   - no servidor, ele é desenhado dentro do `island()` do `src/island.tsx`, que põe o marcador `yampi-island`
     com o nome e as props;
   - no navegador, o `src/client.tsx` o registra no `ISLANDS`.

   Sem uma das pontas, o componente fica sem comportamento. A do antes e depois (`src/compare.tsx`) só move a
   divisória.
5. **O `schema.json` é o contrato com o editor e com a API.** Patch e minor só acrescentam campos, com valor
   padrão. Renomear, trocar o tipo ou tirar um campo ou uma seção é versão major e pede migração da configuração
   das lojas.
6. **Host externo** (imagem, iframe) que uma seção usa é declarado em `hosts`, no `theme.json`, e o build
   confere o formato.
7. **Um CSS só,** sem framework: cada regra pesa em todas as páginas. Cor, fonte e medida saem das variáveis de
   `:root`; as cores derivadas usam `color-mix()` sobre elas, para seguirem qualquer paleta.
8. **Ícone novo** entra em `src/icons.tsx` e, quando aparece numa opção do editor, também em `public/icons/`,
   com o mesmo desenho.
9. **Fonte nova** vem do Google Fonts só em `woff2`, nos subconjuntos `latin` e `latin-ext`, com a licença no
   README, e entra no `FONTS` do `src/index.tsx`, que pré-carrega a dos títulos e a do texto escolhidas.

## Landing pages

A landing page é a página de venda de um produto, em `/pages/{slug}`. O documento dela é da loja, e o tema só a
desenha.

- `templates/landing.json`: a composição com que uma landing page nova começa (contagem regressiva, compra,
  garantias, imagem e texto, avaliações e perguntas frequentes), sem seção fixa.
- `sections/kit-*/`: as 8 seções do kit de conversão (`kit-offer`, `kit-countdown`, `kit-visitors`,
  `kit-combos`, `kit-reviews`, `kit-guarantees`, `kit-faq` e `kit-story`). Cada uma desenha só com
  `model.page === 'landing'` e leva só o `index.tsx`: o schema vem do núcleo, e o build recusa o tema se faltar
  alguma.
- A compra (`LandingOffer`), a contagem regressiva (`LandingCountdown`) e as pessoas na loja (`LandingVisitors`)
  são ilhas registradas no `src/client.tsx`. A compra recebe só os campos do produto que usa e aproveita o
  invólucro e o tamanho das fotos da página de produto (`sections/product-main/`). O botão do kit diz "Adicionar
  kit à sacola" (`addKit`, o mesmo texto da página de produto), com a palavra "sacola" do tema.
- O CSS das classes `landing-*` fica no fim do `styles/theme.css`, com os tokens do tema. A garantia de troca
  usa o ícone `recycle`.
- Têm `landing` em `pages` as seções de conteúdo que só leem os próprios campos: `badges`, `banners`,
  `before-after`, `carousel`, `faq`, `image-text`, `ingredients`, `perks`, `routine`, `skin-types`,
  `testimonials`, `text` e `video`. As outras (`categories`, `featured`, `promo` e `shelf`) ficaram de fora:
  listam outros produtos, levam para outras páginas da loja ou servem só à página inicial.

## Busca e filtros

- A categoria, a coleção, a promoção e a busca dividem a vitrine de `src/listing.tsx`. Filtros, ordenação e
  paginação são links e funcionam sem JavaScript.
- A raiz da vitrine leva `data-yampi-listing`, e tudo o que muda fica dentro dela: grade, filtros, contagem,
  ordenação e paginação. Quando um link ou um formulário `GET` de dentro dela aponta para o mesmo caminho com
  outra busca, o script da plataforma troca só essa área, sem recarregar a página.
- O painel de filtros é o `aside#filtros` do store-components; pelo `id`, ele volta aberto depois da troca.
  Painel novo precisa de `id` fixo.
- Enquanto a página nova não chega, a área ganha `data-yampi-loading` e `aria-busy`: os cards viram o esqueleto,
  só em CSS, com a animação sob `prefers-reduced-motion: no-preference`.
- Depois da troca, o `src/client.tsx` monta as ilhas da área nova (evento `yampi:listing`) e solta as que saíram
  da página.

## Largura e página de produto

- A configuração global "Largura da página" (`page_layout`) escolhe entre a página contida e a tela cheia. Na
  tela cheia, o `<main>` leva `data-width="full"`, a `--max` vira `100vw` e o bloco do fim do `styles/theme.css`
  leva os banners até a borda, dá à vitrine de 4 a 6 colunas e aumenta a galeria do produto; o texto longo
  (`.prose`) fica em 72ch.
- A descrição e os detalhes do produto têm dois layouts, no campo "Descrição e detalhes" (`info_layout`) da
  seção do produto: pontos-chave, o padrão, com material, origem e cuidados em destaque, tirados dos pares das
  especificações pelo `specs()` do store-components, e o texto embaixo (sem esses pares, o bloco some), e
  acordeão ou abas, como na configuração global.
- Os detalhes passam pelo `Specs` do store-components: as linhas "nome: valor" e as tabelas de duas colunas
  viram uma lista de pares (`dl.specs`), e o resto fica como texto. O tema não inventa campos de produto:
  medidas e cuidados só aparecem quando o lojista os escreve nas especificações.

## Estilo do tema

- **Segmento:** skincare, beleza limpa e dermocosméticos, para quem compra rotina e ingrediente, não só produto.
- **Tom:** leve, limpo e acolhedor, em tons pastel. Os textos explicam sem complicar e falam com "você"
  ("O que cada ingrediente faz pela sua pele, sem complicação"); a palavra do título entre `*asteriscos*` sai em
  itálico, sobre um marca-texto da cor do acento. Vocabulário do nicho: rotina, ativos, tipo de pele, sacola.
- **Tipografia:** Fraunces nos títulos, serifa de pontas suaves (`SOFT` 100) no peso 400, que dá calor sem
  pesar; Nunito no texto, sem serifa e arredondada, a mesma ideia de suavidade. A DM Sans é a opção mais clínica,
  a do preset Lavanda.
- **Cores:** `--bg` branco, `--surface` menta clara, `--text` verde bem escuro, `--accent` menta pastel (aviso,
  marca-texto, chips, números dos passos) e botão escuro (`--btn-bg`). A promoção é suave: `--sale-bg` pêssego com
  texto ferrugem. `--tone-mint`, `--tone-peach`, `--tone-lilac` e `--tone-sand` colorem os cards dos ativos.
- **Formas e ritmo:** tudo arredondado: `--radius` de 24px (com `--r-lg`, `--r-md` e `--r-sm` derivados), botão
  em pílula e sombra macia (`--shadow`). Foto quadrada, inteira e com 8% de respiro, num bloco da cor da
  superfície (o card "Foto em bloco"); 4 produtos por linha, 2 no celular; seções de 56 a 112px vezes `density`.
- **Variações:** cabeçalho clássico, centralizado ou mínimo; sacola em gaveta, janela ou sob o ícone; rodapé em
  colunas, mínimo ou marca grande; card em bloco, com botão ou editorial, com a segunda foto ou zoom ao passar o
  mouse; galeria ao lado, embaixo ou em grade; filtros na lateral, no topo ou num painel, de 2 a 5 por linha;
  banner principal dividido, sobre a imagem ou só a arte, com a foto em arco, arredondada ou em círculo;
  categorias em círculos, cards ou botões.
- **Presets:** Menta (o padrão), Pêssego (creme e marrom, títulos maiores, cantos de 32px, mais ar, card com botão
  centrado e cabeçalho centralizado e transparente) e Lavanda (lilás e violeta, DM Sans em 600, cantos de 12px,
  botão em maiúsculas, mais compacto, card editorial e 5 por linha).
- **Fotos:** frascos, potes e texturas (creme, gel, sérum) em fundo claro ou pastel e luz difusa; ingredientes in
  natura; no antes e depois, pele de perto. Sem rosto identificável nem logo de marca.
- **Evite:** vermelho de liquidação e cor saturada em área grande, canto reto, sombra dura, título em negrito
  pesado e tom clínico frio ou alarmista ("elimine", "combata").

## Antes de dar por pronto

- `npm test` e `npm run build`: valida o contrato e compila.
- Confira no navegador as páginas que a mudança toca, pelo conteúdo, na prévia de uma loja de teste: o
  `yampi theme push` devolve o link. Olhe no computador e no celular, e com os três presets.
- Numa migração de seção, o HTML tem de sair igual ao de antes, página por página.

## Publicação

- A versão é a do `theme.json`, a mesma do catálogo, e cada uma tem a tag `vX.Y.Z` neste repositório: o
  `yampi theme init` começa um tema novo a partir dela.
- Versão publicada não muda: uma correção é uma versão nova. O que pede migração é major; seção ou campo novo,
  minor; o resto, patch. Mudança só no README, no AGENTS.md ou na licença não leva versão.
- Toda mudança que chega às lojas sobe a versão do `theme.json` no mesmo pull request e troca o
  `catalog.changes` pelo que mudou nela, em frases para o lojista.
- Depois do merge, a Yampi marca o commit da `main` com a tag `vX.Y.Z`, cria a release e publica essa versão no
  catálogo a partir da tag.

## Código, comentários e commits

- Identificadores e commits em inglês; textos e comentários em português.
- O padrão é não comentar. Ficam só o `ponytail:` (atalho deliberado, com o limite e o caminho para ampliar) e,
  em uma linha, o comportamento do navegador que faria alguém "consertar" o código e quebrá-lo. Nada de
  docblock, cabeçalho, divisória ou legenda.
- Um assunto por commit. A primeira linha é curta e no imperativo; o corpo diz o que mudou e por quê.

## Pull requests

- Toda mudança entra por branch e pull request. O merge fica com quem revisa.
- A descrição é curta, em português: o que muda, por quê, o que quem usa precisa trocar e como foi conferido.
