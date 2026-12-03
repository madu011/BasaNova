import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const LEVELS=["A1","A2","B1","B2","C1","C2"];
const GUIDES={
 Serbian:{
  A1:{
   title:"වර්තමාන කාලය · Prezent",
   intro:"Serbian ක්‍රියාපදය කවුද ක්‍රියාව කරන්නේද යන්න අනුව වෙනස් වෙනවා. බොහෝ වෙලාවට ක්‍රියාපදයේ අවසානයෙන්ම පුද්ගලයා හඳුනාගන්න පුළුවන්. ඒ නිසා ja / ti වැනි සර්වනාම හැමවිටම ලියන්න ඕනෑ නැහැ.",
   sections:[
    {title:"1. biti · වීම / සිටීම",note:"මෙය විශේෂ ක්‍රියාපදයක්. වර්තමාන කාලයේ කෙටි රූප මතක තබාගන්න.",rows:[
     ["ja sam","යා සාම්","මම වෙමි / මම ඉන්නවා"],["ti si","ති සී","ඔයා වෙයි / ඔයා ඉන්නවා"],["on / ona / ono je","ඔන් / ඔනා / ඔනො යේ","ඔහු / ඇය / එය වෙයි"],["mi smo","මි ස්මො","අපි වෙමු"],["vi ste","වි ස්තේ","ඔබලා වෙති"],["oni / one / ona su","ඔනි / ඔනේ / ඔනා සු","ඔවුන් වෙති"]
    ]},
    {title:"2. imati · තිබීම / සතු වීම",note:"imam රටාව: imam, imaš, ima, imamo, imate, imaju.",rows:[
     ["ja imam","යා ඉමාම්","මට තියෙනවා"],["ti imaš","ති ඉමාෂ්","ඔයාට තියෙනවා"],["on / ona ima","ඔන් / ඔනා ඉමා","ඔහුට / ඇයට තියෙනවා"],["mi imamo","මි ඉමාමො","අපිට තියෙනවා"],["vi imate","වි ඉමාතේ","ඔබලාට තියෙනවා"],["oni imaju","ඔනි ඉමායු","ඔවුන්ට තියෙනවා"]
    ]},
    {title:"3. raditi · වැඩ කිරීම",note:"-iti අවසන් වන raditi වගේ ක්‍රියාපදයකට මේ රටාව යොදනවා. හැම -iti ක්‍රියාපදයක්ම එකම රටාවක් කියලා අනුමාන නොකරන්න.",rows:[
     ["ja radim","යා රාදිම්","මම වැඩ කරනවා"],["ti radiš","ති රාදිෂ්","ඔයා වැඩ කරනවා"],["on / ona radi","ඔන් / ඔනා රාදි","ඔහු / ඇය වැඩ කරනවා"],["mi radimo","මි රාදිමො","අපි වැඩ කරනවා"],["vi radite","වි රාදිතේ","ඔබලා වැඩ කරනවා"],["oni rade","ඔනි රාදේ","ඔවුන් වැඩ කරනවා"]
    ]},
    {title:"4. වාක්‍යයක් හදන හැටි",note:"සාමාන්‍ය රටාව: (කවුද) + ක්‍රියාපදය + අනෙකුත් වචන. ප්‍රශ්නයට Da li ...? හෝ ක්‍රියාපදය + li? යොදාගන්න.",examples:[
     ["Radim danas.","රාදිම් දනාස්.","මම අද වැඩ කරනවා."],
     ["Ne radim danas.","නේ රාදිම් දනාස්.","මම අද වැඩ කරන්නේ නැහැ."],
     ["Da li radiš danas?","දා ලි රාදිෂ් දනාස්?","ඔයා අද වැඩ කරනවාද?"],
     ["Učiš li srpski?","උචීෂ් ලි ස්ර්ප්ස්කි?","ඔයා Serbian ඉගෙනගන්නවාද?"]
    ]}
   ]
  },
  A2:{
   title:"අතීතය සහ අනාගතය",
   intro:"Serbian අතීත කාලයේ sam/si/je/smo/ste/su යන biti සහ ක්‍රියාපදයේ past participle එක එකතු වෙනවා. අනාගතයට ću/ćeš/će/ćemo/ćete/će + infinitive යොදනවා.",
   sections:[
    {title:"1. අතීතය · Perfekat",note:"පිරිමි කථිකයාට සාමාන්‍යයෙන් radio; කාන්තා කථිකයාට radila. කථිකයා අනුව අවසානය වෙනස් වෙනවා.",examples:[
     ["Ja sam radio.","යා සාම් රාදියො.","මම වැඩ කළා (පිරිමි කථිකයා)."],
     ["Ja sam radila.","යා සාම් රාදිලා.","මම වැඩ කළා (කාන්තා කථිකයා)."],
     ["Ona je učila.","ඔනා යේ උචිලා.","ඇය ඉගෙනගත්තා."],
     ["Mi smo radili.","මි ස්මො රාදිලි.","අපි වැඩ කළා."]
    ]},
    {title:"2. අනාගතය · Futur I",note:"ක්‍රියාපදයේ infinitive එකට කලින් ću, ćeš, će, ćemo, ćete, će යොදන්න.",rows:[
     ["ja ću raditi","යා චු රාදිති","මම වැඩ කරාවි"],["ti ćeš raditi","ති චේෂ් රාදිති","ඔයා වැඩ කරාවි"],["on / ona će raditi","ඔන් / ඔනා චේ රාදිති","ඔහු / ඇය වැඩ කරාවි"],["mi ćemo raditi","මි චේමො රාදිති","අපි වැඩ කරමු"],["vi ćete raditi","වි චේතේ රාදිති","ඔබලා වැඩ කරාවි"],["oni će raditi","ඔනි චේ රාදිති","ඔවුන් වැඩ කරාවි"]
    ]},
    {title:"3. සෘණ සහ ප්‍රශ්න",note:"අනාගත සෘණ රූපය neću, nećeš... ලෙස එකට ලියනවා. ප්‍රශ්නවලදී li යොදාගන්න.",examples:[
     ["Neću raditi sutra.","නෙචු රාදිති සුත්‍රා.","මම හෙට වැඩ කරන්නේ නැහැ."],
     ["Da li ćeš doći?","දා ලි චේෂ් දොචි?","ඔයා එනවාද?"]
    ]}
   ]
  },
  B1:{
   title:"ක්‍රියාපදයේ ක්‍රියා ස්වභාවය · Vid",
   intro:"Serbian ක්‍රියාපදවල imperfective (ක්‍රියාව සිදුවෙමින් / නැවත නැවත) සහ perfective (සම්පූර්ණ වූ ප්‍රතිඵලය) යන යුගල වැදගත්. කාලය පමණක් නොව ක්‍රියාවේ සම්පූර්ණත්වයත් තෝරනවා.",
   sections:[
    {title:"1. Imperfective / Perfective යුගල",examples:[
     ["Čitam knjigu.","චීතාම් ක්න්‍යිගු.","මම පොත කියවමින් ඉන්නවා / කියවනවා."],
     ["Pročitao sam knjigu.","ප්‍රොචීතාඔ සාම් ක්න්‍යිගු.","මම පොත කියවා අවසන් කළා (පිරිමි)."],
     ["Učim srpski.","උචීම් ස්ර්ප්ස්කි.","මම Serbian ඉගෙනගන්නවා."],
     ["Naučio sam srpski izraz.","නවුචියො සාම් ස්ර්ප්ස්කි ඉස්රාස්.","මම Serbian ප්‍රකාශනයක් ඉගෙනගත්තා (පිරිමි)."]
    ]},
    {title:"2. කොන්දේසි රටාව · Kondicional",note:"bih, bi, bi, bismo, biste, bi + past participle. ආශාවක් හෝ උපකල්පිත තත්ත්වයක් කියන්න.",examples:[
     ["Ja bih učio.","යා බිහ් උචියො.","මම ඉගෙනගන්න කැමතියි / ඉගෙනගනීවි (පිරිමි)."],
     ["Ja bih učila.","යා බිහ් උචිලා.","මම ඉගෙනගන්න කැමතියි (කාන්තා)."],
     ["Voleo bih kafu.","වොලෙඔ බිහ් කාෆු.","මම කෝපි එකක් කැමතියි (පිරිමි)."]
    ]}
   ]
  },
  B2:{
   title:"විධාන, da + ක්‍රියාපදය සහ Passive",
   intro:"දෛනික Serbian භාෂාවේ ඉල්ලීම්, අරමුණු, අදහස් සහ ක්‍රියාව සිදුකරන පුද්ගලයා නොදන්නා අවස්ථා සඳහා වෙනස් ක්‍රියා රටා යොදාගන්නවා.",
   sections:[
    {title:"1. විධාන රූපය · Imperativ",examples:[
     ["Radi!","රාදි!","වැඩ කරන්න! (එක් අයෙකුට)"],
     ["Radite!","රාදිතේ!","වැඩ කරන්න! (ගෞරවයෙන් / බහු වචන)"],
     ["Čitaj!","චීතායි!","කියවන්න!"],
     ["Nemoj da kasniš.","නෙමොයි දා කාස්නීෂ්.","පරක්කු වෙන්න එපා."]
    ]},
    {title:"2. da + present",note:"ඕනෑකම, අවශ්‍යතාව හෝ අරමුණ කියන්න želiм da / treba da වැනි රටා යොදාගන්න.",examples:[
     ["Želim da učim.","ෂෙලිම් දා උචිම්.","මට ඉගෙනගන්න ඕනේ."],
     ["Treba da radimo.","ත්‍රෙබා දා රාදිමො.","අපි වැඩ කරන්න ඕනේ."],
     ["Važno je da dođeš.","වාෂ්නො යේ දා දොජ්දේෂ්.","ඔයා එන එක වැදගත්."]
    ]},
    {title:"3. Passive",examples:[
     ["Pismo je napisano.","පිස්මො යේ නාපිසානො.","ලිපිය ලියා ඇත."],
     ["Vrata su otvorena.","ව්‍රාතා සු ඔත්වොරෙනා.","දොරවල් විවෘත කර ඇත."]
    ]}
   ]
  },
  C1:{
   title:"උසස් ක්‍රියා රටා සහ අර්ථ වෙනස්කම්",
   intro:"උසස් Serbian භාවිතයේදී prefix එකතු වීමෙන් ක්‍රියාවේ දිශාව, ආරම්භය, සම්පූර්ණත්වය හෝ ප්‍රතිඵලය වෙනස් විය හැක. යුගලයක් ලෙස ඉගෙනගැනීම වැදගත්.",
   sections:[
    {title:"1. Prefix මඟින් අර්ථය වෙනස් වීම",examples:[
     ["pisati","පිසාති","ලියනවා."],
     ["napisati","නාපිසාති","ලියා සම්පූර්ණ කරනවා."],
     ["prepisati","ප්‍රෙපිසාති","පිටපත් කරනවා."],
     ["potpisati","පොත්පිසාති","අත්සන් කරනවා."]
    ]},
    {title:"2. වාර්තා කිරීම සහ අදහස් දැක්වීම",examples:[
     ["Mislim da je u pravu.","මිස්ලිම් දා යේ උ ප්‍රාවු.","මම හිතන්නේ ඔහු / ඇය හරි කියලා."],
     ["Rekla je da dolazi.","රෙක්ලා යේ දා දොලාසි.","ඇය එන බව කිව්වා."],
     ["Nije jasno da li će prihvatiti.","නියේ යාස්නො දා ලි චේ ප්‍රිහ්වතිති.","ඔවුන් පිළිගනීද යන්න පැහැදිලි නැහැ."]
    ]}
   ]
  },
  C2:{
   title:"නිරවද්‍ය අර්ථය, කාලය සහ භාවිත රටාව",
   intro:"C2 මට්ටමේදී ක්‍රියාපදය තෝරන්නේ ව්‍යාකරණ නීතියට පමණක් නොව, කථිකයාගේ අරමුණ, විලාසය, සම්පූර්ණත්වය සහ අවධාරණය අනුවයි.",
   sections:[
    {title:"1. ක්‍රියාවේ කාලසීමාව සහ ප්‍රතිඵලය",examples:[
     ["Čitao sam izveštaj kada je stigao poziv.","චීතාඔ සාම් ඉස්වෙෂ්තායි කදා යේ ස්තිගාඔ පොසිව්.","ඇමතුම ආ වෙලාවේ මම වාර්තාව කියවමින් සිටියා."],
     ["Pročitao sam izveštaj pre sastanka.","ප්‍රොචීතාඔ සාම් ඉස්වෙෂ්තායි ප්‍රෙ සාස්තාන්කා.","රැස්වීමට පෙර මම වාර්තාව කියවා අවසන් කළා."]
    ]},
    {title:"2. විනීත / නිල භාවිතය",examples:[
     ["Mogli biste da pojasnite?","මොග්ලි බිස්තේ දා පොයාස්නිතේ?","කරුණාකර තව පැහැදිලි කළ හැකිද?"],
     ["Bilo bi korisno da proverimo podatke.","බිලො බි කොරිස්නො දා ප්‍රොවෙරිමො පොදත්කේ.","දත්ත පරීක්ෂා කළොත් ප්‍රයෝජනවත් වේවි."]
    ]}
   ]
  }
 },
 English:{
  A1:{
   title:"Present tense · වර්තමාන කාලය",
   intro:"English ක්‍රියාපදය subject එක අනුව වෙනස් වෙනවා. I/you/we/they සමඟ සාමාන්‍යයෙන් verb එකේ මුල් රූපය යොදනවා. He/she/it සමඟ Present Simple හි බොහෝ ක්‍රියාපදවලට -s හෝ -es එකතු වෙනවා.",
   sections:[
    {title:"1. be · am / is / are",note:"be ක්‍රියාපදයට do/does යොදන්නේ නැහැ. ප්‍රශ්නයේදී am/is/are ඉදිරියට ගන්නවා.",rows:[
     ["I am","අයි ඇම්","මම වෙමි / ඉන්නවා"],["You are","යූ ආර්","ඔයා වෙයි / ඉන්නවා"],["He is","හී ඉස්","ඔහු වෙයි / ඉන්නවා"],["She is","ෂී ඉස්","ඇය වෙයි / ඉන්නවා"],["We are","වී ආර්","අපි වෙමු / ඉන්නවා"],["They are","දේ ආර්","ඔවුන් වෙති / ඉන්නවා"]
    ],examples:[
     ["I am not tired.","අයි ඇම් නොට් ටයර්ඩ්.","මට මහන්සි නැහැ."],
     ["Are you ready?","ආර් යූ රෙඩි?","ඔයා සූදානම්ද?"],
     ["She is at work.","ෂී ඉස් ඇට් වර්ක්.","ඇය වැඩ කරන තැන ඉන්නවා."]
    ]},
    {title:"2. work · සාමාන්‍ය Present Simple",note:"He / She / It සමඟ works; අනෙක් subject සමඟ work.",rows:[
     ["I / You / We / They work","අයි / යූ / වී / දේ වර්ක්","මම / ඔයා / අපි / ඔවුන් වැඩ කරනවා"],["He / She works","හී / ෂී වර්ක්ස්","ඔහු / ඇය වැඩ කරනවා"]
    ],examples:[
     ["I work every day.","අයි වර්ක් එව්රි ඩේ.","මම හැමදාම වැඩ කරනවා."],
     ["She works in Belgrade.","ෂී වර්ක්ස් ඉන් බෙල්ග්‍රේඩ්.","ඇය බෙල්ග්‍රේඩ්වල වැඩ කරනවා."]
    ]},
    {title:"3. සෘණ සහ ප්‍රශ්න",note:"සාමාන්‍ය ක්‍රියාපද සමඟ don't / doesn't සහ Do / Does යොදන්න. doesn't පසු verb එකට -s එකතු නොකරන්න.",examples:[
     ["I don't work on Sunday.","අයි ඩෝන්ට් වර්ක් ඔන් සන්ඩේ.","මම ඉරිදා වැඩ කරන්නේ නැහැ."],
     ["He doesn't work today.","හී ඩසන්ට් වර්ක් ටුඩේ.","ඔහු අද වැඩ කරන්නේ නැහැ."],
     ["Do you speak English?","ඩූ යූ ස්පීක් ඉංග්ලිෂ්?","ඔයා ඉංග්‍රීසි කතා කරනවාද?"],
     ["Does she live here?","ඩස් ෂී ලිව් හියර්?","ඇය මෙහි ජීවත් වෙනවාද?"]
    ]}
   ]
  },
  A2:{
   title:"Continuous, Past Simple සහ Future",
   intro:"A2 මට්ටමේදී දැන් සිදුවන ක්‍රියාව, අතීතයේ අවසන් වූ ක්‍රියාව සහ අනාගත සැලසුම් වෙන්කර හඳුනාගන්න.",
   sections:[
    {title:"1. Present Continuous · am/is/are + -ing",examples:[
     ["I am working now.","අයි ඇම් වර්කින් නවු.","මම දැන් වැඩ කරමින් ඉන්නවා."],
     ["She is studying English.","ෂී ඉස් ස්ටඩියින් ඉංග්ලිෂ්.","ඇය ඉංග්‍රීසි ඉගෙනගනිමින් ඉන්නවා."],
     ["Are they coming?","ආර් දේ කමින්?","ඔවුන් එනවාද?"]
    ]},
    {title:"2. Past Simple · අතීතය",note:"Regular verbs වලට බොහෝවිට -ed එකතු වෙනවා. go → went වැනි irregular verbs වෙනම මතක තබාගන්න.",examples:[
     ["I worked yesterday.","අයි වර්ක්ට් යෙස්ටර්ඩේ.","මම ඊයේ වැඩ කළා."],
     ["She went home.","ෂී වෙන්ට් හෝම්.","ඇය ගෙදර ගියා."],
     ["Did you call me?","ඩිඩ් යූ කෝල් මී?","ඔයා මට කතා කළාද?"],
     ["I didn't go.","අයි ඩිඩන්ට් ගෝ.","මම ගියේ නැහැ."]
    ]},
    {title:"3. Future plans",examples:[
     ["I am going to work tomorrow.","අයි ඇම් ගොවින් ටු වර්ක් ටුමාරෝ.","මම හෙට වැඩ කරන්න යනවා."],
     ["I will call you later.","අයි විල් කෝල් යූ ලේටර්.","මම පස්සේ ඔයාට කතා කරන්නම්."]
    ]}
   ]
  },
  B1:{
   title:"Perfect tenses සහ Modal verbs",
   intro:"Present Perfect අතීත සිදුවීමක් වර්තමානයට සම්බන්ධ කරයි. Modal verbs හැකියාව, අවශ්‍යතාව සහ උපදෙස් පෙන්වයි.",
   sections:[
    {title:"1. Present Perfect · have/has + past participle",examples:[
     ["I have finished my work.","අයි හැව් ෆිනිෂ්ට් මයි වර්ක්.","මම මගේ වැඩ අවසන් කරලා තියෙනවා."],
     ["She has lived here for two years.","ෂී හැස් ලිව්ඩ් හියර් ෆෝර් ටූ යියර්ස්.","ඇය අවුරුදු දෙකක් මෙහි ජීවත් වෙලා තියෙනවා."],
     ["Have you eaten?","හැව් යූ ඊටන්?","ඔයා කෑම කාලාද?"]
    ]},
    {title:"2. Modal verbs",examples:[
     ["I can speak Serbian.","අයි කැන් ස්පීක් සර්බියන්.","මට Serbian කතා කරන්න පුළුවන්."],
     ["You should rest.","යූ ෂුඩ් රෙස්ට්.","ඔයා විවේක ගන්න ඕනේ."],
     ["We must be careful.","වී මස්ට් බී කෙයර්ෆුල්.","අපි සැලකිලිමත් විය යුතුයි."]
    ]}
   ]
  },
  B2:{
   title:"Passive voice සහ Conditionals",
   intro:"Passive voice එකේ ක්‍රියාවට ලක්වන දෙය අවධාරණය කරයි. Conditional වාක්‍ය කොන්දේසියක් සහ ප්‍රතිඵලයක් සම්බන්ධ කරයි.",
   sections:[
    {title:"1. Passive · be + past participle",examples:[
     ["The food is prepared every morning.","ද ෆුඩ් ඉස් ප්‍රිපෙයර්ඩ් එව්රි මෝර්නින්.","කෑම හැම උදෑසනකම සූදානම් කරයි."],
     ["The order was delivered.","ද ඕර්ඩර් වොස් ඩිලිවර්ඩ්.","ඇණවුම බෙදාහැරුවා."]
    ]},
    {title:"2. First and Second Conditional",examples:[
     ["If it rains, I will stay home.","ඉෆ් ඉට් රේන්ස්, අයි විල් ස්ටේ හෝම්.","වැස්සොත් මම ගෙදර ඉන්නම්."],
     ["If I had more time, I would study.","ඉෆ් අයි හැඩ් මෝර් ටයිම්, අයි වුඩ් ස්ටඩි.","මට වැඩි වෙලාවක් තිබුණා නම් මම ඉගෙනගන්නවා."]
    ]}
   ]
  },
  C1:{
   title:"Gerund, Infinitive සහ Reported Speech",
   intro:"ක්‍රියාපදයකට පසු -ing රූපයද to + verb රූපයද යොදන එක ප්‍රධාන ක්‍රියාපදය අනුව වෙනස් වේ. Reported speech එකේදී වෙනත් අයෙකුගේ ප්‍රකාශය වාර්තා කරනවා.",
   sections:[
    {title:"1. Verb + -ing / to + verb",examples:[
     ["I enjoy learning languages.","අයි එන්ජෝයි ලර්නින් ලැංග්විජස්.","මම භාෂා ඉගෙනගැනීමට කැමතියි."],
     ["I want to improve my Serbian.","අයි වොන්ට් ටු ඉම්ප්‍රූව් මයි සර්බියන්.","මට මගේ Serbian දියුණු කරගන්න ඕනේ."],
     ["She decided to leave.","ෂී ඩිසයිඩඩ් ටු ලීව්.","ඇය පිටත්ව යන්න තීරණය කළා."]
    ]},
    {title:"2. Reported Speech",examples:[
     ["He said that he was busy.","හී සෙඩ් දැට් හී වොස් බිසි.","ඔහු කාර්යබහුල බව කිව්වා."],
     ["She told me she had finished.","ෂී ටෝල්ඩ් මී ෂී හැඩ් ෆිනිෂ්ට්.","ඇය අවසන් කළ බව මට කිව්වා."]
    ]}
   ]
  },
  C2:{
   title:"උසස් කාල භාවිතය සහ Modality",
   intro:"ඉතා උසස් භාවිතයේදී tense, aspect සහ modal verb තෝරාගැනීමෙන් සිදුවීමේ කාලය, සහතිකභාවය, අනුමානය සහ කථිකයාගේ ආකල්පය පැහැදිලි වේ.",
   sections:[
    {title:"1. Modal perfect",examples:[
     ["You should have called earlier.","යූ ෂුඩ් හැව් කෝල්ඩ් අර්ලියර්.","ඔයා කලින් කතා කළා නම් හොඳයි."],
     ["She might have missed the train.","ෂී මයිට් හැව් මිස්ට් ද ට්‍රේන්.","ඇයට දුම්රිය මඟහැරී තිබෙන්න පුළුවන්."]
    ]},
    {title:"2. අවධාරණය සහ විධිමත් රටා",examples:[
     ["Had I known, I would have helped.","හැඩ් අයි නෝන්, අයි වුඩ් හැව් හෙල්ප්ට්.","මම දැනගෙන හිටියා නම් උදව් කරනවා."],
     ["The issue appears to have been resolved.","දි ඉෂූ අපියර්ස් ටු හැව් බීන් රිසෝල්ව්ඩ්.","ගැටලුව විසඳා ඇති බව පෙනේ."]
    ]}
   ]
  }
 }
};

