# Website leads into GoHighLevel

Every form on the new site (main site and the office sites /sacramento/, /walnut-creek/, /bay-area/, /san-jose/,
/stockton/, /reno/, /phoenix/) posts to `/api/lead/`, which sends one JSON request to a GoHighLevel **Inbound
Webhook** workflow. Code: `public/wp/js/tracking.js` (collects the visit), `public/wp/js/app.js` `initForms` (sends
it with the form), `lib/leadPayload.ts` (builds what GHL gets), `app/api/lead/route.js` (sends it).

## 1. Connect it (one time)

1. In GoHighLevel: **Automation → Workflows → Create workflow → Start from scratch**. Name it "Website leads (new site)".
2. Trigger: **Inbound Webhook**. Copy the webhook URL it shows.
3. In Vercel: project **imkat-homes-website → Settings → Environment Variables → Add**: name `LEAD_WEBHOOK_URL`, value
   the URL, environments Production and Preview. Redeploy (Deployments → ⋯ → Redeploy).
   An office in its own GHL sub-account gets its own variable instead: `LEAD_WEBHOOK_URL_PHOENIX`, `LEAD_WEBHOOK_URL_RENO`,
   `LEAD_WEBHOOK_URL_WALNUT_CREEK`, `LEAD_WEBHOOK_URL_BAY_AREA`, `LEAD_WEBHOOK_URL_SAN_JOSE`, `LEAD_WEBHOOK_URL_STOCKTON`,
   `LEAD_WEBHOOK_URL_SACRAMENTO`. Offices without one use `LEAD_WEBHOOK_URL`.
4. Send a test lead from any form on the site, then in the trigger click **Fetch sample requests** and pick it, so the
   fields below can be mapped.

Until step 3 is done, forms on the new site show "An error occurred. Please call…" (no lead is lost silently).
To see exactly what GHL would get without sending anything, post a form to `/api/lead/?dry=1`.

## 2. Custom contact fields to create

**Settings → Custom Fields → Add field** (type "Single line" unless noted), folder "Website attribution":

| Field | Webhook key | What it holds |
|---|---|---|
| Office | `office_name` | Main site, Sacramento, Walnut Creek, Bay Area, San Jose, Stockton, Reno, Phoenix |
| Website | `website` | imkatconstruction.com or imkatconstruction.com/phoenix … |
| Form | `form_name` | Which form (Get an Estimate, Contact Us Form, Reserve Your Spot …) |
| Lead page | `page_url` | The page the form was sent from |
| Previous page | `previous_page` | The page they were on before it (inside the site) |
| Landing page | `landing_page` | First page of the visit that brought them |
| Referrer | `referrer` | The outside site that sent them (google.com, facebook.com …) |
| Lead channel | `lead_source` | Plain words: Paid search (Google Ads), Paid social (Meta), Organic search, AI assistant, Direct … |
| UTM source / medium / campaign / term / content | `utm_source` … `utm_content` | From the ad link |
| GCLID | `gclid` | Google Ads click (for offline conversions) |
| FBCLID | `fbclid` | Meta ad click |
| First channel | `first_source` | How they found IMKAT the very first time |
| First UTM source / medium / campaign | `first_utm_source` … | First visit's campaign |
| First landing page | `first_landing_page` | |
| First visit date | `first_touch_date` | (Date) |
| ZIP | `zip_code` | Also goes to Postal Code |
| Form answers | `answers` | (Multi line) every other answer, "label: value" per line |

Other keys sent: `office` (short id: main, sacramento, walnut-creek, bay-area, san-jose, stockton, reno, phoenix),
`office_state`, `tags`, `message`, `event`, `page_title`, `pages_this_visit`, `gbraid`, `wbraid`, `msclkid`, `ttclid`,
`last_touch_date`, `fbc`, `fbp`, `ga_client_id`, `callrail_session`, `submitted_at`, `ip`, `user_agent`, and
`form_fields` (everything the form held, under its own names).

## 3. The workflow: create the contact, tag and route by office

1. **Create/Update Contact**: First Name `{{inboundWebhookRequest.first_name}}`, Last Name `…last_name`, Email
   `…email`, Phone `…phone`, Postal Code `…zip_code`, Source `{{inboundWebhookRequest.lead_source}}`, and each custom
   field above to its key.
2. **Add Tag**: `Website Lead`.
3. **If/Else** on `{{inboundWebhookRequest.office}}` with one branch per office:
   `sacramento`, `walnut-creek`, `bay-area`, `san-jose`, `stockton`, `reno`, `phoenix`, and `main` (the main site; it
   covers the Sacramento region and the Bay Area, so route it to whoever takes those leads, or branch again on ZIP).
   In each branch:
   - **Add Tag** `Office: Phoenix` (the office's name, exactly as in `office_name`)
   - **Create/Update Opportunity** in that office's pipeline, stage "New lead", name `{{contact.name}} – {{inboundWebhookRequest.form_name}}`
   - **Assign to User**: that office's rep
   - **Internal Notification** (optional): email or text the rep with `{{inboundWebhookRequest.page_url}}` and `…lead_source`
4. Save and **Publish**.

`tags` also carries `Website Lead, Office: <name>, Form: <form>, Channel: <channel>` as one text if you prefer a single
Add Tag step with custom values.

## 4. Tracking tags on the site

Same as the WordPress site (checked 2027-01-01, identical on every office site): Google Tag Manager `GTM-MLXFTQMZ`,
Google tag `GT-NFDFGSS6` (GA4 `G-BGH4L84NYQ`), Google Ads `AW-10801221166` with the call conversion
`42HzCO28-pQDEK6ctp4o` on (916) 702-7802, Meta pixel `1514673965980853`, CallRail company `222696699`, TVSquared
`TV-4554545445-1`, OpenAI ads pixel `9skiehPe9duwQPNQGuuiu6`, Ahrefs analytics. They load only on imkatconstruction.com
(add `?tracking=on` to a preview address to test). Not carried over: the "turnx" pixel (its collector is a WordPress
plugin at imkatconstruction.com/turnx/, gone once the site moves) and Trustindex (reviews are built into the new site).

After a form is sent the page pushes the dataLayer event `imkat_lead` (with `form`, `office`, `lead_id`), fires the
OpenAI `lead_created`, and then opens the thank-you page, as the WordPress forms did: `/event-thank-you/` for event
sign-ups, `/finance-thank-you/` for the finance form, `/brochure-thank-you/` for the brochures, and otherwise the
office's own page (`/phoenix/thank-you/`, `/reno/thank-you/` …) or `/thank-you/` on the main site. Tag Manager's
thank-you triggers count the Google Ads and Meta conversions there, so the page itself fires no Meta or GA4 lead event.
