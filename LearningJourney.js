import React, { useEffect, useState } from "react";
import { Animated, BackHandler, Easing, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import LessonPager from "./LessonPager";

const LEVELS = [
 {level:"A1",name:"Beginner",si:"ආරම්භක මට්ටම",icon:"🌱"},
 {level:"A2",name:"Elementary",si:"මූලික දැනුම",icon:"🌿"},
 {level:"B1",name:"Intermediate",si:"මැද මට්ටම",icon:"🧭"},
 {level:"B2",name:"Upper Intermediate",si:"ඉහළ මැද මට්ටම",icon:"🚀"},
 {level:"C1",name:"Advanced",si:"උසස් මට්ටම",icon:"🏅"},
 {level:"C2",name:"Mastery",si:"ප්‍රවීණ මට්ටම",icon:"🏆"}
];
const LESSON_ICONS=["👋","🌍","🎧","📚","🗣️","🧠","🧭","☕","🏠","🛍️","🚉","💼"];
const makeStyles=C=>StyleSheet.create({
 root:{width:"100%",paddingBottom:14},
 fullScreenRoot:{flex:1,width:"100%",backgroundColor:C.bg,paddingHorizontal:14,paddingTop:8,paddingBottom:8},
 lessonTopRow:{flexDirection:"row",alignItems:"center",gap:12,paddingBottom:10,borderBottomWidth:1,borderBottomColor:C.line},
 lessonMeta:{flex:1,minWidth:0},
 lessonPagerContainer:{flex:1,minHeight:0,width:"100%",paddingTop:10},
 routeRunner:{position:"absolute",right:-7,top:7,fontSize:17},
 nodeActive:{backgroundColor:C.gold,borderColor:C.gold},
 lockedCard:{opacity:0.48},
 levelIconActive:{borderWidth:2,borderColor:C.gold},
 lockLabel:{fontSize:10,color:C.muted,fontWeight:"900",marginTop:7},
 nextLabel:{fontSize:10,color:C.gold,fontWeight:"900",marginTop:7},
 pathGlow:{height:5,backgroundColor:C.gold,borderRadius:5,marginTop:5},
 topRow:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",marginTop:8,marginBottom:14},
 eyebrow:{fontSize:10,fontWeight:"900",letterSpacing:1.4,color:C.gold},
 heading:{fontSize:26,lineHeight:33,fontWeight:"900",color:C.white,marginTop:7},
 subtitle:{fontSize:13,lineHeight:21,color:C.muted,marginTop:7},
 back:{minHeight:40,justifyContent:"center",paddingHorizontal:13,borderRadius:12,backgroundColor:C.panel2,borderWidth:1,borderColor:C.line,borderBottomWidth:3,borderBottomColor:C.line},
 backText:{fontSize:12,fontWeight:"900",color:C.teal},
 hero:{backgroundColor:C.panel2,borderRadius:24,borderWidth:1,borderColor:C.line,padding:19,marginTop:8,overflow:"hidden"},
 heroTop:{flexDirection:"row",alignItems:"center",justifyContent:"space-between"},
 heroIcon:{width:66,height:66,borderRadius:22,backgroundColor:C.panel,alignItems:"center",justifyContent:"center",borderWidth:1,borderColor:C.line},
 heroEmoji:{fontSize:37},
 heroTitle:{fontSize:22,lineHeight:29,fontWeight:"900",color:C.white,marginTop:13},
 heroCaption:{color:C.muted,fontSize:12,lineHeight:20,marginTop:7},
 heroButton:{alignSelf:"flex-start",marginTop:14,paddingVertical:12,paddingHorizontal:16,borderRadius:13,backgroundColor:C.teal,borderWidth:1,borderColor:C.teal,borderBottomWidth:4,borderBottomColor:C.tealDark,elevation:3},
 heroButtonText:{color:C.ink,fontSize:13,fontWeight:"900"},
 sectionTitle:{fontSize:17,fontWeight:"900",color:C.white,marginTop:22,marginBottom:5},
 sectionHint:{fontSize:11,lineHeight:18,color:C.muted,marginBottom:9},
 pathRow:{flexDirection:"row",alignItems:"stretch",minHeight:104},
 rail:{width:43,alignItems:"center"},
 node:{width:37,height:37,borderRadius:19,alignItems:"center",justifyContent:"center",backgroundColor:C.teal,borderWidth:3,borderColor:C.panel,elevation:3},
 nodeText:{color:C.ink,fontWeight:"900",fontSize:11},
 railLine:{width:4,flex:1,minHeight:55,backgroundColor:C.line,marginTop:2,borderRadius:3},
 levelCard:{flex:1,flexDirection:"row",alignItems:"center",padding:13,marginBottom:11,borderRadius:17,borderWidth:1,borderColor:C.line,borderBottomWidth:3,borderBottomColor:C.line,backgroundColor:C.panel,elevation:2},
 levelIcon:{width:47,height:47,borderRadius:15,alignItems:"center",justifyContent:"center",backgroundColor:C.panel2,marginRight:12},
 levelEmoji:{fontSize:25},
 levelName:{fontSize:15,color:C.white,fontWeight:"900"},
 levelSub:{fontSize:11,color:C.muted,marginTop:4},
 levelMeta:{fontSize:10,color:C.gold,fontWeight:"900",marginTop:7},
 arrow:{fontSize:25,color:C.gold,marginLeft:7},
 shortcutGrid:{flexDirection:"row",flexWrap:"wrap",gap:9,marginTop:11},
 shortcut:{width:"48%",minHeight:82,backgroundColor:C.panel,borderRadius:15,borderWidth:1,borderColor:C.line,borderBottomWidth:3,borderBottomColor:C.line,padding:12,justifyContent:"center"},
 shortcutIcon:{fontSize:22},
 shortcutLabel:{color:C.white,fontSize:12,fontWeight:"900",marginTop:6},
 card:{backgroundColor:C.panel,borderRadius:18,padding:14,marginTop:10,borderWidth:1,borderColor:C.line,borderBottomWidth:3,borderBottomColor:C.line,flexDirection:"row",alignItems:"center",elevation:1},
 cardIcon:{width:48,height:48,borderRadius:15,backgroundColor:C.panel2,alignItems:"center",justifyContent:"center",marginRight:12},
 cardEmoji:{fontSize:24},
 cardTitle:{fontSize:14,fontWeight:"900",color:C.white,lineHeight:20},
 cardSub:{fontSize:11,lineHeight:17,color:C.muted,marginTop:4},
 cardMeta:{fontSize:10,color:C.gold,fontWeight:"900",marginTop:7},
 cardArrow:{fontSize:23,color:C.gold,marginLeft:7},
 pillRow:{flexDirection:"row",gap:7,marginTop:13,paddingBottom:4},
 pill:{minWidth:48,height:42,alignItems:"center",justifyContent:"center",paddingHorizontal:11,borderRadius:12,backgroundColor:C.panel,borderWidth:1,borderColor:C.line,borderBottomWidth:3,borderBottomColor:C.line},
 pillActive:{backgroundColor:C.teal,borderColor:C.teal,borderBottomColor:C.tealDark},
 pillText:{color:C.muted,fontSize:11,fontWeight:"900"},
 pillTextActive:{color:C.ink},
 summary:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",backgroundColor:C.panel2,borderRadius:15,padding:13,marginTop:14},
 summaryNum:{fontSize:22,fontWeight:"900",color:C.white},
 summaryText:{fontSize:10,color:C.muted,marginTop:3},
 stars:{fontSize:12,color:C.gold,marginTop:5},
 placementCard:{backgroundColor:C.panel,borderRadius:22,borderWidth:1,borderColor:C.line,padding:17,marginTop:12},
 choice:{minWidth:"29%",flexGrow:1,paddingVertical:12,alignItems:"center",borderRadius:12,backgroundColor:C.panel2,borderWidth:1,borderColor:C.line,borderBottomWidth:3,borderBottomColor:C.line},
 choiceActive:{backgroundColor:C.teal,borderColor:C.teal,borderBottomColor:C.tealDark},
 choiceText:{fontSize:13,fontWeight:"900",color:C.white},
 choiceTextActive:{color:C.ink},
 question:{backgroundColor:C.panel2,padding:13,borderRadius:14,marginTop:11,borderWidth:1,borderColor:C.line},
 questionText:{color:C.white,fontSize:13,fontWeight:"800",lineHeight:20},
 option:{padding:11,borderRadius:11,backgroundColor:C.panel,borderWidth:1,borderColor:C.line,marginTop:7},
 optionText:{color:C.white,fontSize:12,lineHeight:18},
 notice:{borderRadius:15,padding:13,backgroundColor:C.panel2,marginTop:13,borderWidth:1,borderColor:C.line},
 noticeText:{color:C.muted,fontSize:11,lineHeight:18}
});

export default function LearningJourney({
 language,placementComplete,placementStep,setPlacementStep,placementLevel,setPlacementLevel,
 placementQuestions,placementAnswers,setPlacementAnswers,startFromZero,completePlacement,
 activeCourseLevel,setActiveCourseLevel,activeLessonIndex,setActiveLessonIndex,
 getCourseLesson,getCourseLessonCount,getListeningForLesson,lesson,listening,
 answers,setAnswers,checked,setChecked,complete,onComplete,speak,pronounce,colors,
 onOpenAlphabet,onOpenVerb,onOpenVocabulary,onOpenSpeaking,onOpenProgress,onFullScreenChange
}) {
 const [screen,setScreen]=useState(placementComplete?"journey":"placement");
 const styles=React.useMemo(()=>makeStyles(colors),[colors]);
 const routePulse=React.useRef(new Animated.Value(0)).current;
 useEffect(()=>{setScreen(placementComplete?"journey":"placement");},[placementComplete]);
 useEffect(()=>{onFullScreenChange?.(screen==="lesson");},[screen,onFullScreenChange]);
 useEffect(()=>()=>{onFullScreenChange?.(false);},[onFullScreenChange]);
 useEffect(()=>{
  if(screen!=="lesson")return undefined;
  const subscription=BackHandler.addEventListener("hardwareBackPress",()=>{setScreen("lessons");return true;});
  return ()=>subscription.remove();
 },[screen]);
 useEffect(()=>{
  if(screen!=="journey")return undefined;
  const pulse=Animated.loop(Animated.sequence([
   Animated.timing(routePulse,{toValue:1,duration:820,easing:Easing.inOut(Easing.quad),useNativeDriver:true}),
   Animated.timing(routePulse,{toValue:0,duration:820,easing:Easing.inOut(Easing.quad),useNativeDriver:true})
  ]));
  pulse.start();
  return ()=>{pulse.stop();routePulse.setValue(0);};
 },[screen,routePulse]);
 const totalLessons=getCourseLessonCount(language,activeCourseLevel);
 const lessonRows=screen==="lessons"?Array.from({length:totalLessons},(_,lessonIndex)=>{
  const item=getCourseLesson(language,activeCourseLevel,lessonIndex);
  if(!item)return null;
  const practice=item.practice||[];
  const practiceChecked=practice.filter((q,qi)=>checked?.[item.id+"-"+qi]===true).length;
  const practiceComplete=practice.length>0&&practice.every((q,qi)=>{
   const key=item.id+"-"+qi;return checked?.[key]===true&&answers?.[key]===q.answer;
  });
  const listen=getListeningForLesson(activeCourseLevel,lessonIndex,item);
  const listeningComplete=!listen||(checked?.[item.id+"-listen"]===true&&answers?.[item.id+"-listen"]===listen.answer);
  const lessonComplete=(!practice.length||practiceComplete)&&listeningComplete;
  return {lesson:item,index:lessonIndex,practiceChecked,questionCount:practice.length+(listen?1:0),isComplete:lessonComplete,isCurrent:lessonIndex===activeLessonIndex};
 }).filter(Boolean):[];
 const nextOpenIndex=lessonRows.findIndex(item=>!item.isComplete);
 const unlockedThrough=nextOpenIndex===-1?totalLessons-1:nextOpenIndex;
 lessonRows.forEach(item=>{item.isLocked=item.index>unlockedThrough;item.isNext=item.index===nextOpenIndex;});
 const openLevel=level=>{setActiveCourseLevel(level);setActiveLessonIndex(0);setScreen("lessons");};
 const openLesson=index=>{const target=lessonRows.find(item=>item.index===index);if(target?.isLocked)return;setActiveLessonIndex(index);setScreen("lesson");};
 const backButton=(label,onPress)=><TouchableOpacity accessibilityRole="button" onPress={onPress} style={styles.back}><Text style={styles.backText}>{label}</Text></TouchableOpacity>;
 const langTitle=language==="Serbian"?"Serbian":"English";

 if(screen==="placement")return <View style={styles.root}>
  <View style={styles.hero}><View style={styles.heroTop}><View style={{flex:1,paddingRight:10}}>
   <Text style={styles.eyebrow}>BASANOVA · YOUR LANGUAGE JOURNEY</Text>
   <Text style={styles.heroTitle}>ඔබේ ඉගෙනුම් ගමන ආරම්භ කරමු!</Text>
   <Text style={styles.heroCaption}>පටන් ගන්න මට්ටම තෝරන්න. අවශ්‍ය නම් කෙටි පරීක්ෂණයකින් ඔබට ගැළපෙන මට්ටම හඳුනාගන්න.</Text>
  </View><View style={styles.heroIcon}><Text style={styles.heroEmoji}>🗺️</Text></View></View></View>
  <View style={styles.placementCard}>
   <Text style={styles.sectionTitle}>🎯 ඔබේ මට්ටම තෝරන්න</Text>
   <View style={{flexDirection:"row",flexWrap:"wrap",gap:8,marginTop:11}}>
    {LEVELS.map(item=><TouchableOpacity key={item.level} accessibilityRole="button" accessibilityState={{selected:placementLevel===item.level}} onPress={()=>setPlacementLevel(item.level)} style={[styles.choice,placementLevel===item.level&&styles.choiceActive]}>
     <Text style={[styles.choiceText,placementLevel===item.level&&styles.choiceTextActive]}>{item.level}</Text><Text style={[styles.noticeText,{marginTop:3}]}>{item.name}</Text>
    </TouchableOpacity>)}
   </View>
   {placementStep==="choose"?<>
    <TouchableOpacity accessibilityRole="button" onPress={startFromZero} style={styles.heroButton}><Text style={styles.heroButtonText}>🌱 මුල සිට පටන් ගන්න · A1</Text></TouchableOpacity>
    <TouchableOpacity accessibilityRole="button" onPress={()=>{setPlacementAnswers({});setPlacementStep("test");}} style={[styles.heroButton,{backgroundColor:colors.panel,borderColor:colors.line,borderBottomColor:colors.line}]}><Text style={[styles.heroButtonText,{color:colors.teal}]}>📝 {placementLevel} කෙටි පරීක්ෂණය</Text></TouchableOpacity>
    <View style={styles.notice}><Text style={styles.noticeText}>ඔබ නවකයෙක් නම් A1 තෝරන්න. දැනටමත් භාෂාව දන්නවා නම් පරීක්ෂණය කරලා සුදුසු මට්ටමෙන් පටන් ගන්න.</Text></View>
   </>:<>
    <Text style={styles.subtitle}>{placementLevel} · ප්‍රශ්න {placementQuestions.length} · පිළිතුරු තෝරන්න</Text>
    {placementQuestions.map((question,qi)=><View key={"placement-"+qi} style={styles.question}>
     <Text style={styles.questionText}>{qi+1}. {question.prompt}</Text>
     {question.options.map((option,oi)=><TouchableOpacity key={"placement-option-"+qi+"-"+oi} accessibilityRole="button" accessibilityState={{selected:placementAnswers?.[qi]===oi}} onPress={()=>setPlacementAnswers(value=>({...value,[qi]:oi}))} style={[styles.option,placementAnswers?.[qi]===oi&&{borderColor:colors.teal,backgroundColor:colors.panel2}]}><Text style={styles.optionText}>{String.fromCharCode(65+oi)}. {option}</Text></TouchableOpacity>)}
    </View>)}
    <TouchableOpacity accessibilityRole="button" disabled={!placementQuestions.length||placementQuestions.some((_,i)=>placementAnswers?.[i]===undefined)} onPress={completePlacement} style={[styles.heroButton,(!placementQuestions.length||placementQuestions.some((_,i)=>placementAnswers?.[i]===undefined))&&{opacity:0.45}]}><Text style={styles.heroButtonText}>ප්‍රතිඵලය බලන්න →</Text></TouchableOpacity>
    <TouchableOpacity accessibilityRole="button" onPress={()=>{setPlacementStep("choose");setPlacementAnswers({});}} style={[styles.back,{marginTop:12}]}><Text style={styles.backText}>← මට්ටම තෝරන්න</Text></TouchableOpacity>
   </>}
  </View>
 </View>;

 if(screen==="journey")return <View style={styles.root}>
  <View style={styles.topRow}><View><Text style={styles.eyebrow}>BASANOVA · LEARNING MAP</Text><Text style={styles.heading}>{langTitle} Journey</Text></View><Text style={{fontSize:29}}>🧑‍🎓</Text></View>
  <View style={styles.hero}><View style={styles.heroTop}><View style={{flex:1,paddingRight:8}}>
   <Text style={styles.eyebrow}>ඔබේ ඊළඟ පියවර</Text><Text style={styles.heroTitle}>පියවරෙන් පියවර ඉදිරියට යමු!</Text>
   <Text style={styles.heroCaption}>මට්ටමක් තෝරලා පාඩම් 50ක ගමන ආරම්භ කරන්න. එක් පාඩමක් බැගින් සම්පූර්ණ කරගෙන ඉදිරියට යන්න.</Text>
  </View><View style={styles.heroIcon}><Text style={styles.heroEmoji}>🗺️</Text></View></View></View>
  <Text style={styles.sectionTitle}>🏅 ඔබේ පාඨමාලා මාර්ගය</Text>
  <Text style={styles.sectionHint}>A1 සිට C2 දක්වා මට්ටම් 6ක්. ඔබට ඕනෑම මට්ටමක් විවෘත කළ හැකියි.</Text>
  {LEVELS.map((item,index)=>{
   const isCurrent=activeCourseLevel===item.level;
   const pulseScale=routePulse.interpolate({inputRange:[0,1],outputRange:[1,1.17]});
   const runnerY=routePulse.interpolate({inputRange:[0,1],outputRange:[5,-7]});
   const runnerOpacity=routePulse.interpolate({inputRange:[0,0.5,1],outputRange:[0.55,1,0.55]});
   const rowOffset=index%2===0?0:10;
   return <View key={item.level} style={[styles.pathRow,{marginLeft:rowOffset,marginRight:10-rowOffset}]}>
   <View style={styles.rail}>
    <Animated.View style={[styles.node,isCurrent&&styles.nodeActive,isCurrent&&{transform:[{scale:pulseScale}]}]}>
     <Text style={[styles.nodeText,isCurrent&&{color:colors.panel}]}>{index+1}</Text>
    </Animated.View>
    {isCurrent&&<Animated.Text style={[styles.routeRunner,{opacity:runnerOpacity,transform:[{translateY:runnerY}]}]}>✨</Animated.Text>}
    {index<LEVELS.length-1&&<View style={styles.railLine}/>}
   </View>
   <TouchableOpacity accessibilityRole="button" accessibilityLabel={item.level+" "+item.name+" පාඩම් විවෘත කරන්න"} onPress={()=>openLevel(item.level)} style={[styles.levelCard,isCurrent&&{borderColor:colors.gold,backgroundColor:colors.panel2}]}>
    <Animated.View style={[styles.levelIcon,isCurrent&&styles.levelIconActive,isCurrent&&{transform:[{scale:pulseScale}]}]}><Text style={styles.levelEmoji}>{item.icon}</Text></Animated.View>
    <View style={{flex:1}}><Text style={styles.levelName}>{item.level} · {item.name}</Text><Text style={styles.levelSub}>{item.si}</Text><Text style={styles.levelMeta}>{isCurrent?"📍 ඔබ දැනට ඉන්නේ මෙතැන":"📘 පාඩම් 50ක් · විවෘත කරන්න"}</Text></View><Text style={styles.arrow}>›</Text>
   </TouchableOpacity>
  </View>})}
  <Text style={styles.sectionTitle}>⚡ ඉක්මන් ප්‍රවේශය</Text>
  <View style={styles.shortcutGrid}>{[
   ["📖","වචන පොත",onOpenVocabulary],["🗣️","කතා පුහුණුව",onOpenSpeaking],
   ["🔤","අකුරු",onOpenAlphabet],["🧩","ක්‍රියාපද",onOpenVerb],["🏆","ප්‍රගතිය",onOpenProgress]
  ].map(([icon,label,action])=><TouchableOpacity key={label} accessibilityRole="button" onPress={action} style={styles.shortcut}><Text style={styles.shortcutIcon}>{icon}</Text><Text style={styles.shortcutLabel}>{label}</Text></TouchableOpacity>)}</View>
  <View style={styles.notice}><Text style={styles.noticeText}>💡 ඔබේ පිළිතුරු, පාඩම් ප්‍රගතිය සහ ඉගෙනගත් වචන කලින් තිබූ BasaNova progress storage එකේම සුරැකේ.</Text></View>
 </View>;

 if(screen==="lessons"){
  const selectedLevel=LEVELS.find(item=>item.level===activeCourseLevel)||LEVELS[0];
  const completed=lessonRows.filter(item=>item.isComplete).length;
  return <View style={styles.root}>
   <View style={styles.topRow}>{backButton("‹ Journey",()=>setScreen("journey"))}<Text style={styles.eyebrow}>{langTitle.toUpperCase()} · COURSE MAP</Text></View>
   <View style={styles.hero}><View style={styles.heroTop}><View style={{flex:1}}>
    <Text style={styles.eyebrow}>{selectedLevel.level} · {selectedLevel.name.toUpperCase()}</Text><Text style={styles.heroTitle}>{selectedLevel.icon} {selectedLevel.si}</Text>
    <Text style={styles.heroCaption}>සෑම පාඩමකම වචන, ව්‍යාකරණ, උදාහරණ, සංවාද සහ පුහුණු ප්‍රශ්න වෙන වෙනම ඇත.</Text>
   </View><View style={styles.heroIcon}><Text style={styles.heroEmoji}>📚</Text></View></View></View>
   <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pillRow}>{LEVELS.map(item=><TouchableOpacity key={item.level} accessibilityRole="button" accessibilityState={{selected:activeCourseLevel===item.level}} onPress={()=>openLevel(item.level)} style={[styles.pill,activeCourseLevel===item.level&&styles.pillActive]}><Text style={[styles.pillText,activeCourseLevel===item.level&&styles.pillTextActive]}>{item.level}</Text></TouchableOpacity>)}</ScrollView>
   <View style={styles.summary}><View><Text style={styles.summaryNum}>{completed}/{totalLessons}</Text><Text style={styles.summaryText}>සම්පූර්ණ කළ පාඩම්</Text></View><View style={{alignItems:"flex-end"}}><Text style={styles.summaryText}>{nextOpenIndex===-1?"🏆 මේ මට්ටම සම්පූර්ණයි":"⭐ ඊළඟට: පාඩම "+(nextOpenIndex+1)}</Text><View style={{width:96,height:5,backgroundColor:colors.line,borderRadius:5,marginTop:7,overflow:"hidden"}}><View style={[styles.pathGlow,{width:Math.round(completed/Math.max(1,totalLessons)*100)+"%"}]}/></View></View></View>
   <Text style={styles.sectionTitle}>📘 {activeCourseLevel} · පාඩම් ලැයිස්තුව</Text>
   {lessonRows.map(item=>{
    const isLocked=item.index>unlockedThrough;
    const isNext=item.index===nextOpenIndex;
    return <TouchableOpacity key={item.lesson.id} accessibilityRole="button" disabled={isLocked} accessibilityState={{disabled:isLocked,selected:item.isCurrent}} accessibilityLabel={"පාඩම "+(item.index+1)+" "+(isLocked?"අගුළු දමා ඇත":item.lesson.title+" විවෘත කරන්න")} onPress={()=>openLesson(item.index)} style={[styles.card,item.isCurrent&&{borderColor:colors.teal},isLocked&&styles.lockedCard]}>
    <View style={styles.cardIcon}><Text style={styles.cardEmoji}>{item.isComplete?"✅":isLocked?"🔒":isNext?"⭐":LESSON_ICONS[item.index%LESSON_ICONS.length]}</Text></View>
    <View style={{flex:1}}><Text style={styles.cardTitle}>Lesson {item.index+1} · {item.lesson.title}</Text><Text numberOfLines={2} style={styles.cardSub}>{item.lesson.objective||"මෙම පාඩමේ අලුත් දේ ඉගෙනගන්න."}</Text>
     <Text style={styles.cardMeta}>{item.isComplete?"සම්පූර්ණයි ✓":isLocked?"🔒 කලින් පාඩම සම්පූර්ණ කරන්න":item.questionCount?(item.practiceChecked+"/"+item.questionCount+" පියවර පරීක්ෂා කරලා"):"ඊළඟට විවෘතයි"}</Text>
     <Text style={styles.stars}>{item.isComplete?"★ ★ ★":isNext?"★ ☆ ☆":isLocked?"🔒":"☆ ☆ ☆"}</Text>
    </View><Text style={styles.cardArrow}>{isLocked?"🔒":"›"}</Text>
   </TouchableOpacity>;
   })}
   <TouchableOpacity accessibilityRole="button" onPress={()=>setScreen("journey")} style={[styles.back,{marginTop:17,alignItems:"center"}]}><Text style={styles.backText}>← සියලු මට්ටම් වෙත ආපසු</Text></TouchableOpacity>
  </View>;
 }

 const selectedLevel=LEVELS.find(item=>item.level===activeCourseLevel)||LEVELS[0];
 return <View style={styles.fullScreenRoot}>
  <View style={styles.lessonTopRow}>
   {backButton("‹ පාඩම්",()=>setScreen("lessons"))}
   <View style={styles.lessonMeta}>
    <Text style={styles.eyebrow}>{activeCourseLevel} · LESSON {activeLessonIndex+1} / {totalLessons}</Text>
    <Text numberOfLines={1} style={styles.cardTitle}>{selectedLevel.si} · {langTitle}</Text>
   </View>
  </View>
  <View style={styles.lessonPagerContainer}>
  <View style={styles.topRow}>{backButton("‹ පාඩම් ලැයිස්තුව",()=>setScreen("lessons"))}<Text style={styles.eyebrow}>{activeCourseLevel} · LESSON {activeLessonIndex+1}</Text></View>
  <View style={styles.hero}><View style={styles.heroTop}><View style={{flex:1}}>
   <Text style={styles.eyebrow}>{selectedLevel.name.toUpperCase()} · {langTitle.toUpperCase()}</Text><Text style={styles.heroTitle}>📘 {lesson?.title||("Lesson "+(activeLessonIndex+1))}</Text>
   <Text style={styles.heroCaption}>මෙම පාඩම සම්පූර්ණ කළ පසු පාඩම් ලැයිස්තුවෙන් ඊළඟ පියවර තෝරන්න.</Text>
  </View><View style={styles.heroIcon}><Text style={styles.heroEmoji}>{LESSON_ICONS[activeLessonIndex%LESSON_ICONS.length]}</Text></View></View></View>
  {lesson?<LessonPager lesson={lesson} level={activeCourseLevel} lessonNumber={activeLessonIndex+1} totalLessons={totalLessons}
   listening={listening} language={language} answers={answers} setAnswers={setAnswers} checked={checked} setChecked={setChecked}
   complete={complete} onComplete={()=>{onComplete();setScreen("lessons");}} onOpenVerbGuide={onOpenVerb}
   speak={speak} pronounce={pronounce} colors={colors}/>:<View style={styles.notice}><Text style={styles.noticeText}>මෙම පාඩම දැන් පූරණය කරන්න බැරි වුණා. පාඩම් ලැයිස්තුවට ආපසු ගොස් නැවත උත්සාහ කරන්න.</Text></View>}
 </View>
 </View>;
}
