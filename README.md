# Lá Vem Férias: protótipo do novo site

Protótipo do site de reservas [lavemferias.com.br](https://lavemferias.com.br), feito em HTML, CSS e JavaScript puros (sem instalar nada).

## Links para acessar e validar

| Ambiente | Link | Para quê |
|---|---|---|
| **Teste** | **https://kauemb23.github.io/lavemferias-v/** | Versão estável, que o pai valida |
| **Dev** | **https://kauemb23.github.io/lavemferias-v/dev/** | Ideias maiores em teste (selo dourado "DEV" no canto) |

O site é publicado pelo GitHub Pages a partir da branch `main`: tudo que entra na `main` aparece nos links em 1 ou 2 minutos.

Versões anteriores ficam em **https://kauemb23.github.io/lavemferias-v/versoes/**

Sem o link, dá para ver baixando o repositório e abrindo o `index.html` (ou `dev/index.html`) no navegador.

## Teste e dev

- O **dev** (pasta `dev/`) é onde as ideias novas entram primeiro. As fotos são as mesmas da pasta `img/`.
- O que ficar bom e o pai aprovar passa para o **teste** com `./promover-dev.sh vX.Y.Z` (grava a versão atual do teste antes, como sempre).
- Para começar o dev de novo a partir do teste: `./criar-dev.sh --recriar` (apaga o que está no dev).

## Reservas e preço

- O botão **Reservar** sempre passa pela função `reservar()` (`js/app.js`). Cada hospedagem diz o motor em `dados.js`: `reserva: { tipo: "hsystem", link: "https://..." }`.
- Tipos: `hsystem`, `omnibees`, `ayrton` (casas), `proprio` (motor próprio, futuro) e `whatsapp`. Sem link, cai no WhatsApp.
- Quando o motor próprio existir, é só trocar o `tipo` da hospedagem para `proprio` (hoje abre `reservar.html`, "em breve").
- Preço: `precoDesde` mostra "a partir de R$ X". Sem ele, o valor some e fica só o botão. Preço real, calendário e pagamento ficam no motor.

## Adicionar ou retirar uma hospedagem

Tudo fica na lista `POUSADAS` em `js/dados.js` (no dev: `dev/js/dados.js`), com um modelo comentado logo abaixo da lista.

- **Adicionar:** copiar o modelo e preencher. Só `id`, `nome` e `destino` são obrigatórios; o que faltar aparece como "Valores sob consulta", "Capacidade a confirmar" ou fundo colorido sem foto.
- **Retirar por um tempo:** `ativa: false` (some do site inteiro, os dados ficam guardados).
- **Destino novo:** acrescentar em `DESTINOS` (com `coord` para o mapa). Um destino sem hospedagem ativa some sozinho.
- Busca, filtros, esteira "Para onde vamos?", mapa, rodapé e páginas de destino se atualizam sozinhos.

## Versões

Antes de cada atualização, a versão atual é gravada e só depois o site muda:

1. `./salvar-versao.sh vX.Y.Z` (copia o site para `versoes/vX.Y.Z/`; no dev: `./salvar-versao.sh --dev vX.Y.Z`)
2. adicionar a versão na lista de `versoes/index.html`
3. fazer as mudanças, subir `VERSAO` em `js/dados.js` e anotar no `CHANGELOG.md`

A versão atual aparece no rodapé do site.

## Fotos novas (rapidez)

Depois de colocar fotos novas em `img/`, rode `python3 otimizar-fotos.py` (cria as versões pequenas que faltam). Medições e o que vale para a plataforma final: `RAPIDEZ.md`.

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
- **Avaliações** (dev): copiadas do site oficial em 22/12/2026; falta confirmar a fonte com o pai.
- **Exemplo provisório**: preços "a partir de", notas e algumas capacidades (marcadas com `capacidadeExemplo: true`).
