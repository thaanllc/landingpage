/**
 * Thaan Charcoal — Post-purchase automation
 * -----------------------------------------
 * When a Grill Bundle (Black or Orange) is purchased, this Cloudflare Worker
 * automatically adds a Grill Carrying Bag to the order as a separate line item
 * and discounts it 100% (to $0), because the bag is already included in the
 * bundle price. The bag then lives on its own fulfillable line, so you can
 * fulfill the grill now and the bag later.
 *
 * Trigger:  Shopify webhook  ->  topic "orders/paid"
 * Action:   orderEditBegin -> orderEditAddVariant -> orderEditAddLineItemDiscount
 *           -> orderEditCommit  (+ tag the order so we never double-add)
 *
 * All store-specific values are baked into CONFIG below. Secrets come from
 * environment bindings (see wrangler.toml / README.md):
 *   SHOPIFY_CLIENT_ID / SHOPIFY_CLIENT_SECRET — the Dev Dashboard app's
 *       credentials. The Worker exchanges them for a short-lived Admin API
 *       token via the OAuth client-credentials grant (Dev Dashboard apps do
 *       not issue a static shpat_ token; they mint one per ~24h).
 *   SHOPIFY_WEBHOOK_SECRET — signing secret used to verify inbound webhooks.
 *   SHOPIFY_STORE — the *.myshopify.com admin domain (plain var, not secret).
 */

// ---------------------------------------------------------------------------
// CONFIG — the only things you'd change if products/SKUs change
// ---------------------------------------------------------------------------
const CONFIG = {
  // Admin API version. Bump to the latest stable version shown in your custom
  // app's API credentials page when you want to upgrade.
  apiVersion: "2025-10",

  // The bundle variant SKUs that should trigger the automation.
  // These are the "Grill + Bag + Charcoal" variants of The Thaan Grill.
  triggerSkus: ["GR18BK_BNDL", "GR18OR_BNDL"],

  // The Carrying Bag variant to add (gid form).
  bagVariantGid: "gid://shopify/ProductVariant/47596087574715", // SKU GRBAG
  bagSku: "GRBAG",

  // 100% off => $0. The bag is already paid for inside the bundle price.
  discountPercent: 100,
  discountDescription: "Included in Grill Bundle",

  // Idempotency tag written to the order after we add the bag.
  processedTag: "bag-auto-added",

  // Add one bag per bundle unit (true) or exactly one bag regardless of how
  // many bundles are on the order (false).
  oneBagPerBundle: true,
};

