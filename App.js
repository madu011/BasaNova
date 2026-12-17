import React, { createContext, useContext, useMemo, useState, useEffect, useRef } from "react";
import { View, Text, TouchableOpacity as NativeTouchableOpacity, ScrollView, StyleSheet, StatusBar, TextInput, AppState, BackHandler, Linking, Share, Platform, Modal, Animated, ActivityIndicator } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import * as Speech from "expo-speech";
import { ExpoSpeechRecognitionModule } from "expo-speech-recognition";
import * as Clipboard from "expo-clipboard";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { startBackgroundListening, stopBackgroundListening } from "./modules/basanova-background-listener";
import appConfig from "./app.json";
import LessonPager from "./LessonPager";
import LearningJourney from "./LearningJourney";
import AlphabetScreen from "./AlphabetScreen";
import VerbGuideScreen from "./VerbGuideScreen";
import { pronounceForCourse } from "./pronunciation";
import { buildIssueReport, sanitizeDiagnosticText } from "./diagnostics";
import { COURSE_LEVELS, LESSON_METHOD } from "./curriculum";
import { getCourseLesson, getCourseLessonCount, forEachCourseLesson } from "./lessonRegistry";
import { SERBIAN_A1_LISTENING, SERBIAN_A1_MIXED_REVISION } from "./serbianRevision";
import { SERBIAN_A1_FINAL_EXAM, ENGLISH_A1_FINAL_EXAM } from "./a1FinalExams";
import { buildA2Assessments } from "./a2FinalExams";
import { alignSerbianAssessmentWords } from "./assessmentAlignment";


import { SERBIAN_C1_MIXED_REVISION, ENGLISH_C1_MIXED_REVISION, SERBIAN_C1_FINAL_EXAM, ENGLISH_C1_FINAL_EXAM } from "./c1FinalExams";
import { SERBIAN_C2_MIXED_REVISION, ENGLISH_C2_MIXED_REVISION, SERBIAN_C2_FINAL_EXAM, ENGLISH_C2_FINAL_EXAM } from "./c2FinalExams";
import { SERBIAN_B2_FINAL_EXAM, ENGLISH_B2_FINAL_EXAM, SERBIAN_B2_MIXED_REVISION, ENGLISH_B2_MIXED_REVISION } from "./b2FinalExams";

import { SERBIAN_B1_FINAL_EXAM, ENGLISH_B1_FINAL_EXAM, SERBIAN_B1_MIXED_REVISION, ENGLISH_B1_MIXED_REVISION } from "./b1FinalExams";
import { SERBIAN_EXTRA_VOCAB, ENGLISH_EXTRA_VOCAB } from "./vocabularyPacks";
import { SERBIAN_VOCAB_PACK_2, ENGLISH_VOCAB_PACK_2 } from "./vocabularyPack2";
import { SERBIAN_VOCAB_PACK_3, ENGLISH_VOCAB_PACK_3 } from "./vocabularyPack3";
import { SERBIAN_VOCAB_PACK_4, ENGLISH_VOCAB_PACK_4 } from "./vocabularyPack4";
import { SERBIAN_VOCAB_PACK_5, ENGLISH_VOCAB_PACK_5 } from "./vocabularyPack5";
import { SERBIAN_VOCAB_PACK_6, ENGLISH_VOCAB_PACK_6 } from "./vocabularyPack6";
import { SERBIAN_VOCAB_PACK_7, ENGLISH_VOCAB_PACK_7 } from "./vocabularyPack7";
import { SERBIAN_VOCAB_PACK_8, ENGLISH_VOCAB_PACK_8 } from "./vocabularyPack8";
import { SERBIAN_VOCAB_PACK_9, ENGLISH_VOCAB_PACK_9 } from "./vocabularyPack9";
import { SERBIAN_VOCAB_PACK_10, ENGLISH_VOCAB_PACK_10 } from "./vocabularyPack10";
import { SERBIAN_VOCAB_PACK_11, ENGLISH_VOCAB_PACK_11 } from "./vocabularyPack11";
import { SERBIAN_VOCAB_PACK_12, ENGLISH_VOCAB_PACK_12 } from "./vocabularyPack12";
import { SERBIAN_VOCAB_PACK_13, ENGLISH_VOCAB_PACK_13 } from "./vocabularyPack13";
import { SLANG_VOCAB } from "./slangVocabulary";

let cachedA2Assessments = null;
const getA2Assessments = () => {
 if (!cachedA2Assessments) {
  const compactLessons = language => { const result=[]; forEachCourseLesson(language,"A2",lesson=>result.push({vocabulary:lesson.vocabulary||[],listeningPractice:lesson.listeningPractice||null})); return result; };
  cachedA2Assessments = buildA2Assessments(compactLessons("Serbian"),compactLessons("English"));
 }
 return cachedA2Assessments;
};





const PALETTES={dark:{bg:"#171512",panel:"#25211B",panel2:"#332B20",teal:"#F6B23C",tealDark:"#B97918",gold:"#FFD27A",white:"#FFF8EB",muted:"#B9AC98",line:"#4A3D2B",nav:"#201B15",ink:"#35230B"},light:{bg:"#FFF8E8",panel:"#FFFFFF",panel2:"#FFF0CC",teal:"#F3A712",tealDark:"#BD7608",gold:"#D78B07",white:"#302719",muted:"#7C705F",line:"#EFDFBE",nav:"#FFFDF8",ink:"#342307"}};
const ThemeContext=createContext(null);
function ScreenTransition({children,fullScreen=false}){
 const progress=useRef(new Animated.Value(0)).current;
 useEffect(()=>{
  progress.setValue(0);
  const animation=Animated.timing(progress,{toValue:1,duration:155,useNativeDriver:true});
  animation.start();
  return ()=>animation.stop();
 },[progress]);
 return <Animated.View style={{width:"100%",...(fullScreen?{flex:1}:null),opacity:progress,transform:[{translateY:progress.interpolate({inputRange:[0,1],outputRange:[7,0]})}]}}>{children}</Animated.View>;
}
const readableControlLabel=children=>{
 if(typeof children==="string"||typeof children==="number"){const value=String(children).trim();return /[\p{L}\p{N}]/u.test(value)?value:"";}
 if(Array.isArray(children))return children.map(readableControlLabel).filter(Boolean).join(" ").trim();
 if(React.isValidElement(children))return children.props.accessibilityLabel||readableControlLabel(children.props.children);
 return "";
};
function TouchableOpacity({children,accessibilityRole="button",accessibilityLabel,accessibilityState,disabled=false,style,...props}){
 const label=accessibilityLabel||readableControlLabel(children)||"ක්‍රියා බොත්තම";
 return <NativeTouchableOpacity {...props} disabled={disabled} accessibilityRole={accessibilityRole} accessibilityLabel={label} accessibilityState={{...accessibilityState,disabled}} style={[style,disabled&&{opacity:0.45}]}>{children}</NativeTouchableOpacity>;
}
function AppDialog({dialog,onClose,colors}){
 if(!dialog)return null;
 const buttons=Array.isArray(dialog.buttons)&&dialog.buttons.length?dialog.buttons:[{text:"හරි"}];
 return <Modal transparent visible animationType="fade" statusBarTranslucent onRequestClose={()=>onClose(true)}>
  <View style={{flex:1,backgroundColor:"rgba(0,0,0,0.66)",justifyContent:"center",alignItems:"center",padding:22}}>
   <View accessibilityViewIsModal style={{width:"100%",maxWidth:430,backgroundColor:colors.panel,borderRadius:22,borderWidth:1,borderColor:colors.line,borderBottomWidth:4,borderBottomColor:colors.tealDark||colors.line,padding:20,shadowColor:"#000000",shadowOffset:{width:0,height:8},shadowOpacity:0.28,shadowRadius:12,elevation:12}}>
    <View style={{width:42,height:4,borderRadius:4,backgroundColor:colors.teal,marginBottom:17}}/>
    <Text style={{fontSize:18,fontWeight:"900",lineHeight:26,color:colors.white}}>{dialog.title}</Text>
    {!!dialog.message&&<Text style={{fontSize:14,lineHeight:23,color:colors.muted,marginTop:10}}>{dialog.message}</Text>}
    <View style={{flexDirection:"row",flexWrap:"wrap",gap:9,marginTop:21}}>
     {buttons.map((button,index)=>{
      const cancel=button.style==="cancel";
      const destructive=button.style==="destructive";
      const backgroundColor=cancel?colors.panel2:(destructive?"#B84D55":colors.teal);
      const borderColor=cancel?colors.line:(destructive?"#B84D55":colors.teal);
      const textColor=cancel?colors.teal:(destructive?"#FFFFFF":colors.ink);
      return <TouchableOpacity key={button.text+"-"+index} accessibilityRole="button" onPress={()=>{onClose(false);if(typeof button.onPress==="function")button.onPress();}} style={{flex:1,minWidth:112,minHeight:46,justifyContent:"center",alignItems:"center",paddingHorizontal:10,paddingVertical:10,borderRadius:12,backgroundColor,borderWidth:1,borderColor,borderBottomWidth:3,borderBottomColor:cancel?colors.line:(destructive?"#87353D":colors.tealDark||colors.teal),shadowColor:"#000000",shadowOffset:{width:0,height:2},shadowOpacity:0.14,shadowRadius:2,elevation:2}}>
       <Text style={{color:textColor,fontSize:12,fontWeight:"900",textAlign:"center",lineHeight:18}}>{button.text}</Text>
      </TouchableOpacity>;
     })}
    </View>
   </View>
  </View>
 </Modal>;
}
const MISSIONS=["අලුත් වචන 5ක් ඉගෙනගන්න","සංවාදයකට සවන් දෙන්න","වාක්‍යයක් හඬින් නැවත කියන්න"];
const MISSION_ICONS=["📚","👂","🗣️"];
const EMPTY_WORDS=[];
const APP_VERSION=appConfig.expo.version;
const LATEST_RELEASE_API="https://api.github.com/repos/madu011/BasaNova/releases/latest";
const compareAppVersions=(left,right)=>{
 const parse=value=>{
  const parts=String(value||"").replace(/^v/i,"").split(".").slice(0,3).map(part=>Number.parseInt(part,10));
  return parts.length===3&&parts.every(Number.isFinite)?parts:null;
 };
 const x=parse(left),y=parse(right);
 if(!x||!y)return 0;
 for(let i=0;i<3;i++){if(x[i]!==y[i])return x[i]>y[i]?1:-1;}
 return 0;
};
const findLatestReleaseApk=(release,version)=>{
 const expectedName=`BasaNova-v${version}.apk`;
 if(!Array.isArray(release?.assets))return null;
 return release.assets.find(asset=>asset?.name===expectedName&&typeof asset.browser_download_url==="string")||null;
};
const localDateKey=()=>{const now=new Date();return [now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-");};
const isRecord=value=>value!==null&&typeof value==="object"&&!Array.isArray(value);
const normalizeTranslationText=value=>{
 if(typeof value==="string"){
  const text=value.trim();
  if(!text||/^\\[object\\s+object\\]$/i.test(text)||/^(?:undefined|null)$/i.test(text))return "";
  return text;
 }
 if(typeof value==="number"&&Number.isFinite(value))return String(value);
 if(value&&typeof value==="object"&&!Array.isArray(value)){
  for(const key of ["translatedText","text","translation","value","result","output","content"]){
   const text=normalizeTranslationText(value[key]);
   if(text)return text;
  }
 }
 if(Array.isArray(value)){
  for(const item of value){const text=normalizeTranslationText(item);if(text)return text;}
 }
 return "";
};
const extractMyMemoryTranslation=data=>{
 if(!isRecord(data)||(data.responseStatus!=null&&Number(data.responseStatus)!==200))return "";
 const result=normalizeTranslationText(data?.responseData?.translatedText);
 if(result&&!/^invalid source/i.test(result))return result;
 const candidates=[data?.responseData?.translation,data?.responseData?.matches,data?.translation?.translatedText,data?.translatedText,data?.matches];
 for(const candidate of candidates){const text=normalizeTranslationText(candidate);if(text&&!/^invalid source/i.test(text))return text;}
 return "";
};
const requestMyMemoryTranslation=async(sourceText,sourceCode,targetCode,signal)=>{
 const source=String(sourceText||"").trim();if(!source||!sourceCode||!targetCode)return "";
 const url="https://api.mymemory.translated.net/get?q="+encodeURIComponent(source)+"&langpair="+encodeURIComponent(sourceCode+"|"+targetCode);
 const controller={signal};
 const response=await fetch(url,{signal:controller.signal});if(!response.ok)return "";
 return extractMyMemoryTranslation(await response.json());
};
const translateWithMyMemoryFallback=async(sourceText,sourceCode,targetCode,signal)=>{
 let translated="";
 try{translated=await requestMyMemoryTranslation(sourceText,sourceCode,targetCode,signal);}catch(error){if(error?.name==="AbortError")throw error;}
 if(translated)return translated;
 if(sourceCode==="en"||targetCode==="en")return "";
 let englishText="";
 try{englishText=await requestMyMemoryTranslation(sourceText,sourceCode,"en",signal);}catch(error){if(error?.name==="AbortError")throw error;}
 if(!englishText)return "";
 try{return await requestMyMemoryTranslation(englishText,"en",targetCode,signal);}catch(error){if(error?.name==="AbortError")throw error;return "";}
};
const getAndroidSpeechRecognitionOptions=()=>{
 if(Platform.OS!=="android")return {};
 try{
  const services=typeof ExpoSpeechRecognitionModule.getSpeechRecognitionServices==="function"?ExpoSpeechRecognitionModule.getSpeechRecognitionServices():[];
  const defaultService=typeof ExpoSpeechRecognitionModule.getDefaultRecognitionService==="function"?ExpoSpeechRecognitionModule.getDefaultRecognitionService():null;
  const defaultPackage=defaultService?.packageName||"";
  const preferredPackage=Number(Platform.Version)>=33?"com.google.android.tts":"com.google.android.googlequicksearchbox";
  const selectedPackage=Array.isArray(services)&&services.includes(preferredPackage)?preferredPackage:Array.isArray(services)&&defaultPackage&&services.includes(defaultPackage)?defaultPackage:"";
  return {...(selectedPackage?{androidRecognitionServicePackage:selectedPackage}:{}),androidAudioFocus:true};
 }catch{return {androidAudioFocus:true};}
};
const cleanProgressMap=(value,valid)=>{
 if(!isRecord(value))return {};
 const entries=Object.entries(value).filter(([key,item])=>
  key.length>0&&key.length<=180&&key!=="__proto__"&&key!=="constructor"&&key!=="prototype"&&valid(item)
 ).slice(0,6000);
 return Object.fromEntries(entries);
};
const cleanLearnedWords=value=>Array.isArray(value)
 ?[...new Set(value.filter(item=>typeof item==="string"&&item.trim()).map(item=>item.trim()))].slice(0,2000)
 :[];
const cleanMissionIndexes=value=>Array.isArray(value)
 ?[...new Set(value.filter(item=>Number.isInteger(item)&&item>=0&&item<MISSIONS.length))]
 :[];
const LEVEL_LABELS={A1:"A1",A2:"A2",B1:"B1",B2:"B2",C1:"C1",C2:"C2"};

const courses={
 Serbian:[
  ["Zdravo","ආයුබෝවන් / හෙලෝ","ස්ද්‍රාවෝ","Zdravo, kako si?","හෙලෝ, ඔයාට කොහොමද?"],
  ["Dobar dan","සුබ දවසක්","දොබාර් දාන්","Dobar dan, gospodine.","සුබ දවසක් මහත්මයා."],
  ["Dobro jutro","සුබ උදෑසනක්","දොබ්‍රො යූත්‍රො","Dobro jutro svima.","හැමෝටම සුබ උදෑසනක්."],
  ["Dobro veče","සුබ සන්ධ්‍යාවක්","දොබ්‍රො වෙචේ","Dobro veče, Ana.","සුබ සන්ධ්‍යාවක්, ආනා."],
  ["Laku noć","සුබ රාත්‍රියක්","ලාකු නොච්","Laku noć i prijatno spavaj.","සුබ රාත්‍රියක්, සුවසේ නිදාගන්න."],
  ["Hvala","ස්තුතියි","හ්වාලා","Hvala puno.","බොහොම ස්තුතියි."],
  ["Molim","කරුණාකර / ඔබට සාදරයෙන්","මොලීම්","Molim vas, sačekajte.","කරුණාකර ටිකක් ඉන්න."],
  ["Izvinite","සමාවෙන්න","ඉස්විනිතේ","Izvinite, gde je stanica?","සමාවෙන්න, නැවතුම්පොළ කොහෙද?"],
  ["Da","ඔව්","දා","Da, razumem.","ඔව්, මට තේරෙනවා."],
  ["Ne","නැහැ","නේ","Ne, hvala.","එපා, ස්තුතියි."],
  ["Kako si?","ඔයාට කොහොමද?","කාකො සී","Zdravo! Kako si?","හෙලෝ! ඔයාට කොහොමද?"],
  ["Dobro sam","මම හොඳින්","දොබ්‍රො සාම්","Dobro sam, hvala.","මම හොඳින්, ස්තුතියි."],
  ["Kako se zoveš?","ඔයාගේ නම මොකක්ද?","කාකො සේ සොවේෂ්","Kako se zoveš?","ඔයාගේ නම මොකක්ද?"],
  ["Zovem se...","මගේ නම...","සොවේම් සේ","Zovem se Madhuranga.","මගේ නම මධුරංග."],
  ["Ne razumem","මට තේරෙන්නේ නැහැ","නේ රාසුමේම්","Izvinite, ne razumem.","සමාවෙන්න, මට තේරෙන්නේ නැහැ."],
  ["Govorite li engleski?","ඔබ ඉංග්‍රීසි කතා කරනවාද?","ගොවොරිතේ ලි එන්ග්ලෙස්කි","Govorite li engleski?","ඔබ ඉංග්‍රීසි කතා කරනවාද?"],
  ["Koliko košta?","කීයද? / මිල කීයද?","කොලිකො කොෂ්තා","Koliko košta ova kafa?","මේ කෝපි එක කීයද?"],
  ["Gde je...?","... කොහෙද?","ග්දේ යේ","Gde je autobuska stanica?","බස් නැවතුම්පොළ කොහෙද?"],
  ["Voda","වතුර","වොදා","Molim vas, jednu vodu.","කරුණාකර වතුර එකක් දෙන්න."],
  ["Račun, molim","බිල දෙන්න","රාචූන්, මොලීම්","Račun, molim.","බිල දෙන්න."],
  ["Koliko je sati?","වෙලාව කීයද?","කොලිකො යේ සාති","Izvinite, koliko je sati?","සමාවෙන්න, වෙලාව කීයද?"],
  ["Govorite sporije, molim","කරුණාකර හෙමින් කතා කරන්න","ගොවොරිතේ ස්පොරියේ, මොලීම්","Govorite sporije, molim.","කරුණාකර හෙමින් කතා කරන්න."],
  ["Možete li ponoviti?","නැවත කියන්න පුළුවන්ද?","මොෂෙතේ ලි පොනොවිතී","Izvinite, možete li ponoviti?","සමාවෙන්න, නැවත කියන්න පුළුවන්ද?"],
  ["Razumem","මට තේරෙනවා","රාසුමේම්","Da, razumem.","ඔව්, මට තේරෙනවා."],
  ["Ne znam","මම දන්නේ නැහැ","නේ ස්නාම්","Izvinite, ne znam.","සමාවෙන්න, මම දන්නේ නැහැ."],
  ["Gde je toalet?","වැසිකිළිය කොහෙද?","ග්දේ යේ තොඅලෙත්","Gde je toalet, molim?","වැසිකිළිය කොහෙද, කරුණාකර?"],
  ["Treba mi pomoć","මට උදව් අවශ්‍යයි","ත්‍රෙබා මි පොමොච්","Treba mi pomoć, molim vas.","මට උදව් අවශ්‍යයි, කරුණාකර."],
  ["Radim danas","මම අද වැඩ කරනවා","රාදිම් දනාස්","Danas radim do šest.","මම අද හය වෙනකම් වැඩ කරනවා."],
  ["Završio sam","මම ඉවර කළා (පිරිමි කථිකයා)","සාව්ර්ෂියො සාම්","Završio sam posao.","මම වැඩේ ඉවර කළා."],
  ["Gde treba da idem?","මම කොහෙටද යන්න ඕනේ?","ග්දේ ත්‍රෙබා දා ඉදෙම්","Gde treba da idem sada?","මම දැන් කොහෙටද යන්න ඕනේ?"],
  ["Dobro","හොඳයි","දොබ්‍රො","Sve je dobro.","හැමදේම හොඳයි."],
  ["Loše","නරකයි","ලොෂේ","Danas se osećam loše.","අද මට හොඳ නැහැ."],
  ["Danas","අද","දනාස්","Danas radim.","මම අද වැඩ කරනවා."],
  ["Sutra","හෙට","සුත්‍රා","Vidimo se sutra.","හෙට හමුවෙමු."],
  ["Juče","ඊයේ","යූචේ","Juče sam radio.","මම ඊයේ වැඩ කළා."],
  ["Sada","දැන්","සාදා","Dođi sada, molim te.","කරුණාකර දැන් එන්න."],
  ["Kasnije","පසුව","කාස්නියේ","Razgovaraćemo kasnije.","අපි පසුව කතා කරමු."],
  ["Ujutru","උදේ","උයුත්‍රු","Radim ujutru.","මම උදේ වැඩ කරනවා."],
  ["Uveče","සවස","උවෙචේ","Dolazim uveče.","මම සවස එනවා."],
  ["Hrana","ආහාර","හ්‍රානා","Hrana je spremna.","කෑම සූදානම්."],
  ["Hleb","පාන්","හ්ලෙබ්","Kupio sam hleb.","මම පාන් ගත්තා."],
  ["Mleko","කිරි","ම්ලෙකො","Treba mi mleko.","මට කිරි අවශ්‍යයි."],
  ["Kafa","කෝපි","කාෆා","Pijem kafu ujutru.","මම උදේ කෝපි බොනවා."],
  ["Čaj","තේ","චායි","Želim jedan čaj.","මට තේ එකක් ඕනේ."],
  ["Vreme","කාලය / කාලගුණය","ව්‍රෙමේ","Nemam mnogo vremena.","මට වැඩි වෙලාවක් නැහැ."],
  ["Novac","මුදල්","නොවාත්ස්","Nemam dovoljno novca.","මට ප්‍රමාණවත් මුදල් නැහැ."],
  ["Prodavnica","කඩය","ප්‍රොදාව්නීත්සා","Gde je prodavnica?","කඩය කොහෙද?"],
  ["Autobus","බස් රථය","අවුතොබුස්","Čekam autobus.","මම බස් එක එනකම් ඉන්නවා."],
  ["Voz","දුම්රිය","වොස්","Voz stiže uskoro.","දුම්රිය ඉක්මනින් එනවා."],
  ["Kuća","ගෙදර","කුචා","Moja kuća je blizu.","මගේ ගෙදර ළඟයි."],
  ["Posao","රැකියාව / වැඩ","පොසාඔ","Idem na posao.","මම වැඩට යනවා."],
  ["Kolega","සහකාර සේවකයා (පිරිමි)","කොලෙගා","Moj kolega je ljubazan.","මගේ සහකාර සේවකයා මිත්‍රශීලියි."],
  ["Umoran sam","මට මහන්සියි (පිරිමි)","උමොරාන් සාම්","Danas sam veoma umoran.","අද මට ගොඩක් මහන්සියි."],
  ["Spreman sam","මම සූදානම් (පිරිමි)","ස්ප්‍රෙමාන් සාම්","Spreman sam za posao.","මම වැඩට සූදානම්."],
  ["Čekajte malo","ටිකක් ඉන්න","චෙකායිතේ මාලො","Molim vas, čekajte malo.","කරුණාකර ටිකක් ඉන්න."],
  ["Nema problema","ප්‍රශ්නයක් නැහැ","නෙමා ප්‍රොබ්ලෙමා","Nema problema, mogu da pomognem.","ප්‍රශ්නයක් නැහැ, මට උදව් කරන්න පුළුවන්."],
  ["Koliko košta ovo?","මේක කීයද?","කොලිකො කොෂ්තා ඔවො","Izvinite, koliko košta ovo?","සමාවෙන්න, මේක කීයද?"],
  ["Želim ovo","මට මේක ඕනේ","ෂෙලිම් ඔවො","Želim ovo, molim vas.","මට මේක ඕනේ, කරුණාකර."],
  ["Gde je stanica?","නැවතුම්පොළ කොහෙද?","ග්දේ යේ ස්තානිත්සා","Gde je najbliža stanica?","ළඟම නැවතුම්පොළ කොහෙද?"],
  ["Vidimo se","නැවත හමුවෙමු","විදිමො සේ","Vidimo se sutra!","හෙට නැවත හමුවෙමු!"]
 ].map(([word,meaning,sound,example,translation])=>({word,meaning,sound,example,translation})),
 English:[
  ["Hello","ආයුබෝවන් / හෙලෝ","හෙලෝ","Hello, how are you?","හෙලෝ, ඔයාට කොහොමද?"],
  ["Good morning","සුබ උදෑසනක්","ගුඩ් මෝර්නින්","Good morning, everyone.","හැමෝටම සුබ උදෑසනක්."],
  ["Good evening","සුබ සන්ධ්‍යාවක්","ගුඩ් ඊව්නින්","Good evening, welcome.","සුබ සන්ධ්‍යාවක්, සාදරයෙන් පිළිගන්නවා."],
  ["Good night","සුබ රාත්‍රියක්","ගුඩ් නයිට්","Good night. See you tomorrow.","සුබ රාත්‍රියක්. හෙට හමුවෙමු."],
  ["Thank you","ස්තුතියි","තැන්ක් යූ","Thank you very much.","බොහොම ස්තුතියි."],
  ["Please","කරුණාකර","ප්ලීස්","Please help me.","කරුණාකර මට උදව් කරන්න."],
  ["Excuse me","සමාවෙන්න","එක්ස්කියූස් මී","Excuse me, where is the station?","සමාවෙන්න, නැවතුම්පොළ කොහෙද?"],
  ["Yes","ඔව්","යෙස්","Yes, I understand.","ඔව්, මට තේරෙනවා."],
  ["No","නැහැ","නෝ","No, thank you.","එපා, ස්තුතියි."],
  ["How are you?","ඔයාට කොහොමද?","හවු ආ යූ","Hello! How are you?","හෙලෝ! ඔයාට කොහොමද?"],
  ["I am fine","මම හොඳින්","අයි ඇම් ෆයින්","I am fine, thank you.","මම හොඳින්, ස්තුතියි."],
  ["What is your name?","ඔයාගේ නම මොකක්ද?","වොට් ඉස් යෝර් නේම්","What is your name?","ඔයාගේ නම මොකක්ද?"],
  ["My name is...","මගේ නම...","මයි නේම් ඉස්","My name is Madhuranga.","මගේ නම මධුරංග."],
  ["I don't understand","මට තේරෙන්නේ නැහැ","අයි ඩෝන්ට් අන්ඩර්ස්ටෑන්ඩ්","Sorry, I don't understand.","සමාවෙන්න, මට තේරෙන්නේ නැහැ."],
  ["Do you speak English?","ඔබ ඉංග්‍රීසි කතා කරනවාද?","ඩූ යූ ස්පීක් ඉංග්ලිෂ්","Do you speak English?","ඔබ ඉංග්‍රීසි කතා කරනවාද?"],
  ["How much is it?","මේක කීයද?","හවු මච් ඉස් ඉට්","How much is this coffee?","මේ කෝපි එක කීයද?"],
  ["Where is...?","... කොහෙද?","වෙයාර් ඉස්","Where is the bus station?","බස් නැවතුම්පොළ කොහෙද?"],
  ["Water","වතුර","වෝටර්","Can I have some water, please?","කරුණාකර මට වතුර ටිකක් දෙන්න පුළුවන්ද?"],
  ["The bill, please","බිල දෙන්න","ද බිල් ප්ලීස්","Could I have the bill, please?","කරුණාකර බිල දෙන්න පුළුවන්ද?"],
  ["I need help","මට උදව් අවශ්‍යයි","අයි නීඩ් හෙල්ප්","I need help, please.","කරුණාකර මට උදව් අවශ්‍යයි."],
  ["Good","හොඳ","ගුඩ්","This is a good idea.","මේක හොඳ අදහසක්."],
  ["Bad","නරක","බෑඩ්","That is a bad habit.","ඒක නරක පුරුද්දක්."],
  ["Today","අද","ටුඩේ","I am working today.","මම අද වැඩ කරනවා."],
  ["Tomorrow","හෙට","ටුමොරෝ","See you tomorrow.","හෙට හමුවෙමු."],
  ["Yesterday","ඊයේ","යෙස්ටර්ඩේ","I was busy yesterday.","මම ඊයේ කාර්යබහුලව හිටියා."],
  ["Now","දැන්","නව්","I am busy now.","මම දැන් කාර්යබහුලයි."],
  ["Later","පසුව","ලේටර්","I will call you later.","මම ඔයාට පසුව කතා කරන්නම්."],
  ["Morning","උදෑසන","මෝර්නින්","I work in the morning.","මම උදේ වැඩ කරනවා."],
  ["Evening","සවස","ඊව්නින්","I am free this evening.","මම අද සවස නිදහස්."],
  ["Food","ආහාර","ෆූඩ්","The food is ready.","කෑම සූදානම්."],
  ["Bread","පාන්","බ්‍රෙඩ්","I need some bread.","මට පාන් ටිකක් ඕනේ."],
  ["Milk","කිරි","මිල්ක්","Do you have milk?","ඔයා ළඟ කිරි තියෙනවද?"],
  ["Coffee","කෝපි","කොෆී","I drink coffee every morning.","මම හැම උදේම කෝපි බොනවා."],
  ["Tea","තේ","ටී","Would you like some tea?","ඔයාට තේ ටිකක් ඕනෙද?"],
  ["Time","වේලාව / කාලය","ටයිම්","I don't have much time.","මට වැඩි වෙලාවක් නැහැ."],
  ["Money","මුදල්","මනි","I need to save money.","මට මුදල් ඉතිරි කරන්න ඕනේ."],
  ["Shop","කඩය","ෂොප්","The shop is open.","කඩය විවෘතයි."],
  ["Bus","බස් රථය","බස්","I take the bus to work.","මම වැඩට බස් එකේ යනවා."],
  ["Train","දුම්රිය","ට්‍රේන්","The train is late.","දුම්රිය පරක්කුයි."],
  ["Home","ගෙදර","හෝම්","I am going home.","මම ගෙදර යනවා."],
  ["Work","වැඩ / රැකියාව","වර්ක්","I start work at eight.","මම අටට වැඩ පටන් ගන්නවා."],
  ["Colleague","සහකාර සේවකයා","කොලීග්","My colleague is helpful.","මගේ සහකාර සේවකයා උදව් කරන කෙනෙක්."],
  ["Tired","මහන්සියි","ටයර්ඩ්","I am tired today.","මට අද මහන්සියි."],
  ["Ready","සූදානම්","රෙඩී","I am ready to go.","මම යන්න සූදානම්."],
  ["Wait a moment","මොහොතක් ඉන්න","වේට් අ මෝමන්ට්","Please wait a moment.","කරුණාකර මොහොතක් ඉන්න."],
  ["No problem","ප්‍රශ්නයක් නැහැ","නෝ ප්‍රොබ්ලම්","No problem, I can help.","ප්‍රශ්නයක් නැහැ, මට උදව් කරන්න පුළුවන්."],
  ["How much is this?","මේක කීයද?","හවු මච් ඉස් දිස්","Excuse me, how much is this?","සමාවෙන්න, මේක කීයද?"],
  ["I would like this","මට මේක අවශ්‍යයි","අයි වුඩ් ලයික් දිස්","I would like this, please.","මට මේක ඕනේ, කරුණාකර."],
  ["Where is the station?","නැවතුම්පොළ කොහෙද?","වෙයාර් ඉස් ද ස්ටේෂන්","Where is the nearest station?","ළඟම නැවතුම්පොළ කොහෙද?"],
  ["See you","නැවත හමුවෙමු","සී යූ","See you tomorrow!","හෙට නැවත හමුවෙමු!"]
 ].map(([word,meaning,sound,example,translation])=>({word,meaning,sound,example,translation}))
};
courses.Serbian.push(...SERBIAN_EXTRA_VOCAB);
courses.English.push(...ENGLISH_EXTRA_VOCAB);
courses.Serbian.push(...SERBIAN_VOCAB_PACK_2);
courses.English.push(...ENGLISH_VOCAB_PACK_2);
courses.Serbian.push(...SERBIAN_VOCAB_PACK_3);
courses.English.push(...ENGLISH_VOCAB_PACK_3);
courses.Serbian.push(...SERBIAN_VOCAB_PACK_4);
courses.English.push(...ENGLISH_VOCAB_PACK_4);
courses.Serbian.push(...SERBIAN_VOCAB_PACK_5);
courses.English.push(...ENGLISH_VOCAB_PACK_5);
courses.Serbian.push(...SERBIAN_VOCAB_PACK_6);
courses.English.push(...ENGLISH_VOCAB_PACK_6);
courses.Serbian.push(...SERBIAN_VOCAB_PACK_7);
courses.English.push(...ENGLISH_VOCAB_PACK_7);
courses.Serbian.push(...SERBIAN_VOCAB_PACK_8);
courses.English.push(...ENGLISH_VOCAB_PACK_8);
courses.Serbian.push(...SERBIAN_VOCAB_PACK_9);
courses.English.push(...ENGLISH_VOCAB_PACK_9);
courses.Serbian.push(...SERBIAN_VOCAB_PACK_10);
courses.English.push(...ENGLISH_VOCAB_PACK_10);
courses.Serbian.push(...SERBIAN_VOCAB_PACK_11);
courses.English.push(...ENGLISH_VOCAB_PACK_11);
courses.Serbian.push(...SERBIAN_VOCAB_PACK_12);
courses.English.push(...ENGLISH_VOCAB_PACK_12);
courses.Serbian.push(...SERBIAN_VOCAB_PACK_13);
courses.English.push(...ENGLISH_VOCAB_PACK_13);
const serbianSinhala = {
  "Zdravo": "සද්‍රාවෝ",
  "Dobar dan": "දොබාර් දාන්",
  "Dobro jutro": "දොබ්‍රො යූත්‍රො",
  "Dobro veče": "දොබ්‍රො වෙචේ",
  "Laku noć": "ලාකු නොච්",
  "Hvala": "හ්වාලා",
  "Molim": "මොලීම්",
  "Izvinite": "ඉස්විනිතේ",
  "Da": "දා",
  "Ne": "නේ",
  "Kako si?": "කාකො සී?",
  "Dobro sam": "දොබ්‍රො සාම්",
  "Kako se zoveš?": "කාකො සේ සොවේෂ්?",
  "Zovem se...": "සොවේම් සේ",
  "Ne razumem": "නේ රාසුමේම්",
  "Govorite li engleski?": "ගොවොරිතේ ලි එන්ග්ලෙස්කි?",
  "Koliko košta?": "කොලිකො කොෂ්තා?",
  "Gde je...?": "ග්දේ යේ?",
  "Voda": "වොදා",
  "Račun, molim": "රාචුන්, මොලීම්",
  "Zdravo, kako si?": "ස්ද්‍රාවො, කාකො සී?",
  "Dobar dan, gospodine.": "දොබාර් දාන්, ගොස්පොදිනේ.",
  "Dobro jutro svima.": "දොබ්‍රො යූත්‍රො ස්විමා.",
  "Dobro veče, Ana.": "දොබ්‍රො වෙචේ, ආනා.",
  "Laku noć i prijatno spavaj.": "ලාකු නොච් ඉ ප්‍රියාත්නො ස්පාවායි.",
  "Hvala puno.": "හ්වාලා පූනො.",
  "Molim vas, sačekajte.": "මොලීම් වාස්, සාචෙකායිතේ.",
  "Izvinite, gde je stanica?": "ඉස්විනිතේ, ග්දේ යේ ස්තානිත්සා?",
  "Da, razumem.": "දා, රාසුමේම්.",
  "Ne, hvala.": "නේ, හ්වාලා.",
  "Dobro sam, hvala.": "දොබ්‍රො සාම්, හ්වාලා.",
  "Zovem se Madhuranga.": "සොවේම් සේ මධුරංග.",
  "Izvinite, ne razumem.": "ඉස්විනිතේ, නේ රාසුමේම්.",
  "Koliko košta ova kafa?": "කොලිකො කොෂ්තා ඔවා කාෆා?",
  "Gde je autobuska stanica?": "ග්දේ යේ අව්තොබුස්කා ස්තානිත්සා?",
  "Molim vas, jednu vodu.": "මොලීම් වාස්, යෙද්නු වොදු.",
  "Račun, molim.": "රාචුන්, මොලීම්.",
  "auto": "ආවුතො",
  "baba": "බාබා",
  "car": "ත්සාර්",
  "čaj": "චායි",
  "ćao": "චාඔ",
  "dan": "දාන්",
  "džem": "ජෙම්",
  "đak": "ජැක්",
  "ekran": "එක්‍රාන්",
  "film": "ෆිල්ම්",
  "grad": "ග්‍රාද්",
  "hotel": "හොටෙල්",
  "ime": "ඉමේ",
  "ja": "යා",
  "kafa": "කාෆා",
  "leto": "ලෙතො",
  "ljubav": "ල්‍යුබාව්",
  "more": "මොරෙ",
  "noć": "නොච්",
  "njiva": "න්‍යීවා",
  "oko": "ඔකො",
  "pas": "පාස්",
  "ruka": "රූකා",
  "sunce": "සුන්ත්සේ",
  "škola": "ෂ්කොලා",
  "tata": "තාතා",
  "ulica": "උලිත්සා",
  "voda": "වොදා",
  "zima": "සිමා",
  "žena": "ෂෙනා",
  "Jednu kafu, molim.": "යෙද්නු කාෆු, මොලීම්.",
  "Da li želite šećer?": "දා ලි ෂෙලීතේ ෂෙචෙර්?",
  "Bez šećera, hvala.": "බෙස් ෂෙචෙරා, හ්වාලා.",
  "Nula": "නුලා",
  "Jedan": "යෙදාන්",
  "Dva": "ද්වා",
  "Tri": "ත්‍රි",
  "Četiri": "චෙතිරි",
  "Pet": "පෙත්",
  "Šest": "ෂෙස්ත්",
  "Sedam": "සෙදාම්",
  "Osam": "ඔසාම්",
  "Devet": "දෙවෙත්",
  "Deset": "දෙසෙත්",
  "Jedanaest": "යෙදානාඑස්ත්",
  "Dvanaest": "ද්වානාඑස්ත්",
  "Trinaest": "ත්‍රිනාඑස්ත්",
  "Četrnaest": "චෙත්‍ර්නාඑස්ත්",
  "Petnaest": "පෙත්නාඑස්ත්",
  "Šesnaest": "ෂෙස්නාඑස්ත්",
  "Sedamnaest": "සෙදාම්නාඑස්ත්",
  "Osamnaest": "ඔසාම්නාඑස්ත්",
  "Devetnaest": "දෙවෙත්නාඑස්ත්",
  "Dvadeset": "ද්වාදෙසෙත්",
  "Trideset": "ත්‍රිදෙසෙත්",
  "Četrdeset": "චෙත්‍ර්දෙසෙත්",
  "Pedeset": "පෙදෙසෙත්",
  "Šezdeset": "ෂෙස්දෙසෙත්",
  "Sedamdeset": "සෙදාම්දෙසෙත්",
  "Osamdeset": "ඔසාම්දෙසෙත්",
  "Devedeset": "දෙවෙදෙසෙත්",
  "Sto": "ස්තො",
  "Trista": "ත්‍රිස්තා",
  "Četiristo": "චෙතිරිස්තො",
  "Petsto": "පෙත්ස්තො",
  "Šeststo": "ෂෙස්ත්ස්තො",
  "Sedamsto": "සෙදාම්ස්තො",
  "Osamsto": "ඔසාම්ස්තො",
  "Devetsto": "දෙවෙත්ස්තො",
  "Hiljadu": "හිල්‍යාදු",
  "Deset hiljada": "දෙසෙත් හිල්‍යාදා",
  "Pedeset hiljada": "පෙදෙසෙත් හිල්‍යාදා",
  "Petsto hiljada": "පෙත්ස්තො හිල්‍යාදා",
  "Deset hiljada dinara.": "දෙසෙත් හිල්‍යාදා දිනාරා.",
  "Pedeset hiljada dinara.": "පෙදෙසෙත් හිල්‍යාදා දිනාරා.",
  "Petsto hiljada dinara.": "පෙත්ස්තො හිල්‍යාදා දිනාරා.",
    "Sto hiljada": "ස්තො හිල්‍යාදා",
  "Dvesta hiljada": "ද්වෙස්තා හිල්‍යාදා",
  "Milion": "මිලියොන්",
  "Jedan milion": "යෙදාන් මිලියොන්",
  "Dva miliona": "ද්වා මිලියොනා",
  "Pet miliona": "පෙත් මිලියොනා",
  "Deset miliona": "දෙසෙත් මිලියොනා",
  "Sto miliona": "ස්තො මිලියොනා",
  "Dva miliona dinara.": "ද්වා මිලියොනා දිනාරා.",
  "Pet miliona dinara.": "පෙත් මිලියොනා දිනාරා.",
  "Deset miliona dinara.": "දෙසෙත් මිලියොනා දිනාරා.",
  "Sto miliona dinara.": "ස්තො මිලියොනා දිනාරා.",
  "Sto hiljada dinara.": "ස්තො හිල්‍යාදා දිනාරා.",
  "Dvesta hiljada dinara.": "ද්වෙස්තා හිල්‍යාදා දිනාරා.",
  "Jedan milion dinara.": "යෙදාන් මිලියොන් දිනාරා.",
  "Dvesta": "ද්වෙස්තා",
  "Dvesta dinara.": "ද්වෙස්තා දිනාරා.",
  "To je 200 dinara.": "තො යේ ද්වෙස්තා දිනාරා.",
  "Možete li da mi pomognete?": "මොෂෙතේ ලි දා මි පොමොග්නෙතේ?",
  "Naravno.": "නාරාව්නො.",
  "Šta treba da uradim?": "ෂ්තා ත්‍රෙබා දා උරාදිම්?",
  "Razumem.": "රාසුමේම්.",
  "Možete li ponoviti?": "මොෂෙතේ ලි පොනොවිතී?",
  "Idite pravo.": "ඉදිතේ ප්‍රාවො.",
  "Skrenite levo.": "ස්ක්‍රෙනිතේ ලෙවො.",
  "Hvala na pomoći.": "හ්වාලා නා පොමොචි.",
  "cena": "ත්සේනා",
  "čaj": "චායි",
  "ćao": "ච්‍යාඔ (මෘදු ච්)",
  "džem": "ජෙම්",
  "đak": "ජ්‍යාක් (මෘදු ජ්)",
  "škola": "ෂ්කොලා",
  "žena": "ෂෙනා (හඬ ඇති ෂ්)",
  "ljubav": "ල්‍යුබාව්",
  "njiva": "න්‍යීවා",
  "zima": "සිමා (හඬ ඇති ස)"
};
const pronounceSinhala=(text)=>{
 if(serbianSinhala[text]) return serbianSinhala[text];
 const map={dž:"ජ්",lj:"ල්‍ය",nj:"න්‍ය",č:"ච්",ć:"ච්‍ය",đ:"ජ්‍ය",š:"ෂ්",ž:"ෂ්",a:"අ",b:"බ්",c:"ත්ස්",d:"ද්",e:"එ",f:"ෆ්",g:"ග්",h:"හ්",i:"ඉ",j:"ය්",k:"ක්",l:"ල්",m:"ම්",n:"න්",o:"ඔ",p:"ප්",r:"ර්",s:"ස්",t:"ත්",u:"උ",v:"ව්",z:"ස්"};
 let out="",i=0,src=String(text).toLowerCase();
 while(i<src.length){
  let pair=src.slice(i,i+2);
  if(map[pair]){out+=map[pair];i+=2;continue;}
  let ch=src[i];
  out+=map[ch]??ch;i++;
 }
 return out;
};
const buildVocabularyListening=(lesson)=>{
 const unique=[];
 const seen=new Set();
 (lesson.vocabulary||[]).forEach(item=>{
  if(item?.word&&item?.meaning&&!seen.has(item.meaning)){
   seen.add(item.meaning);unique.push(item);
  }
 });
 const choices=unique.slice(0,3);
 if(choices.length<3)return null;
 const target=choices[0];
 return {
  prompt:`හඬ අසා නිවැරදි සිංහල අර්ථය තෝරන්න: “${target.word}”`,
  audio:target.word,
  readings:choices.map(item=>item.reading||pronounceSinhala(item.word)),
  options:choices.map(item=>item.meaning),
  answer:0,
  meaning:`${target.word} = ${target.meaning}`
 };
};
const speakingPractice={
 Serbian:[
  {title:"කෙනෙක් හමුවීම",context:"දිනපතා හමුවීම් සහ හඳුනාගැනීම්",lines:[["Zdravo! Kako si?","හෙලෝ! ඔයාට කොහොමද?"],["Dobro sam, hvala. A ti?","මම හොඳින්, ස්තුතියි. ඔයාට?"],["I ja sam dobro.","මමත් හොඳින්."],["Kako se zoveš?","ඔයාගේ නම මොකක්ද?"],["Zovem se...","මගේ නම..."]]},
  {title:"කැෆේ එකකදී",context:"කෑම බීම ඇණවුම් කිරීම",lines:[["Dobar dan!","සුබ දවසක්!"],["Jednu kafu, molim.","කෝපි එකක් දෙන්න, කරුණාකර."],["Da li želite šećer?","සීනි ඕනෙද?"],["Bez šećera, hvala.","සීනි නැතුව, ස්තුතියි."],["Koliko košta?","කීයද?"],["To je 200 dinara.","ඒක ඩිනාර් 200යි."]]},
  {title:"වැඩ කරන තැන",context:"රැකියාවේදී අවශ්‍ය වාක්‍ය",lines:[["Možete li da mi pomognete?","මට උදව් කරන්න පුළුවන්ද?"],["Naravno.","අනිවාර්යයෙන්."],["Šta treba da uradim?","මම මොකක්ද කරන්න ඕනේ?"],["Razumem.","මට තේරුණා."],["Možete li ponoviti?","ආයෙත් කියන්න පුළුවන්ද?"]]},
  {title:"මාර්ගය අහන විට",context:"නගරයේ ගමන් කිරීම",lines:[["Izvinite, gde je autobuska stanica?","සමාවෙන්න, බස් නැවතුම කොහෙද?"],["Idite pravo.","කෙළින්ම යන්න."],["Skrenite levo.","වමට හැරෙන්න."],["Hvala na pomoći.","උදව්වට ස්තුතියි."]]}
 ],
 English:[
  {title:"Meeting someone",context:"දිනපතා හමුවීම් සහ හඳුනාගැනීම්",lines:[["Hi! How are you?","හෙලෝ! ඔයාට කොහොමද?"],["I'm good, thanks. And you?","මම හොඳින්, ස්තුතියි. ඔයාට?"],["I'm good too.","මමත් හොඳින්."],["What's your name?","ඔයාගේ නම මොකක්ද?"],["My name is...","මගේ නම..."]]},
  {title:"At a café",context:"කෑම බීම ඇණවුම් කිරීම",lines:[["Good afternoon!","සුබ සන්ධ්‍යාවක්!"],["I'd like a coffee, please.","මට කෝපි එකක් ඕනේ, කරුණාකර."],["Would you like sugar?","සීනි ඕනෙද?"],["No sugar, thank you.","සීනි එපා, ස්තුතියි."],["How much is it?","කීයද?" ]]},
  {title:"At work",context:"රැකියාවේදී අවශ්‍ය වාක්‍ය",lines:[["Could you help me, please?","මට උදව් කරන්න පුළුවන්ද?"],["Of course.","අනිවාර්යයෙන්."],["What should I do?","මම මොකක්ද කරන්න ඕනේ?"],["I understand.","මට තේරුණා."],["Could you repeat that?","ආයෙත් කියන්න පුළුවන්ද?"]]},
  {title:"Asking for directions",context:"නගරයේ ගමන් කිරීම",lines:[["Excuse me, where is the bus station?","සමාවෙන්න, බස් නැවතුම කොහෙද?"],["Go straight ahead.","කෙළින්ම යන්න."],["Turn left.","වමට හැරෙන්න."],["Thank you for your help.","ඔබේ උදව්වට ස්තුතියි."]]}
 ]
};
const serbianSoundGuide=[
 {letters:"C",name:"ත්ස් ශබ්දය",hint:"සිංහල 'ත්ස' වගේ. 'ච' කියලා කියන්න එපා.",example:"cena",reading:"ත්සේනා",meaning:"මිල"},
 {letters:"Č",name:"තද 'ච්' ශබ්දය",hint:"සිංහල 'ච' ශබ්දයට ආසන්නයි; දිව ටිකක් පසුපසින් තබන්න.",example:"čaj",reading:"චායි",meaning:"තේ"},
 {letters:"Ć",name:"මෘදු 'ච්' ශබ්දය",hint:"Č ට වඩා මෘදු, දිව ඉදිරිපසට ළං කර කියන ශබ්දයක්. සිංහලෙන් හරියටම වෙනම ලියන්න අමාරුයි.",example:"ćao",reading:"ච්‍යාඔ (මෘදු)",meaning:"හායි / බායි"},
 {letters:"Dž",name:"තද 'ජ්' ශබ්දය",hint:"ඉංග්‍රීසි jam හි මුල් ශබ්දයට ආසන්නයි.",example:"džem",reading:"ජෙම්",meaning:"ජෑම්"},
 {letters:"Đ",name:"මෘදු 'ජ්' ශබ්දය",hint:"Dž ට වඩා මෘදුයි; දිව ඉදිරිපසට ළං කර කියන්න.",example:"đak",reading:"ජ්‍යාක් (මෘදු)",meaning:"ශිෂ්‍යයා"},
 {letters:"Š",name:"ෂ් ශබ්දය",hint:"සිංහල 'ෂ්' වගේ; ඉංග්‍රීසි ship හි මුල් ශබ්දය.",example:"škola",reading:"ෂ්කොලා",meaning:"පාසල"},
 {letters:"Ž",name:"මෘදු ෂ් / ෂ් හඬ",hint:"Š හි හඬට කටහඬ එකතු කළා වගේ. ඉංග්‍රීසි measure හි මැද ශබ්දයට ආසන්නයි.",example:"žena",reading:"ෂෙනා (හඬ ඇති ෂ්)",meaning:"කාන්තාව"},
 {letters:"Lj",name:"එකම මෘදු 'ල්‍ය' ශබ්දය",hint:"L සහ Y වෙන වෙනම නොකියා එකට මෘදු කර කියන්න.",example:"ljubav",reading:"ල්‍යුබාව්",meaning:"ආදරය"},
 {letters:"Nj",name:"එකම මෘදු 'න්‍ය' ශබ්දය",hint:"N සහ Y වෙන වෙනම නොකියා එකට මෘදු කර කියන්න.",example:"njiva",reading:"න්‍යීවා",meaning:"වගාබිම"},
 {letters:"J",name:"ය් ශබ්දය",hint:"ඉංග්‍රීසි yes හි මුල් 'ය' ශබ්දය. English J වගේ 'ජ' නෙවෙයි.",example:"ja",reading:"යා",meaning:"මම"},
 {letters:"R",name:"කම්පනය වන ර්",hint:"දිව අග ඉහළ දත් පිටුපසට සැහැල්ලුවෙන් තබා කෙටි කම්පනයක් ඇති කරන්න. සිංහල රට වඩා තදින් පෙරළන්න.",example:"ruka",reading:"රූකා",meaning:"අත"},
 {letters:"A E I O U",name:"ස්වර අකුරු පහ",hint:"A=අ/ආ, E=එ, I=ඊ, O=ඔ, U=උ. සාමාන්‍යයෙන් ශබ්දය ස්ථාවරයි.",example:"auto",reading:"ආවුතො",meaning:"මෝටර් රථය"}
];
const serbianAlphabet=[
 ["A","А","ආ","auto"],["B","Б","බේ","baba"],["C","Ц","ත්සේ","car"],["Č","Ч","චේ","čaj"],["Ć","Ћ","ච්‍යේ","ćao"],["D","Д","දේ","dan"],["Dž","Џ","ජේ","džem"],["Đ","Ђ","ජ්‍යේ","đak"],["E","Е","එ","ekran"],["F","Ф","එෆ්","film"],["G","Г","ගේ","grad"],["H","Х","හ","hotel"],["I","И","ඊ","ime"],["J","Ј","යේ","ja"],["K","К","කා","kafa"],["L","Л","එල්","leto"],["Lj","Љ","ල්‍යේ","ljubav"],["M","М","එම්","more"],["N","Н","එන්","noć"],["Nj","Њ","න්‍යේ","njiva"],["O","О","ඔ","oko"],["P","П","පේ","pas"],["R","Р","එර්","ruka"],["S","С","එස්","sunce"],["Š","Ш","ෂ","škola"],["T","Т","තේ","tata"],["U","У","උ","ulica"],["V","В","වේ","voda"],["Z","З","සේ","zima"],["Ž","Ж","ෂේ","žena"]
];
const pronounceEnglishSinhala=(text)=>{
 const exact={
  "What is your number?":"වොට් ඉස් යෝර් නම්බර්?",
  "I have one phone.":"අයි හැව් වන් ෆෝන්.",
  "I need two tickets.":"අයි නීඩ් ටූ ටිකිට්ස්.",
  "Three coffees, please.":"ත්‍රී කොෆීස්, ප්ලීස්.",
  "Hello, my name is Ana.":"හෙලෝ, මයි නේම් ඉස් ආනා.",
  "Good morning, everyone.":"ගුඩ් මෝර්නින්, එව්රිවන්.",
  "Thank you very much.":"තෑන්ක් යූ වෙරි මච්."
 };
 if(exact[text]) return exact[text];
 const rules=[
  [/tion/gi,"ෂන්"],[/sion/gi,"ෂන්"],[/ture/gi,"චර්"],[/ough/gi,"ඔෆ්"],[/igh/gi,"අයි"],[/ee|ea/gi,"ඊ"],[/oo/gi,"ඌ"],[/ai|ay/gi,"ඒ"],[/oa|ow/gi,"ඕ"],[/ou/gi,"අවු"],[/th/gi,"ත්"],[/sh/gi,"ෂ්"],[/ch/gi,"ච්"],[/ph/gi,"ෆ්"],[/wh/gi,"ව"],[/ck/gi,"ක්"],[/ng/gi,"ං"],[/qu/gi,"ක්ව"],[/wr/gi,"ර්"],[/kn/gi,"න්"],[/[aeiou]r\b/gi,"ර්"],[/a/gi,"ඇ"],[/e/gi,"එ"],[/i/gi,"ඉ"],[/o/gi,"ඔ"],[/u/gi,"අ"],[/b/gi,"බ්"],[/c/gi,"ක්"],[/d/gi,"ඩ්"],[/f/gi,"ෆ්"],[/g/gi,"ග්"],[/h/gi,"හ්"],[/j/gi,"ජ්"],[/k/gi,"ක්"],[/l/gi,"ල්"],[/m/gi,"ම්"],[/n/gi,"න්"],[/p/gi,"ප්"],[/r/gi,"ර්"],[/s/gi,"ස්"],[/t/gi,"ට්"],[/v/gi,"ව්"],[/w/gi,"ව්"],[/x/gi,"ක්ස්"],[/y/gi,"යි"],[/z/gi,"ස්"]
 ];
 let out=String(text).toLowerCase();
 for(const [pattern,replacement] of rules) out=out.replace(pattern,replacement);
 return out.replace(/\s+/g," ").replace(/([.!?,])/g,"$1");
};
const speak=(text,lang)=>{
 const phrase=String(text||"").trim();
 if(!phrase)return;
 Speech.stop();
 Speech.speak(phrase,{language:lang==="Serbian"?"sr-RS":"en-US",rate:0.82});
};
function Action({children,onPress,secondary=false}){const {styles:s,colors:C}=useContext(ThemeContext);return <TouchableOpacity accessibilityRole="button" accessibilityLabel={typeof children==="string"?children:undefined} onPress={onPress} style={[s.action,secondary&&s.secondary]}><Text style={[s.actionText,secondary&&{color:C.teal}]}>{children}</Text></TouchableOpacity>;}
const DIAGNOSTICS_EVENTS_KEY="basanova-diagnostic-events-v1";
const DIAGNOSTICS_CONTEXT_KEY="basanova-diagnostic-context-v1";
let activeDiagnosticContext={};
let diagnosticWriteQueue=Promise.resolve();
let diagnosticHandlerInstalled=false;
function setDiagnosticContext(context={}){
 activeDiagnosticContext={...activeDiagnosticContext,...context,updatedAt:new Date().toISOString()};
 diagnosticWriteQueue=diagnosticWriteQueue.catch(()=>{}).then(()=>AsyncStorage.setItem(DIAGNOSTICS_CONTEXT_KEY,JSON.stringify(activeDiagnosticContext))).catch(()=>{});
}
async function recordDiagnosticEvent(type,error,extra={}){
 const entry={
  id:Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,8),
  at:new Date().toISOString(),
  type:sanitizeDiagnosticText(type,80),
  message:sanitizeDiagnosticText(error?.message||error||"Unknown error",1200),
  stack:sanitizeDiagnosticText(error?.stack||extra.stack||"",1800),
  screen:sanitizeDiagnosticText(activeDiagnosticContext.screen||"unknown",80),
  language:sanitizeDiagnosticText(activeDiagnosticContext.language||"",40),
  extra:sanitizeDiagnosticText(JSON.stringify(extra.safe||{}),400)
 };
 diagnosticWriteQueue=diagnosticWriteQueue.catch(()=>{}).then(async()=>{
  const raw=await AsyncStorage.getItem(DIAGNOSTICS_EVENTS_KEY);
  const old=raw?JSON.parse(raw):[];
  await AsyncStorage.setItem(DIAGNOSTICS_EVENTS_KEY,JSON.stringify([...(Array.isArray(old)?old:[]),entry].slice(-12)));
 }).catch(()=>{});
 return diagnosticWriteQueue;
}
async function getDiagnosticEvents(){
 try{
  await diagnosticWriteQueue;
  const [raw,contextRaw]=await Promise.all([AsyncStorage.getItem(DIAGNOSTICS_EVENTS_KEY),AsyncStorage.getItem(DIAGNOSTICS_CONTEXT_KEY)]);
  const events=raw?JSON.parse(raw):[];
  const savedContext=contextRaw?JSON.parse(contextRaw):{};
  return {events:Array.isArray(events)?events.slice(-12):[],context:{...savedContext,...activeDiagnosticContext}};
 }catch{return {events:[],context:activeDiagnosticContext};}
}
async function clearDiagnosticEvents(){
 try{await AsyncStorage.removeItem(DIAGNOSTICS_EVENTS_KEY);}catch{}
}
function installGlobalErrorCapture(){
 if(diagnosticHandlerInstalled)return;
 const errorUtils=globalThis.ErrorUtils||global.ErrorUtils;
 if(!errorUtils?.getGlobalHandler||!errorUtils?.setGlobalHandler)return;
 const previous=errorUtils.getGlobalHandler();
 errorUtils.setGlobalHandler((error,isFatal)=>{
  recordDiagnosticEvent(isFatal?"fatal-js-error":"unhandled-js-error",error,{safe:{fatal:Boolean(isFatal)}});
  if(typeof previous==="function")previous(error,isFatal);
 });
 diagnosticHandlerInstalled=true;
}
class AppErrorBoundary extends React.Component{
 constructor(props){super(props);this.state={error:null};}
 static getDerivedStateFromError(error){return {error};}
 componentDidCatch(error,info){
  recordDiagnosticEvent("render-crash",error,{safe:{componentStack:sanitizeDiagnosticText(info?.componentStack,1000)}});
 }
 shareCrash=async()=>{
  try{
   const {events,context}=await getDiagnosticEvents();
   const message=buildIssueReport({
    type:"crash",details:sanitizeDiagnosticText(this.state.error?.message||"A screen crashed while rendering.",1000),
    appVersion:this.props.appVersion,language:context.language,context,events,
    platform:Platform.OS,platformVersion:Platform.Version
   });
   await Share.share({title:"BasaNova crash report",message});
  }catch{}
 };
 render(){
  if(!this.state.error)return this.props.children;
  return <View style={{flex:1,backgroundColor:"#141817",justifyContent:"center",padding:24}}>
   <Text style={{color:"#FFFFFF",fontSize:24,fontWeight:"900",textAlign:"center"}}>BasaNova නැවත ආරම්භ කරන්න</Text>
   <Text style={{color:"#A7B0A5",fontSize:14,lineHeight:22,marginTop:12,textAlign:"center"}}>තිරයක් පෙන්වීමේදී දෝෂයක් ඇති වුණා. Crash report එක share කරලා app එක නැවත උත්සාහ කරන්න පුළුවන්.</Text>
   <TouchableOpacity onPress={this.shareCrash} style={{backgroundColor:"#A7D7B5",padding:15,borderRadius:12,marginTop:24,alignItems:"center"}}>
    <Text style={{color:"#141817",fontWeight:"900"}}>🐞 Crash Report Share කරන්න</Text>
   </TouchableOpacity>
   <TouchableOpacity onPress={()=>this.setState({error:null})} style={{borderWidth:1,borderColor:"#4A564E",padding:15,borderRadius:12,marginTop:12,alignItems:"center"}}>
    <Text style={{color:"#FFFFFF",fontWeight:"800"}}>නැවත උත්සාහ කරන්න</Text>
   </TouchableOpacity>
  </View>;
 }
}

function AppCore(){
 const [appDialog,setAppDialog]=useState(null);
 const showAppDialog=(title,message,buttons=[],options={})=>setAppDialog({title,message,buttons,onDismiss:options?.onDismiss});
 const closeAppDialog=dismissed=>{const onDismiss=appDialog?.onDismiss;setAppDialog(null);if(dismissed&&typeof onDismiss==="function")onDismiss();};
 const [theme,setTheme]=useState("light");
 const C=PALETTES[theme];
 const s=useMemo(()=>makeStyles(C),[theme]);
 const [lessonAnswers,setLessonAnswers]=useState({});
 const [a2ExamSubmitted,setA2ExamSubmitted]=useState(false);
 const [b1ExamSubmitted,setB1ExamSubmitted]=useState(false);
 const [b2ExamSubmitted,setB2ExamSubmitted]=useState(false);
 const [c1ExamSubmitted,setC1ExamSubmitted]=useState(false);
 const [c2ExamSubmitted,setC2ExamSubmitted]=useState(false);
 const [lessonChecked,setLessonChecked]=useState({});
 const [expandedLessonId,setExpandedLessonId]=useState(null);
  const [showCourseExtras,setShowCourseExtras]=useState(false);
 const [missionDone,setMissionDone]=useState([]);
 const missionDateRef=useRef(localDateKey());
 const [xp,setXp]=useState(0);

 const missionDoneRef=useRef(new Set());
 const completeMission=i=>{
  const today=localDateKey();
  if(missionDateRef.current!==today){
   missionDateRef.current=today;
   missionDoneRef.current.clear();
   setMissionDone([]);
  }
  if(!Number.isInteger(i)||i<0||i>=MISSIONS.length||missionDoneRef.current.has(i))return;
  missionDoneRef.current.add(i);
  setMissionDone([...missionDoneRef.current]);
  setXp(v=>v+10);
 };
 const [activeCourseLevel,setActiveCourseLevel]=useState("A1");
 const [verbGuideLevel,setVerbGuideLevel]=useState("A1");
 const [referenceReturnTab,setReferenceReturnTab]=useState("home");
 const [activeLessonIndex,setActiveLessonIndex]=useState(0);
 const [lessonFullScreen,setLessonFullScreen]=useState(false);
 const [placementComplete,setPlacementComplete]=useState(false);
 const [placementStep,setPlacementStep]=useState("choose");
 const [placementLevel,setPlacementLevel]=useState("A1");
 const [placementAnswers,setPlacementAnswers]=useState({});
 const [placementResult,setPlacementResult]=useState(null);
  const [language,setLanguage]=useState(null),[tab,setTab]=useState("home"),[index,setIndex]=useState(0),[learned,setLearned]=useState({Serbian:[],English:[]}),[dialogIndex,setDialogIndex]=useState(0),[lineIndex,setLineIndex]=useState(0),[showSlang,setShowSlang]=useState(false),[studyGuideOpen,setStudyGuideOpen]=useState(false);
  const [adultLanguageAccess,setAdultLanguageAccess]=useState(false);
 useEffect(()=>{const subscription=AppState.addEventListener("change",state=>{if(state==="active"){const today=localDateKey();if(missionDateRef.current!==today){missionDateRef.current=today;missionDoneRef.current.clear();setMissionDone([]);}}});return()=>subscription.remove();},[]);
 const previousLanguage=useRef(null);
 useEffect(()=>{if(previousLanguage.current!==null&&previousLanguage.current!==language){setA2ExamSubmitted(false);setB1ExamSubmitted(false);setB2ExamSubmitted(false);setC1ExamSubmitted(false);setC2ExamSubmitted(false);}previousLanguage.current=language;},[language]);
 useEffect(()=>{if(tab!=="translate"&&translateAbortRef.current){translateAbortRef.current.abort();translateAbortRef.current=null;setTranslateLoading(false);}},[tab]);
 useEffect(()=>()=>{if(translateAbortRef.current){translateAbortRef.current.abort();translateAbortRef.current=null;}},[]);
 const [translateInput,setTranslateInput]=useState(""),[translateOutput,setTranslateOutput]=useState(""),[translateLoading,setTranslateLoading]=useState(false),[translateError,setTranslateError]=useState(""),[translateHistory,setTranslateHistory]=useState([]),[translateCopied,setTranslateCopied]=useState(false);
 const [translateDirection,setTranslateDirection]=useState("si-sr");
 const [translateVoiceListening,setTranslateVoiceListening]=useState(false);
 const [translateVoiceStatus,setTranslateVoiceStatus]=useState("");
 const [translateVoiceError,setTranslateVoiceError]=useState("");
 const [conversationFullScreen,setConversationFullScreen]=useState(false);
 const [liveListenFullScreen,setLiveListenFullScreen]=useState(false);
 const [liveListenSourceLanguage,setLiveListenSourceLanguage]=useState("Serbian");
 const [liveListenSensitivity,setLiveListenSensitivity]=useState(100);
 const [liveListenSliderWidth,setLiveListenSliderWidth]=useState(0);
 const [liveListenTargetLanguage,setLiveListenTargetLanguage]=useState("Sinhala");
 const [liveListenActive,setLiveListenActive]=useState(false);
 const [liveListenListening,setLiveListenListening]=useState(false);
 const [liveListenPreparing,setLiveListenPreparing]=useState(false);
 const [liveListenPartial,setLiveListenPartial]=useState("");
 const [liveListenMessages,setLiveListenMessages]=useState([]);
 const [liveListenTranslating,setLiveListenTranslating]=useState(false);
 const [liveListenQueueCount,setLiveListenQueueCount]=useState(0);
 const [liveListenStatus,setLiveListenStatus]=useState("");
 const [liveListenError,setLiveListenError]=useState("");
 const [conversationLeftLanguage,setConversationLeftLanguage]=useState("Sinhala");
 const [conversationRightLanguage,setConversationRightLanguage]=useState("Serbian");
 const [conversationAutoMode,setConversationAutoMode]=useState(false);
 const [conversationAutoLive,setConversationAutoLive]=useState(false);
 const [conversationAutoNextSpeaker,setConversationAutoNextSpeaker]=useState(null);
 const [conversationMessages,setConversationMessages]=useState([]);
 const [conversationLiveText,setConversationLiveText]=useState("");
 const [conversationVoiceListening,setConversationVoiceListening]=useState(false);
 const [conversationVoicePreparing,setConversationVoicePreparing]=useState(false);
 const [conversationVoiceStatus,setConversationVoiceStatus]=useState("");
 const [conversationVoiceError,setConversationVoiceError]=useState("");
 const [conversationTranslating,setConversationTranslating]=useState(false);
 const [conversationTranslationError,setConversationTranslationError]=useState("");
 const [conversationPending,setConversationPending]=useState(null);
 const translateDirectionRef=useRef("si-sr");
 translateDirectionRef.current=translateDirection;
 const [translateSelectionMode,setTranslateSelectionMode]=useState(false),[selectedTranslateHistory,setSelectedTranslateHistory]=useState([]);
 const [vocabSearch,setVocabSearch]=useState("");
 const [vocabLetter,setVocabLetter]=useState("ALL");
 const [vocabLevel,setVocabLevel]=useState("A1");
 const [vocabularyEntries,setVocabularyEntries]=useState([]);
 const [vocabularyLoading,setVocabularyLoading]=useState(false);
 const [vocabularyProgress,setVocabularyProgress]=useState(0);
  const [vocabularyError,setVocabularyError]=useState("");
  const [vocabReloadNonce,setVocabReloadNonce]=useState(0);
 const vocabularyLoadToken=useRef(0);
 const translateAbortRef=useRef(null);
 const translateVoiceListeningRef=useRef(false);
 const translateVoiceAutoTranslateRef=useRef(false);
 const translateVoiceBaseRef=useRef("");
 const translateVoiceFinalRef=useRef("");
 const translateVoicePartialRef=useRef("");
 const translateVoiceContextRef=useRef("translator");
 const conversationSpeakerRef=useRef("left");
 const conversationAutoLiveRef=useRef(false);
 const conversationStartLockRef=useRef(false);
 const conversationAbortRequestedRef=useRef(false);
 const conversationAutoNoSpeechRetriesRef=useRef(0);
 const conversationSourceLanguageRef=useRef("Sinhala");
 const conversationTargetLanguageRef=useRef("Serbian");
 const liveListenActiveRef=useRef(false);
 const liveListenRestartTimerRef=useRef(null);
 const liveListenRetryCountRef=useRef(0);
 const liveListenStopRequestedRef=useRef(false);
 const liveListenSessionRef=useRef(0);
 const liveListenStartLockRef=useRef(false);
 const liveListenPartialRef=useRef("");
 const liveListenSourceLanguageRef=useRef("Serbian");
 const liveListenTargetLanguageRef=useRef("Sinhala");
 const liveListenQueueRef=useRef([]);
 const liveListenProcessingRef=useRef(false);
 const liveListenMessageIdRef=useRef(0);
 const liveListenSensitivityRef=useRef(100);
 liveListenSensitivityRef.current=liveListenSensitivity;
 const liveListenCurrentPeakRef=useRef(-2);
 const liveListenHasVolumeRef=useRef(false);
 const liveListenMeterBarsRef=useRef(null);
 if(!liveListenMeterBarsRef.current)liveListenMeterBarsRef.current=Array.from({length:9},()=>new Animated.Value(0.08));
 const joinVoiceText=(...parts)=>parts.map(part=>String(part||"").trim()).filter(Boolean).join(" ").replace(/\\s+/g," ").slice(0,500);
 const animateLiveListenMeter=(rawLevel,isActive=true)=>{
  const numeric=Number(rawLevel);
  const level=Number.isFinite(numeric)?Math.max(0,Math.min(1,(numeric+2)/12)):0;
  const pattern=[0.42,0.76,0.56,1,0.68,0.9,0.5,0.78,0.38];
  const animations=liveListenMeterBarsRef.current.map((bar,index)=>Animated.timing(bar,{
   toValue:isActive?Math.max(0.08,level*pattern[index]):0.08,
   duration:95,
   useNativeDriver:true
  }));
  Animated.parallel(animations).start();
 };
 const updateLiveListenSensitivityFromTouch=event=>{
  const width=liveListenSliderWidth||1;
  const x=Number(event?.nativeEvent?.locationX);
  if(!Number.isFinite(x))return;
  setLiveListenSensitivity(Math.max(0,Math.min(100,Math.round(x/width*100))));
 };
 useEffect(()=>{
  const startSubscription=ExpoSpeechRecognitionModule.addListener("start",()=>{
   translateVoiceListeningRef.current=true;
   if(translateVoiceContextRef.current==="liveListen"){
    setLiveListenListening(true);
    setLiveListenStatus("🎧 දිගටම සවන් දෙමින්… හඳුනාගන්නා වාක්‍ය කොටස් ස්වයංක්‍රීයව පරිවර්තනය වේ.");
   }else if(translateVoiceContextRef.current==="conversation"){
    setConversationVoiceListening(true);
    setConversationVoiceStatus("🎙️ දැන් කතා කරන්න… වචන live පෙන්වයි.");
   }else{
    setTranslateVoiceListening(true);
    setTranslateVoiceStatus("🎙️ දැන් කතා කරන්න… වචන තිරයේ ටිකෙන් ටික පෙන්වයි.");
   }
  });
  const resultSubscription=ExpoSpeechRecognitionModule.addListener("result",event=>{
   const firstResult=Array.isArray(event?.results)?event.results[0]:null;
   const transcript=String((typeof firstResult==="string"?firstResult:firstResult?.transcript)??event?.transcript??"").trim();
   if(!transcript)return;
   const context=translateVoiceContextRef.current;
   if(context==="liveListen"){
    if(event?.isFinal){
     liveListenPartialRef.current="";
     setLiveListenPartial("");
     const segmentPeak=liveListenHasVolumeRef.current?liveListenCurrentPeakRef.current:null;
     liveListenCurrentPeakRef.current=-2;
     liveListenHasVolumeRef.current=false;
     enqueueLiveListenSegment(transcript,segmentPeak);
    }else{
     liveListenPartialRef.current=transcript;
     setLiveListenPartial(transcript);
    }
    return;
   }
   if(event?.isFinal){
    translateVoiceFinalRef.current=joinVoiceText(translateVoiceFinalRef.current,transcript);
    translateVoicePartialRef.current="";
   }else{
    translateVoicePartialRef.current=transcript;
   }
   if(context==="conversation"){
    setConversationLiveText(joinVoiceText(translateVoiceFinalRef.current,translateVoicePartialRef.current));
    if(event?.isFinal&&conversationAutoLiveRef.current&&Platform.OS==="android"&&Number(Platform.Version)>=33&&!conversationAbortRequestedRef.current){
     conversationAbortRequestedRef.current=true;
     setConversationVoiceStatus("වාක්‍යය හඳුනාගත්තා. පරිවර්තනය කරමින්…");
     setTimeout(()=>{
      if(conversationAutoLiveRef.current&&translateVoiceContextRef.current==="conversation"){
       try{ExpoSpeechRecognitionModule.abort();}catch(error){
        conversationAbortRequestedRef.current=false;
        setConversationVoiceError(error?.message||"Voice session එක අවසන් කරන්න බැරි වුණා.");
       }
      }
     },0);
    }
   }else if(context==="translator"){
    setTranslateInput(joinVoiceText(translateVoiceBaseRef.current,translateVoiceFinalRef.current,translateVoicePartialRef.current));
   }
  });
  const noMatchSubscription=ExpoSpeechRecognitionModule.addListener("nomatch",()=>{
   const context=translateVoiceContextRef.current;
   if(context==="liveListen"){
    setLiveListenStatus("ශබ්දය ඇහුණත් වචන හඳුනාගත්තේ නැහැ. Android හි Google Speech Recognition & Synthesis සේවාව සහ තෝරාගත් භාෂාව පරීක්ෂා කරන්න.");
   }else if(context==="conversation"){
    setConversationVoiceStatus("හඬ ඇහුණත් වචන හඳුනාගත්තේ නැහැ. නැවත පැහැදිලිව කතා කරන්න.");
   }else if(context==="translator"){
    setTranslateVoiceStatus("හඬ ඇහුණත් වචන හඳුනාගත්තේ නැහැ. නැවත පැහැදිලිව කතා කරන්න.");
   }
  });
  const errorSubscription=ExpoSpeechRecognitionModule.addListener("error",event=>{
   const context=translateVoiceContextRef.current;
   translateVoiceListeningRef.current=false;
   if(context==="discard"&&event?.error==="aborted")return;
   if(context==="liveListen"){
    setLiveListenListening(false);
    translateVoiceListeningRef.current=false;
    if(liveListenStopRequestedRef.current||event?.error==="aborted")return;
    const code=String(event?.error||"");
    const messages={
     "language-not-supported":"තෝරාගත් භාෂාව මෙම phone එකේ speech service එකෙන් හඳුනාගන්නේ නැහැ. Android voice input language settings පරීක්ෂා කරන්න.",
     "not-allowed":"Microphone permission ලබාදෙන්න.",
     "service-not-allowed":"මෙම phone එකේ speech recognition service එක ලබාගත නොහැක.",
     "network":"Voice service එකේ සම්බන්ධතාවය නැවත සකස් කරමින්…",
     "busy":"Voice service එක කාර්යබහුලයි. නැවත සම්බන්ධ වෙමින්…",
     "client":"Voice service එක නැවත ආරම්භ කරමින්…",
     "audio-capture":"Microphone එක නැවත සම්බන්ධ කරමින්…",
     "no-speech":"හඬක් හඳුනාගත්තේ නැහැ. නැවත සවන් දෙමින්…"
    };
    setLiveListenError(messages[code]||("Live listening error: "+String(event?.message||code||"නැවත උත්සාහ කරමින්…")));
    if(["language-not-supported","not-allowed","service-not-allowed"].includes(code)){
     liveListenActiveRef.current=false;
     setLiveListenActive(false);
     setLiveListenStatus("දෝෂයක් නිසා සවන් දීම නතර කළා. Permission සහ භාෂා සැකසුම් පරීක්ෂා කරන්න.");
     try{stopBackgroundListening();}catch{}
    }else{
     setLiveListenStatus("සම්බන්ධතාවය නැවත සකස් කරමින්… listening ස්වයංක්‍රීයව නැවත ආරම්භ වේ.");
    }
    return;
   }
   if(context==="conversation"&&(event?.error==="aborted"||event?.error==="no-speech")){
    setConversationVoiceListening(false);
    if(event?.error==="no-speech")setConversationVoiceStatus("හඬක් තවම හඳුනාගත්තේ නැහැ. නැවත සවන් දෙන්න සූදානම් වෙනවා…");
    return;
   }
   translateVoiceContextRef.current="translator";
   if(context==="conversation"){
    setConversationVoiceListening(false);
    setConversationLiveText("");
    setConversationVoiceStatus("");
    const message=event?.error==="language-not-supported"?"මෙම දුරකථනයේ speech service එක "+(conversationSpeakerRef.current==="left"?conversationLeftLanguage:conversationRightLanguage)+" භාෂාව හඳුනාගන්නේ නැහැ. Android voice typing language settings පරීක්ෂා කරන්න.":event?.error==="not-allowed"?"Microphone permission ලබාදෙන්න.":event?.error==="network"?"Voice recognition සඳහා Internet සම්බන්ධතාවය පරීක්ෂා කරන්න.":"Voice input අසාර්ථකයි ("+String(event?.error||"unknown")+"). නැවත උත්සාහ කරන්න.";
    setConversationVoiceError(message);
    if(conversationAutoLiveRef.current){
     conversationAutoLiveRef.current=false;
     setConversationAutoLive(false);
     setConversationAutoNextSpeaker(null);
     setConversationVoiceStatus("Auto Live නතර කළා. දෝෂය නිවැරදි කර නැවත Start කරන්න.");
    }
    return;
   }
   setTranslateVoiceListening(false);
   if(event?.error==="aborted")return;
   const messages={
    "language-not-supported":"මෙම device එකේ speech recognition service එක තෝරාගත් භාෂාව හඳුනාගන්නේ නැහැ. Text එක අතින් ලියන්න හෝ වෙනත් recognition language එකක් තිබේද බලන්න.",
    "not-allowed":"Microphone සහ speech recognition permission ලබාදී නැහැ.",
    "network":"Voice recognition සඳහා Internet සම්බන්ධතාවය පරීක්ෂා කරන්න.",
    "no-speech":"හඬක් හඳුනාගත්තේ නැහැ. නැවත කතා කරලා බලන්න.",
    "service-not-allowed":"මෙම device එකේ speech recognition service එක ලබාගත නොහැක."
   };
   setTranslateVoiceError(messages[event?.error]||("Voice input අසාර්ථකයි: "+String(event?.message||event?.error||"නැවත උත්සාහ කරන්න.")));
   setTranslateVoiceStatus("");
  });
  const endSubscription=ExpoSpeechRecognitionModule.addListener("end",()=>{
   const context=translateVoiceContextRef.current;
   translateVoiceListeningRef.current=false;
   const spokenText=joinVoiceText(translateVoiceFinalRef.current,translateVoicePartialRef.current);
   conversationAbortRequestedRef.current=false;
   if(context==="liveListen"){
    translateVoiceListeningRef.current=false;
    setLiveListenListening(false);
    const trailingText=String(liveListenPartialRef.current||"").trim();
    const trailingPeak=liveListenHasVolumeRef.current?liveListenCurrentPeakRef.current:null;
    liveListenCurrentPeakRef.current=-2;
    liveListenHasVolumeRef.current=false;
    liveListenPartialRef.current="";
    setLiveListenPartial("");
    if(trailingText)enqueueLiveListenSegment(trailingText,trailingPeak);
    translateVoiceContextRef.current="translator";
    if(liveListenActiveRef.current&&!liveListenStopRequestedRef.current){
     const sessionId=liveListenSessionRef.current;
     scheduleLiveListenRestart(sessionId,false);
    }else{
     liveListenActiveRef.current=false;
     setLiveListenActive(false);
     setLiveListenListening(false);
     liveListenStopRequestedRef.current=false;
     if(liveListenRestartTimerRef.current){clearTimeout(liveListenRestartTimerRef.current);liveListenRestartTimerRef.current=null;}
     try{stopBackgroundListening();}catch{}
     setLiveListenStatus("සවන් දීම නතර කළා. පරිවර්තන ඉතිහාසය මෙහි තිබේ.");
    }
    return;
   }
   translateVoiceContextRef.current="translator";
   if(context==="conversation"){
    setConversationVoiceListening(false);
    setConversationLiveText("");
    if(spokenText){
     conversationAutoNoSpeechRetriesRef.current=0;
     setConversationPending({
      speaker:conversationSpeakerRef.current,
      sourceLanguage:conversationSourceLanguageRef.current,
      targetLanguage:conversationTargetLanguageRef.current,
      source:spokenText,
      createdAt:Date.now()
     });
     setConversationVoiceStatus("වාක්‍යය අනෙක් භාෂාවට පරිවර්තනය කරමින්…");
    }else if(conversationAutoLiveRef.current){
     conversationAutoNoSpeechRetriesRef.current+=1;
     if(conversationAutoNoSpeechRetriesRef.current<=2){
      setConversationAutoNextSpeaker(conversationSpeakerRef.current);
      setConversationVoiceStatus("හඬක් හඳුනාගත්තේ නැහැ. නැවත උත්සාහ කරන්න…");
     }else{
      conversationAutoLiveRef.current=false;
      setConversationAutoLive(false);
      setConversationAutoNextSpeaker(null);
      setConversationVoiceStatus("හඬ හඳුනාගැනීම කිහිපවරක් අසාර්ථකයි. නැවත Start කරන්න.");
     }
    }else{
     setConversationVoiceStatus("හඬක් හඳුනාගත්තේ නැහැ. නැවත උත්සාහ කරන්න.");
    }
    return;
   }
   if(context==="discard"){
    setTranslateVoiceListening(false);
    setConversationVoiceListening(false);
    setConversationLiveText("");
    return;
   }
   setTranslateVoiceListening(false);
   const finalText=joinVoiceText(translateVoiceBaseRef.current,spokenText);
   if(finalText)setTranslateInput(finalText);
   const shouldTranslate=translateVoiceAutoTranslateRef.current&&!!spokenText;
   translateVoiceAutoTranslateRef.current=false;
   setTranslateVoiceStatus(shouldTranslate?"හඳුනාගත් වාක්‍යය පරිවර්තනය කරමින්…":(spokenText?"Voice input නතර කළා.":"හඬක් ඇතුළත් වුණේ නැහැ."));
   if(shouldTranslate)translateText(finalText,translateDirectionRef.current);
  });
  const volumeSubscription=ExpoSpeechRecognitionModule.addListener("volumechange",event=>{
   const level=Number(event?.value);
   if(!Number.isFinite(level))return;
   if(liveListenActiveRef.current&&translateVoiceContextRef.current==="liveListen"){
    liveListenHasVolumeRef.current=true;
    liveListenCurrentPeakRef.current=Math.max(liveListenCurrentPeakRef.current,level);
    animateLiveListenMeter(level,true);
   }else{
    animateLiveListenMeter(-2,false);
   }
  });
  return ()=>{
   startSubscription.remove();
   resultSubscription.remove();
   errorSubscription.remove();
   endSubscription.remove();
   noMatchSubscription.remove();
   volumeSubscription.remove();
   translateVoiceAutoTranslateRef.current=false;
   if(translateVoiceListeningRef.current){try{ExpoSpeechRecognitionModule.abort();}catch{}}
   if(liveListenRestartTimerRef.current){clearTimeout(liveListenRestartTimerRef.current);liveListenRestartTimerRef.current=null;}
   liveListenActiveRef.current=false;
   liveListenSessionRef.current+=1;
   try{stopBackgroundListening();}catch{}
  };
 },[]);
 useEffect(()=>{
  if(tab!=="translate"&&conversationAutoLiveRef.current){
   conversationAutoLiveRef.current=false;
   setConversationAutoLive(false);
   setConversationAutoNextSpeaker(null);
  }
  if(tab!=="translate"&&translateVoiceListeningRef.current){
   translateVoiceAutoTranslateRef.current=false;
   translateVoiceContextRef.current="discard";
   try{ExpoSpeechRecognitionModule.stop();}catch{}
  }
 },[tab]);
 useEffect(()=>{
  if(!conversationPending)return;
  let active=true;
  const controller=new AbortController();
  setConversationTranslating(true);
  setConversationTranslationError("");
  (async()=>{
   try{
    const codes={Sinhala:"si",Serbian:"sr",English:"en"};
    const from=codes[conversationPending.sourceLanguage];
    const to=codes[conversationPending.targetLanguage];
    const translated=await translateWithMyMemoryFallback(conversationPending.source,from,to,controller.signal);
    if(!translated)throw new Error("මේ භාෂා දෙක අතර පරිවර්තනය ලබාගන්න බැරි වුණා. Internet සම්බන්ධතාවය පරීක්ෂා කර නැවත උත්සාහ කරන්න.");
    if(active){
     setConversationMessages(items=>[...items,{...conversationPending,translation:translated}].slice(-80));
     if(conversationAutoLiveRef.current){
      const nextSpeaker=conversationPending.speaker==="left"?"right":"left";
      setConversationAutoNextSpeaker(nextSpeaker);
      setConversationVoiceStatus((nextSpeaker==="left"?"පුද්ගලයා 1":"පුද්ගලයා 2")+" දැන් කතා කරන්න. Auto Live සවන් දෙයි…");
     }else{
      setConversationVoiceStatus("පණිවිඩය සූදානම්. අනෙක් පුද්ගලයාට දැන් කතා කළ හැකියි.");
     }
    }
   }catch(error){
    if(active&&error?.name!=="AbortError"){
     setConversationTranslationError(error?.message||"පරිවර්තනය අසාර්ථකයි. නැවත උත්සාහ කරන්න.");
     if(conversationAutoLiveRef.current){
      conversationAutoLiveRef.current=false;
      setConversationAutoLive(false);
      setConversationAutoNextSpeaker(null);
      setConversationVoiceStatus("පරිවර්තනය අසාර්ථක වූ නිසා Auto Live නතර කළා.");
     }
    }
   }finally{
    if(active){setConversationTranslating(false);setConversationPending(null);}
   }
  })();
  return()=>{active=false;controller.abort();};
 },[conversationPending]);
 useEffect(()=>{
  if(!conversationAutoLive||!conversationAutoMode||!conversationFullScreen||!conversationAutoNextSpeaker||conversationTranslating||conversationPending||conversationVoiceListening||conversationVoicePreparing||conversationStartLockRef.current)return;
  let active=true;
  const nextSpeaker=conversationAutoNextSpeaker;
  const timer=setTimeout(async()=>{
   try{
    let recognizerState=await ExpoSpeechRecognitionModule.getStateAsync();
    for(let attempt=0;recognizerState!=="inactive"&&attempt<16;attempt++){
     if(!active||!conversationAutoLiveRef.current)return;
     await new Promise(resolve=>setTimeout(resolve,200));
     recognizerState=await ExpoSpeechRecognitionModule.getStateAsync();
    }
    if(recognizerState!=="inactive")throw new Error("Speech service එක තවම සූදානම් නැහැ.");
    if(active&&conversationAutoLiveRef.current&&conversationFullScreen){
     setConversationAutoNextSpeaker(null);
     await startConversationVoice(nextSpeaker);
    }
   }catch(error){
    if(active&&conversationAutoLiveRef.current){
     conversationAutoLiveRef.current=false;
     setConversationAutoLive(false);
     setConversationAutoNextSpeaker(null);
     setConversationVoiceError(error?.message||"ඊළඟ භාෂාවේ microphone session එක ආරම්භ කරන්න බැරි වුණා.");
     setConversationVoiceStatus("Auto Live නතර කළා. නැවත Start කරන්න.");
    }
   }
  },900);
  return()=>{active=false;clearTimeout(timer);};
 },[conversationAutoLive,conversationAutoMode,conversationFullScreen,conversationAutoNextSpeaker,conversationTranslating,conversationPending,conversationVoiceListening,conversationVoicePreparing,tab]);
 const [vocabDisplayLimit,setVocabDisplayLimit]=useState(60);
 const [favoriteWords,setFavoriteWords]=useState({Serbian:[],English:[]});
 const [showFavoritesOnly,setShowFavoritesOnly]=useState(false);
 const [storageReady,setStorageReady]=useState(false);
  const [updateInfo,setUpdateInfo]=useState({status:"idle",latestVersion:null,downloadUrl:null,releaseUrl:null,error:null});
  const [updateCheckNonce,setUpdateCheckNonce]=useState(0);
 const storageWriteQueue=useRef(Promise.resolve());
 useEffect(()=>{let active=true;(async()=>{try{const raw=await AsyncStorage.getItem("basanova-progress-v1");if(raw&&active){const saved=JSON.parse(raw);const cleanWords=value=>Array.isArray(value)?[...new Set(value.filter(item=>typeof item==="string"&&item.trim()).map(item=>item.trim()))].slice(0,2000):[];setTheme(saved.theme==="light"?"light":"dark");setLessonAnswers(cleanProgressMap(saved.lessonAnswers,item=>Number.isInteger(item)&&item>=0&&item<=30));setLessonChecked(cleanProgressMap(saved.lessonChecked,item=>typeof item==="boolean"));missionDateRef.current=localDateKey();const restoredMissions=saved.missionDate===missionDateRef.current?cleanMissionIndexes(saved.missionDone):[];missionDoneRef.current=new Set(restoredMissions);setMissionDone(restoredMissions);setXp(Number.isFinite(saved.xp)&&saved.xp>=0?Math.min(Math.floor(saved.xp),10000000):0);setLearned({Serbian:cleanLearnedWords(saved.learned?.Serbian),English:cleanLearnedWords(saved.learned?.English)});setTranslateHistory(Array.isArray(saved.translateHistory)?saved.translateHistory.filter(item=>item&&typeof item==="object"&&typeof item.source==="string"&&typeof item.result==="string"&&item.result!=="[object Object]").slice(0,100):[]);setFavoriteWords(isRecord(saved.favoriteWords)?{Serbian:cleanWords(saved.favoriteWords.Serbian),English:cleanWords(saved.favoriteWords.English)}:{Serbian:saved.language==="Serbian"?cleanWords(saved.favoriteWords):[],English:saved.language==="English"?cleanWords(saved.favoriteWords):[]});if(saved.language==="Serbian"||saved.language==="English"){setLanguage(saved.language);setPlacementComplete(saved.placementComplete===true);setActiveCourseLevel(["A1","A2","B1","B2","C1","C2"].includes(saved.activeCourseLevel)?saved.activeCourseLevel:"A1");setActiveLessonIndex(Number.isInteger(saved.activeLessonIndex)&&saved.activeLessonIndex>=0&&saved.activeLessonIndex<50?saved.activeLessonIndex:0);}setA2ExamSubmitted(saved.a2ExamSubmitted===true);setB1ExamSubmitted(saved.b1ExamSubmitted===true);setB2ExamSubmitted(saved.b2ExamSubmitted===true);setC1ExamSubmitted(saved.c1ExamSubmitted===true);setC2ExamSubmitted(saved.c2ExamSubmitted===true);}}catch(error){console.warn("Could not restore BasaNova progress",error);}finally{if(active)setStorageReady(true);}})();return()=>{active=false;};},[]);
 useEffect(()=>{if(!storageReady)return;const payload={schemaVersion:3,theme,lessonAnswers,lessonChecked,missionDone,missionDate:missionDateRef.current,xp,learned,translateHistory,language,favoriteWords,a2ExamSubmitted,b1ExamSubmitted,b2ExamSubmitted,c1ExamSubmitted,c2ExamSubmitted,placementComplete,activeCourseLevel,activeLessonIndex};const serialized=JSON.stringify(payload);storageWriteQueue.current=storageWriteQueue.current.catch(()=>{}).then(()=>AsyncStorage.setItem("basanova-progress-v1",serialized)).catch(error=>console.warn("Could not save BasaNova progress",error));},[storageReady,theme,lessonAnswers,lessonChecked,missionDone,xp,learned,translateHistory,language,favoriteWords,a2ExamSubmitted,b1ExamSubmitted,b2ExamSubmitted,c1ExamSubmitted,c2ExamSubmitted,placementComplete,activeCourseLevel,activeLessonIndex]);
 useEffect(()=>{
  if(!storageReady)return;
  let active=true;
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),12000);
  setUpdateInfo({status:"checking",latestVersion:null,downloadUrl:null,releaseUrl:null,error:null});
  (async()=>{
   try{
    const response=await fetch(LATEST_RELEASE_API,{headers:{Accept:"application/vnd.github+json"},signal:controller.signal});
    if(!response.ok)throw new Error(response.status===404?"GitHub හි තවම නව update එකක් නිකුත් කරලා නැහැ.":"GitHub වෙතින් update තොරතුරු ලබාගන්න බැරි වුණා.");
    const release=await response.json();
    const latestVersion=String(release.tag_name||"").replace(/^v/i,"").trim();
    if(!latestVersion)throw new Error("GitHub release version එක හමු වුණේ නැහැ.");
    const newer=compareAppVersions(latestVersion,APP_VERSION)>0;
    const apk=findLatestReleaseApk(release,latestVersion);
    if(newer&&!apk)throw new Error("අලුත් version එක තිබෙනවා. නමුත් APK file එක Release එකට එක් කරලා නැහැ.");
    if(newer&&apk&&!/^https:\/\/github\.com\/madu011\/BasaNova\/releases\/download\//i.test(apk.browser_download_url))throw new Error("APK download link එක විශ්වාසදායක GitHub Release link එකක් නොවේ.");
    if(active)setUpdateInfo({status:newer?"available":"current",latestVersion,downloadUrl:apk?.browser_download_url||null,releaseUrl:release.html_url||null,error:null});
   }catch(error){
    if(active)setUpdateInfo({status:"error",latestVersion:null,downloadUrl:null,releaseUrl:null,error:error?.name==="AbortError"?"Update check එකට වැඩි කාලයක් ගත වුණා. නැවත උත්සාහ කරන්න.":error?.message||"Update check අසාර්ථකයි."});
   }finally{clearTimeout(timeout);}
  })();
  return()=>{active=false;clearTimeout(timeout);controller.abort();};
 },[storageReady,updateCheckNonce]);
 const words=language?courses[language]:EMPTY_WORDS,current=language?words[index%words.length]:null;
 useEffect(()=>{
  let cancelled=false;
  let timer=null;
  const token=++vocabularyLoadToken.current;
  if(!language||tab!=="vocabulary"){
   setVocabularyEntries([]);
   setVocabularyLoading(false);
   setVocabularyProgress(0);
   return ()=>{cancelled=true;};
  }
  setVocabularyEntries([]);
  setVocabularyLoading(true);
  setVocabularyProgress(0);
  setVocabularyError("");
  const entries=[];
  const add=(word,meaning,reading,example,translation,exampleReading,source)=>{
   if(!word||typeof word!=="string"||!/[A-Za-z]/.test(word))return;
   entries.push({word:word.trim(),meaning:meaning||"තේරුම තවම එකතු කර නැහැ",reading:pronounceForCourse(language,word,reading),example:example||"",translation:translation||"",exampleReading:example?pronounceForCourse(language,example,exampleReading):"",source:source||"වචන එකතුව"});
  };
  words.forEach(item=>add(item.word,item.meaning,item.sound,item.example,item.translation,null,"වචන එකතුව"));
  setVocabularyEntries(entries);
  const totalLessons=getCourseLessonCount(language,vocabLevel);
  let lessonIndex=0;
  const publishEntries=()=>{
   const unique=new Map();
   entries.forEach(item=>{
    const key=item.word.toLocaleLowerCase();
    const old=unique.get(key);
    if(!old||(!old.example&&item.example)||old.meaning==="තේරුම තවම එකතු කර නැහැ")unique.set(key,item);
   });
   setVocabularyEntries([...unique.values()].sort((a,b)=>a.word.localeCompare(b.word,language==="Serbian"?"sr":"en",{sensitivity:"base"})));
  };
  const loadBatch=()=>{
   if(cancelled||token!==vocabularyLoadToken.current)return;
   try{
    const batchEnd=Math.min(totalLessons,lessonIndex+3);
    while(lessonIndex<batchEnd){
     const lesson=getCourseLesson(language,vocabLevel,lessonIndex);
     lessonIndex+=1;
     if(!lesson)continue;
     (lesson.vocabulary||[]).forEach(item=>add(item.word,item.meaning,item.reading,item.example,item.translation,item.exampleReading,"CEFR "+vocabLevel));
     if(vocabLevel!=="A1")continue;
     (lesson.grammarTerms||[]).forEach(item=>add(item.sr||item.text,item.si||item.meaning,item.reading,"","",null,"ව්‍යාකරණය"));
     (lesson.examples||[]).forEach(item=>add(item.sr||item.text,item.si||item.meaning,item.reading,"","",null,"උදාහරණ"));
     (lesson.dialogue||[]).forEach(item=>add(item.sr||item.text,item.si||item.meaning,item.reading,"","",null,"සංවාදය"));
     (lesson.practice||[]).forEach(q=>{(q.options||[]).forEach(option=>add(option,"පිළිතුරු විකල්පය",null,"","",null,"පුහුණු ප්‍රශ්න"));(q.explanation?.match(/[“"]([^”]+)[”"]/g)||[]).forEach(quoted=>{const phrase=quoted.slice(1,-1);if(/[A-Za-z]/.test(phrase))add(phrase,q.explanation,null,"","",null,"පිළිතුරු පැහැදිලි කිරීම");});});
     (lesson.grammar?.match(/[“"]([^”]+)[”"]/g)||[]).forEach(quoted=>{const phrase=quoted.slice(1,-1);if(/[A-Za-z]/.test(phrase))add(phrase,lesson.grammar,null,"","",null,"ව්‍යාකරණ පැහැදිලි කිරීම");});
    }
    if(cancelled||token!==vocabularyLoadToken.current)return;
    setVocabularyProgress(lessonIndex);
    if(lessonIndex<totalLessons){timer=setTimeout(loadBatch,24);return;}
    publishEntries();
    setVocabularyLoading(false);
   }catch(error){
    if(cancelled||token!==vocabularyLoadToken.current)return;
    console.warn("Could not load BasaNova vocabulary",error);
    setVocabularyLoading(false);
    setVocabularyError("වචන පොත පූරණය කරන්න බැරි වුණා. නැවත උත්සාහ කරන්න.");
   }
  };
  timer=setTimeout(loadBatch,0);
  return ()=>{cancelled=true;if(timer!==null)clearTimeout(timer);};
 },[language,tab,words,vocabLevel,vocabReloadNonce]);


 const placementTestLesson=useMemo(()=>{
  if(!language||tab!=="learn"||placementComplete||placementStep!=="test")return null;
  return getCourseLesson(language,placementLevel,0);
 },[language,tab,placementComplete,placementStep,placementLevel]);
 const placementQuestions=(placementTestLesson?.practice||[]).slice(0,5);
 const activeCourseLessons=useMemo(()=>{
  if(!language||tab!=="learn"||!placementComplete)return [];
  const lesson=getCourseLesson(language,activeCourseLevel,activeLessonIndex);
  return lesson?[lesson]:[];
 },[language,tab,placementComplete,activeCourseLevel,activeLessonIndex]);
 const activeLesson=activeCourseLessons[0]||null;
 useEffect(()=>{if(activeLesson)setExpandedLessonId(activeLesson.id);},[activeLesson?.id]);
 const a2Assessments=language&&tab==="learn"&&placementComplete&&activeCourseLevel==="A2"?getA2Assessments():null;
 const currentLessonListening=activeLesson
  ?(activeCourseLevel==="A1"
    ?(language==="Serbian"?(SERBIAN_A1_LISTENING[activeLessonIndex]||buildVocabularyListening(activeLesson)):(activeLesson.listeningPractice?.readings?.length===activeLesson.listeningPractice?.options?.length?activeLesson.listeningPractice:buildVocabularyListening(activeLesson)))
    :activeLesson.listeningPractice)
  :null;
 const getListeningForLesson=(level,lessonIndex,lesson)=>level==="A1"
  ?(language==="Serbian"?(SERBIAN_A1_LISTENING[lessonIndex]||buildVocabularyListening(lesson)):(lesson?.listeningPractice?.readings?.length===lesson?.listeningPractice?.options?.length?lesson.listeningPractice:buildVocabularyListening(lesson)))
  :lesson?.listeningPractice;
 const currentLessonPracticeComplete=!activeLesson?.practice?.length||activeLesson.practice.every((question,questionIndex)=>{
  const key=activeLesson.id+"-"+questionIndex;
  return lessonChecked[key]===true&&lessonAnswers[key]===question.answer;
 });
 const currentLessonListeningComplete=!currentLessonListening||(
  lessonChecked[activeLesson?.id+"-listen"]===true&&
  lessonAnswers[activeLesson?.id+"-listen"]===currentLessonListening.answer
 );
 const currentLessonComplete=!!activeLesson&&currentLessonPracticeComplete&&currentLessonListeningComplete;
 const completePlacement=()=>{
  if(!placementQuestions.length)return;
  const score=placementQuestions.reduce((total,question,questionIndex)=>total+(placementAnswers[questionIndex]===question.answer?1:0),0);
  const passed=score>=Math.ceil(placementQuestions.length*0.7);
  const levels=["A1","A2","B1","B2","C1","C2"];
  const targetIndex=levels.indexOf(placementLevel);
  const startLevel=passed?placementLevel:levels[Math.max(0,targetIndex-1)];
  setActiveCourseLevel(startLevel);setActiveLessonIndex(0);setExpandedLessonId(null);
  setPlacementResult({passed,score,total:placementQuestions.length,startLevel});
  setPlacementComplete(true);
 };
 const startFromZero=()=>{
  setActiveCourseLevel("A1");setActiveLessonIndex(0);setExpandedLessonId(null);
  setPlacementResult({passed:false,score:0,total:0,startLevel:"A1",fromZero:true});
  setPlacementComplete(true);
 };
 const advanceToNextLesson=()=>{
  if(!activeLesson||!currentLessonComplete)return;
  const total=getCourseLessonCount(language,activeCourseLevel);
  if(activeLessonIndex+1<total){setShowCourseExtras(false);setActiveLessonIndex(value=>value+1);setExpandedLessonId(null);return;}
  const levels=["A1","A2","B1","B2","C1","C2"];
  const nextLevel=levels[levels.indexOf(activeCourseLevel)+1];
  if(nextLevel){setShowCourseExtras(false);setActiveCourseLevel(nextLevel);setActiveLessonIndex(0);setExpandedLessonId(null);}
  else setTab("progress");
 };
 const alignedExamLevels=useRef(new Set());
 useEffect(()=>{
  if(tab!=="learn"||!placementComplete||language!=="Serbian")return;
  if(activeCourseLevel!=="B1"&&activeCourseLevel!=="B2")return;
  if(alignedExamLevels.current.has(activeCourseLevel))return;
  const compactLessons=[];
  forEachCourseLesson("Serbian",activeCourseLevel,lesson=>compactLessons.push({vocabulary:lesson.vocabulary||[]}));
  if(activeCourseLevel==="B1"){
   alignSerbianAssessmentWords(SERBIAN_B1_MIXED_REVISION,compactLessons);
   alignSerbianAssessmentWords(SERBIAN_B1_FINAL_EXAM,compactLessons);
  }else{
   alignSerbianAssessmentWords(SERBIAN_B2_MIXED_REVISION,compactLessons);
   alignSerbianAssessmentWords(SERBIAN_B2_FINAL_EXAM,compactLessons);
  }
  alignedExamLevels.current.add(activeCourseLevel);
 },[language,tab,placementComplete,activeCourseLevel]);

 const courseLessonProgress=useMemo(()=>{
  if(!language||tab!=="progress")return [];
  return ["A1","A2","B1","B2","C1","C2"].map(level=>{
   const total=getCourseLessonCount(language,level);
   let completed=0;
   for(let lessonIndex=0;lessonIndex<total;lessonIndex+=1){
    const lesson=getCourseLesson(language,level,lessonIndex);
    if(!lesson)continue;
    const practice=lesson.practice||[];
    const practiceComplete=practice.length>0&&practice.every((question,questionIndex)=>{
     const key=lesson.id+"-"+questionIndex;
     return lessonChecked[key]===true&&lessonAnswers[key]===question.answer;
    });
    const listening=level==="A1"?(language==="Serbian"?(SERBIAN_A1_LISTENING[lessonIndex]||buildVocabularyListening(lesson)):buildVocabularyListening(lesson)):lesson.listeningPractice;
    const listeningComplete=!listening||(lessonChecked[lesson.id+"-listen"]===true&&lessonAnswers[lesson.id+"-listen"]===listening.answer);
    if(practiceComplete&&listeningComplete)completed+=1;
   }
   return {level,completed,total,percent:total?Math.round(completed/total*100):0};
  });
 },[language,lessonChecked,lessonAnswers,tab]);
 const totalLessonsCompleted=courseLessonProgress.reduce((sum,item)=>sum+item.completed,0);
 const totalCourseLessons=courseLessonProgress.reduce((sum,item)=>sum+item.total,0);

 const alphabetLetters=language==="Serbian"?["ALL","A","B","C","Č","Ć","D","DŽ","Đ","E","F","G","H","I","J","K","L","LJ","M","N","NJ","O","P","R","S","Š","T","U","V","Z","Ž"]:["ALL",..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
 const matchesVocabLetter=(word,letter)=>{
  const upper=word.toLocaleUpperCase();
  if(letter==="ALL")return true;
  if(letter==="D")return upper.startsWith("D")&&!upper.startsWith("DŽ");
  if(letter==="L")return upper.startsWith("L")&&!upper.startsWith("LJ");
  if(letter==="N")return upper.startsWith("N")&&!upper.startsWith("NJ");
  return upper.startsWith(letter);
 };
 const activeFavoriteWords=language?(favoriteWords[language]||[]):[];
 const filteredVocabulary=vocabularyEntries.filter(item=>(!showFavoritesOnly||activeFavoriteWords.includes(item.word))&&matchesVocabLetter(item.word,vocabLetter)&&(!vocabSearch.trim()||(item.word+" "+item.meaning+" "+item.reading).toLocaleLowerCase().includes(vocabSearch.trim().toLocaleLowerCase())));
 const visibleVocabulary=filteredVocabulary.slice(0,vocabDisplayLimit);
 const toggleFavorite=word=>{if(!language)return;setFavoriteWords(items=>({...items,[language]:(items[language]||[]).includes(word)?items[language].filter(item=>item!==word):[...(items[language]||[]),word]}));};

 const count=language?learned[language].length:0,percent=language?Math.round(count/words.length*100):0;
 const dialogs=language?speakingPractice[language]:[],dialog=dialogs[dialogIndex%dialogs.length];
 const title=useMemo(()=>({home:"ආයුබෝවන්!",learn:"පාඩම්",vocabulary:"වචන පොත",progress:"ඔබේ ප්‍රගතිය",teacher:"AI ගුරුතුමා",speak:"කතා පුහුණුව",translate:"සිංහල → Serbian පරිවර්තකය",alphabet:"අකුරු සහ උච්චාරණය",verbs:"ක්‍රියාපද යොදන හැටි",support:"දෝෂයක් වාර්තා කරන්න"})[tab],[tab]);
 const openVerbGuide=returnTo=>{setReferenceReturnTab(returnTo==="learn"?"learn":"home");setVerbGuideLevel(activeCourseLevel);setTab("verbs");};
 const openAlphabetGuide=returnTo=>{setReferenceReturnTab(returnTo==="learn"?"learn":"home");setTab("alphabet");};
 const [reportType,setReportType]=useState("bug");
 const [reportDetails,setReportDetails]=useState("");
 const [reportSteps,setReportSteps]=useState("");
 const [reportExpected,setReportExpected]=useState("");
 const [reportActual,setReportActual]=useState("");
 const [reportEvents,setReportEvents]=useState([]);
 const [reportStatus,setReportStatus]=useState("");
 useEffect(()=>{setDiagnosticContext({screen:tab,language:language||"not selected",version:APP_VERSION});},[tab,language]);
 useEffect(()=>{if(tab==="support"){getDiagnosticEvents().then(result=>setReportEvents(result.events||[]));}},[tab]);
 const shareSupportReport=async()=>{
  try{
   const saved=await getDiagnosticEvents();
   const message=buildIssueReport({type:reportType,details:reportDetails,steps:reportSteps,expected:reportExpected,actual:reportActual,appVersion:APP_VERSION,language,events:saved.events,context:saved.context,platform:Platform.OS,platformVersion:Platform.Version});
   await Share.share({title:"BasaNova report",message});
   setReportStatus("Share මෙනුව විවෘත කළා. යවන්න WhatsApp, Gmail හෝ වෙනත් app එකක් තෝරන්න.");
  }catch(error){
   await recordDiagnosticEvent("report-share-failed",error,{safe:{screen:tab}});
   setReportStatus("Report එක share කරන්න බැරි වුණා. නැවත උත්සාහ කරන්න.");
  }
 };
 const requestSlangAccess=()=>{
  setShowSlang(false);
  showAppDialog(
   "🔞 18+ වයස් සීමා කළ කොටස",
   "මෙම කොටසේ Serbian සහ English භාෂාවල රළු slang, swear words සහ අපහාසාත්මක ප්‍රකාශ තිබෙනවා. ඔබට වයස අවුරුදු 18ක් හෝ ඊට වැඩිද?",
   [
    {text:"නැහැ",style:"cancel",onPress:()=>{setAdultLanguageAccess(false);setShowSlang(false)}},
    {text:"ඔව්, මට 18ට වැඩියි",onPress:()=>{setAdultLanguageAccess(true);setShowSlang(true)}}
   ],
   {cancelable:true,onDismiss:()=>setShowSlang(false)}
  );
 };
 const choose=lang=>{setLanguage(lang);setActiveCourseLevel("A1");setActiveLessonIndex(0);setIndex(0);setTab("learn");setPlacementComplete(false);setPlacementStep("choose");setPlacementLevel("A1");setVocabLevel("A1");setPlacementAnswers({});setPlacementResult(null);setVocabSearch("");setVocabLetter("ALL");setVocabDisplayLimit(60);setShowFavoritesOnly(false);setExpandedLessonId(null);setDialogIndex(0);setLineIndex(0);setShowSlang(false);};
 const next=()=>setIndex(v=>(v+1)%words.length);
 const mark=()=>{setLearned(v=>({...v,[language]:v[language].includes(current.word)?v[language]:[...v[language],current.word]}));next();};
 const copySerbianTranslation=async()=>{if(typeof translateOutput!=="string"||!translateOutput.trim())return;try{await Clipboard.setStringAsync(translateOutput);setTranslateCopied(true);}catch(error){setTranslateError("Copy කරන්න බැරි වුණා.");}};
 const switchTranslateDirection=direction=>{
  if(translateVoiceListeningRef.current){
   translateVoiceAutoTranslateRef.current=false;
   translateVoiceContextRef.current="discard";
   try{ExpoSpeechRecognitionModule.stop();}catch{}
  }
  if(translateAbortRef.current){translateAbortRef.current.abort();translateAbortRef.current=null;setTranslateLoading(false);}
  translateVoiceFinalRef.current="";
  translateVoicePartialRef.current="";
  translateVoiceBaseRef.current="";
  setTranslateDirection(direction);
  setTranslateInput("");
  setTranslateOutput("");
  setTranslateError("");
  setTranslateCopied(false);
  setTranslateVoiceStatus("");
  setTranslateVoiceError("");
 };
 const speechLocales={Sinhala:"si-LK",Serbian:"sr-RS",English:"en-US"};
 const selectConversationLanguage=(side,value)=>{
  const other=side==="left"?conversationRightLanguage:conversationLeftLanguage;
  if(value===other){setConversationTranslationError("දෙපැත්තට වෙනස් භාෂා දෙකක් තෝරන්න.");return;}
  if(side==="left")setConversationLeftLanguage(value);
  else setConversationRightLanguage(value);
  setConversationTranslationError("");
 };
 const startConversationVoice=async speaker=>{
  if(translateVoiceListeningRef.current){
   if(translateVoiceContextRef.current==="conversation"&&conversationSpeakerRef.current===speaker)stopConversationVoice();
   else setConversationVoiceError("දැනට කතා කරන කෙනාගේ turn එක අවසන් වූ පසු අනෙක් කෙනාට මයික් එක භාවිතා කරන්න.");
   return;
  }
  if(conversationVoicePreparing||conversationTranslating||conversationStartLockRef.current)return;
  conversationStartLockRef.current=true;
  const sourceLanguage=speaker==="left"?conversationLeftLanguage:conversationRightLanguage;
  const targetLanguage=speaker==="left"?conversationRightLanguage:conversationLeftLanguage;
  setConversationVoiceError("");
  setConversationTranslationError("");
  setConversationVoiceStatus("Microphone එක සූදානම් කරමින්…");
  setConversationVoicePreparing(true);
  try{
   const available=await ExpoSpeechRecognitionModule.isRecognitionAvailable();
   if(!available)throw new Error("මෙම device එකේ speech recognition සේවාවක් ලබාගත නොහැක.");
   const permission=await ExpoSpeechRecognitionModule.requestPermissionsAsync();
   if(!permission?.granted)throw new Error("Microphone සහ speech recognition permission ලබාදෙන්න.");
   if(Platform.OS==="android"&&typeof ExpoSpeechRecognitionModule.getStateAsync==="function"){
    let recognizerState=await ExpoSpeechRecognitionModule.getStateAsync();
    for(let attempt=0;recognizerState!=="inactive"&&attempt<16;attempt++){
     await new Promise(resolve=>setTimeout(resolve,200));
     recognizerState=await ExpoSpeechRecognitionModule.getStateAsync();
    }
    if(recognizerState!=="inactive")throw new Error("පෙර voice session එක තවම අවසන් වී නැහැ. නැවත උත්සාහ කරන්න.");
   }
   translateVoiceContextRef.current="conversation";
   conversationAbortRequestedRef.current=false;
   translateVoiceFinalRef.current="";
   translateVoicePartialRef.current="";
   translateVoiceBaseRef.current="";
   conversationSpeakerRef.current=speaker;
   conversationSourceLanguageRef.current=sourceLanguage;
   conversationTargetLanguageRef.current=targetLanguage;
   setConversationLiveText("");
   setConversationVoiceStatus("🎙️ කතා කරන්න… වචන live පෙන්වයි.");
   translateVoiceListeningRef.current=true;
   setConversationVoiceListening(true);
   ExpoSpeechRecognitionModule.start({
    lang:speechLocales[sourceLanguage],
    interimResults:true,
    maxAlternatives:1,
    continuous:Platform.OS!=="android"||Number(Platform.Version)>=33,
    requiresOnDeviceRecognition:false,
    addsPunctuation:false,
    iosTaskHint:"dictation",
   ...getAndroidSpeechRecognitionOptions(),
    androidIntentOptions:{EXTRA_LANGUAGE_MODEL:"free_form",EXTRA_PARTIAL_RESULTS:true,EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS:1800}
   });
  }catch(error){
   translateVoiceListeningRef.current=false;
   translateVoiceContextRef.current="translator";
   setConversationVoiceListening(false);
   if(conversationAutoLiveRef.current){
    conversationAutoLiveRef.current=false;
    setConversationAutoLive(false);
    setConversationAutoNextSpeaker(null);
   }
   setConversationVoiceStatus("");
   setConversationVoiceError(error?.message||"Voice input ආරම්භ කරන්න බැරි වුණා.");
  }finally{
   setConversationVoicePreparing(false);
   conversationStartLockRef.current=false;
  }
 };
 const startAutoLive=async()=>{
  if(conversationVoicePreparing||conversationTranslating||translateVoiceListeningRef.current||conversationStartLockRef.current)return;
  conversationAutoNoSpeechRetriesRef.current=0;
  conversationAutoLiveRef.current=true;
  setConversationAutoLive(true);
  setConversationAutoMode(true);
  setConversationAutoNextSpeaker(null);
  setConversationVoiceError("");
  setConversationTranslationError("");
  setConversationVoiceStatus("Auto Live සක්‍රියයි. පළමු පුද්ගලයා ("+conversationLeftLanguage+") කතා කරන්න.");
  await startConversationVoice("left");
 };
 const stopAutoLive=()=>{
  conversationAutoLiveRef.current=false;
  setConversationAutoLive(false);
  setConversationAutoNextSpeaker(null);
  setConversationVoiceStatus("Auto Live නතර කළා. පණිවිඩ ඉතිහාසය තවම තිබේ.");
  if(translateVoiceListeningRef.current&&translateVoiceContextRef.current==="conversation"){
   translateVoiceContextRef.current="discard";
   translateVoiceListeningRef.current=false;
   conversationAbortRequestedRef.current=true;
   setConversationVoiceListening(false);
   setConversationLiveText("");
   try{ExpoSpeechRecognitionModule.abort();}catch{try{ExpoSpeechRecognitionModule.stop();}catch{}}
  }
 };
 const closeConversationFullScreen=()=>{
  if(conversationAutoLiveRef.current)stopAutoLive();
  else if(translateVoiceListeningRef.current&&translateVoiceContextRef.current==="conversation"){
   translateVoiceContextRef.current="discard";
   translateVoiceListeningRef.current=false;
   setConversationVoiceListening(false);
   try{ExpoSpeechRecognitionModule.abort();}catch{try{ExpoSpeechRecognitionModule.stop();}catch{}}
  }
  setConversationFullScreen(false);
 };
 const stopConversationVoice=()=>{
  if(!translateVoiceListeningRef.current||translateVoiceContextRef.current!=="conversation")return;
  setConversationVoiceStatus("කතා කිරීම නතර කරමින්…");
  try{ExpoSpeechRecognitionModule.stop();}catch(error){
   translateVoiceListeningRef.current=false;
   translateVoiceContextRef.current="translator";
   setConversationVoiceListening(false);
   setConversationVoiceError("Microphone එක නතර කිරීමේදී ගැටලුවක් ඇතිවුණා.");
  }
 };
 useEffect(()=>{
  if(!conversationFullScreen&&!liveListenFullScreen)return;
  const subscription=BackHandler.addEventListener("hardwareBackPress",()=>{
   if(liveListenFullScreen)closeLiveListenScreen();
   else closeConversationFullScreen();
   return true;
  });
  return()=>subscription.remove();
 },[conversationFullScreen,liveListenFullScreen,conversationAutoLive,conversationVoiceListening,liveListenActive,liveListenListening]);

 const clearConversation=()=>{
  if(conversationAutoLiveRef.current||(translateVoiceListeningRef.current&&translateVoiceContextRef.current==="conversation"))return;
  setConversationMessages([]);
  setConversationPending(null);
  setConversationLiveText("");
  setConversationTranslationError("");
  setConversationVoiceError("");
  setConversationVoiceStatus("");
 };
 const selectLiveListenLanguage=(side,value)=>{
  const other=side==="source"?liveListenTargetLanguage:liveListenSourceLanguage;
  if(value===other){
   setLiveListenError("පරිවර්තනය සඳහා වෙනස් භාෂා දෙකක් තෝරන්න.");
   return;
  }
  if(side==="source")setLiveListenSourceLanguage(value);
  else setLiveListenTargetLanguage(value);
  setLiveListenError("");
 };
 const processLiveListenQueue=async()=>{
  // Speech recognition is independent from translation. Two workers keep short
  // utterances moving through the translator without delaying microphone capture.
  if(liveListenProcessingRef.current>=2)return;
  liveListenProcessingRef.current+=1;
  setLiveListenTranslating(true);
  try{
   while(liveListenQueueRef.current.length){
    const segment=liveListenQueueRef.current.shift();
    setLiveListenQueueCount(liveListenQueueRef.current.length);
    try{
     const controller=new AbortController();
     const timeout=setTimeout(()=>controller.abort(),12000);
     try{
      const codes={Sinhala:"si",Serbian:"sr",English:"en"};
      const from=codes[segment.sourceLanguage],to=codes[segment.targetLanguage];
      const translated=await translateWithMyMemoryFallback(segment.source,from,to,controller.signal);
      if(!translated)throw new Error("මෙම වාක්‍ය කොටස පරිවර්තනය කළ නොහැකි වුණා.");
      setLiveListenMessages(items=>items.map(item=>item.id===segment.id?{...item,translation:translated,status:"done"}:item));
     }finally{clearTimeout(timeout);}
     setLiveListenMessages(items=>items.map(item=>item.id===segment.id?{...item,translation:translated,status:"done"}:item));
    }catch(error){
     setLiveListenMessages(items=>items.map(item=>item.id===segment.id?{...item,translation:"පරිවර්තනය ලබාගන්න බැරි වුණා.",status:"error"}:item));
     setLiveListenError(error?.name==="AbortError"?"පරිවර්තනයට වැඩි කාලයක් ගත වුණා. ඊළඟ කොටස්වලට සවන් දීම දිගටම පවතී.":(error?.message||"පරිවර්තනය අසාර්ථකයි."));
    }
   }
  }finally{
   liveListenProcessingRef.current=Math.max(0,liveListenProcessingRef.current-1);
   setLiveListenTranslating(liveListenProcessingRef.current>0);
   if(liveListenQueueRef.current.length){
    processLiveListenQueue();
   }else if(liveListenProcessingRef.current===0&&liveListenActiveRef.current){
    setLiveListenStatus("🎧 දිගටම සවන් දෙමින්… ඊළඟ වාක්‍යත් අල්ලාගෙන පරිවර්තනය කරයි.");
   }
  }
 };
 const enqueueLiveListenSegment=(sourceText,peakVolume=null)=>{
  const source=String(sourceText||"").trim();
  if(!source)return;
  const id=++liveListenMessageIdRef.current;
  const threshold=3-(liveListenSensitivityRef.current/100)*5;
  const isTooQuiet=Number.isFinite(peakVolume)&&peakVolume<threshold;
  const item={
   id,
   source,
   sourceLanguage:liveListenSourceLanguageRef.current,
   targetLanguage:liveListenTargetLanguageRef.current,
   translation:isTooQuiet?"හඬ මට්ටම අඩුයි. Sensitivity වැඩි කරන්න.":"",
   status:isTooQuiet?"quiet":"queued",
   peakVolume:Number.isFinite(peakVolume)?peakVolume:null,
   createdAt:Date.now()
  };
  setLiveListenMessages(items=>[...items,item].slice(-120));
  if(isTooQuiet){
   setLiveListenError("අඩු ශබ්ද කොටසක් පරිවර්තනයෙන් ඉවත් කළා. Sensitivity වැඩි කළාම අඩු හඬත් පිළිගනී.");
   return;
  }
  liveListenQueueRef.current.push(item);
  setLiveListenQueueCount(liveListenQueueRef.current.length);
  processLiveListenQueue();
 };
 const scheduleLiveListenRestart=(sessionId,isRetry=false)=>{
  if(!liveListenActiveRef.current||sessionId!==liveListenSessionRef.current||liveListenStopRequestedRef.current)return;
  if(liveListenRestartTimerRef.current){clearTimeout(liveListenRestartTimerRef.current);liveListenRestartTimerRef.current=null;}
  if(isRetry){
   liveListenRetryCountRef.current+=1;
   if(liveListenRetryCountRef.current>8){
    liveListenActiveRef.current=false;
    setLiveListenActive(false);
    setLiveListenListening(false);
    translateVoiceListeningRef.current=false;
    setLiveListenStatus("Speech service එක නැවත සම්බන්ධ කරගන්න බැරි වුණා. නැවත Start කරන්න.");
    setLiveListenError("Internet සහ microphone permission පරීක්ෂා කරන්න.");
    try{stopBackgroundListening();}catch{}
    return;
   }
  }
  const delay=isRetry?Math.min(8000,650*Math.pow(2,liveListenRetryCountRef.current-1)):250;
  setLiveListenStatus(isRetry?"Voice service එක නැවත සම්බන්ධ කරමින්…":"ඊළඟ වාක්‍යයට සවන් දෙමින්…");
  liveListenRestartTimerRef.current=setTimeout(()=>{
   liveListenRestartTimerRef.current=null;
   if(liveListenActiveRef.current&&sessionId===liveListenSessionRef.current&&!liveListenStopRequestedRef.current){
    startLiveListenRecognition(sessionId);
   }
  },delay);
 };
 const startLiveListenRecognition=async sessionId=>{
  if(!liveListenActiveRef.current||sessionId!==liveListenSessionRef.current||liveListenStartLockRef.current)return;
  liveListenStartLockRef.current=true;
  setLiveListenPreparing(true);
  try{
   if(Platform.OS==="android"&&typeof ExpoSpeechRecognitionModule.getStateAsync==="function"){
    let recognizerState=await ExpoSpeechRecognitionModule.getStateAsync();
    for(let attempt=0;recognizerState!=="inactive"&&attempt<20;attempt++){
     if(!liveListenActiveRef.current||sessionId!==liveListenSessionRef.current)return;
     await new Promise(resolve=>setTimeout(resolve,200));
     recognizerState=await ExpoSpeechRecognitionModule.getStateAsync();
    }
    if(recognizerState!=="inactive")throw new Error("පෙර voice session එක අවසන් වනතුරු බලා සිටියා. නැවත Start කරන්න.");
   }
   if(!liveListenActiveRef.current||sessionId!==liveListenSessionRef.current)return;
   translateVoiceContextRef.current="liveListen";
   liveListenCurrentPeakRef.current=-2;
   liveListenHasVolumeRef.current=false;
   animateLiveListenMeter(-2,false);
   translateVoiceFinalRef.current="";
   translateVoicePartialRef.current="";
   liveListenPartialRef.current="";
   setLiveListenPartial("");
   translateVoiceListeningRef.current=true;
   setLiveListenListening(true);
   ExpoSpeechRecognitionModule.start({
    lang:speechLocales[liveListenSourceLanguageRef.current],
    interimResults:true,
    maxAlternatives:1,
    continuous:Platform.OS!=="android"||Number(Platform.Version)>=33,
    volumeChangeEventOptions:{enabled:true,intervalMillis:100},
    requiresOnDeviceRecognition:false,
    addsPunctuation:false,
    iosTaskHint:"dictation",
   ...getAndroidSpeechRecognitionOptions(),
    androidIntentOptions:{
     EXTRA_LANGUAGE_MODEL:"free_form",
     EXTRA_PARTIAL_RESULTS:true,
     EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS:600000,
     EXTRA_SPEECH_INPUT_MINIMUM_LENGTH_MILLIS:600000,
     EXTRA_SPEECH_INPUT_POSSIBLY_COMPLETE_SILENCE_LENGTH_MILLIS:600000
    }
   });
   setLiveListenError("");
   setLiveListenStatus("🎧 දිගටම සවන් දෙමින්… වාක්‍ය කොටස් හඳුනාගත් විගස පරිවර්තනය වේ.");
  }catch(error){
   if(liveListenActiveRef.current&&sessionId===liveListenSessionRef.current){
    setLiveListenListening(false);
    translateVoiceListeningRef.current=false;
    translateVoiceContextRef.current="translator";
    setLiveListenError(error?.message||"Live listening ආරම්භ කරන්න බැරි වුණා. නැවත උත්සාහ කරමින්…");
    scheduleLiveListenRestart(sessionId,true);
   }
  }finally{
   liveListenStartLockRef.current=false;
   setLiveListenPreparing(false);
  }
 };
 const startLiveListening=async()=>{
  if(liveListenActiveRef.current||liveListenStartLockRef.current||translateVoiceListeningRef.current||conversationTranslating||liveListenTranslating)return;
  liveListenSourceLanguageRef.current=liveListenSourceLanguage;
  liveListenTargetLanguageRef.current=liveListenTargetLanguage;
  liveListenStopRequestedRef.current=false;
  liveListenRetryCountRef.current=0;
  if(liveListenRestartTimerRef.current){clearTimeout(liveListenRestartTimerRef.current);liveListenRestartTimerRef.current=null;}
  liveListenActiveRef.current=true;
  const sessionId=++liveListenSessionRef.current;
  setLiveListenActive(true);
  setLiveListenError("");
  setLiveListenStatus("Microphone එක සූදානම් කරමින්…");
  try{
   const available=await ExpoSpeechRecognitionModule.isRecognitionAvailable();
   if(!available)throw new Error("මෙම phone එකේ speech recognition service එක ලබාගත නොහැක.");
   const permission=await ExpoSpeechRecognitionModule.requestPermissionsAsync();
   if(!permission?.granted)throw new Error("Microphone සහ speech recognition permission ලබාදෙන්න.");
   if(!liveListenActiveRef.current||sessionId!==liveListenSessionRef.current)return;
   if(Platform.OS==="android")startBackgroundListening();
   if(liveListenActiveRef.current&&sessionId===liveListenSessionRef.current)await startLiveListenRecognition(sessionId);
  }catch(error){
   if(sessionId===liveListenSessionRef.current){
    liveListenActiveRef.current=false;
    setLiveListenActive(false);
    setLiveListenListening(false);
    try{stopBackgroundListening();}catch{}
    setLiveListenError(error?.message||"Microphone එක ආරම්භ කරන්න බැරි වුණා.");
    setLiveListenStatus("");
   }
  }
 };
 const stopLiveListening=()=>{
  if(!liveListenActiveRef.current&&!liveListenListening&&!liveListenPreparing)return;
  liveListenStopRequestedRef.current=true;
  if(liveListenRestartTimerRef.current){clearTimeout(liveListenRestartTimerRef.current);liveListenRestartTimerRef.current=null;}
  liveListenActiveRef.current=false;
  liveListenSessionRef.current+=1;
  setLiveListenActive(false);
  setLiveListenStatus("Listening නතර කරමින්… අවසාන වාක්‍ය කොටස සුරකිනවා.");
  if(translateVoiceContextRef.current==="liveListen"&&translateVoiceListeningRef.current){
   try{ExpoSpeechRecognitionModule.stop();}catch(error){
    translateVoiceListeningRef.current=false;
    translateVoiceContextRef.current="translator";
    setLiveListenListening(false);
    try{stopBackgroundListening();}catch{}
    setLiveListenStatus("සවන් දීම නතර කළා.");
   }
  }else{
   setLiveListenListening(false);
   liveListenStopRequestedRef.current=false;
   try{stopBackgroundListening();}catch{}
   setLiveListenStatus("සවන් දීම නතර කළා. පරිවර්තන ඉතිහාසය මෙහි තිබේ.");
  }
 };
 const clearLiveListenMessages=()=>{
  if(liveListenActiveRef.current||liveListenTranslating||liveListenQueueRef.current.length)return;
  setLiveListenMessages([]);
  setLiveListenError("");
  setLiveListenStatus("");
 };
 const closeLiveListenScreen=()=>{
  if(liveListenActiveRef.current||liveListenListening)stopLiveListening();
  else try{stopBackgroundListening();}catch{}
  setLiveListenFullScreen(false);
 };
 const startTranslateVoice=async()=>{
  if(translateVoiceListeningRef.current){stopTranslateVoice();return;}
  setTranslateVoiceError("");
  setTranslateVoiceStatus("Microphone එක සූදානම් කරමින්…");
  try{
   const available=await ExpoSpeechRecognitionModule.isRecognitionAvailable();
   if(!available)throw new Error("මෙම device එකේ speech recognition සේවාවක් ලබාගත නොහැක.");
   const permission=await ExpoSpeechRecognitionModule.requestPermissionsAsync();
   if(!permission?.granted)throw new Error("Microphone සහ speech recognition permission ලබාදෙන්න.");
   translateVoiceContextRef.current="translator";
   translateVoiceBaseRef.current=translateInput.trim();
   translateVoiceFinalRef.current="";
   translateVoicePartialRef.current="";
   translateVoiceAutoTranslateRef.current=true;
   translateVoiceListeningRef.current=true;
   setTranslateVoiceListening(true);
   setTranslateVoiceStatus("🎙️ Microphone සක්‍රිය වෙමින්…");
   ExpoSpeechRecognitionModule.start({
    lang:translateDirection==="si-sr"?"si-LK":"sr-RS",
    interimResults:true,
    maxAlternatives:1,
    continuous:Platform.OS!=="android"||Number(Platform.Version)>=33,
    requiresOnDeviceRecognition:false,
    addsPunctuation:false,
    iosTaskHint:"dictation",
   ...getAndroidSpeechRecognitionOptions(),
    androidIntentOptions:{EXTRA_LANGUAGE_MODEL:"free_form",EXTRA_PARTIAL_RESULTS:true,EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS:1800}
   });
  }catch(error){
   translateVoiceListeningRef.current=false;
   translateVoiceAutoTranslateRef.current=false;
   setTranslateVoiceListening(false);
   setTranslateVoiceStatus("");
   setTranslateVoiceError(error?.message||"Voice input ආරම්භ කරන්න බැරි වුණා.");
  }
 };
 const stopTranslateVoice=()=>{
  if(!translateVoiceListeningRef.current)return;
  translateVoiceAutoTranslateRef.current=true;
  setTranslateVoiceStatus("කතා කිරීම නතර කරමින්…");
  try{ExpoSpeechRecognitionModule.stop();}catch(error){
   translateVoiceListeningRef.current=false;
   translateVoiceAutoTranslateRef.current=false;
   setTranslateVoiceListening(false);
   setTranslateVoiceError("Microphone එක නතර කිරීමේදී ගැටලුවක් ඇතිවුණා.");
  }
 };
 const handleTranslateInputChange=value=>{
  if(translateVoiceListeningRef.current){
   translateVoiceBaseRef.current=value;
   translateVoiceFinalRef.current="";
   translateVoicePartialRef.current="";
  }
  setTranslateInput(value);
  setTranslateOutput("");
 };
 const translateText=async(sourceOverride=null,directionOverride=null)=>{
  const source=typeof sourceOverride==="string"?sourceOverride.trim():String(translateInput||"").trim();
  const direction=directionOverride==="sr-si"||directionOverride==="si-sr"?directionOverride:translateDirection;
  if(!source||translateLoading||source.length>500)return;
  const controller=new AbortController();
  translateAbortRef.current=controller;
  let timedOut=false;
  const timeout=setTimeout(()=>{timedOut=true;controller.abort();},15000);
  setTranslateLoading(true);setTranslateError("");setTranslateOutput("");
  try{
   const langpair=direction==="si-sr"?"si|sr":"sr|si";
   const [from,to]=langpair.split("|");
   const result=await translateWithMyMemoryFallback(source,from,to,controller.signal);
   if(!result)throw new Error("මේ වාක්‍යය පරිවර්තනය කරන්න බැරි වුණා. වෙනත් විදිහකට ලියලා බලන්න.");
   if(translateAbortRef.current!==controller)return;
   setTranslateOutput(result);
   setTranslateHistory(items=>[{source,result,direction,createdAt:Date.now()},...items.filter(item=>item.source!==source||item.direction!==direction)].slice(0,12));
   setTranslateCopied(false);
  }catch(error){
   if(translateAbortRef.current===controller){
    if(timedOut)setTranslateError("පරිවර්තනයට වැඩි කාලයක් ගත වුණා. නැවත උත්සාහ කරන්න.");
    else if(error?.name!=="AbortError")setTranslateError(error.message||"පරිවර්තනය අසාර්ථකයි. Internet connection එක පරීක්ෂා කරන්න.");
   }
  }finally{
   clearTimeout(timeout);
   if(translateAbortRef.current===controller){translateAbortRef.current=null;setTranslateLoading(false);}
  }
 };

 const getTranslateHistoryKey=item=>JSON.stringify([item?.createdAt??null,item?.direction||"si-sr",item?.source||"",item?.result||""]);
 const toggleTranslateHistorySelection=item=>{
  const key=getTranslateHistoryKey(item);
  setSelectedTranslateHistory(current=>current.includes(key)?current.filter(value=>value!==key):[...current,key]);
 };
 const openTranslateHistoryItem=item=>{
  setTranslateDirection(item.direction||"si-sr");
  setTranslateInput(item.source);
  setTranslateOutput(normalizeTranslationText(item?.result));
  setTranslateError("");
  setTranslateCopied(false);
 };
 const deleteTranslateHistoryItem=item=>{
  const key=getTranslateHistoryKey(item);
  showAppDialog("පරිවර්තනය මකන්නද?","මෙම පරිවර්තනය පමණක් history එකෙන් ඉවත් වේ.",[
   {text:"අවලංගු කරන්න",style:"cancel"},
   {text:"මකන්න",style:"destructive",onPress:()=>{
    setTranslateHistory(items=>items.filter(entry=>getTranslateHistoryKey(entry)!==key));
    setSelectedTranslateHistory(items=>items.filter(value=>value!==key));
   }}
  ]);
 };
 const deleteSelectedTranslateHistory=()=>{
  if(selectedTranslateHistory.length===0)return;
  const keys=new Set(selectedTranslateHistory);
  showAppDialog("තෝරාගත් පරිවර්තන මකන්නද?",`පරිවර්තන ${selectedTranslateHistory.length}ක් history එකෙන් ඉවත් වේ.`,[
   {text:"අවලංගු කරන්න",style:"cancel"},
   {text:"තෝරාගත් ඒවා මකන්න",style:"destructive",onPress:()=>{
    setTranslateHistory(items=>items.filter(entry=>!keys.has(getTranslateHistoryKey(entry))));
    setSelectedTranslateHistory([]);
    setTranslateSelectionMode(false);
   }}
  ]);
 };
 const clearTranslateHistory=()=>{
  if(translateHistory.length===0)return;
  showAppDialog("සම්පූර්ණ history එක මකන්නද?","සියලුම සුරැකි පරිවර්තන ඉවත් වේ. මෙය ආපසු ලබාගත නොහැක.",[
   {text:"අවලංගු කරන්න",style:"cancel"},
   {text:"සියල්ල මකන්න",style:"destructive",onPress:()=>{
    setTranslateHistory([]);
    setSelectedTranslateHistory([]);
    setTranslateSelectionMode(false);
   }}
  ]);
 };

 if(!storageReady)return <SafeAreaProvider><SafeAreaView edges={["top","right","bottom","left"]} style={[s.safe,{justifyContent:"center",alignItems:"center"}]}><StatusBar barStyle="light-content" backgroundColor={C.bg}/><Text style={s.brand}>BasaNova</Text><ActivityIndicator size="large" color={C.teal} style={{marginTop:24}}/><Text style={s.sub}>ඔබගේ ප්‍රගතිය පූරණය වෙමින්...</Text></SafeAreaView></SafeAreaProvider>;
 const mainContentStyle=lessonFullScreen?s.lessonScreenContent:s.content;
 const MainContentContainer=lessonFullScreen?View:ScrollView;
 const mainContentProps=lessonFullScreen
  ?{style:mainContentStyle}
  :{style:{flex:1},keyboardShouldPersistTaps:"handled",keyboardDismissMode:"on-drag",showsVerticalScrollIndicator:false,overScrollMode:"never",contentContainerStyle:mainContentStyle};
 return <SafeAreaProvider><ThemeContext.Provider value={{styles:s,colors:C}}><SafeAreaView edges={["top","right","bottom","left"]} style={s.safe}><StatusBar hidden={false} translucent={false} barStyle={theme==="dark"?"light-content":"dark-content"} backgroundColor={C.bg}/> 
 {liveListenFullScreen?<View style={{flex:1,paddingHorizontal:15,paddingTop:8,paddingBottom:10}}>
  <View style={{flexDirection:"row",alignItems:"center",justifyContent:"space-between",paddingBottom:13}}>
   <TouchableOpacity accessibilityRole="button" onPress={closeLiveListenScreen} style={{paddingVertical:9,paddingHorizontal:10,borderRadius:10,backgroundColor:C.panel2,borderWidth:1,borderColor:C.line}}>
    <Text style={{fontSize:13,fontWeight:"900",color:C.teal}}>‹ ආපසු</Text>
   </TouchableOpacity>
   <View style={{alignItems:"center",flex:1}}>
    <Text style={{fontSize:20,fontWeight:"900",color:C.white}}>🎧 Live Listening</Text>
    <Text style={{fontSize:10,color:C.muted}}>අඛණ්ඩව අහලා · කොටසින් කොටස translate</Text>
   </View>
   <View style={{alignItems:"center",justifyContent:"center",minWidth:62}}>
    <View accessibilityLabel={liveListenListening?"Microphone is hearing sound":"Microphone meter idle"} style={{height:26,flexDirection:"row",alignItems:"center",justifyContent:"center",gap:3}}>
     {liveListenMeterBarsRef.current.map((bar,index)=><Animated.View key={"live-meter-"+index} style={{width:3,height:22,borderRadius:4,backgroundColor:liveListenListening?C.teal:C.muted,transform:[{scaleY:bar}]}}/>)}
    </View>
    <Text style={{fontSize:8,fontWeight:"900",letterSpacing:0.8,color:liveListenListening?C.teal:C.muted}}>{liveListenListening?"HEARING":"MIC"}</Text>
    <TouchableOpacity accessibilityRole="button" disabled={liveListenActive||liveListenListening||liveListenTranslating||liveListenMessages.length===0} onPress={clearLiveListenMessages} style={{paddingVertical:6,paddingHorizontal:10,marginTop:2,borderRadius:8,backgroundColor:C.panel2,borderWidth:1,borderColor:C.line,opacity:liveListenMessages.length?1:0.45}}>
     <Text style={{fontSize:10,fontWeight:"900",color:C.gold}}>Clear</Text>
    </TouchableOpacity>
   </View>
  </View>
  <View style={{flexDirection:"row",gap:9}}>
   {[
    {side:"source",name:"කතා කරන භාෂාව",lang:liveListenSourceLanguage},
    {side:"target",name:"පරිවර්තනය වන භාෂාව",lang:liveListenTargetLanguage}
   ].map(person=><View key={person.side} style={{flex:1,minWidth:0,padding:10,borderRadius:13,backgroundColor:C.panel2,borderWidth:1,borderColor:C.line}}>
    <Text style={{fontSize:10,fontWeight:"900",color:C.muted}}>{person.name}</Text>
    <View style={{flexDirection:"row",flexWrap:"wrap",gap:5,marginTop:8}}>
     {["Sinhala","Serbian","English"].map(value=><TouchableOpacity key={value} accessibilityRole="button" accessibilityState={{selected:person.lang===value}} disabled={liveListenActive||liveListenPreparing||liveListenListening} onPress={()=>selectLiveListenLanguage(person.side,value)} style={{paddingHorizontal:8,paddingVertical:7,borderRadius:8,backgroundColor:person.lang===value?C.teal:C.bg,borderWidth:1,borderColor:person.lang===value?C.teal:C.line,opacity:liveListenActive||liveListenPreparing||liveListenListening?0.55:1}}>
      <Text style={{fontSize:10,fontWeight:"800",color:person.lang===value?C.bg:C.white}}>{value==="Sinhala"?"සිංහල":value}</Text>
     </TouchableOpacity>)}
    </View>
   </View>)}
  </View>
  <TouchableOpacity accessibilityRole="button" disabled={liveListenActive||liveListenPreparing||liveListenListening} onPress={()=>{setLiveListenSourceLanguage(liveListenTargetLanguage);setLiveListenTargetLanguage(liveListenSourceLanguage);}} style={{alignSelf:"center",paddingHorizontal:12,paddingVertical:7,marginTop:8,borderRadius:9,backgroundColor:C.panel2,borderWidth:1,borderColor:C.line}}>
   <Text style={{fontSize:11,fontWeight:"800",color:C.teal}}>⇄ භාෂා දෙක මාරු කරන්න</Text>
  </TouchableOpacity>
  <View style={{marginTop:10,paddingHorizontal:5}}>
   <View style={{flexDirection:"row",alignItems:"center",justifyContent:"space-between"}}>
    <Text style={{fontSize:11,fontWeight:"900",color:C.white}}>🎚️ Listening Sensitivity</Text>
    <Text style={{fontSize:11,fontWeight:"900",color:C.teal}}>{liveListenSensitivity}%</Text>
   </View>
   <View
    onLayout={event=>setLiveListenSliderWidth(event.nativeEvent.layout.width)}
    onStartShouldSetResponder={()=>true}
    onMoveShouldSetResponder={()=>true}
    onResponderGrant={updateLiveListenSensitivityFromTouch}
    onResponderMove={updateLiveListenSensitivityFromTouch}
    style={{height:34,justifyContent:"center",marginTop:4}}
    accessibilityRole="adjustable"
    accessibilityLabel="Listening sensitivity"
    accessibilityValue={{min:0,max:100,now:liveListenSensitivity}}
   >
    <View style={{height:7,borderRadius:8,backgroundColor:C.line,overflow:"hidden"}}>
     <View style={{height:7,width:liveListenSensitivity+"%",borderRadius:8,backgroundColor:C.teal}}/>
    </View>
    <View style={{position:"absolute",left:Math.max(0,Math.min(liveListenSliderWidth-18,liveListenSliderWidth*liveListenSensitivity/100-9)),top:8,width:18,height:18,borderRadius:9,backgroundColor:C.white,borderWidth:3,borderColor:C.teal}}/>
   </View>
   <View style={{flexDirection:"row",justifyContent:"space-between"}}>
    <Text style={{fontSize:9,color:C.muted}}>අඩු හඬ පෙරහන</Text>
    <Text style={{fontSize:9,color:C.teal}}>ඉතා අඩු හඬත් පිළිගන්න</Text>
   </View>
   <Text style={{fontSize:9,lineHeight:14,color:C.muted,marginTop:4}}>ඉහළ අගය තෝරද්දී අඩු මට්ටමේ ශබ්දයෙන් හඳුනාගත් වාක්‍යත් පරිවර්තනයට යවයි. මෙය app-side threshold එකක් මිස phone එකේ physical microphone gain එක නොවේ.</Text>
  </View>
  <View style={{flexDirection:"row",alignItems:"center",justifyContent:"space-between",marginTop:12,padding:10,borderRadius:11,backgroundColor:liveListenActive?C.panel2:C.bg,borderWidth:1,borderColor:liveListenActive?C.teal:C.line}}>
   <View style={{flexDirection:"row",alignItems:"center",gap:8}}>
    <View style={{width:8,height:8,borderRadius:4,backgroundColor:liveListenActive?C.teal:C.muted}}/>
    <Text style={{fontSize:11,fontWeight:"900",color:liveListenActive?C.teal:C.muted}}>{liveListenActive?"LISTENING · "+liveListenSourceLanguage.toUpperCase():"LISTENING OFF"}</Text>
   </View>
   <Text style={{fontSize:10,color:C.muted}}>{liveListenMessages.length} කොටස් · {liveListenQueueCount} queue</Text>
  </View>
  {!!liveListenPartial&&<View style={{marginTop:10,padding:12,borderRadius:13,backgroundColor:C.panel2,borderWidth:1,borderColor:C.teal}}>
   <Text style={{fontSize:10,color:C.teal,fontWeight:"900"}}>🎙️ LIVE · {liveListenSourceLanguage}</Text>
   <Text style={{fontSize:14,color:C.white,marginTop:6}}>{liveListenPartial}</Text>
  </View>}
  <ScrollView style={{flex:1,marginTop:8}} contentContainerStyle={{flexGrow:1,justifyContent:liveListenMessages.length===0?"center":"flex-end",paddingVertical:10}} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
   {liveListenMessages.length===0?<View style={{alignItems:"center",justifyContent:"center",paddingVertical:24}}>
    <Text style={{fontSize:48}}>🎧</Text>
    <Text style={{fontSize:18,fontWeight:"900",color:C.white,marginTop:10}}>අඛණ්ඩව සවන් දීම</Text>
    <Text style={{fontSize:12,color:C.muted,textAlign:"center",lineHeight:20,marginTop:7}}>{liveListenSourceLanguage} කතාව අහලා, හඳුනාගන්නා වාක්‍ය කොටස් {liveListenTargetLanguage} වලට පරිවර්තනය කර මෙහි එකතු කරනවා.</Text>
    <Text style={{fontSize:10,color:C.muted,textAlign:"center",lineHeight:16,marginTop:10}}>🎵 සංගීතයේ ශබ්දය equalizer එකෙන් පෙන්වයි. ගීතවල සම්පූර්ණ copyrighted lyrics වචනයෙන් වචනය පරිවර්තනය නොකරන අතර, ගායන හඬ හඳුනාගැනීමත් සහතික නැහැ.</Text>
   </View>:liveListenMessages.map(item=><View key={item.id} style={{alignSelf:"stretch",marginTop:9,backgroundColor:C.panel2,borderWidth:1,borderColor:C.line,borderRadius:15,padding:12,borderBottomWidth:3,borderBottomColor:C.line}}>
    <Text style={{fontSize:10,fontWeight:"900",color:C.teal}}>{item.sourceLanguage} → {item.targetLanguage}</Text>
    <Text style={{fontSize:11,color:C.muted,marginTop:6}}>{item.source}</Text>
    <Text style={{fontSize:19,lineHeight:26,fontWeight:"900",color:C.white,marginTop:5}}>{item.status==="done"?item.translation:item.status==="quiet"?"හඬ මට්ටම අඩුයි — Sensitivity වැඩි කරන්න.":item.status==="error"?"පරිවර්තනය ලබාගන්න බැරි වුණා.":"පරිවර්තනය කරමින්…"}</Text>
   </View>)}
  </ScrollView>
  {!!liveListenStatus&&<Text style={{fontSize:11,color:C.teal,textAlign:"center",marginTop:5}}>{liveListenStatus}</Text>}
  {Platform.OS==="android"&&<Text style={{fontSize:10,lineHeight:15,color:C.muted,textAlign:"center",marginTop:5}}>🔒 Screen එක Lock කළත් සවන් දීම දිගටම පවතී. Android notification එකෙන් microphone ක්‍රියාකාරී බව පෙන්වයි. Stop ඔබන තුරු listening නතර නොවේ.</Text>}
  {!!liveListenError&&<Text style={s.translateError}>{liveListenError}</Text>}
  {(liveListenTranslating||liveListenQueueCount>0)&&<View style={{flexDirection:"row",alignItems:"center",justifyContent:"center",gap:8,marginTop:5}}>
   <ActivityIndicator size="small" color={C.teal}/>
   <Text style={{fontSize:11,color:C.muted}}>හඳුනාගත් කොටස් පරිවර්තනය කරමින්…</Text>
  </View>}
  <TouchableOpacity accessibilityRole="button" accessibilityState={{selected:liveListenActive}} disabled={!liveListenActive&&(liveListenPreparing||liveListenTranslating||translateVoiceListeningRef.current)} onPress={liveListenActive?stopLiveListening:startLiveListening} style={{minHeight:58,marginTop:10,alignItems:"center",justifyContent:"center",borderRadius:15,backgroundColor:liveListenActive?"#B84D55":C.teal,borderWidth:1,borderColor:liveListenActive?"#B84D55":C.teal,borderBottomWidth:4,borderBottomColor:liveListenActive?"#87353D":C.tealDark}}>
   <Text style={{fontSize:17,fontWeight:"900",color:liveListenActive?"#FFFFFF":C.bg}}>{liveListenActive?"■ Stop Listening":"🎧 Start Continuous Listening"}</Text>
  </TouchableOpacity>
 </View>:conversationFullScreen?<View style={{flex:1,paddingHorizontal:15,paddingTop:8,paddingBottom:10}}>
  <View style={{flexDirection:"row",alignItems:"center",justifyContent:"space-between",paddingBottom:13}}>
   <TouchableOpacity accessibilityRole="button" accessibilityLabel="Live chat එකෙන් ආපසු යන්න" onPress={closeConversationFullScreen} style={{paddingVertical:9,paddingHorizontal:10,borderRadius:10,backgroundColor:C.panel2,borderWidth:1,borderColor:C.line}}>
    <Text style={{fontSize:13,fontWeight:"900",color:C.teal}}>‹ ආපසු</Text>
   </TouchableOpacity>
   <View style={{alignItems:"center",flex:1}}>
    <Text style={{fontSize:20,fontWeight:"900",color:C.white}}>💬 Live Chat</Text>
    <Text style={{fontSize:10,color:C.muted}}>එකම phone එක · Sinhala ↔ Serbian</Text>
   </View>
   <TouchableOpacity accessibilityRole="button" disabled={conversationAutoLive||conversationVoiceListening||conversationTranslating||conversationMessages.length===0} onPress={clearConversation} style={{paddingVertical:9,paddingHorizontal:10,borderRadius:10,backgroundColor:C.panel2,borderWidth:1,borderColor:C.line,opacity:conversationMessages.length?1:0.45}}>
    <Text style={{fontSize:11,fontWeight:"900",color:C.gold}}>Clear</Text>
   </TouchableOpacity>
  </View>
  <View style={{flexDirection:"row",gap:9}}>
   {[
    {side:"left",name:"පුද්ගලයා 1",lang:conversationLeftLanguage},
    {side:"right",name:"පුද්ගලයා 2",lang:conversationRightLanguage}
   ].map(person=><View key={person.side} style={{flex:1,minWidth:0,padding:10,borderRadius:13,backgroundColor:C.panel2,borderWidth:1,borderColor:C.line}}>
    <Text style={{fontSize:11,fontWeight:"900",color:C.white}}>{person.name}</Text>
    <View style={{flexDirection:"row",flexWrap:"wrap",gap:5,marginTop:8}}>
     {["Sinhala","Serbian","English"].map(value=><TouchableOpacity key={value} accessibilityRole="button" accessibilityState={{selected:person.lang===value}} disabled={conversationAutoLive||conversationVoiceListening||conversationVoicePreparing||conversationTranslating} onPress={()=>selectConversationLanguage(person.side,value)} style={{paddingHorizontal:8,paddingVertical:7,borderRadius:8,backgroundColor:person.lang===value?C.teal:C.bg,borderWidth:1,borderColor:person.lang===value?C.teal:C.line,opacity:conversationAutoLive||conversationVoiceListening||conversationVoicePreparing||conversationTranslating?0.55:1}}>
      <Text style={{fontSize:10,fontWeight:"800",color:person.lang===value?C.bg:C.white}}>{value==="Sinhala"?"සිංහල":value}</Text>
     </TouchableOpacity>)}
    </View>
   </View>)}
  </View>
  <TouchableOpacity accessibilityRole="button" disabled={conversationAutoLive||conversationVoiceListening||conversationVoicePreparing||conversationTranslating} onPress={()=>{setConversationLeftLanguage(conversationRightLanguage);setConversationRightLanguage(conversationLeftLanguage);}} style={{alignSelf:"center",paddingHorizontal:12,paddingVertical:7,marginTop:8,borderRadius:9,backgroundColor:C.panel2,borderWidth:1,borderColor:C.line}}>
   <Text style={{fontSize:11,fontWeight:"800",color:C.teal}}>⇄ භාෂා මාරු කරන්න</Text>
  </TouchableOpacity>
  <ScrollView style={{flex:1,marginTop:8}} contentContainerStyle={{flexGrow:1,justifyContent:conversationMessages.length===0?"center":"flex-end",paddingVertical:10}} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
   {conversationMessages.length===0?<View style={{alignItems:"center",justifyContent:"center",paddingVertical:24}}>
    <Text style={{fontSize:48}}>💬</Text>
    <Text style={{fontSize:18,fontWeight:"900",color:C.white,marginTop:10}}>සංවාදය ආරම්භ කරමු</Text>
    <Text style={{fontSize:12,color:C.muted,textAlign:"center",lineHeight:20,marginTop:7}}>Start Live ඔබලා පළමු භාෂාවෙන් කතා කරන්න. අනෙක් කෙනාගේ වාරය ආවම app එක භාෂාව මාරු කරනවා.</Text>
   </View>:conversationMessages.map((item,index)=><View key={item.createdAt+"-"+index} style={{alignSelf:item.speaker==="left"?"flex-start":"flex-end",width:"88%",marginTop:10,backgroundColor:item.speaker==="left"?C.panel2:C.bg,borderWidth:1,borderColor:C.line,borderRadius:16,padding:12,borderBottomWidth:3,borderBottomColor:C.line}}>
    <Text style={{fontSize:10,fontWeight:"900",color:C.teal}}>{item.speaker==="left"?"පුද්ගලයා 1":"පුද්ගලයා 2"} · {item.sourceLanguage} → {item.targetLanguage}</Text>
    <Text style={{fontSize:11,color:C.muted,marginTop:6}}>{item.source}</Text>
    <Text style={{fontSize:20,lineHeight:27,fontWeight:"900",color:C.white,marginTop:5}}>{item.translation}</Text>
   </View>)}
   {!!conversationLiveText&&<View style={{alignSelf:conversationSpeakerRef.current==="left"?"flex-start":"flex-end",width:"88%",marginTop:10,padding:12,borderRadius:14,backgroundColor:C.panel2,borderWidth:1,borderColor:C.teal}}>
    <Text style={{fontSize:10,color:C.teal,fontWeight:"900"}}>🎙️ {conversationSpeakerRef.current==="left"?conversationLeftLanguage:conversationRightLanguage} · LIVE</Text>
    <Text style={{fontSize:15,color:C.white,marginTop:6}}>{conversationLiveText}</Text>
   </View>}
  </ScrollView>
  {!!conversationVoiceStatus&&<Text style={{fontSize:11,color:C.teal,textAlign:"center",marginTop:6}}>{conversationVoiceStatus}</Text>}
  {!!conversationVoiceError&&<Text style={s.translateError}>{conversationVoiceError}</Text>}
  {!!conversationTranslationError&&<Text style={s.translateError}>{conversationTranslationError}</Text>}
  {conversationTranslating&&<View style={{flexDirection:"row",alignItems:"center",justifyContent:"center",gap:8,marginTop:6}}><ActivityIndicator size="small" color={C.teal}/><Text style={{fontSize:11,color:C.muted}}>පරිවර්තනය කරමින්…</Text></View>}
  <TouchableOpacity accessibilityRole="button" accessibilityState={{selected:conversationAutoLive}} disabled={!conversationAutoLive&&(conversationVoicePreparing||conversationTranslating||conversationVoiceListening||conversationStartLockRef.current)} onPress={conversationAutoLive?stopAutoLive:startAutoLive} style={{minHeight:58,marginTop:10,alignItems:"center",justifyContent:"center",borderRadius:15,backgroundColor:conversationAutoLive?"#B84D55":C.teal,borderWidth:1,borderColor:conversationAutoLive?"#B84D55":C.teal,borderBottomWidth:4,borderBottomColor:conversationAutoLive?"#87353D":C.tealDark}}>
   <Text style={{fontSize:17,fontWeight:"900",color:conversationAutoLive?"#FFFFFF":C.bg}}>{conversationAutoLive?"■ Stop Live Conversation":"🎙️ Start Live Conversation"}</Text>
  </TouchableOpacity>
 </View>:<>
 {!lessonFullScreen&&(<View style={s.header}><View><Text style={s.brand}>Basa<Text style={{color:C.gold}}>Nova</Text></Text><Text style={s.tagline}>ඔබේ පුද්ගලික භාෂා ඉගෙනුම් මිතුරා</Text></View><TouchableOpacity accessibilityRole="button" accessibilityLabel={theme==="dark"?"ආලෝක තේමාව සක්‍රිය කරන්න":"අඳුරු තේමාව සක්‍රිය කරන්න"} onPress={()=>setTheme(v=>v==="dark"?"light":"dark")} style={s.themeToggle}><Text style={s.themeToggleText}>{theme==="dark"?"☀️ Light":"🌙 Dark"}</Text></TouchableOpacity></View>)}
 {!language&&tab!=="support"?<ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag" showsVerticalScrollIndicator={false} overScrollMode="never" contentContainerStyle={s.content}>
  <Text style={s.greeting}>ඔබ ඉගෙනගන්න කැමති භාෂාව තෝරන්න</Text><Text style={s.sub}>එක් වරකට එක් භාෂාවක් පමණක් ඉගෙනගමු. ඔබ තෝරන පාඨමාලාව වෙනම ප්‍රගතියක් සමඟ පවත්වාගෙන යන්න පුළුවන්.</Text>
  <TouchableOpacity accessibilityRole="button" accessibilityLabel="Serbian පාඨමාලාව තෝරන්න" onPress={()=>choose("Serbian")} style={s.course}><Text style={s.flag}>🇷🇸</Text><View style={{flex:1}}><Text style={s.courseTitle}>Serbian</Text><Text style={s.sub}>සිංහලෙන් Serbian භාෂාව මුල සිට ඉගෙනගන්න</Text><Text style={s.level}>BEGINNER → ADVANCED</Text></View><Text style={s.arrow}>›</Text></TouchableOpacity>
  <TouchableOpacity accessibilityRole="button" accessibilityLabel="English පාඨමාලාව තෝරන්න" onPress={()=>choose("English")} style={s.course}><Text style={s.flag}>🇬🇧</Text><View style={{flex:1}}><Text style={s.courseTitle}>English</Text><Text style={s.sub}>සිංහලෙන් English භාෂාව මුල සිට ඉගෙනගන්න</Text><Text style={s.level}>BEGINNER → ADVANCED</Text></View><Text style={s.arrow}>›</Text></TouchableOpacity>
  <View style={s.note}><Text style={s.noteTitle}>ඔබට කැමති වෙලාවක පාඨමාලාව මාරු කළ හැකියි</Text><Text style={s.sub}>Serbian පාඩමක් අතරතුර English වචන මිශ්‍ර කරන්නේ නැහැ. භාෂා දෙකේම පාඩම් සහ ප්‍රගතිය වෙන වෙනමයි.</Text></View>
  <Action secondary onPress={()=>{setReportStatus("");setTab("support");}}>🐞 Crash / Bug එකක් වාර්තා කරන්න</Action>
  <Text style={s.footer}>Created by Madhuranga Yasanath</Text>
 </ScrollView>:<>
  {language&&!lessonFullScreen&&<View style={s.courseBar}><Text style={s.courseBarText}>{language==="Serbian"?"🇷🇸":"🇬🇧"}  {language} COURSE</Text><TouchableOpacity accessibilityRole="button" accessibilityLabel="වෙනත් භාෂාවක් තෝරන්න" onPress={()=>{setLanguage(null);setTab("home");setPlacementComplete(false);setPlacementStep("choose");setPlacementResult(null);}}><Text style={s.switch}>භාෂාව මාරු කරන්න ↗</Text></TouchableOpacity></View>}
  <MainContentContainer {...mainContentProps}>
   <ScreenTransition key={tab} fullScreen={lessonFullScreen}>{tab!=="learn"&&<><Text style={s.greeting}>{title}</Text><Text style={s.sub}>{language} භාෂාව පමණක් ඉගෙනගන්න ඔබේ වෙනම පාඨමාලාව.</Text></>}
   {tab==="home"&&<><View style={s.updatePanel}>
     <View style={{flexDirection:"row",alignItems:"center",justifyContent:"space-between",gap:8}}><Text style={s.cardTitle}>🔄 BasaNova App Update</Text><Text style={s.versionTag}>v{APP_VERSION}</Text></View>
     <Text style={s.sub}>දැනට ස්ථාපිත version එක: {APP_VERSION}</Text>
     {updateInfo.status==="checking"&&<Text style={s.sub}>GitHub එකේ අලුත් version එකක් තිබේදැයි පරීක්ෂා කරමින්...</Text>}
     {updateInfo.status==="current"&&<Text style={s.updateStatus}>✅ ඔබ භාවිතා කරන්නේ නවතම version එකයි. {updateInfo.latestVersion?"Latest: v"+updateInfo.latestVersion:""}</Text>}
     {updateInfo.status==="available"&&<><Text style={s.updateAvailable}>✨ අලුත් version එකක් තිබෙනවා: v{updateInfo.latestVersion}</Text><Text style={s.sub}>APK එක download කර Android installer එකෙන් Install තහවුරු කරන්න.</Text></>}
     {updateInfo.status==="error"&&<Text style={s.translateError}>{updateInfo.error}</Text>}
     <View style={{flexDirection:"row",gap:8,marginTop:10}}>
      <TouchableOpacity accessibilityRole="button" disabled={updateInfo.status==="checking"} onPress={()=>setUpdateCheckNonce(value=>value+1)} style={[s.action,s.updateButton,{flex:1,opacity:updateInfo.status==="checking"?0.5:1}]}><Text style={s.actionText}>{updateInfo.status==="checking"?"පරීක්ෂා කරමින්...":"↻ Update පරීක්ෂා කරන්න"}</Text></TouchableOpacity>
      {updateInfo.status==="available"&&!!updateInfo.downloadUrl&&<TouchableOpacity accessibilityRole="button" onPress={()=>Linking.openURL(updateInfo.downloadUrl).catch(()=>setUpdateInfo(value=>({...value,status:"error",error:"APK download link එක විවෘත කරන්න බැරි වුණා."})))} style={[s.action,s.updateButton,s.updateButtonPrimary,{flex:1}]}><Text style={s.actionText}>⬇ Download update</Text></TouchableOpacity>}
     </View>
    </View><Action secondary onPress={()=>{setReportStatus("");setTab("support");}}>🐞 Crash / Bug එකක් වාර්තා කරන්න</Action><View style={s.missionPanel}><View style={s.missionTop}><Text style={s.cardTitle}>🎯 අද දවසේ පුහුණු අභියෝග</Text><Text style={s.xp}>⭐ {xp} XP</Text></View><Text style={s.sub}>කුඩා ඉලක්ක තුනක් සම්පූර්ණ කරලා අද ඉගෙනීම ජයගන්න!</Text>{MISSIONS.map((m,i)=><TouchableOpacity key={m} onPress={()=>completeMission(i)} style={s.missionRow}><Text style={s.missionCheck}>{missionDone.includes(i)?"✅":MISSION_ICONS[i]}</Text><Text style={[s.missionText,missionDone.includes(i)&&s.missionDone]}>{m}</Text><Text style={s.missionXp}>+10 XP</Text></TouchableOpacity>)}<View style={s.track}><View style={[s.fill,{width:(missionDone.length/3*100)+"%"}]}/></View><Text style={s.sub}>{missionDone.length}/3 අභියෝග සම්පූර්ණයි · {missionDone.length===3?"අද දවසේ ඉලක්කය ජයගත්තා! 🎉":"ඉදිරියට යමු!"}</Text></View><View style={s.hero}><Text style={s.eyebrow}>🌍 YOUR {language.toUpperCase()} JOURNEY</Text><Text style={s.heroTitle}>පියවරෙන් පියවර{"\n"}භාෂාව ප්‍රගුණ කරමු.</Text><Text style={s.sub}>ප්‍රධාන අරමුණ සැබෑ ජීවිතයේ විශ්වාසයෙන් කතා කිරීමයි. වචන සහ අකුරු ටික ටික ඉගෙනගමු.</Text><Action onPress={()=>setTab("speak")}>කතා පුහුණුව පටන් ගන්න →</Action><Action secondary onPress={()=>setTab("learn")}>වචන පාඩම් බලන්න</Action><Action secondary onPress={()=>openAlphabetGuide("home")}>🔤 {language==="Serbian"?"Serbian":"English"} අකුරු සහ උච්චාරණය</Action><Action secondary onPress={()=>openVerbGuide("home")}>🧩 ක්‍රියාපද යොදන හැටි ඉගෙනගන්න</Action></View><View style={s.stats}><View style={s.stat}><Text style={s.statNum}>📚 {count}/{words.length}</Text><Text style={s.sub}>ඉගෙනගත් වචන</Text></View><View style={s.stat}><Text style={s.statNum}>📈 {percent}%</Text><Text style={s.sub}>ප්‍රගතිය</Text></View></View><TouchableOpacity style={s.teacher} onPress={()=>setTab("teacher")}><Text style={{fontSize:25}}>🤖</Text><View style={{flex:1}}><Text style={s.cardTitle}>🤖 AI ගුරුතුමා</Text><Text style={s.sub}>ඔබේ මට්ටමට ගැළපෙන පුහුණුව</Text></View><Text style={s.arrow}>›</Text></TouchableOpacity></>}
   {tab==="vocabulary"&&<View style={s.panel}>
    <Text style={s.eyebrow}>📖 BASANOVA · VOCABULARY LIBRARY</Text>
    <Text style={s.cardTitle}>{language==="Serbian"?"🇷🇸 Serbian":"🇬🇧 English"} වචන පොත</Text>
    <Text style={s.sub}>සියලුම vocabulary packs සහ තෝරාගත් CEFR මට්ටමේ පාඩම් වචන මෙතැන පෙන්වයි. එක් වරකට එක මට්ටමක් පමණක් පූරණය වන නිසා අනෙක් පාඩම් පසුබිමේ load වෙන්නේ නැහැ.</Text>
     <View style={{flexDirection:"row",flexWrap:"wrap",gap:7,marginTop:12}}>{["A1","A2","B1","B2","C1","C2"].map(level=><TouchableOpacity key={"vocab-level-"+level} accessibilityRole="button" accessibilityState={{selected:vocabLevel===level}} onPress={()=>{setVocabLevel(level);setVocabDisplayLimit(60);setVocabLetter("ALL");}} style={[s.vocabLetter,vocabLevel===level&&s.vocabLetterActive]}><Text style={[s.vocabLetterText,vocabLevel===level&&s.vocabLetterTextActive]}>{level}</Text></TouchableOpacity>)}</View>
    <TouchableOpacity accessibilityRole="button" accessibilityLabel={showFavoritesOnly?"සියලු වචන වෙත යන්න":"සුරැකි වචන පමණක් පෙන්වන්න"} onPress={()=>{setShowFavoritesOnly(v=>!v);setVocabLetter("ALL");setVocabSearch("");setVocabDisplayLimit(60);}} style={[s.action,{backgroundColor:showFavoritesOnly?C.gold:C.panel2,borderWidth:1,borderColor:C.line}]}><Text style={[s.actionText,{color:showFavoritesOnly?C.bg:C.teal}]}>★ {showFavoritesOnly?"සියලු වචන බලන්න":"සුරැකි වචන බලන්න"} · {activeFavoriteWords.length}</Text></TouchableOpacity>
    <View style={s.vocabSummary}><Text style={s.vocabCount}>{filteredVocabulary.length}</Text><Text style={s.sub}>පෙන්වන වචන / වාක්‍ය · {vocabLevel} මට්ටම</Text></View>
     {vocabularyLoading&&<View style={{flexDirection:"row",alignItems:"center",gap:10,marginTop:8}}><ActivityIndicator size="small" color={C.teal}/><Text style={s.sub}>📚 {vocabLevel} පාඩම් වචන පූරණය වෙමින්... {vocabularyProgress}/{getCourseLessonCount(language,vocabLevel)}</Text></View>}
     {!!vocabularyError&&<><Text style={s.translateError}>{vocabularyError}</Text><TouchableOpacity accessibilityRole="button" onPress={()=>setVocabReloadNonce(value=>value+1)} style={s.action}><Text style={s.actionText}>↻ නැවත පූරණය කරන්න</Text></TouchableOpacity></>}
    <TextInput accessibilityLabel="වචනය, සිංහල තේරුම හෝ උච්චාරණය සොයන්න" value={vocabSearch} onChangeText={value=>{setVocabSearch(value);setVocabDisplayLimit(60);}} placeholder="වචනයක්, තේරුමක් හෝ උච්චාරණයක් සොයන්න..." placeholderTextColor={C.muted} style={s.vocabSearch}/>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{gap:7,paddingVertical:12}}>
     {alphabetLetters.map(letter=><TouchableOpacity key={letter} accessibilityRole="button" accessibilityLabel={letter==="ALL"?"සියලු අකුරු පෙන්වන්න":letter+" අකුරෙන් ආරම්භ වන වචන පෙන්වන්න"} accessibilityState={{selected:vocabLetter===letter}} onPress={()=>{setVocabLetter(letter);setVocabDisplayLimit(60);}} style={[s.vocabLetter,vocabLetter===letter&&s.vocabLetterActive]}><Text style={[s.vocabLetterText,vocabLetter===letter&&s.vocabLetterTextActive]}>{letter==="ALL"?"සියල්ල · "+vocabularyEntries.length:letter+" · "+vocabularyEntries.filter(item=>matchesVocabLetter(item.word,letter)).length}</Text></TouchableOpacity>)}
    </ScrollView>
    {vocabularyLoading&&vocabularyEntries.length===0?<Text style={s.sub}>වචන සූදානම් කරමින්...</Text>:filteredVocabulary.length===0?<Text style={s.sub}>{showFavoritesOnly?"තවම සුරැකි වචන නැහැ. ☆ බොත්තම ඔබලා වචන සුරකින්න.":"මේ අකුරෙන් හෝ සෙවුමට ගැළපෙන වචන හමු වුණේ නැහැ."}</Text>:visibleVocabulary.map((item,i)=><View key={item.word+"-"+i} style={s.vocabEntry}>
     <View style={s.vocabEntryTop}><Text style={s.vocabWord}>{item.word}</Text><TouchableOpacity accessibilityRole="button" accessibilityLabel={activeFavoriteWords.includes(item.word)?"සුරැකි වචනවලින් ඉවත් කරන්න":"වචනය සුරකින්න"} onPress={()=>toggleFavorite(item.word)}><Text style={{fontSize:20,color:activeFavoriteWords.includes(item.word)?C.gold:C.muted}}>{activeFavoriteWords.includes(item.word)?"★":"☆"}</Text></TouchableOpacity><Text style={s.vocabSource}>{item.source}</Text></View>
     <Text style={s.sound}>සිංහල උච්චාරණය: {pronounceForCourse(language,item.word,item.reading)}</Text>
     <Text style={s.vocabMeaning}>{item.meaning}</Text>
     {!!item.example&&<View style={s.vocabExample}><Text style={s.vocabExampleText}>{item.example}</Text><Text style={s.sound}>උච්චාරණය: {item.exampleReading}</Text>{!!item.translation&&<Text style={s.sub}>තේරුම: {item.translation}</Text>}<TouchableOpacity accessibilityRole="button" accessibilityLabel="උදාහරණ වාක්‍යයේ හඬ අහන්න" onPress={()=>speak(item.example,language)}><Text style={s.link}>🔊 උදාහරණය අහන්න</Text></TouchableOpacity></View>}
     <TouchableOpacity accessibilityRole="button" accessibilityLabel={item.word+" හඬ අහන්න"} onPress={()=>speak(item.word,language)} style={s.vocabAudio}><Text style={s.link}>🔊 වචනය / වාක්‍යය අහන්න</Text></TouchableOpacity>
    </View>)}
    {filteredVocabulary.length>visibleVocabulary.length&&<TouchableOpacity accessibilityRole="button" onPress={()=>setVocabDisplayLimit(value=>value+60)} style={s.action}><Text style={s.actionText}>තව වචන 60ක් පෙන්වන්න · {filteredVocabulary.length-visibleVocabulary.length} ඉතිරියි</Text></TouchableOpacity>}
   </View>}
   {tab==="learn"&&<LearningJourney
     language={language} placementComplete={placementComplete} placementStep={placementStep}
     setPlacementStep={setPlacementStep} placementLevel={placementLevel} setPlacementLevel={setPlacementLevel}
     placementQuestions={placementQuestions} placementAnswers={placementAnswers} setPlacementAnswers={setPlacementAnswers}
     startFromZero={startFromZero} completePlacement={completePlacement}
     activeCourseLevel={activeCourseLevel} setActiveCourseLevel={setActiveCourseLevel}
     activeLessonIndex={activeLessonIndex} setActiveLessonIndex={setActiveLessonIndex}
     getCourseLesson={getCourseLesson} getCourseLessonCount={getCourseLessonCount}
     getListeningForLesson={getListeningForLesson} lesson={activeLesson} listening={currentLessonListening}
     answers={lessonAnswers} setAnswers={setLessonAnswers} checked={lessonChecked} setChecked={setLessonChecked}
     complete={currentLessonComplete} onComplete={advanceToNextLesson}
     speak={speak} pronounce={(text,authoredReading)=>pronounceForCourse(language,text,authoredReading)} colors={C}
     onOpenAlphabet={()=>openAlphabetGuide("learn")} onOpenVerb={()=>openVerbGuide("learn")}
     onOpenVocabulary={()=>{setVocabLevel(activeCourseLevel);setVocabDisplayLimit(60);setTab("vocabulary");}}
     onOpenSpeaking={()=>setTab("speak")} onOpenProgress={()=>setTab("progress")}
     onFullScreenChange={setLessonFullScreen}
    />}
   {false&&tab==="learn"&&!placementComplete&&<View style={s.panel}>
    <Text style={s.eyebrow}>BASANOVA · SMART LEVEL PLACEMENT</Text>
    <Text style={s.cardTitle}>🎯 ඔබට ගැළපෙන පාඩම් මට්ටම තෝරමු</Text>
    {placementStep==="choose"?<>
     <Text style={s.sub}>ඔබ දැනට දන්නා මට්ටම තෝරන්න. කෙටි පරීක්ෂණය සමත් වුණොත් ඒ මට්ටමේ පළමු පාඩමෙන් ආරම්භ කරමු. නැත්නම් ඊට පහළ මට්ටමෙන් පටන් ගන්න පුළුවන්.</Text>
     <View style={{flexDirection:"row",flexWrap:"wrap",gap:8}}>
      {["A1","A2","B1","B2","C1","C2"].map(level=><TouchableOpacity key={"placement-"+level} onPress={()=>setPlacementLevel(level)} style={[s.action,{minWidth:"29%",backgroundColor:placementLevel===level?C.teal:C.panel2,borderBottomColor:placementLevel===level?C.tealDark:C.line}]}><Text style={[s.actionText,placementLevel===level?{color:C.bg}:{color:C.white}]}>{level}</Text></TouchableOpacity>)}
     </View>
     <TouchableOpacity accessibilityRole="button" onPress={startFromZero} style={s.action}><Text style={s.actionText}>🌱 මම මුල සිට පටන් ගන්නවා · A1</Text></TouchableOpacity>
     <TouchableOpacity accessibilityRole="button" onPress={()=>{setPlacementAnswers({});setPlacementStep("test");}} style={[s.action,s.secondary]}><Text style={[s.actionText,{color:C.teal}]}>📝 {placementLevel} මට්ටමේ කෙටි පරීක්ෂණය කරන්න</Text></TouchableOpacity>
    </>:<>
     <Text style={s.sub}>{placementLevel} · {placementTestLesson?.title||"පරීක්ෂණ ප්‍රශ්න සූදානම් කරනවා"} · ප්‍රශ්න {placementQuestions.length}</Text>
     {placementQuestions.map((question,questionIndex)=><View key={"placement-question-"+questionIndex} style={s.quizCard}>
      <Text style={s.sub}>{questionIndex+1}. {question.prompt}</Text>
      {question.options.map((option,optionIndex)=><TouchableOpacity key={"placement-option-"+questionIndex+"-"+optionIndex} onPress={()=>setPlacementAnswers(value=>({...value,[questionIndex]:optionIndex}))} style={[s.quizOption,placementAnswers[questionIndex]===optionIndex&&s.quizSelected]}>
       <Text style={s.quizOptionText}>{String.fromCharCode(65+optionIndex)}. {option}</Text>
      </TouchableOpacity>)}
     </View>)}
     {placementQuestions.length===0&&<Text style={s.sub}>මෙම මට්ටම සඳහා පරීක්ෂණ ප්‍රශ්න නොමැත. ආපසු ගොස් A1 සිට ආරම්භ කරන්න.</Text>}
     <TouchableOpacity accessibilityRole="button" disabled={!placementQuestions.length||placementQuestions.some((_,i)=>placementAnswers[i]===undefined)} onPress={completePlacement} style={[s.action,(!placementQuestions.length||placementQuestions.some((_,i)=>placementAnswers[i]===undefined))&&{opacity:0.45}]}><Text style={s.actionText}>ප්‍රතිඵලය බලලා පාඩම් පටන් ගන්න →</Text></TouchableOpacity>
     <TouchableOpacity accessibilityRole="button" onPress={()=>{setPlacementStep("choose");setPlacementAnswers({});}} style={[s.action,s.secondary]}><Text style={[s.actionText,{color:C.teal}]}>← මට්ටම වෙනස් කරන්න</Text></TouchableOpacity>
    </>}
   </View>}
   {false&&tab==="learn"&&placementComplete&&<>
    <View style={s.panel}>
     <TouchableOpacity accessibilityRole="button" onPress={()=>setStudyGuideOpen(v=>!v)} style={{flexDirection:"row",alignItems:"center",justifyContent:"space-between"}}>
      <View style={{flex:1,paddingRight:10}}><Text style={s.eyebrow}>BASANOVA STUDY GUIDE</Text><Text style={s.cardTitle}>🧭 පාඩමෙන් පාඩමට ඉගෙනගන්න ක්‍රමය</Text><Text style={s.sub}>අලුතින් පටන් ගන්න කෙනෙකුටත් පහසුවෙන් අනුගමනය කළ හැකි පියවර</Text></View><Text style={s.cardTitle}>{studyGuideOpen?"⌃":"⌄"}</Text>
     </TouchableOpacity>
     {studyGuideOpen&&<>
      <View style={s.soundCard}>
       <Text style={s.lessonHeading}>📅 දිනකට විනාඩි 20–25ක සැලැස්ම</Text>
       {["මිනිත්තු 3ක් — පෙර පාඩමේ වචන නැවත මතක් කරන්න.","මිනිත්තු 7ක් — අලුත් වචන අහලා, සිංහල උච්චාරණය සහ තේරුම බලන්න.","මිනිත්තු 5ක් — ව්‍යාකරණය සහ උදාහරණ තේරුම් ගන්න.","මිනිත්තු 5ක් — සංවාදය අහලා, එක් එක් වාක්‍යය හඬින් නැවත කියන්න.","මිනිත්තු 5ක් — ප්‍රශ්නවලට පිළිතුරු දී වැරදුණු කොටස් නැවත කරන්න."].map((line,i)=><Text key={"daily-"+i} style={s.sub}>{i+1}. {line}</Text>)}
      </View>
      <Text style={s.lessonHeading}>✅ එක් පාඩමක් කරන නිවැරදි අනුපිළිවෙළ</Text>
      {["පාඩමේ අරමුණ කියවන්න — අද ඉගෙනගන්න දේ මුලින් දැනගන්න.","වචන අහන්න — 🔊 බොත්තම ඔබලා වචනය දෙවරක් අහන්න. පසුව නොබලා ඔබම කියන්න.","තේරුම බලන්න — සිංහල අර්ථය කියවා වචනයෙන් ඔබේම කෙටි වාක්‍යයක් හදන්න.","ව්‍යාකරණය තේරුම් ගන්න — නීතිය කටපාඩම් කිරීමට පෙර උදාහරණ 2–3ක් බලන්න.","සංවාදය පුහුණු කරන්න — පළමුව අහන්න, දෙවන වර කියවන්න, තුන්වන වර තිරය නොබලා කියන්න.","Listening සහ ප්‍රශ්න කරන්න — පිළිතුර තෝරලා පරීක්ෂා කරන්න. වැරදුණොත් හේතුව කියවා නැවත උත්සාහ කරන්න.","පාඩම අවසන් කරන්න — ප්‍රධාන වචන 5ක් සහ වාක්‍ය 3ක් නොබලා කියන්න පුළුවන් නම් ඊළඟ පාඩමට යන්න."].map((line,i)=><View key={"lesson-step-"+i} style={s.dialogueLine}><Text style={s.lessonSerbian}>{i+1}.</Text><Text style={[s.sub,{flex:1,marginTop:0}]}>{line}</Text></View>)}
      <View style={s.quizCard}>
       <Text style={s.lessonHeading}>🔁 මතකයේ තබාගන්න නැවත බලන කාලසටහන</Text>
       <Text style={s.sub}>එකම දවසේ නැවත බලන්න → ඊළඟ දවසේ → දින 3කට පසු → සතියකට පසු. අමතක වීම සාමාන්‍යයි; වැරදුණු වචන නැවත පුහුණු කරන්න.</Text>
       <Text style={s.sub}>💡 වේගයෙන් පාඩම් ගොඩක් අවසන් කරනවාට වඩා, දිනපතා ටිකක් කරලා වචන සැබෑ සංවාදයක භාවිත කළ හැකි වීම වැදගත්.</Text>
      </View>
     </>}
    </View>
    <View style={s.panel}><Text style={s.cardTitle}>📚 සාමාන්‍ය වචන / Slang & Bad Words</Text><Text style={s.sub}>අපහාසාත්මක වචන වෙනම ඉගෙනගන්න. ඒවායේ තේරුම දැනගැනීම සඳහා පමණයි; අන් අයට රිදවීමට භාවිත නොකරන්න.</Text><View style={{flexDirection:"row",gap:8}}><TouchableOpacity onPress={()=>setShowSlang(false)} style={[s.action,{flex:1,opacity:showSlang?0.65:1}]}><Text style={s.actionText}>සාමාන්‍ය පාඩම්</Text></TouchableOpacity><TouchableOpacity onPress={requestSlangAccess} style={[s.action,{flex:1,opacity:showSlang?1:0.65}]}><Text style={s.actionText}>Slang / Bad Words</Text></TouchableOpacity></View></View>
    {showSlang?(adultLanguageAccess?<><View style={s.panel}><Text style={s.eyebrow}>LANGUAGE IN CONTEXT · {language.toUpperCase()}</Text><Text style={s.cardTitle}>⚠️ Slang සහ අසභ්‍ය වචන</Text><Text style={s.sub}>මට්ටම: මෘදු = සැහැල්ලු, මධ්‍යම = අපහාසාත්මක විය හැක, තද = භාවිතයෙන් වළකින්න. උච්චාරණ සිංහලෙන් ආසන්නව පමණි.</Text>{SLANG_VOCAB[language].map((item,i)=><View key={item.word+"-"+i} style={s.lessonWord}><Text style={s.lessonSerbian}>{item.word}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {item.sound}</Text><Text style={s.sub}>තේරුම: {item.meaning}</Text><Text style={s.lessonExample}>{item.example}</Text><Text style={s.sound}>උදාහරණයේ තේරුම: {item.translation}</Text><Text style={s.sub}>භාවිතයේ තදබලකම: {item.level}</Text><Text style={s.sub}>සටහන: {item.note}</Text><TouchableOpacity onPress={()=>speak(item.word,language)}><Text style={s.link}>🔊 හඬ අහන්න</Text></TouchableOpacity></View>)}</View><TouchableOpacity accessibilityRole="button" onPress={()=>setShowSlang(false)} style={[s.action,s.secondary]}><Text style={[s.actionText,{color:C.teal}]}>18+ කොටසෙන් ඉවත් වන්න</Text></TouchableOpacity></>:<View style={s.panel}><Text style={s.eyebrow}>🔞 AGE-RESTRICTED LANGUAGE</Text><Text style={s.cardTitle}>18+ වයස් සීමා කළ භාෂා කොටස</Text><Text style={s.sub}>මෙම කොටසේ වැඩිහිටියන්ට පමණක් සුදුසු රළු slang සහ අසභ්‍ය වචන තිබිය හැක. වයස අවුරුදු 18ට අඩු නම් මෙයට ඇතුළු නොවී සාමාන්‍ය පාඩම් දිගටම කරන්න.</Text><Text style={s.sub}>වයස තහවුරු කරන විශ්වාසදායක ක්‍රමයක් නොමැති නිසා මේ කොටස දැනට lock කරලා තියෙනවා.</Text><TouchableOpacity accessibilityRole="button" onPress={()=>setShowSlang(false)} style={[s.action,s.secondary]}><Text style={[s.actionText,{color:C.teal}]}>නැහැ · සාමාන්‍ය පාඩම් වෙත ආපසු යන්න</Text></TouchableOpacity><Text style={s.sub}>මෙය ස්වයං ප්‍රකාශිත වයස් තහවුරු කිරීමක් පමණයි; සැබෑ අනන්‍යතා/වයස් සත්‍යාපනයක් නොවේ.</Text></View>):<>

   <View style={s.panel}>
     <Text style={s.cardTitle}>📚 පාඩම් මට්ටම තෝරන්න</Text>
     <Text style={s.sub}>එක් වරකට එක් CEFR මට්ටමක් පමණක් පූරණය වේ. මෙය දුරකථනයේ වේගය සහ මතක භාවිතය අඩු කරයි.</Text>
     <View style={{flexDirection:"row",flexWrap:"wrap",gap:8}}>
      {["A1","A2","B1","B2","C1","C2"].map(level=><TouchableOpacity key={level} accessibilityRole="button" accessibilityState={{selected:activeCourseLevel===level}} onPress={()=>{setShowCourseExtras(false);setActiveCourseLevel(level);setActiveLessonIndex(0);setExpandedLessonId(null);}} style={[s.action,{minWidth:"29%",backgroundColor:activeCourseLevel===level?C.teal:C.panel2,borderBottomColor:activeCourseLevel===level?C.tealDark:C.line}]}><Text style={[s.actionText,activeCourseLevel===level?{color:C.bg}:{color:C.white}]}>{level}</Text></TouchableOpacity>)}
     </View>
    </View>
    {placementResult&&<View style={s.note}><Text style={s.noteTitle}>{placementResult.fromZero?"A1 ආරම්භක මට්ටම තෝරාගත්තා":placementResult.passed?"✅ මට්ටම් පරීක්ෂණය සමත්!":"📘 තව පුහුණුව සඳහා පහළ මට්ටම තෝරාගත්තා"}</Text><Text style={s.sub}>{placementResult.total?("ලකුණු "+placementResult.score+"/"+placementResult.total+" · ආරම්භක මට්ටම "+placementResult.startLevel):"කිසිදු පරීක්ෂණයක් නොගෙන A1 සිට ආරම්භ කරයි."}</Text><TouchableOpacity onPress={()=>setPlacementResult(null)}><Text style={s.link}>හරි</Text></TouchableOpacity></View>}
    <Action secondary onPress={()=>openAlphabetGuide("learn")}>🔤 අකුරු සහ උච්චාරණය බලන්න</Action>
    <Action secondary onPress={()=>openVerbGuide("learn")}>🧩 මේ පාඩමේ ක්‍රියාපද යොදන හැටි බලන්න</Action>
    <LessonPager
     lesson={activeLesson}
     level={activeCourseLevel}
     lessonNumber={activeLessonIndex+1}
     totalLessons={getCourseLessonCount(language,activeCourseLevel)}
     listening={currentLessonListening}
     language={language}
     answers={lessonAnswers}
     setAnswers={setLessonAnswers}
     checked={lessonChecked}
     setChecked={setLessonChecked}
     complete={currentLessonComplete}
     onComplete={advanceToNextLesson}
     onOpenVerbGuide={()=>openVerbGuide("learn")}
     speak={speak}
     pronounce={(text,authoredReading)=>pronounceForCourse(language,text,authoredReading)}
     colors={C}
    />
    <TouchableOpacity accessibilityRole="button" onPress={()=>setShowCourseExtras(value=>!value)} style={[s.action,s.secondary]}><Text style={[s.actionText,{color:C.teal}]}>{showCourseExtras?"අමතර reference කොටස් වසන්න":"📚 අමතර reference / revision / exams පෙන්වන්න"}</Text></TouchableOpacity>
    {showCourseExtras&&<View style={{marginTop:12}}>
{activeCourseLevel==="A1"&&(
    <>
    {language==="Serbian"?<View style={s.panel}>
    <Text style={s.eyebrow}>SERBIAN · A1 · STRUCTURED LESSONS</Text>
    <Text style={s.cardTitle}>📘 A1 සැබෑ පාඩම්</Text>
    <Text style={s.sub}>වචන පමණක් නොව, ව්‍යාකරණය, උදාහරණ, සංවාද සහ කෙටි පරීක්ෂණ සමඟ පියවරෙන් පියවර ඉගෙනගන්න.</Text>
    {activeCourseLessons.map((lesson,li)=>{
     const isExpanded=expandedLessonId===lesson.id;
     const listening=SERBIAN_A1_LISTENING[activeLessonIndex]||buildVocabularyListening(lesson);
     const checkedCount=lesson.practice.filter((q,qi)=>lessonChecked[lesson.id+"-"+qi]).length+(listening&&lessonChecked[lesson.id+"-listen"]?1:0);
     return <View key={lesson.id} style={s.lessonCard}>
      <TouchableOpacity activeOpacity={0.8} onPress={()=>setExpandedLessonId(isExpanded?null:lesson.id)} style={{paddingVertical:4}}>
       <Text style={s.eyebrow}>LESSON {lesson.title.match(/(?:පාඩම|Lesson)\s*(\d+)/)?.[1]||activeLessonIndex+1} · A1 · {checkedCount}/{lesson.practice.length+(listening?1:0)} ප්‍රශ්න පරීක්ෂා කරලා</Text>
       <View style={{flexDirection:"row",alignItems:"center",justifyContent:"space-between"}}><View style={{flex:1,paddingRight:10}}><Text style={s.cardTitle}>{lesson.title}</Text><Text style={s.sub}>අරමුණ: {lesson.objective}</Text></View><Text style={s.cardTitle}>{isExpanded?"⌃":"⌄"}</Text></View>
       <Text style={s.link}>{isExpanded?"පාඩම හකුළන්න":"පාඩම විවෘත කරන්න · වචන, ව්‍යාකරණ, සංවාද සහ ප්‍රශ්න"}</Text>
      </TouchableOpacity>
      {isExpanded&&<View>

     <Text style={s.lessonHeading}>📚 නව වචන සහ වාක්‍ය</Text>
     {lesson.vocabulary.map(item=><View key={item.word} style={s.lessonWord}>
      <Text style={s.lessonSerbian}>{item.word}</Text>
      <Text style={s.sound}>සිංහලෙන්: {pronounceForCourse("Serbian",item.word,item.reading)}</Text>
      <Text style={s.sub}>{item.meaning}</Text>
      <Text style={s.lessonExample}>{item.example}</Text>
      <Text style={s.sound}>උදාහරණයේ සිංහල උච්චාරණය: {pronounceForCourse("Serbian",item.example,item.exampleReading)}</Text>
      <Text style={s.sub}>{item.translation}</Text>
      <View style={{flexDirection:"row",gap:10,flexWrap:"wrap"}}>
       <TouchableOpacity accessibilityRole="button" accessibilityLabel={item.word+" උච්චාරණය අහන්න"} onPress={()=>speak(item.word,"Serbian")}><Text style={s.link}>🔊 වචනය අහන්න</Text></TouchableOpacity>
       <TouchableOpacity accessibilityRole="button" accessibilityLabel="උදාහරණ වාක්‍යය අහන්න" onPress={()=>speak(item.example,"Serbian")}><Text style={s.link}>🔊 උදාහරණය අහන්න</Text></TouchableOpacity>
      </View>
     </View>)}
     <Text style={s.lessonHeading}>🧠 {lesson.grammarTitle}</Text>
     <Text style={s.sub}>{lesson.grammar}</Text>
     {(lesson.grammar.match(/[“"]([^”"]+)[”"]/g)||[]).map((quoted,qi)=>{const phrase=quoted.slice(1,-1);return /[A-Za-zČĆĐŠŽčćđšž]/.test(phrase)?<View key={lesson.id+"-grammar-audio-"+qi} style={s.dialogueLine}><View style={{flex:1}}><Text style={s.lessonSerbian}>{phrase}</Text><Text style={s.sound}>සිංහල අකුරෙන් උච්චාරණය: {pronounceForCourse("Serbian",phrase)}</Text></View><TouchableOpacity accessibilityRole="button" accessibilityLabel={phrase+" හඬ අහන්න"} onPress={()=>speak(phrase,"Serbian")}><Text style={s.link}>🔊</Text></TouchableOpacity></View>:null;})}
     {lesson.grammarTerms?.map(term=><View key={lesson.id+"-grammar-"+term.sr} style={s.example}>
      <Text style={s.lessonSerbian}>{term.sr}</Text>
      <Text style={s.sound}>සිංහල අකුරෙන්: {pronounceForCourse("Serbian",term.sr,term.reading)}</Text>
      <Text style={s.sub}>{term.si}</Text>
      <TouchableOpacity accessibilityRole="button" accessibilityLabel={term.sr+" හඬ අහන්න"} onPress={()=>speak(term.sr,"Serbian")}><Text style={s.link}>🔊 මේ වාක්‍ය කොටස අහන්න</Text></TouchableOpacity>
     </View>)}
     {lesson.examples.map(ex=><View key={ex.sr} style={s.example}>
      <Text style={s.lessonSerbian}>{ex.sr}</Text>
      <Text style={s.sound}>සිංහල අකුරෙන් උච්චාරණය: {pronounceForCourse("Serbian",ex.sr,ex.reading)}</Text>
      <Text style={s.sub}>{ex.si}</Text>
      <TouchableOpacity onPress={()=>speak(ex.sr,"Serbian")}><Text style={s.link}>▶ උදාහරණය අහන්න</Text></TouchableOpacity>
     </View>)}
     <Text style={s.lessonHeading}>🗣️ කෙටි සංවාදය</Text>
     {lesson.dialogue.map((line,i)=><View key={lesson.id+"-d-"+i} style={s.dialogueLine}>
      <View style={{flex:1}}>
       <Text style={s.lessonSerbian}>{line.sr}</Text>
       <Text style={s.sound}>සිංහල අකුරෙන් උච්චාරණය: {pronounceForCourse("Serbian",line.sr,line.reading)}</Text>
       <Text style={s.sub}>{line.si}</Text>
      </View>
      <TouchableOpacity onPress={()=>speak(line.sr,"Serbian")}><Text style={s.link}>🔊</Text></TouchableOpacity>
     </View>)}
     <Text style={s.lessonHeading}>✍️ දැනුම පරීක්ෂා කරමු</Text>
     {lesson.practice.map((q,qi)=>{
      const key=lesson.id+"-"+qi;
      const selected=lessonAnswers[key];
      const checked=lessonChecked[key];
      return <View key={key} style={s.quizCard}>
       <Text style={s.sub}>{qi+1}. {q.prompt}</Text>
       {q.options.map((option,oi)=><View key={option} style={{flexDirection:"row",alignItems:"center",gap:8}}>
        <TouchableOpacity disabled={!!checked} onPress={()=>setLessonAnswers(v=>({...v,[key]:oi}))} style={[s.quizOption,{flex:1},selected===oi&&s.quizSelected,checked&&oi===q.answer&&s.quizCorrect,checked&&selected===oi&&selected!==q.answer&&s.quizWrong]}>
         <View style={{flex:1}}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text>{/[A-Za-zČĆĐŠŽčćđšž]/.test(option)&&<Text style={s.sound}>සිංහල අකුරෙන් උච්චාරණය: {pronounceForCourse("Serbian",option)}</Text>}</View>
        </TouchableOpacity>
        {/[A-Za-zČĆĐŠŽčćđšž]/.test(option)&&<TouchableOpacity accessibilityRole="button" accessibilityLabel="පිළිතුරේ උච්චාරණය අහන්න" onPress={()=>speak(option,"Serbian")} style={{padding:8}}><Text style={s.link}>🔊</Text></TouchableOpacity>}
       </View>)}
       {checked?<><Text style={s.sub}>{selected===q.answer?"නිවැරදියි! ✓ ":"නැවත පුහුණු වෙමු. "}{q.explanation}</Text>{(q.explanation.match(/[“"]([^”"]+)[”"]/g)||[]).map((quoted,ei)=>{const phrase=quoted.slice(1,-1);return /[A-Za-zČĆĐŠŽčćđšž]/.test(phrase)?<View key={key+"-explain-audio-"+ei} style={s.dialogueLine}><Text style={[s.lessonSerbian,{flex:1}]}>{phrase}</Text><TouchableOpacity accessibilityRole="button" accessibilityLabel={phrase+" හඬ අහන්න"} onPress={()=>speak(phrase,"Serbian")}><Text style={s.link}>🔊</Text></TouchableOpacity></View>:null;})}{selected!==q.answer&&<TouchableOpacity onPress={()=>{setLessonAnswers(v=>({...v,[key]:undefined}));setLessonChecked(v=>({...v,[key]:false}));}} style={s.action}><Text style={s.actionText}>↻ නැවත උත්සාහ කරන්න</Text></TouchableOpacity>}</>:<TouchableOpacity disabled={selected===undefined} onPress={()=>setLessonChecked(v=>({...v,[key]:true}))} style={[s.action,selected===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text></TouchableOpacity>}
      </View>;
     })}
      </View>}
     </View>;
    })}
    <View style={s.quizCard}>
     <Text style={s.lessonHeading}>🎧 Serbian A1 · එක් එක් පාඩමේ සවන් දීම</Text>
     <Text style={s.sub}>දැනට ඇතුළත් කර ඇති පාඩම්වලින් Serbian හඬ අහලා නිවැරදි සිංහල අර්ථය තෝරන්න. අවශ්‍ය නම් වාක්‍යය සහ පිළිතුරු නැවත අහන්න.</Text>
     {activeCourseLessons.map((lesson,li)=>{
      const q=SERBIAN_A1_LISTENING[activeLessonIndex]||buildVocabularyListening(lesson);if(!q)return null;
      const key=lesson.id+"-listen";const selected=lessonAnswers[key];const checked=lessonChecked[key];
      return <View key={key} style={s.quizCard}>
       <Text style={s.eyebrow}>LESSON {activeLessonIndex+1} · {lesson.title}</Text>
       <Text style={s.sub}>{q.prompt}</Text>
       <TouchableOpacity onPress={()=>speak(q.audio,"Serbian")} style={s.action}><Text style={s.actionText}>🔊 Serbian වාක්‍යය නැවත අහන්න</Text></TouchableOpacity>
       {q.options.map((option,oi)=><View key={option} style={{flexDirection:"row",alignItems:"center",gap:7}}>
        <TouchableOpacity disabled={!!checked} onPress={()=>setLessonAnswers(v=>({...v,[key]:oi}))} style={[s.quizOption,{flex:1},selected===oi&&s.quizSelected,checked&&oi===q.answer&&s.quizCorrect,checked&&selected===oi&&selected!==q.answer&&s.quizWrong]}>
         <Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text>
         {checked&&<Text style={s.sound}>Serbian උච්චාරණය: {q.readings[oi]}</Text>}
        </TouchableOpacity>
        <TouchableOpacity accessibilityRole="button" accessibilityLabel="Serbian පිළිතුර අහන්න" onPress={()=>speak(option,"Serbian")} style={{padding:7}}><Text style={s.link}>🔊</Text></TouchableOpacity>
       </View>)}
       {checked?<><Text style={s.sub}>{selected===q.answer?"නිවැරදියි! ✓ ":"නැවත අහලා උත්සාහ කරමු. "}{q.meaning}</Text>{selected!==q.answer&&<TouchableOpacity onPress={()=>{setLessonAnswers(v=>({...v,[key]:undefined}));setLessonChecked(v=>({...v,[key]:false}));}} style={s.action}><Text style={s.actionText}>↻ නැවත උත්සාහ කරන්න</Text></TouchableOpacity>}</>:<TouchableOpacity disabled={selected===undefined} onPress={()=>setLessonChecked(v=>({...v,[key]:true}))} style={[s.action,selected===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text></TouchableOpacity>}
      </View>;
     })}
    </View>
    <View style={s.quizCard}>
     <Text style={s.lessonHeading}>🏆 Serbian A1 · සම්පූර්ණ කළ පාඩම්වල මිශ්‍ර නැවත පුහුණුව</Text>
     <Text style={s.sub}>සියලු පාඩම්වලින් තෝරාගත් වාක්‍ය අහන්න. සිංහල අකුරෙන් කියන විදිහ බලලා, නිවැරදි තේරුම තෝරන්න.</Text>
     {SERBIAN_A1_MIXED_REVISION.map((q,qi)=>{
      const key="serbian-a1-mixed-"+qi;const selected=lessonAnswers[key];const checked=lessonChecked[key];
      return <View key={key} style={s.quizCard}>
       <Text style={s.sub}>{qi+1}. හඬ අසා නිවැරදි අර්ථය තෝරන්න</Text>
       <Text style={s.lessonSerbian}>{q.audio}</Text>
       <Text style={s.sound}>සිංහල අකුරෙන් උච්චාරණය: {q.reading}</Text>
       <TouchableOpacity onPress={()=>speak(q.audio,"Serbian")} style={s.action}><Text style={s.actionText}>🔊 නැවත අහන්න</Text></TouchableOpacity>
       {q.options.map((option,oi)=><View key={option} style={{flexDirection:"row",alignItems:"center",gap:7}}>
        <TouchableOpacity disabled={!!checked} onPress={()=>setLessonAnswers(v=>({...v,[key]:oi}))} style={[s.quizOption,{flex:1},selected===oi&&s.quizSelected,checked&&oi===q.answer&&s.quizCorrect,checked&&selected===oi&&selected!==q.answer&&s.quizWrong]}>
         <Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={()=>speak(option,"Serbian")} style={{padding:7}}><Text style={s.link}>🔊</Text></TouchableOpacity>
       </View>)}
       {checked?<><Text style={s.sub}>{selected===q.answer?"නිවැරදියි! ✓ ":"නැවත පුහුණු වෙමු. "}{q.options[q.answer]}</Text>{selected!==q.answer&&<TouchableOpacity onPress={()=>{setLessonAnswers(v=>({...v,[key]:undefined}));setLessonChecked(v=>({...v,[key]:false}));}} style={s.action}><Text style={s.actionText}>↻ නැවත උත්සාහ කරන්න</Text></TouchableOpacity>}</>:<TouchableOpacity disabled={selected===undefined} onPress={()=>setLessonChecked(v=>({...v,[key]:true}))} style={[s.action,selected===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text></TouchableOpacity>}
      </View>;
     })}
     <Text style={s.sub}>මෙම listening සහ revision පිළිතුරු ඔබගේ දුරකථනයේ ස්වයංක්‍රීයව සුරැකේ.</Text>
    </View>
    </View>:<View style={s.panel}>
    <Text style={s.eyebrow}>ENGLISH · A1 · STRUCTURED LESSONS</Text>
    <Text style={s.cardTitle}>📘 English A1 සැබෑ පාඩම්</Text>
    <Text style={s.sub}>සෑම ඉංග්‍රීසි වචනයකටම සහ වාක්‍යයකටම සිංහල අකුරෙන් උච්චාරණය, සිංහල තේරුම සහ වෙනම හඬ පාලකය ඇතුළත්.</Text>
    {activeCourseLessons.map((lesson,li)=>{
     const listening=(lesson.listeningPractice?.readings?.length===lesson.listeningPractice?.options?.length)?lesson.listeningPractice:buildVocabularyListening(lesson);
     const isExpanded=expandedLessonId===lesson.id;
     const checkedCount=lesson.practice.filter((q,qi)=>lessonChecked[lesson.id+"-"+qi]).length+(listening&&lessonChecked[lesson.id+"-listen"]?1:0);
     return <View key={lesson.id} style={s.lessonCard}>
      <TouchableOpacity activeOpacity={0.8} onPress={()=>setExpandedLessonId(isExpanded?null:lesson.id)} style={{paddingVertical:4}}>
       <Text style={s.eyebrow}>LESSON {lesson.title.match(/(?:පාඩම|Lesson)\s*(\d+)/)?.[1]||activeLessonIndex+1} · A1 · {checkedCount}/{lesson.practice.length+(listening?1:0)} ප්‍රශ්න පරීක්ෂා කරලා</Text>
       <View style={{flexDirection:"row",alignItems:"center",justifyContent:"space-between"}}><View style={{flex:1,paddingRight:10}}><Text style={s.cardTitle}>{lesson.title}</Text><Text style={s.sub}>අරමුණ: {lesson.objective}</Text></View><Text style={s.cardTitle}>{isExpanded?"⌃":"⌄"}</Text></View>
       <Text style={s.link}>{isExpanded?"පාඩම හකුළන්න":"පාඩම විවෘත කරන්න · වචන, ව්‍යාකරණ, සංවාද සහ ප්‍රශ්න"}</Text>
      </TouchableOpacity>
      {isExpanded&&<View>
       <Text style={s.lessonHeading}>📚 නව වචන සහ වාක්‍ය</Text>
       {lesson.vocabulary.map(item=><View key={item.word} style={s.lessonWord}>
        <Text style={s.lessonSerbian}>{item.word}</Text><Text style={s.sound}>සිංහල අකුරෙන්: {pronounceForCourse("English",item.word,item.reading)}</Text><Text style={s.sub}>{item.meaning}</Text>
        <Text style={s.lessonExample}>{item.example}</Text><Text style={s.sound}>උදාහරණයේ උච්චාරණය: {pronounceForCourse("English",item.example,item.exampleReading)}</Text><Text style={s.sub}>{item.translation}</Text>
        <View style={{flexDirection:"row",gap:12,flexWrap:"wrap"}}><TouchableOpacity accessibilityRole="button" onPress={()=>speak(item.word,"English")}><Text style={s.link}>🔊 වචනය අහන්න</Text></TouchableOpacity><TouchableOpacity accessibilityRole="button" onPress={()=>speak(item.example,"English")}><Text style={s.link}>🔊 උදාහරණය අහන්න</Text></TouchableOpacity></View>
       </View>)}
       <Text style={s.lessonHeading}>🧠 {lesson.grammarTitle}</Text><Text style={s.sub}>{lesson.grammar}</Text>
       {lesson.grammarTerms.map(term=><View key={term.text} style={s.example}><Text style={s.lessonSerbian}>{term.text}</Text><Text style={s.sound}>සිංහල අකුරෙන්: {pronounceForCourse("English",term.text,term.reading)}</Text><Text style={s.sub}>{term.meaning}</Text><TouchableOpacity onPress={()=>speak(term.text,"English")}><Text style={s.link}>🔊 අහන්න</Text></TouchableOpacity></View>)}
       <Text style={s.lessonHeading}>💬 උදාහරණ</Text>
       {lesson.examples.map(ex=><View key={ex.text} style={s.example}><Text style={s.lessonSerbian}>{ex.text}</Text><Text style={s.sound}>සිංහල අකුරෙන්: {pronounceForCourse("English",ex.text,ex.reading)}</Text><Text style={s.sub}>{ex.meaning}</Text><TouchableOpacity onPress={()=>speak(ex.text,"English")}><Text style={s.link}>🔊 වාක්‍යය අහන්න</Text></TouchableOpacity></View>)}
       <Text style={s.lessonHeading}>🗣️ කෙටි සංවාදය</Text>
       {lesson.dialogue.map((line,i)=><View key={lesson.id+"-d-"+i} style={s.dialogueLine}><View style={{flex:1}}><Text style={s.lessonSerbian}>{line.text}</Text><Text style={s.sound}>සිංහල අකුරෙන්: {pronounceForCourse("English",line.text,line.reading)}</Text><Text style={s.sub}>{line.meaning}</Text></View><TouchableOpacity onPress={()=>speak(line.text,"English")}><Text style={s.link}>🔊</Text></TouchableOpacity></View>)}
       <Text style={s.lessonHeading}>✍️ දැනුම පරීක්ෂා කරමු</Text>
       {lesson.practice.map((q,qi)=>{const key=lesson.id+"-"+qi;const selected=lessonAnswers[key];const checked=lessonChecked[key];return <View key={key} style={s.quizCard}><Text style={s.sub}>{qi+1}. {q.prompt}</Text>{q.options.map((option,oi)=><View key={option} style={{flexDirection:"row",alignItems:"center",gap:8}}><TouchableOpacity disabled={!!checked} onPress={()=>setLessonAnswers(v=>({...v,[key]:oi}))} style={[s.quizOption,{flex:1},selected===oi&&s.quizSelected,checked&&oi===q.answer&&s.quizCorrect,checked&&selected===oi&&selected!==q.answer&&s.quizWrong]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity><TouchableOpacity onPress={()=>speak(option,"English")} style={{padding:8}}><Text style={s.link}>🔊</Text></TouchableOpacity></View>)}{checked?<><Text style={s.sub}>{selected===q.answer?"නිවැරදියි! ✓ ":"නැවත පුහුණු වෙමු. "}{q.explanation}</Text>{selected!==q.answer&&<TouchableOpacity onPress={()=>{setLessonAnswers(v=>({...v,[key]:undefined}));setLessonChecked(v=>({...v,[key]:false}));}} style={s.action}><Text style={s.actionText}>↻ නැවත උත්සාහ කරන්න</Text></TouchableOpacity>}</>:<TouchableOpacity disabled={selected===undefined} onPress={()=>setLessonChecked(v=>({...v,[key]:true}))} style={[s.action,selected===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text></TouchableOpacity>}</View>})}
       {listening&&<View style={s.quizCard}>
        <Text style={s.lessonHeading}>🎧 අසා හඳුනාගනිමු</Text>
        <Text style={s.sub}>{listening.prompt}</Text>
        <TouchableOpacity accessibilityRole="button" onPress={()=>speak(listening.audio,"English")} style={s.action}><Text style={s.actionText}>🔊 වාක්‍යය නැවත අහන්න</Text></TouchableOpacity>
        {listening.options.map((option,oi)=>{
         const key=lesson.id+"-listen";const selected=lessonAnswers[key];const checked=lessonChecked[key];
         return <TouchableOpacity key={option} disabled={!!checked} onPress={()=>setLessonAnswers(v=>({...v,[key]:oi}))} style={[s.quizOption,selected===oi&&s.quizSelected,checked&&oi===listening.answer&&s.quizCorrect,checked&&selected===oi&&selected!==listening.answer&&s.quizWrong]}>
          <Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text>
          {checked&&<Text style={s.sound}>ඉංග්‍රීසි උච්චාරණය: {listening.readings[oi]}</Text>}
         </TouchableOpacity>;
        })}
        {lessonChecked[lesson.id+"-listen"]?<><Text style={s.sub}>{lessonAnswers[lesson.id+"-listen"]===listening.answer?"නිවැරදියි! ✓ ":"නැවත අහලා උත්සාහ කරමු. "}{listening.meaning}</Text>{lessonAnswers[lesson.id+"-listen"]!==listening.answer&&<TouchableOpacity onPress={()=>{setLessonAnswers(v=>({...v,[lesson.id+"-listen"]:undefined}));setLessonChecked(v=>({...v,[lesson.id+"-listen"]:false}));}} style={s.action}><Text style={s.actionText}>↻ නැවත උත්සාහ කරන්න</Text></TouchableOpacity>}</>:<TouchableOpacity disabled={lessonAnswers[lesson.id+"-listen"]===undefined} onPress={()=>setLessonChecked(v=>({...v,[lesson.id+"-listen"]:true}))} style={[s.action,lessonAnswers[lesson.id+"-listen"]===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text></TouchableOpacity>}
       </View>}
      </View>}
     </View>;
    })}
    <View style={s.quizCard}>
     <Text style={s.lessonHeading}>🏆 English A1 · සම්පූර්ණ කළ පාඩම්වල මිශ්‍ර නැවත පුහුණුව</Text>
     <Text style={s.sub}>A1 පාඩම්වලින් තෝරාගත් වාක්‍යවල මිශ්‍ර පුහුණුව. ඉංග්‍රීසි වාක්‍යය අහලා නිවැරදි සිංහල තේරුම තෝරන්න.</Text>
     {[
      {audio:"Good morning. My name is Anna.",reading:"ගුඩ් මෝර්නිං. මයි නේම් ඉස් ඇනා.",answer:0,options:["සුබ උදෑසනක්. මගේ නම ආනා.","සුබ රාත්‍රියක්. මම හොඳින්.","මට කෝපි එකක් ඕනේ."]},
      {audio:"I am fine, thank you.",reading:"අයි ඇම් ෆයින්, තෑන්ක් යූ.",answer:1,options:["මට උදව් කරන්න පුළුවන්ද?","මම හොඳින්, ස්තුතියි.","මගේ වැඩ මුරය අටට පටන් ගන්නවා."]},
      {audio:"What time is it?",reading:"වොට් ටයිම් ඉස් ඉට්?",answer:2,options:["මේකේ මිල කීයද?","ඔබට කොහොමද?","දැන් වෙලාව කීයද?"]},
      {audio:"How much is this?",reading:"හවු මච් ඉස් දිස්?",answer:0,options:["මේකේ මිල කීයද?","දුම්රිය ස්ථානය කොහෙද?","මට වතුර එකක් ඕනේ."]},
      {audio:"Turn left at the station.",reading:"ටර්න් ලෙෆ්ට් ඇට් ද ස්ටේෂන්.",answer:1,options:["දුම්රිය ස්ථානයේදී දකුණට හැරෙන්න.","දුම්රිය ස්ථානයේදී වමට හැරෙන්න.","කෙළින්ම ගෙදර යන්න."]},
      {audio:"Can you help me?",reading:"කැන් යූ හෙල්ප් මී?",answer:2,options:["මම මෙතැනට අලුත්.","මට තේරෙන්නේ නැහැ.","ඔබට මට උදව් කරන්න පුළුවන්ද?"]},
      {audio:"Is breakfast included?",reading:"ඉස් බ්‍රෙක්ෆස්ට් ඉන්ක්ලූඩිඩ්?",answer:1,options:["කාමරයේ යතුර කොහෙද?","උදෑසන ආහාරය ඇතුළත්ද?","එක් රාත්‍රියකට කීයද?"]}
      ,{audio:"The meeting is tomorrow at ten.",reading:"ද මීටින් ඉස් ටුමාරෝ ඇට් ටෙන්.",answer:1,options:["හමුවීම අද දහයට.","හමුවීම හෙට දහයට.","හමුවීම ඊයේ දහයට."]}
      ,{audio:"I work from nine to five.",reading:"අයි වර්ක් ෆ්‍රම් නයින් ටු ෆයිව්.",answer:0,options:["මම නවයේ සිට පහ දක්වා වැඩ කරනවා.","මම හතට නැගිටිනවා.","මම සවස විවේක ගන්නවා."]}

      ,{audio:"One ticket to Belgrade, please.",reading:"වන් ටික්ට් ටු බෙල්ග්‍රේඩ්, ප්ලීස්.",answer:0,options:["බෙල්ග්‍රේඩ් දක්වා ටිකට් එකක් දෙන්න, කරුණාකර.","වේදිකාව කොහෙද?","දුම්රිය ප්‍රමාදයි."]}
      ,{audio:"The book is on the table.",reading:"ද බුක් ඉස් ඔන් ද ටේබල්.",answer:1,options:["පොත කාමරයේ තියෙනවා.","පොත මේසය මත තියෙනවා.","පොත පුටුව යට තියෙනවා."]}
      ,{audio:"Sunday is my day off.",reading:"සන්ඩේ ඉස් මයි ඩේ ඕෆ්.",answer:2,options:["මම ඉරිදා උදේ වැඩ කරනවා.","ඉරිදා මගේ වැඩ මුරයයි.","ඉරිදා මගේ නිවාඩු දිනයයි."]}
      ,{audio:"I eat eggs and bread for breakfast.",reading:"අයි ඊට් එග්ස් ඇන්ඩ් බ්‍රෙඩ් ෆෝර් බ්‍රෙක්ෆස්ට්.",answer:1,options:["මම රාත්‍රී ආහාරයට සුප් බොනවා.","උදෑසනට මම බිත්තර සහ පාන් කනවා.","මම එළවළු මිලදී ගන්නවා."]}
      ,{audio:"I like to cook.",reading:"අයි ලයික් ටු කුක්.",answer:0,options:["මම උයන්න කැමතියි.","මම කෑම කන්නේ නැහැ.","මම වැඩට යනවා."]}
      ,{audio:"What is the weather like today?",reading:"වොට් ඉස් ද වෙදර් ලයික් ටුඩේ?",answer:2,options:["අද වෙලාව කීයද?","හෙට මොනවාද උයන්නේ?","අද කාලගුණය කොහොමද?"]}
      ,{audio:"Take an umbrella. It is raining.",reading:"ටේක් ඇන් අම්බ්‍රෙලා. ඉට් ඉස් රේනින්.",answer:1,options:["ජැකට්ටුවක් ගලවන්න. අව්වයි.","කුඩයක් රැගෙන යන්න. වැස්ස වැටෙනවා.","සපත්තු මිලදී ගන්න."]}
      ,{audio:"There are two rooms in my apartment.",reading:"දෙයාර් ආ ටූ රූම්ස් ඉන් මයි අපාර්ට්මන්ට්.",answer:0,options:["මගේ මහල් නිවාසයේ කාමර දෙකක් තියෙනවා.","මගේ නිවසේ පුටු දෙකක් තියෙනවා.","මගේ කාමරය කුඩායි."]}
      ,{audio:"My sister is a teacher.",reading:"මයි සිස්ටර් ඉස් අ ටීචර්.",answer:2,options:["මගේ සහෝදරයා රියදුරෙක්.","මගේ මව ගෙදර ඉන්නවා.","මගේ සහෝදරිය ගුරුවරියක්."]}
      ,{audio:"I am paying by card.",reading:"අයි ඇම් පේයිං බයි කාඩ්.",answer:0,options:["මම කාඩ්පතෙන් ගෙවනවා.","මට බෑගයක් ඕනේ.","මුළු එකතුව කීයද?"]}
      ,{audio:"It is not far.",reading:"ඉට් ඉස් නොට් ෆාර්.",answer:1,options:["එය ඉතා දුරයි.","එය දුර නැහැ.","වමට හැරෙන්න."]}
      ,{audio:"The floor is slippery.",reading:"දි ෆ්ලෝර් ඉස් ස්ලිපරි.",answer:2,options:["බිම වියළියි.","දොර වහන්න.","බිම ලිස්සන සුළුයි."]}

     ].map((q,qi)=>{
      const key="english-a1-mixed-"+qi;const selected=lessonAnswers[key];const checked=lessonChecked[key];
      return <View key={key} style={s.quizCard}>
       <Text style={s.sub}>{qi+1}. හඬ අසා නිවැරදි තේරුම තෝරන්න</Text>
       <Text style={s.lessonSerbian}>{q.audio}</Text>
       <Text style={s.sound}>සිංහල අකුරෙන්: {q.reading}</Text>
       <TouchableOpacity onPress={()=>speak(q.audio,"English")} style={s.action}><Text style={s.actionText}>🔊 නැවත අහන්න</Text></TouchableOpacity>
       {q.options.map((option,oi)=><TouchableOpacity key={option} disabled={!!checked} onPress={()=>setLessonAnswers(v=>({...v,[key]:oi}))} style={[s.quizOption,selected===oi&&s.quizSelected,checked&&oi===q.answer&&s.quizCorrect,checked&&selected===oi&&selected!==q.answer&&s.quizWrong]}>
        <Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text>
       </TouchableOpacity>)}
       {checked?<><Text style={s.sub}>{selected===q.answer?"නිවැරදියි! ✓ ":"නැවත පුහුණු වෙමු. "}{q.options[q.answer]}</Text>{selected!==q.answer&&<TouchableOpacity onPress={()=>{setLessonAnswers(v=>({...v,[key]:undefined}));setLessonChecked(v=>({...v,[key]:false}));}} style={s.action}><Text style={s.actionText}>↻ නැවත උත්සාහ කරන්න</Text></TouchableOpacity>}</>:<TouchableOpacity disabled={selected===undefined} onPress={()=>setLessonChecked(v=>({...v,[key]:true}))} style={[s.action,selected===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text></TouchableOpacity>}
      </View>;
     })}
     <Text style={s.sub}>මෙම ප්‍රශ්නවල පිළිතුරු සහ ප්‍රගතිය ඔබගේ දුරකථනයේ ස්වයංක්‍රීයව සුරැකේ.</Text>
    </View>
   </View>}
   <View style={s.quizCard}>
    <Text style={s.lessonHeading}>🏆 {language} A1 · අවසාන පරීක්ෂණය</Text>
    <Text style={s.sub}>ප්‍රශ්න 20යි. එක් ප්‍රශ්නයකට ලකුණු 1යි. හඬ අසා සිංහල තේරුම තෝරන්න. 70% හෝ ඊට වැඩි ලකුණු ලබාගැනීම ඉලක්කයයි. කථන කොටස සඳහා අවසානයේ ඔබම හඬින් පිළිතුරු පුහුණු කරන්න; යෙදුම තවම කථනය ස්වයංක්‍රීයව ලකුණු කරන්නේ නැහැ.</Text>
    {(()=>{const exam=language==="Serbian"?SERBIAN_A1_FINAL_EXAM:ENGLISH_A1_FINAL_EXAM;const prefix=language.toLowerCase()+"-a1-final-";const done=exam.filter((q)=>lessonChecked[q.id]).length;const score=exam.filter(q=>lessonChecked[q.id]&&lessonAnswers[q.id]===q.answer).length;return <View>
     <Text style={s.sound}>සම්පූර්ණ කරලා: {done}/{exam.length} · ලකුණු: {score}/{exam.length}{done===exam.length?" · "+Math.round(score/exam.length*100)+"%":""}</Text>
     {exam.map((q,qi)=>{const selected=lessonAnswers[q.id];const checked=lessonChecked[q.id];return <View key={q.id} style={s.quizCard}>
      <Text style={s.sub}>{q.prompt}</Text><Text style={s.lessonSerbian}>{q.audio}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {q.reading}</Text>
      <TouchableOpacity onPress={()=>speak(q.audio,language)} style={s.action}><Text style={s.actionText}>🔊 හඬ නැවත අහන්න</Text></TouchableOpacity>
      {q.options.map((option,oi)=><TouchableOpacity key={q.id+"-"+oi} disabled={!!checked} onPress={()=>setLessonAnswers(v=>({...v,[q.id]:oi}))} style={[s.quizOption,selected===oi&&s.quizSelected,checked&&oi===q.answer&&s.quizCorrect,checked&&selected===oi&&selected!==q.answer&&s.quizWrong]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}
      {checked?<Text style={s.sub}>{selected===q.answer?"නිවැරදියි! ✓":"නිවැරදි පිළිතුර: "+q.options[q.answer]}</Text>:<TouchableOpacity disabled={selected===undefined} onPress={()=>setLessonChecked(v=>({...v,[q.id]:true}))} style={[s.action,selected===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර තහවුරු කරන්න</Text></TouchableOpacity>}
     </View>})}
     {done===exam.length&&<View style={s.example}><Text style={s.cardTitle}>{score>=14?"🎉 A1 පරීක්ෂණය සමත්!":"📘 තව පුහුණුව අවශ්‍යයි"}</Text><Text style={s.sub}>ඔබේ ප්‍රතිඵලය {score}/20 ({Math.round(score/20*100)}%). {score>=14?"හොඳ වැඩක්! දැන් කථන පුහුණුව කරන්න.":"වැරදුණු පාඩම් නැවත බලලා පරීක්ෂණය නැවත කරන්න."}</Text><Text style={s.lessonHeading}>🗣️ කථන ස්වයං පුහුණුව</Text><Text style={s.sub}>1. ඔබේ නම සහ ඔබ ජීවත් වන නගරය කියන්න.</Text><Text style={s.sub}>2. ඔබේ දෛනික වැඩ සහ වේලාවන් ගැන වාක්‍ය 3ක් කියන්න.</Text><Text style={s.sub}>3. කඩයකදී භාණ්ඩයක් ඉල්ලා මිල අසන්න.</Text><Text style={s.sub}>4. නැවතුම්පොළක් හෝ වෛද්‍යවරයෙක් ගැන උදව් ඉල්ලන්න.</Text><Text style={s.sub}>මෙම කථන කොටස ඔබම පුහුණු කරගන්න; ස්වයංක්‍රීය කථන ලකුණු කිරීම තවම නැහැ.</Text></View>}
     <TouchableOpacity onPress={()=>{setLessonAnswers(v=>{const n={...v};exam.forEach(q=>delete n[q.id]);return n;});setLessonChecked(v=>{const n={...v};exam.forEach(q=>delete n[q.id]);return n;});}} style={[s.action,{marginTop:12}]}><Text style={s.actionText}>↻ අවසාන පරීක්ෂණය නැවත ආරම්භ කරන්න</Text></TouchableOpacity>
    </View>})()}
   </View>
   </>)}
    {activeCourseLevel==="A2"&&(<>
    <View style={s.panel}>
    <Text style={s.eyebrow}>A2 · NEXT LEVEL</Text>
    <Text style={s.cardTitle}>🚀 A2 · ඊළඟ මට්ටම</Text>
    <Text style={s.sub}>A1 අවසන් කළ පසු ඉගෙනගන්න පුළුවන් A2 පාඩම්. දෛනික පුරුදු, නිවස, සෞඛ්‍යය, වැඩ මුර සහ අතීත සිදුවීම් ගැන වැඩි විස්තර සහිතව කතා කරන්න.</Text>
    {activeCourseLessons.map((lesson,li)=>{
     const expanded=expandedLessonId===lesson.id;
     const checkedCount=lesson.practice.filter((q,qi)=>lessonChecked[lesson.id+"-"+qi]).length+(lesson.listeningPractice&&lessonChecked[lesson.id+"-listen"]?1:0);
     return <View key={lesson.id} style={s.lessonCard}>
      <TouchableOpacity activeOpacity={0.8} onPress={()=>setExpandedLessonId(expanded?null:lesson.id)} style={{paddingVertical:4}}>
       <Text style={s.eyebrow}>A2 · LESSON {activeLessonIndex+1} · {checkedCount}/{lesson.practice.length+1} පරීක්ෂා කරලා</Text>
       <View style={{flexDirection:"row",alignItems:"center",justifyContent:"space-between"}}><View style={{flex:1,paddingRight:10}}><Text style={s.cardTitle}>{lesson.title}</Text><Text style={s.sub}>අරමුණ: {lesson.objective}</Text></View><Text style={s.cardTitle}>{expanded?"⌃":"⌄"}</Text></View>
       <Text style={s.link}>{expanded?"පාඩම හකුළන්න":"පාඩම විවෘත කරන්න · වචන, ව්‍යාකරණ සහ සංවාද"}</Text>
      </TouchableOpacity>
      {expanded&&<View>
       <Text style={s.lessonHeading}>📚 නව වචන</Text>
       {lesson.vocabulary.map(item=><View key={item.word} style={s.lessonWord}>
        <Text style={s.lessonSerbian}>{item.word}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {item.reading}</Text><Text style={s.sub}>{item.meaning}</Text>
        <TouchableOpacity onPress={()=>speak(item.word,language)}><Text style={s.link}>🔊 හඬ අහන්න</Text></TouchableOpacity>
       </View>)}
       <Text style={s.lessonHeading}>🧠 {lesson.grammarTitle}</Text><Text style={s.sub}>{lesson.grammar}</Text>
       <Text style={s.lessonHeading}>💬 උදාහරණ</Text>
       {lesson.examples.map((line,i)=>{const phrase=line.sr||line.text;return <View key={lesson.id+"-ex-"+i} style={s.dialogueLine}><View style={{flex:1}}><Text style={s.lessonSerbian}>{phrase}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {pronounceForCourse(language,phrase,line.reading)}</Text><Text style={s.sub}>{line.si||line.meaning}</Text></View><TouchableOpacity onPress={()=>speak(phrase,language)}><Text style={s.link}>🔊</Text></TouchableOpacity></View>})}
       <Text style={s.lessonHeading}>🗣️ සංවාදය</Text>
       {lesson.dialogue.map((line,i)=>{const phrase=line.sr||line.text;return <View key={lesson.id+"-d-"+i} style={s.dialogueLine}><View style={{flex:1}}><Text style={s.lessonSerbian}>{phrase}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {pronounceForCourse(language,phrase,line.reading)}</Text><Text style={s.sub}>{line.si||line.meaning}</Text></View><TouchableOpacity onPress={()=>speak(phrase,language)}><Text style={s.link}>🔊</Text></TouchableOpacity></View>})}
       {lesson.listeningPractice&&<View style={s.quizCard}><Text style={s.lessonHeading}>🎧 සවන් දීම</Text><Text style={s.sub}>{lesson.listeningPractice.prompt}</Text><Text style={s.sound}>උච්චාරණය: {pronounceForCourse(language,lesson.listeningPractice.audio,lesson.listeningPractice.reading)}</Text><TouchableOpacity onPress={()=>speak(lesson.listeningPractice.audio,language)} style={s.action}><Text style={s.actionText}>🔊 නැවත අහන්න</Text></TouchableOpacity>
        {lesson.listeningPractice.options.map((option,oi)=><TouchableOpacity key={option} disabled={!!lessonChecked[lesson.id+"-listen"]} onPress={()=>setLessonAnswers(v=>({...v,[lesson.id+"-listen"]:oi}))} style={[s.quizOption,lessonAnswers[lesson.id+"-listen"]===oi&&s.quizSelected,lessonChecked[lesson.id+"-listen"]&&oi===lesson.listeningPractice.answer&&s.quizCorrect]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}
        {lessonChecked[lesson.id+"-listen"]?<><Text style={s.sub}>{lessonAnswers[lesson.id+"-listen"]===lesson.listeningPractice.answer?"නිවැරදියි! ✓":"නිවැරදි පිළිතුර: "+lesson.listeningPractice.options[lesson.listeningPractice.answer]}</Text>{lessonAnswers[lesson.id+"-listen"]!==lesson.listeningPractice.answer&&<TouchableOpacity onPress={()=>{setLessonAnswers(v=>({...v,[lesson.id+"-listen"]:undefined}));setLessonChecked(v=>({...v,[lesson.id+"-listen"]:false}));}} style={s.action}><Text style={s.actionText}>↻ නැවත උත්සාහ කරන්න</Text></TouchableOpacity>}</>:<TouchableOpacity disabled={lessonAnswers[lesson.id+"-listen"]===undefined} onPress={()=>setLessonChecked(v=>({...v,[lesson.id+"-listen"]:true}))} style={[s.action,lessonAnswers[lesson.id+"-listen"]===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text></TouchableOpacity>}
       </View>}
       <Text style={s.lessonHeading}>✍️ පුහුණු ප්‍රශ්න</Text>
       {lesson.practice.map((q,qi)=>{const key=lesson.id+"-"+qi,selected=lessonAnswers[key],checked=lessonChecked[key];return <View key={key} style={s.quizCard}><Text style={s.sub}>{qi+1}. {q.prompt}</Text>{q.options.map((option,oi)=><TouchableOpacity key={option} disabled={!!checked} onPress={()=>setLessonAnswers(v=>({...v,[key]:oi}))} style={[s.quizOption,selected===oi&&s.quizSelected,checked&&oi===q.answer&&s.quizCorrect,checked&&selected===oi&&selected!==q.answer&&s.quizWrong]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}{checked?<><Text style={s.sub}>{selected===q.answer?"නිවැරදියි! ✓ ":"නැවත පුහුණු වෙමු. "}{q.explanation}</Text>{selected!==q.answer&&<TouchableOpacity onPress={()=>{setLessonAnswers(v=>({...v,[key]:undefined}));setLessonChecked(v=>({...v,[key]:false}));}} style={s.action}><Text style={s.actionText}>↻ නැවත උත්සාහ කරන්න</Text></TouchableOpacity>}</>:<TouchableOpacity disabled={selected===undefined} onPress={()=>setLessonChecked(v=>({...v,[key]:true}))} style={[s.action,selected===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text></TouchableOpacity>}</View>})}
      </View>}
     </View>
    })}
    <View style={s.quizCard}>
     <Text style={s.lessonHeading}>🔁 A2 · පාඩම් 50ම මිශ්‍ර නැවත පුහුණුව</Text>
     <Text style={s.sub}>A2 පාඩම්වල වචන සහ සවන් දීමේ අභ්‍යාස එකට නැවත බලන්න.</Text>
     {(language==="Serbian"?a2Assessments.SERBIAN_A2_MIXED_REVISION:a2Assessments.ENGLISH_A2_MIXED_REVISION).map((q,qi)=>{const key="a2-revision-"+language+"-"+qi,selected=lessonAnswers[key],checked=lessonChecked[key];return <View key={q.id} style={s.quizCard}><Text style={s.eyebrow}>{qi+1}/10 · {q.type==="listening"?"🎧 LISTENING":"📚 VOCABULARY"}</Text><Text style={s.sub}>{q.prompt}</Text>{q.audio?<><Text style={s.lessonSerbian}>{q.audio}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {q.reading}</Text><TouchableOpacity onPress={()=>speak(q.audio,language)}><Text style={s.link}>🔊 නැවත අහන්න</Text></TouchableOpacity></>:<><Text style={s.lessonSerbian}>{q.word}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {q.wordReading}</Text><TouchableOpacity onPress={()=>speak(q.word,language)}><Text style={s.link}>🔊 වචනය අහන්න</Text></TouchableOpacity></>}{q.options.map((option,oi)=><TouchableOpacity key={q.id+"-"+oi} disabled={!!checked} onPress={()=>setLessonAnswers(v=>({...v,[key]:oi}))} style={[s.quizOption,selected===oi&&s.quizSelected,checked&&oi===q.answer&&s.quizCorrect,checked&&selected===oi&&selected!==q.answer&&s.quizWrong]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}{checked?<><Text style={s.sub}>{selected===q.answer?"නිවැරදියි! ✓ ":"නැවත පුහුණු වෙමු. "}{q.explanation}</Text>{selected!==q.answer&&<TouchableOpacity onPress={()=>{setLessonAnswers(v=>({...v,[key]:undefined}));setLessonChecked(v=>({...v,[key]:false}));}} style={s.action}><Text style={s.actionText}>↻ නැවත උත්සාහ කරන්න</Text></TouchableOpacity>}</>:<TouchableOpacity disabled={selected===undefined} onPress={()=>setLessonChecked(v=>({...v,[key]:true}))} style={[s.action,selected===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text></TouchableOpacity>}</View>})}
    </View>
    <View style={s.quizCard}>
     <Text style={s.lessonHeading}>🏆 A2 · අවසාන පරීක්ෂණය</Text>
     <Text style={s.sub}>ප්‍රශ්න 20ක්: වචන 14ක් සහ සවන් දීමේ ප්‍රශ්න 6ක්. 70% හෝ ඊට වැඩි ලකුණු ඉලක්ක කරගන්න.</Text>
     {(language==="Serbian"?a2Assessments.SERBIAN_A2_FINAL_EXAM:a2Assessments.ENGLISH_A2_FINAL_EXAM).map((q,qi)=>{const key="a2-final-"+language+"-"+qi,selected=lessonAnswers[key];return <View key={q.id} style={s.quizCard}><Text style={s.eyebrow}>{qi+1}/20 · {q.type==="listening"?"🎧 LISTENING":"📚 VOCABULARY"}</Text><Text style={s.sub}>{q.prompt}</Text>{q.audio?<><Text style={s.lessonSerbian}>{q.audio}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {q.reading}</Text><TouchableOpacity onPress={()=>speak(q.audio,language)} style={s.action}><Text style={s.actionText}>🔊 නැවත අහන්න</Text></TouchableOpacity></>:<><Text style={s.lessonSerbian}>{q.word}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {q.wordReading}</Text><TouchableOpacity onPress={()=>speak(q.word,language)}><Text style={s.link}>🔊 වචනය අහන්න</Text></TouchableOpacity></>}{q.options.map((option,oi)=><TouchableOpacity key={q.id+"-"+oi} disabled={a2ExamSubmitted} onPress={()=>setLessonAnswers(v=>({...v,[key]:oi}))} style={[s.quizOption,selected===oi&&s.quizSelected,a2ExamSubmitted&&oi===q.answer&&s.quizCorrect,a2ExamSubmitted&&selected===oi&&selected!==q.answer&&s.quizWrong]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}{a2ExamSubmitted&&<Text style={s.sub}>{selected===q.answer?"නිවැරදියි! ✓ ":"නිවැරදි පිළිතුර: "}{q.explanation}</Text>}</View>})}
     {a2ExamSubmitted?<><Text style={s.cardTitle}>ලකුණු: {(language==="Serbian"?a2Assessments.SERBIAN_A2_FINAL_EXAM:a2Assessments.ENGLISH_A2_FINAL_EXAM).filter((q,qi)=>lessonAnswers["a2-final-"+language+"-"+qi]===q.answer).length}/20 · {Math.round((language==="Serbian"?a2Assessments.SERBIAN_A2_FINAL_EXAM:a2Assessments.ENGLISH_A2_FINAL_EXAM).filter((q,qi)=>lessonAnswers["a2-final-"+language+"-"+qi]===q.answer).length/20*100)}%</Text><Text style={s.sub}>{(language==="Serbian"?a2Assessments.SERBIAN_A2_FINAL_EXAM:a2Assessments.ENGLISH_A2_FINAL_EXAM).filter((q,qi)=>lessonAnswers["a2-final-"+language+"-"+qi]===q.answer).length>=14?"🎉 70% සීමාව සමත්!":"තව පුහුණු වී නැවත උත්සාහ කරන්න."}</Text><TouchableOpacity onPress={()=>{setLessonAnswers(v=>{const n={...v};for(let i=0;i<20;i++)delete n["a2-final-"+language+"-"+i];return n;});setA2ExamSubmitted(false);}} style={s.action}><Text style={s.actionText}>🔄 නැවත පරීක්ෂණය කරන්න</Text></TouchableOpacity></>:<TouchableOpacity onPress={()=>setA2ExamSubmitted(true)} disabled={(language==="Serbian"?a2Assessments.SERBIAN_A2_FINAL_EXAM:a2Assessments.ENGLISH_A2_FINAL_EXAM).some((q,qi)=>lessonAnswers["a2-final-"+language+"-"+qi]===undefined)} style={[s.action,(language==="Serbian"?a2Assessments.SERBIAN_A2_FINAL_EXAM:a2Assessments.ENGLISH_A2_FINAL_EXAM).some((q,qi)=>lessonAnswers["a2-final-"+language+"-"+qi]===undefined)&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුරු සියල්ල පරීක්ෂා කරන්න</Text></TouchableOpacity>}
    </View>
   </View>
   </>)}
    {activeCourseLevel==="B1"&&(<>
    <View style={s.panel}>
    <Text style={s.eyebrow}>B1 · NEXT LEVEL</Text>
    <Text style={s.cardTitle}>🚀 B1 · ඊළඟ මට්ටම</Text>
    <Text style={s.sub}>A2 අවසන් කළ පසු ඉගෙනගන්න පුළුවන් B1 පාඩම්. අත්දැකීම්, අදහස්, වැඩබිමේ ගැටලු, වාර්තා, නිල ඉල්ලීම් සහ ව්‍යාපෘති ගැන වඩා ස්වාධීනව සන්නිවේදනය කරන්න.</Text>
    {activeCourseLessons.map((lesson,li)=>{
     const expanded=expandedLessonId===lesson.id;
     const checkedCount=lesson.practice.filter((q,qi)=>lessonChecked[lesson.id+"-"+qi]).length+(lesson.listeningPractice&&lessonChecked[lesson.id+"-listen"]?1:0);
     return <View key={lesson.id} style={s.lessonCard}>
      <TouchableOpacity activeOpacity={0.8} onPress={()=>setExpandedLessonId(expanded?null:lesson.id)} style={{paddingVertical:4}}>
       <Text style={s.eyebrow}>B1 · LESSON {activeLessonIndex+1} · {checkedCount}/{lesson.practice.length+1} පරීක්ෂා කරලා</Text>
       <View style={{flexDirection:"row",alignItems:"center",justifyContent:"space-between"}}><View style={{flex:1,paddingRight:10}}><Text style={s.cardTitle}>{lesson.title}</Text><Text style={s.sub}>අරමුණ: {lesson.objective}</Text></View><Text style={s.cardTitle}>{expanded?"⌃":"⌄"}</Text></View>
       <Text style={s.link}>{expanded?"පාඩම හකුළන්න":"පාඩම විවෘත කරන්න · වචන, ව්‍යාකරණ සහ සංවාද"}</Text>
      </TouchableOpacity>
      {expanded&&<View>
       <Text style={s.lessonHeading}>📚 නව වචන</Text>
       {lesson.vocabulary.map(item=><View key={item.word} style={s.lessonWord}>
        <Text style={s.lessonSerbian}>{item.word}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {item.reading}</Text><Text style={s.sub}>{item.meaning}</Text>
        <TouchableOpacity onPress={()=>speak(item.word,language)}><Text style={s.link}>🔊 හඬ අහන්න</Text></TouchableOpacity>
       </View>)}
       <Text style={s.lessonHeading}>🧠 {lesson.grammarTitle}</Text><Text style={s.sub}>{lesson.grammar}</Text>
       <Text style={s.lessonHeading}>💬 උදාහරණ</Text>
       {lesson.examples.map((line,i)=>{const phrase=line.sr||line.text;return <View key={lesson.id+"-ex-"+i} style={s.dialogueLine}><View style={{flex:1}}><Text style={s.lessonSerbian}>{phrase}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {pronounceForCourse(language,phrase,line.reading)}</Text><Text style={s.sub}>{line.si||line.meaning}</Text></View><TouchableOpacity onPress={()=>speak(phrase,language)}><Text style={s.link}>🔊</Text></TouchableOpacity></View>})}
       <Text style={s.lessonHeading}>🗣️ සංවාදය</Text>
       {lesson.dialogue.map((line,i)=>{const phrase=line.sr||line.text;return <View key={lesson.id+"-d-"+i} style={s.dialogueLine}><View style={{flex:1}}><Text style={s.lessonSerbian}>{phrase}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {pronounceForCourse(language,phrase,line.reading)}</Text><Text style={s.sub}>{line.si||line.meaning}</Text></View><TouchableOpacity onPress={()=>speak(phrase,language)}><Text style={s.link}>🔊</Text></TouchableOpacity></View>})}
       {lesson.listeningPractice&&<View style={s.quizCard}><Text style={s.lessonHeading}>🎧 සවන් දීම</Text><Text style={s.sub}>{lesson.listeningPractice.prompt}</Text><Text style={s.sound}>උච්චාරණය: {pronounceForCourse(language,lesson.listeningPractice.audio,lesson.listeningPractice.reading)}</Text><TouchableOpacity onPress={()=>speak(lesson.listeningPractice.audio,language)} style={s.action}><Text style={s.actionText}>🔊 නැවත අහන්න</Text></TouchableOpacity>
        {lesson.listeningPractice.options.map((option,oi)=><TouchableOpacity key={option} disabled={!!lessonChecked[lesson.id+"-listen"]} onPress={()=>setLessonAnswers(v=>({...v,[lesson.id+"-listen"]:oi}))} style={[s.quizOption,lessonAnswers[lesson.id+"-listen"]===oi&&s.quizSelected,lessonChecked[lesson.id+"-listen"]&&oi===lesson.listeningPractice.answer&&s.quizCorrect]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}
        {lessonChecked[lesson.id+"-listen"]?<><Text style={s.sub}>{lessonAnswers[lesson.id+"-listen"]===lesson.listeningPractice.answer?"නිවැරදියි! ✓":"නිවැරදි පිළිතුර: "+lesson.listeningPractice.options[lesson.listeningPractice.answer]}</Text>{lessonAnswers[lesson.id+"-listen"]!==lesson.listeningPractice.answer&&<TouchableOpacity onPress={()=>{setLessonAnswers(v=>({...v,[lesson.id+"-listen"]:undefined}));setLessonChecked(v=>({...v,[lesson.id+"-listen"]:false}));}} style={s.action}><Text style={s.actionText}>↻ නැවත උත්සාහ කරන්න</Text></TouchableOpacity>}</>:<TouchableOpacity disabled={lessonAnswers[lesson.id+"-listen"]===undefined} onPress={()=>setLessonChecked(v=>({...v,[lesson.id+"-listen"]:true}))} style={[s.action,lessonAnswers[lesson.id+"-listen"]===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text></TouchableOpacity>}
       </View>}
       <Text style={s.lessonHeading}>✍️ පුහුණු ප්‍රශ්න</Text>
        {lesson.practice.map((q,qi)=>{const key=lesson.id+"-"+qi,selected=lessonAnswers[key],checked=lessonChecked[key];return <View key={key} style={s.quizCard}><Text style={s.sub}>{qi+1}. {q.prompt}</Text>{q.options.map((option,oi)=><TouchableOpacity key={option} disabled={!!checked} onPress={()=>setLessonAnswers(v=>({...v,[key]:oi}))} style={[s.quizOption,selected===oi&&s.quizSelected,checked&&oi===q.answer&&s.quizCorrect,checked&&selected===oi&&selected!==q.answer&&s.quizWrong]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}{checked?<><Text style={s.sub}>{selected===q.answer?"නිවැරදියි! ✓ ":"නැවත පුහුණු වෙමු. "}{q.explanation}</Text>{selected!==q.answer&&<TouchableOpacity onPress={()=>{setLessonAnswers(v=>({...v,[key]:undefined}));setLessonChecked(v=>({...v,[key]:false}));}} style={s.action}><Text style={s.actionText}>↻ නැවත උත්සාහ කරන්න</Text></TouchableOpacity>}</>:<TouchableOpacity disabled={selected===undefined} onPress={()=>setLessonChecked(v=>({...v,[key]:true}))} style={[s.action,selected===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text></TouchableOpacity>}</View>})}
      </View>}
     </View>
    })}
    <View style={s.quizCard}>
     <Text style={s.lessonHeading}>🔁 B1 · පාඩම් 50ම මිශ්‍ර නැවත පුහුණුව</Text>
     <Text style={s.sub}>පාඩම් මාලාව පුරා ඉගෙනගත් ව්‍යාකරණ සහ වචන මතකදැයි පරීක්ෂා කරන්න. පිළිතුර තෝරා වෙන වෙනම පරීක්ෂා කරන්න.</Text>
      {(language==="Serbian"?SERBIAN_B1_MIXED_REVISION:ENGLISH_B1_MIXED_REVISION).map((q,qi)=>{const key="b1-revision-"+language+"-"+qi,selected=lessonAnswers[key],checked=lessonChecked[key];return <View key={q.id} style={s.quizCard}><Text style={s.eyebrow}>{qi+1}/10 · {q.topic}</Text><Text style={s.sub}>{q.prompt}</Text>{q.word&&<><Text style={s.lessonSerbian}>{q.word}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {q.wordReading}</Text><TouchableOpacity onPress={()=>speak(q.word,language)}><Text style={s.link}>🔊 වචනය අහන්න</Text></TouchableOpacity></>}{q.options.map((option,oi)=><TouchableOpacity key={q.id+"-"+oi} disabled={!!checked} onPress={()=>setLessonAnswers(v=>({...v,[key]:oi}))} style={[s.quizOption,selected===oi&&s.quizSelected,checked&&oi===q.answer&&s.quizCorrect,checked&&selected===oi&&selected!==q.answer&&s.quizWrong]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}{checked?<><Text style={s.sub}>{selected===q.answer?"නිවැරදියි! ✓ ":"නැවත පුහුණු වෙමු. "}{q.explanation}</Text>{selected!==q.answer&&<TouchableOpacity onPress={()=>{setLessonAnswers(v=>({...v,[key]:undefined}));setLessonChecked(v=>({...v,[key]:false}));}} style={s.action}><Text style={s.actionText}>↻ නැවත උත්සාහ කරන්න</Text></TouchableOpacity>}</>:<TouchableOpacity disabled={selected===undefined} onPress={()=>setLessonChecked(v=>({...v,[key]:true}))} style={[s.action,selected===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text></TouchableOpacity>}</View>})}
    </View>
    <View style={s.quizCard}>
     <Text style={s.lessonHeading}>🏆 B1 · අවසාන මිශ්‍ර පරීක්ෂණය</Text>
     <Text style={s.sub}>පාඩම් 50ම ආවරණය කරන ප්‍රශ්න 20ක්. වචන දැනුම සහ ශ්‍රවණ අවබෝධය පරීක්ෂා කරන්න. 70% හෝ ඊට වැඩි ලකුණු ලබාගැනීම ඉලක්කයයි.</Text>
     {(language==="Serbian"?SERBIAN_B1_FINAL_EXAM:ENGLISH_B1_FINAL_EXAM).map((q,qi)=>{const key="b1-final-"+language+"-"+qi,selected=lessonAnswers[key];return <View key={q.id} style={s.quizCard}>
      <Text style={s.eyebrow}>{qi+1}/20 · {q.type==="listening"?"🎧 LISTENING":"📚 VOCABULARY"}</Text>
      <Text style={s.sub}>{q.prompt}</Text>
      {q.audio&&<><Text style={s.lessonSerbian}>{q.audio}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {q.reading}</Text><TouchableOpacity onPress={()=>speak(q.audio,language)} style={s.action}><Text style={s.actionText}>🔊 නැවත අහන්න</Text></TouchableOpacity></>}
      {!q.audio&&<><Text style={s.lessonSerbian}>{q.word}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {q.wordReading}</Text><TouchableOpacity onPress={()=>speak(q.word,language)}><Text style={s.link}>🔊 වචනය අහන්න</Text></TouchableOpacity></>}
      {q.options.map((option,oi)=><TouchableOpacity key={q.id+"-"+oi} disabled={b1ExamSubmitted} onPress={()=>setLessonAnswers(v=>({...v,[key]:oi}))} style={[s.quizOption,selected===oi&&s.quizSelected,b1ExamSubmitted&&oi===q.answer&&s.quizCorrect,b1ExamSubmitted&&selected===oi&&selected!==q.answer&&s.quizWrong]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}
      {b1ExamSubmitted&&<Text style={s.sub}>{selected===q.answer?"නිවැරදියි! ✓ ":"නිවැරදි පිළිතුර: "}{q.explanation}</Text>}
     </View>})}
     {b1ExamSubmitted?<><Text style={s.cardTitle}>ලකුණු: {(language==="Serbian"?SERBIAN_B1_FINAL_EXAM:ENGLISH_B1_FINAL_EXAM).filter((q,qi)=>lessonAnswers["b1-final-"+language+"-"+qi]===q.answer).length}/20 · {Math.round((language==="Serbian"?SERBIAN_B1_FINAL_EXAM:ENGLISH_B1_FINAL_EXAM).filter((q,qi)=>lessonAnswers["b1-final-"+language+"-"+qi]===q.answer).length/20*100)}%</Text><Text style={s.sub}>{(language==="Serbian"?SERBIAN_B1_FINAL_EXAM:ENGLISH_B1_FINAL_EXAM).filter((q,qi)=>lessonAnswers["b1-final-"+language+"-"+qi]===q.answer).length>=14?"🎉 70% සීමාව සමත්!":"තව පුහුණු වී නැවත උත්සාහ කරන්න."}</Text><TouchableOpacity onPress={()=>{setLessonAnswers(v=>{const n={...v};for(let i=0;i<20;i++)delete n["b1-final-"+language+"-"+i];return n;});setB1ExamSubmitted(false);}} style={s.action}><Text style={s.actionText}>🔄 නැවත පරීක්ෂණය කරන්න</Text></TouchableOpacity></>:<TouchableOpacity onPress={()=>setB1ExamSubmitted(true)} disabled={(language==="Serbian"?SERBIAN_B1_FINAL_EXAM:ENGLISH_B1_FINAL_EXAM).some((q,qi)=>lessonAnswers["b1-final-"+language+"-"+qi]===undefined)} style={[s.action,(language==="Serbian"?SERBIAN_B1_FINAL_EXAM:ENGLISH_B1_FINAL_EXAM).some((q,qi)=>lessonAnswers["b1-final-"+language+"-"+qi]===undefined)&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුරු සියල්ල පරීක්ෂා කරන්න</Text></TouchableOpacity>}
    </View>
   </View>
   </>)}
    {activeCourseLevel==="B2"&&(<>
    <View style={s.panel}>
    <Text style={s.eyebrow}>B2 · ADVANCED INDEPENDENT USE</Text>
    <Text style={s.cardTitle}>🚀 B2 · ඉහළ ස්වාධීන භාවිතය</Text>
    <Text style={s.sub}>සංකීර්ණ අදහස්, වෘත්තීය සාකච්ඡා, වාද විවාද, දත්ත සහ නිල ක්‍රියාවලි ගැන පැහැදිලිව කතා කිරීමට පුහුණු වෙමු.</Text>
    {activeCourseLessons.map((lesson,li)=>{const expanded=expandedLessonId===lesson.id;const checkedCount=lesson.practice.filter((q,qi)=>lessonChecked[lesson.id+"-"+qi]).length+(lesson.listeningPractice&&lessonChecked[lesson.id+"-listen"]?1:0);return <View key={lesson.id} style={s.lessonCard}>
     <TouchableOpacity activeOpacity={0.8} onPress={()=>setExpandedLessonId(expanded?null:lesson.id)} style={{paddingVertical:4}}>
      <Text style={s.eyebrow}>B2 · LESSON {activeLessonIndex+1} · {checkedCount}/{lesson.practice.length+1} පරීක්ෂා කරලා</Text>
      <View style={{flexDirection:"row",alignItems:"center",justifyContent:"space-between"}}><View style={{flex:1,paddingRight:10}}><Text style={s.cardTitle}>{lesson.title}</Text><Text style={s.sub}>අරමුණ: {lesson.objective}</Text></View><Text style={s.cardTitle}>{expanded?"⌃":"⌄"}</Text></View>
      <Text style={s.link}>{expanded?"පාඩම හකුළන්න":"පාඩම විවෘත කරන්න · වචන, ව්‍යාකරණ සහ සංවාද"}</Text>
     </TouchableOpacity>
     {expanded&&<View>
      <Text style={s.lessonHeading}>📚 නව වචන</Text>
      {lesson.vocabulary.map(item=><View key={item.word} style={s.lessonWord}><Text style={s.lessonSerbian}>{item.word}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {item.reading}</Text><Text style={s.sub}>{item.meaning}</Text><Text style={s.lessonExample}>{item.example}</Text><Text style={s.sound}>උදාහරණයේ සිංහල උච්චාරණය: {pronounceForCourse(language,item.example,item.exampleReading)}</Text><Text style={s.sub}>{item.translation}</Text><TouchableOpacity onPress={()=>speak(item.word,language)}><Text style={s.link}>🔊 හඬ අහන්න</Text></TouchableOpacity></View>)}
      <Text style={s.lessonHeading}>🧠 {lesson.grammarTitle}</Text><Text style={s.sub}>{lesson.grammar}</Text>
      <Text style={s.lessonHeading}>💬 උදාහරණ</Text>
      {lesson.examples.map((line,i)=>{const phrase=line.sr||line.text;return <View key={lesson.id+"-ex-"+i} style={s.dialogueLine}><View style={{flex:1}}><Text style={s.lessonSerbian}>{phrase}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {pronounceForCourse(language,phrase,line.reading)}</Text><Text style={s.sub}>{line.si||line.meaning}</Text></View><TouchableOpacity onPress={()=>speak(phrase,language)}><Text style={s.link}>🔊</Text></TouchableOpacity></View>})}
      <Text style={s.lessonHeading}>🗣️ සංවාදය</Text>
      {lesson.dialogue.map((line,i)=>{const phrase=line.sr||line.text;return <View key={lesson.id+"-d-"+i} style={s.dialogueLine}><View style={{flex:1}}><Text style={s.lessonSerbian}>{phrase}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {pronounceForCourse(language,phrase,line.reading)}</Text><Text style={s.sub}>{line.si||line.meaning}</Text></View><TouchableOpacity onPress={()=>speak(phrase,language)}><Text style={s.link}>🔊</Text></TouchableOpacity></View>})}
      <View style={s.quizCard}><Text style={s.lessonHeading}>🎧 සවන් දීම</Text><Text style={s.sub}>{lesson.listeningPractice.prompt}</Text><Text style={s.lessonSerbian}>{lesson.listeningPractice.audio}</Text><Text style={s.sound}>උච්චාරණය: {pronounceForCourse(language,lesson.listeningPractice.audio,lesson.listeningPractice.reading)}</Text><TouchableOpacity onPress={()=>speak(lesson.listeningPractice.audio,language)} style={s.action}><Text style={s.actionText}>🔊 නැවත අහන්න</Text></TouchableOpacity>
       {lesson.listeningPractice.options.map((option,oi)=><TouchableOpacity key={option} disabled={!!lessonChecked[lesson.id+"-listen"]} onPress={()=>setLessonAnswers(v=>({...v,[lesson.id+"-listen"]:oi}))} style={[s.quizOption,lessonAnswers[lesson.id+"-listen"]===oi&&s.quizSelected,lessonChecked[lesson.id+"-listen"]&&oi===lesson.listeningPractice.answer&&s.quizCorrect]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}
       {lessonChecked[lesson.id+"-listen"]?<><Text style={s.sub}>{lessonAnswers[lesson.id+"-listen"]===lesson.listeningPractice.answer?"නිවැරදියි! ✓":"නිවැරදි පිළිතුර: "+lesson.listeningPractice.options[lesson.listeningPractice.answer]}</Text>{lessonAnswers[lesson.id+"-listen"]!==lesson.listeningPractice.answer&&<TouchableOpacity onPress={()=>{setLessonAnswers(v=>({...v,[lesson.id+"-listen"]:undefined}));setLessonChecked(v=>({...v,[lesson.id+"-listen"]:false}));}} style={s.action}><Text style={s.actionText}>↻ නැවත උත්සාහ කරන්න</Text></TouchableOpacity>}</>:<TouchableOpacity disabled={lessonAnswers[lesson.id+"-listen"]===undefined} onPress={()=>setLessonChecked(v=>({...v,[lesson.id+"-listen"]:true}))} style={[s.action,lessonAnswers[lesson.id+"-listen"]===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text></TouchableOpacity>}
      </View>
      <Text style={s.lessonHeading}>✍️ පුහුණු ප්‍රශ්න</Text>
      {lesson.practice.map((q,qi)=>{const key=lesson.id+"-"+qi,selected=lessonAnswers[key],checked=lessonChecked[key];return <View key={key} style={s.quizCard}><Text style={s.sub}>{qi+1}. {q.prompt}</Text>{q.options.map((option,oi)=><TouchableOpacity key={option} disabled={!!checked} onPress={()=>setLessonAnswers(v=>({...v,[key]:oi}))} style={[s.quizOption,selected===oi&&s.quizSelected,checked&&oi===q.answer&&s.quizCorrect,checked&&selected===oi&&selected!==q.answer&&s.quizWrong]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}{checked?<><Text style={s.sub}>{selected===q.answer?"නිවැරදියි! ✓ ":"නැවත පුහුණු වෙමු. "}{q.explanation}</Text>{selected!==q.answer&&<TouchableOpacity onPress={()=>{setLessonAnswers(v=>({...v,[key]:undefined}));setLessonChecked(v=>({...v,[key]:false}));}} style={s.action}><Text style={s.actionText}>↻ නැවත උත්සාහ කරන්න</Text></TouchableOpacity>}</>:<TouchableOpacity disabled={selected===undefined} onPress={()=>setLessonChecked(v=>({...v,[key]:true}))} style={[s.action,selected===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text></TouchableOpacity>}</View>})}
     </View>}
    </View>})}
    <View style={s.quizCard}>
     <Text style={s.lessonHeading}>🔁 B2 · පාඩම් 50ම මිශ්‍ර නැවත පුහුණුව</Text>
     <Text style={s.sub}>B2 පාඩම් මාලාවේ ප්‍රධාන වචන සහ සන්නිවේදන රටා නැවත පරීක්ෂා කරන්න.</Text>
     {(language==="Serbian"?SERBIAN_B2_MIXED_REVISION:ENGLISH_B2_MIXED_REVISION).map((q,qi)=>{const key="b2-revision-"+language+"-"+qi,selected=lessonAnswers[key],checked=lessonChecked[key];return <View key={q.id} style={s.quizCard}><Text style={s.eyebrow}>{qi+1}/10 · {q.topic}</Text><Text style={s.sub}>{q.prompt}</Text>{q.options.map((option,oi)=><TouchableOpacity key={q.id+"-"+oi} disabled={!!checked} onPress={()=>setLessonAnswers(v=>({...v,[key]:oi}))} style={[s.quizOption,selected===oi&&s.quizSelected,checked&&oi===q.answer&&s.quizCorrect,checked&&selected===oi&&selected!==q.answer&&s.quizWrong]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}{checked?<><Text style={s.sub}>{selected===q.answer?"නිවැරදියි! ✓ ":"නැවත පුහුණු වෙමු. "}{q.explanation}</Text>{selected!==q.answer&&<TouchableOpacity onPress={()=>{setLessonAnswers(v=>({...v,[key]:undefined}));setLessonChecked(v=>({...v,[key]:false}));}} style={s.action}><Text style={s.actionText}>↻ නැවත උත්සාහ කරන්න</Text></TouchableOpacity>}</>:<TouchableOpacity disabled={selected===undefined} onPress={()=>setLessonChecked(v=>({...v,[key]:true}))} style={[s.action,selected===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text></TouchableOpacity>}</View>})}
    </View>
    <View style={s.quizCard}>
     <Text style={s.lessonHeading}>🏆 B2 · අවසාන මිශ්‍ර පරීක්ෂණය</Text>
     <Text style={s.sub}>ප්‍රශ්න 20ක්: වචන දැනුම සහ ශ්‍රවණ අවබෝධය. 70% (14/20) සමත් වීමේ ඉලක්කයයි. මෙය පුහුණු ඇගයීමක් පමණි; නිල CEFR සහතිකයක් නොවේ.</Text>
     {(language==="Serbian"?SERBIAN_B2_FINAL_EXAM:ENGLISH_B2_FINAL_EXAM).map((q,qi)=>{const key="b2-final-"+language+"-"+qi,selected=lessonAnswers[key];return <View key={q.id} style={s.quizCard}>
      <Text style={s.eyebrow}>{qi+1}/20 · {q.type==="listening"?"🎧 LISTENING":"📚 VOCABULARY"}</Text>
      <Text style={s.sub}>{q.prompt}</Text>
      {q.audio&&<><Text style={s.lessonSerbian}>{q.audio}</Text>{!!q.reading&&<Text style={s.sound}>සිංහල උච්චාරණය: {q.reading}</Text>}<TouchableOpacity onPress={()=>speak(q.audio,language)} style={s.action}><Text style={s.actionText}>🔊 නැවත අහන්න</Text></TouchableOpacity></>}
      {!q.audio&&<><Text style={s.lessonSerbian}>{q.word}</Text><TouchableOpacity onPress={()=>speak(q.word,language)}><Text style={s.link}>🔊 වචනය අහන්න</Text></TouchableOpacity></>}
      {q.options.map((option,oi)=><TouchableOpacity key={q.id+"-"+oi} disabled={b2ExamSubmitted} onPress={()=>setLessonAnswers(v=>({...v,[key]:oi}))} style={[s.quizOption,selected===oi&&s.quizSelected,b2ExamSubmitted&&oi===q.answer&&s.quizCorrect,b2ExamSubmitted&&selected===oi&&selected!==q.answer&&s.quizWrong]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}
      {b2ExamSubmitted&&<Text style={s.sub}>{selected===q.answer?"නිවැරදියි! ✓ ":"නිවැරදි පිළිතුර: "}{q.explanation}</Text>}
     </View>})}
     {b2ExamSubmitted?<><Text style={s.cardTitle}>ලකුණු: {(language==="Serbian"?SERBIAN_B2_FINAL_EXAM:ENGLISH_B2_FINAL_EXAM).filter((q,qi)=>lessonAnswers["b2-final-"+language+"-"+qi]===q.answer).length}/20 · {Math.round((language==="Serbian"?SERBIAN_B2_FINAL_EXAM:ENGLISH_B2_FINAL_EXAM).filter((q,qi)=>lessonAnswers["b2-final-"+language+"-"+qi]===q.answer).length/20*100)}%</Text><Text style={s.sub}>{(language==="Serbian"?SERBIAN_B2_FINAL_EXAM:ENGLISH_B2_FINAL_EXAM).filter((q,qi)=>lessonAnswers["b2-final-"+language+"-"+qi]===q.answer).length>=14?"🎉 70% සීමාව සමත්!":"තව පුහුණු වී නැවත උත්සාහ කරන්න."}</Text><TouchableOpacity onPress={()=>{setLessonAnswers(v=>{const n={...v};for(let i=0;i<20;i++)delete n["b2-final-"+language+"-"+i];return n;});setB2ExamSubmitted(false);}} style={s.action}><Text style={s.actionText}>🔄 නැවත පරීක්ෂණය කරන්න</Text></TouchableOpacity></>:<TouchableOpacity onPress={()=>setB2ExamSubmitted(true)} disabled={(language==="Serbian"?SERBIAN_B2_FINAL_EXAM:ENGLISH_B2_FINAL_EXAM).some((q,qi)=>lessonAnswers["b2-final-"+language+"-"+qi]===undefined)} style={[s.action,(language==="Serbian"?SERBIAN_B2_FINAL_EXAM:ENGLISH_B2_FINAL_EXAM).some((q,qi)=>lessonAnswers["b2-final-"+language+"-"+qi]===undefined)&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුරු සියල්ල පරීක්ෂා කරන්න</Text></TouchableOpacity>}
    </View>
   </View>
   </>)}
    {activeCourseLevel==="C1"&&(<>
    <View style={s.panel}>
    <Text style={s.eyebrow}>C1 · ADVANCED LANGUAGE SKILLS</Text>
    <Text style={s.cardTitle}>🎓 C1 · උසස් භාෂා හැකියාව</Text>
    <Text style={s.sub}>සූක්ෂ්ම අර්ථ, අධ්‍යයන සාකච්ඡා, වෘත්තීය ලිවීම සහ සංකීර්ණ අදහස් ස්වභාවිකව ඉදිරිපත් කිරීම.</Text>
    {activeCourseLessons.map((lesson,li)=>{const expanded=expandedLessonId===lesson.id;const checkedCount=lesson.practice.filter((q,qi)=>lessonChecked[lesson.id+"-"+qi]).length+(lesson.listeningPractice&&lessonChecked[lesson.id+"-listen"]?1:0);return <View key={lesson.id} style={s.lessonCard}>
     <TouchableOpacity activeOpacity={0.8} onPress={()=>setExpandedLessonId(expanded?null:lesson.id)} style={{paddingVertical:4}}>
      <Text style={s.eyebrow}>C1 · LESSON {activeLessonIndex+1} · {checkedCount}/{lesson.practice.length+1} පරීක්ෂා කරලා</Text>
      <View style={{flexDirection:"row",alignItems:"center",justifyContent:"space-between"}}><View style={{flex:1,paddingRight:10}}><Text style={s.cardTitle}>{lesson.title}</Text><Text style={s.sub}>අරමුණ: {lesson.objective}</Text></View><Text style={s.cardTitle}>{expanded?"⌃":"⌄"}</Text></View>
      <Text style={s.link}>{expanded?"පාඩම හකුළන්න":"පාඩම විවෘත කරන්න · වචන, ව්‍යාකරණ සහ සංවාද"}</Text>
     </TouchableOpacity>
     {expanded&&<View>
      <Text style={s.lessonHeading}>📚 නව වචන</Text>
      {lesson.vocabulary.map(item=><View key={item.word} style={s.lessonWord}><Text style={s.lessonSerbian}>{item.word}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {item.reading}</Text><Text style={s.sub}>{item.meaning}</Text><Text style={s.lessonExample}>{item.example}</Text><Text style={s.sound}>උදාහරණයේ සිංහල උච්චාරණය: {pronounceForCourse(language,item.example,item.exampleReading)}</Text><Text style={s.sub}>{item.translation}</Text><TouchableOpacity onPress={()=>speak(item.word,language)}><Text style={s.link}>🔊 හඬ අහන්න</Text></TouchableOpacity></View>)}
      <Text style={s.lessonHeading}>🧠 {lesson.grammarTitle}</Text><Text style={s.sub}>{lesson.grammar}</Text>
      <Text style={s.lessonHeading}>💬 උදාහරණ</Text>
      {lesson.examples.map((line,i)=>{const phrase=line.sr||line.text;return <View key={lesson.id+"-ex-"+i} style={s.dialogueLine}><View style={{flex:1}}><Text style={s.lessonSerbian}>{phrase}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {pronounceForCourse(language,phrase,line.reading)}</Text><Text style={s.sub}>{line.si||line.meaning}</Text></View><TouchableOpacity onPress={()=>speak(phrase,language)}><Text style={s.link}>🔊</Text></TouchableOpacity></View>})}
      <Text style={s.lessonHeading}>🗣️ සංවාදය</Text>
      {lesson.dialogue.map((line,i)=>{const phrase=line.sr||line.text;return <View key={lesson.id+"-d-"+i} style={s.dialogueLine}><View style={{flex:1}}><Text style={s.lessonSerbian}>{phrase}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {pronounceForCourse(language,phrase,line.reading)}</Text><Text style={s.sub}>{line.si||line.meaning}</Text></View><TouchableOpacity onPress={()=>speak(phrase,language)}><Text style={s.link}>🔊</Text></TouchableOpacity></View>})}
      <View style={s.quizCard}><Text style={s.lessonHeading}>🎧 සවන් දීම</Text><Text style={s.sub}>{lesson.listeningPractice.prompt}</Text><Text style={s.lessonSerbian}>{lesson.listeningPractice.audio}</Text><Text style={s.sound}>උච්චාරණය: {pronounceForCourse(language,lesson.listeningPractice.audio,lesson.listeningPractice.reading)}</Text><TouchableOpacity onPress={()=>speak(lesson.listeningPractice.audio,language)} style={s.action}><Text style={s.actionText}>🔊 නැවත අහන්න</Text></TouchableOpacity>
       {lesson.listeningPractice.options.map((option,oi)=><TouchableOpacity key={lesson.id+"-listen-"+oi} disabled={!!lessonChecked[lesson.id+"-listen"]} onPress={()=>setLessonAnswers(v=>({...v,[lesson.id+"-listen"]:oi}))} style={[s.quizOption,lessonAnswers[lesson.id+"-listen"]===oi&&s.quizSelected,lessonChecked[lesson.id+"-listen"]&&oi===lesson.listeningPractice.answer&&s.quizCorrect]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}
       {lessonChecked[lesson.id+"-listen"]?<><Text style={s.sub}>{lessonAnswers[lesson.id+"-listen"]===lesson.listeningPractice.answer?"නිවැරදියි! ✓":"නිවැරදි පිළිතුර: "+lesson.listeningPractice.options[lesson.listeningPractice.answer]}</Text>{lessonAnswers[lesson.id+"-listen"]!==lesson.listeningPractice.answer&&<TouchableOpacity onPress={()=>{setLessonAnswers(v=>({...v,[lesson.id+"-listen"]:undefined}));setLessonChecked(v=>({...v,[lesson.id+"-listen"]:false}));}} style={s.action}><Text style={s.actionText}>↻ නැවත උත්සාහ කරන්න</Text></TouchableOpacity>}</>:<TouchableOpacity disabled={lessonAnswers[lesson.id+"-listen"]===undefined} onPress={()=>setLessonChecked(v=>({...v,[lesson.id+"-listen"]:true}))} style={[s.action,lessonAnswers[lesson.id+"-listen"]===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text></TouchableOpacity>}
      </View>
      <Text style={s.lessonHeading}>✍️ පුහුණු ප්‍රශ්න</Text>
      {lesson.practice.map((q,qi)=>{const key=lesson.id+"-"+qi,selected=lessonAnswers[key],checked=lessonChecked[key];return <View key={key} style={s.quizCard}><Text style={s.sub}>{qi+1}. {q.prompt}</Text>{q.options.map((option,oi)=><TouchableOpacity key={lesson.id+"-"+qi+"-"+oi} disabled={!!checked} onPress={()=>setLessonAnswers(v=>({...v,[key]:oi}))} style={[s.quizOption,selected===oi&&s.quizSelected,checked&&oi===q.answer&&s.quizCorrect,checked&&selected===oi&&selected!==q.answer&&s.quizWrong]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}{checked?<><Text style={s.sub}>{selected===q.answer?"නිවැරදියි! ✓ ":"නැවත පුහුණු වෙමු. "}{q.explanation}</Text>{selected!==q.answer&&<TouchableOpacity onPress={()=>{setLessonAnswers(v=>({...v,[key]:undefined}));setLessonChecked(v=>({...v,[key]:false}));}} style={s.action}><Text style={s.actionText}>↻ නැවත උත්සාහ කරන්න</Text></TouchableOpacity>}</>:<TouchableOpacity disabled={selected===undefined} onPress={()=>setLessonChecked(v=>({...v,[key]:true}))} style={[s.action,selected===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text></TouchableOpacity>}</View>})}
     </View>}
    </View>})}
    <View style={s.quizCard}>
     <Text style={s.lessonHeading}>🔁 C1 · පාඩම් 50ම මිශ්‍ර නැවත පුහුණුව</Text>
     <Text style={s.sub}>C1 පාඩම්වල උසස් වචන සහ ප්‍රධාන සංකල්ප නැවත මතක් කරගන්න. සෑම ප්‍රශ්නයකටම පිළිතුර තෝරා වෙන වෙනම පරීක්ෂා කරන්න.</Text>
     {(language==="Serbian"?SERBIAN_C1_MIXED_REVISION:ENGLISH_C1_MIXED_REVISION).map((q,qi)=>{const key="c1-revision-"+language+"-"+qi,selected=lessonAnswers[key],checked=lessonChecked[key];return <View key={q.id} style={s.quizCard}><Text style={s.eyebrow}>{qi+1}/10 · {q.topic}</Text><Text style={s.sub}>{q.prompt}</Text>{q.options.map((option,oi)=><TouchableOpacity key={q.id+"-"+oi} disabled={!!checked} onPress={()=>setLessonAnswers(v=>({...v,[key]:oi}))} style={[s.quizOption,selected===oi&&s.quizSelected,checked&&oi===q.answer&&s.quizCorrect,checked&&selected===oi&&selected!==q.answer&&s.quizWrong]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}{checked?<><Text style={s.sub}>{selected===q.answer?"නිවැරදියි! ✓ ":"නැවත පුහුණු වෙමු. "}{q.explanation}</Text>{selected!==q.answer&&<TouchableOpacity onPress={()=>{setLessonAnswers(v=>({...v,[key]:undefined}));setLessonChecked(v=>({...v,[key]:false}));}} style={s.action}><Text style={s.actionText}>↻ නැවත උත්සාහ කරන්න</Text></TouchableOpacity>}</>:<TouchableOpacity disabled={selected===undefined} onPress={()=>setLessonChecked(v=>({...v,[key]:true}))} style={[s.action,selected===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text></TouchableOpacity>}</View>})}
    </View>
    <View style={s.quizCard}>
     <Text style={s.lessonHeading}>🏆 C1 · අවසාන පුහුණු පරීක්ෂණය</Text>
     <Text style={s.sub}>ප්‍රශ්න 20ක්: වචන දැනුම 14ක් සහ ශ්‍රවණ අවබෝධය 6ක්. 70% (14/20) ඉලක්කයයි. මෙය පුහුණු ඇගයීමක් පමණි; නිල CEFR සහතිකයක් නොවේ.</Text>
     {(language==="Serbian"?SERBIAN_C1_FINAL_EXAM:ENGLISH_C1_FINAL_EXAM).map((q,qi)=>{const key="c1-final-"+language+"-"+qi,selected=lessonAnswers[key];return <View key={q.id} style={s.quizCard}>
      <Text style={s.eyebrow}>{qi+1}/20 · {q.type==="listening"?"🎧 LISTENING":"📚 VOCABULARY"}</Text>
      <Text style={s.sub}>{q.prompt}</Text>
      {q.audio?<><Text style={s.lessonSerbian}>{q.audio}</Text><Text style={s.sound}>සිංහල උච්චාරණය (ආසන්නව): {q.reading}</Text><TouchableOpacity onPress={()=>speak(q.audio,language)} style={s.action}><Text style={s.actionText}>🔊 නැවත අහන්න</Text></TouchableOpacity></>:<><Text style={s.lessonSerbian}>{q.word}</Text><TouchableOpacity onPress={()=>speak(q.word,language)}><Text style={s.link}>🔊 වචනය අහන්න</Text></TouchableOpacity></>}
      {q.options.map((option,oi)=><TouchableOpacity key={q.id+"-"+oi} disabled={c1ExamSubmitted} onPress={()=>setLessonAnswers(v=>({...v,[key]:oi}))} style={[s.quizOption,selected===oi&&s.quizSelected,c1ExamSubmitted&&oi===q.answer&&s.quizCorrect,c1ExamSubmitted&&selected===oi&&selected!==q.answer&&s.quizWrong]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}
      {c1ExamSubmitted&&<Text style={s.sub}>{selected===q.answer?"නිවැරදියි! ✓ ":"නිවැරදි පිළිතුර: "}{q.explanation}</Text>}
     </View>})}
     {c1ExamSubmitted?<><Text style={s.cardTitle}>ලකුණු: {(language==="Serbian"?SERBIAN_C1_FINAL_EXAM:ENGLISH_C1_FINAL_EXAM).filter((q,qi)=>lessonAnswers["c1-final-"+language+"-"+qi]===q.answer).length}/20 · {Math.round((language==="Serbian"?SERBIAN_C1_FINAL_EXAM:ENGLISH_C1_FINAL_EXAM).filter((q,qi)=>lessonAnswers["c1-final-"+language+"-"+qi]===q.answer).length/20*100)}%</Text><Text style={s.sub}>{(language==="Serbian"?SERBIAN_C1_FINAL_EXAM:ENGLISH_C1_FINAL_EXAM).filter((q,qi)=>lessonAnswers["c1-final-"+language+"-"+qi]===q.answer).length>=14?"🎉 70% ඉලක්කය සම්පූර්ණයි!":"තව පුහුණු වී නැවත උත්සාහ කරන්න."}</Text><TouchableOpacity onPress={()=>{setLessonAnswers(v=>{const n={...v};for(let i=0;i<20;i++)delete n["c1-final-"+language+"-"+i];return n;});setC1ExamSubmitted(false);}} style={s.action}><Text style={s.actionText}>🔄 නැවත පරීක්ෂණය කරන්න</Text></TouchableOpacity></>:<TouchableOpacity onPress={()=>setC1ExamSubmitted(true)} disabled={(language==="Serbian"?SERBIAN_C1_FINAL_EXAM:ENGLISH_C1_FINAL_EXAM).some((q,qi)=>lessonAnswers["c1-final-"+language+"-"+qi]===undefined)} style={[s.action,(language==="Serbian"?SERBIAN_C1_FINAL_EXAM:ENGLISH_C1_FINAL_EXAM).some((q,qi)=>lessonAnswers["c1-final-"+language+"-"+qi]===undefined)&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුරු සියල්ල පරීක්ෂා කරන්න</Text></TouchableOpacity>}
    </View>
    </View>
   </>)}
    {activeCourseLevel==="C2"&&(<>
    <View style={s.panel}>
    <Text style={s.eyebrow}>C2 · EXPERT LANGUAGE SKILLS</Text>
    <Text style={s.cardTitle}>🏅 C2 · ප්‍රවීණ භාෂා හැකියාව</Text>
    <Text style={s.sub}>සූක්ෂ්ම අර්ථ, සංස්කෘතික ඉඟි, උසස් වාග්මාලා සහ විශේෂඥ මට්ටමේ අදහස් ඒකාබද්ධ කිරීම.</Text>
    {activeCourseLessons.map((lesson,li)=>{const expanded=expandedLessonId===lesson.id;const checkedCount=lesson.practice.filter((q,qi)=>lessonChecked[lesson.id+"-"+qi]).length+(lesson.listeningPractice&&lessonChecked[lesson.id+"-listen"]?1:0);return <View key={lesson.id} style={s.lessonCard}>
     <TouchableOpacity activeOpacity={0.8} onPress={()=>setExpandedLessonId(expanded?null:lesson.id)} style={{paddingVertical:4}}>
      <Text style={s.eyebrow}>C2 · LESSON {activeLessonIndex+1} · {checkedCount}/{lesson.practice.length+1} පරීක්ෂා කරලා</Text>
      <View style={{flexDirection:"row",alignItems:"center",justifyContent:"space-between"}}><View style={{flex:1,paddingRight:10}}><Text style={s.cardTitle}>{lesson.title}</Text><Text style={s.sub}>අරමුණ: {lesson.objective}</Text></View><Text style={s.cardTitle}>{expanded?"⌃":"⌄"}</Text></View>
      <Text style={s.link}>{expanded?"පාඩම හකුළන්න":"පාඩම විවෘත කරන්න · වචන, ව්‍යාකරණ සහ පුහුණුව"}</Text>
     </TouchableOpacity>
     {expanded&&<View>
      <Text style={s.lessonHeading}>📚 නව වචන</Text>
      {lesson.vocabulary.map(item=><View key={item.word} style={s.lessonWord}><Text style={s.lessonSerbian}>{item.word}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {item.reading}</Text><Text style={s.sub}>{item.meaning}</Text><Text style={s.lessonExample}>{item.example}</Text><Text style={s.sub}>{item.translation}</Text><TouchableOpacity onPress={()=>speak(item.word,language)}><Text style={s.link}>🔊 හඬ අහන්න</Text></TouchableOpacity></View>)}
      <Text style={s.lessonHeading}>🧠 {lesson.grammarTitle}</Text><Text style={s.sub}>{lesson.grammar}</Text>
      <Text style={s.lessonHeading}>💬 උදාහරණ</Text>
      {lesson.examples.map((line,i)=><View key={lesson.id+"-ex-"+i} style={s.dialogueLine}><View style={{flex:1}}><Text style={s.lessonSerbian}>{line.text}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {line.reading}</Text><Text style={s.sub}>{line.meaning}</Text></View><TouchableOpacity onPress={()=>speak(line.text,language)}><Text style={s.link}>🔊</Text></TouchableOpacity></View>)}
      <Text style={s.lessonHeading}>🗣️ සංවාදය</Text>
      {lesson.dialogue.map((line,i)=><View key={lesson.id+"-d-"+i} style={s.dialogueLine}><View style={{flex:1}}><Text style={s.lessonSerbian}>{line.text}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {line.reading}</Text><Text style={s.sub}>{line.meaning}</Text></View><TouchableOpacity onPress={()=>speak(line.text,language)}><Text style={s.link}>🔊</Text></TouchableOpacity></View>)}
      <View style={s.quizCard}><Text style={s.lessonHeading}>🎧 සවන් දීම</Text><Text style={s.sub}>{lesson.listeningPractice.prompt}</Text><Text style={s.lessonSerbian}>{lesson.listeningPractice.audio}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {pronounceForCourse(language,lesson.listeningPractice.audio,lesson.listeningPractice.reading)}</Text><TouchableOpacity onPress={()=>speak(lesson.listeningPractice.audio,language)} style={s.action}><Text style={s.actionText}>🔊 නැවත අහන්න</Text></TouchableOpacity>
       {lesson.listeningPractice.options.map((option,oi)=><TouchableOpacity key={lesson.id+"-listen-"+oi} disabled={!!lessonChecked[lesson.id+"-listen"]} onPress={()=>setLessonAnswers(v=>({...v,[lesson.id+"-listen"]:oi}))} style={[s.quizOption,lessonAnswers[lesson.id+"-listen"]===oi&&s.quizSelected,lessonChecked[lesson.id+"-listen"]&&oi===lesson.listeningPractice.answer&&s.quizCorrect]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}
       {lessonChecked[lesson.id+"-listen"]?<><Text style={s.sub}>{lessonAnswers[lesson.id+"-listen"]===lesson.listeningPractice.answer?"නිවැරදියි! ✓":"නිවැරදි පිළිතුර: "+lesson.listeningPractice.options[lesson.listeningPractice.answer]}</Text>{lessonAnswers[lesson.id+"-listen"]!==lesson.listeningPractice.answer&&<TouchableOpacity onPress={()=>{setLessonAnswers(v=>({...v,[lesson.id+"-listen"]:undefined}));setLessonChecked(v=>({...v,[lesson.id+"-listen"]:false}));}} style={s.action}><Text style={s.actionText}>↻ නැවත උත්සාහ කරන්න</Text></TouchableOpacity>}</>:<TouchableOpacity disabled={lessonAnswers[lesson.id+"-listen"]===undefined} onPress={()=>setLessonChecked(v=>({...v,[lesson.id+"-listen"]:true}))} style={[s.action,lessonAnswers[lesson.id+"-listen"]===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text></TouchableOpacity>}
      </View>
      <Text style={s.lessonHeading}>✍️ පුහුණු ප්‍රශ්න</Text>
      {lesson.practice.map((q,qi)=>{const key=lesson.id+"-"+qi,selected=lessonAnswers[key],checked=lessonChecked[key];return <View key={key} style={s.quizCard}><Text style={s.sub}>{qi+1}. {q.prompt}</Text>{q.options.map((option,oi)=><TouchableOpacity key={lesson.id+"-"+qi+"-"+oi} disabled={!!checked} onPress={()=>setLessonAnswers(v=>({...v,[key]:oi}))} style={[s.quizOption,selected===oi&&s.quizSelected,checked&&oi===q.answer&&s.quizCorrect,checked&&selected===oi&&selected!==q.answer&&s.quizWrong]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}{checked?<><Text style={s.sub}>{selected===q.answer?"නිවැරදියි! ✓ ":"නැවත පුහුණු වෙමු. "}{q.explanation}</Text>{selected!==q.answer&&<TouchableOpacity onPress={()=>{setLessonAnswers(v=>({...v,[key]:undefined}));setLessonChecked(v=>({...v,[key]:false}));}} style={s.action}><Text style={s.actionText}>↻ නැවත උත්සාහ කරන්න</Text></TouchableOpacity>}</>:<TouchableOpacity disabled={selected===undefined} onPress={()=>setLessonChecked(v=>({...v,[key]:true}))} style={[s.action,selected===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text></TouchableOpacity>}</View>})}
     </View>}
    </View>})}
    <View style={s.quizCard}>
     <Text style={s.lessonHeading}>🔁 C2 · පාඩම් 50ම මිශ්‍ර නැවත පුහුණුව</Text>
     <Text style={s.sub}>C2 සම්පූර්ණ පාඨමාලාවේ වචන, අර්ථ සූක්ෂ්මතා, ව්‍යාකරණ හා තර්කන කුසලතා නැවත පුහුණු කරන්න.</Text>
     {(language==="Serbian"?SERBIAN_C2_MIXED_REVISION:ENGLISH_C2_MIXED_REVISION).map((q,qi)=>{const key="c2-revision-"+language+"-"+qi,selected=lessonAnswers[key],checked=lessonChecked[key];return <View key={q.id} style={s.quizCard}><Text style={s.eyebrow}>{qi+1}/10 · {q.topic}</Text><Text style={s.sub}>{q.prompt}</Text>{q.word&&<><Text style={s.lessonSerbian}>{q.word}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {q.wordReading}</Text><TouchableOpacity onPress={()=>speak(q.word,language)}><Text style={s.link}>🔊 වචනය අහන්න</Text></TouchableOpacity></>}{q.options.map((option,oi)=><TouchableOpacity key={q.id+"-"+oi} disabled={!!checked} onPress={()=>setLessonAnswers(v=>({...v,[key]:oi}))} style={[s.quizOption,selected===oi&&s.quizSelected,checked&&oi===q.answer&&s.quizCorrect,checked&&selected===oi&&selected!==q.answer&&s.quizWrong]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}{checked?<><Text style={s.sub}>{selected===q.answer?"නිවැරදියි! ✓ ":"නැවත පුහුණු වෙමු. "}{q.explanation}</Text>{selected!==q.answer&&<TouchableOpacity onPress={()=>{setLessonAnswers(v=>({...v,[key]:undefined}));setLessonChecked(v=>({...v,[key]:false}));}} style={s.action}><Text style={s.actionText}>↻ නැවත උත්සාහ කරන්න</Text></TouchableOpacity>}</>:<TouchableOpacity disabled={selected===undefined} onPress={()=>setLessonChecked(v=>({...v,[key]:true}))} style={[s.action,selected===undefined&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුර පරීක්ෂා කරන්න</Text></TouchableOpacity>}</View>})}
    </View>
    <View style={s.quizCard}>
     <Text style={s.lessonHeading}>🏆 C2 · අවසාන පුහුණු පරීක්ෂණය</Text>
     <Text style={s.sub}>ප්‍රශ්න 20ක්: වාග්මාලා 10ක්, ව්‍යාකරණ හා තර්කන 4ක්, ශ්‍රවණ අවබෝධය 6ක්. 70% (14/20) ඉලක්කයයි. මෙය පුහුණු ඇගයීමක් පමණි; නිල CEFR සහතිකයක් නොවේ.</Text>
     {(language==="Serbian"?SERBIAN_C2_FINAL_EXAM:ENGLISH_C2_FINAL_EXAM).map((q,qi)=>{const key="c2-final-"+language+"-"+qi,selected=lessonAnswers[key];return <View key={q.id} style={s.quizCard}>
      <Text style={s.eyebrow}>{qi+1}/20 · {q.type==="listening"?"🎧 LISTENING":q.type==="grammar"?"🧠 GRAMMAR & DISCOURSE":"📚 VOCABULARY"}</Text><Text style={s.sub}>{q.prompt}</Text>
      {q.type==="listening"?<><Text style={s.lessonSerbian}>{q.audio}</Text><Text style={s.sound}>සිංහල උච්චාරණය (ආසන්නව): {q.reading}</Text><TouchableOpacity onPress={()=>speak(q.audio,language)} style={s.action}><Text style={s.actionText}>🔊 නැවත අහන්න</Text></TouchableOpacity></>:q.type==="vocabulary"?<><Text style={s.lessonSerbian}>{q.word}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {q.wordReading}</Text><TouchableOpacity onPress={()=>speak(q.word,language)}><Text style={s.link}>🔊 වචනය අහන්න</Text></TouchableOpacity></>:null}
      {q.options.map((option,oi)=><TouchableOpacity key={q.id+"-"+oi} disabled={c2ExamSubmitted} onPress={()=>setLessonAnswers(v=>({...v,[key]:oi}))} style={[s.quizOption,selected===oi&&s.quizSelected,c2ExamSubmitted&&oi===q.answer&&s.quizCorrect,c2ExamSubmitted&&selected===oi&&selected!==q.answer&&s.quizWrong]}><Text style={s.quizOptionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}
      {c2ExamSubmitted&&<Text style={s.sub}>{selected===q.answer?"නිවැරදියි! ✓ ":"නිවැරදි පිළිතුර: "}{q.explanation}</Text>}
     </View>})}
     {c2ExamSubmitted?<><Text style={s.cardTitle}>ලකුණු: {(language==="Serbian"?SERBIAN_C2_FINAL_EXAM:ENGLISH_C2_FINAL_EXAM).filter((q,qi)=>lessonAnswers["c2-final-"+language+"-"+qi]===q.answer).length}/20 · {Math.round((language==="Serbian"?SERBIAN_C2_FINAL_EXAM:ENGLISH_C2_FINAL_EXAM).filter((q,qi)=>lessonAnswers["c2-final-"+language+"-"+qi]===q.answer).length/20*100)}%</Text><Text style={s.sub}>{(language==="Serbian"?SERBIAN_C2_FINAL_EXAM:ENGLISH_C2_FINAL_EXAM).filter((q,qi)=>lessonAnswers["c2-final-"+language+"-"+qi]===q.answer).length>=14?"🎉 70% ඉලක්කය සම්පූර්ණයි!":"තව පුහුණු වී නැවත උත්සාහ කරන්න."}</Text><TouchableOpacity onPress={()=>{setLessonAnswers(v=>{const n={...v};for(let i=0;i<20;i++)delete n["c2-final-"+language+"-"+i];return n;});setC2ExamSubmitted(false);}} style={s.action}><Text style={s.actionText}>🔄 නැවත පරීක්ෂණය කරන්න</Text></TouchableOpacity></>:<TouchableOpacity onPress={()=>setC2ExamSubmitted(true)} disabled={(language==="Serbian"?SERBIAN_C2_FINAL_EXAM:ENGLISH_C2_FINAL_EXAM).some((q,qi)=>lessonAnswers["c2-final-"+language+"-"+qi]===undefined)} style={[s.action,(language==="Serbian"?SERBIAN_C2_FINAL_EXAM:ENGLISH_C2_FINAL_EXAM).some((q,qi)=>lessonAnswers["c2-final-"+language+"-"+qi]===undefined)&&{opacity:0.45}]}><Text style={s.actionText}>පිළිතුරු සියල්ල පරීක්ෂා කරන්න</Text></TouchableOpacity>}
    </View>
   </View>
   </>)}
    <View style={s.panel}><Text style={s.eyebrow}>📖 {language.toUpperCase()} · BEGINNER</Text><Text style={s.word}>{current.word}</Text><Text style={s.sound}>සිංහල උච්චාරණය: {pronounceForCourse(language,current.word,current.sound)}</Text><Text style={s.meaning}>{current.meaning}</Text>{language==="Serbian"&&<Text style={s.sound}>කියන විදිහ: {pronounceForCourse(language,current.word)}</Text>}<Action onPress={()=>speak(current.word,language)}>🔊 {language} හඬ අහන්න</Action><View style={s.example}><Text style={s.sub}>💬 උදාහරණ වාක්‍යය</Text><Text style={s.exampleWord}>{current.example}</Text>{language==="Serbian"&&<Text style={s.sound}>සිංහලෙන් කියන විදිහ: {pronounceForCourse(language,current.example)}</Text>}{language==="English"&&<Text style={s.sound}>සිංහල අකුරෙන් උච්චාරණය (ආසන්නව): {pronounceForCourse(language,current.example)}</Text>}<Text style={s.sub}>{current.translation}</Text><TouchableOpacity onPress={()=>speak(current.example,language)}><Text style={s.link}>▶ {language} වාක්‍ය හඬ අහන්න</Text></TouchableOpacity></View><Action onPress={mark}>මම මේක ඉගෙනගත්තා ✓</Action><Action secondary onPress={next}>ඊළඟ වචනය →</Action></View><View style={s.panel}><Text style={s.cardTitle}>🗺️ සම්පූර්ණ {language} පාඨමාලා මාර්ගසටහන</Text><Text style={s.sub}>A1 සිට C2 දක්වා මට්ටම් හයම සඳහා Serbian සහ English පාඩම් 50 බැගින් සකස් කර ඇත. එක් එක් පාඩමේ පුහුණුව අවසන් කරන විට ඔබේ ප්‍රගතිය වෙන වෙනම සුරැකේ.</Text>{COURSE_LEVELS.map(level=><View key={level.id} style={s.soundCard}><View style={s.soundHead}><Text style={s.soundLetters}>{LEVEL_LABELS[level.id]}</Text><Text style={s.soundName}>{level.title}</Text></View><Text style={s.sub}>{level.goal}</Text>{level.units.map((unit,i)=><Text key={unit} style={s.sub}>{i+1}. {unit}</Text>)}</View>)}<Text style={s.cardTitle}>🧩 සෑම පාඩමකම ඉගෙනුම් ක්‍රමය</Text>{LESSON_METHOD.map((item,i)=><Text key={item} style={s.sub}>{item}</Text>)}</View>

    </View>}
    </>}
    </>}{tab==="alphabet"&&<AlphabetScreen language={language} colors={C} speak={speak} onBack={()=>setTab(referenceReturnTab)}/>}{tab==="verbs"&&<VerbGuideScreen language={language} level={verbGuideLevel} setLevel={setVerbGuideLevel} colors={C} speak={speak} onBack={()=>setTab(referenceReturnTab)}/>}
    {tab==="speak"&&<View style={s.panel}><Text style={s.eyebrow}>🎙️ REAL-LIFE SPEAKING · {language.toUpperCase()}</Text><Text style={s.cardTitle}>{dialog.title}</Text><Text style={s.sub}>{dialog.context} · වාක්‍ය අහන්න, හඬින් නැවත කියන්න.</Text><View style={s.stats}><View style={s.stat}><Text style={s.statNum}>{dialogIndex+1}/{dialogs.length}</Text><Text style={s.sub}>සංවාදය</Text></View><View style={s.stat}><Text style={s.statNum}>{lineIndex+1}/{dialog.lines.length}</Text><Text style={s.sub}>වාක්‍යය</Text></View></View><View style={s.example}><Text style={s.eyebrow}>🗣️ SAY IT OUT LOUD</Text><Text style={s.exampleWord}>{dialog.lines[lineIndex][0]}</Text>{language==="Serbian"&&<Text style={s.sound}>සිංහල උච්චාරණය: {pronounceForCourse("Serbian",dialog.lines[lineIndex][0])}</Text>}<Text style={s.sub}>තේරුම: {dialog.lines[lineIndex][1]}</Text><Action onPress={()=>speak(dialog.lines[lineIndex][0],language)}>🔊 Serbian හඬ අහන්න</Action></View><Action onPress={()=>setLineIndex(v=>v+1>=dialog.lines.length?0:v+1)}>ඊළඟ වාක්‍යය →</Action><Action secondary onPress={()=>{setDialogIndex(v=>(v+1)%dialogs.length);setLineIndex(0);}}>වෙනත් සංවාදයක් →</Action><Text style={s.sub}>💡 මුලින් හඬ අහන්න. ඉන්පසු තිරය නොබලා ඔබම කියන්න. දිනපතා කෙටි සංවාද පුහුණුවෙන් කතා කිරීමේ හැකියාව දියුණු කරගමු.</Text></View>}
    {tab==="translate"&&<View style={s.panel}>
     <Text style={s.eyebrow}>BIDIRECTIONAL TRANSLATOR</Text>
     <Text style={s.cardTitle}>භාෂා දෙක අතර පරිවර්තනය</Text>
     <Text style={s.sub}>සිංහල ↔ Serbian. දිශාව තෝරලා වාක්‍යය ලියන්න.</Text>
     <Text style={s.lessonHeading}>✍️ Text Translator</Text>
     <View style={{flexDirection:"row",gap:8,flexWrap:"wrap",marginTop:4}}>
      <TouchableOpacity accessibilityRole="button" accessibilityState={{selected:translateDirection==="si-sr"}} onPress={()=>switchTranslateDirection("si-sr")} style={[s.action,{flex:1,marginTop:0,backgroundColor:translateDirection==="si-sr"?C.teal:C.panel,borderBottomColor:translateDirection==="si-sr"?C.tealDark:C.line}]}><Text style={[s.actionText,translateDirection==="si-sr"?{color:C.bg}:{color:C.white}]}>සිංහල → Serbian</Text></TouchableOpacity>
      <TouchableOpacity accessibilityRole="button" accessibilityState={{selected:translateDirection==="sr-si"}} onPress={()=>switchTranslateDirection("sr-si")} style={[s.action,{flex:1,marginTop:0,backgroundColor:translateDirection==="sr-si"?C.teal:C.panel,borderBottomColor:translateDirection==="sr-si"?C.tealDark:C.line}]}><Text style={[s.actionText,translateDirection==="sr-si"?{color:C.bg}:{color:C.white}]}>Serbian → සිංහල</Text></TouchableOpacity>
     </View>
     <TextInput accessibilityLabel={translateDirection==="si-sr"?"පරිවර්තනය සඳහා සිංහල වාක්‍යය ලියන්න":"පරිවර්තනය සඳහා Serbian වාක්‍යය ලියන්න"} value={translateInput} onChangeText={handleTranslateInputChange} maxLength={500} multiline placeholder={translateDirection==="si-sr"?"උදා: මට වතුර එකක් දෙන්න":"Na primer: Molim vas, jednu vodu."} placeholderTextColor={C.muted} style={s.translateInput}/>
     <TouchableOpacity accessibilityRole="button" accessibilityLabel={translateDirection==="si-sr"?"සිංහල වාක්‍යය Serbian භාෂාවට පරිවර්තනය කරන්න":"Serbian වාක්‍යය සිංහලට පරිවර්තනය කරන්න"} disabled={translateLoading||!translateInput.trim()} onPress={()=>translateText()} style={[s.action,{marginTop:10},(translateLoading||!translateInput.trim())&&{opacity:0.55}]}>
      {translateLoading?<View style={{flexDirection:"row",alignItems:"center",justifyContent:"center",gap:9}}><ActivityIndicator size="small" color={C.bg}/><Text style={s.actionText}>පරිවර්තනය කරමින්...</Text></View>:<Text style={s.actionText}>පරිවර්තනය කරන්න</Text>}
     </TouchableOpacity>
     {!!translateError&&<Text style={s.translateError}>{translateError}</Text>}
     {typeof translateOutput==="string"&&!!translateOutput.trim()&&<View style={s.translateResult}>
      <Text style={s.eyebrow}>{translateDirection==="si-sr"?"SERBIAN TRANSLATION":"සිංහල පරිවර්තනය"}</Text>
      <Text style={s.translateWord}>{translateOutput}</Text>
      {translateDirection==="si-sr"&&<Text style={s.sound}>සිංහලෙන් උච්චාරණය (ආසන්නව): {pronounceForCourse("Serbian",translateOutput)}</Text>}
      {translateDirection==="si-sr"&&<TouchableOpacity onPress={()=>speak(translateOutput,"Serbian")}><Text style={s.link}>🔊 Serbian හඬ අහන්න</Text></TouchableOpacity>}
      <TouchableOpacity onPress={copySerbianTranslation}><Text style={s.link}>{translateCopied?"පිටපත් කළා ✓":"පරිවර්තනය Copy කරන්න"}</Text></TouchableOpacity>
      <TouchableOpacity onPress={()=>{setTranslateInput("");setTranslateOutput("");setTranslateCopied(false);}}><Text style={s.link}>අලුත් වාක්‍යයක් ලියන්න</Text></TouchableOpacity>
     </View>}
     <View style={[s.quizCard,{marginTop:20}]}>
      <Text style={s.lessonHeading}>🎙️ Voice & Live Translation</Text>
      <Text style={s.sub}>හඬින් ලියන්න, දෙදෙනා අතර සජීවීව කතා කරන්න, නැත්නම් Continuous Listening භාවිතා කරන්න.</Text>
      <TouchableOpacity accessibilityRole="button" onPress={()=>{
       if(translateVoiceListeningRef.current)return;
       setConversationAutoMode(true);
       setConversationFullScreen(true);
       setConversationVoiceStatus("");
       setConversationVoiceError("");
       setConversationTranslationError("");
      }} style={[s.action,{marginTop:12}]}>
       <Text style={s.actionText}>💬 Full-screen Live Chat විවෘත කරන්න</Text>
      </TouchableOpacity>
      <TouchableOpacity accessibilityRole="button" onPress={()=>{
       if(translateVoiceListeningRef.current)return;
       setLiveListenFullScreen(true);
       setLiveListenError("");
       setLiveListenStatus("");
      }} style={[s.action,{marginTop:9,backgroundColor:C.panel2,borderColor:C.line,borderBottomColor:C.line}]}>
       <Text style={[s.actionText,{color:C.teal}]}>🎧 Continuous Live Listening විවෘත කරන්න</Text>
      </TouchableOpacity>
      <TouchableOpacity accessibilityRole="button" accessibilityState={{selected:translateVoiceListening}} disabled={translateLoading} onPress={translateVoiceListening?stopTranslateVoice:startTranslateVoice} style={[s.action,{marginTop:12,backgroundColor:translateVoiceListening?"#B84D55":C.panel2,borderColor:translateVoiceListening?"#B84D55":C.line,borderBottomColor:translateVoiceListening?"#87353D":C.line,flexDirection:"row",justifyContent:"center",alignItems:"center",gap:9}]}>
       <Text style={{fontSize:18,color:translateVoiceListening?"#FFFFFF":C.teal}}>{translateVoiceListening?"■":"🎙️"}</Text>
       <Text style={[s.actionText,{color:translateVoiceListening?"#FFFFFF":C.teal}]}>{translateVoiceListening?"කතා කිරීම නතර කරන්න":translateDirection==="si-sr"?"සිංහලෙන් කතා කරන්න":"Serbian වලින් කතා කරන්න"}</Text>
      </TouchableOpacity>
      {!!translateVoiceStatus&&<Text style={[s.sub,{color:translateVoiceListening?C.teal:C.muted}]}>{translateVoiceStatus}</Text>}
      {!!translateVoiceError&&<Text style={s.translateError}>{translateVoiceError}</Text>}
      <Text style={s.translateHint}>🎙️ කතා කරන අතරතුර හඳුනාගන්නා වචන textbox එකට පෙන්වයි. නතර කළාම වාක්‍යය ස්වයංක්‍රීයව පරිවර්තනය කරයි. හඬ හඳුනාගැනීම device එකේ speech service එක භාවිතා කරයි; app එක audio recording file එකක් ලෙස සුරකින්නේ නැහැ.</Text>
      <Text style={s.translateHint}>🔒 හඬ සහ වාක්‍ය පරිවර්තනය සඳහා device speech service සහ MyMemory සේවාව භාවිතා විය හැක. මුරපද, බැංකු විස්තර හෝ රහස්‍ය තොරතුරු ඇතුළත් නොකරන්න.</Text>
     </View>
     <View style={s.translateHistory}>
<View style={{flexDirection:"row",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8}}>
 <Text style={s.cardTitle}>මෑත පරිවර්තන ({translateHistory.length})</Text>
 {translateHistory.length>0&&<View style={{flexDirection:"row",flexWrap:"wrap",gap:6}}>
  {translateSelectionMode?<>
   <TouchableOpacity accessibilityRole="button" onPress={()=>setSelectedTranslateHistory(translateHistory.map(getTranslateHistoryKey))} style={s.historyAction}><Text style={s.historyActionText}>සියල්ල තෝරන්න</Text></TouchableOpacity>
   <TouchableOpacity accessibilityRole="button" disabled={selectedTranslateHistory.length===0} onPress={deleteSelectedTranslateHistory} style={[s.historyAction,{backgroundColor:C.gold,opacity:selectedTranslateHistory.length===0?0.45:1}]}><Text style={[s.historyActionText,{color:C.bg}]}>මකන්න ({selectedTranslateHistory.length})</Text></TouchableOpacity>
   <TouchableOpacity accessibilityRole="button" onPress={()=>{setTranslateSelectionMode(false);setSelectedTranslateHistory([]);}} style={s.historyAction}><Text style={s.historyActionText}>අවලංගු</Text></TouchableOpacity>
  </>:<>
   <TouchableOpacity accessibilityRole="button" onPress={()=>{setTranslateSelectionMode(true);setSelectedTranslateHistory([]);}} style={s.historyAction}><Text style={s.historyActionText}>තෝරන්න</Text></TouchableOpacity>
   <TouchableOpacity accessibilityRole="button" onPress={clearTranslateHistory} style={[s.historyAction,{backgroundColor:"#713B46"}]}><Text style={[s.historyActionText,{color:"#FFFFFF"}]}>සියල්ල මකන්න</Text></TouchableOpacity>
  </>}
 </View>}
</View>
{translateHistory.length===0?<Text style={s.sub}>ඔයා කළ පරිවර්තන මෙතැන පෙන්වයි.</Text>:translateHistory.map((item,i)=>{
 const key=getTranslateHistoryKey(item);
 const selected=selectedTranslateHistory.includes(key);
 return <View key={key||"history-"+i} style={s.historyItem}>
  <TouchableOpacity accessibilityRole="button" accessibilityLabel={translateSelectionMode?(selected?"තෝරාගෙන ඇත":"තෝරාගන්න"):"මෙම පරිවර්තනය නැවත බලන්න"} accessibilityState={{selected:translateSelectionMode&&selected}} onPress={()=>translateSelectionMode?toggleTranslateHistorySelection(item):openTranslateHistoryItem(item)} style={{flex:1,flexDirection:"row",alignItems:"flex-start",gap:9}}>
   {translateSelectionMode&&<Text style={{fontSize:21,color:C.teal,fontWeight:"900"}}>{selected?"☑":"☐"}</Text>}
   <View style={{flex:1}}>
    <Text style={s.historyHint}>{item.direction==="sr-si"?"Serbian → සිංහල":"සිංහල → Serbian"}</Text>
    <Text style={s.historySource}>{item.source}</Text>
    <Text style={s.historyResult}>{item.result}</Text>
    <Text style={s.historyHint}>{translateSelectionMode?(selected?"තෝරා ඇත":"තෝරාගැනීමට තට්ටු කරන්න"):"නැවත බලන්න"}</Text>
   </View>
  </TouchableOpacity>
  {!translateSelectionMode&&<TouchableOpacity accessibilityRole="button" accessibilityLabel="මෙම පරිවර්තනය මකන්න" onPress={()=>deleteTranslateHistoryItem(item)} style={{paddingHorizontal:9,paddingVertical:8,marginLeft:5}}><Text style={{fontSize:19}}>🗑️</Text></TouchableOpacity>}
 </View>;
})}
</View><Text style={s.sub}>පෞද්ගලිකත්වය: ඔබ ඇතුළත් කරන වාක්‍යය බාහිර පරිවර්තන සේවාවකට යවනු ලැබේ. මුරපද, බැංකු විස්තර හෝ වෙනත් රහස්‍ය තොරතුරු ඇතුළත් නොකරන්න.</Text><Text style={s.sub}>සටහන: මෙය අන්තර්ජාල සේවාවක් බැවින් සම්බන්ධතාවය අවශ්‍යයි; භාවිත සීමා තිබිය හැක. පරිවර්තනය සම්පූර්ණයෙන් නිවැරදි බව සහතික නැහැ.</Text>
   </View>}
   {tab==="progress"&&<View style={s.panel}><Text style={s.cardTitle}>🏆 {language} පාඨමාලා ප්‍රගතිය</Text><Text style={s.progress}>{percent}%</Text><View style={s.track}><View style={[s.fill,{width:percent+"%"}]}/></View><Text style={s.sub}>{count} / {words.length} වචන ඉගෙනගෙන ඇත.</Text><View style={s.stats}><View style={s.stat}><Text style={s.statNum}>{totalLessonsCompleted}/{totalCourseLessons}</Text><Text style={s.sub}>සම්පූර්ණ කළ පාඩම්</Text></View><View style={s.stat}><Text style={s.statNum}>{totalCourseLessons?Math.round(totalLessonsCompleted/totalCourseLessons*100):0}%</Text><Text style={s.sub}>පාඩම් ප්‍රගතිය</Text></View></View><Text style={s.lessonHeading}>CEFR මට්ටම් අනුව ප්‍රගතිය</Text>{courseLessonProgress.map(item=><View key={item.level} style={{marginTop:12}}><View style={{flexDirection:"row",justifyContent:"space-between"}}><Text style={s.cardTitle}>{item.level}</Text><Text style={s.sub}>{item.completed}/{item.total} · {item.percent}%</Text></View><View style={s.track}><View style={[s.fill,{width:item.percent+"%"}]}/></View></View>)}<Text style={s.sub}>පාඩමක් සම්පූර්ණ ලෙස සටහන් වන්නේ එහි සියලු පුහුණු ප්‍රශ්න සහ සවන් දීමේ අභ්‍යාස පරීක්ෂා කළ පසුවයි. භාෂා දෙකේ ප්‍රගතිය වෙන වෙනම සුරැකේ.</Text></View>}
   {tab==="support"&&<View style={s.panel}>
    <Text style={s.eyebrow}>BASANOVA · HELP & FEEDBACK</Text>
    <Text style={s.cardTitle}>🐞 Crash / Bug Report</Text>
    <Text style={s.sub}>App එක crash වුණාද, error එකක්ද, නැත්නම් වචනයක උච්චාරණය වැරදිද? මෙතැන විස්තර ලියලා share කරන්න පුළුවන්.</Text>
    <Text style={s.lessonHeading}>වාර්තා වර්ගය</Text>
    <View style={{flexDirection:"row",flexWrap:"wrap",gap:8,marginTop:8}}>
     {[["crash","💥 Crash"],["bug","🐞 Bug"],["pronunciation","🗣️ උච්චාරණය"],["other","💬 වෙනත්"]].map(([value,label])=><TouchableOpacity key={value} accessibilityRole="button" accessibilityState={{selected:reportType===value}} onPress={()=>{setReportType(value);setReportStatus("");}} style={[s.reportChip,reportType===value&&s.reportChipActive]}><Text style={[s.reportChipText,reportType===value&&s.reportChipTextActive]}>{label}</Text></TouchableOpacity>)}
    </View>
    <Text style={s.lessonHeading}>මොකක්ද සිදුවුණේ?</Text>
    <TextInput accessibilityLabel="දෝෂය පිළිබඳ විස්තරය" value={reportDetails} onChangeText={setReportDetails} placeholder="දෝෂය ගැන කෙටියෙන් ලියන්න..." placeholderTextColor={C.muted} multiline style={s.reportInput}/>
    <Text style={s.lessonHeading}>දෝෂය ඇතිවන පියවර (තිබේ නම්)</Text>
    <TextInput accessibilityLabel="දෝෂය ඇතිවන පියවර" value={reportSteps} onChangeText={setReportSteps} placeholder="1. Home වෙත යන්න  2. Book ඔබන්න..." placeholderTextColor={C.muted} multiline style={s.reportInput}/>
    <Text style={s.lessonHeading}>ඔබ බලාපොරොත්තු වූ දේ</Text>
    <TextInput accessibilityLabel="බලාපොරොත්තු වූ ප්‍රතිඵලය" value={reportExpected} onChangeText={setReportExpected} placeholder="නිවැරදිව සිදුවිය යුත්තේ කුමක්ද?" placeholderTextColor={C.muted} multiline style={s.reportInput}/>
    <Text style={s.lessonHeading}>ඇත්තටම සිදුවූ දේ</Text>
    <TextInput accessibilityLabel="ඇත්තටම සිදුවූ ප්‍රතිඵලය" value={reportActual} onChangeText={setReportActual} placeholder="තිරයේ පෙන්වූ දේ / error message..." placeholderTextColor={C.muted} multiline style={s.reportInput}/>
    <View style={s.note}>
     <Text style={s.noteTitle}>🔒 Privacy සහ Crash Logs</Text>
     <Text style={s.sub}>අවසාන JavaScript errors {reportEvents.length}ක් දක්වා මේ phone එකේ පමණක් තබාගනී. ඔබ “Share Report” ඔබන තුරු කිසිවක් ස්වයංක්‍රීයව යවන්නේ නැහැ. Share මෙනුවෙන් WhatsApp, Gmail හෝ ඔබ කැමති ක්‍රමය තෝරන්න. Password සහ token වැනි රහස්‍ය දත්ත report එකෙන් ඉවත් කරයි.</Text>
    </View>
    {reportStatus?<Text style={s.updateStatus}>{reportStatus}</Text>:null}
    <Action onPress={shareSupportReport}>📤 Report එක Share කරන්න</Action>
    <Action secondary onPress={async()=>{await clearDiagnosticEvents();setReportEvents([]);setReportStatus("මේ device එකේ සුරැකි diagnostic logs මකා දැමුවා.");}}>🧹 සුරැකි Crash Logs මකන්න</Action>
    <Action secondary onPress={()=>setTab("home")}>← Home වෙත ආපසු</Action>
   </View>}
   {tab==="teacher"&&<View style={s.panel}><Text style={{fontSize:36}}>🤖</Text><Text style={s.cardTitle}>🤖 ඔබේ {language} AI ගුරුතුමා</Text><Text style={s.sub}>මෙය දැනට AI Teacher preview එකකි. සජීවී AI සංවාද සහ කතා හඳුනාගැනීම ඊළඟ අදියරේදී ආරක්ෂිත backend එකක් හරහා සම්බන්ධ කරමු.</Text><Action onPress={()=>speak(language==="Serbian"?"Zdravo, kako si?":"Hello, how are you?",language)}>🔊 {language} හඬ අහන්න</Action></View>}
   {!lessonFullScreen&&<Text style={s.footer}>Created by Madhuranga Yasanath</Text>}</ScreenTransition>
  </MainContentContainer>
  {!lessonFullScreen&&<View style={s.nav}>{[["home","⌂","මුල්"],["speak","◉","කතා"],["learn","▤","පාඩම්"],["vocabulary","▣","පොත"],["translate","文","පරිවර්තකය"],["teacher","◎","AI ගුරු"],["progress","▥","ප්‍රගතිය"]].map(([id,ic,label])=><TouchableOpacity key={id} accessibilityRole="button" accessibilityLabel={label} accessibilityState={{selected:tab===id}} onPress={()=>{if(id!=="vocabulary"){vocabularyLoadToken.current+=1;setVocabularyEntries([]);setVocabularyLoading(false);setVocabularyProgress(0);}if(id==="vocabulary"){setVocabLevel(activeCourseLevel);setVocabDisplayLimit(30);setVocabLetter("ALL");setVocabSearch("");setVocabReloadNonce(value=>value+1);}if(id!=="translate"&&translateAbortRef.current){translateAbortRef.current.abort();translateAbortRef.current=null;setTranslateLoading(false);}setTab(id);}} style={s.navItem}><View style={s.navIconBox}><Text style={[s.navIcon,tab===id&&{color:C.teal}]}>{ic}</Text></View><Text numberOfLines={2} style={[s.navLabel,tab===id&&{color:C.teal}]}>{label}</Text><View style={[s.navIndicator,tab===id&&s.navIndicatorActive]}/></TouchableOpacity>)}</View>}
 </>}
 </>}
 <AppDialog dialog={appDialog} onClose={closeAppDialog} colors={C}/>
 </SafeAreaView></ThemeContext.Provider></SafeAreaProvider>;
}
export default function App(){
 useEffect(()=>{installGlobalErrorCapture();},[]);
 return <AppErrorBoundary appVersion={APP_VERSION}><AppCore/></AppErrorBoundary>;
}
const makeStyles=(C)=>StyleSheet.create({
 safe:{flex:1,backgroundColor:C.bg},vocabSummary:{alignItems:"center",backgroundColor:C.panel2,borderRadius:14,padding:12,marginTop:14},vocabCount:{fontSize:30,fontWeight:"900",color:C.teal},vocabSearch:{backgroundColor:C.bg,borderWidth:1,borderColor:C.line,borderRadius:12,padding:13,color:C.white,fontSize:14,marginTop:14},vocabLetter:{minHeight:44,justifyContent:"center",paddingHorizontal:13,paddingVertical:9,borderRadius:10,backgroundColor:C.bg,borderWidth:1,borderColor:C.line,borderBottomWidth:2,borderBottomColor:C.panel2,elevation:1},vocabLetterActive:{backgroundColor:C.teal,borderColor:C.teal},vocabLetterText:{color:C.muted,fontWeight:"800"},vocabLetterTextActive:{color:C.bg},vocabEntry:{backgroundColor:C.bg,borderWidth:1,borderColor:C.line,borderRadius:14,borderBottomWidth:2,borderBottomColor:C.panel2,padding:13,marginTop:11},vocabEntryTop:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",gap:8},vocabWord:{fontSize:18,fontWeight:"900",color:C.white,flex:1},vocabSource:{fontSize:9,color:C.gold,fontWeight:"800"},vocabMeaning:{fontSize:15,color:C.white,fontWeight:"800",marginTop:8},vocabExample:{backgroundColor:C.panel2,borderRadius:11,padding:11,marginTop:11},vocabExampleText:{fontSize:14,color:C.teal,fontWeight:"800"},vocabAudio:{alignSelf:"flex-start",paddingTop:2},reportChip:{paddingHorizontal:12,paddingVertical:10,borderRadius:12,backgroundColor:C.bg,borderWidth:1,borderColor:C.line,borderBottomWidth:2,borderBottomColor:C.panel2,elevation:2},reportChipActive:{backgroundColor:C.teal,borderColor:C.teal},reportChipText:{fontSize:12,fontWeight:"800",color:C.muted},reportChipTextActive:{color:C.bg},reportInput:{minHeight:66,maxHeight:160,textAlignVertical:"top",backgroundColor:C.bg,borderWidth:1,borderColor:C.line,borderRadius:12,padding:12,color:C.white,fontSize:14,lineHeight:21,marginTop:8},letterRow:{flexDirection:"row",alignItems:"center",gap:12,paddingVertical:12,borderBottomWidth:1,borderBottomColor:C.line},letterPair:{width:64,alignItems:"center",justifyContent:"center",backgroundColor:C.panel2,borderRadius:12,paddingVertical:8},letter:{fontSize:22,fontWeight:"900",color:C.teal},cyrillic:{fontSize:13,color:C.gold,marginTop:2},header:{width:"100%",maxWidth:860,alignSelf:"center",paddingHorizontal:22,paddingTop:12,paddingBottom:15,flexDirection:"row",justifyContent:"space-between",alignItems:"center"},brand:{fontSize:28,fontWeight:"900",color:C.white},tagline:{fontSize:11,color:C.muted,marginTop:3},content:{width:"100%",maxWidth:860,alignSelf:"center",paddingHorizontal:20,paddingBottom:36},lessonScreenContent:{flex:1,minHeight:0,width:"100%",paddingHorizontal:0,paddingBottom:0,alignSelf:"stretch"},greeting:{fontSize:25,fontWeight:"900",color:C.white,marginTop:18,lineHeight:34},sub:{fontSize:13,color:C.muted,lineHeight:21,marginTop:7},course:{backgroundColor:C.panel,padding:18,borderRadius:20,borderWidth:1,borderColor:C.line,borderBottomWidth:3,borderBottomColor:C.panel2,flexDirection:"row",alignItems:"center",gap:13,marginTop:16,shadowColor:"#000000",shadowOffset:{width:0,height:3},shadowOpacity:0.19,shadowRadius:4,elevation:3},flag:{fontSize:34},courseTitle:{fontSize:21,fontWeight:"900",color:C.white},level:{fontSize:9,color:C.gold,fontWeight:"900",letterSpacing:1.3,marginTop:9},arrow:{fontSize:27,color:C.teal},note:{backgroundColor:C.panel2,padding:17,borderRadius:16,marginTop:20},noteTitle:{fontSize:14,color:C.white,fontWeight:"800"},footer:{textAlign:"center",fontSize:10,color:C.muted,marginTop:30},courseBar:{width:"100%",maxWidth:860,alignSelf:"center",marginBottom:4,paddingHorizontal:20,paddingVertical:12,borderRadius:13,backgroundColor:C.panel2,flexDirection:"row",justifyContent:"space-between",alignItems:"center"},courseBarText:{color:C.teal,fontWeight:"900",fontSize:11},switch:{color:C.gold,fontSize:11,fontWeight:"800"},hero:{backgroundColor:C.panel,padding:21,borderRadius:22,borderWidth:1,borderColor:C.line,borderBottomWidth:3,borderBottomColor:C.panel2,marginTop:20,shadowColor:"#000000",shadowOffset:{width:0,height:4},shadowOpacity:0.22,shadowRadius:5,elevation:4},eyebrow:{fontSize:10,fontWeight:"900",letterSpacing:1.6,color:C.teal},heroTitle:{fontSize:26,fontWeight:"900",color:C.white,lineHeight:35,marginTop:14},action:{backgroundColor:C.teal,padding:14,borderRadius:13,alignItems:"center",marginTop:15,borderWidth:1,borderColor:C.teal,borderBottomWidth:4,borderBottomColor:C.tealDark,shadowColor:"#000000",shadowOffset:{width:0,height:3},shadowOpacity:0.12,shadowRadius:2,elevation:1},actionText:{fontSize:14,fontWeight:"900",color:C.ink},secondary:{backgroundColor:C.panel2,borderWidth:1,borderColor:C.line,borderBottomWidth:3,borderBottomColor:C.line,shadowColor:"#000000",shadowOffset:{width:0,height:2},shadowOpacity:0.12,shadowRadius:2,elevation:2},stats:{flexDirection:"row",gap:12,marginTop:15},stat:{flex:1,backgroundColor:C.panel,padding:17,borderRadius:17,borderWidth:1,borderColor:C.line,borderBottomWidth:3,borderBottomColor:C.panel2,shadowColor:"#000000",shadowOffset:{width:0,height:2},shadowOpacity:0.16,shadowRadius:3,elevation:2},statNum:{fontSize:25,fontWeight:"900",color:C.white},teacher:{flexDirection:"row",alignItems:"center",gap:12,backgroundColor:C.panel2,padding:16,borderRadius:17,marginTop:14},cardTitle:{fontSize:17,fontWeight:"900",color:C.white},panel:{backgroundColor:C.panel,padding:20,borderRadius:20,borderWidth:1,borderColor:C.line,marginTop:18,shadowColor:"#000000",shadowOffset:{width:0,height:2},shadowOpacity:0.13,shadowRadius:3,elevation:2},word:{fontSize:39,fontWeight:"900",color:C.white,textAlign:"center",marginTop:25},sound:{fontSize:13,color:C.gold,textAlign:"center",marginTop:8},meaning:{fontSize:19,color:C.white,textAlign:"center",fontWeight:"800",marginTop:12},meaningSmall:{fontSize:13,color:C.gold,fontWeight:"800",marginTop:3},soundGuide:{marginTop:20,gap:10},lessonCard:{backgroundColor:C.bg,padding:15,borderRadius:16,borderWidth:1,borderColor:C.line,borderBottomWidth:3,borderBottomColor:C.panel2,marginTop:15},lessonHeading:{fontSize:15,fontWeight:"900",color:C.gold,marginTop:20,marginBottom:8},lessonWord:{paddingVertical:11,borderBottomWidth:1,borderBottomColor:C.line},lessonSerbian:{fontSize:17,fontWeight:"900",color:C.white,marginTop:4},lessonExample:{fontSize:14,fontWeight:"800",color:C.teal,marginTop:9},dialogueLine:{flexDirection:"row",alignItems:"center",gap:10,paddingVertical:10,borderBottomWidth:1,borderBottomColor:C.line},quizCard:{backgroundColor:C.panel2,padding:13,borderRadius:13,borderWidth:1,borderColor:C.line,borderBottomWidth:3,borderBottomColor:C.line,marginTop:12},quizOption:{padding:11,borderRadius:10,borderWidth:1,borderColor:C.line,borderBottomWidth:2,borderBottomColor:C.panel2,marginTop:8},quizSelected:{borderColor:C.teal,backgroundColor:C.panel},quizCorrect:{borderColor:"#3BBF87",backgroundColor:"#153D36"},quizWrong:{borderColor:"#D96B6B",backgroundColor:"#482A31"},quizOptionText:{color:C.white,fontSize:13,fontWeight:"700"},soundCard:{backgroundColor:C.bg,padding:14,borderRadius:14,borderWidth:1,borderColor:C.line},soundHead:{flexDirection:"row",alignItems:"center",gap:12},soundLetters:{fontSize:22,fontWeight:"900",color:C.teal,minWidth:75},soundName:{fontSize:14,fontWeight:"800",color:C.white},example:{backgroundColor:C.bg,padding:15,borderRadius:15,marginTop:18},exampleWord:{fontSize:17,color:C.white,fontWeight:"800",marginTop:9},translateInput:{minHeight:88,maxHeight:152,textAlignVertical:"top",backgroundColor:C.bg,borderWidth:1,borderColor:C.line,borderRadius:14,padding:13,color:C.white,fontSize:15,lineHeight:23,marginTop:10},translateResult:{backgroundColor:C.bg,borderWidth:1,borderColor:C.line,borderRadius:15,padding:15,marginTop:18},translateHistory:{marginTop:22},historyItem:{backgroundColor:C.bg,borderWidth:1,borderColor:C.line,borderRadius:12,padding:12,marginTop:9,flexDirection:"row",alignItems:"center",gap:8},historySource:{fontSize:13,color:C.muted},historyResult:{fontSize:15,color:C.white,fontWeight:"800",marginTop:5},historyHint:{fontSize:10,color:C.teal,marginTop:5},historyAction:{backgroundColor:C.panel2,borderWidth:1,borderColor:C.line,borderRadius:9,borderBottomWidth:2,borderBottomColor:C.line,paddingHorizontal:9,paddingVertical:8,elevation:2},historyActionText:{fontSize:10,fontWeight:"900",color:C.teal},translateWord:{fontSize:22,fontWeight:"900",color:C.white,lineHeight:32,marginTop:12},translateError:{color:"#FF8A8A",fontSize:13,marginTop:12},translateHint:{color:C.gold,fontSize:12,lineHeight:19,marginTop:10,backgroundColor:C.panel2,borderRadius:10,padding:11},link:{color:C.teal,fontWeight:"800",marginTop:12},progress:{fontSize:48,color:C.teal,fontWeight:"900",marginTop:18},track:{height:9,backgroundColor:C.bg,borderRadius:8,overflow:"hidden",marginVertical:14},fill:{height:9,backgroundColor:C.teal},themeToggle:{paddingHorizontal:12,paddingVertical:9,backgroundColor:C.panel2,borderRadius:12,borderWidth:1,borderColor:C.line,borderBottomWidth:3,borderBottomColor:C.line,shadowColor:"#000000",shadowOffset:{width:0,height:2},shadowOpacity:0.16,shadowRadius:2,elevation:3},themeToggleText:{fontSize:12,fontWeight:"900",color:C.teal},missionPanel:{backgroundColor:C.panel2,padding:17,borderRadius:18,borderWidth:1,borderColor:C.line,marginTop:16},missionTop:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},xp:{fontSize:14,fontWeight:"900",color:C.gold},missionRow:{flexDirection:"row",alignItems:"center",paddingVertical:12,borderBottomWidth:1,borderBottomColor:C.line,gap:9},missionCheck:{fontSize:18},missionText:{flex:1,color:C.white,fontSize:13,fontWeight:"700"},missionDone:{textDecorationLine:"line-through",color:C.muted},missionXp:{color:C.gold,fontSize:11,fontWeight:"900"},nav:{width:"100%",maxWidth:860,alignSelf:"center",flexDirection:"row",paddingHorizontal:4,paddingTop:6,paddingBottom:6,backgroundColor:C.nav,borderTopWidth:1,borderTopColor:C.line,shadowColor:"#000000",shadowOffset:{width:0,height:-3},shadowOpacity:0.16,shadowRadius:4,elevation:8},navItem:{flex:1,minWidth:0,minHeight:62,alignItems:"center",justifyContent:"center",paddingHorizontal:0,paddingVertical:3,borderRadius:12},navIconBox:{width:28,height:26,alignItems:"center",justifyContent:"center"},navIcon:{fontSize:18,lineHeight:22,color:C.muted,fontWeight:"800",textAlign:"center",textAlignVertical:"center",includeFontPadding:false},navLabel:{fontSize:9,lineHeight:12,minHeight:22,color:C.muted,fontWeight:"800",textAlign:"center",textAlignVertical:"center",includeFontPadding:false},navIndicator:{width:18,height:3,borderRadius:3,marginTop:2,backgroundColor:C.nav},navIndicatorActive:{backgroundColor:C.teal},updatePanel:{backgroundColor:C.panel2,padding:15,borderRadius:17,borderWidth:1,borderColor:C.line,marginTop:14},versionTag:{fontSize:11,fontWeight:"900",color:C.gold},updateStatus:{fontSize:12,fontWeight:"800",color:C.teal,marginTop:8},updateAvailable:{fontSize:13,fontWeight:"900",color:C.gold,marginTop:8},updateButton:{marginTop:2,paddingHorizontal:6,paddingVertical:12},updateButtonPrimary:{backgroundColor:C.gold}
});