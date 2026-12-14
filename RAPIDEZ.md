# Rapidez e autonomia do site

Revisão de 14/12/2026 (dev v0.26.0). O visual não mudou: comparei as páginas antes e depois, pixel a pixel, no celular e no computador.

## Antes × depois (dev v0.25.1 → dev v0.26.0)

Medido com o Lighthouse (o mesmo teste do Google PageSpeed), celular com 4G simulado, mediana de 3 rodadas.
"Peso ao abrir" = o que o celular baixa até a página aparecer pronta.

| Página | Nota de desempenho | Peso ao abrir | Tempo até o maior elemento aparecer (LCP) | "Pulo" da página (CLS) |
|---|---|---|---|---|
| Início (celular) | 78–93 → **98** | 3,2 MB → **1,25 MB** | 2,3 s → **2,0 s** | 0,13–0,42 → **0,003** |
| Início (computador) | 81 → **96** | 3,2 MB → **1,3 MB** | 3,0 s → **1,1 s** | 0,09 → 0,09 |
| Hospedagem (celular) | 89 → **98** | 0,62 MB → **0,40 MB** | 3,7 s → **2,1 s** | 0 → 0 |
| Destino (celular) | 96 → **99** | 1,3 MB → **0,22–0,43 MB** | 2,6 s → **2,0 s** | 0 → 0 |
| Parceiro (celular) | 77 → **89** | 1,7 MB → **0,61 MB** | 5,6 s → **3,7 s** | 0,08 → **0** |

Boas práticas: 96 → 100 em todas. SEO: 91 → 100 nas páginas de destino e de hospedagem.

## O que foi feito

1. **Capa**: só a 1ª foto baixa ao abrir; cada próxima baixa enquanto a atual está na tela. Antes eram as 8 fotos de uma vez (~1,4 MB).
2. **Fotos sob demanda**: cartões, destinos e fotos da página de parceiro só baixam quando estão perto de aparecer na tela. Bloco escondido no celular não baixa foto.
3. **Versões pequenas**: bolinhas "Para onde vamos?" (recorte de 560 px em vez da foto inteira), logos das hospedagens (240 px) e logo do rodapé. Se a pequena faltar, o site usa a grande sozinho.
4. **Sem "pulo"**: a página não se mexe mais enquanto carrega (classe do topo já no HTML e espaço reservado para o menu).
5. **Ícone do site** (aba do navegador e atalho no celular) e remoção de um arquivo inexistente (`hero.jpg`) que dava erro.
6. **Descrição para o Google** nas páginas que não tinham.
7. **Script `otimizar-fotos.py`**: depois de pôr fotos novas, gera as versões pequenas que faltam.

## Autonomia (o site depende de quê?)

- **Já era bom**: sem fontes, scripts ou bibliotecas de fora. Tudo (HTML, CSS, JS, fotos) está no próprio repositório. CSS e JS já levam `?v=` com a versão, então um deploy novo não mistura arquivo velho do cache com arquivo novo.
- **Ainda depende de fora**:
  - Fotos da **Casa Mãe** e da **Casa Filha**: vêm do site meuairgo.com.br (cartão de visita do pai). Se aquele site sair do ar ou mudar o endereço das fotos, elas somem daqui. Precisamos das fotos originais (ou de permissão para baixar de lá) para guardar no repositório.
  - **Mapa** da página de hospedagem: Google Maps embutido. Já carrega só quando a pessoa rola até ele. É o normal na maioria dos sites.
  - **Motores de reserva** (HSystem, Omnibees) e WhatsApp: externos por natureza.

## O que não mexi (mudaria o visual, precisa de prévia)

- **Contraste**: alguns textos claros sobre fundo claro (ex.: o "antes" das dores no parceiro, o botão "Conheça nossa gestão" sobre a foto) ficam abaixo do mínimo recomendado de leitura.
- **Bolinhas do carrossel da capa**: pequenas para o dedo no celular (10 px; o recomendado é 24 px).
- **Animações**: já respeitam a opção do celular de "reduzir movimento".

## Se a plataforma final for o WordPress

- **Fotos**: WebP + tamanhos automáticos (o WordPress já gera `srcset`); plugin de compressão como ShortPixel, Imagify ou EWWW. Subir as fotos já em ~1600 px, nunca a original de 3 MB do celular.
- **Carregar sob demanda**: nativo no WordPress para `<img>`; para fotos de fundo do Elementor, ligar "Lazy load background images" (Elementor → Configurações → Recursos).
- **Cache e CSS/JS enxutos**: WP Rocket (pago) ou LiteSpeed Cache / W3 Total Cache (grátis, conforme a hospedagem). Ligar "remover CSS não usado" e "adiar JavaScript".
- **Capa**: excluir a 1ª foto da capa do lazy-load e marcar como prioridade (`fetchpriority="high"`).
- **Fontes**: usar as fontes do sistema ou hospedar a fonte no próprio site (Elementor → "Carregar fontes do Google localmente").
- **Menos plugins**: cada plugin de slider, pop-up ou formulário adiciona CSS/JS em todas as páginas.
- **CDN**: Cloudflare (grátis) na frente do domínio deixa as fotos rápidas no Brasil todo.
- **SEO**: Yoast ou Rank Math para descrição, imagem de compartilhamento no WhatsApp (Open Graph) e sitemap.
