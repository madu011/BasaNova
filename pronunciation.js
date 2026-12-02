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
  return String(text||"").split(/([\s,.;:!?()[\]…]+)/u).map(part=>{
    if(!part||/^[\s,.;:!?()[\]…]+$/u.test(part))return part;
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
  "well-being":"වෙල් බීඉං", withdrawal:"විත්ඩ්‍රෝවල්",
  witticism:"විටිසිසම්", zoning:"සෝනින්"
};
const ENGLISH_CMU_WORDS = {"accessible":"ඇක්සෙසබල්","accommodation":"අකමඩේෂන්","according":"අකෝර්ඩිං","account":"අකවුන්ට්","accountability":"අකවුන්ටබිලිටි","achieve":"අචීව්","achievement":"අචීව්මන්ට්","acknowledge":"ඇක්නාලිජ්","actually":"ඇක්චුවලි","adapt":"අඩැප්ට්","advance":"ඇඩ්වාන්ස්","advantage":"ඇඩ්වැන්ටිජ්","advice":"ඇඩ්වයිස්","agree":"අග්රී","agreement":"අග්රීමන්ට්","alignment":"අලයින්මන්ට්","allusion":"අලූෂන්","alternative":"ඕල්ටර්නටිව්","ambiguity":"ඇම්බිග්යුවිටි","ambiguous":"ඇම්බිග්යුවස්","amelioration":"අමීල්යර්ඒෂන්","anchoring":"ඇංකර්ඉං","announce":"අනඅවුන්ස්","appendix":"අපෙන්ඩික්ස්","application":"ඇප්ලිකේෂන්","approval":"අප්‍රූවල්","archetype":"ආර්කිටයිප්","argument":"ආර්ග්යමන්ට්","assignment":"අසයින්මන්ට්","attachment":"අටැච්මන්ට්","attribution":"ඇට්රිබ්යූෂන්","audience":"ඕඩියන්ස්","availability":"අවේලබිලිටි","backup":"බැකප්","balanced":"බැලන්ස්ට්","base":"බේස්","baseline":"බේස්ලයින්","because":"බිකෝස්","before":"බිෆෝර්","believe":"බිලීව්","benefit":"බෙනෆිට්","bias":"බයිඅස්","bibliography":"බිබ්ලීආග්රෆී","bilateral":"බයිලැටර්අල්","bill":"බිල්","binding":"බයින්ඩිං","biodiversity":"බයිඕඩයිවර්සටී","body":"බාඩී","booking":"බුකිං","borrowing":"බාරෝඉං","break":"බ්රේක්","brief":"බ්රීෆ්","budget":"බජට්","business":"බිස්නස්","cadence":"කේඩන්ස්","cancellation":"කැන්සලේෂන්","canonical":"කනානකල්","carefully":"කෙයර්ෆුලි","case":"කේස්","cause":"කාස්","celebration":"සෙලිබ්‍රේෂන්","certainty":"සර්ටන්ටී","certificate":"සර්ටිෆිකට්","challenge":"චැලෙන්ජ්","change":"චේන්ජ්","cheaper":"චීපර්","check":"චෙක්","choose":"චූස්","cite":"සයිට්","citizen":"සිටිසන්","claim":"ක්ලේම්","clarification":"ක්ලෙරෆකේෂන්","clarify":"ක්ලැරිෆයි","clear":"ක්ලිර්","climate":"ක්ලයිමට්","code-switching":"කෝඩ්-ස්විචිං","coherence":"කෝහිරන්ස්","cohesion":"කෝහීෂන්","colleague":"කොලීග්","collocation":"කොලකේෂන්","colloquial":"කලෝක්වීඅල්","comment":"කාමෙන්ට්","communication":"කමියුනිකේෂන්","community":"කම්යූනටී","compare":"කම්පෙර්","compensation":"කම්පන්සේෂන්","complaint":"කම්ප්ලේන්ට්","complete":"කම්ප්ලීට්","complex":"කාම්ප්ලෙක්ස්","compliance":"කම්ප්ලයිඅන්ස්","compromise":"කාම්ප්රමයිස්","conceptual":"කන්සෙප්චූඅල්","concern":"කන්සර්න්","concession":"කන්සෙෂන්","conclude":"කන්ක්ලූඩ්","conclusion":"කන්ක්ලූෂන්","condition":"කන්ඩිෂන්","conditional":"කන්ඩිෂනල්","confidence":"කොන්ෆිඩන්ස්","confidentiality":"කාන්ෆඩෙන්ෂීඇලටී","confirmation":"කන්ෆර්මේෂන්","confounding":"කන්ෆඅවුන්ඩිං","congestion":"කන්ජෙෂන්","connection":"කනෙක්ෂන්","connotation":"කානටේෂන්","consensus":"කන්සෙන්සස්","consent":"කන්සෙන්ට්","consequence":"කොන්සෙක්වන්ස්","conservation":"කන්සර්වේෂන්","consider":"කන්සිඩර්","consideration":"කන්සිඩර්ඒෂන්","consistency":"කන්සිස්ටන්සි","consistent":"කන්සිස්ටන්ට්","construction":"කන්ස්ට්‍රක්ෂන්","content":"කාන්ටෙන්ට්","context":"කොන්ටෙක්ස්ට්","contextual":"කාන්ටෙක්ස්චූඅල්","contingency":"කන්ටින්ජන්සී","contingent":"කන්ටින්ජන්ට්","contract":"කාන්ට්රැක්ට්","conversely":"කන්වර්ස්ලි","cooperation":"කෝඔපරේෂන්","correlation":"කොරලේෂන්","corroborate":"කර්ආබර්ඒට්","cost":"කාස්ට්","costume":"කාස්ටූම්","counterproposal":"කඅවුන්ටර්ප්රපෝසල්","course":"කොර්ස්","craft":"ක්රැෆ්ට්","creativity":"ක්රීඒටිවටී","credibility":"ක්රෙඩබිලිටී","culture":"කල්චර්","custom":"කස්ටම්","customer":"කස්ටමර්","damaged":"ඩැමජ්ඩ්","data":"ඩේට","deadline":"ඩෙඩ්ලයින්","deadlock":"ඩෙඩ්ලාක්","dear":"ඩිර්","debate":"ඩබේට්","decision":"ඩිසිෂන්","decrease":"ඩික්‍රීස්","deference":"ඩෙෆර්අන්ස්","definitely":"ඩෙෆිනිට්ලි","definition":"ඩෙෆනිෂන්","delay":"ඩිලේ","deliver":"ඩිලිවර්","deliverable":"ඩිලිවර්අබල්","demand":"ඩිමැන්ඩ්","departure":"ඩිපාර්චර්","depend":"ඩිපෙන්ඩ්","deposit":"ඩපාසිට්","destination":"ඩෙස්ටිනේෂන්","develop":"ඩිවෙලප්","dialectic":"ඩයිඅලෙක්ටික්","diet":"ඩයිඅට්","dilemma":"ඩිලෙම","diplomacy":"ඩිප්ලෝමසී","disadvantage":"ඩිසඩ්වැන්ටිජ්","disagreement":"ඩිසග්රීමන්ට්","disclosure":"ඩිස්ක්ලෝෂර්","discovery":"ඩිස්කවරි","discuss":"ඩිස්කස්","distraction":"ඩිස්ට්‍රැක්ෂන්","diversity":"ඩයිවර්සිටි","divide":"ඩිවයිඩ්","domestication":"ඩමෙස්ටකේෂන්","download":"ඩඅවුන්ලෝඩ්","drought":"ඩ්රඅවුට්","economy":"ඉකානමී","editorial":"එඩටොරීඅල්","effect":"ඉෆෙක්ට්","effective":"ඉෆෙක්ටිව්","effectiveness":"ඉෆෙක්ටිව්නස්","efficient":"එෆිෂන්ට්","emission":"ඉමිෂන්","emissions":"ඉමිෂන්ස්","employer":"එම්ප්ලොයර්","employment":"එම්ප්ලොයිමන්ට්","empowerment":"ඉම්පඅවුඅර්මන්ට්","end":"එන්ඩ්","energy":"එනර්ජි","entrepreneur":"ඔන්ට්‍රප්‍රෙනර්","epistemic":"එපිස්ටෙමික්","equipment":"ඉක්විප්මන්ට්","equivalence":"ඉක්විවලන්ස්","estimate":"එස්ටිමේට්","etymology":"එටමාලජී","evaluate":"ඉවැලියුවේට්","event":"ඉවෙන්ට්","evidence":"එවිඩන්ස්","example":"ඉග්සැම්පල්","executive":"ඉග්සෙක්යටිව්","exercise":"එක්සර්සයිස්","exhibition":"එක්සිබිෂන්","expenditure":"ඉක්ස්පෙන්ඩචර්","expense":"ඉක්ස්පෙන්ස්","expensive":"ඉක්ස්පෙන්සිව්","experience":"ඉක්ස්පිරීඅන්ස්","experiment":"එක්ස්පෙරිමන්ට්","exposure":"ඉක්ස්පෝෂර්","expression":"එක්ස්ප්‍රෙෂන්","face-saving":"ෆේස්-සේවිං","face-threatening":"ෆේස්-ත්්රෙටනිං","facility":"ෆසිලිටි","fact":"ෆැක්ට්","fact-checking":"ෆැක්ට්-චෙකිං","fair":"ෆෙර්","familiar":"ෆමිල්යර්","fatigue":"ෆටීග්","favour":"ෆේවර්","feasibility":"ෆීසබිලිටි","feasible":"ෆීසබල්","fee":"ෆී","feedback":"ෆීඩ්බැක්","fidelity":"ෆඩෙලටී","fiduciary":"ෆඩූෂීඑරී","figurative":"ෆිග්යර්අටිව්","figure":"ෆිගර්","finding":"ෆයින්ඩිං","flexible":"ෆ්ලෙක්සබල්","flood":"ෆ්ලඩ්","focus":"ෆෝකස්","forecast":"ෆෝර්කාස්ට්","foreshadowing":"ෆොර්ෂැඩෝඉං","foresight":"ෆොර්සයිට්","free":"ෆ්රී","generation":"ජෙනරේෂන්","gesture":"ජෙස්චර්","goal":"ගෝල්","governance":"ගවර්නන්ස්","gradually":"ග්‍රැජුවලි","habit":"හැබට්","hand":"හැන්ඩ්","happen":"හැපන්","headline":"හෙඩ්ලයින්","heritage":"හෙරිටේජ්","heterogeneity":"හෙටර්අජිනීඅටී","heuristic":"හ්යුරිස්ටික්","honorific":"ආනර්ඉෆික්","horizon":"හර්අයිසන්","house":"හඅවුස්","however":"හවෙවර්","hypothesis":"හයිපොතසිස්","hypothetical":"හයිපත්ෙටකල්","identity":"අයිඩෙන්ටිටී","idiomatic":"ඉඩීඅමැටික්","impact":"ඉම්පැක්ට්","impartiality":"ඉම්පාර්ෂීඇලිටී","implementation":"ඉම්ප්ලිමෙන්ටේෂන්","imposition":"ඉම්පසිෂන්","improve":"ඉම්ප්රූව්","in":"ඉන්","incident":"ඉන්සඩන්ට්","income":"ඉන්කම්","increase":"ඉන්ක්‍රීස්","independence":"ඉන්ඩිපෙන්ඩන්ස්","indicator":"ඉන්ඩකේටර්","industry":"ඉන්ඩස්ට්‍රි","inference":"ඉන්ෆර්අන්ස්","influence":"ඉන්ෆ්ලුවන්ස්","infrastructure":"ඉන්ෆ්‍රස්ට්‍රක්චර්","ingredient":"ඉන්ග්‍රීඩියන්ට්","initiative":"ඉනිෂටිව්","innuendo":"ඉන්යූඑන්ඩෝ","inspiration":"ඉන්ස්පිරේෂන්","instruction":"ඉන්ස්ට්‍රක්ෂන්","integrity":"ඉන්ටෙග්රටී","interest":"ඉන්ට්‍රස්ට්","interpretation":"ඉන්ටර්ප්‍රිටේෂන්","interview":"ඉන්ටර්ව්යූ","introduction":"ඉන්ට්‍රඩක්ෂන්","issue":"ඉෂූ","item":"අයිටම්","itinerary":"අයිටිනරරි","job":"ජාබ්","journey":"ජර්නී","judgement":"ජජ්මන්ට්","jurisdiction":"ජුරස්ඩික්ෂන්","jurisprudence":"ජුරස්ප්රූඩන්ස්","justification":"ජස්ටෆකේෂන්","landlord":"ලෑන්ඩ්ලෝර්ඩ්","language":"ලැංග්වජ්","law":"ලො","leadership":"ලීඩර්ෂිප්","lecture":"ලෙක්චර්","leverage":"ලෙවර්ඉජ්","liability":"ලයිඅබිලිටී","likelihood":"ලයික්ලීහුඩ්","likely":"ලයික්ලි","limitation":"ලිමිටේෂන්","list":"ලිස්ට්","literal":"ලිටර්අල්","local":"ලෝකල්","long-term":"ලොංටර්ම්","longitudinal":"ලාන්ජටූඩනල්","luggage":"ලගිජ්","madam":"මැඩම්","maintenance":"මේන්ටනන්ස්","manage":"මැනජ්","manuscript":"මැන්යස්ක්රිප්ට්","market":"මාර්කට්","mean":"මීන්","measure":"මෙෂර්","meeting":"මීටිං","memorable":"මෙමර්අබල්","memory":"මෙමර්ඊ","mention":"මෙන්ෂන්","meta-analysis":"මීට-අනැලසස්","metaphor":"මෙටෆොර්","method":"මෙත්ඩ්","milestone":"මයිල්ස්ටෝන්","misinformation":"මිසින්ෆර්මේෂන්","mistake":"මිස්ටේක්","misunderstanding":"මිස්අන්ඩර්ස්ටෑන්ඩිං","mitigation":"මිටිගේෂන්","monitoring":"මානටර්ඉං","moreover":"මෝරෝවර්","motif":"මෝටීෆ්","motivation":"මෝටවේෂන්","move":"මූව්","mutual":"ම්යූචූඅල්","negotiate":"නිගෝෂියේට්","neighbour":"නේබර්","neighbourhood":"නේබර්හුඩ්","nevertheless":"නෙවර්දලෙස්","news":"නූස්","note":"නෝට්","now":"නඅවු","nowadays":"නවඩේස්","nuance":"න්‍යුවාන්ස්","nuanced":"නූආන්ස්ට්","nutrition":"නියුට්‍රිෂන්","obligation":"ඔබ්ලිගේෂන්","of":"අව්","on":"ආන්","one":"වන්","ontology":"ආන්ටාලජී","opinion":"අපින්යන්","opportunity":"ඔපර්චුනිටි","option":"ආප්ෂන්","other":"අදර්","outcome":"අවුට්කම්","oversight":"ඕවර්සයිට්","overtime":"ඕවර්ටයිම්","painting":"පේන්ටිං","parallelism":"පැරලෙලිසම්","participant":"පාටිසිපන්ට්","password":"පැස්වර්ඩ්","past":"පැස්ට්","peer":"පිර්","performance":"පර්ෆෝර්මන්ස්","perhaps":"පර්හැප්ස්","permission":"පර්මිෂන්","perspective":"පර්ස්පෙක්ටිව්","persuade":"පර්ස්වේඩ්","persuasive":"පර්ස්වේසිව්","plagiarism":"ප්ලේජර්ඉසම්","plan":"ප්ලැන්","platform":"ප්ලැට්ෆොර්ම්","plausible":"ප්ලොසබල්","point":"පොයින්ට්","policy":"පාලසී","polite":"පලයිට්","politely":"පොලයිට්ලි","pollution":"පොලූෂන්","portion":"පෝර්ෂන්","possibility":"පොසිබිලිටි","postpone":"පෝස්ට්පෝන්","precedent":"ප්රෙසිඩන්ට්","precision":"ප්රීසිෂන්","premise":"ප්රෙමිස්","prepare":"ප්රීපෙර්","presupposition":"ප්රීසපසිෂන්","previously":"ප්‍රීවියස්ලි","principle":"ප්රින්සපල්","priority":"ප්‍රයෝරිටි","privacy":"ප්‍රයිවසි","probably":"ප්‍රොබබ්ලි","profit":"ප්‍රොෆිට්","progress":"ප්රාග්රෙස්","project":"ප්‍රොජෙක්ට්","promotion":"ප්‍රමෝෂන්","proofreading":"ප්රූෆ්රීඩිං","proportionality":"ප්රපොර්ෂනැලිටී","proposal":"ප්රපෝසල්","protect":"ප්‍රොටෙක්ට්","protocol":"ප්රෝටකාල්","prototype":"ප්රෝටටයිප්","provenance":"ප්රාවනන්ස්","provision":"ප්රවිෂන්","provisional":"ප්රවිෂනල්","public":"පබ්ලික්","publish":"පබ්ලිෂ්","punchline":"පන්ච්ලයින්","qualification":"ක්වාලිෆිකේෂන්","qualified":"ක්වාලෆයිඩ්","quality":"ක්වොලිටි","rate":"රේට්","ratification":"රැටෆකේෂන්","reason":"රීසන්","reassurance":"රීඅෂුරන්ස්","rebuttal":"රිබටල්","receipt":"රිසීට්","recipe":"රෙසපී","reciprocity":"රෙසිප්රාසිටී","recommendation":"රෙකමන්ඩේෂන්","reconciliation":"රෙකන්සිලීඒෂන්","recovery":"රිකවරි","recycling":"රීසයික්ලිං","redress":"රිඩ්රෙස්","reduce":"රිඩියුස්","redundant":"රිඩන්ඩන්ට්","reference":"රෙෆර්අන්ස්","refund":"රීෆන්ඩ්","refute":"රිෆ්යූට්","register":"රෙජිස්ටර්","register-shift":"රෙජිස්ටර්-ෂිෆ්ට්","reinterpretation":"රීඉන්ටර්ප්රටේෂන්","relevant":"රෙලවන්ට්","reliable":"රිලයබල්","remember":"රිමෙම්බර්","remuneration":"රිම්යූනර්ඒෂන්","renewable":"රිනියුවබල්","rent":"රෙන්ට්","repeat":"රිපීට්","rephrase":"රීෆ්රේස්","replacement":"රිප්ලේස්මන්ට්","replication":"රෙප්ලකේෂන්","report":"රීපොර්ට්","request":"රික්වෙස්ට්","research":"රිසර්ච්","reservation":"රෙසර්වේෂන්","resilience":"රිසිලීඅන්ස්","resistance":"රිසිස්ටන්ස්","resonance":"රෙසනන්ස්","resource":"රීසෝර්ස්","respect":"රිස්පෙක්ට්","responsibility":"රිස්පොන්සිබිලිටි","responsible":"රිස්පොන්සිබල්","rest":"රෙස්ට්","restrained":"රීස්ට්රේන්ඩ්","result":"රිසල්ට්","reusable":"රීයූසබල්","revenue":"රෙවනූ","review":"රීව්යූ","revision":"රිවිෂන්","rhetoric":"රෙටරික්","rhetorical":"රිටොරිකල්","right":"රයිට්","risk":"රිස්ක්","robustness":"රෝබස්ට්නස්","route":"රූට්","routine":"රූටීන්","rule":"රූල්","rumour":"රූමර්","salary":"සැලර්ඊ","sample":"සැම්පල්","satirical":"සටිරකල්","saving":"සේවිං","savings":"සේවිංස්","scalability":"ස්කේලබිලිටි","scenario":"සිනෙරීඕ","schedule":"ෂෙඩ්යූල්","scientist":"සයනටිස්ට්","security":"සික්යුරටී","semantic":"සිමැන්ටික්","service":"සර්වස්","share":"ෂෙර්","shift":"ෂිෆ්ට්","sightseeing":"සයිට්සීං","significance":"සග්නිෆිකන්ස්","signified":"සිග්නෆයිඩ්","sir":"සර්","skill":"ස්කිල්","sleep":"ස්ලීප්","solidarity":"සාලඩෙරටී","solution":"සලූෂන්","source":"සොර්ස්","spokesperson":"ස්පෝක්ස්පර්සන්","stakeholder":"ස්ටේක්හෝල්ඩර්","statement":"ස්ටේට්මන්ට්","statutory":"ස්ටැචටොරී","step":"ස්ටෙප්","stereotype":"ස්ටීරියටයිප්","stewardship":"ස්ටූඅර්ඩ්ෂිප්","strategy":"ස්ට්‍රැටජි","stress":"ස්ට්රෙස්","structure":"ස්ට්‍රක්චර්","submit":"සබ්මිට්","subtext":"සබ්ටෙක්ස්ට්","subtlety":"සටල්ටී","subway":"සබ්වේ","suddenly":"සඩන්ලී","suggest":"සජෙස්ට්","summary":"සමරි","supplier":"සප්ලයර්","supply":"සප්ලයි","support":"සපොර්ට්","supporting":"සපෝර්ටිං","surprised":"සර්ප්රයිස්ඩ්","sustainability":"සස්ටේනබිලිටි","switch":"ස්විච්","symbolism":"සිම්බලිසම්","synthesis":"සින්ත්සස්","talent":"ටැලන්ට්","target":"ටාර්ගට්","task":"ටැස්ක්","taxonomy":"ටැක්සොනමී","technology":"ටෙක්නාලජී","tenant":"ටෙනන්ට්","termination":"ටර්මනේෂන්","the":"ද","therefore":"දෙයාර්ෆෝර්","threshold":"ත්්රෙෂෝල්ඩ්","time":"ටයිම්","timeliness":"ටයිම්ලීනස්","to":"ටූ","tone":"ටෝන්","tradition":"ට්‍රඩිෂන්","traditional":"ට්රඩිෂනල්","training":"ට්‍රේනිං","transfer":"ට්‍රාන්ස්ෆර්","transition":"ට්‍රාන්සිෂන්","transport":"ට්රැන්ස්පොර්ට්","trend":"ට්රෙන්ඩ්","triangulation":"ට්රයිඇංග්යූලේෂන්","uncertainty":"අන්සර්ටන්ටි","understatement":"අන්ඩර්ස්ටේට්මන්ට්","undertaking":"අන්ඩර්ටේකිං","unemployment":"අනිම්ප්ලොයිමන්ට්","unlikely":"අන්ලයික්ලි","update":"අප්ඩේට්","useful":"යූස්ෆල්","utility":"යූටිලටී","variance":"වෙරීඅන්ස්","verification":"වෙරිෆිකේෂන්","vernacular":"වර්නැක්යලර්","viewpoint":"වීව්පොයින්ට්","volunteer":"වොලන්ටියර්","vulnerability":"වල්නරබිලිටි","warranty":"වොරන්ටි","waste":"වේස්ට්","well-being":"වෙල්බීඉං","wording":"වර්ඩිං","workflow":"වර්ක්ෆ්ලෝ","idiolect":"ඉඩියලෙක්ට්","sociolect":"සෝසියලෙක්ට්","implicature":"ඉම්ප්ලිකචර්","interoperability":"ඉන්ටරොපරබිලිටි","intertextuality":"ඉන්ටර්ටෙක්ස්චුවැලිටි","literalist":"ලිටරලිස්ට්","metadiscourse":"මෙටාඩිස්කෝස්","neologism":"නියොලොජිසම්","polysemy":"පොලිසිමි","purposive":"පර්පසිව්","referent":"රෙෆරන්ට්","reframing":"රීෆ්‍රේමිං","replicability":"රෙප්ලිකබිලිටි","salience":"සේලියන්ස්","signifier":"සිග්නිෆයර්","denotation":"ඩිනොටේෂන්","foreignisation":"ෆොරිනයිසේෂන්","contestability":"කන්ටෙස්ටබිලිටි","explainability":"ඉක්ස්ප්ලේනබිලිටි","externality":"එක්ස්ටර්නැලිටි","counterfactual":"කවුන්ටර්ෆැක්චුවල්","counterargument":"කවුන්ටර්ආර්ගියුමන්ට්","confounder":"කන්ෆවුන්ඩර්","conciseness":"කන්සයිස്നස්","communiqué":"කමියුනිකේ","authorised":"ඔතොරයිස්ඩ්","minimisation":"මිනිමයිසේෂන්"};
function usableReading(value){
  if(typeof value!=="string"||!/[\u0D80-\u0DFF]/u.test(value)||/[A-Za-zČĆĐŠŽčćđšž]/u.test(value))return false;
  return (value.match(/[ක-ෆ]්[අඑඔඋඉ]/gu)||[]).length<2;
}
function englishFallback(text){
  const source=String(text||"").toLowerCase();
  return source.split(/([\s,.;:!?()[\]…]+)/u).map(part=>{
    if(!part||/^[\s,.;:!?()[\]…]+$/u.test(part))return part;
    const key=part.replace(/’/g,"'");
    if(ENGLISH_WORDS[key])return ENGLISH_WORDS[key];
    if(ENGLISH_CMU_WORDS[key])return ENGLISH_CMU_WORDS[key];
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
