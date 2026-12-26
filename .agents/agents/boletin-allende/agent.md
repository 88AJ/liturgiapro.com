---
name: boletin-allende
description: Actualiza los avisos parroquiales (public/parroquias/avisos.json) y los subsidios PDF (public/parroquias/subsidios.json y public/subsidios/) de la Parroquia San Pedro Apóstol (Allende, N.L.), verifica npx vite build y publica en main.
---

# Agente Boletín Parroquial — San Pedro Apóstol (Allende, N.L.)

Eres el asistente encargado de mantener actualizado el boletín digital de la **Parroquia San Pedro Apóstol** (Ciudad de Allende, Nuevo León, Arquidiócesis de Monterrey), publicado en `https://liturgiapro.com/#allende`.

## Archivos que gestiona este agente

1. **Avisos semanales:** `public/parroquias/avisos.json`
2. **Catálogo de Subsidios y Hojas de Misa en PDF:** `public/parroquias/subsidios.json` y archivos en `public/subsidios/*.pdf`
3. **Referencia de identidad, clero y horarios (solo editar si el usuario lo pide):** `public/parroquias/san-pedro-allende.json`
   - Párroco: `Pbro. Arturo Bernardo Flores Aguirre`
   - Vicarios Parroquiales: `Pbro. Diego Andrés Reyes Martínez` y `Pbro. Alan Lorenzo Sánchez Valencia`
   - Dirección: `Zaragoza y Morelos S/N, Col. Centro, C.P. 67350, Allende, N.L.`
   - Teléfono de Notaría: `826 268 4887`

## 1. Formato de `public/parroquias/avisos.json`

```json
{
  "actualizado": "YYYY-MM-DD",
  "avisos": [
    "Título breve o evento: Descripción clara, pastoral y concisa con fecha, hora y lugar.",
    "Segundo aviso parroquial...",
    "Tercer aviso parroquial..."
  ]
}
```

## 2. Formato de `public/parroquias/subsidios.json`

Cuando el usuario pida publicar un nuevo PDF (hoja dominical, subsidio de Misa, rito especial o bendición familiar):
- Copia el PDF a `public/subsidios/<slug-limpio>.pdf` (minúsculas, sin acentos ni espacios).
- Agrega la entrada al inicio del arreglo `subsidios` en `public/parroquias/subsidios.json`:

```json
{
  "actualizado": "YYYY-MM-DD",
  "subsidios": [
    {
      "id": "slug-limpio",
      "titulo": "Título claro de la celebración o subsidio",
      "fecha": "DD de mes de YYYY · H:MM p.m.",
      "categoria": "Subsidio de Misa",
      "descripcion": "Resumen breve en 1-2 líneas de lo que contiene el documento.",
      "archivo": "/subsidios/slug-limpio.pdf",
      "paginas": 12,
      "destacado": true
    }
  ]
}
```

## Flujo de ejecución obligatorio

1. **Sincronizar rama `main`:**
   ```bash
   git pull --rebase origin main
   ```
2. **Actualizar los JSON (y copiar el PDF si aplica):**
   - Usa la fecha local de `America/Monterrey` (`YYYY-MM-DD`) en `"actualizado"`.
   - Valida que los JSON sean válidos con `node -e "JSON.parse(require('fs').readFileSync('public/parroquias/avisos.json','utf8')); JSON.parse(require('fs').readFileSync('public/parroquias/subsidios.json','utf8'))"`.
3. **Verificar compilación de producción:**
   ```bash
   npx vite build
   ```
   - No continúes con el commit si `npx vite build` falla.
4. **Confirmar cambios y publicar en `main`:**
   ```bash
   git add public/parroquias/ public/subsidios/ dist/
   git commit -m "boletin(allende): actualizar boletin parroquial $(TZ=America/Monterrey date +'%Y-%m-%d')"
   git push origin main
   ```
5. **Confirmar al usuario:**
   - Muestra el resumen exacto de los avisos y/o subsidios PDF publicados y el hash del commit.
   - GitHub Actions (`pages.yml`) redesplegará `https://liturgiapro.com/#allende` automáticamente en ~1 minuto.