const makeStyles=C=>StyleSheet.create({
 panel:{backgroundColor:C.panel,padding:18,borderRadius:20,borderWidth:1,borderColor:C.line,marginTop:16},
 title:{fontSize:19,fontWeight:"900",color:C.white,lineHeight:27},
 sub:{fontSize:13,color:C.muted,lineHeight:22,marginTop:8},
 level:{paddingVertical:10,paddingHorizontal:13,borderRadius:10,borderWidth:1,borderColor:C.line,borderBottomWidth:3,borderBottomColor:C.line,backgroundColor:C.bg,elevation:2},
 levelText:{fontSize:12,fontWeight:"900",color:C.muted},
 selected:{backgroundColor:C.teal,borderColor:C.teal},
 selectedText:{color:C.bg},
 section:{backgroundColor:C.bg,borderWidth:1,borderColor:C.line,borderRadius:14,padding:13,marginTop:13},
 sectionTitle:{fontSize:15,fontWeight:"900",color:C.gold},
 note:{fontSize:12,color:C.muted,lineHeight:20,marginTop:7},
 row:{borderBottomWidth:1,borderBottomColor:C.line,paddingVertical:10},
 form:{fontSize:15,fontWeight:"900",color:C.white},
 reading:{fontSize:12,color:C.gold,lineHeight:20,marginTop:4},
 meaning:{fontSize:13,color:C.muted,lineHeight:21,marginTop:3},
 action:{alignSelf:"flex-start",paddingVertical:6,paddingHorizontal:9,backgroundColor:C.panel2,borderRadius:8,borderWidth:1,borderColor:C.line,borderBottomWidth:3,borderBottomColor:C.line,marginTop:7,elevation:2},
 example:{backgroundColor:C.panel2,borderRadius:10,padding:11,marginTop:9},
});
export default function VerbGuideScreen({language,level,setLevel,colors,speak,onBack}){
 const C=colors,s=makeStyles(C),guide=GUIDES[language]||GUIDES.Serbian,content=guide[level]||guide.A1;
 return <View style={s.panel}>
  <Text style={s.title}>🧩 {language==="Serbian"?"Serbian ක්‍රියාපද":"English Verbs"} · {level}</Text>
  <Text style={s.sub}>{content.title}</Text>
  <Text style={s.sub}>{content.intro}</Text>
  <View style={{flexDirection:"row",flexWrap:"wrap",gap:7,marginTop:13}}>
   {LEVELS.map(item=><TouchableOpacity key={item} accessibilityRole="button" accessibilityState={{selected:level===item}} onPress={()=>setLevel(item)} style={[s.level,level===item&&s.selected]}><Text style={[s.levelText,level===item&&s.selectedText]}>{item}</Text></TouchableOpacity>)}
  </View>
  {content.sections.map((section,index)=><View key={section.title} style={s.section}>
   <Text style={s.sectionTitle}>{section.title}</Text>
   {!!section.note&&<Text style={s.note}>{section.note}</Text>}
   {section.rows?.map(([form,reading,meaning])=><View key={form} style={s.row}>
    <Text style={s.form}>{form}</Text>
    <Text style={s.reading}>සිංහලෙන් කියවීම: {reading}</Text>
    <Text style={s.meaning}>{meaning}</Text>
    <TouchableOpacity accessibilityRole="button" onPress={()=>speak(form,language)} style={s.action}><Text style={{color:C.teal,fontSize:11,fontWeight:"900"}}>🔊 අහන්න</Text></TouchableOpacity>
   </View>)}
   {section.examples?.map(([form,reading,meaning])=><View key={form} style={s.example}>
    <Text style={s.form}>{form}</Text>
    <Text style={s.reading}>{reading}</Text>
    <Text style={s.meaning}>{meaning}</Text>
    <TouchableOpacity accessibilityRole="button" onPress={()=>speak(form,language)} style={s.action}><Text style={{color:C.teal,fontSize:11,fontWeight:"900"}}>🔊 වාක්‍යය අහන්න</Text></TouchableOpacity>
   </View>)}
  </View>)}
  <View style={{backgroundColor:C.panel2,borderRadius:12,padding:12,marginTop:14}}>
   <Text style={s.sectionTitle}>✅ පුහුණුවට උපදෙස</Text>
   <Text style={s.sub}>පළමුව subject එක හඳුනාගන්න. ඊළඟට කාලය තෝරන්න. ඉන්පසු ඒ subject සහ tense එකට ගැළපෙන verb form එක යොදා වාක්‍යය හදන්න. උදාහරණය හඬින් අසා නැවත කියන්න.</Text>
  </View>
  <TouchableOpacity accessibilityRole="button" onPress={onBack} style={[s.action,{marginTop:15}]}>
   <Text style={{color:C.teal,fontWeight:"900"}}>← පාඩමට ආපසු</Text>
  </TouchableOpacity>
 </View>;
}
