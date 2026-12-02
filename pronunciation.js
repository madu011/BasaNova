const SERBIAN_PHRASES = {
  "zdravo": "සද්‍රාවෝ", "zdravo!": "සද්‍රාවෝ!",
  "zdravo, kako si?": "සද්‍රාවෝ, කාකො සී?",
  "dobar dan": "දොබාර් දාන්", "dobar dan!": "දොබාර් දාන්!",
  "dobro jutro": "දොබ්‍රො යූත්‍රො", "dobro veče": "දොබ්‍රො වෙචේ",
  "laku noć": "ලාකු නොච්", "hvala": "හ්වාලා",
  "hvala puno": "හ්වාලා පූනො", "molim": "මොලීම්",
  "doviđenja": "දොවිජෙන්‍යා", "izvinite": "ඉස්විනිතේ",
  "kako si?": "කාකො සී?", "kako se zoveš?": "කාකො සේ සොවේෂ්?",
  "zovem se": "සොවෙම් සේ", "zovem se marko.": "සොවෙම් සේ මාර්කො.",
  "drago mi je.": "ද්‍රාගො මි යේ.", "ne razumem": "නේ රාසුමේම්",
  "govorite li engleski?": "ගොවොරිතේ ලි එංග්ලෙස්කි?",
  "koliko košta?": "කොලිකො කොෂ්තා?", "gde je...?": "ග්දේ යේ...?",
  "voda": "වොදා", "račun, molim": "රාචුන්, මොලීම්",
  "račun, molim.": "රාචුන්, මොලීම්.", "jednu kafu, molim.": "යෙද්නු කාෆු, මොලීම්.",
  "dobro sam, hvala.": "දොබ්‍රො සාම්, හ්වාලා.",
  "auto": "ආවුතො", "cena": "ත්සේනා", "čaj": "චායි", "ćao": "චාඔ",
  "džem": "ජෙම්", "đak": "ජ්‍යාක්", "škola": "ෂ්කොලා",
  "žena": "ෂෙනා", "ljubav": "ල්‍යුබාව්", "njiva": "න්‍යීවා",
  "zima": "සිමා", "kafa": "කාෆා", "dan": "දාන්",
  "dobro": "දොබ්‍රො", "jutro": "යූත්‍රො", "veče": "වෙචේ",
  "noć": "නොච්", "ja": "යා", "bez šećera": "බෙස් ෂෙචෙරා",
  "želim": "ෂෙලීම්", "kafu": "කාෆු", "stanica": "ස්තානිත්සා",
  "autobuska": "අවුතොබුස්කා", "prijatno": "ප්‍රියාත්නො",
  "spavaj": "ස්පාවායි", "trista": "ත්‍රිස්තා", "dinara": "දිනාරා",
  "naravno": "නාරාව්නො", "idite": "ඉදිතේ", "pravo": "ප්‍රාවො",
  "skrenite": "ස්ක්‍රෙනිතේ", "levo": "ලෙවො"
};

