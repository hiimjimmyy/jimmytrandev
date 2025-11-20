# Cloudflare Python Worker

This Worker receives POST requests from the portfolio contact form and persists them to a KV namespace. It is written in
pure Python using the Workers beta runtime.

## Requirements

- [uv](https://docs.astral.sh/uv/) for dependency management (fast replacement for pip)
- Node.js 20+ so `pywrangler`/`wrangler` can run
- Cloudflare account with Workers + KV access

## Installation

```bash
cd backend
uv init  # if you have not already bootstrapped uv in this repo
uv tool install workers-py
uv sync
```

`uv sync` installs the dependencies listed in `pyproject.toml` inside a `.venv` folder.

## Local development

```bash
cd backend
uv run pywrangler dev
```

`pywrangler` spins up the Worker on <http://localhost:8787>. Update your `frontend/.env` so
`VITE_CONTACT_ENDPOINT=http://localhost:8787/contact` and the contact form will send requests directly to the Worker.

## Cloudflare bindings

Update `wrangler.toml` with your own values:

```toml
[[kv_namespaces]]
binding = "CONTACT_MESSAGES"
id = "<production namespace id>"
preview_id = "<preview namespace id>"

[vars]
ALLOWED_ORIGINS = "https://portfolio.yourdomain.com,https://pages.dev"
```

Create the KV namespace once:

```bash
wrangler kv:namespace create CONTACT_MESSAGES
wrangler kv:namespace create CONTACT_MESSAGES --preview
```

Then redeploy:

```bash
uv run pywrangler deploy
```

## Extending behavior

- Replace the KV write in `src/entry.py` with calls to services like Resend, SendGrid, or Slack webhooks.
- Add spam filtering by checking for repeated payloads before persisting.
- Use additional bindings (D1, R2) by defining them in `wrangler.toml` and accessing them via `self.env`.
