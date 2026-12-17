import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { parse } from "@babel/parser";

const read = path => readFileSync(path, "utf8");
const app = read("App.js");
const a2FinalExams = read("a2FinalExams.js");
assert.match(app, /listeningPractice:lesson\.listeningPractice\|\|null/u, "A2 compact lesson records must preserve listeningPractice");
assert.match(a2FinalExams, /lesson\?\.listeningPractice/u, "A2 listening question generation must guard missing lesson tasks");
assert.match(a2FinalExams, /listeningLessons\.length \? Math\.min/u, "A2 assessment generation must safely handle an empty listening pool");
const pager = read("LessonPager.js");
const journey = read("LearningJourney.js");
const alphabetScreen = read("AlphabetScreen.js");
const verbGuideScreen = read("VerbGuideScreen.js");
const alphabetData = read("alphabetData.js");
assert.doesNotThrow(() => parse(pager, { sourceType: "module", plugins: ["jsx"] }), "LessonPager.js must parse as valid React Native JSX");
assert.doesNotThrow(() => parse(journey, { sourceType: "module", plugins: ["jsx"] }), "LearningJourney.js must parse as valid React Native JSX");
assert.doesNotThrow(() => parse(alphabetScreen, { sourceType: "module", plugins: ["jsx"] }), "AlphabetScreen.js must parse as valid React Native JSX");
assert.doesNotThrow(() => parse(verbGuideScreen, { sourceType: "module", plugins: ["jsx"] }), "VerbGuideScreen.js must parse as valid React Native JSX");
assert.doesNotThrow(() => parse(alphabetData, { sourceType: "module" }), "alphabetData.js must parse as valid JavaScript");
assert.doesNotThrow(() => parse(app, { sourceType: "module", plugins: ["jsx"] }),
  "App.js must parse as valid React Native JSX");

