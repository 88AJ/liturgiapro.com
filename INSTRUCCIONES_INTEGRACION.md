# Integración Diaria en `88AJ/liturgiapro.com` — Parroquia San Pedro Apóstol (Allende, N.L.)

Este paquete contiene la estructura exacta de directorios de tu repositorio `88AJ/liturgiapro.com` para actualizar el módulo de Boletín Parroquial y activar su compilación diaria a las **05:00 AM (hora de Allende / Monterrey)**.

## Archivos incluidos

- `index.html`: Restaura la entrada limpia de Vite (`/src/main.tsx`) conservando la carga diferida de `/data/liturgia_db.js`.
- `.github/workflows/liturgia_cron.yml`: Ejecución diaria (`0 11 * * *` UTC / 05:00 AM CST) con permisos `contents: write`, compilación del Motor Homilético, commit diario automático (evita la desactivación de GitHub Actions a los 60 días) y publicación directa de `dist/` en GitHub Pages conservando `CNAME`.
- `.github/workflows/pages.yml`: Compila Vite (`npx vite build`) y despliega `dist/` con soporte SPA (`404.html`) para enlaces directos.
- `gemini_liturgo.py`: Integra las reglas completas del **Motor Homilético v12.0** (100% español, exégesis patrística, homilía encarnada con 3 anclas de ambón, adaptación dominical para niños, médula espiritual, inscripción autónoma, grabado 4:3 estilo Misal Romano / Beuron y prompts para NotebookLM).
- `automatizador_supremo.py`: Orquestador diario tolerante a fallos de red que conecta el Ordo y Misal con `gemini_liturgo.py` y exporta `public/data/boletin_hoy.json` y `public/data/dias/YYYY-MM-DD.json`.
- `public/logos/`: Los tres logotipos oficiales en PNG transparente de alta definición (`logo_arquidiocesis_mty.png`, `logo_parroquia_san_pedro.png`, `logo_jubileo_250.png`).
- `public/parroquias/san-pedro-allende.json` y `public/parroquias/avisos.json`: Identidad, clero, horarios reales de Allende, Oración del Jubileo 250 Años y avisos semanales desacoplados del código.
- `src/App.tsx` y `src/components/views/BoletinView.tsx`: Reemplaza la plantilla anterior de Texas por el boletín interactivo de San Pedro Apóstol y habilita la vista limpia para feligreses en `https://liturgiapro.com/#allende`, `https://liturgiapro.com/allende` o `https://liturgiapro.com/?boletin=allende`.

## Pasos para publicar (3 minutos)

1. Descomprime este archivo en la raíz de tu copia local de `88AJ/liturgiapro.com` reemplazando los archivos homónimos.
2. Verifica en GitHub (`Settings` -> `Secrets and variables` -> `Actions`) que el secreto `GEMINI_API_KEY` esté activo, y en `Settings` -> `Pages` que `Source` esté configurado en **GitHub Actions**.
3. Sube los cambios a `main`:

```bash
git add .
git commit -m "Integrar boletín diario San Pedro Apóstol Allende y Motor Homilético"
git push origin main
```

4. Entra a la pestaña **Actions** en GitHub, abre **Compilador Litúrgico y Boletín Diario (San Pedro Apóstol)** y pulsa **Run workflow** una vez para validar la primera corrida; a partir de ahí se ejecutará todos los días a las 05:00 AM y quedará publicado para tus feligreses en `https://liturgiapro.com/#allende` y `https://liturgiapro.com/allende`.
5. Cuando quieras cambiar los avisos de notaría desde el celular o la computadora, edita únicamente las tres líneas de `public/parroquias/avisos.json`.
