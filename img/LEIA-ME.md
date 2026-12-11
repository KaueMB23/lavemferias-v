# Fotos

Todas em WebP (mais leve que JPG com a mesma qualidade).

- `capa/capa-N.webp`: fotos que passam no topo da página inicial (lista em `CAPAS`, no `js/dados.js`).
- `destino-<id>.webp`: uma por destino, por exemplo `destino-porto-seguro.webp`.
- `pousadas/<id>-N.webp`: galeria de cada pousada (até 1280 px de largura).
- `pousadas/<id>-N-p.webp`: a mesma foto pequena (600 px), usada nos cartões.

A ordem das fotos de cada pousada está no campo `fotos` em `js/dados.js`; a primeira é a capa.
Enquanto uma foto não existir, o site mostra um fundo colorido no lugar.
