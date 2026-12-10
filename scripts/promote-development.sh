#!/usr/bin/env bash
#
# Promote development to master: open a PR and merge it once CI is green.
#
# Master deploys to production (GitHub Pages via the Forgejo -> GitHub sync),
# so this script never merges blindly: it polls the combined commit status of
# the development head and only merges on "success". Any other terminal state
# (failure/error) or a 30-minute timeout aborts without touching master.
#
# Idempotent: exits silently when development and master already match, and
# reuses an already-open development -> master PR instead of creating a new one.

set -euo pipefail

REPO_SLUG="teo.parashkevov/theoparashkevov.github.io"
FORGEJO_HOST="forgejo.internal.binary-rise"
API="http://$FORGEJO_HOST/api/v1/repos/$REPO_SLUG"
HEAD_BRANCH="development"
BASE_BRANCH="master"
CI_TIMEOUT_SECONDS=1800
POLL_INTERVAL=30

log() { echo "[promote $(date '+%Y-%m-%d %H:%M:%S %z')] $*"; }

creds="$(printf 'protocol=http\nhost=%s\n\n' "$FORGEJO_HOST" | git credential fill)"
api_user="$(printf '%s\n' "$creds" | sed -n 's/^username=//p')"
api_pass="$(printf '%s\n' "$creds" | sed -n 's/^password=//p')"
auth=(-u "$api_user:$api_pass")

sha_of() {
  curl -sf "${auth[@]}" "$API/branches/$1" | jq -r '.commit.id'
}

wait_for_ci() {
  local sha="$1" deadline=$(( $(date +%s) + CI_TIMEOUT_SECONDS )) status
  while :; do
    status="$(curl -sf "${auth[@]}" "$API/commits/$sha/status" | jq -r '.state')"
    case "$status" in
      success)
        log "CI green on ${HEAD_BRANCH}@${sha:0:8}"
        return 0
        ;;
      failure|error)
        log "ERROR: CI reported '$status' on ${HEAD_BRANCH}@${sha:0:8}; leaving PR open for manual review"
        return 1
        ;;
    esac
    if (( $(date +%s) >= deadline )); then
      log "ERROR: CI did not finish within $((CI_TIMEOUT_SECONDS / 60)) minutes; leaving PR open for manual review"
      return 1
    fi
    sleep "$POLL_INTERVAL"
  done
}

master_sha="$(sha_of "$BASE_BRANCH")"
dev_sha="$(sha_of "$HEAD_BRANCH")"

# Ancestry, not SHA inequality: after a dev->master merge, master is a merge
# commit whose parent IS development's head, so the SHAs always differ even
# though there is nothing to promote. Only proceed when development actually
# contains commits missing from master.
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
fj_creds="$(printf 'protocol=http\nhost=%s\n\n' "$FORGEJO_HOST" | git credential fill)"
fj_auth="$(printf '%s:%s' \
  "$(printf '%s\n' "$fj_creds" | sed -n 's/^username=//p')" \
  "$(printf '%s\n' "$fj_creds" | sed -n 's/^password=//p')" | base64 -w0)"
if ! git -c "http.extraHeader=Authorization: Basic $fj_auth" clone --bare --quiet \
  "http://$FORGEJO_HOST/$REPO_SLUG.git" "$TMP/repo"; then
  log "ERROR: could not clone repo for ancestry check"
  exit 1
fi
git -C "$TMP/repo" fetch --quiet origin \
  "+refs/heads/$BASE_BRANCH:refs/remotes/origin/$BASE_BRANCH" \
  "+refs/heads/$HEAD_BRANCH:refs/remotes/origin/$HEAD_BRANCH"
if git -C "$TMP/repo" merge-base --is-ancestor "origin/$HEAD_BRANCH" "origin/$BASE_BRANCH"; then
  log "$HEAD_BRANCH is already contained in $BASE_BRANCH (equal or merged via a merge commit); nothing to do"
  exit 0
fi
log "$HEAD_BRANCH has commits not in $BASE_BRANCH (master=${master_sha:0:8}, dev=${dev_sha:0:8})"

pr_number="$(curl -sf "${auth[@]}" "$API/pulls?state=open&base=$BASE_BRANCH" \
  | jq -r --arg head "$HEAD_BRANCH" '[.[] | select(.head.ref == $head) | .number] | first // empty')"

if [[ -z "$pr_number" ]]; then
  pr_number="$(tea pulls create --repo "$REPO_SLUG" --base "$BASE_BRANCH" --head "$HEAD_BRANCH" \
    --title "chore: promote development to master" \
    --description "Automated promotion. CI must be green before merge; deploys to production via the GitHub sync." \
    | grep -oE 'pulls/[0-9]+' | tail -1 | cut -d/ -f2)"
  log "created PR #$pr_number ($HEAD_BRANCH -> $BASE_BRANCH)"
else
  log "reusing open PR #$pr_number"
fi

if [[ -z "$pr_number" ]]; then
  log "ERROR: could not create or find a $HEAD_BRANCH -> $BASE_BRANCH PR"
  exit 1
fi

wait_for_ci "$dev_sha"

tea pulls merge "$pr_number" --repo "$REPO_SLUG" >/dev/null
log "PR #$pr_number merged into $BASE_BRANCH"
