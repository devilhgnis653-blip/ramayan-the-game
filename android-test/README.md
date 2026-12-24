# Ramayan — standalone Android phone QA APK

Internal sideload-only wrapper for the exact offline review game. **Not** a Play-ready AAB, production app or release signing configuration. Fresh QA-only package `org.gameqa.ramayan.phone.refreshqa`; Android API 26 minimum, API 36 target/compile. WebGL-capable Android System WebView required. All 15 authored missions are directly selectable; the wrapper does not change the game code, UI, controls, save semantics or difficulty.

## Snapshot scope

Branch baseline: exact fresh review snapshot `83977361c8a374a80c7e53977b42d482037d1b83`. The previous QA branch and delivered APK are not changed. Review history has 14/15 full genuine browser mission clears; M4 first two rounds passed, final flying round and return/save/reload remain pending. The exact refreshed review source passed 72 local tests and deterministic 27-dependency export; this is not a fresh all-mission browser replay or physical Android acceptance. The native rendering budget is a source-tested adaptive cap, not measured phone FPS.

## Build locally, no Actions quota

Install stock Android SDK platform 36, Build Tools 36.0.0, Java 21 (compiler module), Node 20+ and standard zip/Python tools. Set `ANDROID_SDK_ROOT`.

- `bash android-test/build.sh --preflight`: local web tests, actual pure Java asset-origin/path/MIME regression, exact offline export check including bundled Hindi font. No APK/CI.
- `bash android-test/build.sh`: stock SDK compile, DEX, zipalign and disposable QA signing; verifies signature, aligned APK, package/API/manifest, **no Android permissions** and all packaged web bytes exactly equal the offline source export. Outputs `android-test/output/refresh/Ramayan-Refresh-QA.apk`, SHA256 and source revision. No Gradle, npm dependency download or emulator.
- Dedicated branch `qa/ramayan-phone-refresh`; the manual-only workflow has no push trigger. Dispatch may be unavailable until the workflow is on default branch; main stays untouched. Do not open a PR merely to build. Hosted artifact retention five days; only trigger if explicitly requested. Local build is preferred.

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

Default orientation is flexible; the app category is `game`. `QA_LANDSCAPE=1 bash android-test/build.sh` emits `android-test/output/landscape/Ramayan-Landscape-QA.apk` and checksum under package `org.gameqa.ramayan.phone.landscapeqa`, label **Ramayan (Landscape QA)**. It uses only a temporary manifest to declare required landscape and `sensorLandscape` (both directions), and keeps the same fully qualified Activity, bundled game, permissions and exact offline origin. This optional package also starts with separate fresh storage. Existing configChanges handling is retained; physical rotation/cutout, keyboard, background/foreground and FPS measurements remain pending.
