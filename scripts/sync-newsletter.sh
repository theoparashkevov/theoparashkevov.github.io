#!/usr/bin/env bash
#
# Daily sync of the AI digest into the site repo.
#
# Pulls the date-keyed digest files from the private newsletter repo
# (.newsletter.repo.env at the repo root; gitignored) and lands them in
# astro-site/src/content/newsletter/en/ via a feature branch + PR into
# development, then promotes development to master through a second,
# CI-gated PR (see scripts/promote-development.sh).
# Idempotent: editions are keyed by filename (YYYY-MM-DD.md),
# so re-runs and the twice-daily cron entries are safe no-ops once synced.
#
# All git work happens in a temp clone; the developer's working tree and
# checkout are never touched. Tokens travel via http.extraHeader only, so
# they never appear in remote URLs, git output, or logs.

set -euo pipefail
shopt -s nullglob

REPO_SLUG="teo.parashkevov/theoparashkevov.github.io"
FORGEJO_HOST="forgejo.internal.binary-rise"
REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ENV_FILE="$REPO_ROOT/.newsletter.repo.env"
CONTENT_DIR="astro-site/src/content/newsletter/en"
BASE_BRANCH="development"

log() { echo "[newsletter-sync $(date '+%Y-%m-%d %H:%M:%S %z')] $*"; }

if [[ ! -f "$ENV_FILE" ]]; then
  log "env file $ENV_FILE not found; nothing to do"
  exit 0
fi

set -a
# shellcheck disable=SC1090
. "$ENV_FILE"
set +a

: "${NEWSLETTER_REPO:?NEWSLETTER_REPO missing from $ENV_FILE}"
: "${PAT_KEY:?PAT_KEY missing from $ENV_FILE}"

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

log "cloning digest repo"
gh_auth="$(printf 'x-access-token:%s' "$PAT_KEY" | base64 -w0)"
if ! git -c "http.extraHeader=Authorization: Basic $gh_auth" clone --depth 1 "$NEWSLETTER_REPO" "$TMP/digest" >/dev/null 2>&1; then
  log "ERROR: could not clone $NEWSLETTER_REPO (check PAT_KEY)"
  exit 1
fi

log "cloning site repo"
fj_creds="$(printf 'protocol=http\nhost=%s\n\n' "$FORGEJO_HOST" | git credential fill)"
fj_auth="$(printf '%s:%s' \
  "$(printf '%s\n' "$fj_creds" | sed -n 's/^username=//p')" \
  "$(printf '%s\n' "$fj_creds" | sed -n 's/^password=//p')" | base64 -w0)"
fj_remote="http://$FORGEJO_HOST/$REPO_SLUG.git"
fj_header="http.extraHeader=Authorization: Basic $fj_auth"
if ! git -c "$fj_header" clone --depth 5 "$fj_remote" "$TMP/site" >/dev/null 2>&1; then
  log "ERROR: could not clone $fj_remote"
  exit 1
fi

cd "$TMP/site"
git -c "$fj_header" fetch --depth 5 origin "$BASE_BRANCH" >/dev/null 2>&1
git checkout -q -B "$(date +%F)-digest" FETCH_HEAD

new_files=()
mkdir -p "$CONTENT_DIR"
for f in "$TMP/digest"/digest/*.md; do
  base="$(basename "$f")"
  # Only date-keyed editions; skip index.md and anything else.
  [[ "$base" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}\.md$ ]] || continue
  if [[ ! -f "$CONTENT_DIR/$base" ]]; then
    cp "$f" "$CONTENT_DIR/$base"
    new_files+=("$base")
  fi
done

if [[ ${#new_files[@]} -eq 0 ]]; then
  log "no new editions; done"
  exit 0
fi
log "new editions: ${new_files[*]}"

git add "$CONTENT_DIR"
git -c user.name="$(git config --get user.name || echo 'Teo Parashkevov')" \
  -c user.email="$(git config --get user.email || echo 'theo.parashkevov@gmail.com')" \
  commit -q -m "content: AI digest ${new_files[*]}"
git -c "$fj_header" push -q -u origin HEAD 2>&1 | grep -v '^remote:' || true

today="$(date +%F)"
branch="$(git branch --show-current)"
pr_number="$(tea pulls create --repo "$REPO_SLUG" --base "$BASE_BRANCH" --head "$branch" \
  --title "content: AI digest $today" \
  --description "Automated daily sync from the private digest repo. New editions: ${new_files[*]}." \
  | grep -oE 'pulls/[0-9]+' | tail -1 | cut -d/ -f2)"

if [[ -z "$pr_number" ]]; then
  log "ERROR: could not create PR (branch $branch is pushed; merge it manually)"
  exit 1
fi

log "PR #$pr_number created"
tea pulls merge "$pr_number" --repo "$REPO_SLUG" >/dev/null
log "PR #$pr_number merged into $BASE_BRANCH"

# Chain: promote development to master (CI-gated, deploys to production).
"$REPO_ROOT/scripts/promote-development.sh"

