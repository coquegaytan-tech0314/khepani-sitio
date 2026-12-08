#!/usr/bin/env bash
# Arma dist/ (lo que se despliega): site/ + fotos usadas + PDFs heredados.
# Uso: prod/build.sh            (desde la raíz del repo)
#   LEGACY_DOCS=/ruta/a/pdfs prod/build.sh   (opcional: PDFs Mapa-curricular-*.pdf)
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf dist && mkdir -p dist
cp -R site/. dist/
# Fotos: solo las que el sitio referencia (/photos/...)
grep -rhoE '/photos/[A-Za-z0-9_./-]+' site | sort -u | while read -r p; do
  src="propuestas${p}"
  if [ -f "$src" ]; then mkdir -p "dist$(dirname "$p")"; cp "$src" "dist$p"; else echo "FALTA: $src" >&2; exit 1; fi
done
# Fuentes del diseño (si existen)
if [ -d propuestas/fable-5-2/fonts ]; then mkdir -p dist/fonts && cp -R propuestas/fable-5-2/fonts/. dist/fonts/; fi
# PDFs heredados (opcional)
if [ -n "${LEGACY_DOCS:-}" ] && ls "$LEGACY_DOCS"/*.pdf >/dev/null 2>&1; then
  mkdir -p dist/wp-content/uploads/2019/07 && cp "$LEGACY_DOCS"/*.pdf dist/wp-content/uploads/2019/07/
fi
echo "dist listo: $(find dist -type f | wc -l) archivos"
