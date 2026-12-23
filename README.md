This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Métricas de contacto y privacidad

La medición está desactivada por defecto. El cliente solo envía eventos si
NEXT_PUBLIC_CONVERSIONS_ENABLED=true al compilar. El servidor solo escribe
métricas con CONVERSIONS_ENABLED=true en ejecución. Con ambos apagados
se mantienen la validación y los límites antiabuso de la API. Verificar la
retención antes de activar ambas opciones. Lo siguiente aplica al activarlas.

POST /api/conversiones cuenta intentos de abrir WhatsApp, sin confirmar envíos
ni identificar usuarios únicos. DNT y GPC desactivan la medición. El texto
libre solo se incorpora al enlace de WhatsApp. No registrar cuerpos, IP,
cookies, URL de destino ni cabeceras en la analítica.

Cada proceso admite 120 intentos con cabeceras válidas por minuto y hasta
20 eventos por tema en ese minuto, entre clics y formularios. Un 429 incluye
Retry-After. El navegador no reintenta ni espera la respuesta para abrir el
chat. Las cabeceras dificultan envíos desde otras webs, pero pueden simularse.
Los cupos son compartidos y se reinician al reciclar procesos. No constituyen
una defensa distribuida contra DDoS.

Con medición activa, cada solicitud aceptada espera un incremento atómico
en D1 antes del 204. La tabla de sql/conversiones.sql agrupa por minuto UTC
desde epoch, acción, servicio, página del evento y ubicación. Sumar total para
obtener intentos. Los códigos de página están en src/lib/attribution.ts.
La página del formulario es contacto. Los clientes antiguos que envían solo
acción y servicio se agrupan bajo legacy. La API rechaza dimensiones libres.
Si falta CONVERSIONS_DB o falla la escritura, responde 503. No hay cola ni
reintento. Un fallo de red, un bloqueo de privacidad o una cuota agotada
pueden reducir los conteos. Los límites siguen en memoria por proceso.

La configuración de este repositorio mantiene la medición apagada. Para una
activación futura en OpenNext se necesita revisar y autorizar por separado
un enlace D1 CONVERSIONS_DB con el esquema indicado, capacidad sin coste
y eliminación automática en un máximo de siete días, incluidas copias y
exportaciones. El esquema no programa purgas. Si el proveedor no garantiza
estas condiciones, mantener ambas opciones apagadas. No registrar cuerpos,
parámetros ni información de contacto en los logs del proxy.

Pruebas locales con Node 24 y npm test. El adaptador tests/sqlite.mjs ejecuta
el SQL real contra un archivo temporal, lo cierra y vuelve a abrir. Para
probar enlaces con npm run test:routes, usar TEST_BASE_URL apuntando a un
servidor local con la medición del servidor desactivada.

## Cloudflare Workers Free

Worker `kontapp-web`, Next.js 16.2.11, OpenNext 1.20.2 y Wrangler 4.176.0.
Usar Node 24 (probado con 24.22.3). Instalar también devDependencies con
`npm ci`. Mantener el lockfile. No se necesitan R2, Images, KV ni bases de
datos para el sitio sin medición. Las imágenes locales se sirven directamente. La autorreferencia del
Worker debe conservar el nombre de wrangler.jsonc.

### Prueba exclusivamente local

1. Ejecutar `npm run lint`, `npm test`, `npm run cf:build` y `npm run cf:check`.
   Este último solo empaqueta con --dry-run. Revisar el gzip frente al límite
   Free de 3 MiB. El consumo de CPU real requiere una prueba posterior en Cloudflare.
2. Ejecutar `npm run cf:preview -- --port 8787`.
3. En otra terminal ejecutar `TEST_BASE_URL=http://127.0.0.1:8787 npm run test:routes`.
4. Interceptar wa.me al probar los botones y el formulario. Verificar el
   destinatario, el texto y la ausencia de solicitudes a /api/conversiones.

### Workers Builds desde GitHub

Aplicar únicamente al autorizar el primer despliegue. El botón de guardar y
desplegar puede iniciar la publicación inmediatamente.

| Campo | Valor |
| --- | --- |
| Repository | AFX241/kontapp-web |
| Worker name | kontapp-web |
| Root directory | / |
| Production branch temporal del Worker | feat/kontapp-cotizaciones |
| NODE_VERSION en compilación | 24.22.3 |
| Build command | npm run cf:build |
| Deploy command | npm run cf:deploy |
| Non-production branch deploy command (preview remoto) | npm run cf:upload |
| Preview command en terminal local | npm run cf:preview |

Comprobar primero que el nombre esté libre o que el Worker existente sea
exclusivamente de pruebas, sin dominios ni rutas activos. Mantener desactivados
los builds automáticos de otras ramas, incluido main. Seleccionar la rama de
desarrollo como rama de publicación del Worker y ejecutar el primer deploy
manualmente desde la configuración de Builds cuando se autorice. Si la
interfaz exige una primera publicación antes de permitir elegir rama, desde
un checkout limpio de esa rama ya compilado se puede usar
`npm run cf:deploy` con Wrangler autenticado en la cuenta correcta y vincular
Builds después. No usar la opción de publicar desde main.

La primera publicación activa el Worker en workers.dev y puede ser pública.
No adjuntar kontapp.pe, no crear rutas de zona ni cambiar DNS. Para futuras
ramas de prueba, `npm run cf:upload` sube una versión al Worker ya creado
sin sustituir la versión activa. También es una operación remota. El servidor
local de preview no sirve como comando de subida de versiones.

Antes de una migración de dominio, probar en workers.dev la CPU de rutas HTML
y API, errores 1102, respuestas 404, redirecciones 308, sitemap y WhatsApp.
Conservar las URL canónicas de kontapp.pe y evitar indexar la vista previa.
Si se excede la cuota gratuita, detener la migración y evaluar la exportación
estática con función separada. No activar facturación.

Durante la preparación, vercel.json excluye únicamente la rama
`feat/kontapp-cotizaciones` de los despliegues automáticos de Vercel.
El commit de preparación incluye [skip ci] para omitir builds automáticos.
Al autorizar el primer despliegue, usar la ejecución manual con ese commit.
