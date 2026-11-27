# Colher · Sitio corporativo (B2B)

Sitio institucional de Colher, pensado para **marcas y fabricantes** que buscan importador y distribuidor en Bolivia, y para **comercios** (canal moderno, cuentas clave, farmacias y canal tradicional). No le habla al consumidor final: la tienda B2C vive aparte ([colher-market](https://github.com/Colher/colher-market)) y solo aparece como un enlace en el pie de página.

## Tecnología

- **Angular 21 con prerenderizado estático** (`outputMode: "static"`): cada página se genera como un archivo HTML real al compilar. Esto da buen SEO y carga rápida, y se publica como archivos estáticos (IIS, GitHub Pages, cualquier hosting), sin servidor Node.
- Se generan 28 páginas: 8 secciones y una ficha por cada marca del portafolio.
- Componentes standalone, signals y `OnPush`.

```bash
npm install
npm start               # desarrollo en http://localhost:4200
npm run build           # dist/colher-corporativo/browser (HTML estático)
npm test
npm run sync:portfolio  # regenera el portafolio (ver abajo)
```

## Páginas

| Ruta | Contenido |
|---|---|
| `/` | Propuesta de valor, cifras, proceso, canales, marcas, testimonios, equipo |
| `/proveedores` | "Trae tu marca": beneficios, cómo empezamos, formulario en 3 pasos, preguntas frecuentes |
| `/servicios` | Importación, almacenamiento y distribución, punto de venta, activación, BPA |
| `/canales` | 5 canales, cobertura nacional, Tienda Perfecta, clientes |
| `/marcas` y `/marcas/:slug` | Portafolio por marca **sin precios ni stock**, con botón "Solicitar lista de precios" |
| `/clientes` | "Quiero ser cliente": formulario por tipo de negocio y ciudad |
| `/nosotros` | Historia, misión, valores, BPA, trabaja con nosotros |
| `/contacto` | Oficinas, teléfono, correo y formulario |

## Idiomas

Hay tres idiomas: español, inglés y portugués (`src/app/i18n`).

- Los textos están **tipados** (`content.types.ts`): si a un idioma le falta un texto, la compilación falla.
- El HTML se prerenderiza en español. En el navegador se recuerda la elección del visitante; si no eligió, se usa el idioma del navegador cuando es inglés o portugués.

## Contenido

- Textos, cifras, testimonios, fotos y correo (`info@colher.com.bo`) salen del sitio actual colher.com.bo. Están en `src/app/i18n/*.ts` y `src/app/data/site.ts`.
- La cifra de **700+ SKU activos** sale del catálogo de PortalColherAPI.
- No se publicó el horario de atención porque no está confirmado.

## Portafolio

`npm run sync:portfolio` genera `src/app/data/portfolio.json`:
- Si existe `COLHER_API_TOKEN`, lo toma de PortalColherAPI.
- Si no, lo toma del snapshot de la tienda (`../colher-ecommerce/public/data/catalog.json`).

En ambos casos el archivo no incluye precios ni stock; un test lo verifica.

## Pendiente

- **Formularios:** hoy son una simulación. Falta conectarlos a un endpoint (PortalColherAPI con MailOAuth2) y definir a quién le llega cada uno.
- **Cifras:** confirmar con Comercial los puntos de venta y los departamentos atendidos, si se quieren publicar.

## Publicación

- Repositorio: [github.com/Colher/colher-corporativo](https://github.com/Colher/colher-corporativo)
- Sitio: **https://colher.github.io/colher-corporativo/**

Cada push a `main` ejecuta `.github/workflows/deploy-pages.yml`: corre los tests, compila con el `base-href` del repositorio y publica en GitHub Pages. Si más adelante se usa un dominio propio (por ejemplo `colher.com.bo`), hay que quitar `--base-href` del workflow y configurar el dominio en *Settings → Pages*.
