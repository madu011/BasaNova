import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SERBIAN_ALPHABET, ENGLISH_ALPHABET } from "./alphabetData";

const makeStyles = C => StyleSheet.create({
 panel: { backgroundColor: C.panel, padding: 18, borderRadius: 20, borderWidth: 1, borderColor: C.line, marginTop: 16 },
 title: { fontSize: 19, fontWeight: "900", color: C.white },
 sub: { fontSize: 13, color: C.muted, lineHeight: 21, marginTop: 8 },
 scriptRow: { flexDirection: "row", gap: 9, marginTop: 14 },
 scriptButton: { flex: 1, minHeight: 42, alignItems: "center", justifyContent: "center", paddingHorizontal: 8, paddingVertical: 9, borderRadius: 12, backgroundColor: C.panel2, borderWidth: 1, borderColor: C.line, borderBottomWidth: 3, borderBottomColor: C.line, elevation: 2 },
 scriptButtonActive: { backgroundColor: C.teal, borderColor: C.teal, borderBottomColor: C.tealDark || C.teal, elevation: 3 },
 scriptButtonText: { color: C.teal, fontSize: 12, fontWeight: "900", textAlign: "center" },
 scriptButtonTextActive: { color: C.bg },
 sectionLabel: { color: C.teal, fontSize: 12, fontWeight: "900", letterSpacing: 0.5, marginTop: 17 },
 grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 9, marginTop: 12 },
 letterButton: { width: "18%", minWidth: 42, minHeight: 58, alignItems: "center", justifyContent: "center", paddingVertical: 5, borderRadius: 13, backgroundColor: C.bg, borderWidth: 1, borderColor: C.line, borderBottomWidth: 4, borderBottomColor: C.panel2, shadowColor: "#000000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.13, shadowRadius: 2, elevation: 2 },
 letterButtonActive: { backgroundColor: C.teal, borderColor: C.teal, borderBottomColor: C.tealDark || C.teal, transform: [{ translateY: -1 }], elevation: 3 },
 letterButtonText: { color: C.white, fontSize: 22, fontWeight: "900", textAlign: "center", includeFontPadding: false },
 letterButtonTextActive: { color: C.bg },
 letterPair: { color: C.gold, fontSize: 10, fontWeight: "800", marginTop: 3, textAlign: "center" },
 letterPairActive: { color: C.bg },
 detailPanel: { backgroundColor: C.bg, borderWidth: 1, borderColor: C.line, borderBottomWidth: 3, borderBottomColor: C.panel2, borderRadius: 17, padding: 15, marginTop: 18 },
 detailTop: { flexDirection: "row", alignItems: "center", gap: 13 },
 letterBadge: { width: 72, height: 72, alignItems: "center", justifyContent: "center", borderRadius: 18, backgroundColor: C.panel2, borderWidth: 1, borderColor: C.line, borderBottomWidth: 3, borderBottomColor: C.line },
 letterBadgeText: { color: C.teal, fontSize: 34, fontWeight: "900", textAlign: "center" },
 detailEyebrow: { color: C.teal, fontSize: 10, fontWeight: "900", letterSpacing: 1 },
 detailTitle: { color: C.white, fontSize: 18, fontWeight: "900", marginTop: 5 },
 detailLine: { color: C.white, fontSize: 13, lineHeight: 21, marginTop: 9 },
 detailMeaning: { color: C.gold, fontSize: 16, lineHeight: 23, fontWeight: "900", marginTop: 7 },
 soundPanel: { backgroundColor: C.panel2, padding: 12, borderRadius: 12, marginTop: 12 },
 actionRow: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 12 },
 action: { alignSelf: "flex-start", paddingVertical: 10, paddingHorizontal: 12, backgroundColor: C.panel2, borderRadius: 10, borderWidth: 1, borderColor: C.line, borderBottomWidth: 3, borderBottomColor: C.line, elevation: 2 }
});

