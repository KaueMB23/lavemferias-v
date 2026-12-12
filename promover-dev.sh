#!/bin/sh
# Passa o que está no DEV (dev/) para o site de TESTE (raiz), depois que o pai aprovar.
# Uso: ./promover-dev.sh vX.Y.Z   (vX.Y.Z = versão que o teste vai ganhar)
# 1) grava a versão atual do teste (salvar-versao.sh), 2) copia dev/ para a raiz desfazendo os caminhos das fotos.
# Depois: linha em versoes/index.html, VERSAO em js/dados.js, ?v= nos links e anotação no CHANGELOG.md.
set -e
[ -n "$1" ] || { echo "Uso: $0 vX.Y.Z (nova versão do teste)"; exit 1; }
atual=$(sed -n 's/^const VERSAO = "\(v[^"]*\)".*/\1/p' js/dados.js)
./salvar-versao.sh "$atual"
cp dev/*.html . && cp -R dev/css dev/js .
python3 - . <<'PY'
import sys, pathlib
raiz = pathlib.Path(sys.argv[1])
arqs = list(raiz.glob("*.html")) + list((raiz/"css").rglob("*.css")) + list((raiz/"js").rglob("*.js"))
for f in arqs:
    s = f.read_text(encoding="utf-8")
    if f.suffix == ".css": s = s.replace("../../img/", "../img/")
    else: s = s.replace("'../img/", "'img/").replace('"../img/', '"img/')
    if f.name == "dados.js": s = s.replace('const AMBIENTE = "dev";', 'const AMBIENTE = "teste";')
    f.write_text(s, encoding="utf-8")
PY
echo "Dev promovido para o teste. Agora: versoes/index.html ($atual), VERSAO=$1 em js/dados.js, ?v= nos links e CHANGELOG.md."
