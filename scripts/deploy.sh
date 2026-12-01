#!/usr/bin/env bash
# Builds the site for https://kinovna.com and copies it to /www/kinovna.com on the web server.
# Files are only added or overwritten, never deleted (old hashed _app chunks stay harmless).
set -euo pipefail

HOST="${DEPLOY_HOST:-root@51.75.55.4}"
TARGET="/www/kinovna.com"
cd "$(dirname "$0")/.."

SITE_URL=https://kinovna.com pnpm build
mkdir -p .cache
tar -C build -czf .cache/site.tgz .
scp -q .cache/site.tgz "$HOST:/tmp/kinovna-site.tgz"
ssh "$HOST" "tar -xzf /tmp/kinovna-site.tgz -C $TARGET --no-same-owner --no-same-permissions \
	&& rm /tmp/kinovna-site.tgz \
	&& chown -R root:root $TARGET \
	&& chmod -R u=rwX,go=rX $TARGET"
echo "Deployed to $HOST:$TARGET"
