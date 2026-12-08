# Deploy to Vercel (free plan)

You create two Vercel projects from the same GitHub repository:

- **API**, with root directory `backend`
- **portal**, with root directory `frontend`

## 1. Push to GitHub

Create an **empty** repository on github.com, with no README or license. Then run:

```powershell
git remote add origin https://github.com/YOUR-USER/YOUR-REPO.git
git push -u origin main
```

## 2. API project

1. In Vercel, go to **Add New → Project** and import the repository.
2. Set **Root Directory** to `backend` and **Framework Preset** to `Other`. Don't deploy yet.
3. Open the project's **Storage** tab:
   - **Create Database → Neon** (free). Connect it to the project. This adds `DATABASE_URL` and `DATABASE_URL_UNPOOLED`.
   - **Create → Blob** (free). Connect it to the project. This adds `BLOB_READ_WRITE_TOKEN`.
4. Under **Settings → Environment Variables**, add these variables:

| Name | Value |
|---|---|
| `ENCRYPTION_KEY` | 64 hex characters. Generate one with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `ADMIN_EMAIL` | Your login email |
| `ADMIN_PASSWORD` | A strong password, at least 8 characters |
| `CHAT_PROVIDER` | `gemini` |
| `GEMINI_API_KEY` | Your key from aistudio.google.com |
| `GEMINI_MODEL` | `gemini-3.5-flash-lite` |
| `OPENAI_API_KEY` | Optional; only needed for images, videos and training |
| `SESSION_TTL_MINUTES` | `60` |
| `FRONTEND_ORIGIN` | Fill in after step 3, for example `https://your-portal.vercel.app` |
| `PUBLIC_API_URL` | This project's own URL, for example `https://your-api.vercel.app` |

5. **Deploy.** The build runs the database migrations and creates the admin account.
6. Open `https://your-api.vercel.app/api/health`. It should show `{"ok":true}`.

## 3. Portal project

1. Go to **Add New → Project** and import the **same** repository again.
2. Set **Root Directory** to `frontend`. Vercel detects the Next.js preset.
3. Add the environment variable `API_URL` = `https://your-api.vercel.app`.
4. **Deploy.**

## 4. Connect the two

1. In the **API** project, set `FRONTEND_ORIGIN` to the portal URL, for example `https://your-portal.vercel.app`, with no trailing slash.
2. Redeploy the API: **Deployments → ⋯ → Redeploy**.
3. Open the portal URL and sign in with `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
4. Under **Stores**, connect your store and click **Sync products**. The database is new, so this has to be done again.
5. Under **Chatbot**, turn the bot on and copy the new embed code. Replace the old line in Shopify's `theme.liquid`.

## Later changes

`git push` redeploys both projects automatically. You can stop cloudflared; the store now talks to Vercel directly.

## Local development

Local development now uses Postgres. In Vercel, go to **Storage → Neon → .env.local** and copy `DATABASE_URL` and `DATABASE_URL_UNPOOLED` into `backend\.env`. Then run:

```powershell
npm run setup
npm run dev
```

Free-plan limits: Vercel Hobby is for non-commercial use, Neon free has about 0.5 GB, and Blob free storage is small. Upgrade when the store goes live.