// ---------------------------------------------------------------------------
// Worker entrypoint
// ---------------------------------------------------------------------------
export default {
  async fetch(request, env) {
    // Simple health check for GET so you can confirm the Worker is live.
    if (request.method === "GET") {
      return new Response("Thaan bundle-bag automation is running.\n", {
        status: 200,
      });
    }

    if (request.method !== "POST") {
      return new Response("Method Not Allowed", { status: 405 });
    }

    // Read the raw body BEFORE parsing — HMAC is computed over raw bytes.
    const rawBody = await request.text();

    // 1) Verify the webhook really came from Shopify.
    const hmacHeader = request.headers.get("X-Shopify-Hmac-Sha256") || "";
    const verified = await verifyShopifyHmac(
      env.SHOPIFY_WEBHOOK_SECRET,
      rawBody,
      hmacHeader
    );
    if (!verified) {
      // 401 => Shopify will NOT keep retrying an unauthorized call.
      return new Response("Invalid HMAC", { status: 401 });
    }

    let order;
    try {
      order = JSON.parse(rawBody);
    } catch {
      return new Response("Bad JSON", { status: 400 });
    }

    try {
      const result = await handleOrder(order, env);
      // Always 200 for handled outcomes so Shopify doesn't retry a success.
      return new Response(JSON.stringify(result), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    } catch (err) {
      // Transient failure (network / GraphQL transport). Return 500 so Shopify
      // retries the webhook later.
      console.error("Order edit failed:", err && err.stack ? err.stack : err);
      return new Response("Temporary error, please retry", { status: 500 });
    }
  },
};

// ---------------------------------------------------------------------------
// Core logic
// ---------------------------------------------------------------------------
async function handleOrder(order, env) {
  const lineItems = Array.isArray(order.line_items) ? order.line_items : [];

  // How many bundle units are on this order?
  const bundleQty = lineItems
    .filter((li) => CONFIG.triggerSkus.includes(li.sku))
    .reduce((sum, li) => sum + (li.quantity || 0), 0);

  if (bundleQty === 0) {
    return { skipped: "no_bundle_on_order" };
  }

  // Idempotency guard #1 — already tagged as processed.
  const tags = normalizeTags(order.tags);
  if (tags.includes(CONFIG.processedTag.toLowerCase())) {
    return { skipped: "already_tagged" };
  }

  // Idempotency guard #2 — the bag is already on the order.
  if (lineItems.some((li) => li.sku === CONFIG.bagSku)) {
    return { skipped: "bag_already_present" };
  }

  const orderGid = `gid://shopify/Order/${order.id}`;
  const quantity = CONFIG.oneBagPerBundle ? bundleQty : 1;

  // 2) Begin an order edit — returns a "calculated" working copy of the order.
  const begin = await shopifyGraphQL(env, ORDER_EDIT_BEGIN, { id: orderGid });
  throwOnUserErrors("orderEditBegin", begin.orderEditBegin.userErrors);
  const calculatedOrderId = begin.orderEditBegin.calculatedOrder.id;

  // 3) Add the Carrying Bag to the working copy.
  const add = await shopifyGraphQL(env, ORDER_EDIT_ADD_VARIANT, {
    id: calculatedOrderId,
    variantId: CONFIG.bagVariantGid,
    quantity,
  });
  throwOnUserErrors("orderEditAddVariant", add.orderEditAddVariant.userErrors);
  const calculatedLineItemId =
    add.orderEditAddVariant.calculatedLineItem.id;

  // 4) Discount that new line 100% => $0 (bag is already in the bundle price).
  const discount = await shopifyGraphQL(env, ORDER_EDIT_ADD_DISCOUNT, {
    id: calculatedOrderId,
    lineItemId: calculatedLineItemId,
    discount: {
      percentValue: CONFIG.discountPercent,
      description: CONFIG.discountDescription,
    },
  });
  throwOnUserErrors(
    "orderEditAddLineItemDiscount",
    discount.orderEditAddLineItemDiscount.userErrors
  );

  // 5) Commit the edit. notifyCustomer:false — the total is unchanged ($0 add),
  //    no need to email the customer about it.
  const commit = await shopifyGraphQL(env, ORDER_EDIT_COMMIT, {
    id: calculatedOrderId,
  });
  throwOnUserErrors("orderEditCommit", commit.orderEditCommit.userErrors);

  // 6) Tag the order so this order is never processed twice.
  const tagRes = await shopifyGraphQL(env, TAGS_ADD, {
    id: orderGid,
    tags: [CONFIG.processedTag],
  });
  throwOnUserErrors("tagsAdd", tagRes.tagsAdd.userErrors);

  return {
    ok: true,
    order: orderGid,
    bagsAdded: quantity,
    committedOrder: commit.orderEditCommit.order.id,
  };
}

// ---------------------------------------------------------------------------
// Admin API access token (Dev Dashboard client-credentials grant)
// ---------------------------------------------------------------------------
// Dev Dashboard apps do not expose a static Admin API token — they mint a
// short-lived one (~24h) by POSTing client_id + client_secret to the store's
// OAuth token endpoint. We cache it in the isolate and refresh a minute before
// it expires, so a burst of orders doesn't hit the token endpoint every time.
let cachedToken = null; // { token: string, expiresAt: number (epoch ms) }

async function getAccessToken(env) {
  const now = Date.now();
  if (cachedToken && cachedToken.expiresAt > now + 60_000) {
    return cachedToken.token;
  }

  const url = `https://${env.SHOPIFY_STORE}/admin/oauth/access_token`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      client_id: env.SHOPIFY_CLIENT_ID,
      client_secret: env.SHOPIFY_CLIENT_SECRET,
      grant_type: "client_credentials",
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Token request HTTP ${res.status}: ${body}`);
  }

  const json = await res.json();
  if (!json.access_token) {
    throw new Error(`Token response missing access_token: ${JSON.stringify(json)}`);
  }

  const ttlMs = (Number(json.expires_in) || 3600) * 1000;
  cachedToken = { token: json.access_token, expiresAt: now + ttlMs };
  return cachedToken.token;
}

// ---------------------------------------------------------------------------
// Shopify Admin GraphQL helper
// ---------------------------------------------------------------------------
async function shopifyGraphQL(env, query, variables) {
  const token = await getAccessToken(env);
  const url = `https://${env.SHOPIFY_STORE}/admin/api/${CONFIG.apiVersion}/graphql.json`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "X-Shopify-Access-Token": token,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Admin API HTTP ${res.status}: ${body}`);
  }

  const json = await res.json();
  if (json.errors) {
    throw new Error(`GraphQL errors: ${JSON.stringify(json.errors)}`);
  }
  return json.data;
}