assert.match(app, /const PALETTES=\{dark:\{bg:"#171512",panel:"#25211B",panel2:"#332B20",teal:"#F6B23C"/u,
  "Dark mode must use warm charcoal/amber colors");
assert.match(app, /light:\{bg:"#FFF8E8",panel:"#FFFFFF",panel2:"#FFF0CC",teal:"#F3A712"/u, "Light mode must use a warm cream/amber palette");
assert.match(app, /useState\("light"\)/u, "Warm light mode should be the initial theme");
assert.doesNotMatch(app, /#(?:071426|10243D|142D49|24415F|0A1B30|38516E|B8C6D9)/iu,
  "Old blue/navy dark-theme colors must not remain in App.js");
assert.match(app, /function ScreenTransition\(\{children,fullScreen=false\}\)/u, "ScreenTransition must support the immersive lesson layout");
assert.match(app, /Animated\.timing\(progress,\{toValue:1,duration:155,useNativeDriver:true\}\)/u,
  "Tab transitions must use short native-driver animations");
assert.match(app, /<ScreenTransition key=\{tab\} fullScreen=\{lessonFullScreen\}>/u,
  "Switching app pages must show the lightweight page transition");
assert.match(app, /ActivityIndicator size="large"/u,
  "Startup loading must include a native activity indicator");
assert.match(app, /ActivityIndicator size="small"/u,
  "Vocabulary loading must include a compact native activity indicator");
assert.match(app, /borderBottomWidth:4,borderBottomColor:C\.tealDark/u,
  "Primary buttons must have the raised 3D depth treatment");
assert.match(pager, /Animated\.timing\(pageMotion, \{ toValue: 1, duration: 135, useNativeDriver: true \}\)/u,
  "Lesson page transitions must use a short native-driver animation");
assert.match(pager, /<Animated\.View style=\{\[styles\.page/u,
  "Lesson page content must animate without a costly layout animation");
assert.match(pager, /borderBottomWidth: 4, borderBottomColor: C\.tealDark/u,
  "Lesson action buttons must retain 3D depth");

const registry = read("lessonRegistry.js");
const config = JSON.parse(read("app.json")).expo;
assert.equal(config.splash.backgroundColor, "#FFF8E8", "Splash screen must match the warm cream palette");
assert.equal(config.android.adaptiveIcon.backgroundColor, "#FFF8E8", "Adaptive app icon backdrop must match the warm cream palette");
assert.match(app, /ActivityIndicator size="small" color=\{C\.bg\}/u, "Translator loading must use a native activity indicator");

const languages = ["serbian", "english"];
const levels = ["A1", "A2", "B1", "B2", "C1", "C2"];
let totalLessons = 0;
for (const language of languages) {
  for (const level of levels) {
    const path = `lessonData/${language}${level}.js`;
    assert.ok(existsSync(path), `Missing lazy lesson module: ${path}`);
    const source = read(path);
    assert.doesNotThrow(() => parse(source, { sourceType: "module" }), `${path} must contain valid JavaScript syntax`);
    const factories = (source.match(/\(\)\s*=>\s*\(\{/g) || []).length;
    assert.equal(factories, 50, `${path} must define 50 lazy lesson factories`);
    assert.match(source, /export const LESSON_COUNT = lessonFactories\.length/);
    assert.match(source, /export function getLesson\(index\)/);
    assert.match(source, /export function forEachLesson\(callback\)/);
    totalLessons += factories;
  }
}
assert.equal(totalLessons, 600, "Both languages must retain all 600 lessons");

assert.match(registry, /const LEVEL_MODULES =/);
assert.equal((registry.match(/\(\) => require\("\.\/lessonData\//g) || []).length, 12,
  "Each language/level module must be deferred behind a lazy loader");
assert.match(registry, /export function getCourseLesson\(/);
assert.match(registry, /export function getCourseLessonCount\(/);
assert.match(registry, /export function forEachCourseLesson\(/);

const eagerLessonRefs = app.match(/\b(?:SERBIAN|ENGLISH)_(?:A1|A2|B1|B2|C1|C2)_LESSONS(?:_\d+_\d+)?\b/g) || [];
assert.deepEqual(eagerLessonRefs, [], "App.js must not statically import or iterate every lesson array");
assert.ok(!app.includes("COURSE_LESSONS"), "The eager course-wide lesson object must be removed");
assert.ok((app.match(/activeCourseLessons\.map/g) || []).length >= 6,
  "Lesson views should render from the single active lesson only");
assert.match(app, /getCourseLesson\(language,activeCourseLevel,activeLessonIndex\)/);
assert.match(app, /const currentLessonComplete=/);
assert.match(pager, /disabled=\{!complete\}/, "The lesson finish page must stay locked until all required answers are correct");
assert.match(app, /completePlacement/);
assert.match(app, /setTab\("learn"\)/);
assert.match(app, /getCourseLesson\(language,vocabLevel,lessonIndex\)/);
assert.match(app, /import LessonPager from "\.\/LessonPager"/, "App must use the shared step-by-step lesson viewer");
assert.match(app, /import LearningJourney from "\.\/LearningJourney"/, "App must mount the new journey");
assert.match(app, /<LearningJourney/u, "Learn tab must render the journey flow");
assert.match(journey, /setScreen\("journey"\)/u, "Placement must lead to the journey map");
assert.match(journey, /setScreen\("lessons"\)/u, "A course level must open its lesson list");
assert.match(journey, /setScreen\("lesson"\)/u, "Each lesson must open on its own screen");
assert.match(journey, /onFullScreenChange\?\.\(screen==="lesson"\)/u, "Opening a lesson must switch the app into its immersive full-screen layout");
assert.match(journey, /BackHandler\.addEventListener\("hardwareBackPress"/u, "Android back must return from a lesson to the lesson list");
assert.match(journey, /styles\.fullScreenRoot/u, "Lesson content must use a dedicated full-screen root");
assert.match(app, /lessonFullScreen/u, "The app shell must hide its navigation while a lesson is open");
assert.match(journey, /Animated\.loop\(Animated\.sequence/u, "Journey route must animate using a lightweight native-driver loop");
assert.match(journey, /routeRunner/u, "Current journey node must include the moving route marker");
assert.match(journey, /nextOpenIndex/u, "The next lesson must be derived from saved completion state");
assert.match(journey, /disabled=\{isLocked\}/u, "Lessons after the next incomplete lesson must be locked");
assert.match(journey, /!practice\.length\|\|practiceComplete/u, "Lessons without practice must follow App.js completion rules");
assert.match(app, /<LessonPager/, "Every CEFR level must render through the page-based lesson viewer");
assert.match(app, /<AlphabetScreen/, "Alphabet reference must be reachable from the app");
assert.match(app, /<VerbGuideScreen/, "Verb usage reference must be reachable from the app");
assert.match(app, /onOpenVerbGuide=\{\(\)=>openVerbGuide\("learn"\)\}/, "Each lesson must link to its verb usage guide");
assert.match(pager, /onOpenVerbGuide/, "LessonPager must expose the verb guide shortcut");
assert.equal((alphabetData.match(/\{latin:/g) || []).length, 30, "Serbian Latin and Cyrillic paired alphabet must contain 30 letters");
assert.equal((alphabetData.match(/^ \["[A-Z]"/gm) || []).length, 26, "English alphabet must contain 26 ordered letters");
assert.match(alphabetScreen, /SERBIAN_ALPHABET/);
assert.match(alphabetScreen, /ENGLISH_ALPHABET/);
assert.match(alphabetData, /SERBIAN_LETTER_NAMES/);
assert.match(alphabetData, /ENGLISH_LETTER_NAMES/);
assert.match(alphabetScreen, /speak\(selected\.spokenName,\s*language\)/, "Selected alphabet letter names must have speech playback");
assert.match(alphabetScreen, /letterButton:/, "Alphabet reference must use selectable letter grid buttons");
assert.match(alphabetScreen, /detailPanel:/, "Selected alphabet letter must open its detail panel");
assert.match(alphabetScreen, /selected\.meaning/, "Alphabet detail panel must show the selected letter meaning");
assert.match(pager, /paddingVertical:\s*7/, "Lesson page step selector must use compact vertical spacing");
assert.match(pager, /borderBottomWidth:\s*3/, "Lesson page step selector must retain a clean 3D edge");
assert.match(app, /openAlphabetGuide\("learn"\)/, "Alphabet guide must be reachable from inside the Learn screen");
for (const level of ["A1","A2","B1","B2","C1","C2"]) assert.ok(verbGuideScreen.includes(level), `Verb guide must include ${level}`);
assert.match(app, /showCourseExtras/, "Optional reference and revision sections must remain available");
assert.match(app, /currentLessonPracticeComplete=!activeLesson\?\.practice\?\.length\|\|/, "Lessons without practice questions must still be completable");
assert.match(pager, /addGroups\("vocabulary",\s*lesson\.vocabulary,\s*3\)/, "Vocabulary must be grouped in threes");
assert.match(pager, /addGroups\("examples",\s*lesson\.examples,\s*2\)/, "Examples must be grouped in twos");
assert.match(pager, /addGroups\("dialogue",\s*lesson\.dialogue,\s*2\)/, "Dialogue must be grouped in twos");
assert.match(pager, /addGroups\("grammarTerms",\s*lesson\.grammarTerms,\s*2\)/, "Grammar terms must be grouped in twos");
assert.match(pager, /PAGE_ART\s*=\s*\{/u, "Lesson sections must have separate illustrations");
assert.equal((pager.match(/<ScrollView/g) || []).length, 2, "Lesson screen must use one outer vertical scroller and one horizontal step selector");
assert.match(pager, /style=\{styles\.mainScroll\}/u, "Lesson header, step selector and page content must share the outer vertical scroll area");
assert.match(pager, /nestedScrollEnabled/u, "Lesson scrolling must work in the Android screen container");
assert.doesNotMatch(pager, /style=\{styles\.pageScroll\}/u, "Lesson page must not create a competing nested vertical scroll area");
assert.match(pager, /mainScrollContent:\s*\{\s*flexGrow:\s*1/u, "Outer lesson scroll content must expand to fill short lessons");
assert.match(pager, /page:\s*\{\s*flexShrink:\s*0/u, "Lesson content must grow naturally inside the outer scroll area");
assert.match(pager, /<Animated\.View style=\{\[styles\.page/u, "Lesson page must remain inside the outer vertical scroller");
assert.match(pager, /<\/ScrollView>\s*<View style=\{styles\.controls\}>/u, "Previous/next controls must remain fixed outside the scroll area");
assert.match(app, /<ScrollView style=\{\{flex:1\}\} scrollEnabled=\{!lessonFullScreen\}/u, "The app shell must keep one ScrollView mounted while a lesson opens");
assert.doesNotMatch(app, /MainContentContainer|lessonFullScreen\?View:ScrollView/u, "Changing the outer wrapper type would unmount LearningJourney and reset its screen state");
assert.match(app, /const mainContentStyle=lessonFullScreen\?s\.lessonScreenContent:s\.content/u, "The persistent ScrollView must use the full-screen content layout while studying");
assert.match(app, /!lessonFullScreen&&\(<View style=\{s\.header\}>/u, "The BasaNova app header must be hidden while a lesson is open");
assert.match(pager, /root:\s*\{\s*flex:\s*1/u, "The lesson pager must fill the available full-screen area");
assert.match(pager, /page:\s*\{\s*flex:\s*1/u, "Each lesson step must fill the available lesson page");
assert.match(pager, /<ScrollView horizontal/, "Only the horizontal step selector may scroll");
assert.match(pager, /type:\s*"practice",\s*questionIndex/, "Every practice question must have its own page");
assert.match(pager, /setPageIndex\(index\)/, "Learners must be able to jump back to a previous lesson section");
assert.match(pager, /ඊළඟට →/, "Lesson pages must include forward navigation");
assert.match(pager, /← ආපසු/, "Lesson pages must include backward navigation");
assert.match(app, /const batchEnd=Math\.min\(totalLessons,lessonIndex\+3\)/);
assert.match(app, /if\(cancelled\|\|token!==vocabularyLoadToken\.current\)return/);

assert.equal(config.icon, "./assets/icon.png", "Expo app icon must be configured");
assert.ok(existsSync("assets/icon.png"), "Configured app icon asset must exist");
assert.equal(config.version, "0.4.3", "Expo app version must match the current versioned update release");
assert.equal(config.android.versionCode, 26, "Android versionCode must match the current versioned update release");
const packageJson = JSON.parse(read("package.json"));
assert.equal(packageJson.version, config.version, "package.json and Expo versions must match");
assert.equal(config.android.adaptiveIcon.foregroundImage, "./assets/icon.png");


const backgroundModule = read("modules/basanova-background-listener/index.js");
const backgroundManifest = read("modules/basanova-background-listener/android/src/main/AndroidManifest.xml");
const backgroundGradle = read("modules/basanova-background-listener/android/build.gradle");
const backgroundService = read("modules/basanova-background-listener/android/src/main/java/expo/modules/basanovabackgroundlistener/BasaNovaMicrophoneService.kt");
assert.match(app, /liveListenProcessingRef\.current>=2/, "Continuous live translation must allow overlapping translation workers while speech recognition continues");
assert.match(app, /scheduleLiveListenRestart\(sessionId,false\)/, "Unexpected recognition session ends must reconnect automatically");
assert.match(app, /startBackgroundListening\(\)/, "Android live listening must start the foreground microphone service before backgrounding");
assert.match(app, /stopBackgroundListening\(\)/, "Stopping live listening must release the Android foreground service");
assert.match(backgroundModule, /requireNativeModule\("BasaNovaBackgroundListener"\)/);
assert.match(backgroundGradle, /namespace\s+"expo\.modules\.basanovabackgroundlistener"/, "The local Android module must declare its AGP namespace");
assert.match(backgroundGradle, /versionName\s+"1\.0\.0"/, "The local Android module must declare its default version name for Expo Gradle");
assert.match(backgroundManifest, /android:foregroundServiceType="microphone"/);
assert.match(backgroundManifest, /FOREGROUND_SERVICE_MICROPHONE/);
assert.match(backgroundManifest, /android.permission.WAKE_LOCK/);
assert.match(backgroundService, /startForeground\(/);
assert.match(backgroundService, /PARTIAL_WAKE_LOCK/);
assert.match(backgroundService, /setOngoing\(true\)/);

const workflow = read(".github/workflows/android-apk.yml");
const pronunciation = read("pronunciation.js");
const diagnostics = read("diagnostics.js");
assert.match(pronunciation, /export function pronounceForCourse/);
assert.match(pronunciation, /"zdravo": "සද්‍රාවෝ"/);
assert.match(pronunciation, /implicature:"ඉම්ප්ලිකචර්"/);
assert.match(app, /class AppErrorBoundary extends React.Component/);
assert.match(app, /installGlobalErrorCapture/);
assert.match(diagnostics, /export function buildIssueReport/);
assert.match(diagnostics, /export function sanitizeDiagnosticText/);
assert.match(app, /Share\.share/);
assert.match(app, /tab==="support"/);
assert.match(app, /Crash \/ Bug එකක් වාර්තා කරන්න/);
assert.match(app, /pronounceForCourse\(language,phrase,line\.reading\)/);
assert.match(pager, /pronounce\(word, item\.reading\)/);
assert.match(workflow, /pronunciation\.js/);
assert.match(workflow, /LearningJourney\.js/, "New journey component must trigger CI");
assert.match(workflow, /diagnostics\.js/);
assert.match(workflow, /workflow_dispatch/, "Manual Android builds must remain supported");
assert.match(workflow, /softprops\/action-gh-release@v2/, "Release workflow must publish the APK as a GitHub Release asset");
assert.match(workflow, /BasaNova-v/, "APK release asset name must include the app version");
assert.match(workflow, /github\.event_name == 'push'/, "Versioned app pushes must build and publish automatically");
const pronunciationSource = read("pronunciation.js");
const pronunciationUrl = "data:text/javascript;base64," + Buffer.from(pronunciationSource).toString("base64");
const { pronounceForCourse } = await import(pronunciationUrl);
assert.equal(pronounceForCourse("Serbian", "Zdravo", "ස්ද්‍රාවො"), "සද්‍රාවෝ",
  "Zdravo must use the natural Sinhala reading requested by the learner");
assert.equal(pronounceForCourse("Serbian", "Dobar dan"), "දොබාර් දාන්");
assert.equal(pronounceForCourse("English", "Good morning", "ගුඩ් මෝර්නින්"), "ගුඩ් මෝර්නින්");
assert.equal(pronounceForCourse("English", "implicature", "ඉම්ප්ල්ඉක්ඇට්අර්එ"), "ඉම්ප්ලිකචර්",
  "Malformed generated readings must be replaced by the corrected pronunciation guide");
assert.equal(pronounceForCourse("English", "experience", "එක්ස්පීරියන්ස්"), "එක්ස්පීරියන්ස්",
  "Good authored Sinhala readings must remain intact");
assert.equal(pronounceForCourse("English", "rhetoric", "ර්හ්එට්ඔර්ඉක්"), "රෙටරික්",
  "Malformed C1/C2 vocabulary readings must use the expanded pronunciation dictionary");
assert.equal(pronounceForCourse("English", "intertextuality", "ඉන්ට්එර්ට්එක්ස්ට්අඇල්ඉට්යි"), "ඉන්ටර්ටෙක්ස්චුවැලිටි",
  "Malformed C2 specialist vocabulary must use its corrected Sinhala reading");
console.log("PASS: 600 lessons, pronunciation regression tests, continuous parallel translation, Android background microphone service, paged sections, crash/bug reporting, navigation, versioned APK release, and app icon.");
