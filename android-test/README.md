# Ramayan — standalone Android phone QA APK

Internal sideload-only wrapper for the exact offline review game. **Not** a Play-ready AAB, production app or release signing configuration. Fresh QA-only package `org.gameqa.ramayan.phone.dec26qa`; Android API 26 minimum, API 36 target/compile. WebGL-capable Android System WebView required. All 15 authored missions are directly selectable; the wrapper does not change the game code, UI, controls, save semantics or difficulty.

## Snapshot scope

Branch baseline: exact fresh review snapshot `b1492d128f39bbb65f141fe7e0aa6072ea81d98b`. The previous QA branch and delivered APK are not changed. Review history has 14/15 full genuine browser mission clears; M4 first two rounds passed, final flying round and return/save/reload remain pending. The exact refreshed review source passed 84 local tests and deterministic 27-dependency export; this is not a fresh all-mission browser replay or physical Android acceptance. The native rendering budget is a source-tested adaptive cap, not measured phone FPS.

## Build locally, no Actions quota

Install stock Android SDK platform 36, Build Tools 36.0.0, Java 21 (compiler module), Node 20+ and standard zip/Python tools. Set `ANDROID_SDK_ROOT`.

- `bash android-test/build.sh --preflight`: local web tests, actual pure Java asset-origin/path/MIME regression, exact offline export check including bundled Hindi font. No APK/CI.
- `bash android-test/build.sh`: stock SDK compile, DEX, zipalign and disposable QA signing; verifies signature, aligned APK, package/API/manifest, **no Android permissions** and all packaged web bytes exactly equal the offline source export. Outputs `android-test/output/refresh/Ramayan-Dec26-QA.apk`, SHA256 and source revision. No Gradle, npm dependency download or emulator.
- Dedicated branch `qa/ramayan-dec26-phone`; local build only, no hosted workflow added. Main and earlier QA branches stay untouched.

The disposable QA key is **not a production/upload key**. The refresh package installs beside the earlier `org.gameqa.ramayan.phone` QA app, with fresh isolated saves and no automatic profile transfer. Do not uninstall the old app; future builds of the same refresh package may still refuse in-place updates because signing keys are disposable. Verify the SHA256 before sideloading.

## Offline origin and saved progress

One WebView loads only bundled files at `https://appassets.androidplatform.net/assets/index.html`; strict HTTPS origin/path/method/main-frame checks, no Internet permission or fallback, no file/content access, no mixed content, no native JS bridge, deny hardware/location requests, disable cookies. The bundled Tiro Devanagari font and Three.js are served offline with original licenses. App storage isolated from the browser and other app packages. Use only fictional local profile names/passphrases, never a real account or password. Both **Guest Atithi and named-profile completed missions persist** within this app/origin while app data stays. Reload/native Retry restarts the active mission, without deleting completed entries. Rotation retains one WebView (physical device cutout/keyboard/rotation still unverified). If Android's renderer process exits, the native Retry uses a fresh WebView at the same origin; this is not the same as the browser's already-tested WebGL context restore.

## Physical phone acceptance gates (pending)

- In airplane mode, launch the QA app, choose Guest and fictional named profile, run M1 and M15; confirm rendered gameplay, normal touch/camera, Hindi font, foreground objectives/controls. Record model, OS, WebView provider/version, launch latency and any blank screen.
- Portrait/landscape, compact controls and meditation panel, keyboard/profile login, mount/stealth/axe and final combat buttons. Test app switch and rotation during hold inputs; ensure no stale action, blind travel or timer progress after graphics loss. Complete one real mission, restart app, confirm only legitimately earned cards and persistent Atithi/named progress.
- Measure sustained frame pacing, memory and heat on physical Android; neither browser SwiftShader nor APK checks prove phone FPS or reliability. Native renderer process Retry must preserve completed QA progress, while in-progress mission restarts. Browser controlled WebGL context loss previously validated separately.
- System Back leaves the QA app; game Missions button returns to mission menu. Do not enter real credentials. No camera, microphone, network, contacts, financial or device permissions used.

Not a Play release, signing upload key, or proof of physical-phone acceptance. Separate real device checks and production packaging are required.

## Optional locked-landscape test variant

Default orientation is flexible; the app category is `game`. `QA_LANDSCAPE=1 bash android-test/build.sh` emits `android-test/output/landscape/Ramayan-Landscape-QA.apk` and checksum under package `org.gameqa.ramayan.phone.landscapeqa`, label **Ramayan (Landscape QA)**. This legacy optional package was not rebuilt in the Dec 26 refresh. Its package may already exist with a different signer; do not uninstall an existing test build to use it. It uses only a temporary manifest to declare required landscape and `sensorLandscape` (both directions), and keeps the same fully qualified Activity, bundled game, permissions and exact offline origin. This optional package also starts with separate fresh storage. Existing configChanges handling is retained; physical rotation/cutout, keyboard, background/foreground and FPS measurements remain pending.

## Dec 26 build verification

Latest source b1492d1, 84/84 tests, 27 dependency export, exact 31 APK web assets, Java routing tests, API 26/36, v2/v3 signing and zip alignment passed. APK SHA256 `708d5c6582694fa17fad2af18a5c929b42fff0e1e3c6aa6d8dbff6013f2a5907`. M4 final flying round and real phone performance remain unverified: local Chromium binary unavailable, no Android device attached.