const SERBIAN_WORDS = {
  zdravo:"සද්‍රාවෝ", dobar:"දොබාර්", dan:"දාන්", dobro:"දොබ්‍රො",
  jutro:"යූත්‍රො", veče:"වෙචේ", laku:"ලාකු", noć:"නොච්",
  hvala:"හ්වාලා", molim:"මොලීම්", doviđenja:"දොවිජෙන්‍යා",
  izvinite:"ඉස්විනිතේ", kako:"කාකො", se:"සේ", zoveš:"සොවේෂ්",
  zovem:"සොවෙම්", drago:"ද්‍රාගො", mi:"මි", je:"යේ",
  razumem:"රාසුමේම්", govorite:"ගොවොරිතේ", li:"ලි",
  engleski:"එංග්ලෙස්කි", koliko:"කොලිකො", košta:"කොෂ්තා",
  gde:"ග්දේ", voda:"වොදා", račun:"රාචුන්", jednu:"යෙද්නු",
  kafu:"කාෆු", bez:"බෙස්", šećera:"ෂෙචෙරා", cena:"ත්සේනා",
  čaj:"චායි", ćao:"චාඔ", džem:"ජෙම්", đak:"ජ්‍යාක්",
  škola:"ෂ්කොලා", žena:"ෂෙනා", ljubav:"ල්‍යුබාව්",
  njiva:"න්‍යීවා", zima:"සිමා", ja:"යා", auto:"ආවුතො",
  car:"ත්සාර්", baba:"බාබා", tata:"තාතා", grad:"ග්‍රාද්",
  hotel:"හොටෙල්", ime:"ඉමේ", leto:"ලෙතො", more:"මොරෙ",
  oko:"ඔකො", pas:"පාස්", ruka:"රූකා", sunce:"සුන්ත්සේ",
  ulica:"උලිත්සා", ekran:"එක්‍රාන්", film:"ෆිල්ම්",
  sedam:"සේදාම්", sati:"සාති", ustajem:"උස්තායෙම්",
  počinjem:"පොචින්යෙම්", radiš:"රාදිෂ්", završavam:"සව්ර්ෂාවාම්",
  uveče:"උවෙචෙ", svakog:"ස්වාකොග්", dana:"දානා",
  obično:"ඔබිච්නො", odmaram:"ඔද්මරාම්", trista:"ත්‍රිස්තා",
  dinara:"දිනාරා", naravno:"නාරාව්නො", idite:"ඉදිතේ",
  pravo:"ප්‍රාවො", skrenite:"ස්ක්‍රෙනිතේ", levo:"ලෙවො",
  pomoći:"පොමොචි", važno:"වාෂ්නො"
};
const SERBIAN_PHONEMES = {
  dž:"ජ", lj:"ල්‍ය", nj:"න්‍ය", č:"ච", ć:"ච්‍ය", đ:"ජ්‍ය",
  š:"ෂ", ž:"ෂ", c:"ත්ස", b:"බ", d:"ද", f:"ෆ", g:"ග", h:"හ",
  j:"ය", k:"ක", l:"ල", m:"ම", n:"න", p:"ප", r:"ර", s:"ස",
  t:"ත", v:"ව", z:"ස"
};
const VOWELS = {
  a:{mark:"",independent:"අ"}, e:{mark:"ෙ",independent:"එ"},
  i:{mark:"ි",independent:"ඉ"}, o:{mark:"ො",independent:"ඔ"},
  u:{mark:"ු",independent:"උ"}
};
function transliterateSerbianWord(value) {
  const source=String(value||"").toLocaleLowerCase("sr").normalize("NFC");
  const units=[];
  for(let i=0;i<source.length;){
    const pair=source.slice(i,i+2);
    if(SERBIAN_PHONEMES[pair]){units.push({type:"c",value:SERBIAN_PHONEMES[pair]});i+=2;continue;}
    const ch=source[i];
    if(SERBIAN_PHONEMES[ch]){units.push({type:"c",value:SERBIAN_PHONEMES[ch]});i++;continue;}
    if(VOWELS[ch]){units.push({type:"v",value:VOWELS[ch]});i++;continue;}
    units.push({type:"raw",value:ch});i++;
  }
  let result="";
  for(let i=0;i<units.length;){
    if(units[i].type==="c"){
      const cs=[];
      while(i<units.length&&units[i].type==="c"){cs.push(units[i].value);i++;}
      const vowel=units[i]?.type==="v"?units[i++].value:null;
      cs.forEach((c,j)=>{const last=j===cs.length-1;result+=c+(last?(vowel?.mark??(vowel?"":"්")):"්");});
      continue;
    }
    if(units[i].type==="v"){result+=units[i++].value.independent;continue;}
    result+=units[i++].value;
  }
  return result;
}
function transliterateSerbianPhrase(text){
  return String(text||"").split(/([\\s,.;:!?()[\\]…]+)/u).map(part=>{
    if(!part||/^[\\s,.;:!?()[\\]…]+$/u.test(part))return part;
    const key=part.toLocaleLowerCase("sr").normalize("NFC");
    return SERBIAN_WORDS[key]||transliterateSerbianWord(part);
  }).join("");
}

