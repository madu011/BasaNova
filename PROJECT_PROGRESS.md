# BasaNova — Canonical Project Progress

> **This file is the single source of truth for progress across chats.**
> Last reconciled with GitHub `main`: 2026-12-10.
> Canonical overall implementation baseline: **90%**.
> Do not lower, recalculate, or replace this baseline with a release-readiness percentage merely because tests/build/device validation are still pending. Change it only after verified implementation work, and record the evidence and commit in the log below.

## How to resume in any new chat

1. Read this file first, then read the latest relevant section of `HANDOFF.md`.
2. Fetch the current GitHub `main` files and compare them with the last recorded commit; never assume a previous chat's claims are still current.
3. Keep **implementation progress** separate from **verification/release gates**.
4. Update this file and `HANDOFF.md` in the same work batch whenever meaningful work is completed.
5. Do not report tests as passed unless they were actually executed on the current commit. Do not report an APK as built unless the artifact exists.
6. Preserve the 90% baseline between chats. Raise it only when concrete implementation work is completed and committed. Never lower it due to unexecuted QA, APK build, or device validation.
7. Do not start Expo export or APK build until source work and QA are complete and the user authorizes that stage.

## 2026-11-25 — Free-first cleanup and build handoff

- Removed the optional remote Google voice endpoint from `App.js`; Serbian and English pronunciation now use only device-installed voices through `expo-speech`.
- Removed unused `expo-av` and `expo-file-system` dependencies. No payment gateway, subscription, in-app purchase, billing SDK, cloud AI API, or paid TTS integration is included in the current app source.
- Kept the Sinhala-to-Serbian MyMemory translator because the current integration uses its public endpoint without a paid API key. It requires internet, sends submitted text to that external service, and may be rate-limited; users are warned not to submit confidential text.
- Added QA guards that fail if paid voice endpoints, billing SDKs, or removed audio dependencies are reintroduced.
- Updated README and BUILD documentation to match the actual GitHub Actions workflow: content QA plus standalone installable Android **debug APK** artifact (`basanova-android-debug-apk`, 14-day retention).
- Commits: `8d63fee1540b54c7305446859f1fdd5f66b18ab4` (App.js), `cfd849785950ea1581ae4d5d245cee00fbc4b056` (package.json), `1051912332026c3a089b8e7e4117297d49484b9b` (QA guards), `1c154d1351e5cd5f3ecdb4a260e947a81024713b` (README), `87612f418b3d71509e8a06f57df0f094948bd8bc` (BUILD.md).
- Source inspection confirms the remote voice endpoint and its packages are removed. The QA workflow was triggered by the QA-script push path, but the current run status and artifact are not accessible through the available GitHub connection in this session. No QA pass or APK build success is claimed until the run/artifact is observed.
- Overall implementation baseline remains **90%**; QA, Expo validation, APK artifact and physical-device checks remain separate release gates.

