#!/bin/sh
# Publica una versión nueva. Uso: npm run publicar -- v1.1 "Datos de YouTube desde el 1 de noviembre"
set -e
cd "$(dirname "$0")/.."
version="$1"; nota="$2"
[ -n "$version" ] && [ -n "$nota" ] || { echo 'Uso: npm run publicar -- v1.1 "qué cambió"'; exit 1; }
if git rev-parse -q --verify "refs/tags/$version" >/dev/null; then echo "La versión $version ya existe."; exit 1; fi

npm run build
cp dist/index.html entrega/reporte-dallas-nov-dic-2026.html
cp dist/index.html docs/index.html # GitHub Pages
python3 scripts/pdf_ligero.py

git add -A
git diff --cached --quiet || git commit -q -m "$version: $nota"
git tag -a "$version" -m "$nota"
git push -q origin HEAD "refs/tags/$version"
gh release create "$version" entrega/reporte-dallas-nov-dic-2026.html entrega/reporte-dallas-es.pdf entrega/reporte-dallas-en.pdf --title "$version" --notes "$nota"
