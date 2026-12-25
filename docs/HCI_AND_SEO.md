# HCI principles and SEO in this site

## HCI

| Principle                      | Where it appears                                                                                                            |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| Visibility of system status    | Picker shows "Step 1 of 3". The form shows "Sending…", then sent or not confirmed. The menu underlines the current page     |
| Match with the real world      | The picker asks what the appliance is doing, not for a technical fault. Service pages use the same everyday words           |
| User control and freedom       | Back and Next in the picker keep the answers. Every value it fills in can be changed. Escape closes the menu                |
| Consistency                    | One action has one name everywhere: "Request a repair". Green always means WhatsApp                                         |
| Error prevention               | Service is already chosen on a service page. Double clicks send one email. The phone field accepts all common Saudi formats |
| Recognition rather than recall | Choices are buttons with photos, and lists. The picker's answers travel into the form                                       |
| Flexibility                    | Call, WhatsApp or form, on every page. The phone bar keeps all three in reach of the thumb                                  |
| Simple design                  | One main action per view. The map and WhatsApp load only when chosen                                                        |
| Help with errors               | Each error sits beside its field and says how to fix it. Focus moves to the first one. Nothing typed is lost                |
| Honest feedback                | "Sent" appears only after the mail server accepts the email. A preferred time is called a request, not an appointment       |
| Fitts's law                    | Every control is at least 44 pixels. The most common choice, AC, is the largest                                             |
| Hick's law                     | Two short questions with 3 to 5 answers each, instead of one long list                                                      |
| Accessibility (WCAG 2.2 AA)    | Keyboard use, visible focus, skip link, contrast, 320 pixel width, 200% zoom, reduced motion and reduced transparency       |

## SEO

| Item                             | Where it appears                                                                                                               |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Unique title and description     | Every page. Texts are in `src/content/`, put together in `src/lib/page-metadata.ts`                                            |
| Canonical address                | Every page, from `SITE_URL`                                                                                                    |
| Social image                     | One per page, drawn by `src/app/social/[name]/route.tsx`                                                                       |
| One H1                           | Every page. Checked by `e2e/pages.spec.ts`                                                                                     |
| A page for each service          | `/services/...`, each with its own content and questions                                                                       |
| Local relevance                  | Jeddah and the three areas in titles, descriptions, `/areas` and the structured data                                           |
| Structured data                  | Business, service and breadcrumbs in `src/lib/structured-data.ts`. Placeholders and ratings are left out                       |
| Sitemap and robots.txt           | `src/app/sitemap.ts` and `src/app/robots.ts`                                                                                   |
| Breadcrumbs and internal links   | Under the header, in related services and in the footer                                                                        |
| Speed                            | Pages drawn on the server, fonts from the site itself, fixed image sizes, photos below the fold load late, map only on request |
| Real 404                         | Unknown addresses answer with status 404 and useful links                                                                      |
| Protection against early listing | `noindex` until `SITE_INDEXABLE=true`, and the build refuses that while placeholders remain                                    |
