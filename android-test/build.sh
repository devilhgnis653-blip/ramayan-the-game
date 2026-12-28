#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
root="$PWD"
mode="${1:-apk}"
[[ "$mode" == apk || "$mode" == --preflight ]] || { echo 'Usage: android-test/build.sh [--preflight]' >&2; exit 2; }
case "${QA_LANDSCAPE:-0}" in
  0|1) ;;
  *) echo "QA_LANDSCAPE must be 0 or 1" >&2; exit 2 ;;
esac
for command in node npm java python3 zip sha256sum; do command -v "$command" >/dev/null; done
javac_run() { if command -v javac >/dev/null; then javac "$@"; else java -m jdk.compiler/com.sun.tools.javac.Main "$@"; fi; }
jar_run() { if command -v jar >/dev/null; then jar "$@"; else java -m jdk.jartool/sun.tools.jar.Main "$@"; fi; }
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
src="$root/android-test/src/org/gameqa/ramayan/phone"
mkdir -p "$work/test-classes"
# Dependency-free local web suite and actual pure Java URL-routing regression.
if command -v javac >/dev/null; then host_flags=(--release 8); else host_flags=(-source 8 -target 8); fi
javac_run "${host_flags[@]}" -d "$work/test-classes" "$src/AssetRoute.java" android-test/tests/org/gameqa/ramayan/phone/AssetRouteTest.java
java -cp "$work/test-classes" org.gameqa.ramayan.phone.AssetRouteTest
node --test --test-concurrency=1 tests/*.test.cjs
npm run build
python3 - "$root" <<'PY'
from pathlib import Path
import re,sys
root=Path(sys.argv[1]);dist=root/'dist'
files=[p for p in dist.rglob('*') if p.is_file()]
assert files
paths={p.relative_to(dist).as_posix() for p in files}
assert all(re.fullmatch(r'[A-Za-z0-9_-][A-Za-z0-9_.-]*(/[A-Za-z0-9_-][A-Za-z0-9_.-]*)*',n) for n in paths)
assert all(p.suffix in {'.html','.css','.js','.txt','.ttf'} and not p.is_symlink() and p.read_bytes()==(root/p.relative_to(dist)).read_bytes() for p in files)
assert 'index.html' in paths
print(f'Offline preflight: {len(files)} exact web asset files.')
PY
if [[ "$mode" == --preflight ]]; then echo 'Preflight complete; no APK or CI run.'; exit 0; fi

sdk="${ANDROID_SDK_ROOT:-${ANDROID_HOME:-}}"
if [[ -z "$sdk" ]]; then echo 'Set ANDROID_SDK_ROOT or ANDROID_HOME (API 36 / Build Tools 36.0.0).' >&2; exit 1; fi
tools="$sdk/build-tools/36.0.0"
platform="$sdk/platforms/android-36/android.jar"
test -f "$platform" || { echo "Missing SDK platform: $platform" >&2; exit 1; }
for required in aapt2 d8 zipalign apksigner; do
  test -x "$tools/$required" || { echo "Missing SDK tool: $tools/$required" >&2; exit 1; }
done
command -v keytool >/dev/null
# Distinct QA package/output directories preserve both earlier QA installs and files.
package=org.gameqa.ramayan.phone.dec28qa
label="Ramayan (Dec28 QA)"
apk_name=Ramayan-Dec28-QA.apk
output="$root/android-test/output/refresh"
manifest=android-test/AndroidManifest.xml
if [[ "${QA_LANDSCAPE:-0}" == 1 ]]; then
  package=org.gameqa.ramayan.phone.dec28landscapeqa
  label="Ramayan (Dec28 Landscape QA)"
  apk_name=Ramayan-Dec28-Landscape-QA.apk
  output="$root/android-test/output/landscape"
  manifest="$work/AndroidManifest.xml"
  sed -e 's/package="org\.gameqa\.ramayan\.phone\.dec28qa"/package="org.gameqa.ramayan.phone.dec28landscapeqa"/' \
      -e 's/android:label="Ramayan (Dec28 QA)"/android:label="Ramayan (Dec28 Landscape QA)"/' \
      -e 's#    <application#    <uses-feature android:name="android.hardware.screen.landscape" android:required="true" />\n    <application#' \
      -e 's/android:exported="true"/android:exported="true" android:screenOrientation="sensorLandscape"/' \
      android-test/AndroidManifest.xml > "$manifest"
fi
mkdir -p "$work/classes" "$work/dex" "$work/assets/game" "$output"
rm -f "$output/$apk_name" "$output/$apk_name.idsig" "$output/SHA256SUMS" "$output/SOURCE_COMMIT.txt"
cp -a "$root/dist/." "$work/assets/game/"
# Stock SDK, no Gradle/Maven, dependency install or emulator.
"$tools/aapt2" compile --no-crunch --dir android-test/res -o "$work/resources.zip"
"$tools/aapt2" link -I "$platform" --manifest "$manifest" \
  -A "$work/assets" -o "$work/unsigned.apk" "$work/resources.zip"
javac_run -source 8 -target 8 -bootclasspath "$platform" -d "$work/classes" "$src/"*.java
jar_run cf "$work/classes.jar" -C "$work/classes" .
"$tools/d8" --debug --min-api 26 --lib "$platform" --output "$work/dex" "$work/classes.jar"
(cd "$work/dex" && zip -q "$work/unsigned.apk" classes.dex)
"$tools/zipalign" -f 4 "$work/unsigned.apk" "$work/aligned.apk"
# Disposable QA signer only, never a production or Play upload key.
keytool -genkeypair -noprompt -storetype PKCS12 -keystore "$work/qa.p12" \
  -storepass android -keypass android -alias androiddebugkey -keyalg RSA -keysize 2048 \
  -validity 3650 -dname 'CN=Ramayan QA,O=Android Debug,C=US'
apk="$output/$apk_name"
"$tools/apksigner" sign --ks "$work/qa.p12" --ks-key-alias androiddebugkey \
  --ks-pass pass:android --key-pass pass:android --out "$apk" "$work/aligned.apk"
"$tools/apksigner" verify --verbose --print-certs "$apk"
"$tools/zipalign" -c 4 "$apk"
"$tools/aapt2" dump badging "$apk" > "$work/badging.txt"
grep -F "package: name='$package'" "$work/badging.txt"
grep -F "minSdkVersion:'26'" "$work/badging.txt"
grep -F "targetSdkVersion:'36'" "$work/badging.txt"
grep -F "launchable-activity: name='org.gameqa.ramayan.phone.GameActivity'" "$work/badging.txt"
grep -F "application-label:'$label'" "$work/badging.txt"
"$tools/aapt2" dump permissions "$apk" > "$work/permissions.txt"
if grep -q 'uses-permission:' "$work/permissions.txt"; then cat "$work/permissions.txt" >&2; echo 'Unexpected Android permission in offline QA APK' >&2; exit 1; fi
python3 - "$apk" "$root/dist" <<'PY'
from pathlib import Path
from zipfile import ZipFile
import sys
apk,dist=map(Path,sys.argv[1:3])
expected={f"assets/game/{p.relative_to(dist).as_posix()}":p for p in dist.rglob("*") if p.is_file()}
with ZipFile(apk) as z:
    names=z.namelist();assert len(names)==len(set(names)),'Duplicate APK entries'
    packaged={n for n in names if n.startswith("assets/game/") and not n.endswith("/")}
    assert packaged==set(expected),(packaged-set(expected),set(expected)-packaged)
    assert all(z.read(n)==p.read_bytes() for n,p in expected.items())
    assert "classes.dex" in names and "AndroidManifest.xml" in names and "resources.arsc" in names
    assert any(n.startswith("res/drawable") and n.endswith("/game_icon.xml") for n in names)
print(f"Verified {len(expected)} exact packaged web files, QA icon, native DEX and manifest.")
PY
(cd "$output" && sha256sum "$apk_name" > SHA256SUMS)
revision="${GITHUB_SHA:-${SOURCE_COMMIT:-}}"
if [[ -z "$revision" ]]; then revision="$(git rev-parse HEAD 2>/dev/null || echo local-preflight-unpublished)"; fi
printf '%s\n' "$revision" > "$output/SOURCE_COMMIT.txt"
ls -lh "$apk"
