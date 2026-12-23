# Ramayan — standalone Android phone QA APK

Internal sideload-only wrapper for the exact offline review game. **Not** a Play-ready AAB, production app or release signing configuration. Unique QA-only package `org.gameqa.ramayan.phone`; Android API 26 minimum, API 36 target/compile. WebGL-capable Android System WebView required. All 15 authored missions are directly selectable; the wrapper does not change the game code, UI, controls, save semantics or difficulty.

## Snapshot scope

Branch baseline: review snapshot `4d04927d86df7dabe25d65bfde5503b12500c1b0` (game runtime `b9178311d9ca14676fd34765abd5875c96d6f6b8`). At packaging baseline, eleven missions (1, 2, 3, 7, 9, 10, 11, 12, 13, 14, 15) had full normal browser play/save/reload evidence; M5 had genuine gameplay and completed save but its Continue/reload gate had not yet been repeated; M4 final flying, M6 obstacle/final and M8 third catch remained partial. Future review fixes do not mutate this snapshot or previously delivered APK.

## Build locally, no Actions quota

Install stock Android SDK platform 36, Build Tools 36.0.0, Java 21 (compiler module), Node 20+ and standard zip/Python tools. Set `ANDROID_SDK_ROOT`.

- `bash android-test/build.sh --preflight`: local web tests, actual pure Java asset-origin/path/MIME regression, exact offline export check including bundled Hindi font. No APK/CI.
- `bash android-test/build.sh`: stock SDK compile, DEX, zipalign and disposable QA signing; verifies signature, aligned APK, package/API/manifest, **no Android permissions** and all packaged web bytes exactly equal the offline source export. Outputs `android-test/output/Ramayan-QA.apk`, SHA256 and source revision. No Gradle, npm dependency download or emulator.
- Dedicated branch `qa/ramayan-phone-apk`; workflow **Ramayan phone-test APK** does not run on ordinary pushes. It is gated to an intentional non-[skip ci] change to `android-test/BUILD_REQUEST` on that branch, or explicit dispatch where available. No build request exists initially. Dispatch may be unavailable until the workflow is on default branch; main stays untouched. Do not open a PR merely to build. Hosted artifact retention five days; only trigger if explicitly requested. Local build is preferred.

The disposable QA key is **not a production/upload key**. A fresh QA build may require uninstalling the previous QA-only app because the signature differs; uninstall deletes that QA app's progress. Never uninstall the production app. Verify the SHA256 before sideloading.

## Offline origin and saved progress

One WebView loads only bundled files at `https://appassets.androidplatform.net/assets/index.html`; strict HTTPS origin/path/method/main-frame checks, no Internet permission or fallback, no file/content access, no mixed content, no native JS bridge, deny hardware/location requests, disable cookies. The bundled Tiro Devanagari font and Three.js are served offline with original licenses. App storage isolated from the browser and other app packages. Use only fictional local profile names/passphrases, never a real account or password. Both **Guest Atithi and named-profile completed missions persist** within this app/origin while app data stays. Reload/native Retry restarts the active mission, without deleting completed entries. Rotation retains one WebView (physical device cutout/keyboard/rotation still unverified). If Android's renderer process exits, the native Retry uses a fresh WebView at the same origin; this is not the same as the browser's already-tested WebGL context restore.

## Physical phone acceptance gates (pending)

- In airplane mode, launch the QA app, choose Guest and fictional named profile, run M1 and M15; confirm rendered gameplay, normal touch/camera, Hindi font, foreground objectives/controls. Record model, OS, WebView provider/version, launch latency and any blank screen.
- Portrait/landscape, compact controls and meditation panel, keyboard/profile login, mount/stealth/axe and final combat buttons. Test app switch and rotation during hold inputs; ensure no stale action, blind travel or timer progress after graphics loss. Complete one real mission, restart app, confirm only legitimately earned cards and persistent Atithi/named progress.
- Measure sustained frame pacing, memory and heat on physical Android; neither browser SwiftShader nor APK checks prove phone FPS or reliability. Native renderer process Retry must preserve completed QA progress, while in-progress mission restarts. Browser controlled WebGL context loss previously validated separately.
- System Back leaves the QA app; game Missions button returns to mission menu. Do not enter real credentials. No camera, microphone, network, contacts, financial or device permissions used.

Not a Play release, signing upload key, or proof of physical-phone acceptance. Separate real device checks and production packaging are required.
