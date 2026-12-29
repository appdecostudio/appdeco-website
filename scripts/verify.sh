#!/bin/zsh
# The gate every change must pass before it is pushed, for a repo that is only a website (appdeco-website). Copied from
# app-agent/templates/website-verify.sh to scripts/verify.sh. An app with a website in web/ uses templates/verify.sh.
#
# Usage: scripts/verify.sh
set -euo pipefail

cd "${0:A:h:h}"

step() {
	print -P "\n%F{cyan}==> $1%f"
}

step "Install"
npm ci --no-audit --no-fund

step "Lint"
npm run lint

step "apps.json"
node scripts/check-apps-json.mjs

step "Build"
npm run build

print -P "\n%F{green}✔ verify passed%f"
