import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { parse } from "@babel/parser";

const read = path => readFileSync(path, "utf8");
const app = read("App.js");
assert.doesNotThrow(() => parse(app, { sourceType: "module", plugins: ["jsx"] }),
  "App.js must parse as valid React Native JSX");
const registry = read("lessonRegistry.js");
const config = JSON.parse(read("app.json")).expo;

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
assert.match(app, /disabled=\{!currentLessonComplete\}/);
assert.match(app, /completePlacement/);
assert.match(app, /setTab\("learn"\)/);
assert.match(app, /getCourseLesson\(language,vocabLevel,lessonIndex\)/);
assert.match(app, /const batchEnd=Math\.min\(totalLessons,lessonIndex\+5\)/);
assert.match(app, /if\(cancelled\|\|token!==vocabularyLoadToken\.current\)return/);

assert.equal(config.icon, "./assets/icon.png", "Expo app icon must be configured");
assert.ok(existsSync("assets/icon.png"), "Configured app icon asset must exist");
assert.equal(config.android.versionCode, 4, "Android versionCode must be incremented for the updated icon and navigation fix");
assert.equal(config.android.adaptiveIcon.foregroundImage, "./assets/icon.png");

console.log("PASS: 600 lazy lesson factories, one-lesson rendering, placement/progression, and Expo icon configuration.");
