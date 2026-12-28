# Ramayan — standalone Android phone QA APK

Internal sideload-only wrapper for the exact offline review game. **Not** a Play-ready AAB, production app or release signing configuration. Fresh QA-only package `org.gameqa.ramayan.phone.dec28qa`; Android API 26 minimum, API 36 target/compile. WebGL-capable Android System WebView required. All 15 authored missions are directly selectable; the wrapper does not change the game code, UI, controls, save semantics or difficulty.

## Snapshot scope

Branch baseline: exact fresh review snapshot `2ba51dd139e2c05ad33c4cafabb23f30c0e5413b`. The previous QA branch and delivered APK are not changed. Review history has 14/15 full genuine browser mission clears; M4 first two rounds passed, final flying round and return/save/reload remain pending. The exact refreshed review source passed 91 local tests and deterministic 27-dependency export; this is not a fresh all-mission browser replay or physical Android acceptance. The native rendering budget is a source-tested adaptive cap, not measured phone FPS.

## Build locally, no Actions quota

Install stock Android SDK platform 36, Build Tools 36.0.0, Java 21 (compiler module), Node 20+ and standard zip/Python tools. Set `ANDROID_SDK_ROOT`.

- `bash android-test/build.sh --preflight`: local web tests, actual pure Java asset-origin/path/MIME regression, exact offline export check including bundled Hindi font. No APK/CI.
- `bash android-test/build.sh`: stock SDK compile, DEX, zipalign and disposable QA signing; verifies signature, aligned APK, package/API/manifest, **no Android permissions** and all packaged web bytes exactly equal the offline source export. Outputs `android-test/output/refresh/Ramayan-Dec28-QA.apk`, SHA256 and source revision. No Gradle, npm dependency download or emulator.
- Dedicated branch `qa/ramayan-dec28-phone`; local build only, no hosted workflow added. Main and earlier QA branches stay untouched.

The disposable QA key is **not a production/upload key**. The Dec 28 QA package installs beside earlier QA apps, including `org.gameqa.ramayan.phone.dec26qa`, with fresh isolated saves and no automatic profile transfer. Do not uninstall the old app; future builds of the same refresh package may still refuse in-place updates because signing keys are disposable. Verify the SHA256 before sideloading.

## Offline origin and saved progress

One WebView loads only bundled files at `https://appassets.androidplatform.net/assets/index.html`; strict HTTPS origin/path/method/main-frame checks, no Internet permission or fallback, no file/content access, no mixed content, no native JS bridge, deny hardware/location requests, disable cookies. The bundled Tiro Devanagari font and Three.js are served offline with original licenses. App storage isolated from the browser and other app packages. Use only fictional local profile names/passphrases, never a real account or password. Both **Guest Atithi and named-profile completed missions persist** within this app/origin while app data stays. Reload/native Retry restarts the active mission, without deleting completed entries. Rotation retains one WebView (physical device cutout/keyboard/rotation still unverified). If Android's renderer process exits, the native Retry uses a fresh WebView at the same origin; this is not the same as the browser's already-tested WebGL context restore.

## Physical phone acceptance gates (pending)

- In airplane mode, launch the QA app, choose Guest and fictional named profile, run M1 and M15; confirm rendered gameplay, normal touch/camera, Hindi font, foreground objectives/controls. Record model, OS, WebView provider/version, launch latency and any blank screen.
- Portrait/landscape, compact controls and meditation panel, keyboard/profile login, mount/stealth/axe and final combat buttons. Test app switch and rotation during hold inputs; ensure no stale action, blind travel or timer progress after graphics loss. Complete one real mission, restart app, confirm only legitimately earned cards and persistent Atithi/named progress.
- Measure sustained frame pacing, memory and heat on physical Android; neither browser SwiftShader nor APK checks prove phone FPS or reliability. Native renderer process Retry must preserve completed QA progress, while in-progress mission restarts. Browser controlled WebGL context loss previously validated separately.
- System Back leaves the QA app; game Missions button returns to mission menu. Do not enter real credentials. No camera, microphone, network, contacts, financial or device permissions used.

Not a Play release, signing upload key, or proof of physical-phone acceptance. Separate real device checks and production packaging are required.

## Optional locked-landscape test variant

Default orientation is flexible; the app category is `game`. `QA_LANDSCAPE=1 bash android-test/build.sh` emits `android-test/output/landscape/Ramayan-Dec28-Landscape-QA.apk` and checksum under package `org.gameqa.ramayan.phone.dec28landscapeqa`, label **Ramayan (Dec28 Landscape QA)**. The optional dated landscape variant is not part of the delivered flexible APK receipt. Do not uninstall an existing test build. It uses only a temporary manifest to declare required landscape and `sensorLandscape` (both directions), and keeps the same fully qualified Activity, bundled game, permissions and exact offline origin. This optional package also starts with separate fresh storage. Existing configChanges handling is retained; physical rotation/cutout, keyboard, background/foreground and FPS measurements remain pending.

## Dec 28 build verification

Runtime review pin: 2ba51dd139e2c05ad33c4cafabb23f30c0e5413b. Exact-coordinate shared terrain sampling, M6 duplicate HUD writes and M3 finite NPC/collider motion are the new verified source fixes. The Dec 26 APK remains independently installed. No genuine M4 final-round/Guru/Continue/reload or physical FPS claim. The local build completed successfully using official Build Tools 36.0.0, SDK platform 36 and Java 21.


- File: `Ramayan-Dec28-QA.apk` (519,150 bytes); SHA256 `1df88f6ed69b8ae5b27f136a754c2c34285787e1b9a1b36b2c6ed9f9ad331e07`.
- Packaged ID `org.gameqa.ramayan.phone.dec28qa`, label Ramayan (Dec28 QA), version code 3 / name 0.3-dec28-qa. Fully qualified Activity `org.gameqa.ramayan.phone.GameActivity`, flexible orientation, app category game, hardware accelerated, debug only; min API 26, target 36, no declared permissions, no native libraries. No backup and no cleartext traffic declared.
- Disposable QA signer certificate SHA256 `3f997caf5aa2f97a19fd26b50e20fcc2f0b1272ae0351d622a1233d819bb8c05`; v2/v3 signature and standard plus 16 KiB-aware ZIP alignment checks passed. Never use it as a Play signing key.
- 91/91 serial Node tests, Java origin/traversal/navigation/MIME checks, static export 27 dependency edges, 31 exact packaged web assets verified independently byte-for-byte against original Git blobs at 2ba51dd. DEX, resources, icon and manifest checks passed. No Actions or deployment; no physical device launch, sustained FPS, heat, memory, or rotation validation.
