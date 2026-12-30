# Publicar en taxcheck.es

**Estado:** preparado y sin activar. La web se publica con GitHub Pages, gratis, desde [web.yml](../.github/workflows/web.yml).

## Cómo funciona

1. Llega un cambio a `main`.
2. GitHub instala el proyecto desde cero, revisa el código, pasa las pruebas y genera la web.
3. Si todo va bien y la publicación está activada, sube la web. Si algo falla, sigue la versión anterior.

## Activarla, solo la primera vez

El orden importa: el dominio se indica en GitHub antes de cambiar el DNS, para que nadie pueda apropiárselo.

1. **Verificar el dominio.** En tu perfil de GitHub: Settings → Pages → Add a domain → `taxcheck.es`. GitHub da un registro TXT: se añade en Hostinger y se pulsa Verify. No borres ese registro después.
2. **Activar Pages.** En el repositorio: Settings → Pages → Source → **GitHub Actions**.
3. **Indicar el dominio.** En la misma página: Custom domain → `taxcheck.es` → Save.
4. **Cambiar el DNS en Hostinger.** Quita los registros A, AAAA y CNAME que ya haya para `@` y `www`, y añade estos. No toques los MX ni los TXT: son del correo.

   | Tipo | Nombre | Valor |
   |---|---|---|
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153` |
   | AAAA | `@` | `2606:50c0:8001::153` |
   | AAAA | `@` | `2606:50c0:8002::153` |
   | AAAA | `@` | `2606:50c0:8003::153` |
   | CNAME | `www` | `rubenanido.github.io` |

5. **Dar permiso para publicar.** En el repositorio: Settings → Secrets and variables → Actions → Variables → New repository variable. Nombre `PUBLICAR`, valor `si`, en minúsculas y sin tilde.
6. **Publicar.** Pestaña Actions → «Comprobar y publicar» → Run workflow.
7. **Forzar HTTPS.** En Settings → Pages, marca Enforce HTTPS cuando deje hacerlo. Puede tardar hasta un día.

## Parar o volver atrás

- **No publicar más cambios:** borra la variable `PUBLICAR`. La web sigue como está.
- **Volver a una versión anterior:** deshaz el cambio con `git revert` y súbelo.
- **Quitar la web:** Settings → Pages → Unpublish site.

## Antes de publicar

- [ ] `npm run normas comprobar` no avisa de cambios.
- [ ] Revisar los boletines de las comunidades, también los de los últimos días de diciembre.
- [ ] Probar los ejemplos en un móvil de verdad.

## Cuando salga el simulador de 2026

Repetir los casos, cambiar `haySimuladorOficial` en [estado.ts](../src/valores/2026/estado.ts) y revisar los textos que dicen que aún no se ha contrastado.
