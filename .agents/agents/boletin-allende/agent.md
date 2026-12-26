---
name: boletin-allende
description: Actualiza los avisos parroquiales, subsidios PDF y el boletín semanal «Sembrando» de la Parroquia San Pedro Apóstol (Allende, N.L.) en liturgiapro.com, valida el build de Vite y hace commit + push a GitHub.
---

# Agente Local — Boletín Parroquial «Sembrando» (San Pedro Apóstol, Allende, N.L.)

Usa este procedimiento cada vez que el Padre dicte nuevos avisos parroquiales, cambios de horario, un nuevo subsidio PDF o pida regenerar la edición semanal de **«Sembrando»**:

1. **Actualizar avisos parroquiales (`public/parroquias/avisos.json`):**
   - Mantén JSON UTF-8 válido con `"actualizado": "YYYY-MM-DD"`, `"avisoDestacado"` (si hay aviso urgente como cierre de oficina), `"horariosEspeciales"` (si hay misas de solemnidad/fiesta) y la lista `"avisos": [...]`.
   - Si el Padre pasa un nuevo subsidio PDF, cópialo a `public/subsidios/` y agrégalo a `public/parroquias/subsidios.json`.
   - Si el Padre cambia horarios regulares o capillas, actualiza `public/parroquias/san-pedro-allende.json`.
   - Para forzar una regeneración manual del contenido automático de las 4 páginas (`public/parroquias/sembrando.json`), ejecuta `python3 sembrando_generator.py --force` (requiere `GEMINI_API_KEY`) o dispara el workflow `liturgia_cron.yml` con `regenerar_sembrando=true`.

2. **Verificar compilación limpia:**
   - Ejecuta `npx tsc --noEmit && npx vite build`.
   - No continúes si hay errores de compilación.

3. **Publicar cambios en `main`:**
   - Agrega únicamente los archivos modificados (`public/parroquias/`, `public/subsidios/`, etc., nunca `node_modules`).
   - Crea un commit descriptivo: `git commit -m "avisos(allende): actualizar Sembrando YYYY-MM-DD"`.
   - Ejecuta `git pull --rebase origin main && git push origin main`.

4. **Confirmar despliegue:**
   - Verifica el despliegue en GitHub Actions (`pages.yml`) y confirma que `https://liturgiapro.com/#allende` muestra los cambios en vivo.