const ENGLISH_PHRASES = {
  "hello":"හෙලෝ","hello!":"හෙලෝ!","good morning":"ගුඩ් මෝර්නින්",
  "good afternoon":"ගුඩ් ආෆ්ටර්නූන්","good evening":"ගුඩ් ඊව්නින්",
  "goodbye":"ගුඩ්බායි","see you":"සී යූ","see you tomorrow":"සී යූ ටුමාරෝ",
  "please":"ප්ලීස්","thank you":"තෑන්ක් යූ","thank you very much":"තෑන්ක් යූ වෙරි මච්",
  "how are you?":"හවු ආ යූ?","what is your name?":"වොට් ඉස් යෝර් නේම්?",
  "my name is":"මයි නේම් ඉස්","my name is ana.":"මයි නේම් ඉස් ආනා.",
  "i understand.":"අයි අන්ඩර්ස්ටෑන්ඩ්.","i am":"අයි ඇම්",
  "i need help":"අයි නීඩ් හෙල්ප්","could you help me?":"කුඩ් යූ හෙල්ප් මී?",
  "could you repeat that?":"කුඩ් යූ රිපීට් දැට්?","excuse me":"එක්ස්කියුස් මී",
  "how much is it?":"හවු මච් ඉස් ඉට්?","where is the station?":"වෙයාර් ඉස් ද ස්ටේෂන්?",
  "i would like a coffee, please.":"අයි වුඩ් ලයික් අ කොෆී, ප්ලීස්.",
  "good morning, everyone.":"ගුඩ් මෝර්නින්, එව්රිවන්.",
  "hello, my name is ana.":"හෙලෝ, මයි නේම් ඉස් ආනා.",
  "what is your number?":"වොට් ඉස් යෝර් නම්බර්?",
  "i have one phone.":"අයි හැව් වන් ෆෝන්.",
  "i need two tickets.":"අයි නීඩ් ටූ ටිකිට්ස්.",
  "three coffees, please.":"ත්‍රී කොෆීස්, ප්ලීස්.",
  "i'm good, thanks. and you?":"අයිම් ගුඩ්, තෑන්ක්ස්. ඇන්ඩ් යූ?"
};
const ENGLISH_WORDS = {
  hello:"හෙලෝ", hi:"හායි", goodbye:"ගුඩ්බායි", morning:"මෝර්නින්",
  afternoon:"ආෆ්ටර්නූන්", evening:"ඊව්නින්", please:"ප්ලීස්",
  thanks:"තෑන්ක්ස්", thank:"තෑන්ක්", you:"යූ", yes:"යෙස්", no:"නෝ",
  water:"වෝටර්", coffee:"කොෆී", tea:"ටී", name:"නේම්", my:"මයි",
  your:"යෝර්", what:"වොට්", how:"හවු", are:"ආර්", is:"ඉස්", the:"ද",
  a:"අ", an:"ඇන්", and:"ඇන්ඩ්", i:"අයි", am:"ඇම්", have:"හැව්",
  need:"නීඩ්", want:"වොන්ට්", good:"ගුඩ්", bad:"බැඩ්", day:"ඩේ",
  night:"නයිට්", work:"වර්ක්", home:"හෝම්", phone:"ෆෝන්",
  number:"නම්බර්", one:"වන්", two:"ටූ", three:"ත්‍රී", four:"ෆෝර්",
  five:"ෆයිව්", six:"සික්ස්", seven:"සෙවන්", eight:"ඒට්", nine:"නයින්",
  ten:"ටෙන්", sorry:"සොරි", help:"හෙල්ප්", book:"බුක්", station:"ස්ටේෂන්",
  bus:"බස්", ticket:"ටිකට්", tickets:"ටිකිට්ස්", tomorrow:"ටුමාරෝ",
  today:"ටුඩේ", yesterday:"යෙස්ටර්ඩේ", manager:"මැනේජර්",
  colleague:"කොලීග්", shift:"ෂිෆ්ට්", family:"ෆැමිලි", friend:"ෆ්‍රෙන්ඩ්",
  price:"ප්‍රයිස්", expensive:"ඉක්ස්පෙන්සිව්", cheap:"චීප්",
  money:"මනි", bill:"බිල්", menu:"මෙනු", food:"ෆුඩ්", bread:"බ්‍රෙඩ්",
  milk:"මිල්ක්", sugar:"ෂුගර්", salt:"සෝල්ට්",
  experience:"එක්ස්පීරියන්ස්", memorable:"මෙමරබල්", journey:"ජර්නි",
  event:"ඉවෙන්ට්", suddenly:"සඩන්ලි", remember:"රිමෙම්බර්",
  surprised:"සර්ප්‍රයිස්ඩ්", conclusion:"කන්ක්ලූෂන්",
  implicature:"ඉම්ප්ලිකචර්", inference:"ඉන්ෆරන්ස්",
  presupposition:"ප්‍රීසප්පසිෂන්", subtlety:"සටල්ටි",
  understatement:"අන්ඩර්ස්ටේට්මන්ට්", innuendo:"ඉන්යුවෙන්ඩෝ",
  contextual:"කන්ටෙක්ස්චුවල්", ambiguous:"ඇම්බිග්යුවස්",
  nuance:"න්‍යුවාන්ස්", nuanced:"න්‍යුවාන්ස්ට්",
  appropriate:"අප්‍රෝප්‍රියේට්", register:"රෙජිස්ටර්", reserved:"රිසර්ව්ඩ්",
  emphasis:"එම්ෆසිස්", wording:"වර්ඩිං", argument:"ආර්ගියුමන්ට්",
  evidence:"එවිඩන්ස්", objection:"අබ්ජෙක්ශන්", concession:"කන්සෙෂන්",
  perspective:"පර්ස්පෙක්ටිව්", reasonable:"රීසනබල්",
  nevertheless:"නෙවර්දලෙස්", communication:"කමියුනිකේෂන්",
  accountability:"අකවුන්ටබිලිටි", accessibility:"අක්සෙසිබිලිටි",
  accommodation:"අකොමඩේෂන්", achievement:"අචීව්මන්ට්",
  acknowledge:"අක්නොලෙජ්", algorithm:"ඇල්ගොරිතම්",
  alternative:"ඇල්ටර්නටිව්", ambiguity:"ඇම්බිග්යුවිටි",
  application:"ඇප්ලිකේෂන්", appointment:"අපොයින්ට්මන්ට්",
  arrangement:"අරේන්ජ්මන්ට්", assessment:"අසෙස්මන්ට්",
  assumption:"අසම්ප්ෂන්", authority:"අතෝරිටි",
  availability:"අවේලබිලිටි", benchmark:"බෙන්ච්මාර්ක්",
  benefit:"බෙනිෆිට්", biodiversity:"බයෝඩයිවර්සිටි",
  collaboration:"කලැබරේෂන්", coherence:"කෝහීරන්ස්",
  cohesion:"කෝහීෂන්", consequence:"කොන්සික્વෙන්ස්",
  consideration:"කන්සිඩරේෂන්", consistency:"කන්සිස්ටන්සි",
  construction:"කන්ස්ට්‍රක්ෂන්", contribution:"කන්ට්‍රිබියුෂන්",
  credibility:"ක්‍රෙඩිබිලිටි", crucial:"ක්‍රූෂල්",
  curriculum:"කරිකියුලම්", deadline:"ඩෙඩ්ලයින්",
  development:"ඩිවෙලප්මන්ට්", discrepancy:"ඩිස්ක්‍රෙපන්සි",
  distribution:"ඩිස්ට්‍රිබියුෂන්", diversity:"ඩයිවර්සිටි",
  efficiency:"එෆිෂන්සි", efficient:"එෆිෂන්ට්",
  employment:"එම්ප්ලොයිමන්ට්", environment:"එන්වයරන්මන්ට්",
  equality:"ඉක්වොලිටි", evaluation:"ඉවෑලියුවේෂන්",
  exception:"එක්සෙප්ෂන්", expertise:"එක්ස්පර්ටීස්",
  expenditure:"ඉක්ස්පෙන්ඩිචර්", flexibility:"ෆ්ලෙක්සිබිලිටි",
  governance:"ගවර්නන්ස්", hypothesis:"හයිපොතසිස්",
  implementation:"ඉම්ප්ලිමෙන්ටේෂන්", implication:"ඉම්ප්ලිකේෂන්",
  independence:"ඉන්ඩිපෙන්ඩන්ස්", infrastructure:"ඉන්ෆ්‍රස්ට්‍රක්චර්",
  initiative:"ඉනිෂියේටිව්", innovation:"ඉනොවේෂන්",
  interpretation:"ඉන්ටර්ප්‍රිටේෂන්", investment:"ඉන්වෙස්ට්මන්ට්",
  methodology:"මෙතඩොලජි", negotiation:"නිගෝෂියේෂන්",
  opportunity:"ඔපර්චුනිටි", organisation:"ඔර්ගනයිසේෂන්",
  organization:"ඔර්ගනයිසේෂන්", outcome:"අවුට්කම්",
  possibility:"පොසිබිලිටි", precautionary:"ප්‍රීකෝෂනරි",
  presentation:"ප්‍රෙසෙන්ටේෂන්", preservation:"ප්‍රෙසර්වේෂන්",
  probability:"ප්‍රොබබිලිටි", productivity:"ප්‍රොඩක්ටිවිටි",
  professional:"ප්‍රොෆෙෂනල්", proportionality:"ප්‍රපෝර්ෂනැලිටි",
  proposal:"ප්‍රපෝසල්", qualification:"ක්වොලිෆිකේෂන්",
  recommendation:"රෙකමෙන්ඩේෂන්", reconciliation:"රෙකන්සිලියේෂන්",
  reliability:"රිලයබිලිටි", responsibility:"රිස්පොන්සිබිලිටි",
  sustainability:"සස්ටේනබිලිටි", synchronization:"සින්ක්‍රනයිසේෂන්",
  terminology:"ටර්මිනොලජි", transparency:"ට්‍රාන්ස්පැරන්සි",
  transformation:"ට්‍රාන්ස්ෆර්මේෂන්", uncertainty:"අන්සර්ටන්ටි",
  untranslatability:"අන්ස්ට්‍රාන්ස්ලටබිලිටි",
  verification:"වෙරිෆිකේෂන්", vulnerability:"වල්නරබිලිටි",
  well-being:"වෙල් බීඉං", withdrawal:"විත්ඩ්‍රෝවල්",
  witticism:"විටිසිසම්", zoning:"සෝනින්"
};
function usableReading(value){
  if(typeof value!=="string"||!/[\\u0D80-\\u0DFF]/u.test(value)||/[A-Za-zČĆĐŠŽčćđšž]/u.test(value))return false;
  return (value.match(/[ක-ෆ]්[අඑඔඋඉ]/gu)||[]).length<2;
}
function englishFallback(text){
  const source=String(text||"").toLowerCase();
  return source.split(/([\\s,.;:!?()[\\]…]+)/u).map(part=>{
    if(!part||/^[\\s,.;:!?()[\\]…]+$/u.test(part))return part;
    const key=part.replace(/’/g,"'");
    if(ENGLISH_WORDS[key])return ENGLISH_WORDS[key];
    const groups=[
      [/tion$/g,"ෂන්"],[/sion$/g,"ෂන්"],[/ture$/g,"චර්"],[/ough/g,"ඔෆ්"],
      [/igh/g,"අයි"],[/ee|ea/g,"ඊ"],[/oo/g,"ඌ"],[/ai|ay/g,"ඒ"],
      [/oa/g,"ඕ"],[/ow/g,"ඕ"],[/ou/g,"අවු"],[/th/g,"ත්"],[/sh/g,"ෂ්"],
      [/ch/g,"ච්"],[/ph/g,"ෆ්"],[/wh/g,"ව"],[/ck/g,"ක්"],[/ng/g,"ං"],
      [/qu/g,"ක්ව"],[/wr/g,"ර"],[/kn/g,"න"]
    ];
    let word=key;
    for(const [pattern,replacement] of groups)word=word.replace(pattern,replacement);
    const letters={a:"ඇ",b:"බ්",c:"ක්",d:"ඩ්",e:"එ",f:"ෆ්",g:"ග්",h:"හ්",i:"ඉ",j:"ජ්",k:"ක්",l:"ල්",m:"ම්",n:"න්",o:"ඔ",p:"ප්",q:"ක්",r:"ර්",s:"ස්",t:"ට්",u:"අ",v:"ව්",w:"ව්",x:"ක්ස්",y:"යි",z:"ස්","'":""};
    return word.replace(/[a-z']/g,ch=>letters[ch]||ch);
  }).join("");
}
export function pronounceForCourse(language,text,authoredReading){
  const source=String(text||"").trim();
  if(!source)return "";
  if(language==="Serbian"){
    const key=source.toLocaleLowerCase("sr").normalize("NFC");
    return SERBIAN_PHRASES[key]||transliterateSerbianPhrase(source);
  }
  const key=source.toLowerCase().replace(/’/g,"'");
  if(ENGLISH_PHRASES[key])return ENGLISH_PHRASES[key];
  if(usableReading(authoredReading))return authoredReading.trim();
  const wordKey=key.replace(/^[^a-z]+|[^a-z]+$/g,"");
  return ENGLISH_WORDS[wordKey]||englishFallback(source);
}