export default function AlphabetScreen({ language, colors, speak, onBack }) {
 const s = makeStyles(colors);
 const serbian = language === "Serbian";
 const [serbianScript, setSerbianScript] = useState("Latin");
 const [selectedIndex, setSelectedIndex] = useState(0);
 const cyrillicOrder = "АБВГДЂЕЖЗИЈКЛЉМНЊОПРСТЋУФХЦЧЏШ".split("");
 const entries = serbian
  ? (serbianScript === "Latin"
    ? SERBIAN_ALPHABET
    : [...SERBIAN_ALPHABET].sort((a, b) => cyrillicOrder.indexOf(a.cyrillic) - cyrillicOrder.indexOf(b.cyrillic)))
  : ENGLISH_ALPHABET;
 const selected = entries[selectedIndex] || entries[0] || null;
 const selectedLetter = selected ? (serbian ? (serbianScript === "Latin" ? selected.latin : selected.cyrillic) : selected.letter) : "";
 const selectedPair = selected && serbian ? (serbianScript === "Latin" ? selected.cyrillic : selected.latin) : null;

 return <View style={s.panel}>
  <Text style={s.title}>{serbian ? "🇷🇸 Serbian අකුරු මාලාව" : "🇬🇧 English Alphabet"}</Text>
  <Text style={s.sub}>{serbian
   ? "Serbian භාෂාවේ අකුරු 30ක් තියෙනවා. Latin සහ Cyrillic අක්ෂර දෙකම නිවැරදි අනුපිළිවෙළට බලන්න. අකුර තෝරන විට නම, හඬ, උදාහරණ වචනය සහ සිංහල තේරුම පහළින් පෙන්වයි."
   : "English භාෂාවේ අකුරු 26ක් A සිට Z දක්වා පිළිවෙළට බලන්න. අකුර තෝරන විට නම, හඬ, උදාහරණ වචනය සහ සිංහල තේරුම පහළින් පෙන්වයි."}</Text>

  {serbian && <View style={s.scriptRow}>
   {["Latin", "Cyrillic"].map(script => {
    const active = serbianScript === script;
    return <TouchableOpacity key={script} accessibilityRole="button" accessibilityState={{ selected: active }} onPress={() => { setSerbianScript(script); setSelectedIndex(0); }} style={[s.scriptButton, active && s.scriptButtonActive]}>
     <Text style={[s.scriptButtonText, active && s.scriptButtonTextActive]}>{script === "Latin" ? "A B C · Latin" : "А Б В · Кирилица"}</Text>
    </TouchableOpacity>;
   })}
  </View>}

  <View style={s.soundPanel}>
   <Text style={s.sectionLabel}>{serbian ? "📌 Serbian" : "📌 English"} · {entries.length} {serbian ? "අකුරු" : "letters"}</Text>
   <Text style={s.sub}>අකුර තෝරන්න. එයට අදාළ විස්තරය පහළ විශේෂ පැනලයෙන් බලන්න.</Text>
  </View>

  <View style={s.grid}>
   {entries.map((item, index) => {
    const primary = serbian ? (serbianScript === "Latin" ? item.latin : item.cyrillic) : item.letter;
    const paired = serbian ? (serbianScript === "Latin" ? item.cyrillic : item.latin) : null;
    const active = selectedIndex === index;
    return <TouchableOpacity key={primary} accessibilityRole="button" accessibilityLabel={primary + " අකුරේ විස්තර බලන්න"} accessibilityState={{ selected: active }} onPress={() => setSelectedIndex(index)} style={[s.letterButton, active && s.letterButtonActive]}>
     <Text style={[s.letterButtonText, active && s.letterButtonTextActive, primary.length > 1 && { fontSize: 17 }]}>{primary}</Text>
     {!!paired && <Text style={[s.letterPair, active && s.letterPairActive]}>{paired}</Text>}
    </TouchableOpacity>;
   })}
  </View>

  {!!selected && <View style={s.detailPanel}>
   <View style={s.detailTop}>
    <View style={s.letterBadge}><Text style={s.letterBadgeText}>{selectedLetter}</Text></View>
    <View style={{ flex: 1 }}>
     <Text style={s.detailEyebrow}>{serbian ? "SERBIAN ALPHABET" : "ENGLISH ALPHABET"} · {selectedIndex + 1}/{entries.length}</Text>
     <Text style={s.detailTitle}>{serbian ? "අකුරේ නම" : "Letter name"}: {selected.name}</Text>
     {!!selectedPair && <Text style={s.sub}>අනෙක් අක්ෂරය: {selectedPair}</Text>}
    </View>
   </View>
   <Text style={s.detailLine}>🔉 හඬ: {selected.sound}</Text>
   <View style={s.soundPanel}>
    <Text style={s.detailEyebrow}>📝 EXAMPLE WORD</Text>
    <Text style={[s.detailTitle, { fontSize: 21 }]}>{selected.word}</Text>
    <Text style={s.detailLine}>සිංහලෙන් උච්චාරණය: {selected.reading}</Text>
    <Text style={s.detailMeaning}>තේරුම: {selected.meaning}</Text>
   </View>
   <View style={s.actionRow}>
    <TouchableOpacity accessibilityRole="button" onPress={() => speak(selected.spokenName, language)} style={s.action}>
     <Text style={{ color: colors.teal, fontSize: 12, fontWeight: "900" }}>🔊 අකුරේ නම අහන්න</Text>
    </TouchableOpacity>
    <TouchableOpacity accessibilityRole="button" onPress={() => speak(selected.word, language)} style={s.action}>
     <Text style={{ color: colors.teal, fontSize: 12, fontWeight: "900" }}>🔊 වචනය අහන්න</Text>
    </TouchableOpacity>
   </View>
  </View>}

  <TouchableOpacity accessibilityRole="button" onPress={onBack} style={[s.action, { marginTop: 17 }]}>
   <Text style={{ color: colors.teal, fontWeight: "900" }}>← පාඨමාලාවට ආපසු</Text>
  </TouchableOpacity>
 </View>;
}
