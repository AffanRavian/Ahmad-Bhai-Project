# Ali Cooling Center website

Marketing and booking site for a home appliance repair business in Jeddah. Built with Next.js, strict TypeScript and Tailwind CSS.

Going live for the first time? Follow [docs/LAUNCH_CHECKLIST.md](docs/LAUNCH_CHECKLIST.md). It tells you when to use each part of this page.

- [Run it on your computer](#run-it-on-your-computer)
- [Replace the placeholders](#replace-the-placeholders)
- [Add your own photos](#add-your-own-photos)
- [Add real reviews](#add-real-reviews)
- [Set up email](#set-up-email)
- [Put it on a server](#put-it-on-a-server)
- [Check the request limit](#check-the-request-limit)
- [Update the site](#update-the-site)
- [Go back to the previous version](#go-back-to-the-previous-version)
- [Turn on Google indexing](#turn-on-google-indexing)
- [When something goes wrong](#when-something-goes-wrong)
- [For developers](#for-developers)

Type the commands in a terminal opened in the project folder. Write your own values where you see `your-domain.com`, `you` or `server-address`.

## Run it on your computer

1. Install [Docker Desktop](https://docs.docker.com/get-started/get-docker/), [Git](https://git-scm.com/downloads) and [Node.js 24](https://nodejs.org/). Start Docker Desktop.
2. Run `npm ci` once. It installs the tools for the checks.
3. Start the site:

   ```sh
   docker compose -f compose.dev.yaml up --build --watch
   ```

4. Open <http://localhost:3000>. Emails from the form go to a test inbox at <http://localhost:8025>, never to a real person.

Edits appear in the browser when you save a file. Stop with `Ctrl+C`, then run `docker compose -f compose.dev.yaml down`.

## Replace the placeholders

A placeholder is a value nobody has confirmed. On your computer each unconfirmed contact detail has a yellow "Placeholder" tag. On the real site the tags are gone, and the address, working hours and sample reviews stay hidden.

1. Run `npm run check:content`. It lists every placeholder and its file.
2. Open the file and change the value between the quotes.
3. Delete `isPlaceholder: true` from that line. For example:

   ```ts
   // Before
   phone: { value: "+966500000000", isPlaceholder: true },
   // After
   phone: { value: "+966XXXXXXXXX" },
   ```

4. Repeat until the command says "No placeholders left."

| What                                                 | File                      | Note                                                                          |
| ---------------------------------------------------- | ------------------------- | ----------------------------------------------------------------------------- |
| Phone, WhatsApp, email, address, hours, map location | `src/content/business.ts` | Phone numbers start with `+966` and have no spaces                            |
| Privacy page                                         | `src/content/pages.ts`    | Answer the draft questions in the text of `privacyPage`, then delete the mark |
| Reviews and the Google listing                       | `src/content/reviews.ts`  | See [Add real reviews](#add-real-reviews)                                     |

If a logo in `public/brand/` changes, also run `npm run build:icons`.

## Add your own photos

The site uses free stock photos, listed in [docs/PHOTO_CREDITS.md](docs/PHOTO_CREDITS.md). They are not of this business, so never describe them as your team or your work. Real photos are better: ask anyone who can be recognised in them, and remove location data first (on Windows, right-click the file, then Properties, Details, "Remove Properties and Personal Information").

Save a photo as a `.jpg` of about 1600 pixels wide in `public/photos/`. Then edit `src/content/photos.ts`.

**A photo of the technician** has two places. `technicianAtWork` (1600 by 1200) takes the place of the stock photo beside "15+" on the home page. `technicianPortrait` (1200 by 1500) goes on the About page, where the place stays closed up until you fill it. Fill one or both:

```ts
export const ownPhotos: { technicianAtWork?: Photo; technicianPortrait?: Photo } = {
  technicianPortrait: {
    src: "/photos/technician.jpg",
    alt: "What the photo shows",
    width: 1200,
    height: 1500,
  },
};
```

**To replace a stock photo**, change its `src`, `alt`, `width` and `height` in the same file. Keep the same shape, then delete the old file and its line in the credits.

## Add real reviews

Copy reviews word for word from your own Google listing. Never write or improve one.

In `src/content/reviews.ts`, delete the `sample` block and put the real ones in the list:

```ts
export const reviews: (GoogleReview | SampleReview)[] = [
  { name: "Name as shown on Google", rating: 5, text: "The exact words of the review" },
];

export const googleListing: Fact = { value: "https://maps.app.goo.gl/your-listing" };
```

No reviews yet? Leave the list empty: `= [];`. The section then stays hidden. If there is no Google listing yet either, the check keeps listing it, and Google indexing stays off until you have one.

## Set up email

The site sends each request through your own email account. Ask your email provider for its "SMTP" settings and put them in `.env` on the server. Never put them in any other file, in a chat or in git.

```sh
SMTP_HOST=smtp.your-provider.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER='website@your-domain.com'
SMTP_PASSWORD='the password'
MAIL_FROM=website@your-domain.com
BOOKING_EMAIL_TO=the-inbox-you-read@your-domain.com
```

- With port 587, write `SMTP_SECURE=false`. The connection is still encrypted.
- Keep the single quotes. Without them, a `$` or `#` in a password breaks it.
- `MAIL_FROM` normally has to be the account you log in with.
- **Gmail:** the host is `smtp.gmail.com`. Turn on 2-Step Verification, then create an [app password](https://support.google.com/accounts/answer/185833). Your normal password does not work.
- If requests land in spam, mark one as "not spam" and set up the SPF and DKIM records your provider describes.

After a change on the server, run `docker compose up -d` and send yourself a test request.

## Put it on a server

You need a VPS with Ubuntu or Debian, 2 GB of memory or more, and a domain name.

**1. Point the domain at the server.** At your domain provider, add an `A` record for `your-domain.com` and one for `www`, both with the server's IP address.

**2. Prepare the server.** Log in with `ssh you@server-address`. Install [Docker](https://docs.docker.com/engine/install/), Git (`sudo apt install git`) and [Caddy](https://caddyserver.com/docs/install), which gets the HTTPS certificate and renews it. Then open only the ports you need:

```sh
sudo ufw allow OpenSSH
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
```

**3. Copy the site.** A "bundle" is one file with the whole project. On your computer:

```sh
git bundle create site.bundle main
scp site.bundle you@server-address:
```

On the server:

```sh
git clone -b main ~/site.bundle ~/website
cd ~/website
cp .env.example .env
chmod 600 .env
nano .env
```

**4. Fill in `.env`.** Set `SITE_URL=https://your-domain.com` without a slash at the end, and the [email settings](#set-up-email). Leave `SITE_INDEXABLE=false` and `TRUSTED_PROXY_COUNT=1`.

**5. Start the site.**

```sh
docker compose up --build -d
docker compose ps
```

After about half a minute it should say "healthy". It restarts by itself after a crash or a reboot. If Docker asks for permission, put `sudo` in front.

**6. Turn on HTTPS.** Run `sudo nano /etc/caddy/Caddyfile` and replace everything in it with:

```
your-domain.com {
	reverse_proxy 127.0.0.1:8080
}

www.your-domain.com {
	redir https://your-domain.com{uri} permanent
}
```

Then run `sudo systemctl reload caddy` and open `https://your-domain.com`.

## Check the request limit

The form accepts 5 requests per visitor in 10 minutes, and 60 in total per hour. To count per visitor, the site must know how many of your own proxies stand in front of it: `TRUSTED_PROXY_COUNT` in `.env`. A wrong number could make all visitors share one limit. Check it once after going live, and again if you add or remove a service such as Cloudflare.

1. On your phone with **Wi-Fi off**, send 6 requests with different text each time. The sixth should be refused with "Your request was not sent".
2. Straight away, send one from a computer on **another connection**. It should be accepted.
3. On the server, run `docker compose logs web | grep "Request limit"`. It should show nothing.

| What you see                                         | Meaning                                                               | What to do                                                                   |
| ---------------------------------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Sixth refused, computer accepted, nothing in the log | Correct                                                               | Nothing                                                                      |
| Sixth accepted, and a warning in the log             | The site cannot tell visitors apart, so only the hourly total applies | Set 1 for Caddy alone, or 2 with Cloudflare's orange cloud                   |
| Sixth refused, and the computer refused too          | The number is too low: everyone shares the address of a proxy         | You probably use Cloudflare's orange cloud. Set 2, and follow the note below |

After a change, run `docker compose up -d` and repeat the check.

**With Cloudflare in front of Caddy**, Caddy must also trust Cloudflare's addresses, or it throws away the visitor's address. Add [trusted_proxies](https://caddyserver.com/docs/caddyfile/options#trusted-proxies) with [Cloudflare's list](https://www.cloudflare.com/ips/). The simpler choice is to set Cloudflare to "DNS only" (grey cloud) and keep the count at 1.

## Update the site

On your computer, make the change, check it and save it in git:

```sh
npm run lint
npm run typecheck
npm test
git add -A
git commit -m "Say what changed"
git bundle create site.bundle main
scp site.bundle you@server-address:
```

On the server, keep the running version as "previous", then build the new one:

```sh
cd ~/website
docker tag ali-cooling-center:latest ali-cooling-center:previous
git pull
docker compose up --build -d
docker compose ps
```

If the build fails, the old version keeps running. Changing only the email settings or `TRUSTED_PROXY_COUNT` in `.env` needs no build: run `docker compose up -d`.

## Go back to the previous version

On the server:

```sh
cd ~/website
docker tag ali-cooling-center:previous ali-cooling-center:latest
docker compose up -d --no-build
```

This takes seconds, and works only if you ran the `docker tag` line before the update. Do not run `--build` again until the problem is fixed in the code, because that would bring the broken version back.

## Turn on Google indexing

Until you do this, every page tells search engines to stay away.

1. Run `npm run check:content` on your computer. It must say "No placeholders left."
2. On the server, set `SITE_INDEXABLE=true` in `.env`.
3. Rebuild: `docker compose up --build -d`. The build stops and lists what is missing if any placeholder remains.
4. Open `https://your-domain.com/robots.txt`. It should now end with a `Sitemap:` line.
5. In [Google Search Console](https://search.google.com/search-console), add your domain, prove that it is yours, and submit `https://your-domain.com/sitemap.xml`.

Google decides when to list the pages. It can take days or weeks.

## When something goes wrong

| Problem                                       | What to do                                                                                                                                                                                       |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| The site does not open                        | `docker compose ps` should say "healthy". `docker compose logs web` names any missing setting                                                                                                    |
| No HTTPS                                      | `sudo journalctl -u caddy -n 50`. Usually the domain does not point at the server yet, or port 80 or 443 is closed                                                                               |
| The form says it couldn't confirm the request | `docker compose logs web \| grep "Booking email failed"`. `EAUTH` means a wrong user name or password. `ESOCKET`, `ECONNECTION`, `ETIMEDOUT` or `EDNS` mean the host or port is wrong or blocked |
| The form worked but no email arrived          | Look in spam, then check `BOOKING_EMAIL_TO`                                                                                                                                                      |
| The same request arrived twice                | The mail server answered too late, and the visitor tried again. See [the booking form](#the-booking-form)                                                                                        |

Some VPS companies block outgoing email ports. If the host and port are right but the connection fails, ask them.

## For developers

### Without Docker

```sh
cp .env.example .env
npm ci
npm run dev
```

To catch emails in this mode, also run `docker compose -f compose.dev.yaml up mailpit`.

### Checks

| Command                                   | What it does                                                                            |
| ----------------------------------------- | --------------------------------------------------------------------------------------- |
| `npm run lint`                            | ESLint                                                                                  |
| `npm run typecheck`                       | Generates route types, then runs TypeScript                                             |
| `npm test`                                | Unit tests                                                                              |
| `npm run test:e2e`                        | Browser tests in Chromium, Firefox and WebKit. Run `npx playwright install` once first  |
| `npm run screenshots -- <folder>`         | Saves screenshots of the running site                                                   |
| `npm run screenshots:booking -- <folder>` | Saves every state of the booking form and the received email. Needs the test copy below |
| `npm run build:icons`                     | Rebuilds the favicon and app icons after a logo change                                  |
| `npm run build:photos`                    | Crops the originals in `photos-to-add/` (not in git) into `public/photos/`              |
| `npm run format`                          | Formats every file (`format:check` only reports)                                        |
| `npm run check:content`                   | Lists the remaining placeholders and exits with an error if there are any               |

#### Browser tests with real emails

This runs the production image with a test mailbox, plus a second copy of the site whose mail server is down. No real email leaves it.

```sh
docker compose -f compose.yaml -f compose.test.yaml up --build -d
BASE_URL=http://localhost:8080 MAIL_DOWN_URL=http://localhost:8081 npm run test:e2e
docker compose -f compose.yaml -f compose.test.yaml down
```

In PowerShell, write `$env:BASE_URL="http://localhost:8080"; $env:MAIL_DOWN_URL="http://localhost:8081"; npm run test:e2e` for the second line.

The form accepts 60 requests an hour in total and one browser uses about 25, so run the browsers one at a time (`npm run test:e2e -- --project=firefox`) and restart the containers in between. The tests block every WhatsApp address, so they never contact anyone. If port 8080 is taken, put `APP_PORT=8090` in front of the `docker compose` command and use that port in `BASE_URL`.

### The booking form

1. The browser checks the answers, then the server checks them again with the same rules (`src/features/booking/request-schema.ts`).
2. The server emails the request and waits for the mail server to accept it. Only then does the visitor see that it was sent.
3. If that fails or takes more than 20 seconds, the visitor is told, keeps every answer and can call or use WhatsApp.

**After a failure** nothing blocks another try:

- A clear failure is forgotten at once, so trying again sends a new email. Nothing arrived the first time.
- After a timeout, trying again also sends a new email straight away. If the mail server had accepted the first one late, the owner gets the request twice. That is deliberate: twice is better than never.
- Two identical requests at the same moment, or within ten minutes of a confirmed one, give one email.
- Every new try counts towards the limits below.

**Limits:** `src/features/booking/server/rate-limiter.ts` keeps them in memory, so run one copy of the server.

**How a visitor is recognised:** by internet address. Behind a proxy that address is in the `X-Forwarded-For` header, which anyone can fake. Your own proxy adds the true address at the end of the list, so the site counts back from the end by `TRUSTED_PROXY_COUNT` and ignores the rest. If that gives no address, or one that only exists inside a network, the site applies only the hourly total and logs a warning, at most once an hour. See [Check the request limit](#check-the-request-limit).

**Logs** hold only that warning and an error code when an email fails, never names, numbers or messages.

### Environment variables

Copy `.env.example` to `.env`. It is ignored by git and by Docker builds. The build fails if `SITE_URL` is missing or wrong. If an email setting is missing or wrong, the pages still work, but the booking form tells visitors to call or use WhatsApp, and the log names the variable.

| Variable                                                                                                                      | When it is read | After a change |
| ----------------------------------------------------------------------------------------------------------------------------- | --------------- | -------------- |
| `SITE_URL`, `SITE_INDEXABLE`                                                                                                  | Build           | Rebuild        |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`, `MAIL_FROM`, `BOOKING_EMAIL_TO`, `TRUSTED_PROXY_COUNT` | Server start    | Restart        |
| `APP_PORT`                                                                                                                    | Compose only    | Restart        |

Everything in `src/content/` is part of the build, so changing it also needs a rebuild. SMTP details are never stored in the image.

### Where things are

```
src/app/       routes, layout, API routes
src/components/ interface parts, layout and page sections
src/components/service-pages/  the section that is unique to each service
src/features/  the problem picker and the booking form
src/content/   all business text and contact details
src/lib/       environment validation, search engine data, security policy, small helpers
scripts/       the placeholder check, icon and photo export
public/brand/  logo files
docs/          launch checklist, HCI and SEO summary, screenshots
```
