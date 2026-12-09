#!/bin/sh
# Grava uma cópia da versão atual do site em versoes/<versao>/ ANTES de uma atualização.
# Uso: ./salvar-versao.sh v0.1.0
set -e
v="$1"
[ -n "$v" ] || { echo "Uso: $0 vX.Y.Z"; exit 1; }
[ ! -e "versoes/$v" ] || { echo "versoes/$v já existe"; exit 1; }
mkdir -p "versoes/$v"
cp -R index.html pousada.html css js img "versoes/$v/"
echo "Versão $v gravada em versoes/$v/"