- 2026-11-25 CI retry check: GitHub Actions run [45707505028](https://github.com/madu011/BasaNova/actions/runs/45707505028) was retried once. Both jobs again terminated before runner allocation (`runner_id: 0`, no steps executed); this is an infrastructure/quota/runner-availability failure, not evidence that the QA or APK build passed or failed on source. No artifact exists from this run. The current source was statically inspected for the removed voice endpoint and imports; actual Node QA/Expo/Gradle execution remains blocked until GitHub provides a runner.

## Overall implementation progress

**90% — confirmed project baseline, not a release certification score.**

| Workstream | Progress | State |
|---|---:|---|
| App foundation, navigation and visual shell | 90% | Implemented in source; device polish remains |
| Vocabulary and reference library | 95% | Search, filters, favourites and pagination implemented; editorial/TTS review remains |
| Serbian + English curriculum A1–C2 | 100% authored | 600 lesson records; content quality review remains |
| Lesson interactions and assessments | 90% | Practice, listening, retries and A1–C2 assessments in source; runtime checks remain |
| Local progress and persistence | 90% | AsyncStorage restore/save, sanitization and serialized writes in source; migration/device tests remain |
| Translation, speech and advanced services | 65% | Basic source paths exist; service/TTS and advanced functionality need completion/verification |
| Static QA/regression coverage | 90% | Extensive assertions authored; current QA command has not been executed |
| Executed automated QA | 0% | No current-commit pass recorded |
| Expo runtime validation | 0% | Not verified |
| Android APK build/install/device validation | 0% | Not started; intentionally deferred |

## Confirmed repository facts at this checkpoint

- Repository: `madu011/BasaNova`, branch: `main`.
- Curriculum source: 50 lessons per language × 2 languages × 6 CEFR levels = 600 lesson records.
- Assessment identity audit was added for 340 revision/final questions across A1–C2.
- `package.json` exposes `npm run qa:content`.
- `package-lock.json` was not found on `main` at the last check; dependency reproducibility/CI setup remains unresolved.
- The QA script has not been run in a Node checkout in this checkpoint. Its assertions are not claimed to pass.
- No current APK artifact or Android device validation is recorded.
- Latest known focused commits:
  - Assessment ID QA: `1abb2c225820c9e23337551be17a8855399f438e`
  - Language-switch preservation QA: `512a74b7f51dbd1599f44af615d46a86196d8be5`
  - Canonical progress QA guard: `5876843a3efe06d4230b0a741f40cf0d786d2b1d`
  - Canonical progress correction in HANDOFF: `bf34553de09900c886409028b5272104f2e17fe1`

## Remaining work — ordered

1. Finish the remaining source audit of exam answer-key consistency, lesson completion/restart behavior, tab/navigation state and local reset paths. Language-switch preservation has been source-audited and regression guards added.
2. Audit lesson/vocabulary content for duplicates, missing Sinhala meanings/readings, translation mismatches and incorrect answer keys; fix verified issues in grouped edits.
3. Resolve dependency lockfile and reproducible install configuration without introducing an unsafe `npm ci` workflow.
4. Execute `npm run qa:content` in a real Node checkout/runner; fix failures and record exact command, commit and result.
5. Run Expo validation after source QA.
6. Only after source work is complete and user authorizes: build APK, install on Android, and test navigation, lesson/retry/exam flows, persistence/restart, accessibility, speech and network/offline behavior.

## Progress change log

- 2026-11-24 — Baseline reconciled to the previously agreed **90% implementation progress**. Release/verification gates are tracked independently and must not reduce the implementation baseline.
- 2026-11-24 — Added global assessment ID QA for 340 A1–C2 revision/final questions (commit `1abb2c225820c9e23337551be17a8855399f438e`). This adds static coverage; it is not an executed QA pass.
- 2026-11-24 — Added a persistent cross-chat progress source (`PROJECT_PROGRESS.md`), linked it from README and HANDOFF, and added QA guards to preserve the agreed 90% implementation baseline. Commits: `fad588d3b97d857de3548b08e062b4e1cf96ddb5`, `5876843a3efe06d4230b0a741f40cf0d786d2b1d`, `08fc451858788cfe1ebc1ce223b43ce6a650ecb8`, `981d5eb05d38510c69e5e48c66f223691292e566`.
- 2026-11-24 — Audited language switching and added source regression guards confirming it preserves lesson answers, checked state, learned words and favourites while resetting only transient A2–C2 exam-submitted flags. Commit: `512a74b7f51dbd1599f44af615d46a86196d8be5`. QA still has not been executed.


## 2026-11-24 — lesson progress and navigation contract audit
- Audited the live `courseLessonProgress` calculation in `App.js`: a lesson is counted only when every practice item is both checked and correct, and its listening item (when present) is also checked and correct. The memo dependencies include language, answer map and checked map, so percentages recalculate as the learner changes course or answers.
- Audited the seven bottom-navigation entries and the home-screen route to the Serbian alphabet. No source defect was confirmed in these paths; added regression assertions for the exact seven unique tab IDs/order, a render branch for each tab, the alphabet entry point, and the lesson-progress completion/dependency contract.
- QA source commits: `d2efee8f453108e3dc8682bcc26a7bfd04d37f86` (initial guard addition) and `c2b7f716ae658116d2edb5d6b5c5518737f1d966` (corrected source matchers after review).
- These are static source assertions only. The QA command has not been executed; no test pass is claimed. No Expo validation, CI run, APK build or Android device test was started.
- Overall implementation baseline remains **90%**. This audit added QA coverage but did not justify changing the implementation estimate.


## 2026-11-24 — A1 listening retry defect fixed
- During the detailed retry-control audit, found two A1 listening retry handlers whose computed object keys were missing the closing quote around `-listen`. Corrected both answer-reset and checked-flag-reset keys in `App.js`.
- Verified the committed source now contains zero malformed key fragments and exactly six correctly formed listening retry answer resets plus six checked-state resets.
- App fix commit: `71a9004d0718cf68f96d97c838b2c860b4b240b3`. QA guard addition: `845389208de81ff7f85c1fd3a51a926f2eea8da0`; matcher simplification: `6c392a933352b7ccd9b7cdc84c9a5a142f85f1bc`.
- This was verified by inspecting the committed source text only. `npm run qa:content` and a JSX/JavaScript parser have not been executed, so syntax/runtime status is still unverified.
- Overall implementation baseline remains **90%**; the fix closes a specific source defect but does not certify the full lesson flow.


## 2026-11-25 — Android build workflow enabled
- User explicitly authorized completing the remaining work and starting an Android build.
- Updated `.github/workflows/android-apk.yml` so pushes to `main` automatically run two independent jobs: dependency install + `npm run qa:content`, and a signed installable Android debug APK build using Expo prebuild + Gradle `assembleDebug`.
- The workflow creates a lockfile in the ephemeral CI checkout before `npm ci`; it does not commit a generated lockfile or change the 90% implementation baseline.
- Workflow commit: `5da228d6f96062fef21d15e2402c96b901f06740`.
- Build is configured to upload `basanova-android-debug-apk` as a GitHub Actions artifact (14-day retention). A successful artifact has not yet been observed/downloaded in this session; do not provide a fabricated APK link or claim build success.
- The GitHub connector's commit-run lookup returned no runs because that endpoint only returns pull-request-triggered runs; it does not confirm that the push-triggered workflow failed or succeeded.
- No local Expo/Gradle build was run. The actual QA and APK job outcomes remain pending external CI execution.


## 2026-11-25 — bidirectional translation and lesson-audio audit
- Confirmed repository visibility is `public` through the GitHub repository API.
- Updated `App.js` so the translator can switch between Sinhala → Serbian (`si|sr`) and Serbian → Sinhala (`sr|si`), with direction-aware translation history and language-appropriate output handling. Commits: `969a4fdc71106c544b1b46d48115fa4a96b8dcc2`, `aeb276d7b1921f3ac0ea314c1847c5c3519908e9`.
- Static source review found individual word playback in the A1–C2 lesson renderers (nine `speak(item.word, ...)` call sites) and existing sentence/example playback. Added QA assertions for both translator directions and vocabulary word playback: `584ac09745fbb081b6366f1770de906568e9effd`.
- These are source changes and static inspection only. The newly triggered GitHub Actions runs have not yet completed; no QA pass or APK build success is claimed.
- The previously generated BasaNova icon image is not available as a repository file in the current GitHub checkout. Before wiring the exact same image into Android launcher/adaptive icon and in-app branding, request that the user upload the generated icon image as a chat attachment.
- Next: obtain the exact icon image attachment; inspect/align app icon, splash and in-app brand usage; check latest Actions runs and fix actual QA/build failures; update progress only after verified implementation and release checks.


## 2026-11-26 — prevent accidental Actions/APK usage
- Audited the current workflow against the source-only QA-first project rule and found it still triggered on pushes and ran QA/APK jobs independently. This contradicted the documented manual-only policy and could consume Actions usage during ordinary source edits.
- Updated `.github/workflows/android-apk.yml`: only manual dispatch is allowed; content QA is the default job; the Android APK job is opt-in via `build_android_apk` and depends on successful QA. Normal pushes no longer start CI or APK builds.
- Updated README.md and BUILD.md to explain the manual QA-only default and explicit APK opt-in.
- Workflow commit: `44e043575b3da4cd15174f57f1b99a48c4e044ec`. Documentation commits follow this entry.
- No QA, Expo validation, APK build, or device test was run. The workflow change is source/configuration work only. The GitHub Actions runner-allocation restriction remains unresolved; do not claim the app is error-free or tests passed.
- Implementation baseline remains 90%; release verification is tracked separately.


## 2026-11-26 — daily mission duplicate-XP fix
- Source review found a race in `completeMission`: rapid repeated taps before React committed the next render could pass the stale `missionDone` closure and award the same mission's XP more than once.
- Added a synchronous `missionDoneRef` guard. The ref is restored from the current-date saved missions and cleared on local-date rollover; invalid mission indexes and already-completed missions are ignored.
- Added source regression assertions for duplicate guarding, restore synchronization and daily rollover.
- App fix commit: `8a3c3211be2e4952021ffa44ee76abea5be88b41`. QA guard commit: `a33c82d4d2fd90b7943bd0688ac9af9321c275cc`.
- Verified by inspecting the committed source and QA assertion text only. The QA command has not been executed; no runtime or device pass is claimed.


## 2026-11-26 — prevent learner actions racing progress restore
- Source review found that the main app UI was interactive while AsyncStorage restoration was still pending. A learner could select a language, complete a mission, or answer a question before the saved snapshot loaded, then have those early actions overwritten by restored state.
- Added a non-interactive BasaNova loading screen while `storageReady` is false. Main app navigation and actions render only after restore settles.
- Added a regression assertion that the loading gate appears before the main interactive render.
- App fix commit: `9b26d46ac516618f96b05237a910cb057f6ce5d6`. QA guard commit: `1a85cd455eca112fc25d242d988b16d49309f117`.
- Source and assertion text inspected; QA command and device behavior remain unverified.


## 2026-11-26 — QA-only dependency compatibility check
- Moved `npx expo install --check` into the default QA job so a QA-only run verifies Expo package compatibility without generating a native project or building an APK.
- Removed the duplicate compatibility step from the opt-in APK job; it now inherits the successful QA gate.
- Workflow commit: `58ff981ee762ad6d42acdb1d3cee49f88015bb7b`.
- Workflow has not been run in this session. No QA/Expo result is claimed.


## 2026-11-26 — daily mission rollover while app remains foregrounded
- Follow-up review found the date rollover was only checked when React Native emitted an `AppState` transition to active. If the app stayed open across local midnight, the mission guard could still treat yesterday's completed missions as today's and block new completions.
- Updated `completeMission` to compare the current local date before checking the duplicate guard. On a date change it updates the persisted date ref and clears both the synchronous guard and visible mission list before processing the new tap.
- Added a regression assertion for foreground rollover.
- App commit: `934b70f87632efb1b3126939f788927972e0d913`; QA assertion commit: `cccb400445145a6971bb238a7c0243e562eb9c5c`.
- Source inspection only; QA has not been executed.


## 2026-11-26 — assessment QA count correction
- Source audit found a guaranteed false failure in the global assessment identity check: it required every language/level group to contain 30 items, but A1 intentionally has a 20-question final exam per language and no separate 10-question A1 mixed-revision assessment in that formal bank. A2–C2 each have 10 mixed-revision plus 20 final questions per language.
- Updated the expected group count to 20 for A1 and 30 for A2–C2. Kept the global total at 340 and clarified the expected composition: 40 A1 final questions plus 300 A2–C2 revision/final questions.
- QA source commits: `8ff5e39246c84aacb8d080a258185f60415acc2f` (format-tolerant daily rollover regression assertions) and `bbd1cb0f8374762c94579acdcb787ba0c2f1ef81` (correct A1 vs A2–C2 assessment counts).
- This was a QA-script defect, not a learner-facing app defect. Automated QA remains unexecuted.


## 2026-11-26 — B1/B2 assessment listening-bank repair

- A focused answer/audio audit found verified content defects in B1 final listening items: both Serbian and English Q4 had an answer describing the previous job rather than the spoken current job; both Q8 answer keys described a rain delay instead of the spoken plan change; English Q16 used Sinhala phonetics as the audio text; English Q20 also used Sinhala phonetics as audio and an unrelated topic label as its reading guide.
- Corrected the B1 answer options, explanations, spoken English source sentences and Sinhala pronunciation guides. B1 fixes: `6250c993e212d3d73d1c3104bbbd4aa03b5c79bc` and `7fc693f52e57983dab9eddc521384309805e5234`.
- A similar audit found B2 final listening Q18–Q20 in both languages had all reused Q17's answer options, answer key, explanation and/or pronunciation guide. Replaced them with translations and phonetic guides matching each actual spoken sentence. B2 fix: `105e794dcd3bbff3811069463edee5ecd6725e2a`.
- Added static regression assertions for the repaired B1/B2 question IDs, correct options, explanations and Sinhala pronunciation guides. QA guard commit: `47740de3a105c60396ac899a206ad7ac4a5e5124`.
- Follow-up source inspection confirms all six B2 items now have distinct listening pronunciation guides and aligned correct options; B1 English Q20 now stores the English sentence as audio text and Sinhala phonetics as its reading guide. This is source inspection only; `npm run qa:content`, Expo validation and APK build have not yet been executed.
- The user has now explicitly authorized completing the full build. Preserve the QA-first gate: run QA first, then opt into the Android debug APK only if QA passes. The available GitHub connection can inspect runs but does not expose a workflow-dispatch action; do not claim a run or artifact until one is actually observed.
- Overall implementation baseline remains **90%**; release verification remains separate.


## 2026-11-27 — Full content QA passed; Android debug build running

- Repaired the A2 contextual-meaning validator so words with multiple legitimate Sinhala meanings are checked against all course meanings, rather than whichever duplicate appears last.
- Repaired Serbian B1 exam alignment: standardized `iskustvo` as a Serbian headword with both Sinhala senses, aligned `rešenje` readings, and corrected the solution example.
- Repaired Serbian/English B2 assessment vocabulary alignment for `uzorak`, `pristrasnost`, `prilagođavanje`, `uključenost`, and `inovacija`.
- Fixed the double-escaped lesson-number regex in the Serbian B2 lesson post-processing so lessons 26–50 now regenerate Sinhala pronunciation and example-reading fields as intended.
- Repaired C2 final-exam vocabulary headwords in lessons 22, 24 and 40 for both Serbian and English, including `tematizacija`, `ekvivalencija`, `foreignization`, and `simultano prevođenje`.
- Updated the QA lesson-number parser to accept the established `C1 · N ·` / `C2 · N ·` title format.
- GitHub Actions run **45914025009** on commit `54b0dafd9be1030f04f153b04ca10048970e65c5`: dependency installation PASS, Expo dependency check PASS, `npm run qa:content` PASS. Android native prebuild PASS; Gradle `assembleDebug` is still in progress. No APK artifact has been confirmed yet.
- Do not mark APK build or device verification complete until the workflow reports success and the artifact is available.


## 2026-11-27 — Android debug APK build succeeded

- GitHub Actions run **45914025009** completed successfully on commit `54b0dafd9be1030f04f153b04ca10048970e65c5`.
- Content/source QA: PASS. Expo dependency compatibility: PASS. Android prebuild: PASS. Gradle `assembleDebug`: PASS. Artifact upload: PASS.
- Uploaded artifact: `basanova-android-debug-apk` (artifact ID `15161592583`, 38,944,879 bytes ZIP; expires 2026-12-11).
- Retrieved and extracted APK: `BasaNova-debug.apk` (113,112,449 bytes). ZIP integrity check passed; file identifies as an Android package. SHA-256: `e83efe4d0b414c6472cf4e2abc14244f387085983caba5684b9caa555979ab30`.
- No Android device installation or runtime smoke test has been performed yet. Keep device verification marked pending.


## 2026-11-29 — standalone Android APK startup packaging correction
- Root cause of the reported red screen: the available install artifact was a Debug APK. React Native Debug builds expect Metro; installing one without a running Metro server produces the `Unable to load script` message.
- Both Android workflows now generate a clean Expo native project and run Gradle `assembleRelease`, not `assembleDebug`.
- Added hard build gates requiring `assets/index.android.bundle` inside the APK and a successful Android APK signature verification with `apksigner`.
- Artifact name is now `basanova-android-standalone-apk`; documentation points to `app-release.apk` and explains Metro-free startup.
- Commits: `0f866acd7e1d4af1447cd51a1cce827fe9a8f46c`, `ccd47b34f0c79938bcbe41e76bf18e9ef2418d91`, `930f3a1ca65254750a0e633a02ada26758956299`.
- Validation run [46312443129](https://github.com/madu011/BasaNova/actions/runs/46312443129) is in progress. Do not claim a successful APK until Release assembly, embedded-bundle check, signature check and artifact upload all pass.
- Android physical-device launch with Metro stopped remains pending. Implementation baseline remains 90%; release verification is tracked separately.


## 2026-12-02 — language-selection responsiveness audit
- Reviewed the reported Android home-screen screenshot and traced the language-card handler in `App.js`. Both cards call the same `choose("Serbian"|"English")` path and correctly target the course home tab.
- Found avoidable heavy synchronous work on first selection: the app eagerly built/deduplicated/sorted the full vocabulary index and scanned lesson completion across the full 600-lesson curriculum even while the learner was on Home.
- Changed both computations to run only when their respective Vocabulary or Progress tab is opened. Added static regression assertions to `scripts/content-qa.mjs` for the deferred computations and language selection route.
- Commits: app `08f6da91dc11a9593a3d2e875237c7f0d0650e21`; QA assertions `69deae615ecd11ed2420e8a84e36011e73db1e60`.
- Source edits are committed. Automated QA, Expo validation, APK build and Android device launch have **not** been run for these latest commits; no runtime fix is claimed as verified yet.
- Icon audit: `app.json` currently has no `icon` or Android `adaptiveIcon` configuration, and `assets/icon.png` / `assets/adaptive-icon.png` are absent. The approved visual has been generated and resized locally, but the PNG has not yet been committed to the repository. Do not claim the installed launcher icon is fixed until the actual image asset and Expo config are committed and a new Release APK is verified.
- The previously verified standalone APK (workflow run `46312443129`) predates these commits and does not contain these latest changes.

## 2026-12-02 — lesson-screen rendering reduction
- Follow-up source audit confirmed the Learn tab rendered the A1, A2, B1, B2, C1 and C2 lesson banks together. This created an unnecessarily large native view tree on entry to the lesson screen and was a plausible cause of freezes on lower-memory Android devices.
- Added an explicit CEFR level selector. Only the selected level's lesson panel is mounted; language selection resets the level to A1. Existing lesson IDs, answer keys and progress storage keys are unchanged.
- App commit: `b8da0481d03a9690d377dfd556855a77fc200060`.
- Added static source regression assertions for the six-level selector and one-level-at-a-time rendering: QA commit `79c6a3f797ade241922415ac3877298536b5303c`.
- Verified by re-fetching App.js and QA source and checking the six conditional branches are present. The QA script has **not** been executed; no Android runtime or device pass is claimed.
- Approved app icon image is still not committed as an Expo asset. `app.json` still lacks `icon` and Android `adaptiveIcon` configuration; launcher icon replacement remains outstanding.

## 2026-12-02 — CEFR screen performance fix and verified standalone APK
- Found that the Learn screen mounted A1–C2 lesson content together. Added a CEFR selector and conditional rendering so only one level's lesson content is mounted at a time; selecting a language resets the selected level to A1. Existing lesson IDs and progress storage keys are preserved. App commit: `b8da0481d03a9690d377dfd556855a77fc200060`.
- Added source regression checks for the selector and one-level-at-a-time rendering. QA script was also corrected to avoid duplicate `appSource` declarations and to match the current language-switch and deferred-progress implementations. Relevant QA commits: `205210e231805d1c5d1125eb757bdee6f5f5491f`, `f9ed1cee2573ccc08666cc744824c9db86f372c5`, `b19dde8c9364952dea61cf775fec40069fbfa263`.
- Release bundling exposed malformed JSX in the new conditional sections. Fixed the A1 selector wrapper, added fragments for A1–C2, closed the C1 outer panel, and balanced C2 closing tags. Final app commits: `831347662bfbcb3d2f2c9559d25941aa650cb666`, `b77ddc47cfaabe2cba06154d91a1ef9aa90a296f`, `a6c2f6d04c9a455ad58c7cec5d528cee342000cc`, `beba4dc0eb03c45925acac22b2463444e0484ebe`.
- Final CI run: `46807980381` at commit `fb9bc3bcc92fa2fb1fea7a023ac8f79764d63d6e`. Content QA PASS; Expo compatibility PASS; Expo prebuild PASS; Gradle `assembleRelease` PASS; embedded JS bundle verification PASS; APK signature verification PASS; artifact upload PASS.
- Artifact: `basanova-android-standalone-apk`, ID `15570310761`, 25,759,312-byte ZIP, expires 2026-12-16. Extracted APK: `app-release.apk`, 58 MB; SHA-256 `e653810e3f37d6d2400a70146dfb307da65fe28ce5f52e4fd0a740388f7d15aa`.
- Still not verified: actual install/launch and in-device smoke test. The requested 512×512 icon file is available in the conversation workspace but is not committed in the repository; `app.json` still has no `icon`/Android `adaptiveIcon` configuration. Do not claim the installed launcher icon has been updated or device launch is proven.
- Implementation baseline remains 90%; release gates are now CI-green, with device verification and icon integration outstanding.


## 2026-12-02 — Book loading, navigation and translator follow-up
- Replaced synchronous all-level vocabulary indexing (A1–C2) on the Book screen with selected-level loading in batches of five lessons. The loader is cancelled and its vocabulary entries are released when leaving Book; only the currently selected CEFR level is scanned.
- Gated A2 assessment generation and Serbian B1/B2 assessment alignment to the active Learn screen after placement, avoiding course-wide work from unrelated screens.
- Translator requests now support cancellation on navigation/unmount, a 15-second timeout, stale-response protection and a 500-character input limit.
- Committed the user-provided BasaNova icon as `assets/icon.png` (192×192 optimized PNG); Expo icon and Android adaptive-icon configuration point to that asset. App version: `0.2.1`; Android `versionCode: 4`.
- Removed automatic push-triggered GitHub Actions runs; standalone APK builds require the manual `build_android_apk: true` input.
- Source commit: `88267e699a10590e8512922eae7f9351ad4cb2b6`. Source and asset were re-fetched from GitHub after commit. Regression QA files were updated, but the latest QA scripts have **not yet been executed**. No APK was built and no Android device launch/navigation test is claimed.
- The earlier green CI run at `fb9bc3bcc92fa2fb1fea7a023ac8f79764d63d6e` predates this follow-up and does not verify this commit.

- Translator follow-up commit: `88267e699a10590e8512922eae7f9351ad4cb2b6`. Switching Sinhala/Serbian direction cancels the in-flight request; a real 15-second timeout now shows a retry message. QA assertions cover both cases.


## 2026-12-02 — paged lessons, navigation polish and versioned app updates
- Fixed the Home render crash caused by the undefined mission icon array.
- Stabilized the empty words dependency used when no language is selected.
- Added recoverable Book loading with short batches, cancellation guards and a retry path.
- Replaced the default long lesson view with a reusable page-by-page viewer for Serbian and English A1–C2 lessons. Vocabulary is presented in threes, examples/dialogue in twos, listening and every practice question each have their own page. Numbered step controls, Back/Next and a completion gate let the learner revisit previous sections without losing saved answers.
- Collapsed the study guide by default. Legacy reference and revision/exam content remains available through an optional extra-material section.
- Equalized bottom navigation icon containers, font sizes, label line heights, touch areas and selected markers.
- Added GitHub Release version checking and APK download from Home. Added an automatic QA → standalone APK → versioned GitHub Release pipeline.
- Version target: `0.2.2`, Android `versionCode 5`.
- Current source QA/build run `46941583088` was in progress at the last check. This is not yet a verified QA pass or built APK; install/update flow still needs a real Android device test.


## 2026-12-02 — latest verification checkpoint (main: 3eaa85d6d6425d0832216420c20ee86551695fcd)
- Implementation changes committed: Home mission icon crash fix, stable language-reset dependency, Book loading batching/cancellation/error retry, bottom navigation alignment, stepwise LessonPager for all CEFR lesson tracks, one-page-per-practice-question flow and GitHub Release version checker/publisher.
- Existing lesson progress/answer keys are reused. Optional legacy revision/exam/reference content remains available behind a collapsed extra-material toggle.
- Current target version: Expo/package `0.2.2`, Android `versionCode 5`.
- QA findings were corrected during this session: old 5-lesson batch assertions changed to 3; bottom-nav accessibility/style assertions changed to match the fixed-size icon layout; lesson pager assertions became whitespace-tolerant; finish-page completion check now inspects `LessonPager`; Book retry JSX missing close brace was fixed.
- Latest observed run `46942860435` failed on the earlier pre-fix App.js snapshot (JSX parse error in the Book retry fragment). The fix is now committed. No current-head QA pass, APK artifact or `v0.2.2` release has yet been confirmed.
- Keep the canonical overall implementation baseline at **90%**; this is not a release-readiness score. Release QA, APK generation and physical-device verification are separate, pending gates.


## 2026-12-02 — final JSX fix and release-gate status
- Fixed the actual App.js parse defect found by CI: the Book loading retry JSX fragment was missing its closing expression brace. Commit: `5fef9325853379d1d9ade8c2118e447d4eb8eed1`.
- The one-time QA/release workflow now also runs lesson-page/navigation regression QA and publishes a versioned GitHub Release asset after a successful standalone APK build. Workflow commit: `44a38d5588e03a0cdc682f53bc058d5d0dead728`.
- The latest observed parser failure run `46943246851` checked a commit before the Book JSX correction; no completed CI run or APK artifact for the latest source has been observed yet.
- Current implementation target remains version `0.2.2` / Android `versionCode 5`. QA, APK release and physical-device verification remain pending; keep implementation baseline at **90%** until verified work justifies a change.


## 2026-12-03 — bilingual alphabet and verb reference implementation
- Added Serbian/English alphabet-learning screens and a CEFR-selectable verb-use reference (A1–C2), linked from Home and within Learn/LessonPager.
- Serbian alphabet shows both Latin and Cyrillic forms with separate script ordering. English A–Z is displayed in order. Each letter entry provides pronunciation guidance, example word, Sinhala meaning and TTS playback.
- Verb guide contains person-based verb forms and example sentence patterns, including positive, negative and question forms where relevant.
- Added source QA for the screens and content, and added their files to the GitHub Actions path filter. Version target is 0.2.6 / Android versionCode 9.
- The latest workflow run was still pending when this note was written; earlier QA found and corrected a stale alphabet-title expectation. Do not report QA/APK/device verification as complete until the current-head run passes.
- Keep canonical implementation baseline at 90%; runtime and device verification are separate.

## 2026-12-03 — warm dark UI, raised controls and native motion
- Updated dark theme to charcoal/sage/amber and matched splash/adaptive icon backgrounds; removed previous navy/blue dark-theme colors.
- Added depth styling to main buttons/cards and border-only raised styling to repeated alphabet/verb controls to keep list rendering light.
- Added 155 ms tab fade/vertical settle and 135 ms lesson-page fade/short horizontal slide using native-driver opacity/transform animation. No new dependency or layout animation introduced.
- Added native startup, vocabulary and translator loading indicators.
- Version target: 0.2.7 / Android versionCode 10.
- Added CI regressions for color tokens, native-driver animations, loading feedback, button depth and splash/adaptive icon colors. Latest Actions run 47028786808 was in progress when recorded; APK and Android-device performance verification remain pending.
- Preserve the overall implementation baseline at 90%; QA, APK release and physical-device responsiveness remain separately tracked.


## 2026-12-10 — learning journey and lesson screen redesign

- Added a dedicated placement/journey/lesson-list/lesson-page flow for Serbian and English A1–C2.
- The selected level's lesson list uses the existing lazy lesson registry; lesson IDs, answer keys, saved checks and completion logic are reused.
- Added visual section icons. Vocabulary groups contain three items; grammar terms, examples and dialogue groups contain two; listening and each practice question remain separate pages.
- Applied an amber/cream default theme plus a warm charcoal/amber dark theme; retained manual theme switching and lightweight native-driver transitions.
- Version target: 0.3.8 / Android versionCode 21. QA, APK build/release and device validation remain separate gates.
- Preserve the canonical implementation baseline at **90%** until current-commit verification supports an evidence-based adjustment.


## 2026-12-11 — animated game-style step-by-step journey

- Added a native-driver pulse to the current CEFR route marker and a moving sparkle, with subtle alternating level-card offsets.
- Lessons within a selected level now unlock sequentially using the existing saved answer/check maps. Completed lessons remain available for revision; the first incomplete lesson is playable; later lessons are locked.
- Added a visible next-step label and lesson progress bar. Fixed zero-practice completion to match the main app logic.
- No lesson IDs, lesson records or saved progress keys changed.
- Version target: 0.3.9 / Android versionCode 22. QA, APK build/signature and device smoke tests remain separate gates.


## 2026-12-12 — A2 assessment crash fix

- Preserve listeningPractice in compact A2 records; safely handle missing tasks/empty pools; add exact regression assertions. Target v0.4.0 / Android versionCode 23. QA/build/device retest pending.


## 2026-12-12 — Full-screen lesson scroll and layout correction

- Confirmed clipped lesson content was caused by missing vertical scrolling within LessonPager and a disabled app-level ScrollView wrapping the immersive screen.
- Full-screen lessons now use a dedicated flex View, hide the global BasaNova header and provide nested vertical scrolling for each page's content. Target v0.4.1 / Android versionCode 24.


## 2026-12-17 — Lesson selection state-preservation fix

- Fixed the full-screen state toggle remounting LearningJourney and resetting its internal navigation to the beginning of the course.
- Keep one app-level ScrollView mounted across full-screen transitions; update only its scroll and layout props. Added regression tests. Target v0.4.3 / Android versionCode 26.
