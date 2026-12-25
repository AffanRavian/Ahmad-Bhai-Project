# Launch checklist

Do these in order. Each step says which part of the [README](../README.md) explains it.

## 1. Collect

- [ ] Real phone number, WhatsApp number, email, address and working hours
- [ ] Link to the business's Google listing
- [ ] Optional: your own photos of the technician and of repairs, with permission from anyone who can be recognised
- [ ] Reviews copied word for word from the Google listing, or none
- [ ] Answers to the three questions on the privacy page
- [ ] The domain name, a VPS and the SMTP settings of the email account

## 2. Put in the real content

- [ ] Replace the contact details (README: Replace the placeholders)
- [ ] Finish the privacy page text and delete its draft mark
- [ ] Optional: add your own photos (README: Add your own photos)
- [ ] Add the reviews, or leave the list empty (README: Add real reviews)
- [ ] Read every page aloud once. Everything on it must be true
- [ ] Run `npm run check:content`. It must say "No placeholders left."
- [ ] Run `npm run lint`, `npm run typecheck` and `npm test`, then commit

## 3. Try it by hand

- [ ] Look at the site on a real iPhone in Safari and on a real Android phone in Chrome
- [ ] Fill in the form with a screen reader: VoiceOver on iPhone, and NVDA on Windows
- [ ] On a Mac or iPhone, check that the header and the form panel blur what is behind them

## 4. Go live, still hidden from Google

- [ ] Point the domain at the server, and install Docker, Git and Caddy (README: Put it on a server)
- [ ] Copy the site and fill in `.env`. Leave `SITE_INDEXABLE=false`
- [ ] Start the site and check that `docker compose ps` says "healthy"
- [ ] Turn on HTTPS and open `https://your-domain.com`. `http://` and `www` should lead there too
- [ ] Keep a copy of `.env` in a password manager, not in git or email

## 5. Check the live site

- [ ] Press Call and WhatsApp on a phone. Both must reach the business
- [ ] Open the map on the contact page. It must show the right place
- [ ] Send one test request and find it in the inbox, not in spam (README: Set up email)
- [ ] Check the request limit (README: Check the request limit)
- [ ] Practise going back: do the `docker tag` line from "Update the site", then "Go back to the previous version"

## 6. Open it to Google

- [ ] Set `SITE_INDEXABLE=true` and rebuild (README: Turn on Google indexing)
- [ ] Check that `robots.txt` shows the sitemap line
- [ ] Submit the sitemap in Google Search Console
- [ ] Put the website address on the Google listing

## 7. Final test

- [ ] On a phone with Wi-Fi off, open `https://your-domain.com`, answer the picker, fill in the form with your own number and press "Send request"
- [ ] The page says "Your request has been sent"
- [ ] The email is in the **real inbox** with every detail correct, and "Call the customer" rings your own phone

Only when that last email has arrived is the site launched.
