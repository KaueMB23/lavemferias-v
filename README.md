# Lá Vem Férias: protótipo do novo site

Protótipo do site de reservas [lavemferias.com.br](https://lavemferias.com.br), feito em HTML, CSS e JavaScript puros (sem instalar nada).

## Link para acessar e validar

**https://kauemb23.github.io/lavemferias-v/**

O site é publicado pelo GitHub Pages a partir da branch `main`: tudo que entra na `main` aparece no link em 1 ou 2 minutos.

Versões anteriores ficam em **https://kauemb23.github.io/lavemferias-v/versoes/**

Sem o link, dá para ver baixando o repositório e abrindo o `index.html` no navegador.

## Versões

Antes de cada atualização, a versão atual é gravada e só depois o site muda:

1. `./salvar-versao.sh vX.Y.Z` (copia o site para `versoes/vX.Y.Z/`)
2. adicionar a versão na lista de `versoes/index.html`
3. fazer as mudanças, subir `VERSAO` em `js/dados.js` e anotar no `CHANGELOG.md`

A versão atual aparece no rodapé do site.

## Como editar

| O que mudar | Onde |
|---|---|
| Pousadas, preços, textos, comodidades | `js/dados.js` |
| Fotos | pasta `img/` (veja `img/LEIA-ME.md`) |
| Cores e visual | `css/estilo.css` |
| Página inicial | `index.html` |
| Página de cada pousada | `pousada.html` |

## O que é real e o que é exemplo

- **Real** (tirado do site atual): nomes das hospedagens, destinos, comodidades, WhatsApp e Instagram.
- **Exemplo provisório**: preços "a partir de", notas, depoimentos, fotos e algumas capacidades (marcadas com `capacidadeExemplo: true`).
