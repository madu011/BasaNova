export const SERBIAN_ALPHABET = [
 {latin:"A",cyrillic:"А",name:"අ",sound:"අ / ආ",word:"auto",reading:"ආවුතො",meaning:"මෝටර් රථය"},
 {latin:"B",cyrillic:"Б",name:"බේ",sound:"බ්",word:"baba",reading:"බාබා",meaning:"ආච්චි / ආච්චා"},
 {latin:"C",cyrillic:"Ц",name:"ත්සේ",sound:"ත්ස්",word:"cena",reading:"ත්සේනා",meaning:"මිල"},
 {latin:"Č",cyrillic:"Ч",name:"චේ",sound:"ච්",word:"čaj",reading:"චායි",meaning:"තේ"},
 {latin:"Ć",cyrillic:"Ћ",name:"ච්‍යේ",sound:"මෘදු ච්‍ය ශබ්දයක්",word:"ćao",reading:"චාඔ",meaning:"හෙලෝ / බායි"},
 {latin:"D",cyrillic:"Д",name:"දේ",sound:"ද්",word:"dan",reading:"දාන්",meaning:"දවස"},
 {latin:"Dž",cyrillic:"Џ",name:"ජේ",sound:"ජ්",word:"džem",reading:"ජෙම්",meaning:"ජෑම්"},
 {latin:"Đ",cyrillic:"Ђ",name:"ජ්‍යේ",sound:"මෘදු ජ්‍ය ශබ්දයක්",word:"đak",reading:"ජ්‍යාක්",meaning:"ශිෂ්‍යයා"},
 {latin:"E",cyrillic:"Е",name:"එ",sound:"එ",word:"ekran",reading:"එක්‍රාන්",meaning:"තිරය"},
 {latin:"F",cyrillic:"Ф",name:"එෆ්",sound:"ෆ්",word:"film",reading:"ෆිල්ම්",meaning:"චිත්‍රපටය"},
 {latin:"G",cyrillic:"Г",name:"ගේ",sound:"ග්",word:"grad",reading:"ග්‍රාද්",meaning:"නගරය"},
 {latin:"H",cyrillic:"Х",name:"හා",sound:"ගැඹුරු හ් / ඛ්",word:"hleb",reading:"හ්ලෙබ්",meaning:"පාන්"},
 {latin:"I",cyrillic:"И",name:"ඉ",sound:"ඉ / ඊ",word:"ime",reading:"ඉමේ",meaning:"නම"},
 {latin:"J",cyrillic:"Ј",name:"යේ",sound:"ය්",word:"ja",reading:"යා",meaning:"මම"},
 {latin:"K",cyrillic:"К",name:"කා",sound:"ක්",word:"kafa",reading:"කාෆා",meaning:"කෝපි"},
 {latin:"L",cyrillic:"Л",name:"එල්",sound:"ල්",word:"leto",reading:"ලෙතො",meaning:"ගිම්හානය"},
 {latin:"Lj",cyrillic:"Љ",name:"ල්‍යේ",sound:"එකට කියන ල්‍ය ශබ්දය",word:"ljubav",reading:"ල්‍යුබාව්",meaning:"ආදරය"},
 {latin:"M",cyrillic:"М",name:"එම්",sound:"ම්",word:"more",reading:"මොරෙ",meaning:"මුහුද"},
 {latin:"N",cyrillic:"Н",name:"එන්",sound:"න්",word:"noć",reading:"නොච්",meaning:"රාත්‍රිය"},
 {latin:"Nj",cyrillic:"Њ",name:"න්‍යේ",sound:"එකට කියන න්‍ය ශබ්දය",word:"njiva",reading:"න්‍යීවා",meaning:"කුඹුර"},
 {latin:"O",cyrillic:"О",name:"ඔ",sound:"ඔ",word:"oko",reading:"ඔකො",meaning:"ඇස"},
 {latin:"P",cyrillic:"П",name:"පේ",sound:"ප්",word:"pas",reading:"පාස්",meaning:"බල්ලා"},
 {latin:"R",cyrillic:"Р",name:"එර්",sound:"දිව පෙරළන ර්",word:"ruka",reading:"රූකා",meaning:"අත"},
 {latin:"S",cyrillic:"С",name:"එස්",sound:"ස්",word:"sunce",reading:"සුන්ත්සේ",meaning:"හිරු"},
 {latin:"Š",cyrillic:"Ш",name:"ෂේ",sound:"ෂ්",word:"škola",reading:"ෂ්කොලා",meaning:"පාසල"},
 {latin:"T",cyrillic:"Т",name:"තේ",sound:"ත්",word:"tata",reading:"තාතා",meaning:"තාත්තා"},
 {latin:"U",cyrillic:"У",name:"උ",sound:"උ / ඌ",word:"ulica",reading:"උලිත්සා",meaning:"වීදිය"},
 {latin:"V",cyrillic:"В",name:"වේ",sound:"ව්",word:"voda",reading:"වොදා",meaning:"වතුර"},
 {latin:"Z",cyrillic:"З",name:"සේ",sound:"ස් (හඬ ඇති)",word:"zima",reading:"සිමා",meaning:"ශීත කාලය"},
 {latin:"Ž",cyrillic:"Ж",name:"ෂේ",sound:"මෘදු ෂ් / zh",word:"žena",reading:"ෂෙනා",meaning:"කාන්තාව"}
];

