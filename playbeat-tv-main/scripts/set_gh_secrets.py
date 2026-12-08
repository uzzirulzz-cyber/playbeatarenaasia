#!/usr/bin/env python3
"""Set GitHub Actions secrets for momflix auto-deployment to Vercel."""
import base64
import json
import urllib.request
from nacl import encoding, public

GH_TOKEN = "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"
REPO = "mahbubakhanam177-ai/momflix"

SECRETS = {
    "VERCEL_TOKEN": "vcp_0GZZTJMpYPxz3tUlYSv5UaaRQgOt1wpkXnJuw1IaMyScKNYZfd0w8Odl",
    "VERCEL_ORG_ID": "team_UyzoCA5fzfYHl57i4tlEt593",
    "VERCEL_PROJECT_ID": "prj_RGSc2Z81MhaAObTpqla4WJCcO3w8",
}


def api(path, method="GET", data=None):
    req = urllib.request.Request(
        f"https://api.github.com/repos/{REPO}/{path}",
        method=method,
        headers={
            "Authorization": f"Bearer {GH_TOKEN}",
            "Accept": "application/vnd.github+json",
        },
        data=json.dumps(data).encode() if data else None,
    )
    with urllib.request.urlopen(req) as r:
        body = r.read().decode()
        return json.loads(body) if body else {}


pk = api("actions/secrets/public-key")["key"]
key_id = api("actions/secrets/public-key")["key_id"]
pub = public.PublicKey(pk.encode(), encoding.Base64Encoder())
sealed = public.SealedBox(pub)

for name, value in SECRETS.items():
    encrypted = base64.b64encode(sealed.encrypt(value.encode())).decode()
    api(
        f"actions/secrets/{name}",
        method="PUT",
        data={"encrypted_value": encrypted, "key_id": key_id},
    )
    print(f"secret set: {name}")
