// The course data bundles are loaded only when a learner opens that CEFR level.
// Each level module stores factory functions; getLesson() creates one lesson object at a time.
const LEVEL_MODULES = {
  Serbian: {
    A1: () => require("./lessonData/serbianA1"),
    A2: () => require("./lessonData/serbianA2"),
    B1: () => require("./lessonData/serbianB1"),
    B2: () => require("./lessonData/serbianB2"),
    C1: () => require("./lessonData/serbianC1"),
    C2: () => require("./lessonData/serbianC2")
  },
  English: {
    A1: () => require("./lessonData/englishA1"),
    A2: () => require("./lessonData/englishA2"),
    B1: () => require("./lessonData/englishB1"),
    B2: () => require("./lessonData/englishB2"),
    C1: () => require("./lessonData/englishC1"),
    C2: () => require("./lessonData/englishC2")
  }
};

function getLevelModule(language, level) {
  const loader = LEVEL_MODULES[language]?.[level];
  return loader ? loader() : null;
}

export function getCourseLesson(language, level, index) {
  const module = getLevelModule(language, level);
  return module ? module.getLesson(index) : null;
}

export function getCourseLessonCount(language, level) {
  const module = getLevelModule(language, level);
  return module ? module.LESSON_COUNT : 0;
}

export function forEachCourseLesson(language, level, callback) {
  const module = getLevelModule(language, level);
  if (!module || typeof callback !== "function") return;
  module.forEachLesson(callback);
}
