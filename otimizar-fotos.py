#!/usr/bin/env python3
"""Prepara as fotos para o site ficar leve (v0.26.0). Rode depois de colocar fotos novas em img/:
    python3 otimizar-fotos.py
- img/pousadas/*.jpg|.jpeg|.png  -> vira .webp (até 1280 px de largura)
- img/pousadas/<id>-N.webp       -> cria <id>-N-p.webp (600 px, usada nos cartões)
- img/destino-<id>.webp          -> cria destino-<id>-p.webp (quadrada, 400 px, bolinhas "Para onde vamos?")
                                    e destino-<id>-m.webp (720 px de largura, cartões de destino)
- img/capa/capa-N.webp           -> cria capa-N-m.webp (recorte em pé, capa no celular)
- img/logos-hospedagens/*.webp   -> cria logos-hospedagens/p/<nome>.webp (240 px, usada nas logos pequenas)
Só cria o que ainda não existe (apague a versão pequena para gerar de novo). Precisa do Pillow (pip install pillow).
"""
import glob, os
from PIL import Image

def salvar(im, destino, q=80):
    im.save(destino, "WEBP", quality=q, method=6)
    print("criada:", destino, os.path.getsize(destino) // 1024, "KB")

for f in glob.glob("img/pousadas/*.jp*g") + glob.glob("img/pousadas/*.png"):
    alvo = os.path.splitext(f)[0] + ".webp"
    if os.path.exists(alvo): continue
    im = Image.open(f).convert("RGB")
    if im.width > 1280: im = im.resize((1280, round(im.height * 1280 / im.width)), Image.LANCZOS)
    salvar(im, alvo, 82)

for f in glob.glob("img/pousadas/*.webp"):
    if f.endswith("-p.webp"): continue
    alvo = f[:-5] + "-p.webp"
    if os.path.exists(alvo): continue
    im = Image.open(f)
    if im.width > 600: im = im.resize((600, round(im.height * 600 / im.width)), Image.LANCZOS)
    salvar(im, alvo)

for f in glob.glob("img/destino-*.webp"):
    if f.endswith(("-p.webp", "-m.webp")): continue
    alvo = f[:-5] + "-p.webp"
    if os.path.exists(alvo): continue
    im = Image.open(f); w, h = im.size; s = min(w, h)
    im = im.crop(((w - s) // 2, (h - s) // 2, (w - s) // 2 + s, (h - s) // 2 + s)).resize((min(400, s),) * 2, Image.LANCZOS)
    salvar(im, alvo)

for f in glob.glob("img/destino-*.webp"):
    if f.endswith(("-p.webp", "-m.webp")): continue
    alvo = f[:-5] + "-m.webp"
    if os.path.exists(alvo): continue
    im = Image.open(f)
    if im.width > 720: im = im.resize((720, round(im.height * 720 / im.width)), Image.LANCZOS)
    salvar(im, alvo)

# Capas do topo: recorte central em pé (largura = 3/4 da altura, altura inteira), usado no celular em pé.
# É exatamente o pedaço da foto que o celular já mostrava, só que sem baixar as laterais.
for f in glob.glob("img/capa/*.webp"):
    if f.endswith("-m.webp"): continue
    alvo = f[:-5] + "-m.webp"
    if os.path.exists(alvo): continue
    im = Image.open(f); w, h = im.size; nw = min(w, round(h * 0.75))
    salvar(im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h)), alvo, 82)

os.makedirs("img/logos-hospedagens/p", exist_ok=True)
for f in glob.glob("img/logos-hospedagens/*.webp"):
    alvo = "img/logos-hospedagens/p/" + os.path.basename(f)
    if os.path.exists(alvo): continue
    im = Image.open(f); r = 240 / max(im.size)
    if r < 1: im = im.resize((round(im.width * r), round(im.height * r)), Image.LANCZOS)
    salvar(im, alvo, 88)
print("pronto")
