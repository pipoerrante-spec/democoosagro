# Coosagro · Portal Digital 2026 (Demo)

Demo moderno y responsivo para transformar el sitio de la cooperativa chilena Coosagro en un portal digital (Agri-Tech/Fintech).

**Stack**
- Frontend: React + TypeScript (Next.js App Router) + Tailwind CSS
- Backend (demo): Node.js vía Route Handlers (`/api/*`)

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

## Rutas principales
- `/` Landing
- `/simulador` Simulador de crédito (tasa demo 2,5% mensual)
- `/solicitud` Formulario demo (Nombre, RUT, Teléfono)
- `/portal` Login demo
- `/portal/dashboard` Dashboard demo + Documentos Digitales

## APIs (demo)
- `GET /api/simular?monto=...&plazo=...`
- `POST /api/solicitudes`
- `GET /api/documentos` y `GET /api/documentos?id=...`

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
