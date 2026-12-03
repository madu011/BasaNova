import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SERBIAN_ALPHABET, ENGLISH_ALPHABET } from "./alphabetData";

const makeStyles=C=>StyleSheet.create({
 panel:{backgroundColor:C.panel,padding:18,borderRadius:20,borderWidth:1,borderColor:C.line,marginTop:16},
 title:{fontSize:18,fontWeight:"900",color:C.white},
 sub:{fontSize:13,color:C.muted,lineHeight:21,marginTop:8},
 row:{backgroundColor:C.bg,borderWidth:1,borderColor:C.line,borderRadius:13,padding:13,marginTop:10},
 top:{flexDirection:"row",alignItems:"center",gap:12},
 letter:{fontSize:25,fontWeight:"900",color:C.teal,minWidth:48},
 pair:{fontSize:20,fontWeight:"800",color:C.gold},
 heading:{fontSize:12,fontWeight:"900",color:C.teal,marginTop:10},
 detail:{fontSize:13,color:C.white,lineHeight:21,marginTop:4},
 read:{fontSize:12,color:C.gold,marginTop:5},
 action:{alignSelf:"flex-start",paddingVertical:7,paddingHorizontal:10,backgroundColor:C.panel2,borderRadius:9,borderWidth:1,borderColor:C.line,borderBottomWidth:3,borderBottomColor:C.line,marginTop:9,elevation:2},
});
export default function AlphabetScreen({language,colors,speak,onBack}){
 const s=makeStyles(colors);
 const serbian=language==="Serbian";
 const [serbianScript,setSerbianScript]=useState("Latin");
 const cyrillicOrder="АБВГДЂЕЖЗИЈКЛЉМНЊОПРСТЋУФХЦЧЏШ".split("");
 const entries=serbian?(serbianScript==="Latin"?SERBIAN_ALPHABET:[...SERBIAN_ALPHABET].sort((a,b)=>cyrillicOrder.indexOf(a.cyrillic)-cyrillicOrder.indexOf(b.cyrillic))):ENGLISH_ALPHABET;
 return <View style={s.panel}>
  <Text style={s.title}>{serbian?"🇷🇸 Serbian අකුරු මාලාව":"🇬🇧 English Alphabet"}</Text>
  <Text style={s.sub}>{serbian?"Serbian භාෂාවේ අකුරු 30ක් තියෙනවා. Latin සහ Cyrillic අක්ෂර දෙකම මෙහි වෙන වෙනම නිවැරදි අනුපිළිවෙළට බලන්න පුළුවන්. අකුරේ නම, හඬ, උදාහරණ වචනය සහ සිංහල තේරුමත් දක්වා ඇත. Dž, Lj, Nj යන දෙඅකුරු එකතුවත් එක් අකුරක් ලෙස ගණන් ගනී.":"English භාෂාවේ අකුරු 26ක් A සිට Z දක්වා අනුපිළිවෙළට දක්වා ඇත. අකුරේ නම, සාමාන්‍ය ආරම්භක හඬක්, උදාහරණ වචනය සහ සිංහල තේරුම මෙහි ඇත."}</Text>
  {serbian&&<View style={{flexDirection:"row",gap:8,marginTop:13}}>{["Latin","Cyrillic"].map(script=><TouchableOpacity key={script} accessibilityRole="button" accessibilityState={{selected:serbianScript===script}} onPress={()=>setSerbianScript(script)} style={[s.action,{flex:1,alignItems:"center",backgroundColor:serbianScript===script?colors.teal:colors.panel2}]}><Text style={{color:serbianScript===script?colors.bg:colors.teal,fontWeight:"900"}}>{script==="Latin"?"A B C · Latin":"А Б В · Кирилица"}</Text></TouchableOpacity>)}</View>}
  <View style={{backgroundColor:colors.panel2,borderRadius:12,padding:12,marginTop:12}}>
   <Text style={s.heading}>💡 මතක තබාගන්න</Text>
   <Text style={s.sub}>{serbian?"Serbian උච්චාරණය සාමාන්‍යයෙන් අකුරු අනුව ස්ථාවරයි. Č සහ Ć, Dž සහ Đ වෙනස් හඬවල්. Sinhala අකුරෙන් දක්වන හඬ ආසන්න මඟපෙන්වීමක් පමණයි.":"English අකුරක නම සහ වචනයකදී එන හඬ එකම දෙයක් නොවේ. එකම අකුරට වචනය අනුව හඬ කිහිපයක් තිබිය හැක. Sinhala හඬ ලිවීම ආසන්න මඟපෙන්වීමක් පමණයි."}</Text>
  </View>
  {entries.map((item,index)=>{
   const latin=serbian?(serbianScript==="Latin"?item.latin:item.cyrillic):item.letter;
   const paired=serbian?(serbianScript==="Latin"?item.cyrillic:item.latin):null;
   const example=item.word;
   return <View key={latin} style={s.row}>
    <View style={s.top}>
     <Text style={s.letter}>{latin}</Text>
     {serbian&&<Text style={s.pair}>{paired}</Text>}
     <View style={{flex:1}}>
      <Text style={s.heading}>{serbian?"අකුරේ නම":"Letter name"}: {item.name}</Text>
      <Text style={s.read}>හඬ: {item.sound}</Text>
     </View>
     <Text style={{color:colors.muted,fontSize:11,fontWeight:"800"}}>{index+1}/{serbian?30:26}</Text>
    </View>
    <Text style={s.detail}>උදාහරණය: {example} · {item.reading}</Text>
    <Text style={s.detail}>තේරුම: {item.meaning}</Text>
    <View style={{flexDirection:"row",flexWrap:"wrap",gap:7}}>
     <TouchableOpacity accessibilityRole="button" onPress={()=>speak(item.spokenName,language)} style={s.action}>
      <Text style={{color:colors.teal,fontSize:12,fontWeight:"900"}}>🔊 අකුරේ නම අහන්න</Text>
     </TouchableOpacity>
     <TouchableOpacity accessibilityRole="button" onPress={()=>speak(example,language)} style={s.action}>
      <Text style={{color:colors.teal,fontSize:12,fontWeight:"900"}}>🔊 වචනය අහන්න</Text>
     </TouchableOpacity>
    </View>
   </View>;
  })}
  <TouchableOpacity accessibilityRole="button" onPress={onBack} style={[s.action,{marginTop:16}]}>
   <Text style={{color:colors.teal,fontWeight:"900"}}>← පාඨමාලාවට ආපසු</Text>
  </TouchableOpacity>
 </View>;
}
