#!/usr/bin/env bash
set -euo pipefail

: "${GH_TOKEN:?GitHub release token is required}"
: "${GITHUB_SHA:?Expected the source commit}"
: "${GITHUB_REPOSITORY:?Expected the target repository}"
test "$GITHUB_REPOSITORY" = liveliho/ui-layout-design
version=$(node -p "require('./package.json').version")
tag="v$version"
notes="releases/$tag.md"
test -s "$notes"
files=(
  "artifacts/ui-layout-design-$tag.zip"
  "artifacts/ui-layout-design-site-$tag.zip"
  "artifacts/liveliho-ui-layout-design-$version.tgz"
  "artifacts/SHA256SUMS"
)
(cd artifacts && sha256sum --check SHA256SUMS)

if gh release view "$tag" --repo "$GITHUB_REPOSITORY" >/dev/null 2>&1; then
  # A retry may encounter a release that already succeeded. Never replace its files.
  echo "Verifying existing release $tag"
else
  gh release create "$tag" "${files[@]}" \
    --repo "$GITHUB_REPOSITORY" --target "$GITHUB_SHA" \
    --title "Layout UI $tag · 布局与间距设计 Skill 和 React 组件库" \
    --notes-file "$notes" --latest
fi

test "$(gh release view "$tag" --repo "$GITHUB_REPOSITORY" --json isDraft --jq .isDraft)" = false
download=$(mktemp -d)
gh release download "$tag" --repo "$GITHUB_REPOSITORY" --dir "$download"
cmp artifacts/SHA256SUMS "$download/SHA256SUMS"
(cd "$download" && sha256sum --check SHA256SUMS)
echo "Verified release $tag and all three downloads"
