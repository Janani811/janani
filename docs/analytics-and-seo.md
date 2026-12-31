# SEO and analytics setup

The website side is done. This guide covers the parts done in Google's consoles. It follows the CraftedSoft setup, but
use a **new** container, property and Search Console entry here: sharing CraftedSoft's IDs would mix the two sites' numbers.

## 1. What the site already does

| Item | Where |
|---|---|
| Title, description, canonical, robots, Open Graph and Twitter tags | `src/app/layout.tsx` |
| JSON-LD (WebSite, ProfilePage, Person) | `src/app/page.tsx` |
| `sitemap.xml` (with all pictures), `robots.txt` | `src/app/sitemap.ts`, `src/app/robots.ts` |
| Search Console tag, Tag Manager ID | `src/lib/site.ts` |
| Tag Manager and click events | `src/components/Analytics.tsx`, `src/lib/track.ts` |

Tag Manager loads only at the address in `SITE_URL`, so local work and Netlify previews are never counted.
The blog page is `noindex` and left out of the sitemap until the first post is ready.

## 2. Google Search Console

1. Add a **URL prefix** property for `https://janani-portfolio.netlify.app`.
2. Choose **HTML tag**, copy the `content` value into `GOOGLE_SITE_VERIFICATION`, deploy, then press **Verify**.
   Keep the tag afterwards; removing it un-verifies the property.
3. Submit `sitemap.xml` under **Sitemaps**.
4. Use **URL Inspection** on the home page and request indexing.

## 3. Google Analytics (GA4)

Create a property with a **Web** data stream for the same address and note its `G-` Measurement ID.
It goes into Tag Manager in the next step, never into the site's code; both would count every visit twice.

## 4. Google Tag Manager

Create a **Web** container, put its `GTM-` ID in `GOOGLE_TAG_MANAGER_ID`, and deploy. Then, in the container:

Steps 1, 3 and 4 can be done in one go: Admin → **Import Container**, choose `tag-manager-click-tracking.json` from this
folder, the existing workspace, and **Merge** (never Overwrite, which removes the Google tag).

1. **Variables** (Data Layer Variable, version 2): `page_type`, `button_location`, `link_type`, `project_name`,
   `art_title`, `art_medium`.
2. **Tag "Google tag"**: Tag ID = the `G-` ID, trigger *Initialization - All Pages*, configuration parameter
   `page_type` = `{{page_type}}`. Create only one of these. It sends the page views.
3. **Trigger** (Custom Event, use regex matching): `^(click_email|click_project|click_social|click_resume|view_art)$`
4. **Tag "GA4 Event"**: Measurement ID = the `G-` ID, event name `{{Event}}`, the trigger above, and one event
   parameter for each variable.
5. Test with **Preview** on the live site, then **Submit** to publish. Nothing is recorded until it is published.

| Event | When | Parameters |
|---|---|---|
| `click_email` | the email address is clicked | button_location, link_type |
| `click_project` | a project's site or code link is clicked | project_name, link_type, button_location |
| `click_social` | LinkedIn, GitHub or X is clicked | link_type, button_location |
| `click_resume` | the Resume button is clicked (once there is one) | link_type, button_location |
| `view_art` | a picture is opened large from the album | art_title, art_medium, button_location |

Every event also carries `page_type` (`home` or `blog`).

## 5. In Google Analytics afterwards

- Admin → **Custom definitions**: add event-scoped dimensions for the parameters above.
- Admin → **Key events**: mark `click_email`.
- Admin → **Product links**: link Search Console.

## 6. Cookies

There is no cookie banner. In the EU, EEA, UK and Switzerland analytics runs without cookies, so numbers from there
are less complete. Microsoft Clarity can be added as a tag in Tag Manager later, but it needs consent from visitors in
those countries, so add a banner first.
