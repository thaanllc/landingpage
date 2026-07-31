# Thaan — Post-Purchase Bundle → Free Carrying Bag Automation

When a customer buys a **Grill + Bag + Charcoal bundle** (Black `GR18BK_BNDL` or Orange `GR18OR_BNDL`),
this automation automatically adds a **Grill Carrying Bag** (`GRBAG`) to the order as its
own line item and discounts it **100% ($0)** — because the bag is already included in the
bundle price.

**Why:** it puts the bag on a **separate, fulfillable line**, so you can fulfill the grill
now and fulfill the bag later, without changing the order total ($549 stays $549).

It runs as a tiny Cloudflare Worker triggered by Shopify's `orders/paid` webhook. Free to
run (Cloudflare's free tier is far more than enough).

```
Order paid ──▶ Worker ──▶ orderEditBegin ─▶ add GRBAG ─▶ discount 100% ─▶ commit ─▶ tag order
```

---

## What you need

- Access to your Shopify admin (to create a custom app + a webhook)
- A free [Cloudflare](https://dash.cloudflare.com/sign-up) account
- Node.js installed locally (to run the one deploy command)

Total setup time: ~15 minutes. You only do this once.

---

## Step 1 — Create the app in the Shopify Dev Dashboard (gets the API credentials)

> Since **January 1, 2026** you can no longer create custom apps inside the Shopify admin.
> New apps are created in the **Dev Dashboard** ([dev.shopify.com](https://dev.shopify.com)).
> This is an "API-only" app — no UI, no embedding, no app proxy — that just holds
> credentials for the Admin API.

1. **Dev Dashboard → Create app**, build with the Dev Dashboard (API-only). Name it e.g.
   `ADDBAG`. Turn **off** "Embed app in Shopify admin"; leave App URL / app proxy /
   legacy install flow blank/off.
2. In the app's **Configuration**, add these Admin API access scopes:
   - `write_orders`
   - `write_order_edits`
   - `read_products`

   (`read_orders` / `read_order_edits` aren't required — the Worker reads the order from
   the webhook payload, never by querying. Add them if you hit an access error.)
3. Choose **Custom distribution** for your store and install it on `your-store.myshopify.com`.
4. Open **Settings → Credentials** and copy the **Client ID** and **Secret**. These become
   `SHOPIFY_CLIENT_ID` and `SHOPIFY_CLIENT_SECRET`.

There is **no static `shpat_` token** to copy — Dev Dashboard apps mint a short-lived
(~24h) token via the OAuth client-credentials grant. The Worker does this exchange itself
on demand, so you only ever store the Client ID and Secret.

## Step 2 — Note your store domain

Your `*.myshopify.com` domain (e.g. `thaan-charcoal.myshopify.com`) — find it under
**Settings → Domains**. This becomes `SHOPIFY_STORE`. Put it in `wrangler.toml` (the
`[vars]` block), replacing `your-store.myshopify.com`.

> Use the `.myshopify.com` domain here, **not** `thaancharcoal.com`.

## Step 3 — Deploy the Worker to Cloudflare

From this folder:

```bash
npm install
npx wrangler login          # opens a browser to authorize Cloudflare
npx wrangler deploy         # deploys the Worker, prints its public URL
```

Copy the URL it prints, e.g. `https://thaan-bundle-bag-automation.<you>.workers.dev`.

Then set the secrets (they are encrypted, never stored in git):

```bash
npx wrangler secret put SHOPIFY_CLIENT_ID
# paste the Client ID from Step 1

npx wrangler secret put SHOPIFY_CLIENT_SECRET
# paste the Secret from Step 1

npx wrangler secret put SHOPIFY_WEBHOOK_SECRET
# paste the signing secret from Step 4 (do Step 4 first to get it)
```

Re-run `npx wrangler deploy` after setting secrets if you set them after the first deploy.

Confirm it's live: open the Worker URL in a browser — you should see
`Thaan bundle-bag automation is running.`

## Step 4 — Create the webhook in Shopify

1. Shopify admin → **Settings → Notifications → Webhooks** (scroll to the bottom).
2. Click **Create webhook**:
   - **Event:** `Order payment` (topic `orders/paid`)
   - **Format:** JSON
   - **URL:** your Worker URL from Step 3
   - **API version:** latest stable
3. Save. At the bottom of the Webhooks section Shopify shows a
   **signing secret** (`All your webhooks will be signed with …`). Copy it — this is
   `SHOPIFY_WEBHOOK_SECRET` for Step 3.

> If you set the secret after your first deploy, run `npx wrangler deploy` once more so the
> Worker picks it up.

## Step 5 — Test

1. Place a **test order** containing a Grill Bundle (use Shopify's Bogus Gateway or a real
   $0.01 order you refund).
2. Within a few seconds the order should show **two lines**: the Grill Bundle ($549) and
   **Grill Carrying Bag — $0.00**, and the order gets tagged `bag-auto-added`.
3. Fulfill the grill line now; leave the bag line unfulfilled to ship later.

Watch live logs while testing:

```bash
npx wrangler tail
```

---

## How it behaves (defaults)

All configurable at the top of `worker.js` in the `CONFIG` block:

| Behavior | Default | Change in `CONFIG` |
|---|---|---|
| Trigger SKUs | `GR18BK_BNDL`, `GR18OR_BNDL` | `triggerSkus` |
| Bag added | `GRBAG` variant, $0 | `bagVariantGid` / `discountPercent` |
| Quantity | **1 bag per bundle unit** | `oneBagPerBundle` (set `false` for one bag total) |
| Runs twice? | No — order is tagged `bag-auto-added` and re-checked for an existing bag line | `processedTag` |
| Customer emailed about the edit? | No (`notifyCustomer: false`) | in `ORDER_EDIT_COMMIT` |

## Notes & gotchas

- **Inventory:** adding `GRBAG` decrements its inventory. `GRBAG` is on backorder
  (negative inventory / continue selling), so this simply tracks each outstanding bag you
  still owe — which is what you want. Make sure `GRBAG` is set to **continue selling when
  out of stock**.
- **Only fires on paid orders.** Draft/unpaid/abandoned checkouts are ignored.
- **Idempotent.** Editing an order fires `orders/updated`, not `orders/paid`, so this
  won't loop — and even if the same `orders/paid` is re-delivered, the tag + existing-bag
  checks prevent a double-add.
- **userErrors** (e.g. a bad variant id) are thrown so they show up in `wrangler tail`.
  The webhook returns `500` on those so Shopify retries; fix the cause and it will
  succeed on the next delivery/retry.
- If you ever change the bag product/variant, update `bagVariantGid` and `bagSku` and
  redeploy.

## Alternative host

The handler is a single standard `fetch` function. If you'd rather use Vercel/Netlify/AWS
Lambda instead of Cloudflare, the same `worker.js` logic ports directly — read the raw
request body, verify the HMAC, and run `handleOrder`.
