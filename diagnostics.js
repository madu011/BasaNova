import React from "react";
import { Platform, Share, View, Text, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const EVENTS_KEY="basanova-diagnostic-events-v1";
const CONTEXT_KEY="basanova-diagnostic-context-v1";
const MAX_EVENTS=12;
let activeContext={};
let handlerInstalled=false;
let writeQueue=Promise.resolve();

function cleanText(value,limit=1800){
  return String(value??"")
    .replace(/Bearer\\s+[A-Za-z0-9._~+/-]+=*/gi,"Bearer [redacted]")
    .replace(/((?:password|passwd|token|authorization|api[_-]?key|secret|refresh[_-]?token|access[_-]?token)\\s*[:=]\\s*)[^\\s,;]+/gi,"$1[redacted]")
    .replace(/\\beyJ[A-Za-z0-9_-]{10,}\\.[A-Za-z0-9_-]{10,}\\.[A-Za-z0-9_-]{10,}\\b/g,"[redacted-token]")
    .slice(0,limit);
}
export function setDiagnosticContext(context={}){
  activeContext={...activeContext,...context,updatedAt:new Date().toISOString()};
  writeQueue=writeQueue.catch(()=>{}).then(()=>AsyncStorage.setItem(CONTEXT_KEY,JSON.stringify(activeContext))).catch(()=>{});
}
export async function recordDiagnosticEvent(type,error,extra={}){
  const entry={
    id:Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,8),
    at:new Date().toISOString(),type:cleanText(type,80),
    message:cleanText(error?.message||error||"Unknown error",1200),
    stack:cleanText(error?.stack||extra.stack||"",1800),
    screen:cleanText(activeContext.screen||"unknown",80),
    language:cleanText(activeContext.language||"",40),
    extra:cleanText(JSON.stringify(extra.safe||{}),400)
  };
  writeQueue=writeQueue.catch(()=>{}).then(async()=>{
    const raw=await AsyncStorage.getItem(EVENTS_KEY);
    const old=raw?JSON.parse(raw):[];
    await AsyncStorage.setItem(EVENTS_KEY,JSON.stringify([...(Array.isArray(old)?old:[]),entry].slice(-MAX_EVENTS)));
  }).catch(()=>{});
  return writeQueue;
}
export async function getDiagnosticEvents(){
  try{
    const [raw,contextRaw]=await Promise.all([AsyncStorage.getItem(EVENTS_KEY),AsyncStorage.getItem(CONTEXT_KEY)]);
    const events=raw?JSON.parse(raw):[];
    const savedContext=contextRaw?JSON.parse(contextRaw):{};
    return {events:Array.isArray(events)?events.slice(-MAX_EVENTS):[],context:{...savedContext,...activeContext}};
  }catch{return {events:[],context:activeContext};}
}
export async function clearDiagnosticEvents(){
  try{await AsyncStorage.removeItem(EVENTS_KEY);}catch{}
}
export function installGlobalErrorCapture(){
  if(handlerInstalled)return;
  const errorUtils=globalThis.ErrorUtils||global.ErrorUtils;
  if(!errorUtils?.getGlobalHandler||!errorUtils?.setGlobalHandler)return;
  const previous=errorUtils.getGlobalHandler();
  errorUtils.setGlobalHandler((error,isFatal)=>{
    recordDiagnosticEvent(isFatal?"fatal-js-error":"unhandled-js-error",error,{safe:{fatal:Boolean(isFatal)}});
    if(typeof previous==="function")previous(error,isFatal);
  });
  handlerInstalled=true;
}
export function buildIssueReport({type="bug",details="",steps="",expected="",actual="",appVersion="unknown",language="",events=[],context={}}={}){
  const labels={crash:"Crash report",bug:"Bug report",pronunciation:"Pronunciation correction",other:"Other feedback"};
  const recent=(Array.isArray(events)?events:[]).slice(-MAX_EVENTS).map((event,index)=>[
    (index+1)+". "+cleanText(event.type,80)+" · "+cleanText(event.at,50),
    "Message: "+cleanText(event.message,1000),
    event.stack?"Stack: "+cleanText(event.stack,1400):"",
    "Screen: "+cleanText(event.screen,80)
  ].filter(Boolean).join("\\n")).join("\\n\\n")||"No saved error events.";
  return [
    "BasaNova — "+(labels[type]||"Bug report"),
    "App version: "+cleanText(appVersion,40),
    "Platform: "+Platform.OS+" "+(Platform.Version??""),
    "Course language: "+cleanText(language||context.language||"not selected",40),
    "Last screen: "+cleanText(context.screen||"unknown",80),"",
    "Description:",cleanText(details||"Not provided.",2500),"",
    "Steps to reproduce:",cleanText(steps||"Not provided.",1400),"",
    "Expected result:",cleanText(expected||"Not provided.",900),"",
    "Actual result:",cleanText(actual||"Not provided.",900),"",
    "Recent diagnostic events (stored on this device):",recent,"",
    "Privacy: Shared only after the user chooses a sharing app. Nothing is uploaded automatically."
  ].join("\\n");
}
export class AppErrorBoundary extends React.Component{
  constructor(props){super(props);this.state={error:null};}
  static getDerivedStateFromError(error){return {error};}
  componentDidCatch(error,info){
    recordDiagnosticEvent("render-crash",error,{safe:{componentStack:cleanText(info?.componentStack,1000)}});
  }
  shareCrash=async()=>{
    try{
      const {events,context}=await getDiagnosticEvents();
      const message=buildIssueReport({
        type:"crash",details:cleanText(this.state.error?.message||"A screen crashed while rendering.",1000),
        appVersion:this.props.appVersion,language:context.language,context,events
      });
      await Share.share({title:"BasaNova crash report",message});
    }catch{}
  };
  render(){
    if(!this.state.error)return this.props.children;
    return <View style={{flex:1,backgroundColor:"#071426",justifyContent:"center",padding:24}}>
      <Text style={{color:"#FFFFFF",fontSize:24,fontWeight:"900",textAlign:"center"}}>BasaNova නැවත ආරම්භ කරන්න</Text>
      <Text style={{color:"#B8C6D9",fontSize:14,lineHeight:22,marginTop:12,textAlign:"center"}}>තිරයක් පෙන්වීමේදී දෝෂයක් ඇති වුණා. Crash report එක share කරලා app එක නැවත උත්සාහ කරන්න පුළුවන්.</Text>
      <TouchableOpacity onPress={this.shareCrash} style={{backgroundColor:"#4AD7C8",padding:15,borderRadius:12,marginTop:24,alignItems:"center"}}>
        <Text style={{color:"#071426",fontWeight:"900"}}>🐞 Crash Report Share කරන්න</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={()=>this.setState({error:null})} style={{borderWidth:1,borderColor:"#38516E",padding:15,borderRadius:12,marginTop:12,alignItems:"center"}}>
        <Text style={{color:"#FFFFFF",fontWeight:"800"}}>නැවත උත්සාහ කරන්න</Text>
      </TouchableOpacity>
    </View>;
  }
}
