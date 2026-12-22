# Digital Performance Report · Dallas (nov–dic 2026)

    npm install
    npm run dev      # trabajar en local
    npm run datos    # regenera src/data/youtube.json desde datos/youtube/*.zip
    npm run build    # genera dist/index.html (un solo archivo para compartir o subir a un hosting)

- Cifras de YouTube: exporta de Studio y reemplaza los ZIP en `datos/youtube/`.
- Marcas, reseñas, artículos e imágenes: `src/data/brands.ts`.
- Textos y traducciones: en `src/slides.tsx`, como `t('español', 'english')`.
- Nuevo periodo: cambia los ZIP, los artículos y las fechas de `WEEKS` e `inPeriod` en `src/lib.tsx`, y los rótulos de periodo.
- Teclado: flechas para navegar, `g` índice, `f` pantalla completa.
- PDF: botón de descarga (o Cmd+P) y “Guardar como PDF”.

Las fotos, logotipos y miniaturas se cargan desde los sitios oficiales y YouTube: la presentación necesita internet.

PDF ligero para enviar: `npm run build && python3 scripts/pdf_ligero.py` (requiere Pillow y Chrome).

## Ver la presentación

**En línea:** https://samueldomj.github.io/dallas-digital-report/

En [Releases](../../releases) está cada versión: descarga el `.html` y ábrelo en el navegador (necesita internet), o el PDF en español o inglés.

## Publicar una versión nueva

    npm run publicar -- v1.1 "qué cambió"

Compila, genera los PDF, guarda los cambios, crea la etiqueta y publica la versión en Releases.
Requiere macOS con Google Chrome, Python con Pillow y GitHub CLI (`gh auth login`).