// userErrors are business-logic problems (e.g. invalid variant). These won't
// succeed on retry, so we surface them clearly. handleOrder's caller turns a
// throw into a 500; if you'd rather NOT retry on userErrors, log + return
// instead. For now they throw so you notice them in the Worker logs.
function throwOnUserErrors(op, userErrors) {
  if (userErrors && userErrors.length) {
    throw new Error(`${op} userErrors: ${JSON.stringify(userErrors)}`);
  }
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function normalizeTags(tags) {
  // Webhook payload sends tags as a comma-separated string.
  if (!tags) return [];
  if (Array.isArray(tags)) return tags.map((t) => String(t).trim().toLowerCase());
  return String(tags)
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);
}

async function verifyShopifyHmac(secret, rawBody, hmacHeaderBase64) {
  if (!secret || !hmacHeaderBase64) return false;
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"]
  );

  let signatureBytes;
  try {
    signatureBytes = base64ToBytes(hmacHeaderBase64);
  } catch {
    return false;
  }

  // crypto.subtle.verify is a constant-time comparison of the signature.
  return crypto.subtle.verify("HMAC", key, signatureBytes, enc.encode(rawBody));
}

function base64ToBytes(b64) {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

// ---------------------------------------------------------------------------
// GraphQL operations (validated against the Shopify Admin schema)
// ---------------------------------------------------------------------------
const ORDER_EDIT_BEGIN = `
  mutation Begin($id: ID!) {
    orderEditBegin(id: $id) {
      calculatedOrder { id }
      userErrors { field message }
    }
  }`;

const ORDER_EDIT_ADD_VARIANT = `
  mutation AddVariant($id: ID!, $variantId: ID!, $quantity: Int!) {
    orderEditAddVariant(id: $id, variantId: $variantId, quantity: $quantity, allowDuplicates: true) {
      calculatedLineItem { id }
      calculatedOrder { id }
      userErrors { field message }
    }
  }`;

const ORDER_EDIT_ADD_DISCOUNT = `
  mutation AddDiscount($id: ID!, $lineItemId: ID!, $discount: OrderEditAppliedDiscountInput!) {
    orderEditAddLineItemDiscount(id: $id, lineItemId: $lineItemId, discount: $discount) {
      calculatedLineItem { id }
      calculatedOrder { id }
      userErrors { field message }
    }
  }`;

const ORDER_EDIT_COMMIT = `
  mutation Commit($id: ID!) {
    orderEditCommit(id: $id, notifyCustomer: false, staffNote: "Carrying bag auto-added from Grill Bundle") {
      order { id }
      userErrors { field message }
    }
  }`;

const TAGS_ADD = `
  mutation Tag($id: ID!, $tags: [String!]!) {
    tagsAdd(id: $id, tags: $tags) {
      userErrors { field message }
    }
  }`;
