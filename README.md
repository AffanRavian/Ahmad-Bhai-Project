# Ali Cooling Center website

Marketing and booking site for a home appliance repair business in Jeddah. Built with Next.js (App Router), strict TypeScript and Tailwind CSS.

**Status:** Stage 3 of 5 (all pages and content). The request section on each page is a temporary stand-in for the booking form.

## What you need

- Docker with Compose 2.22 or newer (for `--watch`), or
- Node.js 24 LTS and npm

## Run it for development

With Docker (hot reload and a test mailbox, no `.env` needed):

```sh
docker compose -f compose.dev.yaml up --build --watch
```

- Site: <http://localhost:3000>
- Mailpit test inbox: <http://localhost:8025>

Keep `--watch`: it is what copies your edits into the container. Stop with `Ctrl+C`, then `docker compose -f compose.dev.yaml down`.

Without Docker:

```sh
cp .env.example .env
npm ci
npm run dev
```

To catch emails in this mode, also run `docker compose -f compose.dev.yaml up mailpit`.

## Checks

| Command                           | What it does                                                                                                |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `npm run lint`                    | ESLint                                                                                                      |
| `npm run typecheck`               | Generates route types, then runs TypeScript                                                                 |
| `npm test`                        | Unit tests                                                                                                  |
| `npm run test:e2e`                | Browser tests. Run `npx playwright install chromium` once first. Set `BASE_URL` to test a running container |
| `npm run screenshots -- <folder>` | Saves screenshots of the running site                                                                       |
| `npm run build:icons`             | Rebuilds the favicon and app icons after a logo change                                                      |
| `npm run format`                  | Formats every file (`format:check` only reports)                                                            |
| `npm run check:content`           | Lists the remaining placeholders and exits with an error if there are any                                   |

## Replace the placeholders

1. Run `npm run check:content` to see what is left.
2. Edit the listed file in `src/content/`. The business name, phone, WhatsApp, email, address and hours are all in `src/content/business.ts`.
3. Delete `isPlaceholder: true` from each entry once its value is real.
4. If a logo in `public/brand/` changes, run `npm run build:icons`.
5. Rebuild.

**Photos:** the list, with sizes, is in `src/content/photos.ts`. Save each photo in `public/photos/` at the size given there, then change its `src` and `alt` and delete `isPlaceholder: true`. The layout does not move.

**Reviews:** in `src/content/reviews.ts`, replace the samples with reviews copied word for word from the business's Google listing, for example `{ name: "...", rating: 5, text: "..." }`. The section stays hidden in production until there is a real one.

**In development** unconfirmed contact details carry a yellow "Placeholder" tag. In production the tags are gone, and the address and working hours stay hidden until they are real.

## Environment variables

Copy `.env.example` to `.env`. It is ignored by git and by Docker builds. The server refuses to start if a value is missing or wrong, and names the variable.

| Variable                                                                                               | When it is read | After a change |
| ------------------------------------------------------------------------------------------------------ | --------------- | -------------- |
| `SITE_URL`, `SITE_INDEXABLE`                                                                           | Build           | Rebuild        |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `MAIL_FROM`, `BOOKING_EMAIL_TO` | Server start    | Restart        |
| `APP_PORT`                                                                                             | Compose only    | Restart        |

Pages are generated during the build, so anything printed in them, including everything in `src/content/`, also needs a rebuild. SMTP details are never stored in the image.

## Run the production container

```sh
cp .env.example .env    # then edit it
docker compose up --build -d
docker compose ps       # should say "healthy"
```

The site is at <http://localhost:8080>. To apply a restart-only change, run `docker compose up -d`. For a rebuild, run `docker compose up --build -d`.

## Deploy to a VPS with HTTPS

You need a Linux server with Docker, and a domain whose DNS `A` record points to it.

1. Copy the project to the server and create `.env` with the real values, including `SITE_URL=https://your-domain`.
2. Start the site: `docker compose up --build -d`. It listens on the server's localhost only.
3. [Install Caddy](https://caddyserver.com/docs/install), which gets and renews the HTTPS certificate by itself. Put this in `/etc/caddy/Caddyfile`:

   ```
   your-domain {
       reverse_proxy 127.0.0.1:8080
   }
   ```

4. Reload it: `sudo systemctl reload caddy`. Ports 80 and 443 must be open in the firewall.

The site stays hidden from search engines until you set `SITE_INDEXABLE=true` and rebuild. Do that only when `npm run check:content` passes.

## Where things are

```
src/app/       routes, layout, API routes
src/components/ interface parts, layout and page sections
src/components/service-pages/  the section that is unique to each service
src/features/  the problem picker
src/content/   all business text and contact details
src/lib/       environment validation and small helpers
scripts/       the placeholder check
public/brand/  logo files
```
