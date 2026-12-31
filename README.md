# TaxCheck

Web gratuita que explica la nómina y la renta en España. Está en construcción: de momento calcula la renta de 2026 en las 15 comunidades de régimen común, con uno o varios pagadores, con o sin hijos, con la deducción por maternidad y con intereses, dividendos y ventas de acciones, fondos y criptomonedas.

- [Requisitos de la fase 1](docs/requisitos.md)
- [Plan de la primera entrega](docs/plan-entrega-1.md)
- [Fichas de normas del Estado y de cada comunidad](docs/normas/README.md)

## Trabajar en el proyecto

Hace falta Node.js 22 o posterior.

| Orden | Qué hace |
|---|---|
| `npm install` | Instala lo necesario |
| `npm run dev` | Abre la web en `http://localhost:3000` |
| `npm test` | Pasa las pruebas |
| `npm run lint` | Revisa el código |
| `npm run build` | Genera la web en la carpeta `out` |
| `npm run normas comprobar` | Avisa si el BOE ha cambiado alguna ley |

Todos los datos de ejemplo y de prueba son inventados. No añadas datos de personas reales.

## Publicar

Cada cambio que llega a `main` pasa las pruebas en GitHub. Solo se publica si está activado: ver [cómo publicar](docs/publicar.md).

## Licencia

[MIT](LICENSE). El resultado de TaxCheck es orientativo y no es una web oficial.
