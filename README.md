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

Los contadores en memoria se liquidan en la primera solicitud admisible del
minuto siguiente. Si pasa más tiempo, se descartan al volver a recibir tráfico.
Los reinicios y períodos de inactividad pueden causar subregistro. Para analizar
la salida JSON, sumar count de event=whatsapp por action y topic, sin contar
líneas. No mezclar con las versiones anteriores que registraban eventos sueltos.

Antes de publicar, el responsable del alojamiento debe verificar la eliminación
automática de estos registros a los 7 días como máximo, incluidas copias y
exportaciones. Revisar por separado los logs de acceso del proxy y evitar
capturar cuerpos o parámetros. Si no se puede garantizar el plazo, desactivar
la salida de métricas antes del despliegue. La aplicación no controla el
borrado de los logs del proveedor. No se requiere una base de datos.
