# Banners de demonstração

Banners das lojas de demonstração do Pura e da divulgação do tema. Ficam fora de `public/` e não vão no pacote
do tema.

## Principais

Para o **Banner principal** no formato **Só a arte**, que vira carrossel com mais de um banner. Cada um tem a
versão de computador, em 2400 × 1000, e a de celular, em 1080 × 1440, que a seção mostra abaixo de 700 px.

| Banner | Campanha | Cores |
| --- | --- | --- |
| `principal-1` | Lançamento: sérum vitamina C, R$ 119,90 | Menta |
| `principal-2` | Coleção: ritual da noite, R$ 249,90 | Lavanda |
| `principal-3` | Promoção: semana da hidratação, até 30% off | Pêssego |
| `principal-4` | Presente: kits a partir de R$ 129,90 | Pêssego |
| `principal-5` | Institucional: fórmulas limpas | Menta |

## Secundários

Em 1200 × 1500 (4:5), para os **Banners promocionais**, dois por linha ou no mosaico de três, ou para o
**Carrossel de imagens** no formato Retrato.

| Banner | Tema | Cores |
| --- | --- | --- |
| `secundario-1` | Linha calmante para pele sensível | Menta |
| `secundario-2` | Frete grátis acima de R$ 199 | Pêssego |
| `secundario-3` | Bálsamo multiuso, R$ 49,90 | Pêssego |
| `secundario-4` | Sérum de niacinamida, R$ 79,90 | Lavanda |

## Como refazer

Cada banner é um HTML com o `banners.css`, nas fontes de `public/fonts` e nas cores dos presets. As fotos não
ficam no repositório: baixe-as pelos links do [CREDITS.md](CREDITS.md) para `fotos/`, com os nomes de lá. Depois,
fotografe o HTML no Chrome sem janela, no tamanho exato, e converta para webp:

```console
$ chrome --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=2400,1000 \
    --screenshot=principal-1-computador.png "file://$PWD/principal-1.html"
$ cwebp -q 82 principal-1-computador.png -o principal-1-computador.webp
```

A versão de celular sai do mesmo HTML, com `--window-size=1080,1440`.
