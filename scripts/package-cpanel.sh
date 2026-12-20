#!/usr/bin/env bash
#
# Builds the site and packages it as a zip for a cPanel "Setup Node.js App" application.
#
#   npm run package:cpanel        (or: bash scripts/package-cpanel.sh)
#
# Result: dist/nicdj-cpanel.zip, containing one folder, app/:
#   app/server.js        startup file
#   app/node_modules/    only the packages the server needs (no npm install on the server)
#   app/.next/           build output, including .next/static
#   app/public/          images
#   app/content/         Markdown pages and registrars.json, read while the site runs
#
# Why a subfolder: on CloudLinux cPanel servers, the application root must not contain a
# node_modules folder (cPanel manages that name itself), so the app lives in app/ and the
# cPanel startup file is "app/server.js". See docs/runbooks/deploy-cpanel.md.
#
# Build on Linux x64 (like the server): some packages ship native binaries for the build machine.

set -euo pipefail

cd "$(dirname "$0")/.."
ROOT="$(pwd)"
DIST="$ROOT/dist"
STAGE="$DIST/cpanel/app"
ZIP="$DIST/nicdj-cpanel.zip"

step() { printf '\n\033[1;34m==> %s\033[0m\n' "$1"; }
fail() { printf '\n\033[1;31mError: %s\033[0m\n' "$1" >&2; exit 1; }

command -v node >/dev/null || fail "Node.js is not installed."
command -v zip >/dev/null || fail "'zip' is not installed (sudo apt install zip)."
[ "$(uname -s)-$(uname -m)" = "Linux-x86_64" ] ||
  echo "Warning: building on $(uname -s)-$(uname -m); the server is Linux x86_64, native packages may not work there."

step "Installing dependencies (npm ci)"
npm ci --no-audit --no-fund

step "Building the site (next build)"
rm -rf .next
npm run build

[ -f .next/standalone/server.js ] || fail ".next/standalone/server.js is missing: is output: \"standalone\" set in next.config.ts?"

step "Assembling the package"
rm -rf "$DIST/cpanel" "$ZIP"
mkdir -p "$STAGE"
cp -a .next/standalone/. "$STAGE/"
mkdir -p "$STAGE/.next"
cp -a .next/static "$STAGE/.next/static"
cp -a public "$STAGE/public"
rm -rf "$STAGE/content"
cp -a content "$STAGE/content"
# Never ship local environment files: set variables in cPanel instead.
rm -f "$STAGE"/.env "$STAGE"/.env.*
# The build traces every Markdown file the content loader could read, which also picks up
# project documents. Only content/ is needed at runtime.
rm -rf "$STAGE/docs"
find "$STAGE" -maxdepth 1 -type f -name "*.md" -delete

step "Creating $ZIP"
(cd "$DIST/cpanel" && zip -qr "$ZIP" app)
rm -rf "$DIST/cpanel"

SIZE="$(du -h "$ZIP" | cut -f1)"
printf '\n\033[1;32mDone: %s (%s)\033[0m\n' "${ZIP#"$ROOT"/}" "$SIZE"
cat <<'NEXT'

Next steps (details: docs/runbooks/deploy-cpanel.md):
  1. cPanel > File Manager: upload the zip into the application root (e.g. /home/<user>/nicdj)
     and extract it there. You get <root>/app/server.js.
  2. cPanel > Setup Node.js App: startup file "app/server.js", mode Production,
     variables NODE_ENV=production and REGISTRY_PROVIDER=mock.
  3. Click Restart, then open the site.
NEXT
