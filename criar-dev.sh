#!/bin/sh
# Cria (ou recria do zero) o ambiente DEV em dev/ a partir do site de teste (raiz).
# Uso: ./criar-dev.sh            -> só cria se dev/ ainda não existir
#      ./criar-dev.sh --recriar  -> APAGA o dev atual e copia de novo do teste
# As fotos (img/) não são copiadas: o dev usa a mesma pasta img/ da raiz.
set -e
if [ -e dev ] && [ "$1" != "--recriar" ]; then echo "dev/ já existe (use --recriar para começar de novo)"; exit 1; fi
rm -rf dev && mkdir -p dev
cp -R ./*.html css js dev/
python3 - dev <<'PY'
import sys, pathlib
for f in pathlib.Path(sys.argv[1]).rglob("*"):
    if f.suffix not in (".html", ".js", ".css"): continue
    s = f.read_text(encoding="utf-8")
    if f.suffix == ".css": s = s.replace("../img/", "../../img/")
    else: s = s.replace("'img/", "'../img/").replace('"img/', '"../img/')
    if f.name == "dados.js": s = s.replace('const AMBIENTE = "teste";', 'const AMBIENTE = "dev";')
    f.write_text(s, encoding="utf-8")
PY
echo "Ambiente dev criado em dev/"
