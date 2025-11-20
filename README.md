# Digital Resume & Project Showcase (Cloudflare Pages + Python Worker)

This repo is my digital resume plus a showcase of projects I've built. The frontend (React + Vite + TypeScript) tells
the story, and a Python Cloudflare Worker handles the contact form so recruiters/clients can reach me directly.
Everything runs on Cloudflare: Pages serves the site and a KV-backed Worker captures inbound messages.

## What you'll find

- **Resume-first homepage**: Hero, metrics, and a résumé download card.
- **Project highlights**: Cards fed by structured data, ready to swap in real media and links.
- **Contact flow**: Form posts to a Python Worker, with KV storage for inbound messages if you don't yet wire up email.

## Stack

- **Frontend**: React + TypeScript, hand-crafted styling, dynamic project data, resume download card, and a contact form.
- **Backend**: Cloudflare Python Worker (beta runtime) using Pydantic for validation and Workers KV for persistence.
- **Infra**: Cloudflare Pages for static hosting and Cloudflare Workers (with KV binding) for the API.

## Project structure

```
PORTFOLIO/
├── frontend/        # React application (Vite)
│   ├── public/
│   └── src/
└── backend/         # Python Worker source + wrangler config
```

## Frontend setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The Vite dev server listens on <http://localhost:4321>. Update `vite.config.ts` if you need a different local port.

Update `.env`:

```ini
VITE_CONTACT_ENDPOINT=http://localhost:8787/contact
VITE_RESUME_URL=/resume.pdf  # or https://cdn.yourdomain.com/resume.pdf
```

When you add your real videos/images, replace the placeholder assets in `public/media/` and update
`src/data/projects.ts` copy/links.

### Production build

```bash
npm run build
```

The output lives in `frontend/dist/` and is what Cloudflare Pages should deploy (`npm run build` build command,
`dist` as the output folder).

> Vite 7 currently expects Node.js 20.19+. The scaffold works on Node 20.11 with a warning, but upgrading Node is
> recommended for CI/CD.

## Backend (Python Worker)

The Worker is in open beta, so Cloudflare recommends the `uv` + `pywrangler` tooling:

```bash
cd backend
uv init                         # only if you have not already bootstrapped uv in this repo
uv tool install workers-py
uv sync
```

Create/update `wrangler.toml`:

```toml
name = "portfolio-contact-worker"
main = "src/entry.py"
compatibility_flags = ["python_workers"]
compatibility_date = "2025-01-30"

[vars]
ALLOWED_ORIGINS = "https://portfolio.pages.dev,https://yourdomain.com"

[[kv_namespaces]]
binding = "CONTACT_MESSAGES"
id = "<kv namespace id>"
preview_id = "<kv preview namespace id>"
```

Provision the KV namespace and deploy:

```bash
wrangler kv:namespace create CONTACT_MESSAGES
wrangler kv:namespace create CONTACT_MESSAGES --preview
uv run pywrangler dev      # local
uv run pywrangler deploy   # production
```

The Worker accepts `POST /contact` with `{ name, email, company?, message }` JSON and stores each submission in
`CONTACT_MESSAGES`. Update `_persist_submission` inside `backend/src/entry.py` if you want to forward messages to email
or Slack instead.

## Cloudflare deployment flow

1. **Deploy frontend on Pages**
   - Project root: `frontend`
   - Build command: `npm install && npm run build`
   - Output directory: `dist`
   - Environment variables: set `VITE_CONTACT_ENDPOINT` to the production Worker route and `VITE_RESUME_URL` to your
     hosted resume (or keep `/resume.pdf` and upload the file through Pages).
2. **Deploy Worker**
   - Run `uv run pywrangler deploy` from `backend/` after configuring KV + vars.
   - Note the public URL, e.g. `https://portfolio-contact-worker.your-handle.workers.dev/contact`.
3. **Hook them up**
   - Update Pages env var `VITE_CONTACT_ENDPOINT` with that URL.
   - Add your production domain(s) to `ALLOWED_ORIGINS` in `backend/wrangler.toml` to satisfy CORS.
   - If you bind the Worker to the same domain via Cloudflare routes, you can instead point the endpoint to
     `/contact` and keep the allowed origin to that domain only.

## Customization checklist

- Replace placeholder text/media in `frontend/src/data/projects.ts`.
- Drop your actual `.mp4`, `.gif`, and `.png` files into `frontend/public/media/` (or host them on a CDN and update the
  URLs).
- Add your résumé PDF to `frontend/public/resume.pdf` or set `VITE_RESUME_URL` to an external link.
- Update footer + hero metrics to match your story.
- Extend the Python worker with spam filtering, email notifications, or queue integrations as needed.
