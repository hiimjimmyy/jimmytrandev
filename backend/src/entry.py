from __future__ import annotations

import json
from datetime import datetime, timezone
from urllib.parse import urlparse

from pydantic import BaseModel, EmailStr, Field, ValidationError, field_validator
from workers import Response, WorkerEntrypoint


class ContactRequest(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    email: EmailStr
    company: str | None = Field(default=None, max_length=120)
    message: str = Field(min_length=8, max_length=2000)

    @field_validator('name', 'company', 'message', mode='before')
    @classmethod
    def trim(cls, value: str | None) -> str | None:
        if value is None:
            return value
        if isinstance(value, str):
            cleaned = value.strip()
            return cleaned if cleaned else None
        return value


class Default(WorkerEntrypoint):
    async def fetch(self, request):  # type: ignore[override]
        origin = request.headers.get('Origin')
        method = request.method
        cors_headers = self._cors_headers(origin)

        if method == 'OPTIONS':
            return Response('', status=204, headers=cors_headers)

        path = urlparse(str(request.url)).path
        if path != '/contact' or method != 'POST':
            return Response('Not found', status=404, headers=cors_headers)

        try:
            payload = json.loads(await request.text())
            contact = ContactRequest(**payload)
        except (json.JSONDecodeError, ValidationError) as error:
            return Response(
                json.dumps({'error': 'Invalid payload', 'details': str(error)}),
                status=400,
                headers=self._json_headers(cors_headers),
            )

        await self._persist_submission(contact)

        return Response(
            json.dumps({'ok': True}),
            status=200,
            headers=self._json_headers(cors_headers),
        )

    async def _persist_submission(self, contact: ContactRequest) -> None:
        kv = getattr(self.env, 'CONTACT_MESSAGES', None)
        if kv is None:
            return

        timestamp = datetime.now(timezone.utc).isoformat()
        key = f"contact:{timestamp}:{contact.email}"
        value = json.dumps({'timestamp': timestamp, **contact.model_dump()})
        await kv.put(key, value)

    def _cors_headers(self, origin: str | None) -> dict[str, str]:
        allowed_origins = self._allowed_origins()
        if '*' in allowed_origins:
            allow_origin = '*'
        else:
            allow_origin = origin if origin and origin in allowed_origins else allowed_origins[0]
        return {
            'Access-Control-Allow-Origin': allow_origin,
            'Access-Control-Allow-Methods': 'POST,OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Max-Age': '86400',
        }

    def _json_headers(self, current: dict[str, str]) -> dict[str, str]:
        merged = dict(current)
        merged['Content-Type'] = 'application/json'
        return merged

    def _allowed_origins(self) -> list[str]:
        raw_value = getattr(self.env, 'ALLOWED_ORIGINS', 'http://localhost:4321')
        origins = [origin.strip() for origin in raw_value.split(',') if origin.strip()]
        return origins or ['http://localhost:4321']
