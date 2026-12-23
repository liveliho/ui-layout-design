#!/usr/bin/env bash
set -euo pipefail

: "${NODE_AUTH_TOKEN:?GitHub Packages token is required}"
test "${GITHUB_REPOSITORY:-}" = liveliho/ui-layout-design
registry=https://npm.pkg.github.com
version=$(node -p "require('./package.json').version")
name=$(node -p "require('./package.json').name")
test "$name" = "@liveliho/ui-layout-design"
# A bare owner/file path is GitHub shorthand to npm. Always pass a local file.
tarball="./artifacts/liveliho-ui-layout-design-$version.tgz"
(cd artifacts && sha256sum --check SHA256SUMS)
digest="sha512-$(openssl dgst -sha512 -binary "$tarball" | openssl base64 -A)"
spec="$name@$version"
lookup() {
  npm view "$spec" dist.integrity --registry="$registry" --prefer-online --fetch-retries=1
}

# Publish the exact tarball already checked against the GitHub Release.
if existing=$(lookup 2>/dev/null) && test -n "$existing"; then
  test "$existing" = "$digest" || { echo "A different archive is already published at $spec"; exit 1; }
else
  npm publish "$tarball" --registry="$registry" --access public --ignore-scripts
fi
for delay in 0 2 5 10 20; do
  if test "$delay" -gt 0; then sleep "$delay"; fi
  if published=$(lookup 2>/dev/null) && test "$published" = "$digest"; then
    echo "Verified $spec on GitHub Packages against the Release archive"
    # Inspect only the newly published package, without changing its visibility.
    GH_TOKEN="$NODE_AUTH_TOKEN" gh api /users/liveliho/packages/npm/ui-layout-design \
      --jq '{name, visibility, html_url}' || echo "Package metadata unavailable"
    exit 0
  fi
done
echo "GitHub Packages could not confirm the expected integrity of $spec"
exit 1
