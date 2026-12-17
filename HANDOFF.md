# Latest continuation checkpoint — 2026-11-26

## 2026-11-26 — current grouped fixes
- Workflow safety: `.github/workflows/android-apk.yml` is manual-only. QA runs by default and now includes `npx expo install --check`; APK build is opt-in and gated on QA success. Normal pushes do not trigger Actions or APK jobs. Workflow commits: `44e043575b3da4cd15174f57f1b99a48c4e044ec`, `58ff981ee762ad6d42acdb1d3cee49f88015bb7b`.
- Documentation updated to match the manual QA / optional APK workflow: README commit `83f2c9cfe5be72014d47e619bd2a88ece088f4a9`; BUILD commit `968da6a6e596bfb3a81cdc1e853ed58829c171be`.
- Daily mission race: rapid taps could award duplicate XP because `completeMission` read a stale React state closure. Added synchronous `missionDoneRef` duplicate guard, restore synchronization and local-date rollover clearing. App commit: `8a3c3211be2e4952021ffa44ee76abea5be88b41`; QA guard commit: `a33c82d4d2fd90b7943bd0688ac9af9321c275cc`.
- Progress log update recorded in `PROJECT_PROGRESS.md`.
- Source review confirms the new mission guard and QA assertions are present. No Node QA, Expo validation, APK build or Android device test has run. Do not claim the app is error-free until those checks pass.
- Previous Actions jobs failed before runner allocation (`runner_id: 0`); this is an infrastructure/availability blocker, not a source test result.

## 2026-11-26 — progress restore interaction race fix
- Found that the app rendered interactive screens before AsyncStorage restore completed, allowing user actions to be overwritten by the late saved snapshot.
- Added a non-interactive loading screen until `storageReady` becomes true; added a QA regression assertion for the render gate.
- App commit: `9b26d46ac516618f96b05237a910cb057f6ce5d6`; QA guard: `1a85cd455eca112fc25d242d988b16d49309f117`.
- Source inspected only; no QA execution, Expo validation, APK build or device test.

## 2026-11-26 — foreground daily mission rollover fix
- Found that a date rollover was only detected on AppState becoming active. If the app stayed foregrounded across midnight, yesterday's mission guard could block today's mission completions.
- `completeMission` now checks local date on every mission tap and clears the guard/list before handling the new day's tap. Regression assertion added.
- App commit: `934b70f87632efb1b3126939f788927972e0d913`; QA assertion commit: `cccb400445145a6971bb238a7c0243e562eb9c5c`.
- Source inspected only; no automated run or device verification.

## 2026-11-26 — assessment QA count correction
- Fixed the global assessment identity check: A1 has 20 final questions per language; A2–C2 each have 30 formal assessment questions (10 revision + 20 final). The total remains 340 across both languages.
- This removes a guaranteed false QA failure; it does not change learner-facing assessment content.
- QA source commits: `8ff5e39246c84aacb8d080a258185f60415acc2f` (format-tolerant daily rollover assertions) and `bbd1cb0f8374762c94579acdcb787ba0c2f1ef81` (A1 vs A2–C2 assessment counts).
- Automated QA still has not been executed.

## Current instruction and next work
The user asked to fix all remaining BasaNova errors. Continue grouped source audits, preserving Serbian/English course data and learner progress keys. Do not start Expo export or APK build unless the user explicitly authorizes that final build step.

1. Continue auditing assessment key consistency, reset/retry state and lesson completion.
2. Review QA assertions for schema assumptions and expand checks only where grounded in the app's actual data.
3. Review dependency reproducibility and app config.
4. When a runner is available, run QA only first and fix every reported failure. Keep APK build opt-in and deferred until QA is clean and separately authorized.

---



## 2026-11-26 — B1/B2 assessment listening-bank repairs and build authorization
- Fixed B1 final listening Q4 and Q8 answer translations for both Serbian and English; fixed English Q16 and Q20 audio/reading fields. Commits: `6250c993e212d3d73d1c3104bbbd4aa03b5c79bc`, `7fc693f52e57983dab9eddc521384309805e5234`.
- Fixed B2 final listening Q18–Q20 in both languages: replaced repeated Q17 answer choices/keys/explanations and repeated pronunciation guides with question-specific content. Commit: `105e794dcd3bbff3811069463edee5ecd6725e2a`.
- Added static regression checks for these defects: `47740de3a105c60396ac899a206ad7ac4a5e5124`.
- Inspected the committed source and confirmed the B1/B2 corrected fields. This is not an executed test pass.
- User explicitly authorized the full build. Continue with the QA-first release gate; do not start APK build unless the current-commit QA workflow passes.
- The available GitHub connector has no workflow-dispatch action, so the manual workflow must be started from GitHub Actions UI. No QA result or APK artifact is yet confirmed.

