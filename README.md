# Reservas

Proyecto sencillo de reservas de talleres.

La aplicación muestra los talleres disponibles
y permite calcular el precio total de una reserva
mediante una función de JavaScript.

## Tecnologías

- HTML
- JavaScript
- Node.js
- Git y GitHub
- GitHub Actions
- MkDocs

## Documentación

### MkDocs

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
mkdocs build
mkdocs serve
```

La documentación HTML se genera en site/.
Se puede consultar en http://127.0.0.1:8000.

### JSDoc

```bash
npm ci
npx jsdoc precio.js -d docs-api
```

Abrir docs-api/index.html en el navegador.