#!/usr/bin/env bash
# Playbeat Live → Cloudflare Workers + playbeat.live (one command, needs CF_API_TOKEN)
set -euo pipefail
: "${CF_API_TOKEN:?export CF_API_TOKEN=<cloudflare api token>}"
: "${CF_ACCOUNT_ID:=334b708ffc14a0b4d48ebfa47634b423}"

cd "$(dirname "$0")/.."

echo "== 1. build (Next → OpenNext worker) =="
bun run build

echo "== 2. bundle for Cloudflare =="
bunx opennextjs-cloudflare build

echo "== 3. deploy worker + bind custom domains =="
CLOUDFLARE_API_TOKEN="$CF_API_TOKEN" CLOUDFLARE_ACCOUNT_ID="$CF_ACCOUNT_ID" \
  bunx wrangler deploy

echo "== 4. zone status =="
curl -s -H "Authorization: Bearer $CF_API_TOKEN" \
  "https://api.cloudflare.com/client/v4/zones?name=playbeat.live" \
  | python3 -c "
import json,sys
d=json.load(sys.stdin)
for z in d.get('result',[]):
    print('zone:', z['id'], z['status'])
    print('nameservers:', ', '.join(z.get('name_servers',[])))
"
echo "DONE — https://playbeat.live should serve the Worker once the zone is active."