const SERBIAN_LETTER_NAMES = {
 A:"a",B:"be",C:"ce","Č":"če","Ć":"će",D:"de","Dž":"dže","Đ":"đe",
 E:"e",F:"ef",G:"ge",H:"ha",I:"i",J:"je",K:"ka",L:"el","Lj":"lje",
 M:"em",N:"en","Nj":"nje",O:"o",P:"pe",R:"er",S:"es","Š":"še",T:"te",
 U:"u",V:"ve",Z:"ze","Ž":"že"
};
SERBIAN_ALPHABET.forEach(item=>{item.spokenName=SERBIAN_LETTER_NAMES[item.latin];});

export const ENGLISH_ALPHABET = [
 ["A","ඒ","ඇ","apple","ඇපල්","ඇපල් ගෙඩිය"],
 ["B","බී","බ්","book","බුක්","පොත"],
 ["C","සී","ක් / ස්","cat","කැට්","බළලා"],
 ["D","ඩී","ඩ්","dog","ඩෝග්","බල්ලා"],
 ["E","ඊ","එ / එ්","egg","එග්","බිත්තරය"],
 ["F","එෆ්","ෆ්","fish","ෆිෂ්","මාළුවා"],
 ["G","ජී","ග් / ජ්","go","ගෝ","යන්න"],
 ["H","ඒච්","හ්","hat","හැට්","තොප්පිය"],
 ["I","අයි","ඉ / අයි","ink","ඉංක","තීන්ත"],
 ["J","ජේ","ජ්","jam","ජෑම්","ජෑම්"],
 ["K","කේ","ක්","kite","කයිට්","සරුංගලය"],
 ["L","එල්","ල්","leg","ලෙග්","කකුල"],
 ["M","එම්","ම්","moon","මූන්","සඳ"],
 ["N","එන්","න්","nose","නෝස්","නාසය"],
 ["O","ඕ","ඔ / අ","orange","ඔරින්ජ්","දොඩම් ගෙඩිය"],
 ["P","පී","ප්","pen","පෙන්","පෑන"],
 ["Q","කියූ","ක්ව","queen","ක්වීන්","රැජින"],
 ["R","ආර්","ර්","red","රෙඩ්","රතු"],
 ["S","එස්","ස්","sun","සන්","හිරු"],
 ["T","ටී","ට්","top","ටොප්","ඉහළ / මුදුන"],
 ["U","යූ","අ / යූ","umbrella","අම්බ්‍රෙලා","කුඩය"],
 ["V","වී","ව්","van","වැන්","වෑන් රථය"],
 ["W","ඩබල් යූ","ව්","water","වෝටර්","වතුර"],
 ["X","එක්ස්","ක්ස්","X-ray","එක්ස්-රේ","එක්ස් කිරණ"],
 ["Y","වයි","ය්","yes","යෙස්","ඔව්"],
 ["Z","සෙඩ් / සී","ස්","zoo","සූ","සත්වෝද්‍යානය"]
].map(([letter,name,sound,word,reading,meaning])=>({letter,name,sound,word,reading,meaning}));
const ENGLISH_LETTER_NAMES={A:"ay",B:"bee",C:"see",D:"dee",E:"ee",F:"ef",G:"gee",H:"aitch",I:"eye",J:"jay",K:"kay",L:"el",M:"em",N:"en",O:"oh",P:"pee",Q:"cue",R:"ar",S:"ess",T:"tee",U:"you",V:"vee",W:"double u",X:"ex",Y:"why",Z:"zed"};
ENGLISH_ALPHABET.forEach(item=>{item.spokenName=ENGLISH_LETTER_NAMES[item.letter];});
