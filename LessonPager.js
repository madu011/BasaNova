import React, { useEffect, useMemo, useRef, useState } from "react";
import { Animated, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const buildPages = (lesson, listening) => {
  if (!lesson) return [];
  const pages = [{ type: "overview" }];
  const addGroups = (type, items, size) => {
    if (!Array.isArray(items) || items.length === 0) return;
    for (let i = 0; i < items.length; i += size) {
      pages.push({ type, items: items.slice(i, i + size), groupIndex: Math.floor(i / size) });
    }
  };

  addGroups("vocabulary", lesson.vocabulary, 3);
  if (lesson.grammar) pages.push({ type: "grammar" });
  addGroups("grammarTerms", lesson.grammarTerms, 2);
  addGroups("examples", lesson.examples, 2);
  addGroups("dialogue", lesson.dialogue, 2);
  if (Array.isArray(listening?.options) && listening.options.length > 0) pages.push({ type: "listening" });
  (lesson.practice || []).forEach((question, questionIndex) => pages.push({ type: "practice", questionIndex }));
  pages.push({ type: "finish" });
  return pages;
};

const PAGE_ART = { overview:["🗺️","පාඩමේ ගමන"], vocabulary:["📚","අලුත් වචන"], grammar:["🧠","ව්‍යාකරණය"], grammarTerms:["🧩","ව්‍යාකරණ කොටස්"], examples:["💬","උදාහරණ"], dialogue:["🗣️","කතා පුහුණුව"], listening:["🎧","සවන් දීම"], practice:["✍️","පුහුණු ප්‍රශ්නය"], finish:["🏆","පාඩමේ ජයග්‍රහණය"] };

const makeStyles = C => StyleSheet.create({
  artRow:{flexDirection:"row",alignItems:"center",gap:12,marginBottom:14,paddingBottom:12,borderBottomWidth:1,borderBottomColor:C.line},
  artBox:{width:62,height:62,borderRadius:20,backgroundColor:C.panel2,borderWidth:1,borderColor:C.line,alignItems:"center",justifyContent:"center"},
  artEmoji:{fontSize:34}, artTitle:{color:C.gold,fontSize:12,fontWeight:"900"}, artCaption:{color:C.muted,fontSize:10,marginTop:4},
  root: { flex: 1, minHeight: 0, width: "100%", backgroundColor: C.bg, padding: 0, borderRadius: 0, borderWidth: 0, marginTop: 0, position: "relative", overflow: "hidden" },
  mainScroll: { flex: 1, minHeight: 0, width: "100%" },
  mainScrollContent: { flexGrow: 1, paddingBottom: 88 },
  header: { marginBottom: 4, flexShrink: 0 },
  eyebrow: { fontSize: 10, fontWeight: "900", letterSpacing: 1.1, color: C.teal },
  title: { fontSize: 20, fontWeight: "900", color: C.white, marginTop: 10, lineHeight: 28 },
  subtitle: { fontSize: 13, color: C.muted, lineHeight: 21, marginTop: 7 },
  progressTrack: { height: 7, backgroundColor: C.bg, borderRadius: 8, overflow: "hidden", marginTop: 14 },
  progressFill: { height: 7, backgroundColor: C.teal, borderRadius: 8 },
  progressLabel: { fontSize: 11, color: C.muted, fontWeight: "800", marginTop: 7 },
  stepRow: { gap: 8, paddingVertical: 7, paddingHorizontal: 2, alignItems: "center", flexShrink: 0 },
  step: { width: 34, height: 34, borderRadius: 11, alignItems: "center", justifyContent: "center", backgroundColor: C.bg, borderWidth: 1, borderColor: C.line, borderBottomWidth: 3, borderBottomColor: C.panel2, shadowColor: "#000000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.14, shadowRadius: 2, elevation: 2 },
  stepActive: { backgroundColor: C.teal, borderColor: C.teal, borderBottomColor: C.tealDark || C.teal, transform: [{ translateY: -1 }], elevation: 3 },
  stepDone: { backgroundColor: C.panel2, borderColor: C.tealDark || C.teal, borderBottomColor: C.tealDark || C.teal },
  stepText: { fontSize: 11, color: C.muted, fontWeight: "900" },
  stepTextActive: { color: C.ink },
  page: { flexShrink: 0, marginBottom: 0, backgroundColor: C.panel, padding: 14, borderRadius: 18, borderWidth: 1, borderColor: C.line, overflow: "hidden" },
  pageScrollContent: { paddingBottom: 28 },
  pageEyebrow: { fontSize: 10, fontWeight: "900", letterSpacing: 1.1, color: C.teal },
  pageTitle: { fontSize: 20, fontWeight: "900", color: C.white, marginTop: 12, marginBottom: 8, lineHeight: 28 },
  body: { fontSize: 14, color: C.white, lineHeight: 24, marginTop: 8 },
  question: { fontSize: 17, fontWeight: "800", color: C.white, lineHeight: 26, marginTop: 16, marginBottom: 8 },
  item: { backgroundColor: C.panel, padding: 13, borderRadius: 13, borderWidth: 1, borderColor: C.line, marginTop: 10 },
  word: { fontSize: 17, fontWeight: "900", color: C.white, marginTop: 4 },
  reading: { fontSize: 12, color: C.gold, lineHeight: 20, marginTop: 5 },
  meaning: { fontSize: 14, color: C.white, fontWeight: "700", lineHeight: 22, marginTop: 6 },
  hint: { backgroundColor: C.panel2, padding: 13, borderRadius: 12, marginTop: 18 },
  hintText: { fontSize: 13, color: C.teal, lineHeight: 21, fontWeight: "700" },
  meta: { fontSize: 11, color: C.muted, lineHeight: 18, marginTop: 16 },
  feedback: { fontSize: 13, color: C.teal, fontWeight: "800", lineHeight: 22, marginTop: 12 },
  action: { backgroundColor: C.teal, padding: 13, borderRadius: 12, alignItems: "center", marginTop: 12, borderWidth: 1, borderColor: C.teal, borderBottomWidth: 4, borderBottomColor: C.tealDark || C.teal, shadowColor: "#000000", shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.2, shadowRadius: 3, elevation: 4 },
  actionText: { color: C.ink, fontSize: 13, fontWeight: "900" },
  secondaryAction: { backgroundColor: C.panel2, borderWidth: 1, borderColor: C.line, borderBottomWidth: 3, borderBottomColor: C.line, elevation: 2 },
  secondaryActionText: { color: C.teal, fontSize: 13, fontWeight: "900" },
  option: { padding: 12, borderRadius: 11, borderWidth: 1, borderColor: C.line, backgroundColor: C.panel, marginTop: 9 },
  optionSelected: { borderColor: C.teal, backgroundColor: C.panel2 },
  optionCorrect: { borderColor: "#3BBF87", backgroundColor: "#153D36" },
  optionWrong: { borderColor: "#D96B6B", backgroundColor: "#482A31" },
  optionText: { color: C.white, fontSize: 13, fontWeight: "700", lineHeight: 20 },
  controls: { position: "absolute", left: 0, right: 0, bottom: 0, zIndex: 10, elevation: 10, flexDirection: "row", gap: 10, marginTop: 0, paddingTop: 8, paddingBottom: 8, backgroundColor: C.bg, borderTopWidth: 1, borderTopColor: C.line },
  control: { flex: 1, minHeight: 48, alignItems: "center", justifyContent: "center", paddingHorizontal: 12, borderRadius: 13, borderBottomWidth: 3, borderBottomColor: C.line, shadowColor: "#000000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.16, shadowRadius: 2, elevation: 3 },
  back: { backgroundColor: C.panel2, borderWidth: 1, borderColor: C.line },
  next: { backgroundColor: C.teal, borderColor: C.teal, borderBottomColor: C.tealDark || C.teal },
  backText: { color: C.teal, fontWeight: "900", fontSize: 14 },
  nextText: { color: C.ink, fontWeight: "900", fontSize: 14 }
});

export default function LessonPager({
  lesson, level, lessonNumber, totalLessons, listening, language,
  answers, setAnswers, checked, setChecked, complete, onComplete,
  speak, pronounce, colors, onOpenVerbGuide
}) {
  const [pageIndex, setPageIndex] = useState(0);
  const pageMotion = useRef(new Animated.Value(0)).current;
  const pages = useMemo(() => buildPages(lesson, listening), [lesson, listening]);
  const styles = useMemo(() => makeStyles(colors), [colors]);
  useEffect(() => { setPageIndex(0); }, [lesson?.id]);
  useEffect(() => {
    pageMotion.setValue(0);
    const animation = Animated.timing(pageMotion, { toValue: 1, duration: 135, useNativeDriver: true });
    animation.start();
    return () => animation.stop();
  }, [pageIndex, lesson?.id, pageMotion]);

  if (!lesson || pages.length === 0) return null;
  const safeIndex = Math.min(pageIndex, pages.length - 1);
  const page = pages[safeIndex];
  const art = PAGE_ART[page.type] || ["📘","පාඩම"];
  const progress = Math.round(((safeIndex + 1) / pages.length) * 100);
  const answerMap = answers || {};
  const checkedMap = checked || {};
  const setAnswer = (key, value) => setAnswers(previous => ({ ...previous, [key]: value }));
  const setCheckedValue = (key, value) => setChecked(previous => ({ ...previous, [key]: value }));

  const renderOptions = (question, key) => {
    const selected = answerMap[key];
    const isChecked = checkedMap[key];
    return (
      <>
        {(question.options || []).map((option, optionIndex) => (
          <TouchableOpacity
            key={key + "-" + optionIndex}
            accessibilityRole="button"
            disabled={!!isChecked}
            onPress={() => setAnswer(key, optionIndex)}
            style={[
              styles.option,
              selected === optionIndex && styles.optionSelected,
              isChecked && optionIndex === question.answer && styles.optionCorrect,
              isChecked && selected === optionIndex && selected !== question.answer && styles.optionWrong
            ]}
          >
            <Text style={styles.optionText}>{String.fromCharCode(65 + optionIndex)}. {option}</Text>
            {!!question.readings?.[optionIndex] && <Text style={styles.reading}>{question.readings[optionIndex]}</Text>}
          </TouchableOpacity>
        ))}
        {isChecked ? (
          <>
            <Text style={styles.feedback}>
              {selected === question.answer ? "✅ නිවැරදියි!" : "💡 නැවත පුහුණු වෙමු."}
              {" "}{question.explanation || question.meaning || ""}
            </Text>
            {selected !== question.answer && (
              <TouchableOpacity
                accessibilityRole="button"
                onPress={() => { setAnswer(key, undefined); setCheckedValue(key, false); }}
                style={[styles.action, styles.secondaryAction]}
              >
                <Text style={styles.secondaryActionText}>↻ නැවත උත්සාහ කරන්න</Text>
              </TouchableOpacity>
            )}
          </>
        ) : (
          <TouchableOpacity
            accessibilityRole="button"
            disabled={selected === undefined}
            onPress={() => setCheckedValue(key, true)}
            style={[styles.action, selected === undefined && { opacity: 0.45 }]}
          >
            <Text style={styles.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text>
          </TouchableOpacity>
        )}
      </>
    );
  };

  const pageContent = (() => {
    if (page.type === "overview") {
      return (
        <>
          <Text style={styles.pageEyebrow}>🎯 TODAY'S LEARNING GOAL</Text>
          <Text style={styles.pageTitle}>අද මේ දේ ඉගෙනගමු</Text>
          <Text style={styles.subtitle}>{lesson.objective}</Text>
          <View style={styles.hint}>
            <Text style={styles.hintText}>💡 එක් කොටසක් හොඳින් බලලා “ඊළඟට” ඔබන්න. අවශ්‍ය වෙලාවක “ආපසු” ගිහින් කලින් කොටස නැවත බලන්න පුළුවන්.</Text>
          </View>
          <Text style={styles.meta}>වචන, ව්‍යාකරණ, උදාහරණ, සංවාද සහ පුහුණු ප්‍රශ්න වෙන වෙනම පෙන්වයි.</Text>
          {!!onOpenVerbGuide && <TouchableOpacity accessibilityRole="button" onPress={onOpenVerbGuide} style={[styles.action,styles.secondaryAction]}><Text style={styles.secondaryActionText}>🧩 ක්‍රියාපද යොදන හැටි ඉගෙනගන්න</Text></TouchableOpacity>}
        </>
      );
    }

    if (page.type === "vocabulary") {
      return (
        <>
          <Text style={styles.pageEyebrow}>📚 NEW WORDS · {page.groupIndex + 1}</Text>
          <Text style={styles.pageTitle}>අලුත් වචන ඉගෙනගමු</Text>
          {page.items.map((item, index) => {
            const word = item.word || item.sr || item.text || "";
            const example = item.example || "";
            return (
              <View key={word + "-" + index} style={styles.item}>
                <Text style={styles.word}>{word}</Text>
                <Text style={styles.reading}>සිංහල උච්චාරණය: {pronounce(word, item.reading)}</Text>
                <Text style={styles.meaning}>{item.meaning || item.si || item.translation || ""}</Text>
                {!!example && (
                  <>
                    <Text style={styles.word}>{example}</Text>
                    <Text style={styles.reading}>උදාහරණයේ උච්චාරණය: {pronounce(example, item.exampleReading)}</Text>
                    <Text style={styles.subtitle}>{item.translation || ""}</Text>
                  </>
                )}
                <TouchableOpacity accessibilityRole="button" onPress={() => speak(word, language)}>
                  <Text style={styles.reading}>🔊 වචනය අහන්න</Text>
                </TouchableOpacity>
                {!!example && (
                  <TouchableOpacity accessibilityRole="button" onPress={() => speak(example, language)}>
                    <Text style={styles.reading}>🔊 උදාහරණය අහන්න</Text>
                  </TouchableOpacity>
                )}
              </View>
            );
          })}
        </>
      );
    }

    if (page.type === "grammar") {
      return (
        <>
          <Text style={styles.pageEyebrow}>🧠 GRAMMAR · ව්‍යාකරණය</Text>
          <Text style={styles.pageTitle}>{lesson.grammarTitle || "ව්‍යාකරණය තේරුම් ගමු"}</Text>
          <Text style={styles.body}>{lesson.grammar || ""}</Text>
        </>
      );
    }

    if (page.type === "grammarTerms") {
      return (
        <>
          <Text style={styles.pageEyebrow}>🧩 GRAMMAR TERMS · {page.groupIndex + 1}</Text>
          <Text style={styles.pageTitle}>ප්‍රධාන ව්‍යාකරණ කොටස්</Text>
          {page.items.map((term, index) => {
            const phrase = term.sr || term.text || "";
            return (
              <View key={phrase + "-" + index} style={styles.item}>
                <Text style={styles.word}>{phrase}</Text>
                <Text style={styles.reading}>සිංහල උච්චාරණය: {pronounce(phrase, term.reading)}</Text>
                <Text style={styles.meaning}>{term.si || term.meaning || ""}</Text>
                <TouchableOpacity accessibilityRole="button" onPress={() => speak(phrase, language)}>
                  <Text style={styles.reading}>🔊 අහන්න</Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </>
      );
    }

    if (page.type === "examples" || page.type === "dialogue") {
      const isDialogue = page.type === "dialogue";
      return (
        <>
          <Text style={styles.pageEyebrow}>{isDialogue ? "🗣️ SPEAKING PRACTICE" : "💬 EXAMPLES"} · {page.groupIndex + 1}</Text>
          <Text style={styles.pageTitle}>{isDialogue ? "කෙටි සංවාදය පුහුණු කරමු" : "උදාහරණ බලමු"}</Text>
          {page.items.map((item, index) => {
            const phrase = item.sr || item.text || item.example || "";
            return (
              <View key={phrase + "-" + index} style={styles.item}>
                <Text style={styles.word}>{phrase}</Text>
                <Text style={styles.reading}>සිංහල උච්චාරණය: {pronounce(phrase, item.reading)}</Text>
                <Text style={styles.meaning}>{item.si || item.meaning || item.translation || ""}</Text>
                <TouchableOpacity accessibilityRole="button" onPress={() => speak(phrase, language)}>
                  <Text style={styles.reading}>🔊 {isDialogue ? "වාක්‍යය" : "උදාහරණය"} අහන්න</Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </>
      );
    }

    if (page.type === "listening") {
      const key = lesson.id + "-listen";
      return (
        <>
          <Text style={styles.pageEyebrow}>🎧 LISTENING · සවන් දීම</Text>
          <Text style={styles.pageTitle}>හඬ අසා නිවැරදි අර්ථය තෝරන්න</Text>
          <Text style={styles.subtitle}>{listening.prompt || "හඬ අසා නිවැරදි පිළිතුර තෝරන්න."}</Text>
          {!!listening.audio && (
            <>
              <Text style={styles.word}>{listening.audio}</Text>
              <Text style={styles.reading}>සිංහල උච්චාරණය: {pronounce(listening.audio, listening.reading || listening.readings?.[0])}</Text>
              <TouchableOpacity accessibilityRole="button" onPress={() => speak(listening.audio, language)} style={styles.action}>
                <Text style={styles.actionText}>🔊 නැවත අහන්න</Text>
              </TouchableOpacity>
            </>
          )}
          {renderOptions(listening, key)}
        </>
      );
    }

    if (page.type === "practice") {
      const questionIndex = page.questionIndex;
      const question = lesson.practice[questionIndex];
      const key = lesson.id + "-" + questionIndex;
      return (
        <>
          <Text style={styles.pageEyebrow}>✍️ PRACTICE · ප්‍රශ්නය {questionIndex + 1} / {lesson.practice.length}</Text>
          <Text style={styles.pageTitle}>දැන් ඔබම පිළිතුරු දෙන්න</Text>
          <Text style={styles.question}>{question.prompt}</Text>
          {renderOptions(question, key)}
        </>
      );
    }

    return (
      <>
        <Text style={styles.pageEyebrow}>🏁 LESSON CHECKPOINT</Text>
        <Text style={styles.pageTitle}>{complete ? "🎉 මේ පාඩම සම්පූර්ණයි!" : "තව පුහුණුවක් අවශ්‍යයි"}</Text>
        <Text style={styles.subtitle}>
          {complete
            ? "නියමයි! පිළිතුරු සහ Listening නිවැරදිව සම්පූර්ණ කළා. ඊළඟ පාඩමට යමු."
            : "වැරදුණු ප්‍රශ්නයක් තිබේ නම් පියවරවලින් ආපසු ගිහින් නැවත උත්සාහ කරන්න. ඔබේ පිළිතුරු සුරැකී තිබෙනවා."}
        </Text>
        <View style={styles.hint}>
          <Text style={styles.hintText}>📈 {complete ? "පුහුණුව සම්පූර්ණයි" : "සියලු ප්‍රශ්න නිවැරදිව පරීක්ෂා කළ පසු ඊළඟ පාඩමට යන්න පුළුවන්."}</Text>
        </View>
        <TouchableOpacity
          accessibilityRole="button"
          disabled={!complete}
          onPress={onComplete}
          style={[styles.action, !complete && { opacity: 0.45 }]}
        >
          <Text style={styles.actionText}>
            {lessonNumber < totalLessons ? "ඊළඟ පාඩමට යමු →" : level !== "C2" ? "ඊළඟ මට්ටමට යමු →" : "පාඨමාලාව අවසන් · ප්‍රගතිය බලමු →"}
          </Text>
        </TouchableOpacity>
      </>
    );
  })();

  return (
    <View style={styles.root}>
      <ScrollView
        style={styles.mainScroll}
        contentContainerStyle={styles.mainScrollContent}
        nestedScrollEnabled
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator
        overScrollMode="never"
      >
      <View style={styles.header}>
        <Text style={styles.eyebrow}>{level} · LESSON {lessonNumber} / {totalLessons}</Text>
        <Text style={styles.title}>{lesson.title}</Text>
        <Text style={styles.subtitle}>{lesson.objective}</Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: progress + "%" }]} />
        </View>
        <Text style={styles.progressLabel}>පියවර {safeIndex + 1} / {pages.length} · {complete ? "පාඩම සම්පූර්ණයි ✓" : "ඉගෙනීමේ ප්‍රගතිය සුරැකෙමින්"}</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.stepRow}>
        {pages.map((step, index) => (
          <TouchableOpacity
            key={step.type + "-" + index}
            accessibilityRole="button"
            accessibilityLabel={"පියවර " + (index + 1) + " වෙත යන්න"}
            accessibilityState={{ selected: safeIndex === index }}
            onPress={() => setPageIndex(index)}
            style={[styles.step, safeIndex === index && styles.stepActive, index < safeIndex && styles.stepDone]}
          >
            <Text style={[styles.stepText, safeIndex === index && styles.stepTextActive]}>{index + 1}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Animated.View style={[styles.page, { opacity: pageMotion, transform: [{ translateX: pageMotion.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }] }]}>
        <View style={styles.pageScrollContent}>
          <View style={styles.artRow}><View style={styles.artBox}><Text style={styles.artEmoji}>{art[0]}</Text></View><View style={{flex:1}}><Text style={styles.artTitle}>{art[1]}</Text><Text style={styles.artCaption}>BasaNova · {level} · {language}</Text></View></View>
          {pageContent}
        </View>
      </Animated.View>
      </ScrollView>
      <View style={styles.controls}>
        <TouchableOpacity
          accessibilityRole="button"
          disabled={safeIndex === 0}
          onPress={() => setPageIndex(value => Math.max(0, value - 1))}
          style={[styles.control, styles.back, safeIndex === 0 && { opacity: 0.35 }]}
        >
          <Text style={styles.backText}>← ආපසු</Text>
        </TouchableOpacity>
        <TouchableOpacity
          accessibilityRole="button"
          disabled={safeIndex >= pages.length - 1}
          onPress={() => setPageIndex(value => Math.min(pages.length - 1, value + 1))}
          style={[styles.control, styles.next, safeIndex >= pages.length - 1 && { opacity: 0.4 }]}
        >
          <Text style={styles.nextText}>{safeIndex >= pages.length - 1 ? "✓ අවසන්" : "ඊළඟට →"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
