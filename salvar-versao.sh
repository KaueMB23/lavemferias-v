#!/bin/sh
# Grava uma cópia da versão atual do site em versoes/<versao>/ ANTES de uma atualização.
# Uso: ./salvar-versao.sh v0.1.0
# As fotos (img/) não são copiadas: a cópia aponta para a pasta img/ principal, para o repositório não crescer.
set -e
v="$1"
[ -n "$v" ] || { echo "Uso: $0 vX.Y.Z"; exit 1; }
[ ! -e "versoes/$v" ] || { echo "versoes/$v já existe"; exit 1; }
mkdir -p "versoes/$v"
cp -R ./*.html css js "versoes/$v/"
python3 - "versoes/$v" <<'PY'
import sys, pathlib
raiz = pathlib.Path(sys.argv[1])
for f in raiz.rglob("*"):
    if f.suffix not in (".html", ".js", ".css"):
        continue
    s = f.read_text(encoding="utf-8")
    if f.suffix == ".css":
        s = s.replace("../img/", "../../../img/")
    else:
        s = s.replace("'img/", "'../../img/").replace('"img/', '"../../img/')
    f.write_text(s, encoding="utf-8")
PY
echo "Versão $v gravada em versoes/$v/"
