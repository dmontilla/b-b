#!/bin/bash
set -e

DEPLOY="deploy"

echo "=== Cleaning previous deploy folder ==="
rm -rf "$DEPLOY"

echo "=== Copying standalone server ==="
cp -R .next/standalone "$DEPLOY"

echo "=== Copying static assets into standalone ==="
cp -R .next/static "$DEPLOY/.next/static"

echo "=== Copying public folder into standalone ==="
cp -R public "$DEPLOY/public"

echo "=== Validating output ==="
[ ! -f "$DEPLOY/server.js" ]       && echo "ERROR: server.js not found. Did you run npm run build?" && exit 1
[ ! -d "$DEPLOY/.next/static" ]    && echo "ERROR: .next/static missing." && exit 1
[ ! -d "$DEPLOY/public" ]          && echo "ERROR: public folder missing." && exit 1

echo ""
echo "=== Done. Copy the '$DEPLOY' folder to the server. ==="
