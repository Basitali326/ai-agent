# Shopify AI Admin Portal

A standalone admin portal for managing several Shopify stores. It can:

- generate product images (OpenAI `gpt-image-1`) and videos (OpenAI Sora)
- fine-tune a Q&A model
- publish approved media to Shopify products

The backend is Node (Express + Prisma + SQLite) and the frontend is Next.js. There is only one role, super admin, and there is no signup.

## Deploy

See [DEPLOY.md](DEPLOY.md) to deploy on Vercel for free, with Neon Postgres and Vercel Blob.

## Run locally

Requires Node 22 or newer.

```powershell
npm install
copy backend\.env.example backend\.env
copy frontend\.env.example frontend\.env.local
```

In `backend\.env`, set:

- `ENCRYPTION_KEY`: 64 hex characters, for example from `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
- `ADMIN_EMAIL` and `ADMIN_PASSWORD`: at least 8 characters
- `OPENAI_API_KEY`

```powershell
npm run setup
npm run dev
```

`npm run setup` creates the database tables in Neon Postgres (set `DATABASE_URL` and `DATABASE_URL_UNPOOLED` first) and seeds the admin. Open http://localhost:3000. The API runs on port 4000, and Next proxies `/api` to it.

To change the admin password, edit `ADMIN_PASSWORD`, then run `npm run seed -w backend`. This also signs out every session.

## Connect a Shopify store

**New app (Dev Dashboard):**

1. Go to https://dev.shopify.com/dashboard/ → **Apps → Create app**.
2. Create a version with the scopes `read_products,write_products,write_files`, then **Release** it.
3. **Install app** on the store. The store must be in the same organization as the app.
4. Under **Settings**, copy the **Client ID** and **Client secret**.
5. In the portal, go to **Stores**, choose **Client ID + secret**, and enter the shop domain and both values.

The portal gets the 24-hour access token itself and renews it before it expires.

**Older custom app** (created in the store admin before 2026): choose **Admin API token** and paste the `shpat_…` token.

Secrets and tokens are encrypted at rest (AES-256-GCM). After connecting, click **Sync** to pull the products.

## Workflow

1. Generate media in **Images** or **Videos**. Videos poll until they are ready.
2. Review new items in **Approvals**:
   - **Approve** uploads the item to the product's media in Shopify, so it shows on the storefront.
   - **Unpublish** removes it from Shopify again.
3. In **Training**, add at least 10 Q&A examples, then start a fine-tune job. When the job succeeds, activate the model and test it.

## Chatbot

The **Chatbot** page has settings for each store and a live preview that uses the same engine as the storefront. The bot answers from:

- the product the shopper is viewing
- a catalog search, shown as product cards
- your approved images and videos
- your Training Q&A
- the store instructions

`CHAT_PROVIDER` picks the AI: `gemini` (free tier, good for testing: `GEMINI_API_KEY` from aistudio.google.com, model `GEMINI_MODEL`, default `gemini-3.5-flash-lite`), `claude` or `openai`. With `claude`, replies come from Claude (`CLAUDE_MODEL`, default `claude-opus-5-5`, at effort `CLAUDE_EFFORT=low` for quick answers) using `ANTHROPIC_API_KEY`. To use OpenAI instead, set `CHAT_PROVIDER=openai`; it then uses the active fine-tuned model if there is one, otherwise `OPENAI_CHAT_MODEL`. Images, videos and fine-tuning always use OpenAI.

To put it on a store:

1. Set `PUBLIC_API_URL` in `backend/.env` to an address the store can reach (the Azure URL or a tunnel).
2. Turn the bot on.
3. Paste the embed snippet into `theme.liquid`.

Only the store's own domains may call the bot. `https://<shop>.myshopify.com` is always allowed; add custom domains under **Store domains**.

**Conversations** logs real shopper chats. You can rate replies and add them to Training.

## Sessions

Sessions are server-side and stored in SQLite. The `sid` cookie is httpOnly. A session's lifetime is `SESSION_TTL_MINUTES`, and it is renewed while the admin is active.

When a session expires, the API returns 401 and the UI sends the admin to `/login?expired=1`. The UI also checks the session every 60 seconds and whenever the window regains focus.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Runs the API and the web app together |
| `npm run build` | Builds both |
| `npm run typecheck` | Type-checks both |
| `npm run setup` | Runs database migrations and seeds the admin |