## Current next steps
1. Continue the remaining content and source audit; avoid speculative changes.
2. Run **BasaNova QA and Android APK** from GitHub → Actions → select the workflow → **Run workflow** with `build_android_apk=false` first.
3. If content QA and Expo compatibility both pass, run the same workflow with `build_android_apk=true`; inspect the completed run and download the `basanova-android-debug-apk` artifact.
4. Install and verify the APK on Android; only then record device verification.


## 2026-11-27 — QA passed; Android debug APK build in progress
- Current verified commit: `54b0dafd9be1030f04f153b04ca10048970e65c5`.
- GitHub Actions run: [45914025009](https://github.com/madu011/BasaNova/actions/runs/45914025009).
- Passed steps: npm dependency install, Expo dependency compatibility, content/regression QA, Android prebuild.
- Current step at handoff: `./gradlew --no-daemon assembleDebug` is running. Artifact upload is pending. Do not report APK ready until job and upload succeed.
- Recent fixes: A2 contextual vocabulary QA, B1 Serbian headword/meaning alignment, B2 pronunciation regeneration regex and assessment word alignment, C2 final-exam headwords, and C-level title numbering QA.
- After build completion, confirm the `basanova-android-debug-apk` artifact and update this handoff. Device installation and smoke testing remain separate tasks.


## 2026-11-27 — Android debug APK build succeeded
- Run `45914025009` completed successfully: QA, Expo compatibility, Android prebuild, Gradle assembleDebug, and artifact upload all PASS.
- GitHub artifact: `basanova-android-debug-apk`, ID `15161592583`, expires 2026-12-11.
- Extracted local APK: `/mnt/data/BasaNova-debug.apk`, 113,112,449 bytes. ZIP integrity passed and file is recognized as Android APK. SHA-256 `e83efe4d0b414c6472cf4e2abc14244f387085983caba5684b9caa555979ab30`.
- Remaining: install on an Android device and smoke-test onboarding, language switching, lessons, assessment, progress persistence, and TTS/audio. Do not claim device verification until actually tested.


## 2026-11-29 — standalone Android bundle startup fix
- Diagnosed the installed app's red-screen error: `Unable to load script` / Metro connection instructions. The app was being delivered through the Debug APK workflow; the Debug variant expects Metro and is not the correct standalone install artifact.
- Updated `.github/workflows/android-apk.yml` and `.github/workflows/one-time-release.yml` to build the Release variant with `assembleRelease`, then fail the job unless `assets/index.android.bundle` is present and `apksigner verify` succeeds.
- Changed the artifact to `basanova-android-standalone-apk` containing `app-release.apk`; updated `BUILD.md` with correct install instructions and explicit Metro-free startup expectation.
- Commits: `0f866acd7e1d4af1447cd51a1cce827fe9a8f46c` (manual QA/build workflow), `ccd47b34f0c79938bcbe41e76bf18e9ef2418d91` (one-time workflow, triggers the validation/build run), `930f3a1ca65254750a0e633a02ada26758956299` (build documentation).
- GitHub Actions run [46312443129](https://github.com/madu011/BasaNova/actions/runs/46312443129) started on `ccd47b34f0c79938bcbe41e76bf18e9ef2418d91`. At handoff, content QA was still running; no Release APK or bundle/signature verification has yet been confirmed.
- Physical-device verification remains required: install the new APK (uninstall the older debug build first if Android reports a signing conflict), turn Metro off, launch BasaNova, and smoke-test lessons, navigation, local progress and speech.


## 2026-12-02 — language selection and launcher icon follow-up
- Latest app commit: `08f6da91dc11a9593a3d2e875237c7f0d0650e21`. Deferred full vocabulary indexing until Vocabulary opens and the 600-lesson progress scan until Progress opens, reducing unnecessary work immediately after choosing Serbian or English.
- Latest QA assertion commit: `69deae615ecd11ed2420e8a84e36011e73db1e60`. Added source regression checks for lazy loading and language-card navigation.
- These checks have not yet been executed. Next: run the manual QA workflow with APK build disabled; fix any failures; then run the release APK workflow only after QA passes and the icon asset is committed.
- Launcher icon remains incomplete: `app.json` has no icon/adaptiveIcon entries and no committed icon asset exists. The generated visual still needs to be added as repository PNG assets before Expo prebuild.
- Device-level tap test remains required for both language cards, vocabulary, progress, lessons, speech and persistence. Do not report the app as fully fixed until that is done.

## 2026-12-02 — latest verified release checkpoint
- Current tested source commit: `fb9bc3bcc92fa2fb1fea7a023ac8f79764d63d6e`.
- GitHub Actions run `46807980381` completed successfully. Content QA, Expo dependency compatibility, Expo prebuild, Release APK build, embedded JS bundle check, APK signature check and artifact upload all PASS.
- Artifact `basanova-android-standalone-apk` ID `15570310761`, expires 2026-12-16. Extracted APK size 58 MB; SHA-256 `e653810e3f37d6d2400a70146dfb307da65fe28ce5f52e4fd0a740388f7d15aa`.
- App performance fix: Learn screen now mounts one selected CEFR level at a time; switching languages resets to A1 without changing saved lesson/progress IDs. JSX corrections were verified by the successful release bundle.
- Remaining external checks: install/launch and smoke test on a real Android device. The requested app icon is not yet configured in `app.json` or committed under `assets/`; do not claim launcher-icon integration.
- Keep the 90% implementation baseline. CI release gate is green; device and icon tasks are separate and outstanding.


## 2026-12-02 — latest Book/navigation fix (supersedes earlier icon and CI notes)
- Current source commit: `88267e699a10590e8512922eae7f9351ad4cb2b6`.
- Book now scans only the selected CEFR level in five-lesson batches, yields between batches, cancels outstanding work on navigation and clears its in-memory index when leaving the screen.
- A2 assessment creation and B1/B2 Serbian assessment alignment are gated to the active Learn screen. Translator network requests are cancellable, have a 15-second timeout, reject inputs over 500 characters and ignore stale responses.
- The user-provided BasaNova icon is committed at `assets/icon.png`; `app.json` configures Expo and Android adaptive icon to use it. Icon is 192×192 optimized PNG. App version `0.2.1`, Android versionCode `4`.
- Automatic push-triggered actions were disabled. Run the manual QA workflow first. Start a standalone APK build only by explicitly setting `build_android_apk: true` after QA.
- The QA source was updated but has not yet been executed against the current commit. The prior successful CI run is for an older commit and must not be treated as verification for this one. No APK was generated in this pass and real-device launch/back-navigation testing is still required.

- Translator follow-up commit `88267e699a10590e8512922eae7f9351ad4cb2b6`: direction changes cancel active requests; timeout is surfaced to the learner as a retryable message. QA assertions were updated. These checks remain unexecuted; no APK/device run is claimed.


## 2026-12-02 — paged learning UI, Home/Book fixes and GitHub update releases
- Root Home crash fix remains in App.js: the missing mission icon reference now uses a defined `MISSION_ICONS` array.
- Language reset uses stable `EMPTY_WORDS`; the Book indexer runs in three-lesson batches, cancels stale work, catches errors and exposes retry.
- The user-requested lesson interaction has been changed from long continuous lesson scrolling to a new `LessonPager.js` component used by every CEFR level. It shows one lesson section at a time, with groups of three vocabulary items, groups of two examples/dialogue lines, separate grammar pages, individual listening and practice-question pages, a numbered progress path, back/next navigation, retry after an incorrect answer and a final completion page. Existing answer and progress keys are preserved.
- The old reference / assessment rendering is still present behind an optional extra-material toggle; it is not in the default learning flow.
- Study guide now starts collapsed so it does not push the lesson down the screen.
- Bottom navigation uses fixed icon boxes, uniform font size/line height, equal touch areas and consistent selected-state markers.
- Home has a version checker using the public GitHub Releases API. It compares the installed version and offers the APK asset from a newer BasaNova release. Android installation confirmation remains user-controlled.
- App/package version set to `0.2.2`; Android `versionCode` set to `5`.
- GitHub Actions now triggers QA on app/lesson source pushes and builds/publishes a standalone Release APK after QA, embedded-bundle and signature checks. The versioned release asset is named `BasaNova-v<version>.apk`.
- Added static QA checks for the Home crash, Book batching/retry, all lesson page types, one-question pages, update checker and release workflow.
- Current workflow run: [46941583088](https://github.com/madu011/BasaNova/actions/runs/46941583088), triggered by commit `4200a73b5a7855a446dbb8752b2142546213e5ac`. It was queued / QA in progress at the latest check. Do not mark QA or APK publishing green until the completed run is inspected.
- Physical-device checks remain outstanding: language switch → Home, every bottom tab, Book opening/back-navigation, lesson paging/answer retry, persistence, update prompt/download and Android installer hand-off.


## 2026-12-02 — final QA correction checkpoint (latest main: 3eaa85d6d6425d0832216420c20ee86551695fcd)
- The Home crash fix, stable language-reset state, Book batch loader/retry path, aligned seven-tab bottom navigation, Home GitHub version checker and versioned release workflow are committed in the current main history.
- Step-by-step Learn experience is implemented by `LessonPager.js` for Serbian and English A1–C2. It presents vocabulary in groups of three, examples/dialogue in groups of two, grammar/grammar terms as separate pages, listening as a page and every lesson practice question as its own page. Numbered section steps and Back/Next controls let learners revisit earlier content. Existing answer/check keys continue to feed the same local progress store. Legacy revision/exam/reference panels are collapsed under an optional extra-material toggle.
- App version is `0.2.2`; Android `versionCode` is `5`. Home reads the latest public GitHub Release and offers the matching APK asset; the workflow publishes a versioned APK release after QA, bundle and signature checks.
- The latest observed CI attempt, [46942860435](https://github.com/madu011/BasaNova/actions/runs/46942860435), failed while parsing an earlier App.js snapshot. The specific defect was a missing closing brace after the Book loading retry fragment; it has since been fixed in App.js commit `5fef9325853379d1d9ade8c2118e447d4eb8eed1`. Previous QA attempts also exposed stale regression assertions for the Book batch size and the redesigned bottom bar; those assertions were updated. Lesson-page QA expressions were also adjusted to match the component's whitespace formatting.
- **Do not report the newest source as QA-green or APK-built yet.** No completed GitHub Actions run or versioned `v0.2.2` Release asset is visible for the latest main head `3eaa85d6d6425d0832216420c20ee86551695fcd`. The next release gate is to run the workflow on current `main` (manual Actions UI is available) with `build_android_apk=true`, confirm QA passes, then confirm APK artifact + GitHub Release asset.
- Still required on a physical Android device: select language → bottom Home → reopen every tab; enter Book and leave while batches are loading; move through lesson pages and return to previous pages; retry incorrect answers; verify local progress survives app restart; check new-version banner/download and Android installer hand-off. No device smoke test is claimed.


## 2026-12-02 — Book retry JSX correction and current release gate
- Follow-up source fix: closed the missing JSX expression brace after the Book retry fragment in `App.js`. Commit: `5fef9325853379d1d9ade8c2118e447d4eb8eed1`.
- Updated the one-time release workflow so its QA job also executes `qa:lesson-loading` and the Android job publishes the versioned APK as a GitHub Release asset. Workflow commit: `44a38d5588e03a0cdc682f53bc058d5d0dead728`.
- The latest observed failing parser run, [46943246851](https://github.com/madu011/BasaNova/actions/runs/46943246851), used commit `33697e2d32`, which predates the Book retry JSX brace fix. It therefore does not validate or invalidate the fixed current source.
- No completed Actions run, standalone APK artifact or `v0.2.2` GitHub Release asset is confirmed for the latest source. To perform the final QA/build gate, open [BasaNova Android Actions](https://github.com/madu011/BasaNova/actions/workflows/android-apk.yml), choose **Run workflow**, select `main`, and enable `build_android_apk`. The build runs only after QA passes.
- Physical-device smoke tests remain outstanding. Do not label Home navigation, Book load/back, lesson paging, persistence, update download/installer or the APK as device-verified until tested on Android.


## 2026-12-03 — Serbian slang recognition update
- Expanded `slangVocabulary.js` with everyday Serbian informal speech, common sharp replies, insults, and recognition-only severe family-directed curses.
- The three previously masked family-directed explicit entries were removed. The glossary now uses normal spelling for the non-graphic everyday expletives and insults included in this update.
- Added QA assertions that check the age gate, censored entries, and disabled speech for censored phrases.
- Bumped app/package version to `0.2.4` and Android `versionCode` to `7` to trigger the standalone Android release workflow.
- Changes committed: slang dictionary `1f31937`, UI handling `f809341`, app config `1f50ae9`, package version `7c93534`, QA assertions `017875c`.
- Release readiness is not confirmed until the GitHub Actions QA/build workflow finishes successfully and the resulting APK is checked.


## 2026-12-03 — final popup and uncensored everyday slang update
- Native `Alert.alert` now appears when the Slang / Bad Words button is selected. It explains the 18+ restriction. Because a self-declaration button would not verify age, the popup does not offer a self-attested unlock and the adult-only glossary remains locked until reliable age assurance exists.
- No 18+ consent or self-declared age is stored in the learner progress payload.
- Serbian glossary contains 37 entries, including normal-spelling everyday expletives such as `Jebote`, `Jebiga`, `U jebote`, `Jebeno`, plus additional insults and harsh expressions. The three previously masked family-directed explicit entries were removed rather than left censored.
- Added QA checks for the popup, consent behavior and normal spelling. Fixed stale version assertions to expect app version `0.2.4` and Android `versionCode 7`.
- Still waiting for the latest GitHub Actions run to confirm QA and APK build.


## 2026-12-03 — age-gate safety correction
- Corrected the interim popup behavior: the app now displays an 18+ restriction notice but does not unlock adult-only content from a self-declared “I am 18” button.
- The glossary stays locked while there is no reliable age-assurance process. This avoids allowing younger learners to bypass the restriction.
- Updated this handoff to remove the earlier interim note that incorrectly said a “Yes, I am 18+” response opened the glossary.


## 2026-12-03 — 18+ slang consent popup unlock
- Slang / Bad Words now always opens a native Android confirmation popup asking whether the learner is 18 or older.
- “ඔව්, මට 18ට වැඩියි” unlocks and displays the existing slang glossary. “නැහැ” closes the popup and leaves the learner on normal lessons.
- The age choice is kept only in component state for the current app session; it is not added to the persisted learner progress payload and is asked again in a new app session.
- QA assertions now verify the affirmative/negative popup actions and session-only access state.


## 2026-12-03 — bilingual alphabet and verb-learning reference
- Added a dedicated alphabet hub for both courses, reachable from Home and Learn. Serbian has all 30 Latin-script letters paired with Cyrillic equivalents, with independent Latin and Cyrillic ordering toggles. English has A–Z in order.
- Each alphabet entry shows Sinhala letter-name pronunciation, a common letter sound, an example word, a Sinhala reading and meaning. Added audio playback for both the letter name and example word. English letter sound is labelled as approximate because letter sounds vary by word.
- Added VerbGuideScreen.js for Serbian and English A1–C2. Topics include Serbian biti/imati/raditi present forms, past and future, aspect, conditional, imperative and passive; English be/have/present simple, continuous, past, future, present perfect, modals, passive, conditionals, gerund/infinitive and reported speech.
- Added a verb-guide shortcut inside lesson overview and the Learn screen. The guide uses the selected course language and level; returning from the guide restores Home or Learn.
- Added QA checks for alphabet counts/order, letter-name audio, lesson links and verb-guide coverage. Added the new source files to the Android workflow watched paths.
- App/package version: 0.2.6; Android versionCode: 9.
- The prior QA attempt failed because an old assertion expected the removed Serbian-only alphabet title; that assertion has been updated. Latest observed run: https://github.com/madu011/BasaNova/actions/runs/47027020071, pending at the time of this note. Do not claim QA, APK build or device behavior has passed until a current-head run completes successfully.
- No physical Android device test has been performed for these new screens. Overall implementation baseline remains 90% until verification.

## 2026-12-03 — warm dark UI and lightweight motion upgrade
- Replaced the navy/blue dark palette with warm charcoal surfaces, soft sage/mint accents, amber highlights, neutral borders and warm off-white text. Updated splash and Android adaptive-icon backgrounds to match.
- Added a raised-button treatment using a darker bottom edge and restrained elevation/shadow on key controls and cards. Repeated alphabet/verb/list items keep the edge treatment without per-item shadows.
- Added a short 155 ms fade + 7 px upward transition for main tab/page content and a 135 ms horizontal fade for LessonPager steps. Both use React Native Animated with useNativeDriver on opacity/transform only; animations stop on unmount.
- Added native ActivityIndicator feedback for startup restore, vocabulary loading and translator requests. No animation dependency was added.
- App/package version: 0.2.7; Android versionCode: 10.
- QA now asserts the warm dark palette, absence of old navy colors, native-driver tab/lesson animations, 3D button depth, loading indicators and matching splash/adaptive-icon backgrounds.
- Source commits include App UI 98fdc956, 206c61d7, c9603e3a; LessonPager 7691ec19, bce9c16e; AlphabetScreen 07bf97ed, c9e0c25c; VerbGuide b0b211c7, 15f9f79c; app config 6183ab30, e499872b; QA b24d1104, 9750f322.
- Latest observed Actions run: https://github.com/madu011/BasaNova/actions/runs/47028786808. QA was in progress at the time of this note. No APK build or physical-device performance test is claimed until Actions completes; device performance must still be checked on the target Android phone.

## 2026-12-03 — UI transition JSX repair
- The first UI validation run found the ScreenTransition closing tag had been inserted in the language-selection ScrollView rather than the selected-course ScrollView.
- Moved the closing tag to the matching footer in the selected-course ScrollView. This is a JSX structure correction; the native animation design remains unchanged.
- Current validation run: https://github.com/madu011/BasaNova/actions/runs/47028928896. It was still running at the time of this note. Do not claim QA or APK success until this run completes.


## 2026-12-10 — Ling-inspired BasaNova learning journey redesign

- Added `LearningJourney.js` for a placement → CEFR journey map → selected-level lesson list → individual lesson screen flow.
- The selected level list uses the existing lazy lesson registry and lists the existing 50 lesson records. Lesson IDs and saved answer/check state are unchanged.
- Lesson sections use visual icons. Vocabulary is grouped in threes; grammar terms, examples and dialogue in twos; listening and every practice question remain individual pages. The existing LessonPager audio, Sinhala pronunciation, retry and completion logic is reused.
- Replaced the default visual palette with amber/cream light mode and warm charcoal/amber dark mode. Manual theme switching remains.
- Added static QA assertions and Android workflow path coverage for the new component. Version target: `0.3.8`; Android versionCode: `21`.
- Changes are on a feature branch awaiting pull-request QA. No APK build, release publication or physical-device test is claimed.
- Existing lesson data, IDs, answer keys, local progress storage, translator history and vocabulary favorites are not intentionally modified.


## 2026-12-11 — animated step-by-step game journey

- Added a subtle React Native native-driver pulse on the selected CEFR level node and a moving sparkle marker, with alternating card offsets to make the path feel game-like.
- Within a level, completed lessons remain replayable; the first incomplete lesson is the next playable step; later lessons are disabled and locked until that step is completed.
- The lesson progress count/bar and next-step label use the existing saved answer/check maps.
- Corrected the no-practice lesson completion check to match App.js: a lesson with no practice questions is complete when its listening requirement (if any) is complete.
- Existing lesson IDs, answer keys, content and AsyncStorage progress schema remain unchanged.
- Target release: 0.3.9 / Android versionCode 22. QA/APK/device validation remain separate gates.


## 2026-12-12 — A2 Serbian Learn crash fix

- Root cause: App.js compacted A2 lessons to vocabulary only, while a2FinalExams.js reads listeningPractice. This left an empty listening pool and passed an undefined lesson to makeListeningQuestion.
- Preserve listeningPractice, guard absent tasks and empty pools, and add regression checks. Target v0.4.0 / Android versionCode 23. Build/device retest pending.


## 2026-12-12 — Full-screen lesson scroll and viewport fix

- User screenshot showed lesson pages were clipped because LessonPager had only a horizontal step selector and no vertical content scroller. The app-level ScrollView was also being disabled while full-screen, leaving long lesson content trapped.
- Use a dedicated flex View for the full-screen Learn view; hide the app brand header during lesson study; add an Android nested-enabled vertical ScrollView inside each active lesson page while keeping progress, step selector and back/next controls visible.
- Target v0.4.1 / Android versionCode 24. Build, signature checks and device retest remain required.


## 2026-12-17 — Lesson selection returning to course start

- Root cause: App.js switched the main content wrapper between `ScrollView` and `View` when `lessonFullScreen` changed. React unmounted and remounted LearningJourney, resetting its internal `screen` state from `lesson` to the initial course screen.
- Fix: always keep the same app-level ScrollView mounted; toggle only `scrollEnabled` and `contentContainerStyle`. LessonPager keeps its own nested vertical ScrollView, so the outer scroll can remain disabled while studying.
- Added regression assertions that the wrapper type stays stable and LearningJourney is not remounted. Target v0.4.3 / Android versionCode 26.
