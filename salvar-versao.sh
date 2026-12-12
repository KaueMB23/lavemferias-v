#!/bin/sh
# Grava uma cópia da versão atual do site em versoes/<versao>/ ANTES de uma atualização.
# Uso: ./salvar-versao.sh v0.1.0          (grava o site de teste, a raiz)
#      ./salvar-versao.sh --dev v0.15.0   (grava o ambiente dev, em versoes/dev-v0.15.0/)
# As fotos (img/) não são copiadas: a cópia aponta para a pasta img/ principal, para o repositório não crescer.
set -e
origem=.
if [ "$1" = "--dev" ]; then origem=dev; shift; v="dev-$1"; else v="$1"; fi
[ -n "$1" ] || { echo "Uso: $0 vX.Y.Z"; exit 1; }
[ ! -e "versoes/$v" ] || { echo "versoes/$v já existe"; exit 1; }
mkdir -p "versoes/$v"
cp -R "$origem"/*.html "$origem/css" "$origem/js" "versoes/$v/"
python3 - "versoes/$v" <<'PY'
import sys, pathlib
raiz = pathlib.Path(sys.argv[1])
for f in raiz.rglob("*"):
    if f.suffix not in (".html", ".js", ".css"):
        continue
    s = f.read_text(encoding="utf-8")
    if f.suffix == ".css":
        s = s.replace("../../img/", "../img/").replace("../img/", "../../../img/")
    else:
        s = s.replace("'../img/", "'img/").replace('"../img/', '"img/')
        s = s.replace("'img/", "'../../img/").replace('"img/', '"../../img/')
    f.write_text(s, encoding="utf-8")
PY
echo "Versão $v gravada em versoes/$v/"
