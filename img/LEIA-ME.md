# Fotos

Todas em WebP (mais leve que JPG com a mesma qualidade).

- `capa/capa-N.webp`: fotos que passam no topo da página inicial (lista em `CAPAS`, no `js/dados.js`).
- `destino-<id>.webp`: uma por destino, por exemplo `destino-porto-seguro.webp`.
- `pousadas/<id>-N.webp`: galeria de cada pousada (até 1280 px de largura).
- `pousadas/<id>-N-p.webp`: a mesma foto pequena (600 px), usada nos cartões.

A ordem das fotos de cada pousada está no campo `fotos` em `js/dados.js`; a primeira é a capa.
Enquanto uma foto não existir, o site mostra um fundo colorido no lugar.

## Versões pequenas (rapidez, v0.26.0)

Depois de colocar fotos novas, rode `python3 otimizar-fotos.py` na raiz do repositório. Ele cria só o que falta:

- `destino-<id>-p.webp`: recorte quadrado de 560 px para as bolinhas "Para onde vamos?".
- `logos-hospedagens/p/<nome>.webp`: logo com 240 px, para os selos e a faixa "Quem já está com a gente".
- `pousadas/<id>-N-p.webp`: se faltar a versão de 600 px dos cartões.

Se alguma versão pequena faltar, o site usa a grande sozinho (só fica um pouco mais pesado).
