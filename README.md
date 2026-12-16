This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server: dev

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

## Public API and Swagger

The custom Node server serves Swagger UI at `/api-docs` and its OpenAPI 3.1 document at `/openapi.json`. The document advertises the current host's API URL; set `OPENAPI_SERVER_URL` to an absolute API base URL such as `https://example.com/api` when the app is behind a reverse proxy.

The read-only public endpoints are:

- `GET /api/doctors` — list doctor profiles.
- `GET /api/doctors/{id}` — get a doctor profile by ID.
- `GET /api/faq` — list frequently asked questions.

Doctor responses contain only public profile fields and exclude credentials and personal contact details. Build with `npm run build` and run the custom server with `npm start`.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deployment

Run `npm run build` followed by `npm start` on a Node.js host that supports a custom server. The Express custom server is required for `/api-docs`; standard Vercel Next.js deployments do not run this custom server.

Set `OPENAPI_SERVER_URL` to the externally reachable HTTPS API base URL if the host is behind a reverse proxy.
