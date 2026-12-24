# Ali Cooling Center website

Marketing and booking site for a home appliance repair business in Jeddah. Built with Next.js (App Router), strict TypeScript and Tailwind CSS.

**Status:** Stage 4 of 5 (booking form, email, WhatsApp and search engine data). Stage 5 is the final checks.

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

To catch emails in this mode, also run `docker compose -f compose.dev.yaml up mailpit`. Without a mail server the form reports a failure, as it should.

## Checks

| Command                                   | What it does                                                                                                |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `npm run lint`                            | ESLint                                                                                                      |
| `npm run typecheck`                       | Generates route types, then runs TypeScript                                                                 |
| `npm test`                                | Unit tests                                                                                                  |
| `npm run test:e2e`                        | Browser tests. Run `npx playwright install chromium` once first. Set `BASE_URL` to test a running container |
| `npm run screenshots -- <folder>`         | Saves screenshots of the running site                                                                       |
| `npm run screenshots:booking -- <folder>` | Saves every state of the booking form and the received email. Needs the test copy below                     |
| `npm run build:icons`                     | Rebuilds the favicon and app icons after a logo change                                                      |
| `npm run format`                          | Formats every file (`format:check` only reports)                                                            |
| `npm run check:content`                   | Lists the remaining placeholders and exits with an error if there are any                                   |

### Browser tests with real emails

This runs the production image with a test mailbox, plus a second copy of the site whose mail server is down. No real email leaves it.

```sh
docker compose -f compose.yaml -f compose.test.yaml up --build -d
BASE_URL=http://localhost:8080 MAIL_DOWN_URL=http://localhost:8081 npm run test:e2e
docker compose -f compose.yaml -f compose.test.yaml down
```

The form accepts 60 requests an hour in total, so restart the containers if you repeat the tests many times. The tests block every WhatsApp address, so they never contact anyone.

## The booking form

1. The browser checks the answers, then the server checks them again with the same rules (`src/features/booking/request-schema.ts`).
2. The server emails the request and waits for the mail server to accept it. Only then does the visitor see that it was sent.
3. If that fails or takes more than 20 seconds, the visitor is told, keeps every answer and can call or use WhatsApp.

**Limits:** 5 requests per visitor in 10 minutes, and 60 in total per hour. They live in `src/features/booking/server/rate-limiter.ts`, in memory, so run one copy of the server.

**How a visitor is recognised:** by internet address. Behind a proxy that address is in the `X-Forwarded-For` header, which anyone can fake. Your own proxy adds the true address at the end of the list, so the site counts back from the end by `TRUSTED_PROXY_COUNT` and ignores the rest. Use 1 for Caddy alone. Use 2 if a service such as Cloudflare stands in front of Caddy, and also set `trusted_proxies` in Caddy, or it discards the address Cloudflare reports. If the address is missing, visitors share one limit.

**Logs** hold only an error code when an email fails, never names, numbers or messages.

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

| Variable                                                                                                                      | When it is read | After a change |
| ----------------------------------------------------------------------------------------------------------------------------- | --------------- | -------------- |
| `SITE_URL`, `SITE_INDEXABLE`                                                                                                  | Build           | Rebuild        |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `MAIL_FROM`, `BOOKING_EMAIL_TO`, `TRUSTED_PROXY_COUNT` | Server start    | Restart        |
| `APP_PORT`                                                                                                                    | Compose only    | Restart        |

Everything in `src/content/` is part of the build, so changing it also needs a rebuild. SMTP details are never stored in the image.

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

The site stays hidden from search engines until you set `SITE_INDEXABLE=true` and rebuild. The build refuses this while any placeholder remains, and lists what is missing.

## Where things are

```
src/app/       routes, layout, API routes
src/components/ interface parts, layout and page sections
src/components/service-pages/  the section that is unique to each service
src/features/  the problem picker and the booking form
src/content/   all business text and contact details
src/lib/       environment validation, search engine data, security policy, small helpers
scripts/       the placeholder check
public/brand/  logo files
```
