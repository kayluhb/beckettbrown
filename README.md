# Welcome to React Router v7 + Cloudflare Workers

- 📖 [React Router v7 docs](https://reactrouter.com/dev/guides)

## Development

Run the dev server:

```sh
pnpm run dev
```

To run the production build in the local Workers runtime:

```sh
pnpm run build
pnpm start
```

## Typegen

Generate types for your Cloudflare bindings in `cloudflare.config.ts`:

```sh
pnpm run typegen
```

`pnpm run dev`, `pnpm run build` and `pnpm run typecheck` also generate these types, in `.cloudflare/types`.

## Deployment

If you don't already have an account, then [create a cloudflare account here](https://dash.cloudflare.com/sign-up) and after verifying your email address with Cloudflare, go to your dashboard and set up your free custom Cloudflare Workers subdomain.

The Worker is configured in `cloudflare.config.ts` and uses the [`cf` CLI](https://developers.cloudflare.com/cf/). Run `pnpm exec cf auth login` once. Then build and deploy your app:

```sh
pnpm run deploy
```

## Styling

This template comes with [Tailwind CSS](https://tailwindcss.com/) already configured for a simple default starting experience. You can use whatever css framework you prefer. See the [Vite docs on css](https://vitejs.dev/guide/features.html#css) for more information.
