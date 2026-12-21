#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cat chunk[0-9][0-9] > "$work/R12.bundle"
echo "4a5429e93a317a76657f5f7ad1ae4db2416953bffe2dcf5b2ceaa9687dc6f022  $work/R12.bundle" | sha256sum -c -
git clone -q -b private/ju-r12-touch-review "$work/R12.bundle" "$work/review"
cp HTML12.sha256 "$work/"
cd "$work/review"
git fsck --full
git log -1 --format='%H %P'
test "$(git log -1 --format='%H %P')" = "4403870be4031e55870341a79d887663c957ba69 deb67d280692f451e80bd6c6684fe8030fa88f03"
python3 -B night/build.py
sha256sum -c ../HTML12.sha256
node night/stage2_m2.cjs > ../result.txt
grep -Fx 'live 139 meter-gap' ../result.txt
grep -Fx 'duel 139 meter-gap' ../result.txt
echo 'SMOKE ONLY. Report this invocation and environment with full pin, rebuild digest and logs.'
sha256sum JumpUp-CPU19.html
