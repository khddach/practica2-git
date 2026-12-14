# Reservas

Proyecto sencillo de reservas de talleres.
La página muestra los talleres disponibles.
La función total calcula el precio de una reserva.

## Tecnologías

- HTML
- JavaScript
- Node.js
- Git y GitHub
- GitHub Actions
- MkDocs
- JSDoc

## Requisitos

- Git
- Node.js 24
- npm
- Python (para MkDocs)

## Instalación

```bash
git clone https://github.com/khddach/practica2-git.git
cd practica2-git
npm ci
```

## Ejecución

Abrir index.html en el navegador.

## Pruebas

```bash
npm test
```

Resultado esperado: dos plazas de 5 euros
cuestan 10 euros.

## Variables de entorno

El proyecto no necesita variables de entorno
ni credenciales.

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

Para detener el servidor, pulsar Ctrl+C.

### JSDoc

```bash
npm ci
npx jsdoc precio.js -d docs-api
```

Abrir docs-api/index.html en el navegador.

## Integración continua

GitHub Actions ejecuta las pruebas
en cada push y pull request.

## Seguridad

El archivo .gitignore evita subir archivos
innecesarios y archivos de configuración privada.

El workflow utiliza permisos de solo lectura.

## Autor

Trabajo realizado individualmente.