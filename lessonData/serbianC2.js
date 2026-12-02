// Lazy BasaNova Serbian C2 lesson data. One lesson object is created on demand.
const lessonFactories = [
  () => ({
    "id": "sr-c2-l1",
    "unit": "C2 · Pragmatičko značenje i posredna poruka",
    "title": "C2 · 1 · Pragmatičko značenje i posredna poruka",
    "objective": "Analizirajte odnos između implicitnog značenja, konteksta i namere govornika.",
    "vocabulary": [
      {
        "word": "implikatura",
        "reading": "ඉම්ප්ල්ඉක්අට්උර්අ",
        "meaning": "ව්‍යංගාර්ථය",
        "example": "To je, najblaže rečeno, bio zanimljiv izbor reči.",
        "translation": "එය අවම වශයෙන් කිවහොත් සිත්ගන්නාසුලු වචන තේරීමක් විය."
      },
      {
        "word": "zaključivanje",
        "reading": "ස්අක්ල්ය්උච්ඉව්අන්ය්එ",
        "meaning": "නිගමනය",
        "example": "Njena pauza je nagovestila neslaganje, bez direktnog izjašnjavanja.",
        "translation": "ඇගේ නිහඬ විරාමය සෘජුව නොකියා එකඟ නොවීමක් ඉඟි කළේය."
      },
      {
        "word": "preduslov",
        "reading": "ප්ර්එඩ්උස්ල්ඔව්",
        "meaning": "පූර්ව උපකල්පනය",
        "example": "Primedba se oslanja na zajedničko poznavanje konteksta.",
        "translation": "එම ප්‍රකාශය පොදු සන්දර්භ දැනුම මත රඳා පවතී."
      },
      {
        "word": "suptilnost",
        "reading": "ස්උප්ට්ඉල්න්ඔස්ට්",
        "meaning": "සූක්ෂ්ම බව",
        "example": "Pažljiv čitalac može zaključiti kakav je neizrečeni stav govornika.",
        "translation": "සැලකිලිමත් පාඨකයෙකුට කථකයා නොකී ස්ථාවරය අනුමාන කළ හැකිය."
      },
      {
        "word": "ublažavanje",
        "reading": "උබ්ල්අෂ්අව්අන්ය්එ",
        "meaning": "අවම කර පෙන්වීම",
        "example": "U pragmatičkom tumačenju, izraz „ublažavanje“ pomaže da se precizira predmet analize.",
        "translation": "මෙම සන්දර්භීය අර්ථකථනය තුළ “ublažavanje” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "aluzija",
        "reading": "අල්උස්ඉය්අ",
        "meaning": "වක්‍ර ඉඟිය",
        "example": "Bez jasnog objašnjenja izraza „aluzija“, čitalac može pogrešno razumeti argument.",
        "translation": "“aluzija” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "kontekstualan",
        "reading": "ක්ඔන්ට්එක්ස්ට්උඅල්අන්",
        "meaning": "සන්දර්භානුකූල",
        "example": "Primer pokazuje kako „kontekstualan“ menja tumačenje u okviru teme: pragmatičkom tumačenju.",
        "translation": "මෙම උදාහරණය සන්දර්භීය අර්ථකථනය සන්දර්භය තුළ “kontekstualan” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "dvosmislen",
        "reading": "ඩ්ව්ඔස්ම්ඉස්ල්එන්",
        "meaning": "අර්ථ දෙකක් ඇති",
        "example": "Istraživač je izdvojio „dvosmislen“ kao važan element za poređenje različitih stavova.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “dvosmislen” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Gramatika, stil i značenje",
    "grammar": "U složenom diskursu razlikujte doslovno značenje, implikaturu i nameru govornika. Prilagodite registar publici i jasno označite stepen sigurnosti u tumačenju.",
    "examples": [
      {
        "text": "To je, najblaže rečeno, bio zanimljiv izbor reči.",
        "reading": "ට්ඔ ය්එ, න්අය්බ්ල්අෂ්එ ර්එච්එන්ඔ, බ්ඉඔ ස්අන්ඉම්ල්ය්ඉව් ඉස්බ්ඔර් ර්එච්ඉ.",
        "meaning": "එය අවම වශයෙන් කිවහොත් සිත්ගන්නාසුලු වචන තේරීමක් විය."
      },
      {
        "text": "Njena pauza je nagovestila neslaganje, bez direktnog izjašnjavanja.",
        "reading": "න්ය්එන්අ ප්අඋස්අ ය්එ න්අග්ඔව්එස්ට්ඉල්අ න්එස්ල්අග්අන්ය්එ, බ්එස් ඩ්ඉර්එක්ට්න්ඔග් ඉස්ය්අෂ්න්ය්අව්අන්ය්අ.",
        "meaning": "ඇගේ නිහඬ විරාමය සෘජුව නොකියා එකඟ නොවීමක් ඉඟි කළේය."
      },
      {
        "text": "Primedba se oslanja na zajedničko poznavanje konteksta.",
        "reading": "ප්ර්ඉම්එඩ්බ්අ ස්එ ඔස්ල්අන්ය්අ න්අ ස්අය්එඩ්න්ඉච්ක්ඔ ප්ඔස්න්අව්අන්ය්එ ක්ඔන්ට්එක්ස්ට්අ.",
        "meaning": "එම ප්‍රකාශය පොදු සන්දර්භ දැනුම මත රඳා පවතී."
      },
      {
        "text": "Pažljiv čitalac može zaključiti kakav je neizrečeni stav govornika.",
        "reading": "ප්අෂ්ල්ය්ඉව් ච්ඉට්අල්අට්ස් ම්ඔෂ්එ ස්අක්ල්ය්උච්ඉට්ඉ ක්අක්අව් ය්එ න්එඉස්ර්එච්එන්ඉ ස්ට්අව් ග්ඔව්ඔර්න්ඉක්අ.",
        "meaning": "සැලකිලිමත් පාඨකයෙකුට කථකයා නොකී ස්ථාවරය අනුමාන කළ හැකිය."
      }
    ],
    "dialogue": [
      {
        "text": "Primedba zvuči ljubazno, ali šta implicira?",
        "reading": "ප්ර්ඉම්එද්බ්අ ස්ව්උච්ඉ ල්ය්උබ්අස්න්ඔ, අල්ඉ ෂ්ත්අ ඉම්ප්ල්ඉට්ස්ඉර්අ?",
        "meaning": "ප්‍රකාශය ආචාරශීලීව ඇසුණත් එයින් ඉඟි කරන්නේ කුමක්ද?"
      },
      {
        "text": "Podrazumeva se da je rok već propušten.",
        "reading": "ප්ඔද්ර්අස්උම්එව්අ ස්එ ද්අ ය්එ ර්ඔක් ව්එච් ප්ර්ඔප්උෂ්ත්එන්.",
        "meaning": "නියමිත කාලය දැනටමත් ඉක්මවා ඇති බව එහි පූර්වකල්පනයයි."
      },
      {
        "text": "Da li govornik možda želi blažu kritiku?",
        "reading": "ද්අ ල්ඉ ග්ඔව්ඔර්න්ඉක් ම්ඔෂ්ද්අ ෂ්එල්ඉ බ්ල්අෂ්උ ක්ර්ඉත්ඉක්උ?",
        "meaning": "කථකයා මෘදු විවේචනයක් කිරීමට අදහස් කරනවා විය හැකිද?"
      },
      {
        "text": "Da; ublažavanje prepušta sagovorniku da sam zaključi šta je kritikovano.",
        "reading": "ද්අ; උබ්ල්අෂ්අව්අන්ය්එ ප්ර්එප්උෂ්ත්අ ස්අග්ඔව්ඔර්න්ඉක්උ ද්අ ස්අම් ස්අක්ල්ය්උච්ඉ ෂ්ත්අ ය්එ ක්ර්ඉත්ඉක්ඔව්අන්ඔ.",
        "meaning": "ඔව්. මෘදු ප්‍රකාශය නිසා අසන්නාට විවේචනය අනුමාන කළ හැකිය."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "To je, najblaže rečeno, bio zanimljiv izbor reči. Njena pauza je nagovestila neslaganje, bez direktnog izjašnjavanja. Primedba se oslanja na zajedničko poznavanje konteksta. Pažljiv čitalac može zaključiti kakav je neizrečeni stav govornika.",
      "reading": "ට්ඔ ය්එ, න්අය්බ්ල්අෂ්එ ර්එච්එන්ඔ, බ්ඉඔ ස්අන්ඉම්ල්ය්ඉව් ඉස්බ්ඔර් ර්එච්ඉ. න්ය්එන්අ ප්අඋස්අ ය්එ න්අග්ඔව්එස්ට්ඉල්අ න්එස්ල්අග්අන්ය්එ, බ්එස් ඩ්ඉර්එක්ට්න්ඔග් ඉස්ය්අෂ්න්ය්අව්අන්ය්අ. ප්ර්ඉම්එඩ්බ්අ ස්එ ඔස්ල්අන්ය්අ න්අ ස්අය්එඩ්න්ඉච්ක්ඔ ප්ඔස්න්අව්අන්ය්එ ක්ඔන්ට්එක්ස්ට්අ. ප්අෂ්ල්ය්ඉව් ච්ඉට්අල්අට්ස් ම්ඔෂ්එ ස්අක්ල්ය්උච්ඉට්ඉ ක්අක්අව් ය්එ න්එඉස්ර්එච්එන්ඉ ස්ට්අව් ග්ඔව්ඔර්න්ඉක්අ.",
      "options": [
        "එය අවම වශයෙන් කිවහොත් සිත්ගන්නාසුලු වචන තේරීමක් විය. ඇගේ නිහඬ විරාමය සෘජුව නොකියා එකඟ නොවීමක් ඉඟි කළේය.",
        "සියලු ප්‍රකාශ සෘජු සහ අර්ථ දෙකක් නැති ඒවාය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji pojam je ključan za ovu lekciju?",
        "options": [
          "implikatura",
          "zaključivanje",
          "preduslov"
        ],
        "answer": 0,
        "explanation": "implikatura je ključni pojam ove teme."
      },
      {
        "prompt": "Izaberite još jedan važan stručni izraz.",
        "options": [
          "suptilnost",
          "ublažavanje",
          "aluzija"
        ],
        "answer": 1,
        "explanation": "Izraz ublažavanje takođe je važan za ovu temu."
      },
      {
        "prompt": "Šta treba da usmerava nijansirano tumačenje?",
        "options": [
          "Samo rečničko značenje",
          "Nepotkrepljena pretpostavka",
          "Kontekst, dokazi i namera govornika"
        ],
        "answer": 2,
        "explanation": "Tumačenje treba da uzme u obzir kontekst i dokaze."
      },
      {
        "prompt": "Kako treba izraziti neizvesnost?",
        "options": [
          "Precizno ograničiti tvrdnju",
          "Predstaviti zaključak kao dokazanu činjenicu",
          "Zanemariti alternativna tumačenja"
        ],
        "answer": 0,
        "explanation": "Na nivou C2 neophodno je precizno označiti stepen sigurnosti."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l2",
    "unit": "C2 · Ironija, sarkazam i sofisticirani humor",
    "title": "C2 · 2 · Ironija, sarkazam i sofisticirani humor",
    "objective": "Prepoznajte ironiju, ton govora i društveni odnos, pa odaberite odgovarajući odgovor.",
    "vocabulary": [
      {
        "word": "ironija",
        "reading": "ඉර්ඔන්ඉය්අ",
        "meaning": "උපහාසය",
        "example": "Ironija postaje jasna tek u poslednjoj rečenici.",
        "translation": "උපහාසය පැහැදිලි වන්නේ අවසාන වාක්‍යයේදී පමණි."
      },
      {
        "word": "sarkazam",
        "reading": "ස්අර්ක්අස්අම්",
        "meaning": "උපහාසාත්මක කථනය",
        "example": "Njegovo ravnodušno izlaganje učinilo je primedbu neočekivano duhovitom.",
        "translation": "ඔහු හැඟීම් නොපෙන්වා කී නිසා එම ප්‍රකාශය අනපේක්ෂිත ලෙස විහිළුකාරී විය."
      },
      {
        "word": "parodija",
        "reading": "ප්අර්ඔඩ්ඉය්අ",
        "meaning": "අනුකරණ උපහාසය",
        "example": "Parodija oponaša stil i istovremeno otkriva njegove slabosti.",
        "translation": "අනුකරණ උපහාසය ශෛලිය අනුකරණය කරන අතර එහි දුර්වලතා හෙළි කරයි."
      },
      {
        "word": "poenta",
        "reading": "ප්ඔඑන්ට්අ",
        "meaning": "හාස්‍යයේ අවසාන හැරවුම",
        "example": "Sarkazam može narušiti poverenje kada odnos nije jasan.",
        "translation": "සම්බන්ධතාව පැහැදිලි නැති විට උපහාසාත්මක කථනය විශ්වාසය බිඳ දැමිය හැකිය."
      },
      {
        "word": "ravnodušan izraz",
        "reading": "ර්අව්න්ඔඩ්උෂ්අන් ඉස්ර්අස්",
        "meaning": "හැඟීම් නොපෙන්වන කථන රටාව",
        "example": "U humoru i ironiji, izraz „ravnodušan izraz“ pomaže da se precizira predmet analize.",
        "translation": "මෙම හාස්‍යය සහ උපහාසය තුළ “ravnodušan izraz” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "satiričan",
        "reading": "ස්අට්ඉර්ඉච්අන්",
        "meaning": "උපහාසාත්මක විවේචනාත්මක",
        "example": "Bez jasnog objašnjenja izraza „satiričan“, čitalac može pogrešno razumeti argument.",
        "translation": "“satiričan” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "duhovitost",
        "reading": "ඩ්උහ්ඔව්ඉට්ඔස්ට්",
        "meaning": "චතුර හාස්‍යය",
        "example": "Primer pokazuje kako „duhovitost“ menja tumačenje u okviru teme: humoru i ironiji.",
        "translation": "මෙම උදාහරණය හාස්‍යය සහ උපහාසය සන්දර්භය තුළ “duhovitost” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "ton",
        "reading": "ට්ඔන්",
        "meaning": "කථන ස්වරය",
        "example": "Istraživač je izdvojio „ton“ kao važan element za poređenje različitih stavova.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “ton” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Gramatika, stil i značenje",
    "grammar": "U složenom diskursu razlikujte doslovno značenje, implikaturu i nameru govornika. Prilagodite registar publici i jasno označite stepen sigurnosti u tumačenju.",
    "examples": [
      {
        "text": "Ironija postaje jasna tek u poslednjoj rečenici.",
        "reading": "ඉර්ඔන්ඉය්අ ප්ඔස්ට්අය්එ ය්අස්න්අ ට්එක් උ ප්ඔස්ල්එඩ්න්ය්ඔය් ර්එච්එන්ඉට්ස්ඉ.",
        "meaning": "උපහාසය පැහැදිලි වන්නේ අවසාන වාක්‍යයේදී පමණි."
      },
      {
        "text": "Njegovo ravnodušno izlaganje učinilo je primedbu neočekivano duhovitom.",
        "reading": "න්ය්එග්ඔව්ඔ ර්අව්න්ඔඩ්උෂ්න්ඔ ඉස්ල්අග්අන්ය්එ උච්ඉන්ඉල්ඔ ය්එ ප්ර්ඉම්එඩ්බ්උ න්එඔච්එක්ඉව්අන්ඔ ඩ්උහ්ඔව්ඉට්ඔම්.",
        "meaning": "ඔහු හැඟීම් නොපෙන්වා කී නිසා එම ප්‍රකාශය අනපේක්ෂිත ලෙස විහිළුකාරී විය."
      },
      {
        "text": "Parodija oponaša stil i istovremeno otkriva njegove slabosti.",
        "reading": "ප්අර්ඔඩ්ඉය්අ ඔප්ඔන්අෂ්අ ස්ට්ඉල් ඉ ඉස්ට්ඔව්ර්එම්එන්ඔ ඔට්ක්ර්ඉව්අ න්ය්එග්ඔව්එ ස්ල්අබ්ඔස්ට්ඉ.",
        "meaning": "අනුකරණ උපහාසය ශෛලිය අනුකරණය කරන අතර එහි දුර්වලතා හෙළි කරයි."
      },
      {
        "text": "Sarkazam može narušiti poverenje kada odnos nije jasan.",
        "reading": "ස්අර්ක්අස්අම් ම්ඔෂ්එ න්අර්උෂ්ඉට්ඉ ප්ඔව්එර්එන්ය්එ ක්අඩ්අ ඔඩ්න්ඔස් න්ඉය්එ ය්අස්අන්.",
        "meaning": "සම්බන්ධතාව පැහැදිලි නැති විට උපහාසාත්මක කථනය විශ්වාසය බිඳ දැමිය හැකිය."
      }
    ],
    "dialogue": [
      {
        "text": "Zašto završna rečenica čini scenu ironičnom?",
        "reading": "ස්අෂ්ත්ඔ ස්අව්ර්ෂ්න්අ ර්එච්එන්ඉට්ස්අ ච්ඉන්ඉ ස්ට්ස්එන්උ ඉර්ඔන්ඉච්න්ඔම්?",
        "meaning": "අවසාන වාක්‍යය දර්ශනය උපහාසාත්මක කරන්නේ ඇයි?"
      },
      {
        "text": "Ona preokreće samouverenost uspostavljenu na početku.",
        "reading": "ඔන්අ ප්ර්එඔක්ර්එච්එ ස්අම්ඔඋව්එර්එන්ඔස්ත් උස්ප්ඔස්ත්අව්ල්ය්එන්උ න්අ ප්ඔච්එත්ක්උ.",
        "meaning": "එය ආරම්භයේ ඇති කළ විශ්වාසය පෙරළයි."
      },
      {
        "text": "Da li je humor usmeren samo na jedan lik?",
        "reading": "ද්අ ල්ඉ ය්එ හ්උම්ඔර් උස්ම්එර්එන් ස්අම්ඔ න්අ ය්එද්අන් ල්ඉක්?",
        "meaning": "හාස්‍යය එක් චරිතයකට පමණක් යොමු වී තිබේද?"
      },
      {
        "text": "Ne; parodija razotkriva i navike same institucije.",
        "reading": "න්එ; ප්අර්ඔද්ඉය්අ ර්අස්ඔත්ක්ර්ඉව්අ ඉ න්අව්ඉක්එ ස්අම්එ ඉන්ස්ත්ඉත්උට්ස්ඉය්එ.",
        "meaning": "නැහැ. අනුකරණ උපහාසය ආයතනයේ පුරුදුද හෙළි කරයි."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Ironija postaje jasna tek u poslednjoj rečenici. Njegovo ravnodušno izlaganje učinilo je primedbu neočekivano duhovitom. Parodija oponaša stil i istovremeno otkriva njegove slabosti. Sarkazam može narušiti poverenje kada odnos nije jasan.",
      "reading": "ඉර්ඔන්ඉය්අ ප්ඔස්ට්අය්එ ය්අස්න්අ ට්එක් උ ප්ඔස්ල්එඩ්න්ය්ඔය් ර්එච්එන්ඉට්ස්ඉ. න්ය්එග්ඔව්ඔ ර්අව්න්ඔඩ්උෂ්න්ඔ ඉස්ල්අග්අන්ය්එ උච්ඉන්ඉල්ඔ ය්එ ප්ර්ඉම්එඩ්බ්උ න්එඔච්එක්ඉව්අන්ඔ ඩ්උහ්ඔව්ඉට්ඔම්. ප්අර්ඔඩ්ඉය්අ ඔප්ඔන්අෂ්අ ස්ට්ඉල් ඉ ඉස්ට්ඔව්ර්එම්එන්ඔ ඔට්ක්ර්ඉව්අ න්ය්එග්ඔව්එ ස්ල්අබ්ඔස්ට්ඉ. ස්අර්ක්අස්අම් ම්ඔෂ්එ න්අර්උෂ්ඉට්ඉ ප්ඔව්එර්එන්ය්එ ක්අඩ්අ ඔඩ්න්ඔස් න්ඉය්එ ය්අස්අන්.",
      "options": [
        "සියලු ප්‍රකාශ සෘජු සහ අර්ථ දෙකක් නැති ඒවාය.",
        "උපහාසය පැහැදිලි වන්නේ අවසාන වාක්‍යයේදී පමණි. ඔහු හැඟීම් නොපෙන්වා කී නිසා එම ප්‍රකාශය අනපේක්ෂිත ලෙස විහිළුකාරී විය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji pojam je ključan za ovu lekciju?",
        "options": [
          "sarkazam",
          "ironija",
          "parodija"
        ],
        "answer": 1,
        "explanation": "ironija je ključni pojam ove teme."
      },
      {
        "prompt": "Izaberite još jedan važan stručni izraz.",
        "options": [
          "poenta",
          "satiričan",
          "ravnodušan izraz"
        ],
        "answer": 2,
        "explanation": "Izraz ravnodušan izraz takođe je važan za ovu temu."
      },
      {
        "prompt": "Šta treba da usmerava nijansirano tumačenje?",
        "options": [
          "Kontekst, dokazi i namera govornika",
          "Samo rečničko značenje",
          "Nepotkrepljena pretpostavka"
        ],
        "answer": 0,
        "explanation": "Tumačenje treba da uzme u obzir kontekst i dokaze."
      },
      {
        "prompt": "Kako treba izraziti neizvesnost?",
        "options": [
          "Predstaviti zaključak kao dokazanu činjenicu",
          "Precizno ograničiti tvrdnju",
          "Zanemariti alternativna tumačenja"
        ],
        "answer": 1,
        "explanation": "Na nivou C2 neophodno je precizno označiti stepen sigurnosti."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l3",
    "unit": "C2 · Dijalekatske razlike i sociolingvistički identitet",
    "title": "C2 · 3 · Dijalekatske razlike i sociolingvistički identitet",
    "objective": "Analizirajte razlike između dijalekata, društvenih jezičkih obrazaca i standardnog jezika.",
    "vocabulary": [
      {
        "word": "idiolekt",
        "reading": "ඉඩ්ඉඔල්එක්ට්",
        "meaning": "පුද්ගලික භාෂා රටාව",
        "example": "Njen idiolekt odražava uticaje nekoliko regiona.",
        "translation": "ඇගේ පුද්ගලික භාෂා රටාව ප්‍රදේශ කිහිපයක බලපෑම් පෙන්වයි."
      },
      {
        "word": "narodni govor",
        "reading": "න්අර්ඔඩ්න්ඉ ග්ඔව්ඔර්",
        "meaning": "ප්‍රාදේශීය ජනවහර",
        "example": "Promena jezičkog koda može ukazivati na identitet i društvenu pripadnost.",
        "translation": "භාෂා මාරු කිරීම අනන්‍යතාව සහ සමාජ සම්බන්ධතාව පෙන්විය හැකිය."
      },
      {
        "word": "registar",
        "reading": "ර්එග්ඉස්ට්අර්",
        "meaning": "භාෂා භාවිත මට්ටම",
        "example": "Dijalekat je sistematičan govor, a ne neispravan jezik.",
        "translation": "උපභාෂාවක් යනු ක්‍රමවත් කථන රටාවකි; දෝෂ සහිත භාෂාවක් නොවේ."
      },
      {
        "word": "promena jezičkog koda",
        "reading": "ප්ර්ඔම්එන්අ ය්එස්ඉච්ක්ඔග් ක්ඔඩ්අ",
        "meaning": "භාෂා මාරු කිරීම",
        "example": "Standardni oblik je koristan, ali ne uklanja jezičke razlike.",
        "translation": "සම්මත ආකාරය ප්‍රයෝජනවත් වුවත් භාෂා වෙනස්කම් මකා නොදමයි."
      },
      {
        "word": "akcenat",
        "reading": "අක්ට්ස්එන්අට්",
        "meaning": "උච්චාරණ රටාව",
        "example": "U dijalekatskoj analizi, izraz „akcenat“ pomaže da se precizira predmet analize.",
        "translation": "මෙම උපභාෂා විශ්ලේෂණය තුළ “akcenat” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "sociolekt",
        "reading": "ස්ඔට්ස්ඉඔල්එක්ට්",
        "meaning": "සමාජ කණ්ඩායම් භාෂාව",
        "example": "Bez jasnog objašnjenja izraza „sociolekt“, čitalac može pogrešno razumeti argument.",
        "translation": "“sociolekt” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "standardizacija",
        "reading": "ස්ට්අන්ඩ්අර්ඩ්ඉස්අට්ස්ඉය්අ",
        "meaning": "සම්මතකරණය",
        "example": "Primer pokazuje kako „standardizacija“ menja tumačenje u okviru teme: dijalekatskoj analizi.",
        "translation": "මෙම උදාහරණය උපභාෂා විශ්ලේෂණය සන්දර්භය තුළ “standardizacija” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "varijacija",
        "reading": "ව්අර්ඉය්අට්ස්ඉය්අ",
        "meaning": "වෙනස්කම්",
        "example": "Istraživač je izdvojio „varijacija“ kao važan element za poređenje različitih stavova.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “varijacija” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Gramatika, stil i značenje",
    "grammar": "U složenom diskursu razlikujte doslovno značenje, implikaturu i nameru govornika. Prilagodite registar publici i jasno označite stepen sigurnosti u tumačenju.",
    "examples": [
      {
        "text": "Njen idiolekt odražava uticaje nekoliko regiona.",
        "reading": "න්ය්එන් ඉඩ්ඉඔල්එක්ට් ඔඩ්ර්අෂ්අව්අ උට්ඉට්ස්අය්එ න්එක්ඔල්ඉක්ඔ ර්එග්ඉඔන්අ.",
        "meaning": "ඇගේ පුද්ගලික භාෂා රටාව ප්‍රදේශ කිහිපයක බලපෑම් පෙන්වයි."
      },
      {
        "text": "Promena jezičkog koda može ukazivati na identitet i društvenu pripadnost.",
        "reading": "ප්ර්ඔම්එන්අ ය්එස්ඉච්ක්ඔග් ක්ඔඩ්අ ම්ඔෂ්එ උක්අස්ඉව්අට්ඉ න්අ ඉඩ්එන්ට්ඉට්එට් ඉ ඩ්ර්උෂ්ට්ව්එන්උ ප්ර්ඉප්අඩ්න්ඔස්ට්.",
        "meaning": "භාෂා මාරු කිරීම අනන්‍යතාව සහ සමාජ සම්බන්ධතාව පෙන්විය හැකිය."
      },
      {
        "text": "Dijalekat je sistematičan govor, a ne neispravan jezik.",
        "reading": "ඩ්ඉය්අල්එක්අට් ය්එ ස්ඉස්ට්එම්අට්ඉච්අන් ග්ඔව්ඔර්, අ න්එ න්එඉස්ප්ර්අව්අන් ය්එස්ඉක්.",
        "meaning": "උපභාෂාවක් යනු ක්‍රමවත් කථන රටාවකි; දෝෂ සහිත භාෂාවක් නොවේ."
      },
      {
        "text": "Standardni oblik je koristan, ali ne uklanja jezičke razlike.",
        "reading": "ස්ට්අන්ඩ්අර්ඩ්න්ඉ ඔබ්ල්ඉක් ය්එ ක්ඔර්ඉස්ට්අන්, අල්ඉ න්එ උක්ල්අන්ය්අ ය්එස්ඉච්ක්එ ර්අස්ල්ඉක්එ.",
        "meaning": "සම්මත ආකාරය ප්‍රයෝජනවත් වුවත් භාෂා වෙනස්කම් මකා නොදමයි."
      }
    ],
    "dialogue": [
      {
        "text": "Da li govornik menja registar tokom intervjua?",
        "reading": "ද්අ ල්ඉ ග්ඔව්ඔර්න්ඉක් ම්එන්ය්අ ර්එග්ඉස්ත්අර් ත්ඔක්ඔම් ඉන්ත්එර්ව්ය්උඅ?",
        "meaning": "සම්මුඛ සාකච්ඡාවේදී කථකයා භාෂා මට්ටම වෙනස් කරනවාද?"
      },
      {
        "text": "Da, formalni registar se menja kada pomene porodična sećanja.",
        "reading": "ද්අ, ෆ්ඔර්ම්අල්න්ඉ ර්එග්ඉස්ත්අර් ස්එ ම්එන්ය්අ ක්අද්අ ප්ඔම්එන්එ ප්ඔර්ඔද්ඉච්න්අ ස්එච්අන්ය්අ.",
        "meaning": "ඔව්. පවුලේ මතක සඳහන් කරන විට විධිමත් මට්ටම වෙනස් වේ."
      },
      {
        "text": "Da li je to znak nedoslednosti?",
        "reading": "ද්අ ල්ඉ ය්එ ත්ඔ ස්න්අක් න්එද්ඔස්ල්එද්න්ඔස්ත්ඉ?",
        "meaning": "එය නොගැළපීමක ලකුණක්ද?"
      },
      {
        "text": "Ne; promena koda može pokazati identitet i svest o publici.",
        "reading": "න්එ; ප්ර්ඔම්එන්අ ක්ඔද්අ ම්ඔෂ්එ ප්ඔක්අස්අත්ඉ ඉද්එන්ත්ඉත්එත් ඉ ස්ව්එස්ත් ඔ ප්උබ්ල්ඉට්ස්ඉ.",
        "meaning": "නැහැ. භාෂා මාරුව අනන්‍යතාව සහ අසන්නන් පිළිබඳ අවබෝධය පෙන්විය හැකිය."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Njen idiolekt odražava uticaje nekoliko regiona. Promena jezičkog koda može ukazivati na identitet i društvenu pripadnost. Dijalekat je sistematičan govor, a ne neispravan jezik. Standardni oblik je koristan, ali ne uklanja jezičke razlike.",
      "reading": "න්ය්එන් ඉඩ්ඉඔල්එක්ට් ඔඩ්ර්අෂ්අව්අ උට්ඉට්ස්අය්එ න්එක්ඔල්ඉක්ඔ ර්එග්ඉඔන්අ. ප්ර්ඔම්එන්අ ය්එස්ඉච්ක්ඔග් ක්ඔඩ්අ ම්ඔෂ්එ උක්අස්ඉව්අට්ඉ න්අ ඉඩ්එන්ට්ඉට්එට් ඉ ඩ්ර්උෂ්ට්ව්එන්උ ප්ර්ඉප්අඩ්න්ඔස්ට්. ඩ්ඉය්අල්එක්අට් ය්එ ස්ඉස්ට්එම්අට්ඉච්අන් ග්ඔව්ඔර්, අ න්එ න්එඉස්ප්ර්අව්අන් ය්එස්ඉක්. ස්ට්අන්ඩ්අර්ඩ්න්ඉ ඔබ්ල්ඉක් ය්එ ක්ඔර්ඉස්ට්අන්, අල්ඉ න්එ උක්ල්අන්ය්අ ය්එස්ඉච්ක්එ ර්අස්ල්ඉක්එ.",
      "options": [
        "සියලු ප්‍රකාශ සෘජු සහ අර්ථ දෙකක් නැති ඒවාය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "ඇගේ පුද්ගලික භාෂා රටාව ප්‍රදේශ කිහිපයක බලපෑම් පෙන්වයි. භාෂා මාරු කිරීම අනන්‍යතාව සහ සමාජ සම්බන්ධතාව පෙන්විය හැකිය."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji pojam je ključan za ovu lekciju?",
        "options": [
          "narodni govor",
          "registar",
          "idiolekt"
        ],
        "answer": 2,
        "explanation": "idiolekt je ključni pojam ove teme."
      },
      {
        "prompt": "Izaberite još jedan važan stručni izraz.",
        "options": [
          "akcenat",
          "promena jezičkog koda",
          "sociolekt"
        ],
        "answer": 0,
        "explanation": "Izraz akcenat takođe je važan za ovu temu."
      },
      {
        "prompt": "Šta treba da usmerava nijansirano tumačenje?",
        "options": [
          "Samo rečničko značenje",
          "Kontekst, dokazi i namera govornika",
          "Nepotkrepljena pretpostavka"
        ],
        "answer": 1,
        "explanation": "Tumačenje treba da uzme u obzir kontekst i dokaze."
      },
      {
        "prompt": "Kako treba izraziti neizvesnost?",
        "options": [
          "Predstaviti zaključak kao dokazanu činjenicu",
          "Zanemariti alternativna tumačenja",
          "Precizno ograničiti tvrdnju"
        ],
        "answer": 2,
        "explanation": "Na nivou C2 neophodno je precizno označiti stepen sigurnosti."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l4",
    "unit": "C2 · Retoričko uokviravanje i struktura ubeđivanja",
    "title": "C2 · 4 · Retoričko uokviravanje i struktura ubeđivanja",
    "objective": "Iznesite složenu ideju ubedljivo koristeći retoričko uokviravanje i protivargumente.",
    "vocabulary": [
      {
        "word": "uokviravanje",
        "reading": "උඔක්ව්ඉර්අව්අන්ය්එ",
        "meaning": "අර්ථ රාමුව සකස් කිරීම",
        "example": "Uvod predstavlja pitanje kao pitanje pravičnosti.",
        "translation": "ආරම්භය ගැටලුව සාධාරණත්වය පිළිබඳ ප්‍රශ්නයක් ලෙස රාමුගත කරයි."
      },
      {
        "word": "retorički",
        "reading": "ර්එට්ඔර්ඉච්ක්ඉ",
        "meaning": "වාග්මාලාත්මක",
        "example": "Umereno priznanje suprotne tačke može učiniti odgovor uverljivijim.",
        "translation": "මධ්‍යස්ථ පිළිගැනීමක් ප්‍රතිතර්කය වඩා විශ්වසනීය කරයි."
      },
      {
        "word": "ustupak",
        "reading": "උස්ට්උප්අක්",
        "meaning": "සහනය",
        "example": "Paralelna struktura daje argumentu pamtljiv ritam.",
        "translation": "සමාන්තර ව්‍යුහය තර්කයට මතකයේ රැඳෙන රිද්මයක් ලබා දෙයි."
      },
      {
        "word": "pobijanje",
        "reading": "ප්ඔබ්ඉය්අන්ය්එ",
        "meaning": "ප්‍රතිතර්කයට පිළිතුර",
        "example": "Govornik menja okvir rasprave, a da ne menja osnovne činjenice.",
        "translation": "කථකයා මූලික කරුණු වෙනස් නොකර සාකච්ඡාවේ රාමුව වෙනස් කරයි."
      },
      {
        "word": "anafora",
        "reading": "අන්අෆ්ඔර්අ",
        "meaning": "මුලදී වචන නැවත යෙදීම",
        "example": "U retoričkoj strategiji, izraz „anafora“ pomaže da se precizira predmet analize.",
        "translation": "මෙම වාග්මාලාත්මක උපාය තුළ “anafora” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "paralelizam",
        "reading": "ප්අර්අල්එල්ඉස්අම්",
        "meaning": "සමාන්තර වාක්‍ය රටාව",
        "example": "Bez jasnog objašnjenja izraza „paralelizam“, čitalac može pogrešno razumeti argument.",
        "translation": "“paralelizam” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "ritam govora",
        "reading": "ර්ඉට්අම් ග්ඔව්ඔර්අ",
        "meaning": "කථන රිද්මය",
        "example": "Primer pokazuje kako „ritam govora“ menja tumačenje u okviru teme: retoričkoj strategiji.",
        "translation": "මෙම උදාහරණය වාග්මාලාත්මක උපාය සන්දර්භය තුළ “ritam govora” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "ubedljiv",
        "reading": "උබ්එඩ්ල්ය්ඉව්",
        "meaning": "ඒත්තු ගන්වන",
        "example": "Istraživač je izdvojio „ubedljiv“ kao važan element za poređenje različitih stavova.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “ubedljiv” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Gramatika, stil i značenje",
    "grammar": "U složenom diskursu razlikujte doslovno značenje, implikaturu i nameru govornika. Prilagodite registar publici i jasno označite stepen sigurnosti u tumačenju.",
    "examples": [
      {
        "text": "Uvod predstavlja pitanje kao pitanje pravičnosti.",
        "reading": "උව්ඔඩ් ප්ර්එඩ්ස්ට්අව්ල්ය්අ ප්ඉට්අන්ය්එ ක්අඔ ප්ඉට්අන්ය්එ ප්ර්අව්ඉච්න්ඔස්ට්ඉ.",
        "meaning": "ආරම්භය ගැටලුව සාධාරණත්වය පිළිබඳ ප්‍රශ්නයක් ලෙස රාමුගත කරයි."
      },
      {
        "text": "Umereno priznanje suprotne tačke može učiniti odgovor uverljivijim.",
        "reading": "උම්එර්එන්ඔ ප්ර්ඉස්න්අන්ය්එ ස්උප්ර්ඔට්න්එ ට්අච්ක්එ ම්ඔෂ්එ උච්ඉන්ඉට්ඉ ඔඩ්ග්ඔව්ඔර් උව්එර්ල්ය්ඉව්ඉය්ඉම්.",
        "meaning": "මධ්‍යස්ථ පිළිගැනීමක් ප්‍රතිතර්කය වඩා විශ්වසනීය කරයි."
      },
      {
        "text": "Paralelna struktura daje argumentu pamtljiv ritam.",
        "reading": "ප්අර්අල්එල්න්අ ස්ට්ර්උක්ට්උර්අ ඩ්අය්එ අර්ග්උම්එන්ට්උ ප්අම්ට්ල්ය්ඉව් ර්ඉට්අම්.",
        "meaning": "සමාන්තර ව්‍යුහය තර්කයට මතකයේ රැඳෙන රිද්මයක් ලබා දෙයි."
      },
      {
        "text": "Govornik menja okvir rasprave, a da ne menja osnovne činjenice.",
        "reading": "ග්ඔව්ඔර්න්ඉක් ම්එන්ය්අ ඔක්ව්ඉර් ර්අස්ප්ර්අව්එ, අ ඩ්අ න්එ ම්එන්ය්අ ඔස්න්ඔව්න්එ ච්ඉන්ය්එන්ඉට්ස්එ.",
        "meaning": "කථකයා මූලික කරුණු වෙනස් නොකර සාකච්ඡාවේ රාමුව වෙනස් කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Kako uvod uokvirava predlog?",
        "reading": "ක්අක්ඔ උව්ඔද් උඔක්ව්ඉර්අව්අ ප්ර්එද්ල්ඔග්?",
        "meaning": "ආරම්භය යෝජනාව කෙසේ රාමුගත කරනවාද?"
      },
      {
        "text": "Predstavlja pitanje kao pitanje pravičnosti.",
        "reading": "ප්ර්එද්ස්ත්අව්ල්ය්අ ප්ඉත්අන්ය්එ ක්අඔ ප්ඉත්අන්ය්එ ප්ර්අව්ඉච්න්ඔස්ත්ඉ.",
        "meaning": "එය ගැටලුව සාධාරණත්වය පිළිබඳ ප්‍රශ්නයක් ලෙස ඉදිරිපත් කරයි."
      },
      {
        "text": "Šta čini argument ubedljivim?",
        "reading": "ෂ්ත්අ ච්ඉන්ඉ අර්ග්උම්එන්ත් උබ්එද්ල්ය්ඉව්ඉම්?",
        "meaning": "තර්කය ඒත්තු ගන්වනසුලු කරන්නේ කුමක්ද?"
      },
      {
        "text": "Umeren ustupak prati usmereno pobijanje protivargumenta.",
        "reading": "උම්එර්එන් උස්ත්උප්අක් ප්ර්අත්ඉ උස්ම්එර්එන්ඔ ප්ඔබ්ඉය්අන්ය්එ ප්ර්ඔත්ඉව්අර්ග්උම්එන්ත්අ.",
        "meaning": "මධ්‍යස්ථ පිළිගැනීමකට පසු ඉලක්කගත ප්‍රතිතර්කයක් ඉදිරිපත් කිරීමයි."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Uvod predstavlja pitanje kao pitanje pravičnosti. Umereno priznanje suprotne tačke može učiniti odgovor uverljivijim. Paralelna struktura daje argumentu pamtljiv ritam. Govornik menja okvir rasprave, a da ne menja osnovne činjenice.",
      "reading": "උව්ඔඩ් ප්ර්එඩ්ස්ට්අව්ල්ය්අ ප්ඉට්අන්ය්එ ක්අඔ ප්ඉට්අන්ය්එ ප්ර්අව්ඉච්න්ඔස්ට්ඉ. උම්එර්එන්ඔ ප්ර්ඉස්න්අන්ය්එ ස්උප්ර්ඔට්න්එ ට්අච්ක්එ ම්ඔෂ්එ උච්ඉන්ඉට්ඉ ඔඩ්ග්ඔව්ඔර් උව්එර්ල්ය්ඉව්ඉය්ඉම්. ප්අර්අල්එල්න්අ ස්ට්ර්උක්ට්උර්අ ඩ්අය්එ අර්ග්උම්එන්ට්උ ප්අම්ට්ල්ය්ඉව් ර්ඉට්අම්. ග්ඔව්ඔර්න්ඉක් ම්එන්ය්අ ඔක්ව්ඉර් ර්අස්ප්ර්අව්එ, අ ඩ්අ න්එ ම්එන්ය්අ ඔස්න්ඔව්න්එ ච්ඉන්ය්එන්ඉට්ස්එ.",
      "options": [
        "ආරම්භය ගැටලුව සාධාරණත්වය පිළිබඳ ප්‍රශ්නයක් ලෙස රාමුගත කරයි. මධ්‍යස්ථ පිළිගැනීමක් ප්‍රතිතර්කය වඩා විශ්වසනීය කරයි.",
        "සියලු ප්‍රකාශ සෘජු සහ අර්ථ දෙකක් නැති ඒවාය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji pojam je ključan za ovu lekciju?",
        "options": [
          "uokviravanje",
          "retorički",
          "ustupak"
        ],
        "answer": 0,
        "explanation": "uokviravanje je ključni pojam ove teme."
      },
      {
        "prompt": "Izaberite još jedan važan stručni izraz.",
        "options": [
          "pobijanje",
          "anafora",
          "paralelizam"
        ],
        "answer": 1,
        "explanation": "Izraz anafora takođe je važan za ovu temu."
      },
      {
        "prompt": "Šta treba da usmerava nijansirano tumačenje?",
        "options": [
          "Samo rečničko značenje",
          "Nepotkrepljena pretpostavka",
          "Kontekst, dokazi i namera govornika"
        ],
        "answer": 2,
        "explanation": "Tumačenje treba da uzme u obzir kontekst i dokaze."
      },
      {
        "prompt": "Kako treba izraziti neizvesnost?",
        "options": [
          "Precizno ograničiti tvrdnju",
          "Predstaviti zaključak kao dokazanu činjenicu",
          "Zanemariti alternativna tumačenja"
        ],
        "answer": 0,
        "explanation": "Na nivou C2 neophodno je precizno označiti stepen sigurnosti."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l5",
    "unit": "C2 · Leksičke nijanse i razlikovanje bliskih sinonima",
    "title": "C2 · 5 · Leksičke nijanse i razlikovanje bliskih sinonima",
    "objective": "Precizno razlikujte nijanse značenja i upotrebe bliskih sinonima.",
    "vocabulary": [
      {
        "word": "konotacija",
        "reading": "ක්ඔන්ඔට්අට්ස්ඉය්අ",
        "meaning": "අමතර හැඟවුම් අර්ථය",
        "example": "Dva glagola imaju slično osnovno značenje, ali različite konotacije.",
        "translation": "ක්‍රියාපද දෙකේ මූලික අර්ථය සමාන වුවත් හැඟවුම් අර්ථ වෙනස්ය."
      },
      {
        "word": "denotacija",
        "reading": "ඩ්එන්ඔට්අට්ස්ඉය්අ",
        "meaning": "සෘජු ශබ්දකෝෂ අර්ථය",
        "example": "Taj pridev je previše neformalan za željeni registar.",
        "translation": "එම විශේෂණය අපේක්ෂිත භාෂා මට්ටමට වඩා අවිධිමත්ය."
      },
      {
        "word": "registar",
        "reading": "ර්එග්ඉස්ට්අර්",
        "meaning": "භාෂා භාවිත මට්ටම",
        "example": "Ta kolokacija zvuči prirodno izvornim govornicima.",
        "translation": "එම වචන සංයෝගය ස්වදේශීය කථකයන්ට ස්වභාවිකව ඇසේ."
      },
      {
        "word": "kolokacija",
        "reading": "ක්ඔල්ඔක්අට්ස්ඉය්අ",
        "meaning": "සාමාන්‍ය වචන සංයෝගය",
        "example": "Leksička preciznost zavisi od konteksta, a ne samo od rečničkog značenja.",
        "translation": "වචන නිරවද්‍යතාව ශබ්දකෝෂ අර්ථයට පමණක් නොව සන්දර්භයටද රඳා පවතී."
      },
      {
        "word": "polisemija",
        "reading": "ප්ඔල්ඉස්එම්ඉය්අ",
        "meaning": "බහුඅර්ථතාව",
        "example": "U leksičkom izboru, izraz „polisemija“ pomaže da se precizira predmet analize.",
        "translation": "මෙම වචන තේරීම තුළ “polisemija” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "semantički",
        "reading": "ස්එම්අන්ට්ඉච්ක්ඉ",
        "meaning": "අර්ථමය",
        "example": "Bez jasnog objašnjenja izraza „semantički“, čitalac može pogrešno razumeti argument.",
        "translation": "“semantički” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "nijansa",
        "reading": "න්ඉය්අන්ස්අ",
        "meaning": "සූක්ෂ්ම අර්ථ වෙනස",
        "example": "Primer pokazuje kako „nijansa“ menja tumačenje u okviru teme: leksičkom izboru.",
        "translation": "මෙම උදාහරණය වචන තේරීම සන්දර්භය තුළ “nijansa” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "preciznost",
        "reading": "ප්ර්එට්ස්ඉස්න්ඔස්ට්",
        "meaning": "නිරවද්‍යතාව",
        "example": "Istraživač je izdvojio „preciznost“ kao važan element za poređenje različitih stavova.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “preciznost” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Gramatika, stil i značenje",
    "grammar": "U složenom diskursu razlikujte doslovno značenje, implikaturu i nameru govornika. Prilagodite registar publici i jasno označite stepen sigurnosti u tumačenju.",
    "examples": [
      {
        "text": "Dva glagola imaju slično osnovno značenje, ali različite konotacije.",
        "reading": "ඩ්ව්අ ග්ල්අග්ඔල්අ ඉම්අය්උ ස්ල්ඉච්න්ඔ ඔස්න්ඔව්න්ඔ ස්න්අච්එන්ය්එ, අල්ඉ ර්අස්ල්ඉච්ඉට්එ ක්ඔන්ඔට්අට්ස්ඉය්එ.",
        "meaning": "ක්‍රියාපද දෙකේ මූලික අර්ථය සමාන වුවත් හැඟවුම් අර්ථ වෙනස්ය."
      },
      {
        "text": "Taj pridev je previše neformalan za željeni registar.",
        "reading": "ට්අය් ප්ර්ඉඩ්එව් ය්එ ප්ර්එව්ඉෂ්එ න්එෆ්ඔර්ම්අල්අන් ස්අ ෂ්එල්ය්එන්ඉ ර්එග්ඉස්ට්අර්.",
        "meaning": "එම විශේෂණය අපේක්ෂිත භාෂා මට්ටමට වඩා අවිධිමත්ය."
      },
      {
        "text": "Ta kolokacija zvuči prirodno izvornim govornicima.",
        "reading": "ට්අ ක්ඔල්ඔක්අට්ස්ඉය්අ ස්ව්උච්ඉ ප්ර්ඉර්ඔඩ්න්ඔ ඉස්ව්ඔර්න්ඉම් ග්ඔව්ඔර්න්ඉට්ස්ඉම්අ.",
        "meaning": "එම වචන සංයෝගය ස්වදේශීය කථකයන්ට ස්වභාවිකව ඇසේ."
      },
      {
        "text": "Leksička preciznost zavisi od konteksta, a ne samo od rečničkog značenja.",
        "reading": "ල්එක්ස්ඉච්ක්අ ප්ර්එට්ස්ඉස්න්ඔස්ට් ස්අව්ඉස්ඉ ඔඩ් ක්ඔන්ට්එක්ස්ට්අ, අ න්එ ස්අම්ඔ ඔඩ් ර්එච්න්ඉච්ක්ඔග් ස්න්අච්එන්ය්අ.",
        "meaning": "වචන නිරවද්‍යතාව ශබ්දකෝෂ අර්ථයට පමණක් නොව සන්දර්භයටද රඳා පවතී."
      }
    ],
    "dialogue": [
      {
        "text": "Da li bi „vitak“ i „mršav“ ovde značili isto?",
        "reading": "ද්අ ල්ඉ බ්ඉ ව්ඉත්අක්“ ඉ ම්ර්ෂ්අව්“ ඔව්ද්එ ස්න්අච්ඉල්ඉ ඉස්ත්ඔ?",
        "meaning": "මෙහි “slim” සහ “thin” යන වචන දෙකම සමානව ගැළපෙනවාද?"
      },
      {
        "text": "Denotacija im se preklapa, ali se konotacije razlikuju.",
        "reading": "ද්එන්ඔත්අට්ස්ඉය්අ ඉම් ස්එ ප්ර්එක්ල්අප්අ, අල්ඉ ස්එ ක්ඔන්ඔත්අට්ස්ඉය්එ ර්අස්ල්ඉක්උය්උ.",
        "meaning": "ඒවායේ සෘජු අර්ථ සමාන වුවත් හැඟවුම් අර්ථ වෙනස්ය."
      },
      {
        "text": "Koji izraz odgovara izveštaju?",
        "reading": "ක්ඔය්ඉ ඉස්ර්අස් ඔද්ග්ඔව්අර්අ ඉස්ව්එෂ්ත්අය්උ?",
        "meaning": "වාර්තාවට ගැළපෙන්නේ කුමන ප්‍රකාශයද?"
      },
      {
        "text": "Neutralna kolokacija je preciznija za ovaj registar.",
        "reading": "න්එඋත්ර්අල්න්අ ක්ඔල්ඔක්අට්ස්ඉය්අ ය්එ ප්ර්එට්ස්ඉස්න්ඉය්අ ස්අ ඔව්අය් ර්එග්ඉස්ත්අර්.",
        "meaning": "මෙම භාෂා මට්ටමට මධ්‍යස්ථ වචන සංයෝගය වඩා නිරවද්‍යය."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Dva glagola imaju slično osnovno značenje, ali različite konotacije. Taj pridev je previše neformalan za željeni registar. Ta kolokacija zvuči prirodno izvornim govornicima. Leksička preciznost zavisi od konteksta, a ne samo od rečničkog značenja.",
      "reading": "ඩ්ව්අ ග්ල්අග්ඔල්අ ඉම්අය්උ ස්ල්ඉච්න්ඔ ඔස්න්ඔව්න්ඔ ස්න්අච්එන්ය්එ, අල්ඉ ර්අස්ල්ඉච්ඉට්එ ක්ඔන්ඔට්අට්ස්ඉය්එ. ට්අය් ප්ර්ඉඩ්එව් ය්එ ප්ර්එව්ඉෂ්එ න්එෆ්ඔර්ම්අල්අන් ස්අ ෂ්එල්ය්එන්ඉ ර්එග්ඉස්ට්අර්. ට්අ ක්ඔල්ඔක්අට්ස්ඉය්අ ස්ව්උච්ඉ ප්ර්ඉර්ඔඩ්න්ඔ ඉස්ව්ඔර්න්ඉම් ග්ඔව්ඔර්න්ඉට්ස්ඉම්අ. ල්එක්ස්ඉච්ක්අ ප්ර්එට්ස්ඉස්න්ඔස්ට් ස්අව්ඉස්ඉ ඔඩ් ක්ඔන්ට්එක්ස්ට්අ, අ න්එ ස්අම්ඔ ඔඩ් ර්එච්න්ඉච්ක්ඔග් ස්න්අච්එන්ය්අ.",
      "options": [
        "සියලු ප්‍රකාශ සෘජු සහ අර්ථ දෙකක් නැති ඒවාය.",
        "ක්‍රියාපද දෙකේ මූලික අර්ථය සමාන වුවත් හැඟවුම් අර්ථ වෙනස්ය. එම විශේෂණය අපේක්ෂිත භාෂා මට්ටමට වඩා අවිධිමත්ය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji pojam je ključan za ovu lekciju?",
        "options": [
          "denotacija",
          "konotacija",
          "registar"
        ],
        "answer": 1,
        "explanation": "konotacija je ključni pojam ove teme."
      },
      {
        "prompt": "Izaberite još jedan važan stručni izraz.",
        "options": [
          "kolokacija",
          "semantički",
          "polisemija"
        ],
        "answer": 2,
        "explanation": "Izraz polisemija takođe je važan za ovu temu."
      },
      {
        "prompt": "Šta treba da usmerava nijansirano tumačenje?",
        "options": [
          "Kontekst, dokazi i namera govornika",
          "Samo rečničko značenje",
          "Nepotkrepljena pretpostavka"
        ],
        "answer": 0,
        "explanation": "Tumačenje treba da uzme u obzir kontekst i dokaze."
      },
      {
        "prompt": "Kako treba izraziti neizvesnost?",
        "options": [
          "Predstaviti zaključak kao dokazanu činjenicu",
          "Precizno ograničiti tvrdnju",
          "Zanemariti alternativna tumačenja"
        ],
        "answer": 1,
        "explanation": "Na nivou C2 neophodno je precizno označiti stepen sigurnosti."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l6",
    "unit": "C2 · Složene književne aluzije i intertekstualnost",
    "title": "C2 · 6 · Složene književne aluzije i intertekstualnost",
    "objective": "Prepoznajte aluzije i intertekstualne veze između književnih dela.",
    "vocabulary": [
      {
        "word": "aluzija",
        "reading": "අල්උස්ඉය්අ",
        "meaning": "සෘජුව නොකියන සාහිත්‍ය සඳහන",
        "example": "Aluzija obogaćuje odlomak, a ne prekida njegov tok.",
        "translation": "සාහිත්‍ය සඳහන ඡේදයේ ගලායාම බිඳ නොදමා එය පොහොසත් කරයි."
      },
      {
        "word": "intertekstualnost",
        "reading": "ඉන්ට්එර්ට්එක්ස්ට්උඅල්න්ඔස්ට්",
        "meaning": "පාඨ අතර අන්තර්සම්බන්ධය",
        "example": "Intertekstualnost poziva čitaoce da povežu različita dela.",
        "translation": "පාඨ අතර අන්තර්සම්බන්ධය වෙනස් කෘති සම්බන්ධ කිරීමට පාඨකයාට ආරාධනා කරයි."
      },
      {
        "word": "arhetip",
        "reading": "අර්හ්එට්ඉප්",
        "meaning": "මූලික සංකේත රටාව",
        "example": "Arhetip se iznova tumači, umesto da se samo ponavlja.",
        "translation": "මූලික සංකේත රටාව සරලව නැවත නොකියා අලුතින් අර්ථකථනය කරයි."
      },
      {
        "word": "motiv",
        "reading": "ම්ඔට්ඉව්",
        "meaning": "නැවත මතුවන තේමාව",
        "example": "Završna slika stvara odjek ranije scene.",
        "translation": "අවසාන රූපය පෙර දර්ශනයක ප්‍රතිධ්වනියක් ඇති කරයි."
      },
      {
        "word": "odjek",
        "reading": "ඔඩ්ය්එක්",
        "meaning": "අර්ථමය ප්‍රතිධ්වනි",
        "example": "U književnoj analizi, izraz „odjek“ pomaže da se precizira predmet analize.",
        "translation": "මෙම සාහිත්‍ය විශ්ලේෂණය තුළ “odjek” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "novo tumačenje",
        "reading": "න්ඔව්ඔ ට්උම්අච්එන්ය්එ",
        "meaning": "නැවත අර්ථකථනය",
        "example": "Bez jasnog objašnjenja izraza „novo tumačenje“, čitalac može pogrešno razumeti argument.",
        "translation": "“novo tumačenje” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "kanonski",
        "reading": "ක්අන්ඔන්ස්ක්ඉ",
        "meaning": "සම්භාව්‍ය ලෙස පිළිගත්",
        "example": "Primer pokazuje kako „kanonski“ menja tumačenje u okviru teme: književnoj analizi.",
        "translation": "මෙම උදාහරණය සාහිත්‍ය විශ්ලේෂණය සන්දර්භය තුළ “kanonski” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "dočaravanje",
        "reading": "ඩ්ඔච්අර්අව්අන්ය්එ",
        "meaning": "මතක/හැඟීම් මතු කිරීම",
        "example": "Istraživač je izdvojio „dočaravanje“ kao važan element za poređenje različitih stavova.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “dočaravanje” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Gramatika, stil i značenje",
    "grammar": "U složenom diskursu razlikujte doslovno značenje, implikaturu i nameru govornika. Prilagodite registar publici i jasno označite stepen sigurnosti u tumačenju.",
    "examples": [
      {
        "text": "Aluzija obogaćuje odlomak, a ne prekida njegov tok.",
        "reading": "අල්උස්ඉය්අ ඔබ්ඔග්අච්උය්එ ඔඩ්ල්ඔම්අක්, අ න්එ ප්ර්එක්ඉඩ්අ න්ය්එග්ඔව් ට්ඔක්.",
        "meaning": "සාහිත්‍ය සඳහන ඡේදයේ ගලායාම බිඳ නොදමා එය පොහොසත් කරයි."
      },
      {
        "text": "Intertekstualnost poziva čitaoce da povežu različita dela.",
        "reading": "ඉන්ට්එර්ට්එක්ස්ට්උඅල්න්ඔස්ට් ප්ඔස්ඉව්අ ච්ඉට්අඔට්ස්එ ඩ්අ ප්ඔව්එෂ්උ ර්අස්ල්ඉච්ඉට්අ ඩ්එල්අ.",
        "meaning": "පාඨ අතර අන්තර්සම්බන්ධය වෙනස් කෘති සම්බන්ධ කිරීමට පාඨකයාට ආරාධනා කරයි."
      },
      {
        "text": "Arhetip se iznova tumači, umesto da se samo ponavlja.",
        "reading": "අර්හ්එට්ඉප් ස්එ ඉස්න්ඔව්අ ට්උම්අච්ඉ, උම්එස්ට්ඔ ඩ්අ ස්එ ස්අම්ඔ ප්ඔන්අව්ල්ය්අ.",
        "meaning": "මූලික සංකේත රටාව සරලව නැවත නොකියා අලුතින් අර්ථකථනය කරයි."
      },
      {
        "text": "Završna slika stvara odjek ranije scene.",
        "reading": "ස්අව්ර්ෂ්න්අ ස්ල්ඉක්අ ස්ට්ව්අර්අ ඔඩ්ය්එක් ර්අන්ඉය්එ ස්ට්ස්එන්එ.",
        "meaning": "අවසාන රූපය පෙර දර්ශනයක ප්‍රතිධ්වනියක් ඇති කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Da li je opustošena bašta samo mesto radnje?",
        "reading": "ද්අ ල්ඉ ය්එ ඔප්උස්ත්ඔෂ්එන්අ බ්අෂ්ත්අ ස්අම්ඔ ම්එස්ත්ඔ ර්අද්න්ය්එ?",
        "meaning": "විනාශ වූ උද්‍යානය කතාවේ පසුබිමක් පමණක්ද?"
      },
      {
        "text": "Ne, ona podseća na raniju sliku izgubljene nevinosti u romanu.",
        "reading": "න්එ, ඔන්අ ප්ඔද්ස්එච්අ න්අ ර්අන්ඉය්උ ස්ල්ඉක්උ ඉස්ග්උබ්ල්ය්එන්එ න්එව්ඉන්ඔස්ත්ඉ උ ර්ඔම්අන්උ.",
        "meaning": "නැහැ. එය නවකතාවේ කලින් තිබූ අහිමි නිර්දෝෂීභාවයේ රූපය සිහිගන්වයි."
      },
      {
        "text": "Da li će svaki čitalac prepoznati aluziju?",
        "reading": "ද්අ ල්ඉ ච්එ ස්ව්අක්ඉ ච්ඉත්අල්අට්ස් ප්ර්එප්ඔස්න්අත්ඉ අල්උස්ඉය්උ?",
        "meaning": "සෑම පාඨකයෙකුම එම වක්‍ර සඳහන හඳුනාගනීවිද?"
      },
      {
        "text": "Ne nužno; intertekstualni odjek zavisi od zajedničkog čitalačkog iskustva.",
        "reading": "න්එ න්උෂ්න්ඔ; ඉන්ත්එර්ත්එක්ස්ත්උඅල්න්ඉ ඔද්ය්එක් ස්අව්ඉස්ඉ ඔද් ස්අය්එද්න්ඉච්ක්ඔග් ච්ඉත්අල්අච්ක්ඔග් ඉස්ක්උස්ත්ව්අ.",
        "meaning": "අනිවාර්යයෙන්ම නැහැ. පාඨ අතර ප්‍රතිධ්වනිය පොදු කියවීම් අත්දැකීම් මත රඳා පවතී."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Aluzija obogaćuje odlomak, a ne prekida njegov tok. Intertekstualnost poziva čitaoce da povežu različita dela. Arhetip se iznova tumači, umesto da se samo ponavlja. Završna slika stvara odjek ranije scene.",
      "reading": "අල්උස්ඉය්අ ඔබ්ඔග්අච්උය්එ ඔඩ්ල්ඔම්අක්, අ න්එ ප්ර්එක්ඉඩ්අ න්ය්එග්ඔව් ට්ඔක්. ඉන්ට්එර්ට්එක්ස්ට්උඅල්න්ඔස්ට් ප්ඔස්ඉව්අ ච්ඉට්අඔට්ස්එ ඩ්අ ප්ඔව්එෂ්උ ර්අස්ල්ඉච්ඉට්අ ඩ්එල්අ. අර්හ්එට්ඉප් ස්එ ඉස්න්ඔව්අ ට්උම්අච්ඉ, උම්එස්ට්ඔ ඩ්අ ස්එ ස්අම්ඔ ප්ඔන්අව්ල්ය්අ. ස්අව්ර්ෂ්න්අ ස්ල්ඉක්අ ස්ට්ව්අර්අ ඔඩ්ය්එක් ර්අන්ඉය්එ ස්ට්ස්එන්එ.",
      "options": [
        "සියලු ප්‍රකාශ සෘජු සහ අර්ථ දෙකක් නැති ඒවාය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "සාහිත්‍ය සඳහන ඡේදයේ ගලායාම බිඳ නොදමා එය පොහොසත් කරයි. පාඨ අතර අන්තර්සම්බන්ධය වෙනස් කෘති සම්බන්ධ කිරීමට පාඨකයාට ආරාධනා කරයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji pojam je ključan za ovu lekciju?",
        "options": [
          "intertekstualnost",
          "arhetip",
          "aluzija"
        ],
        "answer": 2,
        "explanation": "aluzija je ključni pojam ove teme."
      },
      {
        "prompt": "Izaberite još jedan važan stručni izraz.",
        "options": [
          "odjek",
          "motiv",
          "novo tumačenje"
        ],
        "answer": 0,
        "explanation": "Izraz odjek takođe je važan za ovu temu."
      },
      {
        "prompt": "Šta treba da usmerava nijansirano tumačenje?",
        "options": [
          "Samo rečničko značenje",
          "Kontekst, dokazi i namera govornika",
          "Nepotkrepljena pretpostavka"
        ],
        "answer": 1,
        "explanation": "Tumačenje treba da uzme u obzir kontekst i dokaze."
      },
      {
        "prompt": "Kako treba izraziti neizvesnost?",
        "options": [
          "Predstaviti zaključak kao dokazanu činjenicu",
          "Zanemariti alternativna tumačenja",
          "Precizno ograničiti tvrdnju"
        ],
        "answer": 2,
        "explanation": "Na nivou C2 neophodno je precizno označiti stepen sigurnosti."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l7",
    "unit": "C2 · Forenzičko uređivanje i rekonstrukcija teksta",
    "title": "C2 · 7 · Forenzičko uređivanje i rekonstrukcija teksta",
    "objective": "Ispitajte rukopise i alternativne verzije teksta i obrazložite uredničke odluke.",
    "vocabulary": [
      {
        "word": "ispravka teksta",
        "reading": "ඉස්ප්ර්අව්ක්අ ට්එක්ස්ට්අ",
        "meaning": "පාඨ සංශෝධනය",
        "example": "Ispravka teksta je zabeležena uz objašnjenje.",
        "translation": "පාඨ සංශෝධනය පැහැදිලි කිරීමක් සමඟ සටහන් කර ඇත."
      },
      {
        "word": "varijanta",
        "reading": "ව්අර්ඉය්අන්ට්අ",
        "meaning": "විකල්ප පාඨ ආකාරය",
        "example": "Varijanta u rukopisu menja značenje odlomka.",
        "translation": "අත්පිටපතේ විකල්ප ආකාරයක් ඡේදයේ අර්ථය වෙනස් කරයි."
      },
      {
        "word": "rukopis",
        "reading": "ර්උක්ඔප්ඉස්",
        "meaning": "අත්පිටපත",
        "example": "Urednik označava prazninu umesto da izmisli tekst koji nedostaje.",
        "translation": "අතුරුදන් පාඨය ගොතා නොදමා සංස්කාරකයා හිස්තැන සලකුණු කරයි."
      },
      {
        "word": "praznina u tekstu",
        "reading": "ප්ර්අස්න්ඉන්අ උ ට්එක්ස්ට්උ",
        "meaning": "පාඨයේ හිස්තැන",
        "example": "Poreklo pomaže da se utvrdi pouzdanost izvora.",
        "translation": "මූලාශ්‍ර ඉතිහාසය මඟින් මූලාශ්‍රයේ විශ්වසනීයත්වය තහවුරු කිරීමට උපකාරී වේ."
      },
      {
        "word": "transkripcija",
        "reading": "ට්ර්අන්ස්ක්ර්ඉප්ට්ස්ඉය්අ",
        "meaning": "පිටපත් කිරීම",
        "example": "U kritičkom izdanju, izraz „transkripcija“ pomaže da se precizira predmet analize.",
        "translation": "මෙම විවේචනාත්මක සංස්කරණය තුළ “transkripcija” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "poreklo",
        "reading": "ප්ඔර්එක්ල්ඔ",
        "meaning": "මූලාශ්‍ර ඉතිහාසය",
        "example": "Bez jasnog objašnjenja izraza „poreklo“, čitalac može pogrešno razumeti argument.",
        "translation": "“poreklo” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "napomena",
        "reading": "න්අප්ඔම්එන්අ",
        "meaning": "සටහන",
        "example": "Primer pokazuje kako „napomena“ menja tumačenje u okviru teme: kritičkom izdanju.",
        "translation": "මෙම උදාහරණය විවේචනාත්මක සංස්කරණය සන්දර්භය තුළ “napomena” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "urednički",
        "reading": "උර්එඩ්න්ඉච්ක්ඉ",
        "meaning": "සංස්කාරක සම්බන්ධ",
        "example": "Istraživač je izdvojio „urednički“ kao važan element za poređenje različitih stavova.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “urednički” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Gramatika, stil i značenje",
    "grammar": "U složenom diskursu razlikujte doslovno značenje, implikaturu i nameru govornika. Prilagodite registar publici i jasno označite stepen sigurnosti u tumačenju.",
    "examples": [
      {
        "text": "Ispravka teksta je zabeležena uz objašnjenje.",
        "reading": "ඉස්ප්ර්අව්ක්අ ට්එක්ස්ට්අ ය්එ ස්අබ්එල්එෂ්එන්අ උස් ඔබ්ය්අෂ්න්ය්එන්ය්එ.",
        "meaning": "පාඨ සංශෝධනය පැහැදිලි කිරීමක් සමඟ සටහන් කර ඇත."
      },
      {
        "text": "Varijanta u rukopisu menja značenje odlomka.",
        "reading": "ව්අර්ඉය්අන්ට්අ උ ර්උක්ඔප්ඉස්උ ම්එන්ය්අ ස්න්අච්එන්ය්එ ඔඩ්ල්ඔම්ක්අ.",
        "meaning": "අත්පිටපතේ විකල්ප ආකාරයක් ඡේදයේ අර්ථය වෙනස් කරයි."
      },
      {
        "text": "Urednik označava prazninu umesto da izmisli tekst koji nedostaje.",
        "reading": "උර්එඩ්න්ඉක් ඔස්න්අච්අව්අ ප්ර්අස්න්ඉන්උ උම්එස්ට්ඔ ඩ්අ ඉස්ම්ඉස්ල්ඉ ට්එක්ස්ට් ක්ඔය්ඉ න්එඩ්ඔස්ට්අය්එ.",
        "meaning": "අතුරුදන් පාඨය ගොතා නොදමා සංස්කාරකයා හිස්තැන සලකුණු කරයි."
      },
      {
        "text": "Poreklo pomaže da se utvrdi pouzdanost izvora.",
        "reading": "ප්ඔර්එක්ල්ඔ ප්ඔම්අෂ්එ ඩ්අ ස්එ උට්ව්ර්ඩ්ඉ ප්ඔඋස්ඩ්අන්ඔස්ට් ඉස්ව්ඔර්අ.",
        "meaning": "මූලාශ්‍ර ඉතිහාසය මඟින් මූලාශ්‍රයේ විශ්වසනීයත්වය තහවුරු කිරීමට උපකාරී වේ."
      }
    ],
    "dialogue": [
      {
        "text": "Zašto ste ostavili prazninu u transkriptu?",
        "reading": "ස්අෂ්ත්ඔ ස්ත්එ ඔස්ත්අව්ඉල්ඉ ප්ර්අස්න්ඉන්උ උ ත්ර්අන්ස්ක්ර්ඉප්ත්උ?",
        "meaning": "පිටපතේ හිස්තැනක් තැබුවේ ඇයි?"
      },
      {
        "text": "Rukopis je na tom mestu oštećen.",
        "reading": "ර්උක්ඔප්ඉස් ය්එ න්අ ත්ඔම් ම්එස්ත්උ ඔෂ්ත්එච්එන්.",
        "meaning": "එම ස්ථානයේ අත්පිටපත හානි වී ඇත."
      },
      {
        "text": "Može li se nedostajući izraz rekonstruisati?",
        "reading": "ම්ඔෂ්එ ල්ඉ ස්එ න්එද්ඔස්ත්අය්උච්ඉ ඉස්ර්අස් ර්එක්ඔන්ස්ත්ර්උඉස්අත්ඉ?",
        "meaning": "අතුරුදන් ප්‍රකාශය නැවත ගොඩනැගිය හැකිද?"
      },
      {
        "text": "Samo kao pretpostavka, jasno označena u uredničkoj napomeni.",
        "reading": "ස්අම්ඔ ක්අඔ ප්ර්එත්ප්ඔස්ත්අව්ක්අ, ය්අස්න්ඔ ඔස්න්අච්එන්අ උ උර්එද්න්ඉච්ක්ඔය් න්අප්ඔම්එන්ඉ.",
        "meaning": "සංස්කාරක සටහනක පැහැදිලිව සලකුණු කළ අනුමානයක් ලෙස පමණි."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Ispravka teksta je zabeležena uz objašnjenje. Varijanta u rukopisu menja značenje odlomka. Urednik označava prazninu umesto da izmisli tekst koji nedostaje. Poreklo pomaže da se utvrdi pouzdanost izvora.",
      "reading": "ඉස්ප්ර්අව්ක්අ ට්එක්ස්ට්අ ය්එ ස්අබ්එල්එෂ්එන්අ උස් ඔබ්ය්අෂ්න්ය්එන්ය්එ. ව්අර්ඉය්අන්ට්අ උ ර්උක්ඔප්ඉස්උ ම්එන්ය්අ ස්න්අච්එන්ය්එ ඔඩ්ල්ඔම්ක්අ. උර්එඩ්න්ඉක් ඔස්න්අච්අව්අ ප්ර්අස්න්ඉන්උ උම්එස්ට්ඔ ඩ්අ ඉස්ම්ඉස්ල්ඉ ට්එක්ස්ට් ක්ඔය්ඉ න්එඩ්ඔස්ට්අය්එ. ප්ඔර්එක්ල්ඔ ප්ඔම්අෂ්එ ඩ්අ ස්එ උට්ව්ර්ඩ්ඉ ප්ඔඋස්ඩ්අන්ඔස්ට් ඉස්ව්ඔර්අ.",
      "options": [
        "පාඨ සංශෝධනය පැහැදිලි කිරීමක් සමඟ සටහන් කර ඇත. අත්පිටපතේ විකල්ප ආකාරයක් ඡේදයේ අර්ථය වෙනස් කරයි.",
        "සියලු ප්‍රකාශ සෘජු සහ අර්ථ දෙකක් නැති ඒවාය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji pojam je ključan za ovu lekciju?",
        "options": [
          "ispravka teksta",
          "varijanta",
          "rukopis"
        ],
        "answer": 0,
        "explanation": "ispravka teksta je ključni pojam ove teme."
      },
      {
        "prompt": "Izaberite još jedan važan stručni izraz.",
        "options": [
          "praznina u tekstu",
          "transkripcija",
          "poreklo"
        ],
        "answer": 1,
        "explanation": "Izraz transkripcija takođe je važan za ovu temu."
      },
      {
        "prompt": "Šta treba da usmerava nijansirano tumačenje?",
        "options": [
          "Samo rečničko značenje",
          "Nepotkrepljena pretpostavka",
          "Kontekst, dokazi i namera govornika"
        ],
        "answer": 2,
        "explanation": "Tumačenje treba da uzme u obzir kontekst i dokaze."
      },
      {
        "prompt": "Kako treba izraziti neizvesnost?",
        "options": [
          "Precizno ograničiti tvrdnju",
          "Predstaviti zaključak kao dokazanu činjenicu",
          "Zanemariti alternativna tumačenja"
        ],
        "answer": 0,
        "explanation": "Na nivou C2 neophodno je precizno označiti stepen sigurnosti."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l8",
    "unit": "C2 · Medijacija u važnim sporovima i jezik koji čuva dostojanstvo",
    "title": "C2 · 8 · Medijacija u važnim sporovima i jezik koji čuva dostojanstvo",
    "objective": "Posredujte u konfliktnim razgovorima nepristrasno i uz očuvanje dostojanstva svih učesnika.",
    "vocabulary": [
      {
        "word": "očuvanje dostojanstva",
        "reading": "ඔච්උව්අන්ය්එ ඩ්ඔස්ට්ඔය්අන්ස්ට්ව්අ",
        "meaning": "ගෞරවය රැකගැනීම",
        "example": "Predlog koji čuva dostojanstvo omogućava objema stranama da nastave dalje.",
        "translation": "ගෞරවය රැකගන්නා යෝජනාවක් දෙපාර්ශ්වයටම ඉදිරියට යාමට ඉඩ සලසයි."
      },
      {
        "word": "dobar odnos",
        "reading": "ඩ්ඔබ්අර් ඔඩ්න්ඔස්",
        "meaning": "හොඳ සම්බන්ධතාව",
        "example": "Posrednik je optužbu preformulisao kao zajedničku brigu.",
        "translation": "මැදිහත්කරු චෝදනාව පොදු සැලකිල්ලක් ලෙස නැවත රාමුගත කළේය."
      },
      {
        "word": "pomirenje",
        "reading": "ප්ඔම්ඉර්එන්ය්එ",
        "meaning": "සමථයකට පත්වීම",
        "example": "Poverljivost je ključna za obnovu dobrog odnosa.",
        "translation": "හොඳ සම්බන්ධතාව නැවත ගොඩනැගීමට රහස්‍යභාවය අත්‍යවශ්‍යය."
      },
      {
        "word": "ćorsokak",
        "reading": "ච්ඔර්ස්ඔක්අක්",
        "meaning": "අවහිර තත්ත්වය",
        "example": "Nepristrasnost mora biti vidljiva, a ne samo iskrena.",
        "translation": "අපක්ෂපාතීත්වය අවංක වීම පමණක් නොව පෙනී යාමද අවශ්‍යය."
      },
      {
        "word": "smirivanje sukoba",
        "reading": "ස්ම්ඉර්ඉව්අන්ය්එ ස්උක්ඔබ්අ",
        "meaning": "ගැටුම තීව්‍ර වීම අඩු කිරීම",
        "example": "U medijaciji, izraz „smirivanje sukoba“ pomaže da se precizira predmet analize.",
        "translation": "මෙම මැදිහත්වීම තුළ “smirivanje sukoba” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "poverljivost",
        "reading": "ප්ඔව්එර්ල්ය්ඉව්ඔස්ට්",
        "meaning": "රහස්‍යභාවය",
        "example": "Bez jasnog objašnjenja izraza „poverljivost“, čitalac može pogrešno razumeti argument.",
        "translation": "“poverljivost” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "nepristrasnost",
        "reading": "න්එප්ර්ඉස්ට්ර්අස්න්ඔස්ට්",
        "meaning": "අපක්ෂපාතීත්වය",
        "example": "Primer pokazuje kako „nepristrasnost“ menja tumačenje u okviru teme: medijaciji.",
        "translation": "මෙම උදාහරණය මැදිහත්වීම සන්දර්භය තුළ “nepristrasnost” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "preformulisanje",
        "reading": "ප්ර්එෆ්ඔර්ම්උල්ඉස්අන්ය්එ",
        "meaning": "නැවත රාමුගත කිරීම",
        "example": "Istraživač je izdvojio „preformulisanje“ kao važan element za poređenje različitih stavova.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “preformulisanje” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Gramatika, stil i značenje",
    "grammar": "U složenom diskursu razlikujte doslovno značenje, implikaturu i nameru govornika. Prilagodite registar publici i jasno označite stepen sigurnosti u tumačenju.",
    "examples": [
      {
        "text": "Predlog koji čuva dostojanstvo omogućava objema stranama da nastave dalje.",
        "reading": "ප්ර්එඩ්ල්ඔග් ක්ඔය්ඉ ච්උව්අ ඩ්ඔස්ට්ඔය්අන්ස්ට්ව්ඔ ඔම්ඔග්උච්අව්අ ඔබ්ය්එම්අ ස්ට්ර්අන්අම්අ ඩ්අ න්අස්ට්අව්එ ඩ්අල්ය්එ.",
        "meaning": "ගෞරවය රැකගන්නා යෝජනාවක් දෙපාර්ශ්වයටම ඉදිරියට යාමට ඉඩ සලසයි."
      },
      {
        "text": "Posrednik je optužbu preformulisao kao zajedničku brigu.",
        "reading": "ප්ඔස්ර්එඩ්න්ඉක් ය්එ ඔප්ට්උෂ්බ්උ ප්ර්එෆ්ඔර්ම්උල්ඉස්අඔ ක්අඔ ස්අය්එඩ්න්ඉච්ක්උ බ්ර්ඉග්උ.",
        "meaning": "මැදිහත්කරු චෝදනාව පොදු සැලකිල්ලක් ලෙස නැවත රාමුගත කළේය."
      },
      {
        "text": "Poverljivost je ključna za obnovu dobrog odnosa.",
        "reading": "ප්ඔව්එර්ල්ය්ඉව්ඔස්ට් ය්එ ක්ල්ය්උච්න්අ ස්අ ඔබ්න්ඔව්උ ඩ්ඔබ්ර්ඔග් ඔඩ්න්ඔස්අ.",
        "meaning": "හොඳ සම්බන්ධතාව නැවත ගොඩනැගීමට රහස්‍යභාවය අත්‍යවශ්‍යය."
      },
      {
        "text": "Nepristrasnost mora biti vidljiva, a ne samo iskrena.",
        "reading": "න්එප්ර්ඉස්ට්ර්අස්න්ඔස්ට් ම්ඔර්අ බ්ඉට්ඉ ව්ඉඩ්ල්ය්ඉව්අ, අ න්එ ස්අම්ඔ ඉස්ක්ර්එන්අ.",
        "meaning": "අපක්ෂපාතීත්වය අවංක වීම පමණක් නොව පෙනී යාමද අවශ්‍යය."
      }
    ],
    "dialogue": [
      {
        "text": "Obe strane su ponovile svoje stavove. Šta sada?",
        "reading": "ඔබ්එ ස්ත්ර්අන්එ ස්උ ප්ඔන්ඔව්ඉල්එ ස්ව්ඔය්එ ස්ත්අව්ඔව්එ. ෂ්ත්අ ස්අද්අ?",
        "meaning": "දෙපාර්ශ්වයම තම ස්ථාවර නැවත කියා තිබෙනවා. දැන් කුමක්ද?"
      },
      {
        "text": "Preformulisaću problem bez pripisivanja krivice.",
        "reading": "ප්ර්එෆ්ඔර්ම්උල්ඉස්අච්උ ප්ර්ඔබ්ල්එම් බ්එස් ප්ර්ඉප්ඉස්ඉව්අන්ය්අ ක්ර්ඉව්ඉට්ස්එ.",
        "meaning": "වරද පවරන්නේ නැතිව ගැටලුව වෙනත් ආකාරයකින් ඉදිරිපත් කරන්නම්."
      },
      {
        "text": "Može li se razgovor nastaviti poverljivo?",
        "reading": "ම්ඔෂ්එ ල්ඉ ස්එ ර්අස්ග්ඔව්ඔර් න්අස්ත්අව්ඉත්ඉ ප්ඔව්එර්ල්ය්ඉව්ඔ?",
        "meaning": "සාකච්ඡාව රහසිගතව ඉදිරියට ගෙන යා හැකිද?"
      },
      {
        "text": "Da; nepristrasnost i jezik koji čuva dostojanstvo mogu obnoviti dijalog.",
        "reading": "ද්අ; න්එප්ර්ඉස්ත්ර්අස්න්ඔස්ත් ඉ ය්එස්ඉක් ක්ඔය්ඉ ච්උව්අ ද්ඔස්ත්ඔය්අන්ස්ත්ව්ඔ ම්ඔග්උ ඔබ්න්ඔව්ඉත්ඉ ද්ඉය්අල්ඔග්.",
        "meaning": "ඔව්. අපක්ෂපාතීත්වය සහ ගෞරවය රකින භාෂාව සංවාදය නැවත ආරම්භ කළ හැකිය."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Predlog koji čuva dostojanstvo omogućava objema stranama da nastave dalje. Posrednik je optužbu preformulisao kao zajedničku brigu. Poverljivost je ključna za obnovu dobrog odnosa. Nepristrasnost mora biti vidljiva, a ne samo iskrena.",
      "reading": "ප්ර්එඩ්ල්ඔග් ක්ඔය්ඉ ච්උව්අ ඩ්ඔස්ට්ඔය්අන්ස්ට්ව්ඔ ඔම්ඔග්උච්අව්අ ඔබ්ය්එම්අ ස්ට්ර්අන්අම්අ ඩ්අ න්අස්ට්අව්එ ඩ්අල්ය්එ. ප්ඔස්ර්එඩ්න්ඉක් ය්එ ඔප්ට්උෂ්බ්උ ප්ර්එෆ්ඔර්ම්උල්ඉස්අඔ ක්අඔ ස්අය්එඩ්න්ඉච්ක්උ බ්ර්ඉග්උ. ප්ඔව්එර්ල්ය්ඉව්ඔස්ට් ය්එ ක්ල්ය්උච්න්අ ස්අ ඔබ්න්ඔව්උ ඩ්ඔබ්ර්ඔග් ඔඩ්න්ඔස්අ. න්එප්ර්ඉස්ට්ර්අස්න්ඔස්ට් ම්ඔර්අ බ්ඉට්ඉ ව්ඉඩ්ල්ය්ඉව්අ, අ න්එ ස්අම්ඔ ඉස්ක්ර්එන්අ.",
      "options": [
        "සියලු ප්‍රකාශ සෘජු සහ අර්ථ දෙකක් නැති ඒවාය.",
        "ගෞරවය රැකගන්නා යෝජනාවක් දෙපාර්ශ්වයටම ඉදිරියට යාමට ඉඩ සලසයි. මැදිහත්කරු චෝදනාව පොදු සැලකිල්ලක් ලෙස නැවත රාමුගත කළේය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji pojam je ključan za ovu lekciju?",
        "options": [
          "dobar odnos",
          "očuvanje dostojanstva",
          "pomirenje"
        ],
        "answer": 1,
        "explanation": "očuvanje dostojanstva je ključni pojam ove teme."
      },
      {
        "prompt": "Izaberite još jedan važan stručni izraz.",
        "options": [
          "ćorsokak",
          "poverljivost",
          "smirivanje sukoba"
        ],
        "answer": 2,
        "explanation": "Izraz smirivanje sukoba takođe je važan za ovu temu."
      },
      {
        "prompt": "Šta treba da usmerava nijansirano tumačenje?",
        "options": [
          "Kontekst, dokazi i namera govornika",
          "Samo rečničko značenje",
          "Nepotkrepljena pretpostavka"
        ],
        "answer": 0,
        "explanation": "Tumačenje treba da uzme u obzir kontekst i dokaze."
      },
      {
        "prompt": "Kako treba izraziti neizvesnost?",
        "options": [
          "Predstaviti zaključak kao dokazanu činjenicu",
          "Precizno ograničiti tvrdnju",
          "Zanemariti alternativna tumačenja"
        ],
        "answer": 1,
        "explanation": "Na nivou C2 neophodno je precizno označiti stepen sigurnosti."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l9",
    "unit": "C2 · Suptilan prevod i kulturna ekvivalentnost",
    "title": "C2 · 9 · Suptilan prevod i kulturna ekvivalentnost",
    "objective": "Prevedite značenje prirodno uz očuvanje kulturnog konteksta.",
    "vocabulary": [
      {
        "word": "ekvivalentnost",
        "reading": "එක්ව්ඉව්අල්එන්ට්න්ඔස්ට්",
        "meaning": "සමාන අර්ථමය ගැළපීම",
        "example": "Doslovan prevod bi sačuvao reči, ali bi izgubio šalu.",
        "translation": "වචනාර්ථ පරිවර්තනය වචන රැකගත්තත් විහිළුවේ අර්ථය නැති කරයි."
      },
      {
        "word": "neprevodiv",
        "reading": "න්එප්ර්එව්ඔඩ්ඉව්",
        "meaning": "සෘජුව පරිවර්තනය කළ නොහැකි",
        "example": "Prevodilac usklađuje vernost izvorniku sa kulturnom razumljivošću.",
        "translation": "පරිවර්තකයා මුල් පාඨයට විශ්වාසවන්ත බව සහ සංස්කෘතික කියවීමේ පහසුව සමබර කරයි."
      },
      {
        "word": "prilagođavanje kulturi",
        "reading": "ප්ර්ඉල්අග්ඔජ්අව්අන්ය්එ ක්උල්ට්උර්ඉ",
        "meaning": "දේශීය සංස්කෘතියට අනුව හැඩගැස්වීම",
        "example": "Neki izrazi zahtevaju funkcionalni, a ne formalni ekvivalent.",
        "translation": "සමහර ප්‍රකාශවලට ආකෘතිමය නොව කාර්යමය සමාන පදයක් අවශ්‍ය වේ."
      },
      {
        "word": "očuvanje stranog elementa",
        "reading": "ඔච්උව්අන්ය්එ ස්ට්ර්අන්ඔග් එල්එම්එන්ට්අ",
        "meaning": "විදේශීය ලක්ෂණ රැකගැනීම",
        "example": "Izabrani registar treba da odgovara ciljnoj publici.",
        "translation": "තෝරාගත් භාෂා මට්ටම ඉලක්කගත පාඨකයන්ට ගැළපිය යුතුය."
      },
      {
        "word": "pragmatika",
        "reading": "ප්ර්අග්ම්අට්ඉක්අ",
        "meaning": "ප්‍රායෝගික භාෂා අර්ථය",
        "example": "U prevodilačkoj odluci, izraz „pragmatika“ pomaže da se precizira predmet analize.",
        "translation": "මෙම පරිවර්තන තීරණය තුළ “pragmatika” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "idiomatski",
        "reading": "ඉඩ්ඉඔම්අට්ස්ක්ඉ",
        "meaning": "ව්‍යවහාරයට ස්වභාවික",
        "example": "Bez jasnog objašnjenja izraza „idiomatski“, čitalac može pogrešno razumeti argument.",
        "translation": "“idiomatski” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "registar",
        "reading": "ර්එග්ඉස්ට්අර්",
        "meaning": "භාෂා භාවිත මට්ටම",
        "example": "Primer pokazuje kako „registar“ menja tumačenje u okviru teme: prevodilačkoj odluci.",
        "translation": "මෙම උදාහරණය පරිවර්තන තීරණය සන්දර්භය තුළ “registar” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "vernost izvorniku",
        "reading": "ව්එර්න්ඔස්ට් ඉස්ව්ඔර්න්ඉක්උ",
        "meaning": "මුල් පාඨයට විශ්වාසවන්ත බව",
        "example": "Istraživač je izdvojio „vernost izvorniku“ kao važan element za poređenje različitih stavova.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “vernost izvorniku” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Gramatika, stil i značenje",
    "grammar": "U složenom diskursu razlikujte doslovno značenje, implikaturu i nameru govornika. Prilagodite registar publici i jasno označite stepen sigurnosti u tumačenju.",
    "examples": [
      {
        "text": "Doslovan prevod bi sačuvao reči, ali bi izgubio šalu.",
        "reading": "ඩ්ඔස්ල්ඔව්අන් ප්ර්එව්ඔඩ් බ්ඉ ස්අච්උව්අඔ ර්එච්ඉ, අල්ඉ බ්ඉ ඉස්ග්උබ්ඉඔ ෂ්අල්උ.",
        "meaning": "වචනාර්ථ පරිවර්තනය වචන රැකගත්තත් විහිළුවේ අර්ථය නැති කරයි."
      },
      {
        "text": "Prevodilac usklađuje vernost izvorniku sa kulturnom razumljivošću.",
        "reading": "ප්ර්එව්ඔඩ්ඉල්අට්ස් උස්ක්ල්අජ්උය්එ ව්එර්න්ඔස්ට් ඉස්ව්ඔර්න්ඉක්උ ස්අ ක්උල්ට්උර්න්ඔම් ර්අස්උම්ල්ය්ඉව්ඔෂ්ච්උ.",
        "meaning": "පරිවර්තකයා මුල් පාඨයට විශ්වාසවන්ත බව සහ සංස්කෘතික කියවීමේ පහසුව සමබර කරයි."
      },
      {
        "text": "Neki izrazi zahtevaju funkcionalni, a ne formalni ekvivalent.",
        "reading": "න්එක්ඉ ඉස්ර්අස්ඉ ස්අහ්ට්එව්අය්උ ෆ්උන්ක්ට්ස්ඉඔන්අල්න්ඉ, අ න්එ ෆ්ඔර්ම්අල්න්ඉ එක්ව්ඉව්අල්එන්ට්.",
        "meaning": "සමහර ප්‍රකාශවලට ආකෘතිමය නොව කාර්යමය සමාන පදයක් අවශ්‍ය වේ."
      },
      {
        "text": "Izabrani registar treba da odgovara ciljnoj publici.",
        "reading": "ඉස්අබ්ර්අන්ඉ ර්එග්ඉස්ට්අර් ට්ර්එබ්අ ඩ්අ ඔඩ්ග්ඔව්අර්අ ට්ස්ඉල්ය්න්ඔය් ප්උබ්ල්ඉට්ස්ඉ.",
        "meaning": "තෝරාගත් භාෂා මට්ටම ඉලක්කගත පාඨකයන්ට ගැළපිය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Treba li poslovicu prevesti reč po reč?",
        "reading": "ත්ර්එබ්අ ල්ඉ ප්ඔස්ල්ඔව්ඉට්ස්උ ප්ර්එව්එස්ත්ඉ ර්එච් ප්ඔ ර්එච්?",
        "meaning": "කියමන වචනයෙන් වචනය පරිවර්තනය කළ යුතුද?"
      },
      {
        "text": "Tako bi se sačuvao oblik, ali bi se izgubila pragmatička snaga.",
        "reading": "ත්අක්ඔ බ්ඉ ස්එ ස්අච්උව්අඔ ඔබ්ල්ඉක්, අල්ඉ බ්ඉ ස්එ ඉස්ග්උබ්ඉල්අ ප්ර්අග්ම්අත්ඉච්ක්අ ස්න්අග්අ.",
        "meaning": "එසේ කළහොත් ආකාරය රැකුණත් සන්දර්භීය බලපෑම නැති වේ."
      },
      {
        "text": "Koje je bolje rešenje?",
        "reading": "ක්ඔය්එ ය්එ බ්ඔල්ය්එ ර්එෂ්එන්ය්එ?",
        "meaning": "වඩා හොඳ විසඳුම කුමක්ද?"
      },
      {
        "text": "Izabrati kulturno ekvivalentan izraz i po potrebi objasniti razliku.",
        "reading": "ඉස්අබ්ර්අත්ඉ ක්උල්ත්උර්න්ඔ එක්ව්ඉව්අල්එන්ත්අන් ඉස්ර්අස් ඉ ප්ඔ ප්ඔත්ර්එබ්ඉ ඔබ්ය්අස්න්ඉත්ඉ ර්අස්ල්ඉක්උ.",
        "meaning": "සංස්කෘතිකව සමාන ප්‍රකාශයක් තෝරා අවශ්‍ය නම් වෙනස පැහැදිලි කිරීමයි."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Doslovan prevod bi sačuvao reči, ali bi izgubio šalu. Prevodilac usklađuje vernost izvorniku sa kulturnom razumljivošću. Neki izrazi zahtevaju funkcionalni, a ne formalni ekvivalent. Izabrani registar treba da odgovara ciljnoj publici.",
      "reading": "ඩ්ඔස්ල්ඔව්අන් ප්ර්එව්ඔඩ් බ්ඉ ස්අච්උව්අඔ ර්එච්ඉ, අල්ඉ බ්ඉ ඉස්ග්උබ්ඉඔ ෂ්අල්උ. ප්ර්එව්ඔඩ්ඉල්අට්ස් උස්ක්ල්අජ්උය්එ ව්එර්න්ඔස්ට් ඉස්ව්ඔර්න්ඉක්උ ස්අ ක්උල්ට්උර්න්ඔම් ර්අස්උම්ල්ය්ඉව්ඔෂ්ච්උ. න්එක්ඉ ඉස්ර්අස්ඉ ස්අහ්ට්එව්අය්උ ෆ්උන්ක්ට්ස්ඉඔන්අල්න්ඉ, අ න්එ ෆ්ඔර්ම්අල්න්ඉ එක්ව්ඉව්අල්එන්ට්. ඉස්අබ්ර්අන්ඉ ර්එග්ඉස්ට්අර් ට්ර්එබ්අ ඩ්අ ඔඩ්ග්ඔව්අර්අ ට්ස්ඉල්ය්න්ඔය් ප්උබ්ල්ඉට්ස්ඉ.",
      "options": [
        "සියලු ප්‍රකාශ සෘජු සහ අර්ථ දෙකක් නැති ඒවාය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "වචනාර්ථ පරිවර්තනය වචන රැකගත්තත් විහිළුවේ අර්ථය නැති කරයි. පරිවර්තකයා මුල් පාඨයට විශ්වාසවන්ත බව සහ සංස්කෘතික කියවීමේ පහසුව සමබර කරයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji pojam je ključan za ovu lekciju?",
        "options": [
          "neprevodiv",
          "prilagođavanje kulturi",
          "ekvivalentnost"
        ],
        "answer": 2,
        "explanation": "ekvivalentnost je ključni pojam ove teme."
      },
      {
        "prompt": "Izaberite još jedan važan stručni izraz.",
        "options": [
          "pragmatika",
          "očuvanje stranog elementa",
          "idiomatski"
        ],
        "answer": 0,
        "explanation": "Izraz pragmatika takođe je važan za ovu temu."
      },
      {
        "prompt": "Šta treba da usmerava nijansirano tumačenje?",
        "options": [
          "Samo rečničko značenje",
          "Kontekst, dokazi i namera govornika",
          "Nepotkrepljena pretpostavka"
        ],
        "answer": 1,
        "explanation": "Tumačenje treba da uzme u obzir kontekst i dokaze."
      },
      {
        "prompt": "Kako treba izraziti neizvesnost?",
        "options": [
          "Predstaviti zaključak kao dokazanu činjenicu",
          "Zanemariti alternativna tumačenja",
          "Precizno ograničiti tvrdnju"
        ],
        "answer": 2,
        "explanation": "Na nivou C2 neophodno je precizno označiti stepen sigurnosti."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l10",
    "unit": "C2 · Integrisana diskusija C2 i sinteza na ekspertskom nivou",
    "title": "C2 · 10 · Integrisana diskusija C2 i sinteza na ekspertskom nivou",
    "objective": "Povežite različita gledišta i iznesite precizan, koherentan zaključak.",
    "vocabulary": [
      {
        "word": "sinteza",
        "reading": "ස්ඉන්ට්එස්අ",
        "meaning": "සංශ්ලේෂණය",
        "example": "Sinteza usklađuje suprotstavljena tumačenja, a da ih ne pojednostavljuje.",
        "translation": "සංශ්ලේෂණය එකිනෙකට වෙනස් අර්ථකථන සරල කර නොදමා එකට ගළපයි."
      },
      {
        "word": "koherentnost",
        "reading": "ක්ඔහ්එර්එන්ට්න්ඔස්ට්",
        "meaning": "අදහස් ගලායාමේ අනුකූලතාව",
        "example": "Suptilna promena registra ukazuje na promenu publike.",
        "translation": "සූක්ෂ්ම භාෂා මට්ටම් මාරුවක් ප්‍රේක්ෂකයන් වෙනස් වන බව පෙන්වයි."
      },
      {
        "word": "promena registra",
        "reading": "ප්ර්ඔම්එන්අ ර්එග්ඉස්ට්ර්අ",
        "meaning": "භාෂා මට්ටම වෙනස් කිරීම",
        "example": "Zaključak je pažljivo ograničen kako bi odražavao dokaze.",
        "translation": "සාක්ෂි පිළිබිඹු වන ලෙස නිගමනයේ සීමාවන් ප්‍රවේශමෙන් දක්වා ඇත."
      },
      {
        "word": "ograda",
        "reading": "ඔග්ර්අඩ්අ",
        "meaning": "ප්‍රකාශයක සීමාව දැක්වීම",
        "example": "Koherentnost zavisi od odnosa između tvrdnji, a ne samo od njihovog redosleda.",
        "translation": "අදහස් ගලායාමේ අනුකූලතාව රඳා පවතින්නේ ප්‍රකාශ අතර සම්බන්ධතා මත මිස අනුපිළිවෙළ මත පමණක් නොවේ."
      },
      {
        "word": "kontrafaktualan",
        "reading": "ක්ඔන්ට්ර්අෆ්අක්ට්උඅල්අන්",
        "meaning": "සිදු නොවූ විකල්ප තත්ත්වයක්",
        "example": "U stručnom izlaganju, izraz „kontrafaktualan“ pomaže da se precizira predmet analize.",
        "translation": "මෙම විශේෂඥ ඉදිරිපත් කිරීම තුළ “kontrafaktualan” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "metadiskurs",
        "reading": "ම්එට්අඩ්ඉස්ක්උර්ස්",
        "meaning": "කථනය පිළිබඳ කථනය",
        "example": "Bez jasnog objašnjenja izraza „metadiskurs“, čitalac može pogrešno razumeti argument.",
        "translation": "“metadiskurs” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "istaknutost",
        "reading": "ඉස්ට්අක්න්උට්ඔස්ට්",
        "meaning": "විශේෂ අවධානයට ලක්වීම",
        "example": "Primer pokazuje kako „istaknutost“ menja tumačenje u okviru teme: stručnom izlaganju.",
        "translation": "මෙම උදාහරණය විශේෂඥ ඉදිරිපත් කිරීම සන්දර්භය තුළ “istaknutost” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "preciznost",
        "reading": "ප්ර්එට්ස්ඉස්න්ඔස්ට්",
        "meaning": "නිරවද්‍යතාව",
        "example": "U završnom izlaganju, „preciznost“ sprečava da tvrdnja prevaziđe dostupne dokaze.",
        "translation": "අවසාන ඉදිරිපත් කිරීමේදී “නිරවද්‍යතාව” ප්‍රකාශය පවතින සාක්ෂි ඉක්මවා යාම වළක්වයි."
      }
    ],
    "grammarTitle": "Gramatika, stil i značenje",
    "grammar": "U složenom diskursu razlikujte doslovno značenje, implikaturu i nameru govornika. Prilagodite registar publici i jasno označite stepen sigurnosti u tumačenju.",
    "examples": [
      {
        "text": "Sinteza usklađuje suprotstavljena tumačenja, a da ih ne pojednostavljuje.",
        "reading": "ස්ඉන්ට්එස්අ උස්ක්ල්අජ්උය්එ ස්උප්ර්ඔට්ස්ට්අව්ල්ය්එන්අ ට්උම්අච්එන්ය්අ, අ ඩ්අ ඉහ් න්එ ප්ඔය්එඩ්න්ඔස්ට්අව්ල්ය්උය්එ.",
        "meaning": "සංශ්ලේෂණය එකිනෙකට වෙනස් අර්ථකථන සරල කර නොදමා එකට ගළපයි."
      },
      {
        "text": "Suptilna promena registra ukazuje na promenu publike.",
        "reading": "ස්උප්ට්ඉල්න්අ ප්ර්ඔම්එන්අ ර්එග්ඉස්ට්ර්අ උක්අස්උය්එ න්අ ප්ර්ඔම්එන්උ ප්උබ්ල්ඉක්එ.",
        "meaning": "සූක්ෂ්ම භාෂා මට්ටම් මාරුවක් ප්‍රේක්ෂකයන් වෙනස් වන බව පෙන්වයි."
      },
      {
        "text": "Zaključak je pažljivo ograničen kako bi odražavao dokaze.",
        "reading": "ස්අක්ල්ය්උච්අක් ය්එ ප්අෂ්ල්ය්ඉව්ඔ ඔග්ර්අන්ඉච්එන් ක්අක්ඔ බ්ඉ ඔඩ්ර්අෂ්අව්අඔ ඩ්ඔක්අස්එ.",
        "meaning": "සාක්ෂි පිළිබිඹු වන ලෙස නිගමනයේ සීමාවන් ප්‍රවේශමෙන් දක්වා ඇත."
      },
      {
        "text": "Koherentnost zavisi od odnosa između tvrdnji, a ne samo od njihovog redosleda.",
        "reading": "ක්ඔහ්එර්එන්ට්න්ඔස්ට් ස්අව්ඉස්ඉ ඔඩ් ඔඩ්න්ඔස්අ ඉස්ම්එජ්උ ට්ව්ර්ඩ්න්ය්ඉ, අ න්එ ස්අම්ඔ ඔඩ් න්ය්ඉහ්ඔව්ඔග් ර්එඩ්ඔස්ල්එඩ්අ.",
        "meaning": "අදහස් ගලායාමේ අනුකූලතාව රඳා පවතින්නේ ප්‍රකාශ අතර සම්බන්ධතා මත මිස අනුපිළිවෙළ මත පමණක් නොවේ."
      }
    ],
    "dialogue": [
      {
        "text": "Da li zaključak preuveličava ono što podaci pokazuju?",
        "reading": "ද්අ ල්ඉ ස්අක්ල්ය්උච්අක් ප්ර්එඋව්එල්ඉච්අව්අ ඔන්ඔ ෂ්ත්ඔ ප්ඔද්අට්ස්ඉ ප්ඔක්අස්උය්උ?",
        "meaning": "දත්ත පෙන්වන දේට වඩා නිගමනය අතිශයෝක්තියෙන් දක්වනවාද?"
      },
      {
        "text": "Pomalo; ogradu treba jasnije izraziti.",
        "reading": "ප්ඔම්අල්ඔ; ඔග්ර්අද්උ ත්ර්එබ්අ ය්අස්න්ඉය්එ ඉස්ර්අස්ඉත්ඉ.",
        "meaning": "ටිකක්. සීමා දැක්වීම වඩා පැහැදිලි විය යුතුයි."
      },
      {
        "text": "Kako možemo poboljšati koherentnost?",
        "reading": "ක්අක්ඔ ම්ඔෂ්එම්ඔ ප්ඔබ්ඔල්ය්ෂ්අත්ඉ ක්ඔහ්එර්එන්ත්න්ඔස්ත්?",
        "meaning": "අර්ථමය එකමුතුව වැඩි කරන්නේ කෙසේද?"
      },
      {
        "text": "Označiti promenu registra i povezati svaku tvrdnju sa dokazima.",
        "reading": "ඔස්න්අච්ඉත්ඉ ප්ර්ඔම්එන්උ ර්එග්ඉස්ත්ර්අ ඉ ප්ඔව්එස්අත්ඉ ස්ව්අක්උ ත්ව්ර්ද්න්ය්උ ස්අ ද්ඔක්අස්ඉම්අ.",
        "meaning": "භාෂා මට්ටමේ වෙනස සලකුණු කර සෑම ප්‍රකාශයක්ම සාක්ෂි සමඟ සම්බන්ධ කළ යුතුය."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Sinteza usklađuje suprotstavljena tumačenja, a da ih ne pojednostavljuje. Suptilna promena registra ukazuje na promenu publike. Zaključak je pažljivo ograničen kako bi odražavao dokaze. Koherentnost zavisi od odnosa između tvrdnji, a ne samo od njihovog redosleda.",
      "reading": "ස්ඉන්ට්එස්අ උස්ක්ල්අජ්උය්එ ස්උප්ර්ඔට්ස්ට්අව්ල්ය්එන්අ ට්උම්අච්එන්ය්අ, අ ඩ්අ ඉහ් න්එ ප්ඔය්එඩ්න්ඔස්ට්අව්ල්ය්උය්එ. ස්උප්ට්ඉල්න්අ ප්ර්ඔම්එන්අ ර්එග්ඉස්ට්ර්අ උක්අස්උය්එ න්අ ප්ර්ඔම්එන්උ ප්උබ්ල්ඉක්එ. ස්අක්ල්ය්උච්අක් ය්එ ප්අෂ්ල්ය්ඉව්ඔ ඔග්ර්අන්ඉච්එන් ක්අක්ඔ බ්ඉ ඔඩ්ර්අෂ්අව්අඔ ඩ්ඔක්අස්එ. ක්ඔහ්එර්එන්ට්න්ඔස්ට් ස්අව්ඉස්ඉ ඔඩ් ඔඩ්න්ඔස්අ ඉස්ම්එජ්උ ට්ව්ර්ඩ්න්ය්ඉ, අ න්එ ස්අම්ඔ ඔඩ් න්ය්ඉහ්ඔව්ඔග් ර්එඩ්ඔස්ල්එඩ්අ.",
      "options": [
        "සංශ්ලේෂණය එකිනෙකට වෙනස් අර්ථකථන සරල කර නොදමා එකට ගළපයි. සූක්ෂ්ම භාෂා මට්ටම් මාරුවක් ප්‍රේක්ෂකයන් වෙනස් වන බව පෙන්වයි.",
        "සියලු ප්‍රකාශ සෘජු සහ අර්ථ දෙකක් නැති ඒවාය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji pojam je ključan za ovu lekciju?",
        "options": [
          "sinteza",
          "koherentnost",
          "promena registra"
        ],
        "answer": 0,
        "explanation": "sinteza je ključni pojam ove teme."
      },
      {
        "prompt": "Izaberite još jedan važan stručni izraz.",
        "options": [
          "ograda",
          "kontrafaktualan",
          "metadiskurs"
        ],
        "answer": 1,
        "explanation": "Izraz kontrafaktualan takođe je važan za ovu temu."
      },
      {
        "prompt": "Šta treba da usmerava nijansirano tumačenje?",
        "options": [
          "Samo rečničko značenje",
          "Nepotkrepljena pretpostavka",
          "Kontekst, dokazi i namera govornika"
        ],
        "answer": 2,
        "explanation": "Tumačenje treba da uzme u obzir kontekst i dokaze."
      },
      {
        "prompt": "Kako treba izraziti neizvesnost?",
        "options": [
          "Precizno ograničiti tvrdnju",
          "Predstaviti zaključak kao dokazanu činjenicu",
          "Zanemariti alternativna tumačenja"
        ],
        "answer": 0,
        "explanation": "Na nivou C2 neophodno je precizno označiti stepen sigurnosti."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l11",
    "unit": "C2 · Filozofija jezika i pojmovna preciznost",
    "title": "C2 · 11 · Filozofija jezika i pojmovna preciznost",
    "objective": "Analizirajte razlike između jezičkih znakova, referenata i pojmovnih definicija.",
    "vocabulary": [
      {
        "word": "referent",
        "reading": "ර්එෆ්එර්එන්ට්",
        "meaning": "යොමු වස්තුව",
        "example": "Termin nema stabilan referent izvan svog konteksta.",
        "translation": "එම පදයට සන්දර්භයෙන් පිටත ස්ථාවර යොමු වස්තුවක් නැත."
      },
      {
        "word": "označitelj",
        "reading": "ඔස්න්අච්ඉට්එල්ය්",
        "meaning": "සංකේතකය",
        "example": "Precizna definicija razlikuje pojam od njegovih primera.",
        "translation": "නිවැරදි නිර්වචනයක් සංකල්පය එහි උදාහරණවලින් වෙන් කරයි."
      },
      {
        "word": "označeno",
        "reading": "ඔස්න්අච්එන්ඔ",
        "meaning": "සංකේතනය වූ අර්ථය",
        "example": "Rasprava je delom epistemološka, a delom ontološka.",
        "translation": "මෙම විවාදය දැනුම හා පැවැත්ම පිළිබඳ ප්‍රශ්න දෙකම අඩංගු කරයි."
      },
      {
        "word": "taksonomija",
        "reading": "ට්අක්ස්ඔන්ඔම්ඉය්අ",
        "meaning": "වර්ගීකරණය",
        "example": "Taksonomija je korisna, ali se njene kategorije preklapaju.",
        "translation": "වර්ගීකරණය ප්‍රයෝජනවත් වුවත් එහි කාණ්ඩ එකිනෙක අතිච්ඡාදනය වේ."
      },
      {
        "word": "epistemički",
        "reading": "එප්ඉස්ට්එම්ඉච්ක්ඉ",
        "meaning": "දැනුම සම්බන්ධ",
        "example": "U teoriji značenja, izraz „epistemički“ pomaže da se precizira predmet analize.",
        "translation": "මෙම අර්ථ න්‍යාය තුළ “epistemički” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "ontologija",
        "reading": "ඔන්ට්ඔල්ඔග්ඉය්අ",
        "meaning": "පැවැත්ම පිළිබඳ දර්ශනය",
        "example": "Bez jasnog objašnjenja izraza „ontologija“, čitalac može pogrešno razumeti argument.",
        "translation": "“ontologija” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "pojmovni",
        "reading": "ප්ඔය්ම්ඔව්න්ඉ",
        "meaning": "සංකල්පමය",
        "example": "Primer pokazuje kako „pojmovni“ menja tumačenje u okviru teme: teoriji značenja.",
        "translation": "මෙම උදාහරණය අර්ථ න්‍යාය සන්දර්භය තුළ “pojmovni” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "definicija",
        "reading": "ඩ්එෆ්ඉන්ඉට්ස්ඉය්අ",
        "meaning": "නිර්වචනය",
        "example": "Istraživač je izdvojio „definicija“ kao važan element za poređenje različitih stavova.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “definicija” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Razlikujte značenje, nameru i dokaz. U stručnom diskursu pažljivo kvalifikujte tvrdnje, povežite suprotstavljene perspektive i prilagodite registar publici.",
    "examples": [
      {
        "text": "Termin nema stabilan referent izvan svog konteksta.",
        "reading": "ට්එර්ම්ඉන් න්එම්අ ස්ට්අබ්ඉල්අන් ර්එෆ්එර්එන්ට් ඉස්ව්අන් ස්ව්ඔග් ක්ඔන්ට්එක්ස්ට්අ.",
        "meaning": "එම පදයට සන්දර්භයෙන් පිටත ස්ථාවර යොමු වස්තුවක් නැත."
      },
      {
        "text": "Precizna definicija razlikuje pojam od njegovih primera.",
        "reading": "ප්ර්එට්ස්ඉස්න්අ ඩ්එෆ්ඉන්ඉට්ස්ඉය්අ ර්අස්ල්ඉක්උය්එ ප්ඔය්අම් ඔඩ් න්ය්එග්ඔව්ඉහ් ප්ර්ඉම්එර්අ.",
        "meaning": "නිවැරදි නිර්වචනයක් සංකල්පය එහි උදාහරණවලින් වෙන් කරයි."
      },
      {
        "text": "Rasprava je delom epistemološka, a delom ontološka.",
        "reading": "ර්අස්ප්ර්අව්අ ය්එ ඩ්එල්ඔම් එප්ඉස්ට්එම්ඔල්ඔෂ්ක්අ, අ ඩ්එල්ඔම් ඔන්ට්ඔල්ඔෂ්ක්අ.",
        "meaning": "මෙම විවාදය දැනුම හා පැවැත්ම පිළිබඳ ප්‍රශ්න දෙකම අඩංගු කරයි."
      },
      {
        "text": "Taksonomija je korisna, ali se njene kategorije preklapaju.",
        "reading": "ට්අක්ස්ඔන්ඔම්ඉය්අ ය්එ ක්ඔර්ඉස්න්අ, අල්ඉ ස්එ න්ය්එන්එ ක්අට්එග්ඔර්ඉය්එ ප්ර්එක්ල්අප්අය්උ.",
        "meaning": "වර්ගීකරණය ප්‍රයෝජනවත් වුවත් එහි කාණ්ඩ එකිනෙක අතිච්ඡාදනය වේ."
      }
    ],
    "dialogue": [
      {
        "text": "Na šta se tačno odnosi ovaj termin u teoriji?",
        "reading": "න්අ ෂ්ත්අ ස්එ ත්අච්න්ඔ ඔද්න්ඔස්ඉ ඔව්අය් ත්එර්ම්ඉන් උ ත්එඔර්ඉය්ඉ?",
        "meaning": "මෙම න්‍යායේදී පදය නිශ්චිතව යොමු වන්නේ කුමකටද?"
      },
      {
        "text": "Odnosi se na predmet na koji izraz upućuje.",
        "reading": "ඔද්න්ඔස්ඉ ස්එ න්අ ප්ර්එද්ම්එත් න්අ ක්ඔය්ඉ ඉස්ර්අස් උප්උච්උය්එ.",
        "meaning": "එය ප්‍රකාශය යොමු කරන වස්තුවට යොමු වේ."
      },
      {
        "text": "Da li su označitelj i referent isto?",
        "reading": "ද්අ ල්ඉ ස්උ ඔස්න්අච්ඉත්එල්ය් ඉ ර්එෆ්එර්එන්ත් ඉස්ත්ඔ?",
        "meaning": "සංඥාකය සහ යොමු වස්තුව එකම දෙයක්ද?"
      },
      {
        "text": "Ne; označitelj je oblik, a referent je ono na šta taj oblik upućuje.",
        "reading": "න්එ; ඔස්න්අච්ඉත්එල්ය් ය්එ ඔබ්ල්ඉක්, අ ර්එෆ්එර්එන්ත් ය්එ ඔන්ඔ න්අ ෂ්ත්අ ත්අය් ඔබ්ල්ඉක් උප්උච්උය්එ.",
        "meaning": "නැහැ. සංඥාකය ආකාරය වන අතර යොමු වස්තුව එය පෙන්වන දෙයයි."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Termin nema stabilan referent izvan svog konteksta. Precizna definicija razlikuje pojam od njegovih primera. Rasprava je delom epistemološka, a delom ontološka. Taksonomija je korisna, ali se njene kategorije preklapaju.",
      "reading": "ට්එර්ම්ඉන් න්එම්අ ස්ට්අබ්ඉල්අන් ර්එෆ්එර්එන්ට් ඉස්ව්අන් ස්ව්ඔග් ක්ඔන්ට්එක්ස්ට්අ. ප්ර්එට්ස්ඉස්න්අ ඩ්එෆ්ඉන්ඉට්ස්ඉය්අ ර්අස්ල්ඉක්උය්එ ප්ඔය්අම් ඔඩ් න්ය්එග්ඔව්ඉහ් ප්ර්ඉම්එර්අ. ර්අස්ප්ර්අව්අ ය්එ ඩ්එල්ඔම් එප්ඉස්ට්එම්ඔල්ඔෂ්ක්අ, අ ඩ්එල්ඔම් ඔන්ට්ඔල්ඔෂ්ක්අ. ට්අක්ස්ඔන්ඔම්ඉය්අ ය්එ ක්ඔර්ඉස්න්අ, අල්ඉ ස්එ න්ය්එන්එ ක්අට්එග්ඔර්ඉය්එ ප්ර්එක්ල්අප්අය්උ.",
      "options": [
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "එම පදයට සන්දර්භයෙන් පිටත ස්ථාවර යොමු වස්තුවක් නැත. නිවැරදි නිර්වචනයක් සංකල්පය එහි උදාහරණවලින් වෙන් කරයි.",
        "එක් අර්ථකථනයක් පමණක් සැමවිටම නිවැරදිය."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji pojam je ključan za ovu lekciju?",
        "options": [
          "označitelj",
          "referent",
          "označeno"
        ],
        "answer": 1,
        "explanation": "referent je ključni pojam."
      },
      {
        "prompt": "Izaberite još jedan važan stručni izraz.",
        "options": [
          "taksonomija",
          "ontologija",
          "epistemički"
        ],
        "answer": 2,
        "explanation": "epistemički je važan stručni izraz."
      },
      {
        "prompt": "සංකීර්ණ අදහසක් නිවැරදිව ඇගයීමට හොඳම ක්‍රමය කුමක්ද?",
        "options": [
          "Razmotriti kontekst, dokaze i nameru govornika",
          "Osloniti se samo na rečnik",
          "Zanemariti alternativna tumačenja"
        ],
        "answer": 0,
        "explanation": "සන්දර්භය, සාක්ෂි සහ අරමුණ එකට සලකා බලන්න."
      },
      {
        "prompt": "අවිනිශ්චිතතාව ප්‍රකාශ කළ යුත්තේ කෙසේද?",
        "options": [
          "Predstaviti pretpostavku kao činjenicu",
          "Precizno ograničiti tvrdnju",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "නිශ්චිත සීමා දැක්වීම C2 මට්ටමේ වැදගත් කුසලතාවකි."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l12",
    "unit": "C2 · Pravno tumačenje i suprotstavljena pravila",
    "title": "C2 · 12 · Pravno tumačenje i suprotstavljena pravila",
    "objective": "Obrazložite konkurentska načela pri tumačenju pravnog teksta.",
    "vocabulary": [
      {
        "word": "presedan",
        "reading": "ප්ර්එස්එඩ්අන්",
        "meaning": "පූර්වාදර්ශය",
        "example": "Presedan je uverljiv, ali nije obavezujući u ovoj nadležnosti.",
        "translation": "එම පූර්වාදර්ශය ඒත්තු ගන්වන සුළු වුවත් මෙහි බැඳී නොපවතී."
      },
      {
        "word": "nadležnost",
        "reading": "න්අඩ්ල්එෂ්න්ඔස්ට්",
        "meaning": "අධිකරණ බල ප්‍රදේශය",
        "example": "Svrhovito tumačenje uzima u obzir cilj zakonodavca.",
        "translation": "අරමුණ පදනම් කරගත් කියවීම නීති වගන්තියේ අරමුණ සලකා බලයි."
      },
      {
        "word": "odredba",
        "reading": "ඔඩ්ර්එඩ්බ්අ",
        "meaning": "නීති වගන්තිය",
        "example": "Doslovni tekst ostavlja stvarnu dvosmislenost.",
        "translation": "වචනාර්ථය තුළ සැබෑ අර්ථ අපැහැදිලි බවක් ඉතිරි වේ."
      },
      {
        "word": "zakonski",
        "reading": "ස්අක්ඔන්ස්ක්ඉ",
        "meaning": "ව්‍යවස්ථාපිත",
        "example": "Sud mora objasniti zašto jedno pravilo tumačenja ima prednost.",
        "translation": "එක් අර්ථකථන නියමයක් ප්‍රමුඛ වන්නේ ඇයිදැයි අධිකරණය පැහැදිලි කළ යුතුය."
      },
      {
        "word": "svrhovit",
        "reading": "ස්ව්ර්හ්ඔව්ඉට්",
        "meaning": "අරමුණ පදනම් කරගත්",
        "example": "U pravnom tumačenju, izraz „svrhovit“ pomaže da se precizira predmet analize.",
        "translation": "මෙම නීතිමය අර්ථකථනය තුළ “svrhovit” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "doslovan",
        "reading": "ඩ්ඔස්ල්ඔව්අන්",
        "meaning": "වචනාර්ථයට සීමා වූ",
        "example": "Bez jasnog objašnjenja izraza „doslovan“, čitalac može pogrešno razumeti argument.",
        "translation": "“doslovan” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "dvosmislenost",
        "reading": "ඩ්ව්ඔස්ම්ඉස්ල්එන්ඔස්ට්",
        "meaning": "අර්ථ අපැහැදිලි බව",
        "example": "Primer pokazuje kako „dvosmislenost“ menja tumačenje u okviru teme: pravnom tumačenju.",
        "translation": "මෙම උදාහරණය නීතිමය අර්ථකථනය සන්දර්භය තුළ “dvosmislenost” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "pravna teorija",
        "reading": "ප්ර්අව්න්අ ට්එඔර්ඉය්අ",
        "meaning": "නීති න්‍යාය",
        "example": "Istraživač je izdvojio „pravna teorija“ kao važan element za poređenje različitih stavova.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “pravna teorija” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Razlikujte značenje, nameru i dokaz. U stručnom diskursu pažljivo kvalifikujte tvrdnje, povežite suprotstavljene perspektive i prilagodite registar publici.",
    "examples": [
      {
        "text": "Presedan je uverljiv, ali nije obavezujući u ovoj nadležnosti.",
        "reading": "ප්ර්එස්එඩ්අන් ය්එ උව්එර්ල්ය්ඉව්, අල්ඉ න්ඉය්එ ඔබ්අව්එස්උය්උච්ඉ උ ඔව්ඔය් න්අඩ්ල්එෂ්න්ඔස්ට්ඉ.",
        "meaning": "එම පූර්වාදර්ශය ඒත්තු ගන්වන සුළු වුවත් මෙහි බැඳී නොපවතී."
      },
      {
        "text": "Svrhovito tumačenje uzima u obzir cilj zakonodavca.",
        "reading": "ස්ව්ර්හ්ඔව්ඉට්ඔ ට්උම්අච්එන්ය්එ උස්ඉම්අ උ ඔබ්ස්ඉර් ට්ස්ඉල්ය් ස්අක්ඔන්ඔඩ්අව්ට්ස්අ.",
        "meaning": "අරමුණ පදනම් කරගත් කියවීම නීති වගන්තියේ අරමුණ සලකා බලයි."
      },
      {
        "text": "Doslovni tekst ostavlja stvarnu dvosmislenost.",
        "reading": "ඩ්ඔස්ල්ඔව්න්ඉ ට්එක්ස්ට් ඔස්ට්අව්ල්ය්අ ස්ට්ව්අර්න්උ ඩ්ව්ඔස්ම්ඉස්ල්එන්ඔස්ට්.",
        "meaning": "වචනාර්ථය තුළ සැබෑ අර්ථ අපැහැදිලි බවක් ඉතිරි වේ."
      },
      {
        "text": "Sud mora objasniti zašto jedno pravilo tumačenja ima prednost.",
        "reading": "ස්උඩ් ම්ඔර්අ ඔබ්ය්අස්න්ඉට්ඉ ස්අෂ්ට්ඔ ය්එඩ්න්ඔ ප්ර්අව්ඉල්ඔ ට්උම්අච්එන්ය්අ ඉම්අ ප්ර්එඩ්න්ඔස්ට්.",
        "meaning": "එක් අර්ථකථන නියමයක් ප්‍රමුඛ වන්නේ ඇයිදැයි අධිකරණය පැහැදිලි කළ යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Treba li odredbu tumačiti doslovno?",
        "reading": "ත්ර්එබ්අ ල්ඉ ඔද්ර්එද්බ්උ ත්උම්අච්ඉත්ඉ ද්ඔස්ල්ඔව්න්ඔ?",
        "meaning": "වගන්තිය වචනාර්ථයෙන්ම අර්ථකථනය කළ යුතුද?"
      },
      {
        "text": "Formulacija je jasna, ali je važna i svrha zakona.",
        "reading": "ෆ්ඔර්ම්උල්අට්ස්ඉය්අ ය්එ ය්අස්න්අ, අල්ඉ ය්එ ව්අෂ්න්අ ඉ ස්ව්ර්හ්අ ස්අක්ඔන්අ.",
        "meaning": "වචන පැහැදිලි වුවත් නීතියේ අරමුණද වැදගත්ය."
      },
      {
        "text": "Koje tumačenje ima prednost?",
        "reading": "ක්ඔය්එ ත්උම්අච්එන්ය්එ ඉම්අ ප්ර්එද්න්ඔස්ත්?",
        "meaning": "ප්‍රමුඛ වන්නේ කුමන අර්ථකථනයද?"
      },
      {
        "text": "Sud razmatra presedan, nadležnost i zakonodavnu svrhu.",
        "reading": "ස්උද් ර්අස්ම්අත්ර්අ ප්ර්එස්එද්අන්, න්අද්ල්එෂ්න්ඔස්ත් ඉ ස්අක්ඔන්ඔද්අව්න්උ ස්ව්ර්හ්උ.",
        "meaning": "අධිකරණය පූර්වාදර්ශය, බලප්‍රදේශය සහ නීති සම්පාදන අරමුණ සලකා බලයි."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Presedan je uverljiv, ali nije obavezujući u ovoj nadležnosti. Svrhovito tumačenje uzima u obzir cilj zakonodavca. Doslovni tekst ostavlja stvarnu dvosmislenost. Sud mora objasniti zašto jedno pravilo tumačenja ima prednost.",
      "reading": "ප්ර්එස්එඩ්අන් ය්එ උව්එර්ල්ය්ඉව්, අල්ඉ න්ඉය්එ ඔබ්අව්එස්උය්උච්ඉ උ ඔව්ඔය් න්අඩ්ල්එෂ්න්ඔස්ට්ඉ. ස්ව්ර්හ්ඔව්ඉට්ඔ ට්උම්අච්එන්ය්එ උස්ඉම්අ උ ඔබ්ස්ඉර් ට්ස්ඉල්ය් ස්අක්ඔන්ඔඩ්අව්ට්ස්අ. ඩ්ඔස්ල්ඔව්න්ඉ ට්එක්ස්ට් ඔස්ට්අව්ල්ය්අ ස්ට්ව්අර්න්උ ඩ්ව්ඔස්ම්ඉස්ල්එන්ඔස්ට්. ස්උඩ් ම්ඔර්අ ඔබ්ය්අස්න්ඉට්ඉ ස්අෂ්ට්ඔ ය්එඩ්න්ඔ ප්ර්අව්ඉල්ඔ ට්උම්අච්එන්ය්අ ඉම්අ ප්ර්එඩ්න්ඔස්ට්.",
      "options": [
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "එක් අර්ථකථනයක් පමණක් සැමවිටම නිවැරදිය.",
        "එම පූර්වාදර්ශය ඒත්තු ගන්වන සුළු වුවත් මෙහි බැඳී නොපවතී. අරමුණ පදනම් කරගත් කියවීම නීති වගන්තියේ අරමුණ සලකා බලයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji pojam je ključan za ovu lekciju?",
        "options": [
          "nadležnost",
          "odredba",
          "presedan"
        ],
        "answer": 2,
        "explanation": "presedan je ključni pojam."
      },
      {
        "prompt": "Izaberite još jedan važan stručni izraz.",
        "options": [
          "svrhovit",
          "zakonski",
          "doslovan"
        ],
        "answer": 0,
        "explanation": "svrhovit je važan stručni izraz."
      },
      {
        "prompt": "සංකීර්ණ අදහසක් නිවැරදිව ඇගයීමට හොඳම ක්‍රමය කුමක්ද?",
        "options": [
          "Osloniti se samo na rečnik",
          "Razmotriti kontekst, dokaze i nameru govornika",
          "Zanemariti alternativna tumačenja"
        ],
        "answer": 1,
        "explanation": "සන්දර්භය, සාක්ෂි සහ අරමුණ එකට සලකා බලන්න."
      },
      {
        "prompt": "අවිනිශ්චිතතාව ප්‍රකාශ කළ යුත්තේ කෙසේද?",
        "options": [
          "Predstaviti pretpostavku kao činjenicu",
          "Izostaviti nepoznate podatke",
          "Precizno ograničiti tvrdnju"
        ],
        "answer": 2,
        "explanation": "නිශ්චිත සීමා දැක්වීම C2 මට්ටමේ වැදගත් කුසලතාවකි."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l13",
    "unit": "C2 · Diplomatski protokol i strateška dvosmislenost",
    "title": "C2 · 13 · Diplomatski protokol i strateška dvosmislenost",
    "objective": "Prepoznajte implicitna značenja i stratešku dvosmislenost u diplomatskom jeziku.",
    "vocabulary": [
      {
        "word": "saopštenje",
        "reading": "ස්අඔප්ෂ්ට්එන්ය්එ",
        "meaning": "නිල නිවේදනය",
        "example": "Saopštenje ostavlja prostor za dalji pregovor.",
        "translation": "නිල නිවේදනය තවදුරටත් සාකච්ඡා කිරීමට ඉඩ තබයි."
      },
      {
        "word": "protokol",
        "reading": "ප්ර්ඔට්ඔක්ඔල්",
        "meaning": "රාජ්‍යතාන්ත්‍රික ක්‍රමවේදය",
        "example": "Strateška dvosmislenost može sprečiti preuranjeni prekid razgovora.",
        "translation": "උපායමාර්ගික අපැහැදිලි බව අකාලයේ සාකච්ඡා බිඳවැටීම වළක්වා ගත හැකිය."
      },
      {
        "word": "izaslanik",
        "reading": "ඉස්අස්ල්අන්ඉක්",
        "meaning": "විශේෂ නියෝජිතයා",
        "example": "Izaslanik je koristio nezvanični kanal da razjasni obavezu.",
        "translation": "විධිමත් බැඳීම පැහැදිලි කිරීමට නියෝජිතයා නිල නොවන මාර්ගයක් භාවිත කළේය."
      },
      {
        "word": "bilateralan",
        "reading": "බ්ඉල්අට්එර්අල්අන්",
        "meaning": "ද්විපාර්ශ්වික",
        "example": "Ratifikacija i dalje zavisi od domaćih procedura.",
        "translation": "අනුමත කිරීම තවමත් දේශීය ක්‍රියාපටිපාටිවලට යටත් වේ."
      },
      {
        "word": "ratifikacija",
        "reading": "ර්අට්ඉෆ්ඉක්අට්ස්ඉය්අ",
        "meaning": "අනුමත කිරීම",
        "example": "U diplomatskom protokolu, izraz „ratifikacija“ pomaže da se precizira predmet analize.",
        "translation": "මෙම රාජ්‍යතාන්ත්‍රික ක්‍රියාපටිපාටිය තුළ “ratifikacija” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "obaveza",
        "reading": "ඔබ්අව්එස්අ",
        "meaning": "විධිමත් බැඳීම",
        "example": "Bez jasnog objašnjenja izraza „obaveza“, čitalac može pogrešno razumeti argument.",
        "translation": "“obaveza” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "dvosmislenost",
        "reading": "ඩ්ව්ඔස්ම්ඉස්ල්එන්ඔස්ට්",
        "meaning": "අර්ථ අපැහැදිලි බව",
        "example": "Primer pokazuje kako „dvosmislenost“ menja tumačenje u okviru teme: diplomatskom protokolu.",
        "translation": "මෙම උදාහරණය රාජ්‍යතාන්ත්‍රික ක්‍රියාපටිපාටිය සන්දර්භය තුළ “dvosmislenost” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "nezvanični kanal",
        "reading": "න්එස්ව්අන්ඉච්න්ඉ ක්අන්අල්",
        "meaning": "නිල නොවන සන්නිවේදන මාර්ගය",
        "example": "Istraživač je izdvojio „nezvanični kanal“ kao važan element za poređenje različitih stavova.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “nezvanični kanal” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Razlikujte značenje, nameru i dokaz. U stručnom diskursu pažljivo kvalifikujte tvrdnje, povežite suprotstavljene perspektive i prilagodite registar publici.",
    "examples": [
      {
        "text": "Saopštenje ostavlja prostor za dalji pregovor.",
        "reading": "ස්අඔප්ෂ්ට්එන්ය්එ ඔස්ට්අව්ල්ය්අ ප්ර්ඔස්ට්ඔර් ස්අ ඩ්අල්ය්ඉ ප්ර්එග්ඔව්ඔර්.",
        "meaning": "නිල නිවේදනය තවදුරටත් සාකච්ඡා කිරීමට ඉඩ තබයි."
      },
      {
        "text": "Strateška dvosmislenost može sprečiti preuranjeni prekid razgovora.",
        "reading": "ස්ට්ර්අට්එෂ්ක්අ ඩ්ව්ඔස්ම්ඉස්ල්එන්ඔස්ට් ම්ඔෂ්එ ස්ප්ර්එච්ඉට්ඉ ප්ර්එඋර්අන්ය්එන්ඉ ප්ර්එක්ඉඩ් ර්අස්ග්ඔව්ඔර්අ.",
        "meaning": "උපායමාර්ගික අපැහැදිලි බව අකාලයේ සාකච්ඡා බිඳවැටීම වළක්වා ගත හැකිය."
      },
      {
        "text": "Izaslanik je koristio nezvanični kanal da razjasni obavezu.",
        "reading": "ඉස්අස්ල්අන්ඉක් ය්එ ක්ඔර්ඉස්ට්ඉඔ න්එස්ව්අන්ඉච්න්ඉ ක්අන්අල් ඩ්අ ර්අස්ය්අස්න්ඉ ඔබ්අව්එස්උ.",
        "meaning": "විධිමත් බැඳීම පැහැදිලි කිරීමට නියෝජිතයා නිල නොවන මාර්ගයක් භාවිත කළේය."
      },
      {
        "text": "Ratifikacija i dalje zavisi od domaćih procedura.",
        "reading": "ර්අට්ඉෆ්ඉක්අට්ස්ඉය්අ ඉ ඩ්අල්ය්එ ස්අව්ඉස්ඉ ඔඩ් ඩ්ඔම්අච්ඉහ් ප්ර්ඔට්ස්එඩ්උර්අ.",
        "meaning": "අනුමත කිරීම තවමත් දේශීය ක්‍රියාපටිපාටිවලට යටත් වේ."
      }
    ],
    "dialogue": [
      {
        "text": "Zašto je saopštenje namerno neodređeno?",
        "reading": "ස්අෂ්ත්ඔ ය්එ ස්අඔප්ෂ්ත්එන්ය්එ න්අම්එර්න්ඔ න්එඔද්ර්එජ්එන්ඔ?",
        "meaning": "නිවේදනය හිතාමතාම නිශ්චිත නොවන ලෙස ලියා ඇත්තේ ඇයි?"
      },
      {
        "text": "Strane se nisu usaglasile oko formulacije obaveze.",
        "reading": "ස්ත්ර්අන්එ ස්එ න්ඉස්උ උස්අග්ල්අස්ඉල්එ ඔක්ඔ ෆ්ඔර්ම්උල්අට්ස්ඉය්එ ඔබ්අව්එස්එ.",
        "meaning": "පාර්ශ්වයන් බැඳීමේ වචන පිළිබඳ එකඟ වී නැත."
      },
      {
        "text": "Da li je pitanje razmatrano nezvaničnim kanalom?",
        "reading": "ද්අ ල්ඉ ය්එ ප්ඉත්අන්ය්එ ර්අස්ම්අත්ර්අන්ඔ න්එස්ව්අන්ඉච්න්ඉම් ක්අන්අල්ඔම්?",
        "meaning": "මෙම කරුණ නිල නොවන මාර්ගයකින් සාකච්ඡා කළාද?"
      },
      {
        "text": "Da, pre nego što je izaslanik predao bilateralni nacrt na ratifikaciju.",
        "reading": "ද්අ, ප්ර්එ න්එග්ඔ ෂ්ත්ඔ ය්එ ඉස්අස්ල්අන්ඉක් ප්ර්එද්අඔ බ්ඉල්අත්එර්අල්න්ඉ න්අට්ස්ර්ත් න්අ ර්අත්ඉෆ්ඉක්අට්ස්ඉය්උ.",
        "meaning": "ඔව්. නියෝජිතයා ද්විපාර්ශ්වික කෙටුම්පත අනුමැතියට ඉදිරිපත් කිරීමට පෙරය."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Saopštenje ostavlja prostor za dalji pregovor. Strateška dvosmislenost može sprečiti preuranjeni prekid razgovora. Izaslanik je koristio nezvanični kanal da razjasni obavezu. Ratifikacija i dalje zavisi od domaćih procedura.",
      "reading": "ස්අඔප්ෂ්ට්එන්ය්එ ඔස්ට්අව්ල්ය්අ ප්ර්ඔස්ට්ඔර් ස්අ ඩ්අල්ය්ඉ ප්ර්එග්ඔව්ඔර්. ස්ට්ර්අට්එෂ්ක්අ ඩ්ව්ඔස්ම්ඉස්ල්එන්ඔස්ට් ම්ඔෂ්එ ස්ප්ර්එච්ඉට්ඉ ප්ර්එඋර්අන්ය්එන්ඉ ප්ර්එක්ඉඩ් ර්අස්ග්ඔව්ඔර්අ. ඉස්අස්ල්අන්ඉක් ය්එ ක්ඔර්ඉස්ට්ඉඔ න්එස්ව්අන්ඉච්න්ඉ ක්අන්අල් ඩ්අ ර්අස්ය්අස්න්ඉ ඔබ්අව්එස්උ. ර්අට්ඉෆ්ඉක්අට්ස්ඉය්අ ඉ ඩ්අල්ය්එ ස්අව්ඉස්ඉ ඔඩ් ඩ්ඔම්අච්ඉහ් ප්ර්ඔට්ස්එඩ්උර්අ.",
      "options": [
        "නිල නිවේදනය තවදුරටත් සාකච්ඡා කිරීමට ඉඩ තබයි. උපායමාර්ගික අපැහැදිලි බව අකාලයේ සාකච්ඡා බිඳවැටීම වළක්වා ගත හැකිය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "එක් අර්ථකථනයක් පමණක් සැමවිටම නිවැරදිය."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji pojam je ključan za ovu lekciju?",
        "options": [
          "saopštenje",
          "protokol",
          "izaslanik"
        ],
        "answer": 0,
        "explanation": "saopštenje je ključni pojam."
      },
      {
        "prompt": "Izaberite još jedan važan stručni izraz.",
        "options": [
          "bilateralan",
          "ratifikacija",
          "obaveza"
        ],
        "answer": 1,
        "explanation": "ratifikacija je važan stručni izraz."
      },
      {
        "prompt": "සංකීර්ණ අදහසක් නිවැරදිව ඇගයීමට හොඳම ක්‍රමය කුමක්ද?",
        "options": [
          "Osloniti se samo na rečnik",
          "Zanemariti alternativna tumačenja",
          "Razmotriti kontekst, dokaze i nameru govornika"
        ],
        "answer": 2,
        "explanation": "සන්දර්භය, සාක්ෂි සහ අරමුණ එකට සලකා බලන්න."
      },
      {
        "prompt": "අවිනිශ්චිතතාව ප්‍රකාශ කළ යුත්තේ කෙසේද?",
        "options": [
          "Precizno ograničiti tvrdnju",
          "Predstaviti pretpostavku kao činjenicu",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 0,
        "explanation": "නිශ්චිත සීමා දැක්වීම C2 මට්ටමේ වැදගත් කුසලතාවකි."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l14",
    "unit": "C2 · Akademska sinteza suprotstavljenih dokaza",
    "title": "C2 · 14 · Akademska sinteza suprotstavljenih dokaza",
    "objective": "Kritički objedinite suprotstavljene istraživačke dokaze.",
    "vocabulary": [
      {
        "word": "triangulacija",
        "reading": "ට්ර්ඉඅන්ග්උල්අට්ස්ඉය්අ",
        "meaning": "බහු මූලාශ්‍ර සාක්ෂි සැසඳීම",
        "example": "Triangulacija smanjuje oslanjanje na jednu metodu.",
        "translation": "බහු මූලාශ්‍ර සාක්ෂි සැසඳීම එක් ක්‍රමයක් මත පමණක් රඳා සිටීම අඩු කරයි."
      },
      {
        "word": "metaanaliza",
        "reading": "ම්එට්අඅන්අල්ඉස්අ",
        "meaning": "අධ්‍යයන එකතුවක විශ්ලේෂණය",
        "example": "Metaanaliza pokazuje značajnu heterogenost.",
        "translation": "අධ්‍යයන එකතුවේ විශ්ලේෂණය සැලකිය යුතු විෂමතාවක් වාර්තා කරයි."
      },
      {
        "word": "heterogenost",
        "reading": "හ්එට්එර්ඔග්එන්ඔස්ට්",
        "meaning": "විෂමතාව",
        "example": "Zaključak ostaje stabilan i pri drugačijim specifikacijama.",
        "translation": "විකල්ප විශ්ලේෂණ ආකෘති යටතේද නිගමනය ශක්තිමත්ව පවතී."
      },
      {
        "word": "ometanje",
        "reading": "ඔම්එට්අන්ය්එ",
        "meaning": "ව්‍යාකූල බලපෑම",
        "example": "Sinteza treba da sačuva neslaganja, a ne da ih prikrije.",
        "translation": "සංශ්ලේෂණය එකඟ නොවීම් සඟවා නොගෙන ඒවා රැකගත යුතුය."
      },
      {
        "word": "robustnost",
        "reading": "ර්ඔබ්උස්ට්න්ඔස්ට්",
        "meaning": "ශක්තිමත් බව",
        "example": "U istraživačkoj sintezi, izraz „robustnost“ pomaže da se precizira predmet analize.",
        "translation": "මෙම පර්යේෂණ සංශ්ලේෂණය තුළ “robustnost” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "ponovljivost",
        "reading": "ප්ඔන්ඔව්ල්ය්ඉව්ඔස්ට්",
        "meaning": "නැවත ලබාගත හැකි බව",
        "example": "Bez jasnog objašnjenja izraza „ponovljivost“, čitalac može pogrešno razumeti argument.",
        "translation": "“ponovljivost” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "sinteza",
        "reading": "ස්ඉන්ට්එස්අ",
        "meaning": "සංශ්ලේෂණය",
        "example": "Primer pokazuje kako „sinteza“ menja tumačenje u okviru teme: istraživačkoj sintezi.",
        "translation": "මෙම උදාහරණය පර්යේෂණ සංශ්ලේෂණය සන්දර්භය තුළ “sinteza” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "ograničenje",
        "reading": "ඔග්ර්අන්ඉච්එන්ය්එ",
        "meaning": "සීමාව",
        "example": "Istraživač je izdvojio „ograničenje“ kao važan element za poređenje različitih stavova.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “ograničenje” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Razlikujte značenje, nameru i dokaz. U stručnom diskursu pažljivo kvalifikujte tvrdnje, povežite suprotstavljene perspektive i prilagodite registar publici.",
    "examples": [
      {
        "text": "Triangulacija smanjuje oslanjanje na jednu metodu.",
        "reading": "ට්ර්ඉඅන්ග්උල්අට්ස්ඉය්අ ස්ම්අන්ය්උය්එ ඔස්ල්අන්ය්අන්ය්එ න්අ ය්එඩ්න්උ ම්එට්ඔඩ්උ.",
        "meaning": "බහු මූලාශ්‍ර සාක්ෂි සැසඳීම එක් ක්‍රමයක් මත පමණක් රඳා සිටීම අඩු කරයි."
      },
      {
        "text": "Metaanaliza pokazuje značajnu heterogenost.",
        "reading": "ම්එට්අඅන්අල්ඉස්අ ප්ඔක්අස්උය්එ ස්න්අච්අය්න්උ හ්එට්එර්ඔග්එන්ඔස්ට්.",
        "meaning": "අධ්‍යයන එකතුවේ විශ්ලේෂණය සැලකිය යුතු විෂමතාවක් වාර්තා කරයි."
      },
      {
        "text": "Zaključak ostaje stabilan i pri drugačijim specifikacijama.",
        "reading": "ස්අක්ල්ය්උච්අක් ඔස්ට්අය්එ ස්ට්අබ්ඉල්අන් ඉ ප්ර්ඉ ඩ්ර්උග්අච්ඉය්ඉම් ස්ප්එට්ස්ඉෆ්ඉක්අට්ස්ඉය්අම්අ.",
        "meaning": "විකල්ප විශ්ලේෂණ ආකෘති යටතේද නිගමනය ශක්තිමත්ව පවතී."
      },
      {
        "text": "Sinteza treba da sačuva neslaganja, a ne da ih prikrije.",
        "reading": "ස්ඉන්ට්එස්අ ට්ර්එබ්අ ඩ්අ ස්අච්උව්අ න්එස්ල්අග්අන්ය්අ, අ න්එ ඩ්අ ඉහ් ප්ර්ඉක්ර්ඉය්එ.",
        "meaning": "සංශ්ලේෂණය එකඟ නොවීම් සඟවා නොගෙන ඒවා රැකගත යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Da li studije podržavaju isti zaključak?",
        "reading": "ද්අ ල්ඉ ස්ත්උද්ඉය්එ ප්ඔද්ර්ෂ්අව්අය්උ ඉස්ත්ඉ ස්අක්ල්ය්උච්අක්?",
        "meaning": "අධ්‍යයන සියල්ල එකම නිගමනයට සහාය දක්වනවාද?"
      },
      {
        "text": "Ne u potpunosti; metode i uzorci su heterogeni.",
        "reading": "න්එ උ ප්ඔත්ප්උන්ඔස්ත්ඉ; ම්එත්ඔද්එ ඉ උස්ඔර්ට්ස්ඉ ස්උ හ්එත්එර්ඔග්එන්ඉ.",
        "meaning": "සම්පූර්ණයෙන්ම නැහැ. ක්‍රම සහ නියැදි විවිධය."
      },
      {
        "text": "Šta donosi triangulacija?",
        "reading": "ෂ්ත්අ ද්ඔන්ඔස්ඉ ත්ර්ඉඅන්ග්උල්අට්ස්ඉය්අ?",
        "meaning": "බහු මූලාශ්‍ර සැසඳීමෙන් ලැබෙන්නේ කුමක්ද?"
      },
      {
        "text": "Proverava da li se nalaz održava kroz nezavisne metode.",
        "reading": "ප්ර්ඔව්එර්අව්අ ද්අ ල්ඉ ස්එ න්අල්අස් ඔද්ර්ෂ්අව්අ ක්ර්ඔස් න්එස්අව්ඉස්න්එ ම්එත්ඔද්එ.",
        "meaning": "ස්වාධීන ක්‍රම හරහා සොයාගැනීම පවතිනවාද යන්න පරීක්ෂා කරයි."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Triangulacija smanjuje oslanjanje na jednu metodu. Metaanaliza pokazuje značajnu heterogenost. Zaključak ostaje stabilan i pri drugačijim specifikacijama. Sinteza treba da sačuva neslaganja, a ne da ih prikrije.",
      "reading": "ට්ර්ඉඅන්ග්උල්අට්ස්ඉය්අ ස්ම්අන්ය්උය්එ ඔස්ල්අන්ය්අන්ය්එ න්අ ය්එඩ්න්උ ම්එට්ඔඩ්උ. ම්එට්අඅන්අල්ඉස්අ ප්ඔක්අස්උය්එ ස්න්අච්අය්න්උ හ්එට්එර්ඔග්එන්ඔස්ට්. ස්අක්ල්ය්උච්අක් ඔස්ට්අය්එ ස්ට්අබ්ඉල්අන් ඉ ප්ර්ඉ ඩ්ර්උග්අච්ඉය්ඉම් ස්ප්එට්ස්ඉෆ්ඉක්අට්ස්ඉය්අම්අ. ස්ඉන්ට්එස්අ ට්ර්එබ්අ ඩ්අ ස්අච්උව්අ න්එස්ල්අග්අන්ය්අ, අ න්එ ඩ්අ ඉහ් ප්ර්ඉක්ර්ඉය්එ.",
      "options": [
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "බහු මූලාශ්‍ර සාක්ෂි සැසඳීම එක් ක්‍රමයක් මත පමණක් රඳා සිටීම අඩු කරයි. අධ්‍යයන එකතුවේ විශ්ලේෂණය සැලකිය යුතු විෂමතාවක් වාර්තා කරයි.",
        "එක් අර්ථකථනයක් පමණක් සැමවිටම නිවැරදිය."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji pojam je ključan za ovu lekciju?",
        "options": [
          "metaanaliza",
          "triangulacija",
          "heterogenost"
        ],
        "answer": 1,
        "explanation": "triangulacija je ključni pojam."
      },
      {
        "prompt": "Izaberite još jedan važan stručni izraz.",
        "options": [
          "ometanje",
          "ponovljivost",
          "robustnost"
        ],
        "answer": 2,
        "explanation": "robustnost je važan stručni izraz."
      },
      {
        "prompt": "සංකීර්ණ අදහසක් නිවැරදිව ඇගයීමට හොඳම ක්‍රමය කුමක්ද?",
        "options": [
          "Razmotriti kontekst, dokaze i nameru govornika",
          "Osloniti se samo na rečnik",
          "Zanemariti alternativna tumačenja"
        ],
        "answer": 0,
        "explanation": "සන්දර්භය, සාක්ෂි සහ අරමුණ එකට සලකා බලන්න."
      },
      {
        "prompt": "අවිනිශ්චිතතාව ප්‍රකාශ කළ යුත්තේ කෙසේද?",
        "options": [
          "Predstaviti pretpostavku kao činjenicu",
          "Precizno ograničiti tvrdnju",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "නිශ්චිත සීමා දැක්වීම C2 මට්ටමේ වැදගත් කුසලතාවකි."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l15",
    "unit": "C2 · Kognitivna pristrasnost i procena argumenata",
    "title": "C2 · 15 · Kognitivna pristrasnost i procena argumenata",
    "objective": "Prepoznajte i kontrolišite kognitivne pristrasnosti pri proceni argumenata.",
    "vocabulary": [
      {
        "word": "sidrenje",
        "reading": "ස්ඉඩ්ර්එන්ය්එ",
        "meaning": "මුල් අගයකට බැඳීම",
        "example": "Sidrenje može iskriviti kasnije procene.",
        "translation": "මුල් අගයකට බැඳීම පසුකාලීන ඇස්තමේන්තු විකෘති කළ හැකිය."
      },
      {
        "word": "dostupnost",
        "reading": "ඩ්ඔස්ට්උප්න්ඔස්ට්",
        "meaning": "මතකයට පහසුවෙන් පැමිණීම",
        "example": "Pristrasnost dostupnosti čini da upečatljivi primeri deluju češće.",
        "translation": "මතකයට පහසුවෙන් පැමිණීමේ පක්ෂපාතීත්වය කැපී පෙනෙන උදාහරණ නිතර සිදුවන ලෙස පෙන්වයි."
      },
      {
        "word": "pristrasnost potvrđivanja",
        "reading": "ප්ර්ඉස්ට්ර්අස්න්ඔස්ට් ප්ඔට්ව්ර්ජ්ඉව්අන්ය්අ",
        "meaning": "තම මතය තහවුරු කරන දේ සෙවීම",
        "example": "Dobra procena upoređuje tvrdnju sa osnovnom stopom.",
        "translation": "හොඳ ඇගයීමක් ප්‍රකාශය මූලික අනුපාතය සමඟ සසඳයි."
      },
      {
        "word": "heuristika",
        "reading": "හ්එඋර්ඉස්ට්ඉක්අ",
        "meaning": "සරල තීරණ නියමය",
        "example": "Stepen sigurnosti treba uskladiti sa kvalitetom dokaza.",
        "translation": "විශ්වාස මට්ටම සාක්ෂිවල ගුණාත්මකභාවයට ගැළපිය යුතුය."
      },
      {
        "word": "osnovna stopa",
        "reading": "ඔස්න්ඔව්න්අ ස්ට්ඔප්අ",
        "meaning": "මූලික සිදුවීම් අනුපාතය",
        "example": "U proceni argumenata, izraz „osnovna stopa“ pomaže da se precizira predmet analize.",
        "translation": "මෙම තර්ක ඇගයීම තුළ “osnovna stopa” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "istaknutost",
        "reading": "ඉස්ට්අක්න්උට්ඔස්ට්",
        "meaning": "විශේෂ අවධානයට ලක්වීම",
        "example": "Bez jasnog objašnjenja izraza „istaknutost“, čitalac može pogrešno razumeti argument.",
        "translation": "“istaknutost” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "logička greška",
        "reading": "ල්ඔග්ඉච්ක්අ ග්ර්එෂ්ක්අ",
        "meaning": "තර්ක දෝෂය",
        "example": "Primer pokazuje kako „logička greška“ menja tumačenje u okviru teme: proceni argumenata.",
        "translation": "මෙම උදාහරණය තර්ක ඇගයීම සන්දර්භය තුළ “logička greška” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "usklađivanje procene",
        "reading": "උස්ක්ල්අජ්ඉව්අන්ය්එ ප්ර්ඔට්ස්එන්එ",
        "meaning": "ඇස්තමේන්තු නිරවද්‍යතාව",
        "example": "Istraživač je izdvojio „usklađivanje procene“ kao važan element za poređenje različitih stavova.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “usklađivanje procene” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Razlikujte značenje, nameru i dokaz. U stručnom diskursu pažljivo kvalifikujte tvrdnje, povežite suprotstavljene perspektive i prilagodite registar publici.",
    "examples": [
      {
        "text": "Sidrenje može iskriviti kasnije procene.",
        "reading": "ස්ඉඩ්ර්එන්ය්එ ම්ඔෂ්එ ඉස්ක්ර්ඉව්ඉට්ඉ ක්අස්න්ඉය්එ ප්ර්ඔට්ස්එන්එ.",
        "meaning": "මුල් අගයකට බැඳීම පසුකාලීන ඇස්තමේන්තු විකෘති කළ හැකිය."
      },
      {
        "text": "Pristrasnost dostupnosti čini da upečatljivi primeri deluju češće.",
        "reading": "ප්ර්ඉස්ට්ර්අස්න්ඔස්ට් ඩ්ඔස්ට්උප්න්ඔස්ට්ඉ ච්ඉන්ඉ ඩ්අ උප්එච්අට්ල්ය්ඉව්ඉ ප්ර්ඉම්එර්ඉ ඩ්එල්උය්උ ච්එෂ්ච්එ.",
        "meaning": "මතකයට පහසුවෙන් පැමිණීමේ පක්ෂපාතීත්වය කැපී පෙනෙන උදාහරණ නිතර සිදුවන ලෙස පෙන්වයි."
      },
      {
        "text": "Dobra procena upoređuje tvrdnju sa osnovnom stopom.",
        "reading": "ඩ්ඔබ්ර්අ ප්ර්ඔට්ස්එන්අ උප්ඔර්එජ්උය්එ ට්ව්ර්ඩ්න්ය්උ ස්අ ඔස්න්ඔව්න්ඔම් ස්ට්ඔප්ඔම්.",
        "meaning": "හොඳ ඇගයීමක් ප්‍රකාශය මූලික අනුපාතය සමඟ සසඳයි."
      },
      {
        "text": "Stepen sigurnosti treba uskladiti sa kvalitetom dokaza.",
        "reading": "ස්ට්එප්එන් ස්ඉග්උර්න්ඔස්ට්ඉ ට්ර්එබ්අ උස්ක්ල්අඩ්ඉට්ඉ ස්අ ක්ව්අල්ඉට්එට්ඔම් ඩ්ඔක්අස්අ.",
        "meaning": "විශ්වාස මට්ටම සාක්ෂිවල ගුණාත්මකභාවයට ගැළපිය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Zašto prva procena utiče na komisiju?",
        "reading": "ස්අෂ්ත්ඔ ප්ර්ව්අ ප්ර්ඔට්ස්එන්අ උත්ඉච්එ න්අ ක්ඔම්ඉස්ඉය්උ?",
        "meaning": "පළමු ඇස්තමේන්තුව කමිටුවට බලපාන්නේ ඇයි?"
      },
      {
        "text": "Sidrenje navodi kasnije procene da ostanu blizu početnog broja.",
        "reading": "ස්ඉද්ර්එන්ය්එ න්අව්ඔද්ඉ ක්අස්න්ඉය්එ ප්ර්ඔට්ස්එන්එ ද්අ ඔස්ත්අන්උ බ්ල්ඉස්උ ප්ඔච්එත්න්ඔග් බ්ර්ඔය්අ.",
        "meaning": "මුල් අගයට බැඳීම නිසා පසුව ලැබෙන අගයන් එයට ආසන්නව පවතී."
      },
      {
        "text": "Kako recenzenti treba da reaguju?",
        "reading": "ක්අක්ඔ ර්එට්ස්එන්ස්එන්ත්ඉ ත්ර්එබ්අ ද්අ ර්එඅග්උය්උ?",
        "meaning": "සමාලෝචකයන් ප්‍රතිචාර දැක්විය යුත්තේ කෙසේද?"
      },
      {
        "text": "Uporediti procenu sa osnovnom stopom i ponovo uskladiti sigurnost.",
        "reading": "උප්ඔර්එද්ඉත්ඉ ප්ර්ඔට්ස්එන්උ ස්අ ඔස්න්ඔව්න්ඔම් ස්ත්ඔප්ඔම් ඉ ප්ඔන්ඔව්ඔ උස්ක්ල්අද්ඉත්ඉ ස්ඉග්උර්න්ඔස්ත්.",
        "meaning": "ඇස්තමේන්තුව මූලික අනුපාතය සමඟ සසඳා විශ්වාස මට්ටම නැවත සකස් කළ යුතුය."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Sidrenje može iskriviti kasnije procene. Pristrasnost dostupnosti čini da upečatljivi primeri deluju češće. Dobra procena upoređuje tvrdnju sa osnovnom stopom. Stepen sigurnosti treba uskladiti sa kvalitetom dokaza.",
      "reading": "ස්ඉඩ්ර්එන්ය්එ ම්ඔෂ්එ ඉස්ක්ර්ඉව්ඉට්ඉ ක්අස්න්ඉය්එ ප්ර්ඔට්ස්එන්එ. ප්ර්ඉස්ට්ර්අස්න්ඔස්ට් ඩ්ඔස්ට්උප්න්ඔස්ට්ඉ ච්ඉන්ඉ ඩ්අ උප්එච්අට්ල්ය්ඉව්ඉ ප්ර්ඉම්එර්ඉ ඩ්එල්උය්උ ච්එෂ්ච්එ. ඩ්ඔබ්ර්අ ප්ර්ඔට්ස්එන්අ උප්ඔර්එජ්උය්එ ට්ව්ර්ඩ්න්ය්උ ස්අ ඔස්න්ඔව්න්ඔම් ස්ට්ඔප්ඔම්. ස්ට්එප්එන් ස්ඉග්උර්න්ඔස්ට්ඉ ට්ර්එබ්අ උස්ක්ල්අඩ්ඉට්ඉ ස්අ ක්ව්අල්ඉට්එට්ඔම් ඩ්ඔක්අස්අ.",
      "options": [
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "එක් අර්ථකථනයක් පමණක් සැමවිටම නිවැරදිය.",
        "මුල් අගයකට බැඳීම පසුකාලීන ඇස්තමේන්තු විකෘති කළ හැකිය. මතකයට පහසුවෙන් පැමිණීමේ පක්ෂපාතීත්වය කැපී පෙනෙන උදාහරණ නිතර සිදුවන ලෙස පෙන්වයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji pojam je ključan za ovu lekciju?",
        "options": [
          "dostupnost",
          "pristrasnost potvrđivanja",
          "sidrenje"
        ],
        "answer": 2,
        "explanation": "sidrenje je ključni pojam."
      },
      {
        "prompt": "Izaberite još jedan važan stručni izraz.",
        "options": [
          "osnovna stopa",
          "heuristika",
          "istaknutost"
        ],
        "answer": 0,
        "explanation": "osnovna stopa je važan stručni izraz."
      },
      {
        "prompt": "සංකීර්ණ අදහසක් නිවැරදිව ඇගයීමට හොඳම ක්‍රමය කුමක්ද?",
        "options": [
          "Osloniti se samo na rečnik",
          "Razmotriti kontekst, dokaze i nameru govornika",
          "Zanemariti alternativna tumačenja"
        ],
        "answer": 1,
        "explanation": "සන්දර්භය, සාක්ෂි සහ අරමුණ එකට සලකා බලන්න."
      },
      {
        "prompt": "අවිනිශ්චිතතාව ප්‍රකාශ කළ යුත්තේ කෙසේද?",
        "options": [
          "Predstaviti pretpostavku kao činjenicu",
          "Izostaviti nepoznate podatke",
          "Precizno ograničiti tvrdnju"
        ],
        "answer": 2,
        "explanation": "නිශ්චිත සීමා දැක්වීම C2 මට්ටමේ වැදගත් කුසලතාවකි."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l16",
    "unit": "C2 · Semantička promena i istorijska lingvistika",
    "title": "C2 · 16 · Semantička promena i istorijska lingvistika",
    "objective": "Analizirajte istoriju reči i promene značenja tokom vremena.",
    "vocabulary": [
      {
        "word": "semantički pomak",
        "reading": "ස්එම්අන්ට්ඉච්ක්ඉ ප්ඔම්අක්",
        "meaning": "අර්ථමය වෙනස්වීම",
        "example": "Reč je doživela semantički pomak tokom nekoliko vekova.",
        "translation": "එම වචනය සියවස් කිහිපයක් තුළ අර්ථමය වෙනස්වීමකට ලක් විය."
      },
      {
        "word": "pejoracija",
        "reading": "ප්එය්ඔර්අට්ස්ඉය්අ",
        "meaning": "අර්ථය පහත් වීම",
        "example": "Etimologija objašnjava poreklo, ali ne nužno i današnje značenje.",
        "translation": "වචන මූල ඉතිහාසය මූලාරම්භය පැහැදිලි කළත් වර්තමාන අර්ථය අනිවාර්යයෙන් නොපෙන්වයි."
      },
      {
        "word": "amelioracija",
        "reading": "අම්එල්ඉඔර්අට්ස්ඉය්අ",
        "meaning": "අර්ථය උසස් වීම",
        "example": "Pozajmljivanje često odražava dugotrajan kulturni kontakt.",
        "translation": "වචන ණයට ගැනීම දිගුකාලීන සංස්කෘතික සම්බන්ධතා පිළිබිඹු කරයි."
      },
      {
        "word": "etimologija",
        "reading": "එට්ඉම්ඔල්ඔග්ඉය්අ",
        "meaning": "වචන මූල ඉතිහාසය",
        "example": "Kalk prenosi strukturu stranog izraza.",
        "translation": "වචනානුකරණ පරිවර්තනයක් විදේශීය ප්‍රකාශයක ව්‍යුහය නැවත නිර්මාණය කරයි."
      },
      {
        "word": "pozajmljivanje",
        "reading": "ප්ඔස්අය්ම්ල්ය්ඉව්අන්ය්එ",
        "meaning": "වචන ණයට ගැනීම",
        "example": "U istorijskoj lingvistici, izraz „pozajmljivanje“ pomaže da se precizira predmet analize.",
        "translation": "මෙම ඓතිහාසික භාෂා විද්‍යාව තුළ “pozajmljivanje” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "kalk",
        "reading": "ක්අල්ක්",
        "meaning": "වචනානුකරණ පරිවර්තනය",
        "example": "Bez jasnog objašnjenja izraza „kalk“, čitalac može pogrešno razumeti argument.",
        "translation": "“kalk” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "arhaizam",
        "reading": "අර්හ්අඉස්අම්",
        "meaning": "පැරණි වචන භාවිතය",
        "example": "Primer pokazuje kako „arhaizam“ menja tumačenje u okviru teme: istorijskoj lingvistici.",
        "translation": "මෙම උදාහරණය ඓතිහාසික භාෂා විද්‍යාව සන්දර්භය තුළ “arhaizam” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "neologizam",
        "reading": "න්එඔල්ඔග්ඉස්අම්",
        "meaning": "නව වචනය",
        "example": "Istraživač je izdvojio „neologizam“ kao važan element za poređenje različitih stavova.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “neologizam” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Razlikujte značenje, nameru i dokaz. U stručnom diskursu pažljivo kvalifikujte tvrdnje, povežite suprotstavljene perspektive i prilagodite registar publici.",
    "examples": [
      {
        "text": "Reč je doživela semantički pomak tokom nekoliko vekova.",
        "reading": "ර්එච් ය්එ ඩ්ඔෂ්ඉව්එල්අ ස්එම්අන්ට්ඉච්ක්ඉ ප්ඔම්අක් ට්ඔක්ඔම් න්එක්ඔල්ඉක්ඔ ව්එක්ඔව්අ.",
        "meaning": "එම වචනය සියවස් කිහිපයක් තුළ අර්ථමය වෙනස්වීමකට ලක් විය."
      },
      {
        "text": "Etimologija objašnjava poreklo, ali ne nužno i današnje značenje.",
        "reading": "එට්ඉම්ඔල්ඔග්ඉය්අ ඔබ්ය්අෂ්න්ය්අව්අ ප්ඔර්එක්ල්ඔ, අල්ඉ න්එ න්උෂ්න්ඔ ඉ ඩ්අන්අෂ්න්ය්එ ස්න්අච්එන්ය්එ.",
        "meaning": "වචන මූල ඉතිහාසය මූලාරම්භය පැහැදිලි කළත් වර්තමාන අර්ථය අනිවාර්යයෙන් නොපෙන්වයි."
      },
      {
        "text": "Pozajmljivanje često odražava dugotrajan kulturni kontakt.",
        "reading": "ප්ඔස්අය්ම්ල්ය්ඉව්අන්ය්එ ච්එස්ට්ඔ ඔඩ්ර්අෂ්අව්අ ඩ්උග්ඔට්ර්අය්අන් ක්උල්ට්උර්න්ඉ ක්ඔන්ට්අක්ට්.",
        "meaning": "වචන ණයට ගැනීම දිගුකාලීන සංස්කෘතික සම්බන්ධතා පිළිබිඹු කරයි."
      },
      {
        "text": "Kalk prenosi strukturu stranog izraza.",
        "reading": "ක්අල්ක් ප්ර්එන්ඔස්ඉ ස්ට්ර්උක්ට්උර්උ ස්ට්ර්අන්ඔග් ඉස්ර්අස්අ.",
        "meaning": "වචනානුකරණ පරිවර්තනයක් විදේශීය ප්‍රකාශයක ව්‍යුහය නැවත නිර්මාණය කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Da li je reč oduvek imala ovo negativno značenje?",
        "reading": "ද්අ ල්ඉ ය්එ ර්එච් ඔද්උව්එක් ඉම්අල්අ ඔව්ඔ න්එග්අත්ඉව්න්ඔ ස්න්අච්එන්ය්එ?",
        "meaning": "මෙම වචනයට සැමවිටම තිබුණේ මෙම ඍණාත්මක අර්ථයද?"
      },
      {
        "text": "Ne; njen semantički pomak razvijao se vremenom.",
        "reading": "න්එ; න්ය්එන් ස්එම්අන්ත්ඉච්ක්ඉ ප්ඔම්අක් ර්අස්ව්ඉය්අඔ ස්එ ව්ර්එම්එන්ඔම්.",
        "meaning": "නැහැ. එහි අර්ථමය වෙනස්වීම කාලයත් සමඟ සිදු විය."
      },
      {
        "text": "Može li etimologija odrediti današnju upotrebu?",
        "reading": "ම්ඔෂ්එ ල්ඉ එත්ඉම්ඔල්ඔග්ඉය්අ ඔද්ර්එද්ඉත්ඉ ද්අන්අෂ්න්ය්උ උප්ඔත්ර්එබ්උ?",
        "meaning": "වචන මූල ඉතිහාසයෙන් වර්තමාන භාවිතය තීරණය කළ හැකිද?"
      },
      {
        "text": "Ne; sadašnji kontekst je važniji od starijeg porekla.",
        "reading": "න්එ; ස්අද්අෂ්න්ය්ඉ ක්ඔන්ත්එක්ස්ත් ය්එ ව්අෂ්න්ඉය්ඉ ඔද් ස්ත්අර්ඉය්එග් ප්ඔර්එක්ල්අ.",
        "meaning": "නැහැ. පැරණි මූලාරම්භයට වඩා වර්තමාන සන්දර්භය වැදගත්ය."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Reč je doživela semantički pomak tokom nekoliko vekova. Etimologija objašnjava poreklo, ali ne nužno i današnje značenje. Pozajmljivanje često odražava dugotrajan kulturni kontakt. Kalk prenosi strukturu stranog izraza.",
      "reading": "ර්එච් ය්එ ඩ්ඔෂ්ඉව්එල්අ ස්එම්අන්ට්ඉච්ක්ඉ ප්ඔම්අක් ට්ඔක්ඔම් න්එක්ඔල්ඉක්ඔ ව්එක්ඔව්අ. එට්ඉම්ඔල්ඔග්ඉය්අ ඔබ්ය්අෂ්න්ය්අව්අ ප්ඔර්එක්ල්ඔ, අල්ඉ න්එ න්උෂ්න්ඔ ඉ ඩ්අන්අෂ්න්ය්එ ස්න්අච්එන්ය්එ. ප්ඔස්අය්ම්ල්ය්ඉව්අන්ය්එ ච්එස්ට්ඔ ඔඩ්ර්අෂ්අව්අ ඩ්උග්ඔට්ර්අය්අන් ක්උල්ට්උර්න්ඉ ක්ඔන්ට්අක්ට්. ක්අල්ක් ප්ර්එන්ඔස්ඉ ස්ට්ර්උක්ට්උර්උ ස්ට්ර්අන්ඔග් ඉස්ර්අස්අ.",
      "options": [
        "එම වචනය සියවස් කිහිපයක් තුළ අර්ථමය වෙනස්වීමකට ලක් විය. වචන මූල ඉතිහාසය මූලාරම්භය පැහැදිලි කළත් වර්තමාන අර්ථය අනිවාර්යයෙන් නොපෙන්වයි.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "එක් අර්ථකථනයක් පමණක් සැමවිටම නිවැරදිය."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji pojam je ključan za ovu lekciju?",
        "options": [
          "semantički pomak",
          "pejoracija",
          "amelioracija"
        ],
        "answer": 0,
        "explanation": "semantički pomak je ključni pojam."
      },
      {
        "prompt": "Izaberite još jedan važan stručni izraz.",
        "options": [
          "etimologija",
          "pozajmljivanje",
          "kalk"
        ],
        "answer": 1,
        "explanation": "pozajmljivanje je važan stručni izraz."
      },
      {
        "prompt": "සංකීර්ණ අදහසක් නිවැරදිව ඇගයීමට හොඳම ක්‍රමය කුමක්ද?",
        "options": [
          "Osloniti se samo na rečnik",
          "Zanemariti alternativna tumačenja",
          "Razmotriti kontekst, dokaze i nameru govornika"
        ],
        "answer": 2,
        "explanation": "සන්දර්භය, සාක්ෂි සහ අරමුණ එකට සලකා බලන්න."
      },
      {
        "prompt": "අවිනිශ්චිතතාව ප්‍රකාශ කළ යුත්තේ කෙසේද?",
        "options": [
          "Precizno ograničiti tvrdnju",
          "Predstaviti pretpostavku kao činjenicu",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 0,
        "explanation": "නිශ්චිත සීමා දැක්වීම C2 මට්ටමේ වැදගත් කුසලතාවකි."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l17",
    "unit": "C2 · Međukulturna pragmatika i sistemi učtivosti",
    "title": "C2 · 17 · Međukulturna pragmatika i sistemi učtivosti",
    "objective": "Prilagodite jezik različitim kulturnim obrascima učtivosti.",
    "vocabulary": [
      {
        "word": "ublažavanje",
        "reading": "උබ්ල්අෂ්අව්අන්ය්එ",
        "meaning": "ප්‍රකාශය මෘදු කිරීම",
        "example": "Ublažavanje smanjuje snagu zahteva koji može ugroziti nečije dostojanstvo.",
        "translation": "ගෞරවයට තර්ජනය කළ හැකි ඉල්ලීමක බලපෑම මෘදු කිරීම අඩු කරයි."
      },
      {
        "word": "uvažavanje",
        "reading": "උව්අෂ්අව්අන්ය්එ",
        "meaning": "ගෞරවයෙන් යටත්වීම",
        "example": "Pravila učtivosti se razlikuju, ali nisu proizvoljna.",
        "translation": "ආචාරශීලීත්වයේ සම්ප්‍රදායන් වෙනස් වුවත් ඒවා අහඹු නොවේ."
      },
      {
        "word": "solidarnost",
        "reading": "ස්ඔල්ඉඩ්අර්න්ඔස්ට්",
        "meaning": "එක්සත්භාවය",
        "example": "Uzajamnost oblikuje tumačenje ponuda i odbijanja.",
        "translation": "අන්‍යෝන්‍යභාවය යෝජනා සහ ප්‍රතික්ෂේප කිරීම් අර්ථකථනය කරන ආකාරය හැඩගස්වයි."
      },
      {
        "word": "nametanje",
        "reading": "න්අම්එට්අන්ය්එ",
        "meaning": "අනවශ්‍ය බලපෑම",
        "example": "Počasni oblik označava društvenu distancu i poštovanje.",
        "translation": "ගෞරව රූපය සමාජ දුරස්ථභාවය සහ ගෞරවය පෙන්වයි."
      },
      {
        "word": "uzajamnost",
        "reading": "උස්අය්අම්න්ඔස්ට්",
        "meaning": "අන්‍යෝන්‍යභාවය",
        "example": "U međukulturnoj komunikaciji, izraz „uzajamnost“ pomaže da se precizira predmet analize.",
        "translation": "මෙම අන්තර්සංස්කෘතික සන්නිවේදනය තුළ “uzajamnost” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "počasni oblik",
        "reading": "ප්ඔච්අස්න්ඉ ඔබ්ල්ඉක්",
        "meaning": "ගෞරව රූපය",
        "example": "Bez jasnog objašnjenja izraza „počasni oblik“, čitalac može pogrešno razumeti argument.",
        "translation": "“počasni oblik” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "pragmatički",
        "reading": "ප්ර්අග්ම්අට්ඉච්ක්ඉ",
        "meaning": "සන්දර්භීය භාවිතයට අදාළ",
        "example": "Primer pokazuje kako „pragmatički“ menja tumačenje u okviru teme: međukulturnoj komunikaciji.",
        "translation": "මෙම උදාහරණය අන්තර්සංස්කෘතික සන්නිවේදනය සන්දර්භය තුළ “pragmatički” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "ugrožavajući obraz",
        "reading": "උග්ර්ඔෂ්අව්අය්උච්ඉ ඔබ්ර්අස්",
        "meaning": "ගෞරවයට තර්ජනය කරන",
        "example": "Istraživač je izdvojio „ugrožavajući obraz“ kao važan element za poređenje različitih stavova.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “ugrožavajući obraz” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Razlikujte značenje, nameru i dokaz. U stručnom diskursu pažljivo kvalifikujte tvrdnje, povežite suprotstavljene perspektive i prilagodite registar publici.",
    "examples": [
      {
        "text": "Ublažavanje smanjuje snagu zahteva koji može ugroziti nečije dostojanstvo.",
        "reading": "උබ්ල්අෂ්අව්අන්ය්එ ස්ම්අන්ය්උය්එ ස්න්අග්උ ස්අහ්ට්එව්අ ක්ඔය්ඉ ම්ඔෂ්එ උග්ර්ඔස්ඉට්ඉ න්එච්ඉය්එ ඩ්ඔස්ට්ඔය්අන්ස්ට්ව්ඔ.",
        "meaning": "ගෞරවයට තර්ජනය කළ හැකි ඉල්ලීමක බලපෑම මෘදු කිරීම අඩු කරයි."
      },
      {
        "text": "Pravila učtivosti se razlikuju, ali nisu proizvoljna.",
        "reading": "ප්ර්අව්ඉල්අ උච්ට්ඉව්ඔස්ට්ඉ ස්එ ර්අස්ල්ඉක්උය්උ, අල්ඉ න්ඉස්උ ප්ර්ඔඉස්ව්ඔල්ය්න්අ.",
        "meaning": "ආචාරශීලීත්වයේ සම්ප්‍රදායන් වෙනස් වුවත් ඒවා අහඹු නොවේ."
      },
      {
        "text": "Uzajamnost oblikuje tumačenje ponuda i odbijanja.",
        "reading": "උස්අය්අම්න්ඔස්ට් ඔබ්ල්ඉක්උය්එ ට්උම්අච්එන්ය්එ ප්ඔන්උඩ්අ ඉ ඔඩ්බ්ඉය්අන්ය්අ.",
        "meaning": "අන්‍යෝන්‍යභාවය යෝජනා සහ ප්‍රතික්ෂේප කිරීම් අර්ථකථනය කරන ආකාරය හැඩගස්වයි."
      },
      {
        "text": "Počasni oblik označava društvenu distancu i poštovanje.",
        "reading": "ප්ඔච්අස්න්ඉ ඔබ්ල්ඉක් ඔස්න්අච්අව්අ ඩ්ර්උෂ්ට්ව්එන්උ ඩ්ඉස්ට්අන්ට්ස්උ ඉ ප්ඔෂ්ට්ඔව්අන්ය්එ.",
        "meaning": "ගෞරව රූපය සමාජ දුරස්ථභාවය සහ ගෞරවය පෙන්වයි."
      }
    ],
    "dialogue": [
      {
        "text": "Možete li ublažiti zahtev da ne zvuči nametljivo?",
        "reading": "ම්ඔෂ්එත්එ ල්ඉ උබ්ල්අෂ්ඉත්ඉ ස්අහ්ත්එව් ද්අ න්එ ස්ව්උච්ඉ න්අම්එත්ල්ය්ඉව්ඔ?",
        "meaning": "ඉල්ලීම බලපෑම්කාරී නොවන ලෙස මෘදු කළ හැකිද?"
      },
      {
        "text": "Mogu dodati ublažavanje i uvažiti vreme druge osobe.",
        "reading": "ම්ඔග්උ ද්ඔද්අත්ඉ උබ්ල්අෂ්අව්අන්ය්එ ඉ උව්අෂ්ඉත්ඉ ව්ර්එම්එ ද්ර්උග්එ ඔස්ඔබ්එ.",
        "meaning": "අනෙක් පුද්ගලයාගේ කාලය පිළිගෙන මෘදු ප්‍රකාශයක් එක් කළ හැකිය."
      },
      {
        "text": "Da li bi počasni oblik bio primeren?",
        "reading": "ද්අ ල්ඉ බ්ඉ ප්ඔච්අස්න්ඉ ඔබ්ල්ඉක් බ්ඉඔ ප්ර්ඉම්එර්එන්?",
        "meaning": "ගෞරව ආමන්ත්‍රණයක් සුදුසුද?"
      },
      {
        "text": "Da, ako odgovara odnosu i lokalnim običajima.",
        "reading": "ද්අ, අක්ඔ ඔද්ග්ඔව්අර්අ ඔද්න්ඔස්උ ඉ ල්ඔක්අල්න්ඉම් ඔබ්ඉච්අය්ඉම්අ.",
        "meaning": "එය සම්බන්ධතාවයට සහ ප්‍රදේශීය සම්ප්‍රදායට ගැළපේ නම් ඔව්."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Ublažavanje smanjuje snagu zahteva koji može ugroziti nečije dostojanstvo. Pravila učtivosti se razlikuju, ali nisu proizvoljna. Uzajamnost oblikuje tumačenje ponuda i odbijanja. Počasni oblik označava društvenu distancu i poštovanje.",
      "reading": "උබ්ල්අෂ්අව්අන්ය්එ ස්ම්අන්ය්උය්එ ස්න්අග්උ ස්අහ්ට්එව්අ ක්ඔය්ඉ ම්ඔෂ්එ උග්ර්ඔස්ඉට්ඉ න්එච්ඉය්එ ඩ්ඔස්ට්ඔය්අන්ස්ට්ව්ඔ. ප්ර්අව්ඉල්අ උච්ට්ඉව්ඔස්ට්ඉ ස්එ ර්අස්ල්ඉක්උය්උ, අල්ඉ න්ඉස්උ ප්ර්ඔඉස්ව්ඔල්ය්න්අ. උස්අය්අම්න්ඔස්ට් ඔබ්ල්ඉක්උය්එ ට්උම්අච්එන්ය්එ ප්ඔන්උඩ්අ ඉ ඔඩ්බ්ඉය්අන්ය්අ. ප්ඔච්අස්න්ඉ ඔබ්ල්ඉක් ඔස්න්අච්අව්අ ඩ්ර්උෂ්ට්ව්එන්උ ඩ්ඉස්ට්අන්ට්ස්උ ඉ ප්ඔෂ්ට්ඔව්අන්ය්එ.",
      "options": [
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "ගෞරවයට තර්ජනය කළ හැකි ඉල්ලීමක බලපෑම මෘදු කිරීම අඩු කරයි. ආචාරශීලීත්වයේ සම්ප්‍රදායන් වෙනස් වුවත් ඒවා අහඹු නොවේ.",
        "එක් අර්ථකථනයක් පමණක් සැමවිටම නිවැරදිය."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji pojam je ključan za ovu lekciju?",
        "options": [
          "uvažavanje",
          "ublažavanje",
          "solidarnost"
        ],
        "answer": 1,
        "explanation": "ublažavanje je ključni pojam."
      },
      {
        "prompt": "Izaberite još jedan važan stručni izraz.",
        "options": [
          "nametanje",
          "počasni oblik",
          "uzajamnost"
        ],
        "answer": 2,
        "explanation": "uzajamnost je važan stručni izraz."
      },
      {
        "prompt": "සංකීර්ණ අදහසක් නිවැරදිව ඇගයීමට හොඳම ක්‍රමය කුමක්ද?",
        "options": [
          "Razmotriti kontekst, dokaze i nameru govornika",
          "Osloniti se samo na rečnik",
          "Zanemariti alternativna tumačenja"
        ],
        "answer": 0,
        "explanation": "සන්දර්භය, සාක්ෂි සහ අරමුණ එකට සලකා බලන්න."
      },
      {
        "prompt": "අවිනිශ්චිතතාව ප්‍රකාශ කළ යුත්තේ කෙසේද?",
        "options": [
          "Predstaviti pretpostavku kao činjenicu",
          "Precizno ograničiti tvrdnju",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "නිශ්චිත සීමා දැක්වීම C2 මට්ටමේ වැදගත් කුසලතාවකි."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l18",
    "unit": "C2 · Etičko rasuđivanje o novim tehnologijama",
    "title": "C2 · 18 · Etičko rasuđivanje o novim tehnologijama",
    "objective": "Razmotrite ograničenja i odgovornost pri etičkom odlučivanju o novim tehnologijama.",
    "vocabulary": [
      {
        "word": "srazmernost",
        "reading": "ස්ර්අස්ම්එර්න්ඔස්ට්",
        "meaning": "අනුපාතිකත්වය",
        "example": "Intervencija mora zadovoljiti test srazmernosti.",
        "translation": "මැදිහත්වීම අනුපාතිකත්ව පරීක්ෂණය සපුරාලිය යුතුය."
      },
      {
        "word": "predostrožan",
        "reading": "ප්ර්එඩ්ඔස්ට්ර්ඔෂ්අන්",
        "meaning": "පූර්ව ආරක්ෂාකාරී",
        "example": "Sama objašnjivost ne garantuje odgovornost.",
        "translation": "පැහැදිලි කළ හැකි බව පමණක් වගවීම සහතික නොකරයි."
      },
      {
        "word": "objašnjivost",
        "reading": "ඔබ්ය්අෂ්න්ය්ඉව්ඔස්ට්",
        "meaning": "පැහැදිලි කළ හැකි බව",
        "example": "Pogođene osobe moraju imati stvarnu mogućnost da ospore odluke.",
        "translation": "බලපෑමට ලක්වූ පුද්ගලයන්ට තීරණ අභියෝග කිරීමට සැබෑ මාර්ගයක් තිබිය යුතුය."
      },
      {
        "word": "mogućnost osporavanja",
        "reading": "ම්ඔග්උච්න්ඔස්ට් ඔස්ප්ඔර්අව්අන්ය්අ",
        "meaning": "අභියෝග කළ හැකි බව",
        "example": "Predostrožan pristup treba uravnotežiti sa mogućim koristima.",
        "translation": "පූර්ව ආරක්ෂාකාරී ප්‍රවේශය හැකි ප්‍රතිලාභ සමඟ සමබර කළ යුතුය."
      },
      {
        "word": "spoljašnji efekat",
        "reading": "ස්ප්ඔල්ය්අෂ්න්ය්ඉ එෆ්එක්අට්",
        "meaning": "බාහිර බලපෑම",
        "example": "U etičkoj proceni tehnologije, izraz „spoljašnji efekat“ pomaže da se precizira predmet analize.",
        "translation": "මෙම තාක්ෂණයේ සදාචාර ඇගයීම තුළ “spoljašnji efekat” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "odgovornost",
        "reading": "ඔඩ්ග්ඔව්ඔර්න්ඔස්ට්",
        "meaning": "වගවීම",
        "example": "Bez jasnog objašnjenja izraza „odgovornost“, čitalac može pogrešno razumeti argument.",
        "translation": "“odgovornost” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "upravljanje",
        "reading": "උප්ර්අව්ල්ය්අන්ය්එ",
        "meaning": "පාලන ක්‍රමවේදය",
        "example": "Primer pokazuje kako „upravljanje“ menja tumačenje u okviru teme: etičkoj proceni tehnologije.",
        "translation": "මෙම උදාහරණය තාක්ෂණයේ සදාචාර ඇගයීම සන්දර්භය තුළ “upravljanje” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "pravni lek",
        "reading": "ප්ර්අව්න්ඉ ල්එක්",
        "meaning": "ප්‍රතිකර්මය",
        "example": "Istraživač je izdvojio „pravni lek“ kao važan element za poređenje različitih stavova.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “pravni lek” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Razlikujte značenje, nameru i dokaz. U stručnom diskursu pažljivo kvalifikujte tvrdnje, povežite suprotstavljene perspektive i prilagodite registar publici.",
    "examples": [
      {
        "text": "Intervencija mora zadovoljiti test srazmernosti.",
        "reading": "ඉන්ට්එර්ව්එන්ට්ස්ඉය්අ ම්ඔර්අ ස්අඩ්ඔව්ඔල්ය්ඉට්ඉ ට්එස්ට් ස්ර්අස්ම්එර්න්ඔස්ට්ඉ.",
        "meaning": "මැදිහත්වීම අනුපාතිකත්ව පරීක්ෂණය සපුරාලිය යුතුය."
      },
      {
        "text": "Sama objašnjivost ne garantuje odgovornost.",
        "reading": "ස්අම්අ ඔබ්ය්අෂ්න්ය්ඉව්ඔස්ට් න්එ ග්අර්අන්ට්උය්එ ඔඩ්ග්ඔව්ඔර්න්ඔස්ට්.",
        "meaning": "පැහැදිලි කළ හැකි බව පමණක් වගවීම සහතික නොකරයි."
      },
      {
        "text": "Pogođene osobe moraju imati stvarnu mogućnost da ospore odluke.",
        "reading": "ප්ඔග්ඔජ්එන්එ ඔස්ඔබ්එ ම්ඔර්අය්උ ඉම්අට්ඉ ස්ට්ව්අර්න්උ ම්ඔග්උච්න්ඔස්ට් ඩ්අ ඔස්ප්ඔර්එ ඔඩ්ල්උක්එ.",
        "meaning": "බලපෑමට ලක්වූ පුද්ගලයන්ට තීරණ අභියෝග කිරීමට සැබෑ මාර්ගයක් තිබිය යුතුය."
      },
      {
        "text": "Predostrožan pristup treba uravnotežiti sa mogućim koristima.",
        "reading": "ප්ර්එඩ්ඔස්ට්ර්ඔෂ්අන් ප්ර්ඉස්ට්උප් ට්ර්එබ්අ උර්අව්න්ඔට්එෂ්ඉට්ඉ ස්අ ම්ඔග්උච්ඉම් ක්ඔර්ඉස්ට්ඉම්අ.",
        "meaning": "පූර්ව ආරක්ෂාකාරී ප්‍රවේශය හැකි ප්‍රතිලාභ සමඟ සමබර කළ යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Da li je transparentnost dovoljna da opravda sistem?",
        "reading": "ද්අ ල්ඉ ය්එ ත්ර්අන්ස්ප්අර්එන්ත්න්ඔස්ත් ද්ඔව්ඔල්ය්න්අ ද්අ ඔප්ර්අව්ද්අ ස්ඉස්ත්එම්?",
        "meaning": "පද්ධතිය සාධාරණීකරණය කිරීමට විනිවිදභාවය පමණක් ප්‍රමාණවත්ද?"
      },
      {
        "text": "Ne; potrebni su i srazmernost i mogućnost osporavanja.",
        "reading": "න්එ; ප්ඔත්ර්එබ්න්ඉ ස්උ ඉ ස්ර්අස්ම්එර්න්ඔස්ත් ඉ ම්ඔග්උච්න්ඔස්ත් ඔස්ප්ඔර්අව්අන්ය්අ.",
        "meaning": "නැහැ. අනුපාතිකත්වය සහ අභියෝග කිරීමේ හැකියාවද අවශ්‍යයි."
      },
      {
        "text": "Ko je odgovoran kada nastane šteta?",
        "reading": "ක්ඔ ය්එ ඔද්ග්ඔව්ඔර්අන් ක්අද්අ න්අස්ත්අන්එ ෂ්ත්එත්අ?",
        "meaning": "හානියක් සිදු වූ විට වගකිව යුත්තේ කවුද?"
      },
      {
        "text": "Upravljanje mora odrediti odgovornost i omogućiti pravni lek.",
        "reading": "උප්ර්අව්ල්ය්අන්ය්එ ම්ඔර්අ ඔද්ර්එද්ඉත්ඉ ඔද්ග්ඔව්ඔර්න්ඔස්ත් ඉ ඔම්ඔග්උච්ඉත්ඉ ප්ර්අව්න්ඉ ල්එක්.",
        "meaning": "පාලන ක්‍රමය වගවීම නියම කර ප්‍රතිකර්මයක් ලබා දිය යුතුය."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Intervencija mora zadovoljiti test srazmernosti. Sama objašnjivost ne garantuje odgovornost. Pogođene osobe moraju imati stvarnu mogućnost da ospore odluke. Predostrožan pristup treba uravnotežiti sa mogućim koristima.",
      "reading": "ඉන්ට්එර්ව්එන්ට්ස්ඉය්අ ම්ඔර්අ ස්අඩ්ඔව්ඔල්ය්ඉට්ඉ ට්එස්ට් ස්ර්අස්ම්එර්න්ඔස්ට්ඉ. ස්අම්අ ඔබ්ය්අෂ්න්ය්ඉව්ඔස්ට් න්එ ග්අර්අන්ට්උය්එ ඔඩ්ග්ඔව්ඔර්න්ඔස්ට්. ප්ඔග්ඔජ්එන්එ ඔස්ඔබ්එ ම්ඔර්අය්උ ඉම්අට්ඉ ස්ට්ව්අර්න්උ ම්ඔග්උච්න්ඔස්ට් ඩ්අ ඔස්ප්ඔර්එ ඔඩ්ල්උක්එ. ප්ර්එඩ්ඔස්ට්ර්ඔෂ්අන් ප්ර්ඉස්ට්උප් ට්ර්එබ්අ උර්අව්න්ඔට්එෂ්ඉට්ඉ ස්අ ම්ඔග්උච්ඉම් ක්ඔර්ඉස්ට්ඉම්අ.",
      "options": [
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "එක් අර්ථකථනයක් පමණක් සැමවිටම නිවැරදිය.",
        "මැදිහත්වීම අනුපාතිකත්ව පරීක්ෂණය සපුරාලිය යුතුය. පැහැදිලි කළ හැකි බව පමණක් වගවීම සහතික නොකරයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji pojam je ključan za ovu lekciju?",
        "options": [
          "predostrožan",
          "objašnjivost",
          "srazmernost"
        ],
        "answer": 2,
        "explanation": "srazmernost je ključni pojam."
      },
      {
        "prompt": "Izaberite još jedan važan stručni izraz.",
        "options": [
          "spoljašnji efekat",
          "mogućnost osporavanja",
          "odgovornost"
        ],
        "answer": 0,
        "explanation": "spoljašnji efekat je važan stručni izraz."
      },
      {
        "prompt": "සංකීර්ණ අදහසක් නිවැරදිව ඇගයීමට හොඳම ක්‍රමය කුමක්ද?",
        "options": [
          "Osloniti se samo na rečnik",
          "Razmotriti kontekst, dokaze i nameru govornika",
          "Zanemariti alternativna tumačenja"
        ],
        "answer": 1,
        "explanation": "සන්දර්භය, සාක්ෂි සහ අරමුණ එකට සලකා බලන්න."
      },
      {
        "prompt": "අවිනිශ්චිතතාව ප්‍රකාශ කළ යුත්තේ කෙසේද?",
        "options": [
          "Predstaviti pretpostavku kao činjenicu",
          "Izostaviti nepoznate podatke",
          "Precizno ograničiti tvrdnju"
        ],
        "answer": 2,
        "explanation": "නිශ්චිත සීමා දැක්වීම C2 මට්ටමේ වැදගත් කුසලතාවකි."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l19",
    "unit": "C2 · Stručni dijalog i integrisani učinak na nivou C2",
    "title": "C2 · 19 · Stručni dijalog i integrisani učinak na nivou C2",
    "objective": "Povežite složene ideje i izgradite jasan zaključak u stručnom dijalogu.",
    "vocabulary": [
      {
        "word": "dijalektika",
        "reading": "ඩ්ඉය්අල්එක්ට්ඉක්අ",
        "meaning": "විරුද්ධ අදහස් අතර විමර්ශනය",
        "example": "Dijalektika otkriva pretpostavke obe strane.",
        "translation": "විරුද්ධ අදහස් අතර විමර්ශනය දෙපාර්ශ්වයේම උපකල්පන හෙළි කරයි."
      },
      {
        "word": "sinteza",
        "reading": "ස්ඉන්ට්එස්අ",
        "meaning": "සංශ්ලේෂණය",
        "example": "Dobra sinteza čuva nijanse, a ipak dolazi do jasnog zaključka.",
        "translation": "හොඳ සංශ්ලේෂණයක් සූක්ෂ්ම වෙනස්කම් රැකගෙන පැහැදිලි නිගමනයකට පැමිණේ."
      },
      {
        "word": "ograda",
        "reading": "ඔග්ර්අඩ්අ",
        "meaning": "ප්‍රකාශයේ සීමාව දැක්වීම",
        "example": "Tvrdnju treba ograničiti jer su dokazi pomešani.",
        "translation": "සාක්ෂි මිශ්‍ර බැවින් එම ප්‍රකාශයේ සීමාවන් දැක්විය යුතුය."
      },
      {
        "word": "ustupak",
        "reading": "උස්ට්උප්අක්",
        "meaning": "විරුද්ධ කරුණක් පිළිගැනීම",
        "example": "Pobijanje odgovara na najsnažniju verziju suprotnog argumenta.",
        "translation": "ප්‍රතිතර්කය විරුද්ධ තර්කයේ ශක්තිමත්ම ආකාරයට පිළිතුරු දෙයි."
      },
      {
        "word": "pobijanje",
        "reading": "ප්ඔබ්ඉය්අන්ය්එ",
        "meaning": "ප්‍රතිතර්කය නිෂ්ප්‍රභ කිරීම",
        "example": "U stručnoj raspravi, izraz „pobijanje“ pomaže da se precizira predmet analize.",
        "translation": "මෙම විශේෂඥ සාකච්ඡාව තුළ “pobijanje” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "povezanost",
        "reading": "ප්ඔව්එස්අන්ඔස්ට්",
        "meaning": "වාක්‍ය සම්බන්ධතාව",
        "example": "Bez jasnog objašnjenja izraza „povezanost“, čitalac može pogrešno razumeti argument.",
        "translation": "“povezanost” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "istaknutost",
        "reading": "ඉස්ට්අක්න්උට්ඔස්ට්",
        "meaning": "ප්‍රමුඛත්වය",
        "example": "Primer pokazuje kako „istaknutost“ menja tumačenje u okviru teme: stručnoj raspravi.",
        "translation": "මෙම උදාහරණය විශේෂඥ සාකච්ඡාව සන්දර්භය තුළ “istaknutost” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "nijansa",
        "reading": "න්ඉය්අන්ස්අ",
        "meaning": "සූක්ෂ්ම අර්ථ වෙනස",
        "example": "Istraživač je izdvojio „nijansa“ kao važan element za poređenje različitih stavova.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “nijansa” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Razlikujte značenje, nameru i dokaz. U stručnom diskursu pažljivo kvalifikujte tvrdnje, povežite suprotstavljene perspektive i prilagodite registar publici.",
    "examples": [
      {
        "text": "Dijalektika otkriva pretpostavke obe strane.",
        "reading": "ඩ්ඉය්අල්එක්ට්ඉක්අ ඔට්ක්ර්ඉව්අ ප්ර්එට්ප්ඔස්ට්අව්ක්එ ඔබ්එ ස්ට්ර්අන්එ.",
        "meaning": "විරුද්ධ අදහස් අතර විමර්ශනය දෙපාර්ශ්වයේම උපකල්පන හෙළි කරයි."
      },
      {
        "text": "Dobra sinteza čuva nijanse, a ipak dolazi do jasnog zaključka.",
        "reading": "ඩ්ඔබ්ර්අ ස්ඉන්ට්එස්අ ච්උව්අ න්ඉය්අන්ස්එ, අ ඉප්අක් ඩ්ඔල්අස්ඉ ඩ්ඔ ය්අස්න්ඔග් ස්අක්ල්ය්උච්ක්අ.",
        "meaning": "හොඳ සංශ්ලේෂණයක් සූක්ෂ්ම වෙනස්කම් රැකගෙන පැහැදිලි නිගමනයකට පැමිණේ."
      },
      {
        "text": "Tvrdnju treba ograničiti jer su dokazi pomešani.",
        "reading": "ට්ව්ර්ඩ්න්ය්උ ට්ර්එබ්අ ඔග්ර්අන්ඉච්ඉට්ඉ ය්එර් ස්උ ඩ්ඔක්අස්ඉ ප්ඔම්එෂ්අන්ඉ.",
        "meaning": "සාක්ෂි මිශ්‍ර බැවින් එම ප්‍රකාශයේ සීමාවන් දැක්විය යුතුය."
      },
      {
        "text": "Pobijanje odgovara na najsnažniju verziju suprotnog argumenta.",
        "reading": "ප්ඔබ්ඉය්අන්ය්එ ඔඩ්ග්ඔව්අර්අ න්අ න්අය්ස්න්අෂ්න්ඉය්උ ව්එර්ස්ඉය්උ ස්උප්ර්ඔට්න්ඔග් අර්ග්උම්එන්ට්අ.",
        "meaning": "ප්‍රතිතර්කය විරුද්ධ තර්කයේ ශක්තිමත්ම ආකාරයට පිළිතුරු දෙයි."
      }
    ],
    "dialogue": [
      {
        "text": "Da li ste odgovorili na najjači protivnički argument?",
        "reading": "ද්අ ල්ඉ ස්ත්එ ඔද්ග්ඔව්ඔර්ඉල්ඉ න්අ න්අය්ය්අච්ඉ ප්ර්ඔත්ඉව්න්ඉච්ක්ඉ අර්ග්උම්එන්ත්?",
        "meaning": "ඔබ විරුද්ධ පාර්ශ්වයේ ශක්තිමත්ම තර්කයට පිළිතුරු දුන්නාද?"
      },
      {
        "text": "Priznao sam njegovu opravdanu tačku pre nego što sam izneo pobijanje.",
        "reading": "ප්ර්ඉස්න්අඔ ස්අම් න්ය්එග්ඔව්උ ඔප්ර්අව්ද්අන්උ ත්අච්ක්උ ප්ර්එ න්එග්ඔ ෂ්ත්ඔ ස්අම් ඉස්න්එඔ ප්ඔබ්ඉය්අන්ය්එ.",
        "meaning": "ප්‍රතිතර්කය ඉදිරිපත් කිරීමට පෙර එහි සාධාරණ කරුණ පිළිගත්තා."
      },
      {
        "text": "Da li sinteza uklanja svako neslaganje?",
        "reading": "ද්අ ල්ඉ ස්ඉන්ත්එස්අ උක්ල්අන්ය්අ ස්ව්අක්ඔ න්එස්ල්අග්අන්ය්එ?",
        "meaning": "සංශ්ලේෂණය සියලු එකඟ නොවීම් ඉවත් කරනවාද?"
      },
      {
        "text": "Ne; čuva nijanse i razjašnjava preostalu razliku.",
        "reading": "න්එ; ච්උව්අ න්ඉය්අන්ස්එ ඉ ර්අස්ය්අෂ්න්ය්අව්අ ප්ර්එඔස්ත්අල්උ ර්අස්ල්ඉක්උ.",
        "meaning": "නැහැ. එය සූක්ෂ්ම වෙනස්කම් රැකගෙන ඉතිරි වෙනස පැහැදිලි කරයි."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Dijalektika otkriva pretpostavke obe strane. Dobra sinteza čuva nijanse, a ipak dolazi do jasnog zaključka. Tvrdnju treba ograničiti jer su dokazi pomešani. Pobijanje odgovara na najsnažniju verziju suprotnog argumenta.",
      "reading": "ඩ්ඉය්අල්එක්ට්ඉක්අ ඔට්ක්ර්ඉව්අ ප්ර්එට්ප්ඔස්ට්අව්ක්එ ඔබ්එ ස්ට්ර්අන්එ. ඩ්ඔබ්ර්අ ස්ඉන්ට්එස්අ ච්උව්අ න්ඉය්අන්ස්එ, අ ඉප්අක් ඩ්ඔල්අස්ඉ ඩ්ඔ ය්අස්න්ඔග් ස්අක්ල්ය්උච්ක්අ. ට්ව්ර්ඩ්න්ය්උ ට්ර්එබ්අ ඔග්ර්අන්ඉච්ඉට්ඉ ය්එර් ස්උ ඩ්ඔක්අස්ඉ ප්ඔම්එෂ්අන්ඉ. ප්ඔබ්ඉය්අන්ය්එ ඔඩ්ග්ඔව්අර්අ න්අ න්අය්ස්න්අෂ්න්ඉය්උ ව්එර්ස්ඉය්උ ස්උප්ර්ඔට්න්ඔග් අර්ග්උම්එන්ට්අ.",
      "options": [
        "විරුද්ධ අදහස් අතර විමර්ශනය දෙපාර්ශ්වයේම උපකල්පන හෙළි කරයි. හොඳ සංශ්ලේෂණයක් සූක්ෂ්ම වෙනස්කම් රැකගෙන පැහැදිලි නිගමනයකට පැමිණේ.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "එක් අර්ථකථනයක් පමණක් සැමවිටම නිවැරදිය."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji pojam je ključan za ovu lekciju?",
        "options": [
          "dijalektika",
          "sinteza",
          "ograda"
        ],
        "answer": 0,
        "explanation": "dijalektika je ključni pojam."
      },
      {
        "prompt": "Izaberite još jedan važan stručni izraz.",
        "options": [
          "ustupak",
          "pobijanje",
          "povezanost"
        ],
        "answer": 1,
        "explanation": "pobijanje je važan stručni izraz."
      },
      {
        "prompt": "සංකීර්ණ අදහසක් නිවැරදිව ඇගයීමට හොඳම ක්‍රමය කුමක්ද?",
        "options": [
          "Osloniti se samo na rečnik",
          "Zanemariti alternativna tumačenja",
          "Razmotriti kontekst, dokaze i nameru govornika"
        ],
        "answer": 2,
        "explanation": "සන්දර්භය, සාක්ෂි සහ අරමුණ එකට සලකා බලන්න."
      },
      {
        "prompt": "අවිනිශ්චිතතාව ප්‍රකාශ කළ යුත්තේ කෙසේද?",
        "options": [
          "Precizno ograničiti tvrdnju",
          "Predstaviti pretpostavku kao činjenicu",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 0,
        "explanation": "නිශ්චිත සීමා දැක්වීම C2 මට්ටමේ වැදගත් කුසලතාවකි."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l20",
    "unit": "C2 · Završni projekat C2: nijansiran stav u uslovima neizvesnosti",
    "title": "C2 · 20 · Završni projekat C2: nijansiran stav u uslovima neizvesnosti",
    "objective": "Iznesite precizan stav sa jasno navedenim ograničenjima na osnovu neizvesnih dokaza.",
    "vocabulary": [
      {
        "word": "uslovljen",
        "reading": "උස්ල්ඔව්ල්ය්එන්",
        "meaning": "කොන්දේසි මත රඳා පවතින",
        "example": "Zaključak je privremen i zavisi od dodatnih dokaza.",
        "translation": "නිගමනය තාවකාලික වන අතර තවත් සාක්ෂි මත රඳා පවතී."
      },
      {
        "word": "privremen",
        "reading": "ප්ර්ඉව්ර්එම්එන්",
        "meaning": "තාවකාලික",
        "example": "Nezavisni izvori potvrđuju glavni nalaz.",
        "translation": "ස්වාධීන මූලාශ්‍ර ප්‍රධාන සොයාගැනීම තහවුරු කරයි."
      },
      {
        "word": "ograničen",
        "reading": "ඔග්ර්අන්ඉච්එන්",
        "meaning": "සීමා දක්වා ඇති",
        "example": "Kontrafaktualno poređenje razjašnjava šta je intervencija promenila.",
        "translation": "විකල්ප තත්ත්වයක් සමඟ සැසඳීමෙන් මැදිහත්වීම වෙනස් කළ දේ පැහැදිලි වේ."
      },
      {
        "word": "potkrepiti",
        "reading": "ප්ඔට්ක්ර්එප්ඉට්ඉ",
        "meaning": "තවත් සාක්ෂිවලින් තහවුරු කිරීම",
        "example": "Konačna procena priznaje kompromise, a da ne preuveličava sigurnost.",
        "translation": "අවසන් විනිශ්චය විශ්වාස මට්ටම අතිශයෝක්තියෙන් නොදක්වා තේරීම් අතර හුවමාරු පිළිගනී."
      },
      {
        "word": "kontrafaktualan",
        "reading": "ක්ඔන්ට්ර්අෆ්අක්ට්උඅල්අන්",
        "meaning": "සිදු නොවූ විකල්ප තත්ත්වය",
        "example": "U završnoj proceni, izraz „kontrafaktualan“ pomaže da se precizira predmet analize.",
        "translation": "මෙම අවසාන ඇගයීම තුළ “kontrafaktualan” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "kompromis",
        "reading": "ක්ඔම්ප්ර්ඔම්ඉස්",
        "meaning": "එකක් වෙනුවට අනෙකක් තෝරාගැනීම",
        "example": "Bez jasnog objašnjenja izraza „kompromis“, čitalac može pogrešno razumeti argument.",
        "translation": "“kompromis” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "sinteza",
        "reading": "ස්ඉන්ට්එස්අ",
        "meaning": "සංශ්ලේෂණය",
        "example": "Primer pokazuje kako „sinteza“ menja tumačenje u okviru teme: završnoj proceni.",
        "translation": "මෙම උදාහරණය අවසාන ඇගයීම සන්දර්භය තුළ “sinteza” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "prosuđivanje",
        "reading": "ප්ර්ඔස්උජ්ඉව්අන්ය්එ",
        "meaning": "විචාරශීලී තීරණය",
        "example": "Istraživač je izdvojio „prosuđivanje“ kao važan element za poređenje različitih stavova.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “prosuđivanje” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Razlikujte značenje, nameru i dokaz. U stručnom diskursu pažljivo kvalifikujte tvrdnje, povežite suprotstavljene perspektive i prilagodite registar publici.",
    "examples": [
      {
        "text": "Zaključak je privremen i zavisi od dodatnih dokaza.",
        "reading": "ස්අක්ල්ය්උච්අක් ය්එ ප්ර්ඉව්ර්එම්එන් ඉ ස්අව්ඉස්ඉ ඔඩ් ඩ්ඔඩ්අට්න්ඉහ් ඩ්ඔක්අස්අ.",
        "meaning": "නිගමනය තාවකාලික වන අතර තවත් සාක්ෂි මත රඳා පවතී."
      },
      {
        "text": "Nezavisni izvori potvrđuju glavni nalaz.",
        "reading": "න්එස්අව්ඉස්න්ඉ ඉස්ව්ඔර්ඉ ප්ඔට්ව්ර්ජ්උය්උ ග්ල්අව්න්ඉ න්අල්අස්.",
        "meaning": "ස්වාධීන මූලාශ්‍ර ප්‍රධාන සොයාගැනීම තහවුරු කරයි."
      },
      {
        "text": "Kontrafaktualno poređenje razjašnjava šta je intervencija promenila.",
        "reading": "ක්ඔන්ට්ර්අෆ්අක්ට්උඅල්න්ඔ ප්ඔර්එජ්එන්ය්එ ර්අස්ය්අෂ්න්ය්අව්අ ෂ්ට්අ ය්එ ඉන්ට්එර්ව්එන්ට්ස්ඉය්අ ප්ර්ඔම්එන්ඉල්අ.",
        "meaning": "විකල්ප තත්ත්වයක් සමඟ සැසඳීමෙන් මැදිහත්වීම වෙනස් කළ දේ පැහැදිලි වේ."
      },
      {
        "text": "Konačna procena priznaje kompromise, a da ne preuveličava sigurnost.",
        "reading": "ක්ඔන්අච්න්අ ප්ර්ඔට්ස්එන්අ ප්ර්ඉස්න්අය්එ ක්ඔම්ප්ර්ඔම්ඉස්එ, අ ඩ්අ න්එ ප්ර්එඋව්එල්ඉච්අව්අ ස්ඉග්උර්න්ඔස්ට්.",
        "meaning": "අවසන් විනිශ්චය විශ්වාස මට්ටම අතිශයෝක්තියෙන් නොදක්වා තේරීම් අතර හුවමාරු පිළිගනී."
      }
    ],
    "dialogue": [
      {
        "text": "Koliko ste sigurni u svoj zaključak?",
        "reading": "ක්ඔල්ඉක්ඔ ස්ත්එ ස්ඉග්උර්න්ඉ උ ස්ව්ඔය් ස්අක්ල්ය්උච්අක්?",
        "meaning": "ඔබේ නිගමනය පිළිබඳ කොපමණ විශ්වාසයක් තිබේද?"
      },
      {
        "text": "On je privremen i zavisi od sledećeg skupa podataka.",
        "reading": "ඔන් ය්එ ප්ර්ඉව්ර්එම්එන් ඉ ස්අව්ඉස්ඉ ඔද් ස්ල්එද්එච්එග් ස්ක්උප්අ ප්ඔද්අත්අක්අ.",
        "meaning": "එය තාවකාලික වන අතර ඊළඟ දත්ත කට්ටලය මත රඳා පවතී."
      },
      {
        "text": "Šta bi ojačalo tvrdnju?",
        "reading": "ෂ්ත්අ බ්ඉ ඔය්අච්අල්ඔ ත්ව්ර්ද්න්ය්උ?",
        "meaning": "ප්‍රකාශය වඩා ශක්තිමත් කරන්නේ කුමක්ද?"
      },
      {
        "text": "Nezavisni dokazi mogu je potkrepiti, a kontrafaktualna analiza proverava kompromis.",
        "reading": "න්එස්අව්ඉස්න්ඉ ද්ඔක්අස්ඉ ම්ඔග්උ ය්එ ප්ඔත්ක්ර්එප්ඉත්ඉ, අ ක්ඔන්ත්ර්අෆ්අක්ත්උඅල්න්අ අන්අල්ඉස්අ ප්ර්ඔව්එර්අව්අ ක්ඔම්ප්ර්ඔම්ඉස්.",
        "meaning": "ස්වාධීන සාක්ෂි එය තහවුරු කළ හැකි අතර විකල්ප තත්ත්ව විශ්ලේෂණය තේරීම් අතර හුවමාරුව පරීක්ෂා කරයි."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Zaključak je privremen i zavisi od dodatnih dokaza. Nezavisni izvori potvrđuju glavni nalaz. Kontrafaktualno poređenje razjašnjava šta je intervencija promenila. Konačna procena priznaje kompromise, a da ne preuveličava sigurnost.",
      "reading": "ස්අක්ල්ය්උච්අක් ය්එ ප්ර්ඉව්ර්එම්එන් ඉ ස්අව්ඉස්ඉ ඔඩ් ඩ්ඔඩ්අට්න්ඉහ් ඩ්ඔක්අස්අ. න්එස්අව්ඉස්න්ඉ ඉස්ව්ඔර්ඉ ප්ඔට්ව්ර්ජ්උය්උ ග්ල්අව්න්ඉ න්අල්අස්. ක්ඔන්ට්ර්අෆ්අක්ට්උඅල්න්ඔ ප්ඔර්එජ්එන්ය්එ ර්අස්ය්අෂ්න්ය්අව්අ ෂ්ට්අ ය්එ ඉන්ට්එර්ව්එන්ට්ස්ඉය්අ ප්ර්ඔම්එන්ඉල්අ. ක්ඔන්අච්න්අ ප්ර්ඔට්ස්එන්අ ප්ර්ඉස්න්අය්එ ක්ඔම්ප්ර්ඔම්ඉස්එ, අ ඩ්අ න්එ ප්ර්එඋව්එල්ඉච්අව්අ ස්ඉග්උර්න්ඔස්ට්.",
      "options": [
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "නිගමනය තාවකාලික වන අතර තවත් සාක්ෂි මත රඳා පවතී. ස්වාධීන මූලාශ්‍ර ප්‍රධාන සොයාගැනීම තහවුරු කරයි.",
        "එක් අර්ථකථනයක් පමණක් සැමවිටම නිවැරදිය."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji pojam je ključan za ovu lekciju?",
        "options": [
          "privremen",
          "uslovljen",
          "ograničen"
        ],
        "answer": 1,
        "explanation": "uslovljen je ključni pojam."
      },
      {
        "prompt": "Izaberite još jedan važan stručni izraz.",
        "options": [
          "potkrepiti",
          "kompromis",
          "kontrafaktualan"
        ],
        "answer": 2,
        "explanation": "kontrafaktualan je važan stručni izraz."
      },
      {
        "prompt": "සංකීර්ණ අදහසක් නිවැරදිව ඇගයීමට හොඳම ක්‍රමය කුමක්ද?",
        "options": [
          "Razmotriti kontekst, dokaze i nameru govornika",
          "Osloniti se samo na rečnik",
          "Zanemariti alternativna tumačenja"
        ],
        "answer": 0,
        "explanation": "සන්දර්භය, සාක්ෂි සහ අරමුණ එකට සලකා බලන්න."
      },
      {
        "prompt": "අවිනිශ්චිතතාව ප්‍රකාශ කළ යුත්තේ කෙසේද?",
        "options": [
          "Predstaviti pretpostavku kao činjenicu",
          "Precizno ograničiti tvrdnju",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "නිශ්චිත සීමා දැක්වීම C2 මට්ටමේ වැදගත් කුසලතාවකි."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l21",
    "unit": "C2 · Napredna korpusna lingvistika i konkordancije",
    "title": "C2 · 21 · Napredna korpusna lingvistika i konkordancije",
    "objective": "Analizirajte jezičke obrasce pomoću korpusa i konkordancija.",
    "vocabulary": [
      {
        "word": "korpus",
        "reading": "ක්ඔර්පුස්",
        "meaning": "භාෂා දත්ත සමුදාය",
        "example": "Korpus obuhvata različite registre i žanrove.",
        "translation": "භාෂා දත්ත සමුදාය විවිධ භාෂා රෙජිස්ටර් හා ප්‍රභේද ආවරණය කරයි."
      },
      {
        "word": "konkordancija",
        "reading": "කොන්කොර්දාන්ට්සියා",
        "meaning": "සන්දර්භයේ පද ලැයිස්තුව",
        "example": "Konkordancija prikazuje reč u neposrednom kontekstu.",
        "translation": "සන්දර්භ ලැයිස්තුවක් වචනය ආසන්න සන්දර්භය තුළ පෙන්වයි."
      },
      {
        "word": "Česta kolokacija povezuje pridev sa određenom imenicom.",
        "reading": "කොලොකාට්සියා",
        "meaning": "නිතර යෙදෙන සහපද භාවිතයක් විශේෂණයක් නිශ්චිත නාම පදයක් සමඟ සම්බන්ධ කරයි.",
        "example": "Učestalost sama po sebi ne dokazuje značaj.",
        "translation": "සංඛ්‍යාතය පමණක් වැදගත්කම සනාථ නොකරයි."
      },
      {
        "word": "Frekvencija pokazuje koliko se puta jedinica pojavljuje u korpusu.",
        "reading": "ෆ්‍රෙක්වෙන්ට්සියා",
        "meaning": "සංඛ්‍යාතය මඟින් ඒකකයක් දත්ත සමුදායේ කොපමණ වාරයක් පෙනී සිටිනවාදැයි පෙන්වයි.",
        "example": "Rezultate treba tumačiti prema sastavu uzorka.",
        "translation": "ප්‍රතිඵල නියැදියේ සංයුතිය අනුව අර්ථකථනය කළ යුතුය."
      },
      {
        "word": "okvir uzorkovanja",
        "reading": "උසොරක්",
        "meaning": "නියැදි රාමුව",
        "example": "Okvir uzorkovanja određuje koje jedinice mogu ući u istraživanje.",
        "translation": "නියැදි රාමුව පර්යේෂණයට ඇතුළත් කළ හැකි ඒකක තීරණය කරයි."
      },
      {
        "word": "metapodaci",
        "reading": "මෙටාපොදාට්සි",
        "meaning": "පාරදත්ත",
        "example": "Autori objašnjavaju šta podrazumevaju pod pojmom „metapodaci“.",
        "translation": "කතුවරු “පාරදත්ත” යන සංකල්පයෙන් අදහස් කරන්නේ කුමක්දැයි පැහැදිලි කරති."
      },
      {
        "word": "anotacija",
        "reading": "අනොතාට්සියා",
        "meaning": "සටහන් සලකුණු කිරීම",
        "example": "Razumevanje izraza „anotacija“ pomaže u tumačenju rezultata.",
        "translation": "“සටහන් සලකුණු කිරීම” තේරුම් ගැනීම ප්‍රතිඵල අර්ථකථනයට උපකාරී වේ."
      },
      {
        "word": "reprezentativnost",
        "reading": "රෙප්‍රෙසෙන්තාතිව්නොස්ට්",
        "meaning": "නියෝජනීය බව",
        "example": "U završnom izveštaju pojam „reprezentativnost“ treba upotrebiti dosledno.",
        "translation": "අවසාන වාර්තාවේ “නියෝජනීය බව” යන සංකල්පය එකම අර්ථයෙන් භාවිත කළ යුතුය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U stručnom diskursu razlikujte podatke, tumačenje i procenu. Tvrdnje ograničite prema dokazima, jasno označite perspektivu i povežite argumente bez gubitka nijansi.",
    "examples": [
      {
        "text": "Korpus obuhvata različite registre i žanrove.",
        "reading": "කොර්පුස් ඔබුහ්වාතා රාස්ලිචිතේ රෙගිස්ත්‍රේ ඉ ෂානරොවේ.",
        "meaning": "භාෂා දත්ත සමුදාය විවිධ භාෂා රෙජිස්ටර් හා ප්‍රභේද ආවරණය කරයි."
      },
      {
        "text": "Konkordancija prikazuje reč u neposrednom kontekstu.",
        "reading": "කොන්කොර්දාන්ට්සියා ප්‍රිකාසුයේ රෙච් උ නෙපොස්‍රෙද්නොම් කොන්ටෙක්ස්තු.",
        "meaning": "සන්දර්භ ලැයිස්තුවක් වචනය ආසන්න සන්දර්භය තුළ පෙන්වයි."
      },
      {
        "text": "Učestalost sama po sebi ne dokazuje značaj.",
        "reading": "උචෙස්තාලොස්ට් සාමා පො සෙබි නේ දොකසුයේ ස්නාචායි.",
        "meaning": "සංඛ්‍යාතය පමණක් වැදගත්කම සනාථ නොකරයි."
      },
      {
        "text": "Rezultate treba tumačiti prema sastavu uzorka.",
        "reading": "රෙසුල්තාතේ ත්‍රෙබා තුමාචිති ප්‍රෙමා සාස්තාවු උසොර්කා.",
        "meaning": "ප්‍රතිඵල නියැදියේ සංයුතිය අනුව අර්ථකථනය කළ යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Da li je korpus reprezentativan?",
        "reading": "ඩා ලි යේ කොර්පුස් රෙප්‍රෙසෙන්තාතිවන්?",
        "meaning": "දත්ත සමුදාය නියෝජනීයද?"
      },
      {
        "text": "Zavisi od ciljne populacije.",
        "reading": "සාවිසි ඔද් ත්සිල්ය්නේ පොපුලාට්සියේ.",
        "meaning": "එය ඉලක්ක ජනගහනය මත රඳා පවතී."
      },
      {
        "text": "Možemo li uporediti registre?",
        "reading": "මොෂෙමො ලි උපොරෙදිති රෙගිස්ත්‍රේ?",
        "meaning": "අපට භාෂා රෙජිස්ටර් සසඳන්න පුළුවන්ද?"
      },
      {
        "text": "Da, uz kontrolu metapodataka.",
        "reading": "ඩා, උස් කොන්ත්‍රොලු මෙටාපොදාතාකා.",
        "meaning": "ඔව්, පාරදත්ත පාලනය කරමින්."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte i izaberite najpreciznije tumačenje.",
      "audio": "Korpus obuhvata različite registre i žanrove. Konkordancija prikazuje reč u neposrednom kontekstu. Učestalost sama po sebi ne dokazuje značaj. Rezultate treba tumačiti prema sastavu uzorka.",
      "reading": "කොර්පුස් ඔබුහ්වාතා රාස්ලිචිතේ රෙගිස්ත්‍රේ ඉ ෂානරොවේ. කොන්කොර්දාන්ට්සියා ප්‍රිකාසුයේ රෙච් උ නෙපොස්‍රෙද්නොම් කොන්ටෙක්ස්තු. උචෙස්තාලොස්ට් සාමා පො සෙබි නේ දොකසුයේ ස්නාචායි. රෙසුල්තාතේ ත්‍රෙබා තුමාචිති ප්‍රෙමා සාස්තාවු උසොර්කා.",
      "options": [
        "Kontekst i dokazi nisu važni.",
        "Jedno tumačenje je uvek jedino moguće.",
        "භාෂා දත්ත සමුදාය විවිධ භාෂා රෙජිස්ටර් හා ප්‍රභේද ආවරණය කරයි. සන්දර්භ ලැයිස්තුවක් වචනය ආසන්න සන්දර්භය තුළ පෙන්වයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji stručni izraz najbolje opisuje temu ove lekcije?",
        "options": [
          "frekvencija",
          "anotacija",
          "korpus"
        ],
        "answer": 2,
        "explanation": "korpus je ključni izraz ove teme."
      },
      {
        "prompt": "Izaberite pojam koji dopunjuje glavni izraz.",
        "options": [
          "metapodaci",
          "kolokacija",
          "reprezentativnost"
        ],
        "answer": 0,
        "explanation": "metapodaci je važan povezani pojam."
      },
      {
        "prompt": "Šta je najvažnije pri tumačenju složenih podataka?",
        "options": [
          "Zanemariti alternativna objašnjenja",
          "Razmotriti kontekst i ograničenja",
          "Pretpostavku predstaviti kao činjenicu"
        ],
        "answer": 1,
        "explanation": "Kontekst i ograničenja sprečavaju preterane zaključke."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nedostatak dokaza",
          "Ukloniti sve ograde",
          "Precizno navesti stepen sigurnosti"
        ],
        "answer": 2,
        "explanation": "Precizno ograđivanje povećava pouzdanost argumenta."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l22",
    "unit": "C2 · Diskursni markeri i informacijska struktura",
    "title": "C2 · 22 · Diskursni markeri i informacijska struktura",
    "objective": "Razlikujte temu, fokus i funkciju diskursnih markera.",
    "vocabulary": [
      {
        "word": "tematizacija",
        "reading": "තෙමාතිසාට්සියා",
        "meaning": "මාතෘකාව ඉදිරිපත් කිරීම",
        "example": "Tematizacija stavlja poznatu informaciju na početak iskaza.",
        "translation": "මාතෘකාකරණය දන්නා තොරතුරු ප්‍රකාශයේ මුලට ගෙන එයි."
      },
      {
        "word": "fokus",
        "reading": "ෆොකුස්",
        "meaning": "අවධානයේ කේන්ද්‍රය",
        "example": "Upravo taj podatak menja fokus rasprave.",
        "translation": "එම දත්තයම සාකච්ඡාවේ අවධානය වෙනස් කරයි."
      },
      {
        "word": "topikalizacija",
        "reading": "තොපිකාලිසාට්සියා",
        "meaning": "මාතෘකාකරණය",
        "example": "Marker povezuje iskaz sa širim diskursom.",
        "translation": "සලකුණ ප්‍රකාශය පුළුල් සංවාදයට සම්බන්ධ කරයි."
      },
      {
        "word": "rema",
        "reading": "රෙමාත්ස්කි",
        "meaning": "නව තොරතුරු කොටස",
        "example": "Rema donosi novu informaciju o već uvedenoj temi.",
        "translation": "රීමා කොටස දැනටමත් හඳුන්වා දුන් මාතෘකාව පිළිබඳ නව තොරතුරු ගෙන එයි."
      },
      {
        "word": "kohezija",
        "reading": "කොහේසියා",
        "meaning": "පෙළ සම්බන්ධතාව",
        "example": "U analizi se izraz „kohezija“ koristi kao precizan stručni pojam.",
        "translation": "විශ්ලේෂණයේදී “පෙළ සම්බන්ධතාව” යන සංකල්පය නිශ්චිත විෂයමය පදයක් ලෙස භාවිත කරයි."
      },
      {
        "word": "koherencija",
        "reading": "කොහෙරෙන්ට්සියා",
        "meaning": "අර්ථමය එකමුතුව",
        "example": "Autori objašnjavaju šta podrazumevaju pod pojmom „koherencija“.",
        "translation": "කතුවරු “අර්ථමය එකමුතුව” යන සංකල්පයෙන් අදහස් කරන්නේ කුමක්දැයි පැහැදිලි කරති."
      },
      {
        "word": "diskursni marker",
        "reading": "ඩිස්කුර්ස්නි මාකර්",
        "meaning": "සංවාද සලකුණ",
        "example": "Razumevanje izraza „diskursni marker“ pomaže u tumačenju rezultata.",
        "translation": "“සංවාද සලකුණ” තේරුම් ගැනීම ප්‍රතිඵල අර්ථකථනයට උපකාරී වේ."
      },
      {
        "word": "presupozicija",
        "reading": "ප්‍රෙසූපොසිට්සියා",
        "meaning": "පූර්ව උපකල්පනය",
        "example": "U završnom izveštaju pojam „presupozicija“ treba upotrebiti dosledno.",
        "translation": "අවසාන වාර්තාවේ “පූර්ව උපකල්පනය” යන සංකල්පය එකම අර්ථයෙන් භාවිත කළ යුතුය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U stručnom diskursu razlikujte podatke, tumačenje i procenu. Tvrdnje ograničite prema dokazima, jasno označite perspektivu i povežite argumente bez gubitka nijansi.",
    "examples": [
      {
        "text": "Međutim, zaključak ne sledi iz prethodne premise.",
        "reading": "මෙජුතිම්, සාක්ල්යුචාක් නේ ස්ලේදි ඉස් ප්‍රෙත්හොද්නේ ප්‍රෙමිසේ.",
        "meaning": "කෙසේවෙතත්, නිගමනය පෙර පූර්වකල්පනයෙන් අනුගමනය නොවේ."
      },
      {
        "text": "Upravo taj podatak menja fokus rasprave.",
        "reading": "උප්‍රාවො තායි පොදතාක් මෙන්යා ෆොකුස් රාස්ප්‍රාවේ.",
        "meaning": "එම දත්තයම සාකච්ඡාවේ අවධානය වෙනස් කරයි."
      },
      {
        "text": "Marker povezuje iskaz sa širim diskursom.",
        "reading": "මාකර් පොවෙසුයේ ඉස්කාස් සා ෂිරිම් ඩිස්කුර්සොම්.",
        "meaning": "සලකුණ ප්‍රකාශය පුළුල් සංවාදයට සම්බන්ධ කරයි."
      },
      {
        "text": "Presupozicija ostaje neizrečena, ali aktivna.",
        "reading": "ප්‍රෙසූපොසිට්සියා ඔස්තායේ නෙයිස්‍රෙචෙනා, අලි අක්තිව්නා.",
        "meaning": "පූර්ව උපකල්පනය නොකියා තිබුණත් ක්‍රියාත්මකව පවතී."
      }
    ],
    "dialogue": [
      {
        "text": "Zašto počinjete sa „međutim“?",
        "reading": "සාෂ්තො පොචිංයෙතේ සා මෙජුතිම්?",
        "meaning": "ඔබ “කෙසේවෙතත්” යන්නෙන් ආරම්භ කරන්නේ ඇයි?"
      },
      {
        "text": "Želim da označim kontrast.",
        "reading": "ෂෙලිම් දා ඔස්නාචිම් කොන්ත්‍රාස්ත්.",
        "meaning": "විරුද්ධතාව සලකුණු කිරීමට මට අවශ්‍යයි."
      },
      {
        "text": "Šta je ovde u fokusu?",
        "reading": "ෂ්තා යේ ඔව්දේ උ ෆොකුසු?",
        "meaning": "මෙහි අවධානයේ කේන්ද්‍රය කුමක්ද?"
      },
      {
        "text": "Novi dokaz, a ne stara pretpostavka.",
        "reading": "නොවි දොකාස්, ආ නේ ස්තාරා ප්‍රෙත්පොස්තාව්කා.",
        "meaning": "පැරණි උපකල්පනය නොව නව සාක්ෂියයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte i izaberite najpreciznije tumačenje.",
      "audio": "Međutim, zaključak ne sledi iz prethodne premise. Upravo taj podatak menja fokus rasprave. Marker povezuje iskaz sa širim diskursom. Presupozicija ostaje neizrečena, ali aktivna.",
      "reading": "මෙජුතිම්, සාක්ල්යුචාක් නේ ස්ලේදි ඉස් ප්‍රෙත්හොද්නේ ප්‍රෙමිසේ. උප්‍රාවො තායි පොදතාක් මෙන්යා ෆොකුස් රාස්ප්‍රාවේ. මාකර් පොවෙසුයේ ඉස්කාස් සා ෂිරිම් ඩිස්කුර්සොම්. ප්‍රෙසූපොසිට්සියා ඔස්තායේ නෙයිස්‍රෙචෙනා, අලි අක්තිව්නා.",
      "options": [
        "කෙසේවෙතත්, නිගමනය පෙර පූර්වකල්පනයෙන් අනුගමනය නොවේ. එම දත්තයම සාකච්ඡාවේ අවධානය වෙනස් කරයි.",
        "Kontekst i dokazi nisu važni.",
        "Jedno tumačenje je uvek jedino moguće."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji stručni izraz najbolje opisuje temu ove lekcije?",
        "options": [
          "tematizacija",
          "rematski",
          "diskursni marker"
        ],
        "answer": 0,
        "explanation": "tematizacija je ključni izraz ove teme."
      },
      {
        "prompt": "Izaberite pojam koji dopunjuje glavni izraz.",
        "options": [
          "topikalizacija",
          "koherencija",
          "presupozicija"
        ],
        "answer": 1,
        "explanation": "koherencija je važan povezani pojam."
      },
      {
        "prompt": "Šta je najvažnije pri tumačenju složenih podataka?",
        "options": [
          "Zanemariti alternativna objašnjenja",
          "Pretpostavku predstaviti kao činjenicu",
          "Razmotriti kontekst i ograničenja"
        ],
        "answer": 2,
        "explanation": "Kontekst i ograničenja sprečavaju preterane zaključke."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Precizno navesti stepen sigurnosti",
          "Sakriti nedostatak dokaza",
          "Ukloniti sve ograde"
        ],
        "answer": 0,
        "explanation": "Precizno ograđivanje povećava pouzdanost argumenta."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l23",
    "unit": "C2 · Fonološke varijacije i prozodija",
    "title": "C2 · 23 · Fonološke varijacije i prozodija",
    "objective": "Objasnite kako akcenat, ritam i intonacija menjaju značenje.",
    "vocabulary": [
      {
        "word": "Prozodija obuhvata ritam, naglasak i intonaciju govora.",
        "reading": "ප්‍රොසොදියා",
        "meaning": "ප්‍රොසෝඩියාව කථනයේ රිද්මය, අවධාරණය සහ ස්වර නැගීම ඇතුළත් කරයි.",
        "example": "Intonacija može signalizirati rezervu bez eksplicitnih reči.",
        "translation": "වචන පැහැදිලිව නොකියා ස්වරය සැකය පෙන්විය හැක."
      },
      {
        "word": "Intonacija može razlikovati pitanje od tvrdnje.",
        "reading": "ඉන්ටොනාට්සියා",
        "meaning": "ස්වර නැගීම හා බැසීම ප්‍රශ්නයක් සහ ප්‍රකාශයක් අතර වෙනස පෙන්විය හැක.",
        "example": "Akcenat razlikuje informacijski fokus.",
        "translation": "උච්චාරණ බලය තොරතුරු අවධානය වෙනස් කරයි."
      },
      {
        "word": "akcenatski obrazac",
        "reading": "අක්චෙනාත්ස්කි",
        "meaning": "උච්චාරණ බල රටාව",
        "example": "Akcenatski obrazac određuje koji slog nosi naglasak.",
        "translation": "උච්චාරණ බල රටාවෙන් අවධාරණය ලැබෙන අක්ෂර ඛණ්ඩය තීරණය වේ."
      },
      {
        "word": "Kvantitet razlikuje kratke i duge vokale u jeziku.",
        "reading": "ක්වාන්තිතෙත්",
        "meaning": "භාෂාවේ කෙටි හා දිගු ස්වර අතර වෙනස ශබ්ද දිග මඟින් පෙන්වයි.",
        "example": "Fonotaktika ograničava moguće glasovne nizove.",
        "translation": "ශබ්ද සංයෝජන නීති හැකි ශබ්ද අනුපිළිවෙළ සීමා කරයි."
      },
      {
        "word": "redukcija",
        "reading": "රෙදුක්ට්සියා",
        "meaning": "ශබ්ද කෙටිවීම",
        "example": "U analizi se izraz „redukcija“ koristi kao precizan stručni pojam.",
        "translation": "විශ්ලේෂණයේදී “ශබ්ද කෙටිවීම” යන සංකල්පය නිශ්චිත විෂයමය පදයක් ලෙස භාවිත කරයි."
      },
      {
        "word": "alofon",
        "reading": "අලොෆොන්",
        "meaning": "ශබ්ද ප්‍රභේදය",
        "example": "Autori objašnjavaju šta podrazumevaju pod pojmom „alofon“.",
        "translation": "කතුවරු “ශබ්ද ප්‍රභේදය” යන සංකල්පයෙන් අදහස් කරන්නේ කුමක්දැයි පැහැදිලි කරති."
      },
      {
        "word": "fonotaktika",
        "reading": "ෆොනොතාක්තිකා",
        "meaning": "ශබ්ද සංයෝජන නීති",
        "example": "Razumevanje izraza „fonotaktika“ pomaže u tumačenju rezultata.",
        "translation": "“ශබ්ද සංයෝජන නීති” තේරුම් ගැනීම ප්‍රතිඵල අර්ථකථනයට උපකාරී වේ."
      },
      {
        "word": "ritmički",
        "reading": "රිත්මිච්කි",
        "meaning": "රිද්මයට අදාළ",
        "example": "U završnom izveštaju pojam „ritmički“ treba upotrebiti dosledno.",
        "translation": "අවසාන වාර්තාවේ “රිද්මයට අදාළ” යන සංකල්පය එකම අර්ථයෙන් භාවිත කළ යුතුය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U stručnom diskursu razlikujte podatke, tumačenje i procenu. Tvrdnje ograničite prema dokazima, jasno označite perspektivu i povežite argumente bez gubitka nijansi.",
    "examples": [
      {
        "text": "Intonacija može signalizirati rezervu bez eksplicitnih reči.",
        "reading": "ඉන්ටොනාට්සියා මොෂෙ සිග්නාලිසිරාති රෙසර්වු බෙස් එක්ස්ප්ලිට්සිත්නිහ් රෙචි.",
        "meaning": "වචන පැහැදිලිව නොකියා ස්වරය සැකය පෙන්විය හැක."
      },
      {
        "text": "Akcenat razlikuje informacijski fokus.",
        "reading": "අක්චෙනාත් රාස්ලිකුයේ ඉන්ෆොර්මාට්සිඔනි ෆොකුස්.",
        "meaning": "උච්චාරණ බලය තොරතුරු අවධානය වෙනස් කරයි."
      },
      {
        "text": "Govorni ritam zavisi od jezika i registra.",
        "reading": "ගොවොර්නි රිත්ම් සාවිසි ඔද් යෙසිකා ඉ රෙගිස්ත්‍රා.",
        "meaning": "කථන රිද්මය භාෂාව හා රෙජිස්ටර් අනුව වෙනස් වේ."
      },
      {
        "text": "Fonotaktika ograničava moguće glasovne nizove.",
        "reading": "ෆොනොතාක්තිකා ඔග්‍රානිචාවා මොගුචේ ග්ලාසොව්නේ නිසොවේ.",
        "meaning": "ශබ්ද සංයෝජන නීති හැකි ශබ්ද අනුපිළිවෙළ සීමා කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Da li je razlika samo u akcentu?",
        "reading": "ඩා ලි යේ රාස්ලිකා සාමො උ අක්චෙන්තු?",
        "meaning": "වෙනස උච්චාරණ බලයේ පමණක්ද?"
      },
      {
        "text": "Ne, menja se i intonacijski obrazac.",
        "reading": "නේ, මෙන්යා සේ ඉ ඉන්ටොනාට්සිය්ස්කි ඔබ්‍රාසාත්ස්.",
        "meaning": "නැහැ, ස්වර රටාවත් වෙනස් වෙනවා."
      },
      {
        "text": "Možete li ponoviti sporije?",
        "reading": "මොෂෙතේ ලි පොනොවිති ස්පොරියේ?",
        "meaning": "තව ටිකක් හෙමින් නැවත කියන්න පුළුවන්ද?"
      },
      {
        "text": "Naravno, obratite pažnju na završetak.",
        "reading": "නාරාව්නො, ඔබ්‍රාතිතේ පාෂ්න්යු නා සාව්‍ර්ෂෙතාක්.",
        "meaning": "ඇත්තෙන්ම, අවසානයට අවධානය දෙන්න."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte i izaberite najpreciznije tumačenje.",
      "audio": "Intonacija može signalizirati rezervu bez eksplicitnih reči. Akcenat razlikuje informacijski fokus. Govorni ritam zavisi od jezika i registra. Fonotaktika ograničava moguće glasovne nizove.",
      "reading": "ඉන්ටොනාට්සියා මොෂෙ සිග්නාලිසිරාති රෙසර්වු බෙස් එක්ස්ප්ලිට්සිත්නිහ් රෙචි. අක්චෙනාත් රාස්ලිකුයේ ඉන්ෆොර්මාට්සිඔනි ෆොකුස්. ගොවොර්නි රිත්ම් සාවිසි ඔද් යෙසිකා ඉ රෙගිස්ත්‍රා. ෆොනොතාක්තිකා ඔග්‍රානිචාවා මොගුචේ ග්ලාසොව්නේ නිසොවේ.",
      "options": [
        "Kontekst i dokazi nisu važni.",
        "වචන පැහැදිලිව නොකියා ස්වරය සැකය පෙන්විය හැක. උච්චාරණ බලය තොරතුරු අවධානය වෙනස් කරයි.",
        "Jedno tumačenje je uvek jedino moguće."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji stručni izraz najbolje opisuje temu ove lekcije?",
        "options": [
          "kvantitet",
          "prozodija",
          "fonotaktika"
        ],
        "answer": 1,
        "explanation": "prozodija je ključni izraz ove teme."
      },
      {
        "prompt": "Izaberite pojam koji dopunjuje glavni izraz.",
        "options": [
          "akcenatski",
          "ritmički",
          "alofon"
        ],
        "answer": 2,
        "explanation": "alofon je važan povezani pojam."
      },
      {
        "prompt": "Šta je najvažnije pri tumačenju složenih podataka?",
        "options": [
          "Razmotriti kontekst i ograničenja",
          "Zanemariti alternativna objašnjenja",
          "Pretpostavku predstaviti kao činjenicu"
        ],
        "answer": 0,
        "explanation": "Kontekst i ograničenja sprečavaju preterane zaključke."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nedostatak dokaza",
          "Precizno navesti stepen sigurnosti",
          "Ukloniti sve ograde"
        ],
        "answer": 1,
        "explanation": "Precizno ograđivanje povećava pouzdanost argumenta."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l24",
    "unit": "C2 · Filozofija prevođenja i neprevodivost",
    "title": "C2 · 24 · Filozofija prevođenja i neprevodivost",
    "objective": "Procijenite šta se može preneti, a šta zahteva kulturno objašnjenje.",
    "vocabulary": [
      {
        "word": "neprevodivost",
        "reading": "නෙප්‍රෙවොදිවොස්ත්",
        "meaning": "සෘජුව පරිවර්තනය කළ නොහැකි බව යනු අර්ථය වෙනත් භාෂාවකට ගෙන යාමේ අපහසුතාවයි.",
        "example": "Doslovan prevod gubi kulturnu aluziju.",
        "translation": "වචනාර්ථ පරිවර්තනය සංස්කෘතික ඉඟිය අහිමි කරයි."
      },
      {
        "word": "ekvivalencija",
        "reading": "එක්විවාලෙන්ට්සියා",
        "meaning": "සමාන අර්ථ ගැළපීම",
        "example": "Prevodilac bira strategiju prema publici.",
        "translation": "පරිවර්තකයා පාඨකයා අනුව උපාය තෝරයි."
      },
      {
        "word": "domestikacija",
        "reading": "දොමෙස්තිකාට්සියා",
        "meaning": "දේශීය සංස්කෘතියට හැඩගැස්වීම",
        "example": "Domestikacija prilagođava kulturne elemente ciljnoj publici.",
        "translation": "දේශීය සංස්කෘතියට හැඩගැස්වීමෙන් සංස්කෘතික අංග ඉලක්ක පාඨකයන්ට ගැළපේ."
      },
      {
        "word": "otuđenje",
        "reading": "ඔතුජෙන්යේ",
        "meaning": "විදේශීය බව රැකීම",
        "example": "Kompenzacija nadoknađuje izgubljeni efekat.",
        "translation": "වෙනත් තැනක අර්ථ පිරවීමෙන් නැතිවූ බලපෑම පුරවයි."
      },
      {
        "word": "paratekst",
        "reading": "පාරාතෙක්ස්ත්",
        "meaning": "අමතර පාඨමය තොරතුරු",
        "example": "U analizi se izraz „paratekst“ koristi kao precizan stručni pojam.",
        "translation": "විශ්ලේෂණයේදී “අමතර පාඨමය තොරතුරු” යන සංකල්පය නිශ්චිත විෂයමය පදයක් ලෙස භාවිත කරයි."
      },
      {
        "word": "pragmatički",
        "reading": "ප්‍රග්මාතිච්කි",
        "meaning": "ප්‍රායෝගික අර්ථ සම්බන්ධ",
        "example": "Autori objašnjavaju šta podrazumevaju pod pojmom „pragmatički“.",
        "translation": "කතුවරු “ප්‍රායෝගික අර්ථ සම්බන්ධ” යන සංකල්පයෙන් අදහස් කරන්නේ කුමක්දැයි පැහැදිලි කරති."
      },
      {
        "word": "kulturni kod",
        "reading": "කුල්තුර්නි කොද්",
        "meaning": "සංස්කෘතික සංකේත පද්ධතිය",
        "example": "Razumevanje izraza „kulturni kod“ pomaže u tumačenju rezultata.",
        "translation": "“සංස්කෘතික සංකේත පද්ධතිය” තේරුම් ගැනීම ප්‍රතිඵල අර්ථකථනයට උපකාරී වේ."
      },
      {
        "word": "kompenzacija",
        "reading": "කොම්පෙන්සාට්සියා",
        "meaning": "වෙනත් තැනකින් අර්ථ පිරවීම",
        "example": "U završnom izveštaju pojam „kompenzacija“ treba upotrebiti dosledno.",
        "translation": "අවසාන වාර්තාවේ “වෙනත් තැනකින් අර්ථ පිරවීම” යන සංකල්පය එකම අර්ථයෙන් භාවිත කළ යුතුය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U stručnom diskursu razlikujte podatke, tumačenje i procenu. Tvrdnje ograničite prema dokazima, jasno označite perspektivu i povežite argumente bez gubitka nijansi.",
    "examples": [
      {
        "text": "Doslovan prevod gubi kulturnu aluziju.",
        "reading": "දොස්ලොවාන් ප්‍රෙවොද් ගුබි කුල්තුර්නු අලුසියු.",
        "meaning": "වචනාර්ථ පරිවර්තනය සංස්කෘතික ඉඟිය අහිමි කරයි."
      },
      {
        "text": "Prevodilac bira strategiju prema publici.",
        "reading": "ප්‍රෙවොදිලාත්ස් බිරා ස්ත්‍රාතෙගියු ප්‍රෙමා පුබ්ලිට්සි.",
        "meaning": "පරිවර්තකයා පාඨකයා අනුව උපාය තෝරයි."
      },
      {
        "text": "Fusnota može sačuvati istorijski kontekst.",
        "reading": "ෆුස්නොතා මොෂෙ සාචුවාති ඉස්තොරිස්කි කොන්ටෙක්ස්ත්.",
        "meaning": "පාදසටහනක් ඉතිහාස සන්දර්භය රැකිය හැක."
      },
      {
        "text": "Kompenzacija nadoknađuje izgubljeni efekat.",
        "reading": "කොම්පෙන්සාට්සියා නාදොක්නාජුයේ ඉස්ගුබ්ලෙනි එෆෙක්තාත්.",
        "meaning": "වෙනත් තැනක අර්ථ පිරවීමෙන් නැතිවූ බලපෑම පුරවයි."
      }
    ],
    "dialogue": [
      {
        "text": "Da li je ovaj izraz prevodiv?",
        "reading": "ඩා ලි යේ ඔවායි ඉස්රාස් ප්‍රෙවොදිව්?",
        "meaning": "මෙම ප්‍රකාශය පරිවර්තනය කළ හැකිද?"
      },
      {
        "text": "Značenje jeste, ali aluzija nije potpuno.",
        "reading": "ස්නාචෙන්යේ යෙස්තේ, අලි අලුසියා නියේ පොත්පුනො.",
        "meaning": "අර්ථය හැකියි, නමුත් ඉඟිය සම්පූර්ණයෙන් නොවේ."
      },
      {
        "text": "Koja strategija je najbolja?",
        "reading": "කොයා ස්ත්‍රාතෙගියා යේ නායිබොල්යා?",
        "meaning": "හොඳම උපාය කුමක්ද?"
      },
      {
        "text": "Ona koja čuva funkciju u ciljnoj kulturi.",
        "reading": "ඔනා කොයා චුවා ෆුන්ක්ට්සියු උ ත්සිල්ය්නොයි කුල්තුරි.",
        "meaning": "ඉලක්ක සංස්කෘතියේ කාර්යය රකින එකයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte i izaberite najpreciznije tumačenje.",
      "audio": "Doslovan prevod gubi kulturnu aluziju. Prevodilac bira strategiju prema publici. Fusnota može sačuvati istorijski kontekst. Kompenzacija nadoknađuje izgubljeni efekat.",
      "reading": "දොස්ලොවාන් ප්‍රෙවොද් ගුබි කුල්තුර්නු අලුසියු. ප්‍රෙවොදිලාත්ස් බිරා ස්ත්‍රාතෙගියු ප්‍රෙමා පුබ්ලිට්සි. ෆුස්නොතා මොෂෙ සාචුවාති ඉස්තොරිස්කි කොන්ටෙක්ස්ත්. කොම්පෙන්සාට්සියා නාදොක්නාජුයේ ඉස්ගුබ්ලෙනි එෆෙක්තාත්.",
      "options": [
        "Kontekst i dokazi nisu važni.",
        "Jedno tumačenje je uvek jedino moguće.",
        "වචනාර්ථ පරිවර්තනය සංස්කෘතික ඉඟිය අහිමි කරයි. පරිවර්තකයා පාඨකයා අනුව උපාය තෝරයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji stručni izraz najbolje opisuje temu ove lekcije?",
        "options": [
          "otuđenje",
          "kulturni kod",
          "neprevodivost"
        ],
        "answer": 2,
        "explanation": "neprevodivost je ključni izraz ove teme."
      },
      {
        "prompt": "Izaberite pojam koji dopunjuje glavni izraz.",
        "options": [
          "pragmatički",
          "domestikacija",
          "kompenzacija"
        ],
        "answer": 0,
        "explanation": "pragmatički je važan povezani pojam."
      },
      {
        "prompt": "Šta je najvažnije pri tumačenju složenih podataka?",
        "options": [
          "Zanemariti alternativna objašnjenja",
          "Razmotriti kontekst i ograničenja",
          "Pretpostavku predstaviti kao činjenicu"
        ],
        "answer": 1,
        "explanation": "Kontekst i ograničenja sprečavaju preterane zaključke."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nedostatak dokaza",
          "Ukloniti sve ograde",
          "Precizno navesti stepen sigurnosti"
        ],
        "answer": 2,
        "explanation": "Precizno ograđivanje povećava pouzdanost argumenta."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l25",
    "unit": "C2 · Javni narativi i istorijsko pamćenje",
    "title": "C2 · 25 · Javni narativi i istorijsko pamćenje",
    "objective": "Analizirajte kako jezik oblikuje kolektivno sećanje i javni narativ.",
    "vocabulary": [
      {
        "word": "kolektivno sećanje",
        "reading": "කොලෙක්තිව්නො සෙචාන්යේ",
        "meaning": "සාමූහික මතකය",
        "example": "Javni narativ često pojednostavljuje složenu prošlost.",
        "translation": "පොදු කථනය සංකීර්ණ අතීතය බොහෝවිට සරල කරයි."
      },
      {
        "word": "narativizacija",
        "reading": "නාරාතිවිසාට්සියා",
        "meaning": "කතාවක් ලෙස ගොඩනැගීම",
        "example": "Arhivski izvori zahtevaju kritičko čitanje.",
        "translation": "ලේඛනාගාර මූලාශ්‍ර විවේචනාත්මකව කියවිය යුතුය."
      },
      {
        "word": "komemoracija",
        "reading": "කොමෙමොරාට්සියා",
        "meaning": "අනුස්මරණය",
        "example": "Prećutkivanje je takođe oblik selekcije.",
        "translation": "නොකියා හැරීමත් තේරීමේ ආකාරයකි."
      },
      {
        "word": "revizionizam",
        "reading": "රෙවිසියොනිසාම්",
        "meaning": "ඉතිහාසය නැවත අර්ථකථනය",
        "example": "Sećanje se menja kroz generacije.",
        "translation": "පරම්පරා හරහා මතකය වෙනස් වේ."
      },
      {
        "word": "svedočanstvo",
        "reading": "ස්වෙදොචාන්ස්ත්වො",
        "meaning": "සාක්ෂි ප්‍රකාශය",
        "example": "U analizi se izraz „svedočanstvo“ koristi kao precizan stručni pojam.",
        "translation": "විශ්ලේෂණයේදී “සාක්ෂි ප්‍රකාශය” යන සංකල්පය නිශ්චිත විෂයමය පදයක් ලෙස භාවිත කරයි."
      },
      {
        "word": "arhivski",
        "reading": "අර්හිව්ස්කි",
        "meaning": "ලේඛනාගාර සම්බන්ධ",
        "example": "Autori objašnjavaju šta podrazumevaju pod pojmom „arhivski“.",
        "translation": "කතුවරු “ලේඛනාගාර සම්බන්ධ” යන සංකල්පයෙන් අදහස් කරන්නේ කුමක්දැයි පැහැදිලි කරති."
      },
      {
        "word": "prećutkivanje",
        "reading": "ප්‍රෙචුත්කිවාන්යේ",
        "meaning": "හිතාමතා නොකීම",
        "example": "Razumevanje izraza „prećutkivanje“ pomaže u tumačenju rezultata.",
        "translation": "“හිතාමතා නොකීම” තේරුම් ගැනීම ප්‍රතිඵල අර්ථකථනයට උපකාරී වේ."
      },
      {
        "word": "nasleđe",
        "reading": "නාස්ලෙජේ",
        "meaning": "උරුමය",
        "example": "U završnom izveštaju pojam „nasleđe“ treba upotrebiti dosledno.",
        "translation": "අවසාන වාර්තාවේ “උරුමය” යන සංකල්පය එකම අර්ථයෙන් භාවිත කළ යුතුය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U stručnom diskursu razlikujte podatke, tumačenje i procenu. Tvrdnje ograničite prema dokazima, jasno označite perspektivu i povežite argumente bez gubitka nijansi.",
    "examples": [
      {
        "text": "Javni narativ često pojednostavljuje složenu prošlost.",
        "reading": "යාව්නි නාරාතිව් චෙස්තො පොයෙද්නොස්තාව්ලුයේ ස්ලොෂෙනු ප්‍රොෂ්ලොස්ත්.",
        "meaning": "පොදු කථනය සංකීර්ණ අතීතය බොහෝවිට සරල කරයි."
      },
      {
        "text": "Arhivski izvori zahtevaju kritičko čitanje.",
        "reading": "අර්හිව්ස්කි ඉස්වොරි සාහ්තෙවායු ක්‍රිතිච්කො චිතාන්යේ.",
        "meaning": "ලේඛනාගාර මූලාශ්‍ර විවේචනාත්මකව කියවිය යුතුය."
      },
      {
        "text": "Prećutkivanje je takođe oblik selekcije.",
        "reading": "ප්‍රෙචුත්කිවාන්යේ යේ තාකොජේ ඔබ්ලික් සෙලෙක්ට්සියේ.",
        "meaning": "නොකියා හැරීමත් තේරීමේ ආකාරයකි."
      },
      {
        "text": "Sećanje se menja kroz generacije.",
        "reading": "සෙචාන්යේ සේ මෙන්යා ක්‍රොස් ජෙනෙරාට්සියේ.",
        "meaning": "පරම්පරා හරහා මතකය වෙනස් වේ."
      }
    ],
    "dialogue": [
      {
        "text": "Ko oblikuje ovaj narativ?",
        "reading": "කො ඔබ්ලිකුයේ ඔවායි නාරාතිව්?",
        "meaning": "මෙම කථනය හැඩගස්වන්නේ කවුද?"
      },
      {
        "text": "Institucije, mediji i svedoci.",
        "reading": "ඉන්ස්තිතුට්සියේ, මෙදියි ඉ ස්වෙදොට්සි.",
        "meaning": "ආයතන, මාධ්‍ය සහ සාක්ෂිකරුවන්."
      },
      {
        "text": "Da li arhiv daje potpunu sliku?",
        "reading": "ඩා ලි අර්හිව් දායේ පොත්පුනු ස්ලිකු?",
        "meaning": "ලේඛනාගාරය සම්පූර්ණ චිත්‍රය දෙනවාද?"
      },
      {
        "text": "Ne; treba uporediti različite izvore.",
        "reading": "නේ; ත්‍රෙබා උපොරෙදිති රාස්ලිචිතේ ඉස්වොරේ.",
        "meaning": "නැහැ; විවිධ මූලාශ්‍ර සසඳන්න ඕන."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte i izaberite najpreciznije tumačenje.",
      "audio": "Javni narativ često pojednostavljuje složenu prošlost. Arhivski izvori zahtevaju kritičko čitanje. Prećutkivanje je takođe oblik selekcije. Sećanje se menja kroz generacije.",
      "reading": "යාව්නි නාරාතිව් චෙස්තො පොයෙද්නොස්තාව්ලුයේ ස්ලොෂෙනු ප්‍රොෂ්ලොස්ත්. අර්හිව්ස්කි ඉස්වොරි සාහ්තෙවායු ක්‍රිතිච්කො චිතාන්යේ. ප්‍රෙචුත්කිවාන්යේ යේ තාකොජේ ඔබ්ලික් සෙලෙක්ට්සියේ. සෙචාන්යේ සේ මෙන්යා ක්‍රොස් ජෙනෙරාට්සියේ.",
      "options": [
        "පොදු කථනය සංකීර්ණ අතීතය බොහෝවිට සරල කරයි. ලේඛනාගාර මූලාශ්‍ර විවේචනාත්මකව කියවිය යුතුය.",
        "Kontekst i dokazi nisu važni.",
        "Jedno tumačenje je uvek jedino moguće."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji stručni izraz najbolje opisuje temu ove lekcije?",
        "options": [
          "kolektivno sećanje",
          "revizionizam",
          "prećutkivanje"
        ],
        "answer": 0,
        "explanation": "kolektivno sećanje je ključni izraz ove teme."
      },
      {
        "prompt": "Izaberite pojam koji dopunjuje glavni izraz.",
        "options": [
          "komemoracija",
          "arhivski",
          "nasleđe"
        ],
        "answer": 1,
        "explanation": "arhivski je važan povezani pojam."
      },
      {
        "prompt": "Šta je najvažnije pri tumačenju složenih podataka?",
        "options": [
          "Zanemariti alternativna objašnjenja",
          "Pretpostavku predstaviti kao činjenicu",
          "Razmotriti kontekst i ograničenja"
        ],
        "answer": 2,
        "explanation": "Kontekst i ograničenja sprečavaju preterane zaključke."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Precizno navesti stepen sigurnosti",
          "Sakriti nedostatak dokaza",
          "Ukloniti sve ograde"
        ],
        "answer": 0,
        "explanation": "Precizno ograđivanje povećava pouzdanost argumenta."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l26",
    "unit": "C2 · Epistemička modalnost i evidencijalnost",
    "title": "C2 · 26 · Epistemička modalnost i evidencijalnost",
    "objective": "Precizno označite stepen sigurnosti i izvor saznanja.",
    "vocabulary": [
      {
        "word": "evidencijalnost",
        "reading": "එවිදෙන්ට්සියාල්නොස්ත්",
        "meaning": "සාක්ෂි මූලාශ්‍රය සලකුණු කිරීම",
        "example": "Prema dostupnim podacima, hipoteza je verovatna.",
        "translation": "ලබාගත හැකි දත්ත අනුව උපකල්පනය සම්භාව්‍යය."
      },
      {
        "word": "epistemička modalnost",
        "reading": "එපිස්තෙමිච්කා මොදාල්නොස්ත්",
        "meaning": "දැනුම පිළිබඳ නිශ්චිතතා මට්ටම",
        "example": "Navodno ne znači da je tvrdnja potvrđena.",
        "translation": "“කියන පරිදි” යන්නෙන් ප්‍රකාශය තහවුරු වූ බව අදහස් නොවේ."
      },
      {
        "word": "izvesnost",
        "reading": "ඉස්වෙස්නොස්ත්",
        "meaning": "නිශ්චිතභාවය",
        "example": "Zaključak je izveden iz posrednih dokaza.",
        "translation": "නිගමනය වක්‍ර සාක්ෂිවලින් ලබාගෙන ඇත."
      },
      {
        "word": "pretpostavka",
        "reading": "ප්‍රෙත්පොස්තාව්කා",
        "meaning": "උපකල්පනය",
        "example": "Govornik jasno ograničava stepen sigurnosti.",
        "translation": "කථිකයා නිශ්චිතතා මට්ටම පැහැදිලිව සීමා කරයි."
      },
      {
        "word": "posredan dokaz",
        "reading": "පොස්‍රෙදාන් දොකාස්",
        "meaning": "වක්‍ර සාක්ෂිය",
        "example": "U analizi se izraz „posredan dokaz“ koristi kao precizan stručni pojam.",
        "translation": "විශ්ලේෂණයේදී “වක්‍ර සාක්ෂිය” යන සංකල්පය නිශ්චිත විෂයමය පදයක් ලෙස භාවිත කරයි."
      },
      {
        "word": "ograđivanje",
        "reading": "ඔග්‍රාජිවාන්යේ",
        "meaning": "ප්‍රකාශය සීමා කිරීම",
        "example": "Autori objašnjavaju šta podrazumevaju pod pojmom „ograđivanje“.",
        "translation": "කතුවරු “ප්‍රකාශය සීමා කිරීම” යන සංකල්පයෙන් අදහස් කරන්නේ කුමක්දැයි පැහැදිලි කරති."
      },
      {
        "word": "pouzdanost",
        "reading": "පොඋස්දානොස්ත්",
        "meaning": "විශ්වසනීයත්වය",
        "example": "Razumevanje izraza „pouzdanost“ pomaže u tumačenju rezultata.",
        "translation": "“විශ්වසනීයත්වය” තේරුම් ගැනීම ප්‍රතිඵල අර්ථකථනයට උපකාරී වේ."
      },
      {
        "word": "inferencija",
        "reading": "ඉන්ෆෙරෙන්ට්සියා",
        "meaning": "නිගමනාත්මක අනුමානය",
        "example": "U završnom izveštaju pojam „inferencija“ treba upotrebiti dosledno.",
        "translation": "අවසාන වාර්තාවේ “නිගමනාත්මක අනුමානය” යන සංකල්පය එකම අර්ථයෙන් භාවිත කළ යුතුය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U stručnom diskursu razlikujte podatke, tumačenje i procenu. Tvrdnje ograničite prema dokazima, jasno označite perspektivu i povežite argumente bez gubitka nijansi.",
    "examples": [
      {
        "text": "Prema dostupnim podacima, hipoteza je verovatna.",
        "reading": "ප්‍රෙමා දොස්තුප්නිම් පොදට්සිමා, හිපොතෙසා යේ වෙරොවත්නා.",
        "meaning": "ලබාගත හැකි දත්ත අනුව උපකල්පනය සම්භාව්‍යය."
      },
      {
        "text": "Navodno ne znači da je tvrdnja potvrđena.",
        "reading": "නාවොද්නො නේ ස්නාචි දා යේ ත්ව්ර්ද්න්යා පොත්ව්ර්ජෙනා.",
        "meaning": "“කියන පරිදි” යන්නෙන් ප්‍රකාශය තහවුරු වූ බව අදහස් නොවේ."
      },
      {
        "text": "Zaključak je izveden iz posrednih dokaza.",
        "reading": "සාක්ල්යුචාක් යේ ඉස්වෙදෙන් ඉස් පොස්‍රෙදනිහ් දොකාසා.",
        "meaning": "නිගමනය වක්‍ර සාක්ෂිවලින් ලබාගෙන ඇත."
      },
      {
        "text": "Govornik jasno ograničava stepen sigurnosti.",
        "reading": "ගොව්වොර්නික් යාස්නො ඔග්‍රානිචාවා ස්තෙපෙන් සිගුර්නොස්ති.",
        "meaning": "කථිකයා නිශ්චිතතා මට්ටම පැහැදිලිව සීමා කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Koliko ste sigurni u nalaz?",
        "reading": "කොලිකො ස්තේ සිගුර්නි උ නාලාස්?",
        "meaning": "සොයාගැනීම ගැන ඔබට කොතරම් විශ්වාසද?"
      },
      {
        "text": "Umereno; dokazi su posredni.",
        "reading": "උමෙරෙනො; දොකාසි සු පොස්‍රෙද්නි.",
        "meaning": "මධ්‍යස්ථයි; සාක්ෂි වක්‍රයි."
      },
      {
        "text": "Da li je izvor pouzdan?",
        "reading": "ඩා ලි යේ ඉස්වොර පොඋස්දාන්?",
        "meaning": "මූලාශ්‍රය විශ්වසනීයද?"
      },
      {
        "text": "To još treba nezavisno proveriti.",
        "reading": "තො යොෂ් ත්‍රෙබා නෙසාවිස්නො ප්‍රොවෙරිති.",
        "meaning": "එය තවම ස්වාධීනව පරීක්ෂා කළ යුතුයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte i izaberite najpreciznije tumačenje.",
      "audio": "Prema dostupnim podacima, hipoteza je verovatna. Navodno ne znači da je tvrdnja potvrđena. Zaključak je izveden iz posrednih dokaza. Govornik jasno ograničava stepen sigurnosti.",
      "reading": "ප්‍රෙමා දොස්තුප්නිම් පොදට්සිමා, හිපොතෙසා යේ වෙරොවත්නා. නාවොද්නො නේ ස්නාචි දා යේ ත්ව්ර්ද්න්යා පොත්ව්ර්ජෙනා. සාක්ල්යුචාක් යේ ඉස්වෙදෙන් ඉස් පොස්‍රෙදනිහ් දොකාසා. ගොව්වොර්නික් යාස්නො ඔග්‍රානිචාවා ස්තෙපෙන් සිගුර්නොස්ති.",
      "options": [
        "Kontekst i dokazi nisu važni.",
        "ලබාගත හැකි දත්ත අනුව උපකල්පනය සම්භාව්‍යය. “කියන පරිදි” යන්නෙන් ප්‍රකාශය තහවුරු වූ බව අදහස් නොවේ.",
        "Jedno tumačenje je uvek jedino moguće."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji stručni izraz najbolje opisuje temu ove lekcije?",
        "options": [
          "pretpostavka",
          "evidencijalnost",
          "pouzdanost"
        ],
        "answer": 1,
        "explanation": "evidencijalnost je ključni izraz ove teme."
      },
      {
        "prompt": "Izaberite pojam koji dopunjuje glavni izraz.",
        "options": [
          "izvesnost",
          "inferencija",
          "ograđivanje"
        ],
        "answer": 2,
        "explanation": "ograđivanje je važan povezani pojam."
      },
      {
        "prompt": "Šta je najvažnije pri tumačenju složenih podataka?",
        "options": [
          "Razmotriti kontekst i ograničenja",
          "Zanemariti alternativna objašnjenja",
          "Pretpostavku predstaviti kao činjenicu"
        ],
        "answer": 0,
        "explanation": "Kontekst i ograničenja sprečavaju preterane zaključke."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nedostatak dokaza",
          "Precizno navesti stepen sigurnosti",
          "Ukloniti sve ograde"
        ],
        "answer": 1,
        "explanation": "Precizno ograđivanje povećava pouzdanost argumenta."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l27",
    "unit": "C2 · Akademska recenzija i urednička odluka",
    "title": "C2 · 27 · Akademska recenzija i urednička odluka",
    "objective": "Formulišite konstruktivnu recenziju i obrazloženu uredničku odluku.",
    "vocabulary": [
      {
        "word": "recenzija",
        "reading": "රෙට්සෙන්සියා",
        "meaning": "ශාස්ත්‍රීය සමාලෝචනය",
        "example": "Recenzija treba da razlikuje nalaze od tumačenja.",
        "translation": "සමාලෝචනය සොයාගැනීම් හා අර්ථකථන වෙන් කළ යුතුය."
      },
      {
        "word": "recenzent",
        "reading": "රෙට්සෙන්සෙන්ත්",
        "meaning": "සමාලෝචකයා",
        "example": "Metodološko ograničenje ne poništava svaki rezultat.",
        "translation": "ක්‍රමවේද සීමාවක් සියලු ප්‍රතිඵල අහෝසි නොකරයි."
      },
      {
        "word": "metodološki",
        "reading": "මෙතොදොලොෂ්කි",
        "meaning": "ක්‍රමවේදයට අදාළ",
        "example": "Urednik traži jasnije obrazloženje doprinosa.",
        "translation": "සංස්කාරක දායකත්වය වඩා පැහැදිලිව දැක්වීමට ඉල්ලයි."
      },
      {
        "word": "replikacija",
        "reading": "රෙප්ලිකාට්සියා",
        "meaning": "ප්‍රතිනිර්මාණ පරීක්ෂාව",
        "example": "Autori su odgovorili na svaku primedbu.",
        "translation": "කතුවරු සෑම විවේචනයකටම පිළිතුරු දුන්හ."
      },
      {
        "word": "urednička odluka",
        "reading": "උරෙද්නිච්කා ඔඩ්ලුකා",
        "meaning": "සංස්කාරක තීරණය",
        "example": "U analizi se izraz „urednička odluka“ koristi kao precizan stručni pojam.",
        "translation": "විශ්ලේෂණයේදී “සංස්කාරක තීරණය” යන සංකල්පය නිශ්චිත විෂයමය පදයක් ලෙස භාවිත කරයි."
      },
      {
        "word": "revizija",
        "reading": "රෙවිසියා",
        "meaning": "සංශෝධනය",
        "example": "Autori objašnjavaju šta podrazumevaju pod pojmom „revizija“.",
        "translation": "කතුවරු “සංශෝධනය” යන සංකල්පයෙන් අදහස් කරන්නේ කුමක්දැයි පැහැදිලි කරති."
      },
      {
        "word": "manuskript",
        "reading": "මානුස්ක්‍රිප්ත්",
        "meaning": "අත්පිටපත",
        "example": "Razumevanje izraza „manuskript“ pomaže u tumačenju rezultata.",
        "translation": "“අත්පිටපත” තේරුම් ගැනීම ප්‍රතිඵල අර්ථකථනයට උපකාරී වේ."
      },
      {
        "word": "obrazloženje",
        "reading": "ඔබ්‍රාස්ලොෂෙන්යේ",
        "meaning": "හේතු දැක්වීම",
        "example": "U završnom izveštaju pojam „obrazloženje“ treba upotrebiti dosledno.",
        "translation": "අවසාන වාර්තාවේ “හේතු දැක්වීම” යන සංකල්පය එකම අර්ථයෙන් භාවිත කළ යුතුය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U stručnom diskursu razlikujte podatke, tumačenje i procenu. Tvrdnje ograničite prema dokazima, jasno označite perspektivu i povežite argumente bez gubitka nijansi.",
    "examples": [
      {
        "text": "Recenzija treba da razlikuje nalaze od tumačenja.",
        "reading": "රෙට්සෙන්සියා ත්‍රෙබා දා රාස්ලිකුයේ නාලාසේ ඔද් තුමාචෙන්යා.",
        "meaning": "සමාලෝචනය සොයාගැනීම් හා අර්ථකථන වෙන් කළ යුතුය."
      },
      {
        "text": "Metodološko ograničenje ne poništava svaki rezultat.",
        "reading": "මෙතොදොලොෂ්කො ඔග්‍රානිචෙන්යේ නේ පොනිෂ්තාවා ස්වාකි රෙසුල්තාත්.",
        "meaning": "ක්‍රමවේද සීමාවක් සියලු ප්‍රතිඵල අහෝසි නොකරයි."
      },
      {
        "text": "Urednik traži jasnije obrazloženje doprinosa.",
        "reading": "උරෙද්නික් ත්‍රාෂි යාස්නියේ ඔබ්‍රාස්ලොෂෙන්යේ දොප්‍රිනොසා.",
        "meaning": "සංස්කාරක දායකත්වය වඩා පැහැදිලිව දැක්වීමට ඉල්ලයි."
      },
      {
        "text": "Autori su odgovorili na svaku primedbu.",
        "reading": "අවුතොරි සු ඔද්ගොවොරිලි නා ස්වාකු ප්‍රිමෙද්බු.",
        "meaning": "කතුවරු සෑම විවේචනයකටම පිළිතුරු දුන්හ."
      }
    ],
    "dialogue": [
      {
        "text": "Da li preporučujete prihvatanje?",
        "reading": "ඩා ලි ප්‍රෙපොරුචුයෙතේ ප්‍රිහ්වාතාන්යේ?",
        "meaning": "පිළිගැනීම නිර්දේශ කරනවාද?"
      },
      {
        "text": "Posle manje revizije.",
        "reading": "පොස්ලේ මාන්යේ රෙවිසියේ.",
        "meaning": "සුළු සංශෝධනයකින් පසු."
      },
      {
        "text": "Koji deo zahteva doradu?",
        "reading": "කොයි දෙඔ සාහ්තෙවා දොරාදු?",
        "meaning": "කුමන කොටස නැවත සකස් කළ යුතුද?"
      },
      {
        "text": "Opis uzorka i ograničenja.",
        "reading": "ඔපිස් උසොර්කා ඉ ඔග්‍රානිචෙන්යා.",
        "meaning": "නියැදිය සහ සීමාවන් විස්තර කිරීම."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte i izaberite najpreciznije tumačenje.",
      "audio": "Recenzija treba da razlikuje nalaze od tumačenja. Metodološko ograničenje ne poništava svaki rezultat. Urednik traži jasnije obrazloženje doprinosa. Autori su odgovorili na svaku primedbu.",
      "reading": "රෙට්සෙන්සියා ත්‍රෙබා දා රාස්ලිකුයේ නාලාසේ ඔද් තුමාචෙන්යා. මෙතොදොලොෂ්කො ඔග්‍රානිචෙන්යේ නේ පොනිෂ්තාවා ස්වාකි රෙසුල්තාත්. උරෙද්නික් ත්‍රාෂි යාස්නියේ ඔබ්‍රාස්ලොෂෙන්යේ දොප්‍රිනොසා. අවුතොරි සු ඔද්ගොවොරිලි නා ස්වාකු ප්‍රිමෙද්බු.",
      "options": [
        "Kontekst i dokazi nisu važni.",
        "Jedno tumačenje je uvek jedino moguće.",
        "සමාලෝචනය සොයාගැනීම් හා අර්ථකථන වෙන් කළ යුතුය. ක්‍රමවේද සීමාවක් සියලු ප්‍රතිඵල අහෝසි නොකරයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji stručni izraz najbolje opisuje temu ove lekcije?",
        "options": [
          "replikacija",
          "manuskript",
          "recenzija"
        ],
        "answer": 2,
        "explanation": "recenzija je ključni izraz ove teme."
      },
      {
        "prompt": "Izaberite pojam koji dopunjuje glavni izraz.",
        "options": [
          "revizija",
          "metodološki",
          "obrazloženje"
        ],
        "answer": 0,
        "explanation": "revizija je važan povezani pojam."
      },
      {
        "prompt": "Šta je najvažnije pri tumačenju složenih podataka?",
        "options": [
          "Zanemariti alternativna objašnjenja",
          "Razmotriti kontekst i ograničenja",
          "Pretpostavku predstaviti kao činjenicu"
        ],
        "answer": 1,
        "explanation": "Kontekst i ograničenja sprečavaju preterane zaključke."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nedostatak dokaza",
          "Ukloniti sve ograde",
          "Precizno navesti stepen sigurnosti"
        ],
        "answer": 2,
        "explanation": "Precizno ograđivanje povećava pouzdanost argumenta."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l28",
    "unit": "C2 · Javni diskurs osetljiv na sukobe",
    "title": "C2 · 28 · Javni diskurs osetljiv na sukobe",
    "objective": "Koristite precizan jezik koji smanjuje polarizaciju i ne briše odgovornost.",
    "vocabulary": [
      {
        "word": "Deeskalacija smanjuje napetost smirenom i preciznom komunikacijom.",
        "reading": "දෙඑස්කලාට්සියා",
        "meaning": "උණුසුම අඩු කිරීම සන්සුන් හා නිවැරදි සන්නිවේදනයෙන් ආතතිය අඩු කරයි.",
        "example": "Precizan jezik ne sme prikriti odgovornost.",
        "translation": "නිවැරදි භාෂාව වගකීම සඟවා නොදැමිය යුතුය."
      },
      {
        "word": "Polarizacija produbljuje podele između društvenih grupa.",
        "reading": "පොලාරිසාට්සියා",
        "meaning": "ධ්‍රැවීකරණය සමාජ කණ්ඩායම් අතර බෙදීම් ගැඹුරු කරයි.",
        "example": "Deeskalacija počinje priznavanjem štete.",
        "translation": "උණුසුම අඩු කිරීම හානිය පිළිගැනීමෙන් ආරම්භ වේ."
      },
      {
        "word": "atribucija",
        "reading": "අත්‍රිබුට්සියා",
        "meaning": "වගකීම/මූලාශ්‍රය ආරෝපණය",
        "example": "Atribucija mora počivati na proverljivim činjenicama.",
        "translation": "වගකීම ආරෝපණය කළ යුත්තේ පරීක්ෂා කළ හැකි කරුණු මතය."
      },
      {
        "word": "Dehumanizacija prikazuje ljude kao da su lišeni ljudskih osobina.",
        "reading": "දෙහුමානිසාට්සියා",
        "meaning": "මනුෂ්‍යත්වය අහිමි කර දැක්වීමෙන් මිනිසුන්ට මනුෂ්‍ය ගුණ නැති ලෙස නිරූපණය කරයි.",
        "example": "Dijalog ne zahteva odricanje od principa.",
        "translation": "සංවාදයට මූලධර්ම අත්හැරීම අවශ්‍ය නොවේ."
      },
      {
        "word": "pomirenje",
        "reading": "පොමිරෙන්යේ",
        "meaning": "සමගි කිරීම",
        "example": "U analizi se izraz „pomirenje“ koristi kao precizan stručni pojam.",
        "translation": "විශ්ලේෂණයේදී “සමගි කිරීම” යන සංකල්පය නිශ්චිත විෂයමය පදයක් ලෙස භාවිත කරයි."
      },
      {
        "word": "odgovornost",
        "reading": "ඔද්ගොවොර්නොස්ත්",
        "meaning": "වගවීම",
        "example": "Jasna odgovornost podrazumeva objašnjenje odluka i njihovih posledica.",
        "translation": "පැහැදිලි වගවීම යනු තීරණ සහ ඒවායේ ප්‍රතිවිපාක පැහැදිලි කිරීමයි."
      },
      {
        "word": "osetljivost",
        "reading": "ඔසෙත්ලිවොස්ත්",
        "meaning": "සංවේදී බව",
        "example": "Razumevanje izraza „osetljivost“ pomaže u tumačenju rezultata.",
        "translation": "“සංවේදී බව” තේරුම් ගැනීම ප්‍රතිඵල අර්ථකථනයට උපකාරී වේ."
      },
      {
        "word": "posredovanje",
        "reading": "පොස්‍රෙදොවාන්යේ",
        "meaning": "මැදිහත් වීම",
        "example": "U završnom izveštaju pojam „posredovanje“ treba upotrebiti dosledno.",
        "translation": "අවසාන වාර්තාවේ “මැදිහත් වීම” යන සංකල්පය එකම අර්ථයෙන් භාවිත කළ යුතුය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U stručnom diskursu razlikujte podatke, tumačenje i procenu. Tvrdnje ograničite prema dokazima, jasno označite perspektivu i povežite argumente bez gubitka nijansi.",
    "examples": [
      {
        "text": "Precizan jezik ne sme prikriti odgovornost.",
        "reading": "ප්‍රෙට්සිසාන් යෙසික් නේ ස්මේ ප්‍රික්‍රිති ඔද්ගොවොර්නොස්ත්.",
        "meaning": "නිවැරදි භාෂාව වගකීම සඟවා නොදැමිය යුතුය."
      },
      {
        "text": "Deeskalacija počinje priznavanjem štete.",
        "reading": "දෙඑස්කලාට්සියා පොචින්යේ ප්‍රිස්නාවාන්යෙම් ෂ්තෙතේ.",
        "meaning": "උණුසුම අඩු කිරීම හානිය පිළිගැනීමෙන් ආරම්භ වේ."
      },
      {
        "text": "Atribucija mora počivati na proverljivim činjenicama.",
        "reading": "අත්‍රිබුට්සියා මොරා පොචිවාති නා ප්‍රොවෙර්ලිවිම් චිනියෙනිට්සාමා.",
        "meaning": "වගකීම ආරෝපණය කළ යුත්තේ පරීක්ෂා කළ හැකි කරුණු මතය."
      },
      {
        "text": "Dijalog ne zahteva odricanje od principa.",
        "reading": "දියා ලොග් නේ සාහ්තෙවා ඔද්‍රිට්සාන්යේ ඔද් ප්‍රින්ට්සිපා.",
        "meaning": "සංවාදයට මූලධර්ම අත්හැරීම අවශ්‍ය නොවේ."
      }
    ],
    "dialogue": [
      {
        "text": "Kako govoriti bez dodatne polarizacije?",
        "reading": "කාකො ගොවොරිති බෙස් දොදාත්නේ පොලාරිසාට්සියේ?",
        "meaning": "තවත් ධ්‍රැවීකරණයක් නොකර කතා කරන්නේ කෙසේද?"
      },
      {
        "text": "Odvojiti proverene činjenice od procena.",
        "reading": "ඔද්වොයිති ප්‍රොවෙරෙනේ චිනියෙනිට්සේ ඔද් ප්‍රොට්සෙනා.",
        "meaning": "තහවුරු කරුණු හා ඇගයීම් වෙන් කරන්න."
      },
      {
        "text": "Da li to umanjuje odgovornost?",
        "reading": "ඩා ලි තො උමාන්යුයේ ඔද්ගොවොර්නොස්ත්?",
        "meaning": "එය වගකීම අඩු කර පෙන්වනවාද?"
      },
      {
        "text": "Ne, ako jasno navedemo aktere i dokaze.",
        "reading": "නේ, ආකො යාස්නො නාවෙදෙමො අක්තෙරේ ඉ දොකාසේ.",
        "meaning": "නැහැ, ක්‍රියාකාරීන් හා සාක්ෂි පැහැදිලිව සඳහන් කළොත්."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte i izaberite najpreciznije tumačenje.",
      "audio": "Precizan jezik ne sme prikriti odgovornost. Deeskalacija počinje priznavanjem štete. Atribucija mora počivati na proverljivim činjenicama. Dijalog ne zahteva odricanje od principa.",
      "reading": "ප්‍රෙට්සිසාන් යෙසික් නේ ස්මේ ප්‍රික්‍රිති ඔද්ගොවොර්නොස්ත්. දෙඑස්කලාට්සියා පොචින්යේ ප්‍රිස්නාවාන්යෙම් ෂ්තෙතේ. අත්‍රිබුට්සියා මොරා පොචිවාති නා ප්‍රොවෙර්ලිවිම් චිනියෙනිට්සාමා. දියා ලොග් නේ සාහ්තෙවා ඔද්‍රිට්සාන්යේ ඔද් ප්‍රින්ට්සිපා.",
      "options": [
        "නිවැරදි භාෂාව වගකීම සඟවා නොදැමිය යුතුය. උණුසුම අඩු කිරීම හානිය පිළිගැනීමෙන් ආරම්භ වේ.",
        "Kontekst i dokazi nisu važni.",
        "Jedno tumačenje je uvek jedino moguće."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji stručni izraz najbolje opisuje temu ove lekcije?",
        "options": [
          "deeskalacija",
          "dehumanizacija",
          "osetljivost"
        ],
        "answer": 0,
        "explanation": "deeskalacija je ključni izraz ove teme."
      },
      {
        "prompt": "Izaberite pojam koji dopunjuje glavni izraz.",
        "options": [
          "atribucija",
          "odgovornost",
          "posredovanje"
        ],
        "answer": 1,
        "explanation": "odgovornost je važan povezani pojam."
      },
      {
        "prompt": "Šta je najvažnije pri tumačenju složenih podataka?",
        "options": [
          "Zanemariti alternativna objašnjenja",
          "Pretpostavku predstaviti kao činjenicu",
          "Razmotriti kontekst i ograničenja"
        ],
        "answer": 2,
        "explanation": "Kontekst i ograničenja sprečavaju preterane zaključke."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Precizno navesti stepen sigurnosti",
          "Sakriti nedostatak dokaza",
          "Ukloniti sve ograde"
        ],
        "answer": 0,
        "explanation": "Precizno ograđivanje povećava pouzdanost argumenta."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l29",
    "unit": "C2 · Humor, satira i međukulturni prenos",
    "title": "C2 · 29 · Humor, satira i međukulturni prenos",
    "objective": "Tumačite ironiju i satiru i prilagodite njihov efekat drugoj kulturi.",
    "vocabulary": [
      {
        "word": "satira",
        "reading": "සාතිරා",
        "meaning": "උපහාසාත්මක විවේචනය",
        "example": "Satira kritikuje instituciju kroz preuveličavanje.",
        "translation": "අතිශයෝක්තියෙන් ආයතනයක් විවේචනය කිරීම උපහාසයයි."
      },
      {
        "word": "parodija",
        "reading": "පාරොදියා",
        "meaning": "අනුකරණ උපහාසය",
        "example": "Parodija zavisi od prepoznatljivog obrasca.",
        "translation": "අනුකරණ උපහාසය හඳුනාගත හැකි රටාවක් මත රඳා පවතී."
      },
      {
        "word": "ironijski odmak",
        "reading": "ඉරොනිස්කි ඔද්මාක්",
        "meaning": "උපහාසයෙන් දුරස්ථ බව",
        "example": "Aluzija može nestati u doslovnom prevodu.",
        "translation": "වචනාර්ථ පරිවර්තනයේදී සංස්කෘතික ඉඟිය නැති විය හැක."
      },
      {
        "word": "aluzija",
        "reading": "අලුසියා",
        "meaning": "සංස්කෘතික ඉඟිය",
        "example": "Prevodilac ponekad mora promeniti šalu.",
        "translation": "පරිවර්තකයා සමහරවිට විහිළුව වෙනස් කළ යුතුය."
      },
      {
        "word": "dosetka",
        "reading": "දොසෙත්කා",
        "meaning": "වචන ක්‍රීඩාව",
        "example": "U analizi se izraz „dosetka“ koristi kao precizan stručni pojam.",
        "translation": "විශ්ලේෂණයේදී “වචන ක්‍රීඩාව” යන සංකල්පය නිශ්චිත විෂයමය පදයක් ලෙස භාවිත කරයි."
      },
      {
        "word": "dvosmislica",
        "reading": "ද්වොස්මිස්ලිට්සා",
        "meaning": "ද්විඅර්ථ ප්‍රකාශය",
        "example": "Autori objašnjavaju šta podrazumevaju pod pojmom „dvosmislica“.",
        "translation": "කතුවරු “ද්විඅර්ථ ප්‍රකාශය” යන සංකල්පයෙන් අදහස් කරන්නේ කුමක්දැයි පැහැදිලි කරති."
      },
      {
        "word": "meta-humor",
        "reading": "මෙතා-හුමොර්",
        "meaning": "හාස්‍යය ගැන හාස්‍යය",
        "example": "Razumevanje izraza „meta-humor“ pomaže u tumačenju rezultata.",
        "translation": "“හාස්‍යය ගැන හාස්‍යය” තේරුම් ගැනීම ප්‍රතිඵල අර්ථකථනයට උපකාරී වේ."
      },
      {
        "word": "kulturni predznak",
        "reading": "කුල්තුර්නි ප්‍රෙද්ස්නාක්",
        "meaning": "සංස්කෘතික ඉඟි අගය",
        "example": "U završnom izveštaju pojam „kulturni predznak“ treba upotrebiti dosledno.",
        "translation": "අවසාන වාර්තාවේ “සංස්කෘතික ඉඟි අගය” යන සංකල්පය එකම අර්ථයෙන් භාවිත කළ යුතුය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U stručnom diskursu razlikujte podatke, tumačenje i procenu. Tvrdnje ograničite prema dokazima, jasno označite perspektivu i povežite argumente bez gubitka nijansi.",
    "examples": [
      {
        "text": "Satira kritikuje instituciju kroz preuveličavanje.",
        "reading": "සාතිරා ක්‍රිතිකුයේ ඉන්ස්තිතුට්සියු ක්‍රොස් ප්‍රෙඋවෙලිචාවාන්යේ.",
        "meaning": "අතිශයෝක්තියෙන් ආයතනයක් විවේචනය කිරීම උපහාසයයි."
      },
      {
        "text": "Parodija zavisi od prepoznatljivog obrasca.",
        "reading": "පාරොදියා සාවිසි ඔද් ප්‍රෙපොස්නාත්ලිවොග් ඔබ්‍රාස්ට්සා.",
        "meaning": "අනුකරණ උපහාසය හඳුනාගත හැකි රටාවක් මත රඳා පවතී."
      },
      {
        "text": "Aluzija može nestati u doslovnom prevodu.",
        "reading": "අලුසියා මොෂෙ නෙස්තාති උ දොස්ලොව්නොම් ප්‍රෙවොදු.",
        "meaning": "වචනාර්ථ පරිවර්තනයේදී සංස්කෘතික ඉඟිය නැති විය හැක."
      },
      {
        "text": "Prevodilac ponekad mora promeniti šalu.",
        "reading": "ප්‍රෙවොදිලාත්ස් පොනෙකාද් මොරා ප්‍රොමෙනිති ෂාලු.",
        "meaning": "පරිවර්තකයා සමහරවිට විහිළුව වෙනස් කළ යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Da li publika razume aluziju?",
        "reading": "ඩා ලි පුබ්ලිකා රාසුමේ අලුසියු?",
        "meaning": "ප්‍රේක්ෂකයන්ට ඉඟිය තේරෙනවාද?"
      },
      {
        "text": "Verovatno ne bez konteksta.",
        "reading": "වෙරොවත්නො නේ බෙස් කොන්ටෙක්ස්තා.",
        "meaning": "සන්දර්භය නැතිව බොහෝවිට නැහැ."
      },
      {
        "text": "Možemo li zameniti kulturnu referencu?",
        "reading": "මොෂෙමො ලි සාමෙණිති කුල්තුර්නු රෙෆෙරෙන්ට්සු?",
        "meaning": "සංස්කෘතික සඳහන වෙනස් කළ හැකිද?"
      },
      {
        "text": "Da, ako sačuvamo komični efekat.",
        "reading": "ඩා, ආකො සාචුවාමො කොමිච්නි එෆෙකාත්.",
        "meaning": "ඔව්, හාස්‍යමය බලපෑම රැකගත්තොත්."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte i izaberite najpreciznije tumačenje.",
      "audio": "Satira kritikuje instituciju kroz preuveličavanje. Parodija zavisi od prepoznatljivog obrasca. Aluzija može nestati u doslovnom prevodu. Prevodilac ponekad mora promeniti šalu.",
      "reading": "සාතිරා ක්‍රිතිකුයේ ඉන්ස්තිතුට්සියු ක්‍රොස් ප්‍රෙඋවෙලිචාවාන්යේ. පාරොදියා සාවිසි ඔද් ප්‍රෙපොස්නාත්ලිවොග් ඔබ්‍රාස්ට්සා. අලුසියා මොෂෙ නෙස්තාති උ දොස්ලොව්නොම් ප්‍රෙවොදු. ප්‍රෙවොදිලාත්ස් පොනෙකාද් මොරා ප්‍රොමෙනිති ෂාලු.",
      "options": [
        "Kontekst i dokazi nisu važni.",
        "අතිශයෝක්තියෙන් ආයතනයක් විවේචනය කිරීම උපහාසයයි. අනුකරණ උපහාසය හඳුනාගත හැකි රටාවක් මත රඳා පවතී.",
        "Jedno tumačenje je uvek jedino moguće."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji stručni izraz najbolje opisuje temu ove lekcije?",
        "options": [
          "aluzija",
          "satira",
          "meta-humor"
        ],
        "answer": 1,
        "explanation": "satira je ključni izraz ove teme."
      },
      {
        "prompt": "Izaberite pojam koji dopunjuje glavni izraz.",
        "options": [
          "ironijski odmak",
          "kulturni predznak",
          "dvosmislica"
        ],
        "answer": 2,
        "explanation": "dvosmislica je važan povezani pojam."
      },
      {
        "prompt": "Šta je najvažnije pri tumačenju složenih podataka?",
        "options": [
          "Razmotriti kontekst i ograničenja",
          "Zanemariti alternativna objašnjenja",
          "Pretpostavku predstaviti kao činjenicu"
        ],
        "answer": 0,
        "explanation": "Kontekst i ograničenja sprečavaju preterane zaključke."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nedostatak dokaza",
          "Precizno navesti stepen sigurnosti",
          "Ukloniti sve ograde"
        ],
        "answer": 1,
        "explanation": "Precizno ograđivanje povećava pouzdanost argumenta."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l30",
    "unit": "C2 · Istraživačko izlaganje i stručna odbrana",
    "title": "C2 · 30 · Istraživačko izlaganje i stručna odbrana",
    "objective": "Sastavite istraživačko izlaganje i odbranite zaključke pred stručnom publikom.",
    "vocabulary": [
      {
        "word": "teza",
        "reading": "තේසා",
        "meaning": "මූලික තර්කය",
        "example": "Teza mora biti jasna i proverljiva.",
        "translation": "මූලික තර්කය පැහැදිලි හා පරීක්ෂා කළ හැකි විය යුතුය."
      },
      {
        "word": "operacionalizacija",
        "reading": "ඔපෙරාට්සියොනාලිසාට්සියා",
        "meaning": "මැනිය හැකි ලෙස නිර්වචනය",
        "example": "Triangulacija povećava uverljivost nalaza.",
        "translation": "බහු මූලාශ්‍ර සසඳා බැලීම සොයාගැනීමේ විශ්වසනීයත්වය වැඩි කරයි."
      },
      {
        "word": "triangulacija",
        "reading": "ත්‍රියාංගුලාට්සියා",
        "meaning": "බහු මූලාශ්‍ර සසඳා තහවුරු කිරීම",
        "example": "Ograničenja treba navesti pre zaključka.",
        "translation": "නිගමනයට පෙර සීමාවන් සඳහන් කළ යුතුය."
      },
      {
        "word": "robustnost",
        "reading": "රොබුස්ත්නොස්ත්",
        "meaning": "ප්‍රතිඵලයේ ස්ථායිතාව",
        "example": "Odbrana odgovara na najjače prigovore.",
        "translation": "තර්ක ආරක්ෂාව ශක්තිමත්ම විවේචනවලට පිළිතුරු දෙයි."
      },
      {
        "word": "ograničenje",
        "reading": "ඔග්‍රානිචෙන්යේ",
        "meaning": "සීමාව",
        "example": "U analizi se izraz „ograničenje“ koristi kao precizan stručni pojam.",
        "translation": "විශ්ලේෂණයේදී “සීමාව” යන සංකල්පය නිශ්චිත විෂයමය පදයක් ලෙස භාවිත කරයි."
      },
      {
        "word": "doprinos",
        "reading": "දොප්‍රිනොස්",
        "meaning": "දායකත්වය",
        "example": "Autori objašnjavaju šta podrazumevaju pod pojmom „doprinos“.",
        "translation": "කතුවරු “දායකත්වය” යන සංකල්පයෙන් අදහස් කරන්නේ කුමක්දැයි පැහැදිලි කරති."
      },
      {
        "word": "odbrana",
        "reading": "ඔද්බ්‍රානා",
        "meaning": "තර්ක ආරක්ෂා කිරීම",
        "example": "Razumevanje izraza „odbrana“ pomaže u tumačenju rezultata.",
        "translation": "“තර්ක ආරක්ෂා කිරීම” තේරුම් ගැනීම ප්‍රතිඵල අර්ථකථනයට උපකාරී වේ."
      },
      {
        "word": "implikacija",
        "reading": "ඉම්ප්ලිකාට්සියා",
        "meaning": "ප්‍රතිවිපාකය",
        "example": "U završnom izveštaju pojam „implikacija“ treba upotrebiti dosledno.",
        "translation": "අවසාන වාර්තාවේ “ප්‍රතිවිපාකය” යන සංකල්පය එකම අර්ථයෙන් භාවිත කළ යුතුය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U stručnom diskursu razlikujte podatke, tumačenje i procenu. Tvrdnje ograničite prema dokazima, jasno označite perspektivu i povežite argumente bez gubitka nijansi.",
    "examples": [
      {
        "text": "Teza mora biti jasna i proverljiva.",
        "reading": "තේසා මොරා බිති යාස්නා ඉ ප්‍රොවෙර්ලිවා.",
        "meaning": "මූලික තර්කය පැහැදිලි හා පරීක්ෂා කළ හැකි විය යුතුය."
      },
      {
        "text": "Triangulacija povećava uverljivost nalaza.",
        "reading": "ත්‍රියාංගුලාට්සියා පොවෙචාවා උවෙර්ලිවොස්ත් නාලාසා.",
        "meaning": "බහු මූලාශ්‍ර සසඳා බැලීම සොයාගැනීමේ විශ්වසනීයත්වය වැඩි කරයි."
      },
      {
        "text": "Ograničenja treba navesti pre zaključka.",
        "reading": "ඔග්‍රානිචෙන්යා ත්‍රෙබා නාවෙස්ති ප්‍රෙ සාක්ල්යුච්කා.",
        "meaning": "නිගමනයට පෙර සීමාවන් සඳහන් කළ යුතුය."
      },
      {
        "text": "Odbrana odgovara na najjače prigovore.",
        "reading": "ඔද්බ්‍රානා ඔද්ගොවාරා නා නායියාචේ ප්‍රිගොවොරේ.",
        "meaning": "තර්ක ආරක්ෂාව ශක්තිමත්ම විවේචනවලට පිළිතුරු දෙයි."
      }
    ],
    "dialogue": [
      {
        "text": "Koji je glavni doprinos rada?",
        "reading": "කොයි යේ ග්ලාව්නි දොප්‍රිනොස් රාදා?",
        "meaning": "මෙම කාර්යයේ ප්‍රධාන දායකත්වය කුමක්ද?"
      },
      {
        "text": "Nova metoda i proverljiv skup podataka.",
        "reading": "නොවා මෙතොදා ඉ ප්‍රොවෙර්ලිව් ස්කුප් පොදතාකා.",
        "meaning": "නව ක්‍රමයක් සහ පරීක්ෂා කළ හැකි දත්ත කට්ටලයක්."
      },
      {
        "text": "Kako branite ograničenja?",
        "reading": "කාකො බ්‍රානිතේ ඔග්‍රානිචෙන්යා?",
        "meaning": "සීමාවන් පිළිබඳව ඔබ තර්ක කරන්නේ කෙසේද?"
      },
      {
        "text": "Otvoreno ih navodim i objašnjavam njihov uticaj.",
        "reading": "ඔත්වොරෙනො ඉහ් නාවොදිම් ඉ ඔබ්යෂ්න්යාවාම් නියහොව් උතිට්සඅයි.",
        "meaning": "ඒවා විවෘතව සඳහන් කර බලපෑම පැහැදිලි කරමි."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte i izaberite najpreciznije tumačenje.",
      "audio": "Teza mora biti jasna i proverljiva. Triangulacija povećava uverljivost nalaza. Ograničenja treba navesti pre zaključka. Odbrana odgovara na najjače prigovore.",
      "reading": "තේසා මොරා බිති යාස්නා ඉ ප්‍රොවෙර්ලිවා. ත්‍රියාංගුලාට්සියා පොවෙචාවා උවෙර්ලිවොස්ත් නාලාසා. ඔග්‍රානිචෙන්යා ත්‍රෙබා නාවෙස්ති ප්‍රෙ සාක්ල්යුච්කා. ඔද්බ්‍රානා ඔද්ගොවාරා නා නායියාචේ ප්‍රිගොවොරේ.",
      "options": [
        "Kontekst i dokazi nisu važni.",
        "Jedno tumačenje je uvek jedino moguće.",
        "මූලික තර්කය පැහැදිලි හා පරීක්ෂා කළ හැකි විය යුතුය. බහු මූලාශ්‍ර සසඳා බැලීම සොයාගැනීමේ විශ්වසනීයත්වය වැඩි කරයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji stručni izraz najbolje opisuje temu ove lekcije?",
        "options": [
          "robustnost",
          "odbrana",
          "teza"
        ],
        "answer": 2,
        "explanation": "teza je ključni izraz ove teme."
      },
      {
        "prompt": "Izaberite pojam koji dopunjuje glavni izraz.",
        "options": [
          "doprinos",
          "triangulacija",
          "implikacija"
        ],
        "answer": 0,
        "explanation": "doprinos je važan povezani pojam."
      },
      {
        "prompt": "Šta je najvažnije pri tumačenju složenih podataka?",
        "options": [
          "Zanemariti alternativna objašnjenja",
          "Razmotriti kontekst i ograničenja",
          "Pretpostavku predstaviti kao činjenicu"
        ],
        "answer": 1,
        "explanation": "Kontekst i ograničenja sprečavaju preterane zaključke."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nedostatak dokaza",
          "Ukloniti sve ograde",
          "Precizno navesti stepen sigurnosti"
        ],
        "answer": 2,
        "explanation": "Precizno ograđivanje povećava pouzdanost argumenta."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l31",
    "unit": "C2 · Napredna retorika i konceptualna metafora",
    "title": "C2 · 31 · Napredna retorika i konceptualna metafora",
    "objective": "Analizirajte kako retoričke figure i konceptualne metafore usmeravaju argumentaciju.",
    "vocabulary": [
      {
        "word": "metafora",
        "reading": "මෙතාෆොරා",
        "meaning": "රූපකය",
        "example": "Metafora pretvara apstraktan problem u razumljivu sliku.",
        "translation": "රූපකය සංකීර්ණ ගැටලුවක් තේරුම්ගත හැකි රූපයක් බවට පත් කරයි."
      },
      {
        "word": "metonimija",
        "reading": "මෙතොනිමියා",
        "meaning": "සම්බන්ධ පද ආදේශය",
        "example": "Metonimija povezuje instituciju sa njenim predstavnicima.",
        "translation": "සම්බන්ධ පද ආදේශය ආයතනයක් එහි නියෝජිතයන් සමඟ සම්බන්ධ කරයි."
      },
      {
        "word": "hiperbola",
        "reading": "හිපර්බොලා",
        "meaning": "අතිශයෝක්තිය",
        "example": "Antiteza ističe razliku između dveju pozicija.",
        "translation": "විරුද්ධ අදහස් තැබීමෙන් ස්ථාවර දෙකක වෙනස ඉස්මතු කරයි."
      },
      {
        "word": "litota",
        "reading": "ලිතොතා",
        "meaning": "අවමෝක්තිය",
        "example": "Retorički okvir utiče na to kako publika procenjuje dokaz.",
        "translation": "වාග්මය රාමුව ප්‍රේක්ෂකයා සාක්ෂි ඇගයෙන ආකාරයට බලපායි."
      },
      {
        "word": "antiteza",
        "reading": "අන්තිතේසා",
        "meaning": "විරුද්ධ අදහස් තැබීම",
        "example": "U izveštaju se pojam „antiteza“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “විරුද්ධ අදහස් තැබීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "paralelizam",
        "reading": "පාරාලෙලිසාම්",
        "meaning": "සමාන්තර වාක්‍ය රටාව",
        "example": "Autori koriste izraz „paralelizam“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “සමාන්තර වාක්‍ය රටාව” යන පදය භාවිත කරති."
      },
      {
        "word": "okvirivanje",
        "reading": "ඔක්විර්වාන්යේ",
        "meaning": "අර්ථ රාමුව සැකසීම",
        "example": "Razumevanje pojma „okvirivanje“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අර්ථ රාමුව සැකසීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "argumentativni potez",
        "reading": "අර්ගුමෙන්තාතිව්නි පොතෙස්",
        "meaning": "තර්කමය පියවර",
        "example": "U zaključku se jasno navodi kako se „argumentativni potez“ primenjuje.",
        "translation": "නිගමනයේදී “තර්කමය පියවර” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U složenom stručnom iskazu precizno odredite odnose među pojmovima, uslovima i zaključcima. Razlikujte činjenice od tumačenja, navedite ograničenja i prilagodite izbor reči publici i komunikacionoj svrsi.",
    "examples": [
      {
        "text": "Metafora pretvara apstraktan problem u razumljivu sliku.",
        "reading": "මෙතාෆොරා ප්‍රෙත්වාරා අප්ස්ත්‍රාක්තාන් ප්‍රොබ්ලෙම් උ රාසුම්ලියිවු ස්ලිකු.",
        "meaning": "රූපකය සංකීර්ණ ගැටලුවක් තේරුම්ගත හැකි රූපයක් බවට පත් කරයි."
      },
      {
        "text": "Metonimija povezuje instituciju sa njenim predstavnicima.",
        "reading": "මෙතොනිමියා පොවෙසුයේ ඉන්ස්තිතුට්සියු සා න්යෙනිම් ප්‍රෙද්ස්තාව්නිට්සිමා.",
        "meaning": "සම්බන්ධ පද ආදේශය ආයතනයක් එහි නියෝජිතයන් සමඟ සම්බන්ධ කරයි."
      },
      {
        "text": "Antiteza ističe razliku između dveju pozicija.",
        "reading": "අන්තිතේසා ඉස්තිචේ රාස්ලිකු ඉස්මෙජු ද්වේයු පොසිට්සියා.",
        "meaning": "විරුද්ධ අදහස් තැබීමෙන් ස්ථාවර දෙකක වෙනස ඉස්මතු කරයි."
      },
      {
        "text": "Retorički okvir utiče na to kako publika procenjuje dokaz.",
        "reading": "රෙතොරිච්කි ඔක්විර් උතිචේ නා තො කාකො පුබ්ලිකා ප්‍රොට්සෙන්යුයේ දොකාස්.",
        "meaning": "වාග්මය රාමුව ප්‍රේක්ෂකයා සාක්ෂි ඇගයෙන ආකාරයට බලපායි."
      }
    ],
    "dialogue": [
      {
        "text": "Zašto koristite tu metaforu?",
        "reading": "සාෂ්තො කොරිස්තිතේ තු මෙතාෆොරු?",
        "meaning": "ඔබ එම රූපකය භාවිත කරන්නේ ඇයි?"
      },
      {
        "text": "Da bih složen odnos učinio jasnijim.",
        "reading": "දා බිහ් ස්ලොෂෙන් ඔද්නොස් උචිනියො යාස්නියිම්.",
        "meaning": "සංකීර්ණ සම්බන්ධය පැහැදිලි කිරීමටයි."
      },
      {
        "text": "Da li okvir menja zaključak?",
        "reading": "ඩා ලි ඔක්විර් මෙන්යා සාක්ල්යුචාක්?",
        "meaning": "රාමුව නිගමනය වෙනස් කරනවාද?"
      },
      {
        "text": "Može promeniti tumačenje istih činjenica.",
        "reading": "මොෂෙ ප්‍රොමෙනිති තුමාචෙන්යේ ඉස්තිහ් චිනියෙනිට්සා.",
        "meaning": "එකම කරුණු අර්ථකථනය කරන ආකාරය වෙනස් කළ හැක."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte iskaz i izaberite najpreciznije tumačenje.",
      "audio": "Metafora pretvara apstraktan problem u razumljivu sliku. Metonimija povezuje instituciju sa njenim predstavnicima. Antiteza ističe razliku između dveju pozicija. Retorički okvir utiče na to kako publika procenjuje dokaz.",
      "reading": "මෙතාෆොරා ප්‍රෙත්වාරා අප්ස්ත්‍රාක්තාන් ප්‍රොබ්ලෙම් උ රාසුම්ලියිවු ස්ලිකු. මෙතොනිමියා පොවෙසුයේ ඉන්ස්තිතුට්සියු සා න්යෙනිම් ප්‍රෙද්ස්තාව්නිට්සිමා. අන්තිතේසා ඉස්තිචේ රාස්ලිකු ඉස්මෙජු ද්වේයු පොසිට්සියා. රෙතොරිච්කි ඔක්විර් උතිචේ නා තො කාකො පුබ්ලිකා ප්‍රොට්සෙන්යුයේ දොකාස්.",
      "options": [
        "රූපකය සංකීර්ණ ගැටලුවක් තේරුම්ගත හැකි රූපයක් බවට පත් කරයි. සම්බන්ධ පද ආදේශය ආයතනයක් එහි නියෝජිතයන් සමඟ සම්බන්ධ කරයි.",
        "Kontekst nije važan za tumačenje.",
        "Svaka tvrdnja je apsolutno sigurna."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji izraz je ključan za temu ove lekcije?",
        "options": [
          "metafora",
          "litota",
          "okvirivanje"
        ],
        "answer": 0,
        "explanation": "metafora je ključni pojam ove teme."
      },
      {
        "prompt": "Koji pojam je najbliže povezan sa glavnim izrazom?",
        "options": [
          "hiperbola",
          "paralelizam",
          "argumentativni potez"
        ],
        "answer": 1,
        "explanation": "paralelizam je važan povezani pojam."
      },
      {
        "prompt": "Šta je najbolji pristup složenom iskazu?",
        "options": [
          "Zanemariti alternativna tumačenja",
          "Pretpostavku prikazati kao činjenicu",
          "Razmotriti kontekst i ograničenja"
        ],
        "answer": 2,
        "explanation": "Kontekst i ograničenja sprečavaju neosnovane zaključke."
      },
      {
        "prompt": "Kako treba izraziti neizvesnost?",
        "options": [
          "Precizno označiti stepen sigurnosti",
          "Sakriti nedostatak dokaza",
          "Ukloniti sve ograde"
        ],
        "answer": 0,
        "explanation": "Precizno označavanje neizvesnosti povećava pouzdanost."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l32",
    "unit": "C2 · Ugovorni jezik i preciznost normativnog teksta",
    "title": "C2 · 32 · Ugovorni jezik i preciznost normativnog teksta",
    "objective": "Prepoznajte obaveze, izuzetke i uslove u složenim ugovornim odredbama.",
    "vocabulary": [
      {
        "word": "odredba",
        "reading": "ඔද්‍රෙද්බා",
        "meaning": "ගිවිසුම් වගන්තිය",
        "example": "Odredba stupa na snagu nakon potpisivanja.",
        "translation": "අත්සන් කිරීමෙන් පසු වගන්තිය බලපැවැත්වේ."
      },
      {
        "word": "obaveza",
        "reading": "ඔබාවෙසා",
        "meaning": "බැඳීම",
        "example": "Izuzetak se primenjuje samo pod navedenim uslovima.",
        "translation": "ව්‍යතිරේකය සඳහන් කොන්දේසි යටතේ පමණක් යෙදේ."
      },
      {
        "word": "izuzetak",
        "reading": "ඉසුසෙතාක්",
        "meaning": "ව්‍යතිරේකය",
        "example": "Nejasna formulacija može izazvati spor.",
        "translation": "අපැහැදිලි වචන භාවිතය ආරවුලක් ඇති කළ හැක."
      },
      {
        "word": "uslov",
        "reading": "උස්ලොව්",
        "meaning": "කොන්දේසිය",
        "example": "Tekst mora biti usklađen sa važećim propisima.",
        "translation": "පාඨය බලපැවැත්වෙන නීති සමඟ අනුකූල විය යුතුය."
      },
      {
        "word": "nadležnost",
        "reading": "නාද්ලෙෂ්නොස්ත්",
        "meaning": "අධිකරණ බලය",
        "example": "U izveštaju se pojam „nadležnost“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “අධිකරණ බලය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "ništavost",
        "reading": "නිෂ්තාවොස්ත්",
        "meaning": "අවලංගුභාවය",
        "example": "Autori koriste izraz „ništavost“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “අවලංගුභාවය” යන පදය භාවිත කරති."
      },
      {
        "word": "tumačenje",
        "reading": "තුමාචෙන්යේ",
        "meaning": "අර්ථකථනය",
        "example": "Razumevanje pojma „tumačenje“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අර්ථකථනය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "usklađenost",
        "reading": "උස්ක්ලාජෙනොස්ත්",
        "meaning": "අනුකූලතාව",
        "example": "U zaključku se jasno navodi kako se „usklađenost“ primenjuje.",
        "translation": "නිගමනයේදී “අනුකූලතාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U složenom stručnom iskazu precizno odredite odnose među pojmovima, uslovima i zaključcima. Razlikujte činjenice od tumačenja, navedite ograničenja i prilagodite izbor reči publici i komunikacionoj svrsi.",
    "examples": [
      {
        "text": "Odredba stupa na snagu nakon potpisivanja.",
        "reading": "ඔද්‍රෙද්බා ස්තුපා නා ස්නාගු නාකොන් පොත්පිසිවාන්යා.",
        "meaning": "අත්සන් කිරීමෙන් පසු වගන්තිය බලපැවැත්වේ."
      },
      {
        "text": "Izuzetak se primenjuje samo pod navedenim uslovima.",
        "reading": "ඉසුසෙතාක් සේ ප්‍රිමෙන්යුයේ සාමො පොද් නාවෙදෙනිම් උස්ලොවිමා.",
        "meaning": "ව්‍යතිරේකය සඳහන් කොන්දේසි යටතේ පමණක් යෙදේ."
      },
      {
        "text": "Nejasna formulacija može izazvati spor.",
        "reading": "නෙයාස්නා ෆොර්මුලාට්සියා මොෂෙ ඉස්ඇස්වාති ස්පොර්.",
        "meaning": "අපැහැදිලි වචන භාවිතය ආරවුලක් ඇති කළ හැක."
      },
      {
        "text": "Tekst mora biti usklađen sa važećim propisima.",
        "reading": "තෙක්ස්ත් මොරා බිති උස්ක්ලාජෙන් සා වාෂෙචිම් ප්‍රොපිසිමා.",
        "meaning": "පාඨය බලපැවැත්වෙන නීති සමඟ අනුකූල විය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Da li ova obaveza ima izuzetak?",
        "reading": "ඩා ලි ඔවා ඔබාවෙසා ඉමා ඉසුසෙතාක්?",
        "meaning": "මෙම බැඳීමට ව්‍යතිරේකයක් තිබෙනවාද?"
      },
      {
        "text": "Ima, ali samo u vanrednim okolnostima.",
        "reading": "ඉමා, අලි සාමො උ වාන්‍රෙද්නිම් ඔකොල්නොස්තිමා.",
        "meaning": "තිබෙනවා, නමුත් අසාමාන්‍ය තත්ත්වයන්හි පමණයි."
      },
      {
        "text": "Ko tumači spornu odredbu?",
        "reading": "කො තුමාචි ස්පොර්නු ඔද්‍රෙද්බු?",
        "meaning": "විවාදාත්මක වගන්තිය අර්ථකථනය කරන්නේ කවුද?"
      },
      {
        "text": "Nadležni organ, u skladu sa zakonom.",
        "reading": "නාද්ලෙෂ්නි ඔර්ගාන්, උ ස්ක්ලාදු සා සාකොනොම්.",
        "meaning": "නීතියට අනුව බලයලත් ආයතනයයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte iskaz i izaberite najpreciznije tumačenje.",
      "audio": "Odredba stupa na snagu nakon potpisivanja. Izuzetak se primenjuje samo pod navedenim uslovima. Nejasna formulacija može izazvati spor. Tekst mora biti usklađen sa važećim propisima.",
      "reading": "ඔද්‍රෙද්බා ස්තුපා නා ස්නාගු නාකොන් පොත්පිසිවාන්යා. ඉසුසෙතාක් සේ ප්‍රිමෙන්යුයේ සාමො පොද් නාවෙදෙනිම් උස්ලොවිමා. නෙයාස්නා ෆොර්මුලාට්සියා මොෂෙ ඉස්ඇස්වාති ස්පොර්. තෙක්ස්ත් මොරා බිති උස්ක්ලාජෙන් සා වාෂෙචිම් ප්‍රොපිසිමා.",
      "options": [
        "Kontekst nije važan za tumačenje.",
        "අත්සන් කිරීමෙන් පසු වගන්තිය බලපැවැත්වේ. ව්‍යතිරේකය සඳහන් කොන්දේසි යටතේ පමණක් යෙදේ.",
        "Svaka tvrdnja je apsolutno sigurna."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji izraz je ključan za temu ove lekcije?",
        "options": [
          "uslov",
          "odredba",
          "tumačenje"
        ],
        "answer": 1,
        "explanation": "odredba je ključni pojam ove teme."
      },
      {
        "prompt": "Koji pojam je najbliže povezan sa glavnim izrazom?",
        "options": [
          "izuzetak",
          "usklađenost",
          "ništavost"
        ],
        "answer": 2,
        "explanation": "ništavost je važan povezani pojam."
      },
      {
        "prompt": "Šta je najbolji pristup složenom iskazu?",
        "options": [
          "Razmotriti kontekst i ograničenja",
          "Zanemariti alternativna tumačenja",
          "Pretpostavku prikazati kao činjenicu"
        ],
        "answer": 0,
        "explanation": "Kontekst i ograničenja sprečavaju neosnovane zaključke."
      },
      {
        "prompt": "Kako treba izraziti neizvesnost?",
        "options": [
          "Sakriti nedostatak dokaza",
          "Precizno označiti stepen sigurnosti",
          "Ukloniti sve ograde"
        ],
        "answer": 1,
        "explanation": "Precizno označavanje neizvesnosti povećava pouzdanost."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l33",
    "unit": "C2 · Multimodalna komunikacija i semiotika",
    "title": "C2 · 33 · Multimodalna komunikacija i semiotika",
    "objective": "Tumačite značenje koje nastaje kombinovanjem teksta, slike, zvuka i rasporeda.",
    "vocabulary": [
      {
        "word": "semiotika",
        "reading": "සෙමියොතිකා",
        "meaning": "සංකේත විද්‍යාව",
        "example": "Raspored elemenata usmerava pogled čitaoca.",
        "translation": "අංග සැකැස්ම පාඨකයාගේ බැල්ම යොමු කරයි."
      },
      {
        "word": "modalitet",
        "reading": "මොදාලිතෙත්",
        "meaning": "සන්නිවේදන මාධ්‍ය ආකාරය",
        "example": "Slika može dopuniti, ali i osporiti tekst.",
        "translation": "රූපයක් පාඨය පූරණය කිරීමටත් අභියෝග කිරීමටත් හැක."
      },
      {
        "word": "vizuelna hijerarhija",
        "reading": "විසුඑල්නා හි‍යෙරාර්හියා",
        "meaning": "දෘශ්‍ය ප්‍රමුඛතා අනුපිළිවෙළ",
        "example": "Značenje nastaje kroz odnos različitih modaliteta.",
        "translation": "විවිධ මාධ්‍ය ආකාර අතර සම්බන්ධයෙන් අර්ථය උපදියි."
      },
      {
        "word": "ikonografija",
        "reading": "ඉකොනොග්‍රාෆියා",
        "meaning": "රූප සංකේත පද්ධතිය",
        "example": "Sinhronizacija zvuka i slike menja doživljaj poruke.",
        "translation": "ශබ්දය හා රූපය සමමුහුර්ත කිරීම පණිවිඩයේ අත්දැකීම වෙනස් කරයි."
      },
      {
        "word": "tipografija",
        "reading": "තිපොග්‍රාෆියා",
        "meaning": "අකුරු සැලසුම",
        "example": "U izveštaju se pojam „tipografija“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “අකුරු සැලසුම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "kompozicija",
        "reading": "කොම්පොසිට්සියා",
        "meaning": "සංයෝජනය",
        "example": "Autori koriste izraz „kompozicija“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “සංයෝජනය” යන පදය භාවිත කරති."
      },
      {
        "word": "sinhronizacija",
        "reading": "සින්ක්‍රොනිසාට්සියා",
        "meaning": "කාල සමමුහුර්තකරණය",
        "example": "Razumevanje pojma „sinhronizacija“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “කාල සමමුහුර්තකරණය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "intermodalnost",
        "reading": "ඉන්ටර්මොදාල්නොස්ත්",
        "meaning": "මාධ්‍ය අතර අන්තර්ක්‍රියාව",
        "example": "U zaključku se jasno navodi kako se „intermodalnost“ primenjuje.",
        "translation": "නිගමනයේදී “මාධ්‍ය අතර අන්තර්ක්‍රියාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U složenom stručnom iskazu precizno odredite odnose među pojmovima, uslovima i zaključcima. Razlikujte činjenice od tumačenja, navedite ograničenja i prilagodite izbor reči publici i komunikacionoj svrsi.",
    "examples": [
      {
        "text": "Raspored elemenata usmerava pogled čitaoca.",
        "reading": "රාස්පොරෙද් එලෙමෙනාතා උස්මෙරාවා පොග්ලෙද් චිතාඔට්සා.",
        "meaning": "අංග සැකැස්ම පාඨකයාගේ බැල්ම යොමු කරයි."
      },
      {
        "text": "Slika može dopuniti, ali i osporiti tekst.",
        "reading": "ස්ලිකා මොෂෙ දොපුනිති, අලි ඉ ඔස්පොරිති තෙක්ස්ත්.",
        "meaning": "රූපයක් පාඨය පූරණය කිරීමටත් අභියෝග කිරීමටත් හැක."
      },
      {
        "text": "Značenje nastaje kroz odnos različitih modaliteta.",
        "reading": "ස්නාචෙන්යේ නාස්තායේ ක්‍රොස් ඔද්නොස් රාස්ලිචිතිහ් මොදාලිතෙතා.",
        "meaning": "විවිධ මාධ්‍ය ආකාර අතර සම්බන්ධයෙන් අර්ථය උපදියි."
      },
      {
        "text": "Sinhronizacija zvuka i slike menja doživljaj poruke.",
        "reading": "සින්ක්‍රොනිසාට්සියා ස්වුකා ඉ ස්ලිකේ මෙන්යා දොෂිව්ලායි පොරුකේ.",
        "meaning": "ශබ්දය හා රූපය සමමුහුර්ත කිරීම පණිවිඩයේ අත්දැකීම වෙනස් කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Zašto je naslov vizuelno istaknut?",
        "reading": "සාෂ්තො යේ නාස්ලොව් විසුඑල්නො ඉස්තාක්නුත්?",
        "meaning": "මාතෘකාව දෘශ්‍යමය ලෙස කැපී පෙනෙන්නේ ඇයි?"
      },
      {
        "text": "On određuje početnu tačku čitanja.",
        "reading": "ඔන් ඔද්‍රෙජුයේ පොචෙත්නු තාච්කු චිතාන්යා.",
        "meaning": "එය කියවීමේ ආරම්භක ස්ථානය තීරණය කරයි."
      },
      {
        "text": "Da li fotografija potvrđuje tekst?",
        "reading": "ඩා ලි ෆොතොග්‍රාෆියා පොත්ව්ර්ජුයේ තෙක්ස්ත්?",
        "meaning": "ඡායාරූපය පාඨය තහවුරු කරනවාද?"
      },
      {
        "text": "Ne nužno; njen kontekst je presudan.",
        "reading": "නේ නුෂ්නො; න්යෙන් කොන්ටෙක්ස්ත් යේ ප්‍රෙසුදාන්.",
        "meaning": "අනිවාර්යයෙන්ම නැහැ; එහි සන්දර්භය තීරණාත්මකයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte iskaz i izaberite najpreciznije tumačenje.",
      "audio": "Raspored elemenata usmerava pogled čitaoca. Slika može dopuniti, ali i osporiti tekst. Značenje nastaje kroz odnos različitih modaliteta. Sinhronizacija zvuka i slike menja doživljaj poruke.",
      "reading": "රාස්පොරෙද් එලෙමෙනාතා උස්මෙරාවා පොග්ලෙද් චිතාඔට්සා. ස්ලිකා මොෂෙ දොපුනිති, අලි ඉ ඔස්පොරිති තෙක්ස්ත්. ස්නාචෙන්යේ නාස්තායේ ක්‍රොස් ඔද්නොස් රාස්ලිචිතිහ් මොදාලිතෙතා. සින්ක්‍රොනිසාට්සියා ස්වුකා ඉ ස්ලිකේ මෙන්යා දොෂිව්ලායි පොරුකේ.",
      "options": [
        "Kontekst nije važan za tumačenje.",
        "Svaka tvrdnja je apsolutno sigurna.",
        "අංග සැකැස්ම පාඨකයාගේ බැල්ම යොමු කරයි. රූපයක් පාඨය පූරණය කිරීමටත් අභියෝග කිරීමටත් හැක."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji izraz je ključan za temu ove lekcije?",
        "options": [
          "ikonografija",
          "sinhronizacija",
          "semiotika"
        ],
        "answer": 2,
        "explanation": "semiotika je ključni pojam ove teme."
      },
      {
        "prompt": "Koji pojam je najbliže povezan sa glavnim izrazom?",
        "options": [
          "kompozicija",
          "vizuelna hijerarhija",
          "intermodalnost"
        ],
        "answer": 0,
        "explanation": "kompozicija je važan povezani pojam."
      },
      {
        "prompt": "Šta je najbolji pristup složenom iskazu?",
        "options": [
          "Zanemariti alternativna tumačenja",
          "Razmotriti kontekst i ograničenja",
          "Pretpostavku prikazati kao činjenicu"
        ],
        "answer": 1,
        "explanation": "Kontekst i ograničenja sprečavaju neosnovane zaključke."
      },
      {
        "prompt": "Kako treba izraziti neizvesnost?",
        "options": [
          "Sakriti nedostatak dokaza",
          "Ukloniti sve ograde",
          "Precizno označiti stepen sigurnosti"
        ],
        "answer": 2,
        "explanation": "Precizno označavanje neizvesnosti povećava pouzdanost."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l34",
    "unit": "C2 · Računarska lingvistika i pristrasnost jezičkih modela",
    "title": "C2 · 34 · Računarska lingvistika i pristrasnost jezičkih modela",
    "objective": "Procijenite ograničenja automatizovane obrade jezika i izvore sistematske pristrasnosti.",
    "vocabulary": [
      {
        "word": "tokenizacija",
        "reading": "තොකෙනිසාට්සියා",
        "meaning": "පද කොටස්වලට බෙදීම",
        "example": "Model nasleđuje obrasce prisutne u podacima za obuku.",
        "translation": "ආකෘතිය පුහුණු දත්තවල පවතින රටා උරුම කරගනී."
      },
      {
        "word": "korpus za obuku",
        "reading": "කොර්පුස් සා ඔබුකු",
        "meaning": "පුහුණු දත්ත සමුදාය",
        "example": "Retki dijalekti mogu biti slabije zastupljeni.",
        "translation": "දුර්ලභ උපභාෂා අඩුවෙන් නියෝජනය විය හැක."
      },
      {
        "word": "pristrasnost",
        "reading": "ප්‍රිස්ත්‍රාස්නොස්ත්",
        "meaning": "පක්ෂපාතීත්වය",
        "example": "Visok rezultat ne garantuje pouzdanost u svakom kontekstu.",
        "translation": "ඉහළ ලකුණක් සෑම සන්දර්භයකම විශ්වසනීයත්වය සහතික නොකරයි."
      },
      {
        "word": "halucinacija",
        "reading": "හලුට්සිනට්සියා",
        "meaning": "ව්‍යාජ ජනනය",
        "example": "Evaluacija mora uključiti različite govorne zajednice.",
        "translation": "ඇගයීමට විවිධ කථන ප්‍රජාවන් ඇතුළත් විය යුතුය."
      },
      {
        "word": "evaluacija",
        "reading": "එවාලුආට්සියා",
        "meaning": "ඇගයීම",
        "example": "U izveštaju se pojam „evaluacija“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ඇගයීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "generalizacija",
        "reading": "ජෙනෙරාලිසාට්සියා",
        "meaning": "සාමාන්‍යකරණය",
        "example": "Autori koriste izraz „generalizacija“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “සාමාන්‍යකරණය” යන පදය භාවිත කරති."
      },
      {
        "word": "transparentnost",
        "reading": "ත්‍රාන්ස්පාරෙන්ත්නොස්ත්",
        "meaning": "විනිවිදභාවය",
        "example": "Razumevanje pojma „transparentnost“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “විනිවිදභාවය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "robustnost",
        "reading": "රොබුස්ත්නොස්ත්",
        "meaning": "ප්‍රතිරෝධී ස්ථායිතාව",
        "example": "U zaključku se jasno navodi kako se „robustnost“ primenjuje.",
        "translation": "නිගමනයේදී “ප්‍රතිරෝධී ස්ථායිතාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U složenom stručnom iskazu precizno odredite odnose među pojmovima, uslovima i zaključcima. Razlikujte činjenice od tumačenja, navedite ograničenja i prilagodite izbor reči publici i komunikacionoj svrsi.",
    "examples": [
      {
        "text": "Model nasleđuje obrasce prisutne u podacima za obuku.",
        "reading": "මොදෙල් නාස්ලෙජුයේ ඔබ්‍රාස්ට්සේ ප්‍රිසුත්නේ උ පොදට්සිමා සා ඔබුකු.",
        "meaning": "ආකෘතිය පුහුණු දත්තවල පවතින රටා උරුම කරගනී."
      },
      {
        "text": "Retki dijalekti mogu biti slabije zastupljeni.",
        "reading": "රෙත්කි දියාලෙක්ති මොගු බිති ස්ලාබියේ සාස්තුප්ලෙනි.",
        "meaning": "දුර්ලභ උපභාෂා අඩුවෙන් නියෝජනය විය හැක."
      },
      {
        "text": "Visok rezultat ne garantuje pouzdanost u svakom kontekstu.",
        "reading": "විසොක් රෙසුල්තාත් නේ ගාරාන්තුයේ පොඋස්දානොස්ත් උ ස්වාකොම් කොන්ටෙක්ස්තු.",
        "meaning": "ඉහළ ලකුණක් සෑම සන්දර්භයකම විශ්වසනීයත්වය සහතික නොකරයි."
      },
      {
        "text": "Evaluacija mora uključiti različite govorne zajednice.",
        "reading": "එවාලුආට්සියා මොරා උක්ල්යුචිති රාස්ලිචිතේ ගොවොර්නේ සායෙද්නිට්සේ.",
        "meaning": "ඇගයීමට විවිධ කථන ප්‍රජාවන් ඇතුළත් විය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Kako proveravamo pristrasnost modela?",
        "reading": "කාකො ප්‍රොවෙරාවාමො ප්‍රිස්ත්‍රාස්නොස්ත් මොදෙලා?",
        "meaning": "ආකෘතියේ පක්ෂපාතීත්වය පරීක්ෂා කරන්නේ කෙසේද?"
      },
      {
        "text": "Testiramo ga na raznovrsnim podacima.",
        "reading": "තෙස්තිරාමො ගා නා රාස්නොව්ර්ස්නිම් පොදට්සිමා.",
        "meaning": "විවිධ දත්ත මත එය පරීක්ෂා කරමු."
      },
      {
        "text": "Da li je objašnjenje uvek tačno?",
        "reading": "ඩා ලි යේ ඔබ්යෂ්න්යේ උවෙක් තාච්නො?",
        "meaning": "පැහැදිලි කිරීම සැමවිටම නිවැරදිද?"
      },
      {
        "text": "Ne; rezultate treba nezavisno proveriti.",
        "reading": "නේ; රෙසුල්තතේ ත්‍රෙබා නෙසාවිස්නො ප්‍රොවෙරිති.",
        "meaning": "නැහැ; ප්‍රතිඵල ස්වාධීනව පරීක්ෂා කළ යුතුයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte iskaz i izaberite najpreciznije tumačenje.",
      "audio": "Model nasleđuje obrasce prisutne u podacima za obuku. Retki dijalekti mogu biti slabije zastupljeni. Visok rezultat ne garantuje pouzdanost u svakom kontekstu. Evaluacija mora uključiti različite govorne zajednice.",
      "reading": "මොදෙල් නාස්ලෙජුයේ ඔබ්‍රාස්ට්සේ ප්‍රිසුත්නේ උ පොදට්සිමා සා ඔබුකු. රෙත්කි දියාලෙක්ති මොගු බිති ස්ලාබියේ සාස්තුප්ලෙනි. විසොක් රෙසුල්තාත් නේ ගාරාන්තුයේ පොඋස්දානොස්ත් උ ස්වාකොම් කොන්ටෙක්ස්තු. එවාලුආට්සියා මොරා උක්ල්යුචිති රාස්ලිචිතේ ගොවොර්නේ සායෙද්නිට්සේ.",
      "options": [
        "ආකෘතිය පුහුණු දත්තවල පවතින රටා උරුම කරගනී. දුර්ලභ උපභාෂා අඩුවෙන් නියෝජනය විය හැක.",
        "Kontekst nije važan za tumačenje.",
        "Svaka tvrdnja je apsolutno sigurna."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji izraz je ključan za temu ove lekcije?",
        "options": [
          "tokenizacija",
          "halucinacija",
          "transparentnost"
        ],
        "answer": 0,
        "explanation": "tokenizacija je ključni pojam ove teme."
      },
      {
        "prompt": "Koji pojam je najbliže povezan sa glavnim izrazom?",
        "options": [
          "pristrasnost",
          "generalizacija",
          "robustnost"
        ],
        "answer": 1,
        "explanation": "generalizacija je važan povezani pojam."
      },
      {
        "prompt": "Šta je najbolji pristup složenom iskazu?",
        "options": [
          "Zanemariti alternativna tumačenja",
          "Pretpostavku prikazati kao činjenicu",
          "Razmotriti kontekst i ograničenja"
        ],
        "answer": 2,
        "explanation": "Kontekst i ograničenja sprečavaju neosnovane zaključke."
      },
      {
        "prompt": "Kako treba izraziti neizvesnost?",
        "options": [
          "Precizno označiti stepen sigurnosti",
          "Sakriti nedostatak dokaza",
          "Ukloniti sve ograde"
        ],
        "answer": 0,
        "explanation": "Precizno označavanje neizvesnosti povećava pouzdanost."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l35",
    "unit": "C2 · Promena registra i strateško prebacivanje koda",
    "title": "C2 · 35 · Promena registra i strateško prebacivanje koda",
    "objective": "Prilagodite jezički registar publici, situaciji i profesionalnoj ulozi.",
    "vocabulary": [
      {
        "word": "registar",
        "reading": "රෙගිස්තාර්",
        "meaning": "භාෂා භාවිත මට්ටම",
        "example": "Registar se menja u zavisnosti od sagovornika.",
        "translation": "සංවාදකයා අනුව භාෂා භාවිත මට්ටම වෙනස් වේ."
      },
      {
        "word": "prebacivanje koda",
        "reading": "ප්‍රෙබාට්සිවාන්යේ කොදා",
        "meaning": "භාෂා අතර මාරුවීම",
        "example": "Prebacivanje koda može označiti pripadnost grupi.",
        "translation": "භාෂා මාරුවීම කණ්ඩායමකට අයත් බව පෙන්විය හැක."
      },
      {
        "word": "stilistička doslednost",
        "reading": "ස්තිලිස්තිච්කා දොස්ලෙද්නොස්ත්",
        "meaning": "ශෛලීය අඛණ්ඩතාව",
        "example": "Žargon je koristan samo ako ga publika razume.",
        "translation": "ප්‍රේක්ෂකයාට තේරේ නම් පමණක් පාරිභාෂික භාෂාව ප්‍රයෝජනවත්ය."
      },
      {
        "word": "formalnost",
        "reading": "ෆොර්මාල්නොස්ත්",
        "meaning": "විධිමත්භාවය",
        "example": "Doslednost ne znači odsustvo prilagođavanja.",
        "translation": "අඛණ්ඩතාව යනු අනුවර්තනය නොකිරීම නොවේ."
      },
      {
        "word": "kolokvijalizam",
        "reading": "කොලොක්වියාල්ලිසාම්",
        "meaning": "කථන ව්‍යවහාරය",
        "example": "U izveštaju se pojam „kolokvijalizam“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “කථන ව්‍යවහාරය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "profesionalni žargon",
        "reading": "ප්‍රොෆෙසියොනාල්නි ෂාර්ගොන්",
        "meaning": "වෘත්තීය පාරිභාෂික භාෂාව",
        "example": "Autori koriste izraz „profesionalni žargon“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “වෘත්තීය පාරිභාෂික භාෂාව” යන පදය භාවිත කරති."
      },
      {
        "word": "prilagođavanje",
        "reading": "ප්‍රිලාගොජාවාන්යේ",
        "meaning": "අනුවර්තනය",
        "example": "Razumevanje pojma „prilagođavanje“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අනුවර්තනය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "identitetski signal",
        "reading": "ඉදෙන්තිතෙත්ස්කි සිග්නාල්",
        "meaning": "අනන්‍යතා සංඥාව",
        "example": "U zaključku se jasno navodi kako se „identitetski signal“ primenjuje.",
        "translation": "නිගමනයේදී “අනන්‍යතා සංඥාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U složenom stručnom iskazu precizno odredite odnose među pojmovima, uslovima i zaključcima. Razlikujte činjenice od tumačenja, navedite ograničenja i prilagodite izbor reči publici i komunikacionoj svrsi.",
    "examples": [
      {
        "text": "Registar se menja u zavisnosti od sagovornika.",
        "reading": "රෙගිස්තාර් සේ මෙන්යා උ සාවිස්නොස්ති ඔද් සාගොවොර්නිකා.",
        "meaning": "සංවාදකයා අනුව භාෂා භාවිත මට්ටම වෙනස් වේ."
      },
      {
        "text": "Prebacivanje koda može označiti pripadnost grupi.",
        "reading": "ප්‍රෙබාට්සිවාන්යේ කොදා මොෂෙ ඔස්නාචිති ප්‍රිපද්නොස්ත් ගෘපි.",
        "meaning": "භාෂා මාරුවීම කණ්ඩායමකට අයත් බව පෙන්විය හැක."
      },
      {
        "text": "Žargon je koristan samo ako ga publika razume.",
        "reading": "ෂාර්ගොන් යේ කොරිස්තාන් සාමො ආකො ගා පුබ්ලිකා රාසුමේ.",
        "meaning": "ප්‍රේක්ෂකයාට තේරේ නම් පමණක් පාරිභාෂික භාෂාව ප්‍රයෝජනවත්ය."
      },
      {
        "text": "Doslednost ne znači odsustvo prilagođavanja.",
        "reading": "දොස්ලෙද්නොස්ත් නේ ස්නාචි ඔද්සුස්ත්වො ප්‍රිලාගොජාවාන්යා.",
        "meaning": "අඛණ්ඩතාව යනු අනුවර්තනය නොකිරීම නොවේ."
      }
    ],
    "dialogue": [
      {
        "text": "Da li treba koristiti stručni žargon?",
        "reading": "ඩා ලි ත්‍රෙබා කොරිස්තිති ස්ත්‍රුච්නි ෂාර්ගොන්?",
        "meaning": "වෘත්තීය පාරිභාෂික භාෂාව භාවිත කළ යුතුද?"
      },
      {
        "text": "Samo ako je publici poznat.",
        "reading": "සාමො ආකො යේ පුබ්ලිට්සි පොස්නාත්.",
        "meaning": "ප්‍රේක්ෂකයන්ට හුරු නම් පමණයි."
      },
      {
        "text": "Zašto ste prešli na drugi jezik?",
        "reading": "සාෂ්තො ස්තේ ප්‍රෙෂ්ලි නා දෘගි යෙසික?",
        "meaning": "ඔබ වෙනත් භාෂාවකට මාරු වූයේ ඇයි?"
      },
      {
        "text": "Time sam naglasio određeni identitet.",
        "reading": "තිම් සාම් නාග්ලාසියො ඔද්‍රෙජෙනි ඉදෙන්තිතෙත්.",
        "meaning": "එමඟින් විශේෂ අනන්‍යතාවක් අවධාරණය කළා."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte iskaz i izaberite najpreciznije tumačenje.",
      "audio": "Registar se menja u zavisnosti od sagovornika. Prebacivanje koda može označiti pripadnost grupi. Žargon je koristan samo ako ga publika razume. Doslednost ne znači odsustvo prilagođavanja.",
      "reading": "රෙගිස්තාර් සේ මෙන්යා උ සාවිස්නොස්ති ඔද් සාගොවොර්නිකා. ප්‍රෙබාට්සිවාන්යේ කොදා මොෂෙ ඔස්නාචිති ප්‍රිපද්නොස්ත් ගෘපි. ෂාර්ගොන් යේ කොරිස්තාන් සාමො ආකො ගා පුබ්ලිකා රාසුමේ. දොස්ලෙද්නොස්ත් නේ ස්නාචි ඔද්සුස්ත්වො ප්‍රිලාගොජාවාන්යා.",
      "options": [
        "Kontekst nije važan za tumačenje.",
        "සංවාදකයා අනුව භාෂා භාවිත මට්ටම වෙනස් වේ. භාෂා මාරුවීම කණ්ඩායමකට අයත් බව පෙන්විය හැක.",
        "Svaka tvrdnja je apsolutno sigurna."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji izraz je ključan za temu ove lekcije?",
        "options": [
          "formalnost",
          "registar",
          "prilagođavanje"
        ],
        "answer": 1,
        "explanation": "registar je ključni pojam ove teme."
      },
      {
        "prompt": "Koji pojam je najbliže povezan sa glavnim izrazom?",
        "options": [
          "stilistička doslednost",
          "identitetski signal",
          "profesionalni žargon"
        ],
        "answer": 2,
        "explanation": "profesionalni žargon je važan povezani pojam."
      },
      {
        "prompt": "Šta je najbolji pristup složenom iskazu?",
        "options": [
          "Razmotriti kontekst i ograničenja",
          "Zanemariti alternativna tumačenja",
          "Pretpostavku prikazati kao činjenicu"
        ],
        "answer": 0,
        "explanation": "Kontekst i ograničenja sprečavaju neosnovane zaključke."
      },
      {
        "prompt": "Kako treba izraziti neizvesnost?",
        "options": [
          "Sakriti nedostatak dokaza",
          "Precizno označiti stepen sigurnosti",
          "Ukloniti sve ograde"
        ],
        "answer": 1,
        "explanation": "Precizno označavanje neizvesnosti povećava pouzdanost."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l36",
    "unit": "C2 · Akademski sažetak i projektni predlog",
    "title": "C2 · 36 · Akademski sažetak i projektni predlog",
    "objective": "Sažeto predstavite problem, metod, doprinos i očekivani uticaj istraživanja.",
    "vocabulary": [
      {
        "word": "sažetak",
        "reading": "සාෂෙතාක්",
        "meaning": "සාරාංශය",
        "example": "Sažetak jasno izdvaja problem i istraživačko pitanje.",
        "translation": "සාරාංශය ගැටලුව හා පර්යේෂණ ප්‍රශ්නය පැහැදිලිව වෙන් කරයි."
      },
      {
        "word": "istraživačko pitanje",
        "reading": "ඉස්ත්‍රාෂිවාච්කො පිතාන්යේ",
        "meaning": "පර්යේෂණ ප්‍රශ්නය",
        "example": "Metodologija mora odgovarati ciljevima projekta.",
        "translation": "ක්‍රමවේදය ව්‍යාපෘති අරමුණුවලට ගැළපිය යුතුය."
      },
      {
        "word": "metodologija",
        "reading": "මෙතොදොලොගියා",
        "meaning": "ක්‍රමවේදය",
        "example": "Predlog objašnjava zašto su resursi neophodni.",
        "translation": "යෝජනාව සම්පත් අවශ්‍ය වන්නේ ඇයිදැයි පැහැදිලි කරයි."
      },
      {
        "word": "doprinos",
        "reading": "දොප්‍රිනොස්",
        "meaning": "දායකත්වය",
        "example": "Uticaj treba opisati merljivim pokazateljima.",
        "translation": "බලපෑම මැනිය හැකි දර්ශකවලින් විස්තර කළ යුතුය."
      },
      {
        "word": "izvodljivost",
        "reading": "ඉස්වොද්ලිවොස්ත්",
        "meaning": "ක්‍රියාත්මක කළ හැකි බව",
        "example": "U izveštaju se pojam „izvodljivost“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ක්‍රියාත්මක කළ හැකි බව” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "budžetsko obrazloženje",
        "reading": "බුජෙත්ස්කො ඔබ්‍රාස්ලොෂෙන්යේ",
        "meaning": "අයවැය හේතු දැක්වීම",
        "example": "Autori koriste izraz „budžetsko obrazloženje“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “අයවැය හේතු දැක්වීම” යන පදය භාවිත කරති."
      },
      {
        "word": "diseminacija",
        "reading": "දිසෙමינට්සියා",
        "meaning": "දැනුම ප්‍රචාරය",
        "example": "Razumevanje pojma „diseminacija“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “දැනුම ප්‍රචාරය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "uticaj",
        "reading": "උතිට්සායි",
        "meaning": "බලපෑම",
        "example": "U zaključku se jasno navodi kako se „uticaj“ primenjuje.",
        "translation": "නිගමනයේදී “බලපෑම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U složenom stručnom iskazu precizno odredite odnose među pojmovima, uslovima i zaključcima. Razlikujte činjenice od tumačenja, navedite ograničenja i prilagodite izbor reči publici i komunikacionoj svrsi.",
    "examples": [
      {
        "text": "Sažetak jasno izdvaja problem i istraživačko pitanje.",
        "reading": "සාෂෙතාක් යාස්නො ඉස්ද්වොයා ප්‍රොබ්ලෙම් ඉ ඉස්ත්‍රාෂිවාච්කො පිතාන්යේ.",
        "meaning": "සාරාංශය ගැටලුව හා පර්යේෂණ ප්‍රශ්නය පැහැදිලිව වෙන් කරයි."
      },
      {
        "text": "Metodologija mora odgovarati ciljevima projekta.",
        "reading": "මෙතොදොලොගියා මොරා ඔද්ගොවාරාති ට්සිල්යෙවිමා ප්‍රොයෙක්තා.",
        "meaning": "ක්‍රමවේදය ව්‍යාපෘති අරමුණුවලට ගැළපිය යුතුය."
      },
      {
        "text": "Predlog objašnjava zašto su resursi neophodni.",
        "reading": "ප්‍රෙද්ලොග් ඔබ්යෂ්න්යාවා සාෂ්තො සු රෙසූර්සි නෙඔප්හොද්නි.",
        "meaning": "යෝජනාව සම්පත් අවශ්‍ය වන්නේ ඇයිදැයි පැහැදිලි කරයි."
      },
      {
        "text": "Uticaj treba opisati merljivim pokazateljima.",
        "reading": "උතිට්සායි ත්‍රෙබා ඔපිසාති මෙර්ලිවිම් පොකාසාතෙල්යීමා.",
        "meaning": "බලපෑම මැනිය හැකි දර්ශකවලින් විස්තර කළ යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Šta je glavni doprinos projekta?",
        "reading": "ෂ්තා යේ ග්ලාව්නි දොප්‍රිනොස් ප්‍රොයෙක්තා?",
        "meaning": "ව්‍යාපෘතියේ ප්‍රධාන දායකත්වය කුමක්ද?"
      },
      {
        "text": "Nova metoda i otvoreni skup podataka.",
        "reading": "නොවා මෙතොදා ඉ ඔත්වොරෙනි ස්කුප් පොදතාකා.",
        "meaning": "නව ක්‍රමයක් සහ විවෘත දත්ත කට්ටලයක්."
      },
      {
        "text": "Kako dokazujete izvodljivost?",
        "reading": "කාකො දොකසුයේතේ ඉස්වොද්ලිවොස්ත්?",
        "meaning": "ක්‍රියාත්මක කළ හැකි බව පෙන්වන්නේ කෙසේද?"
      },
      {
        "text": "Jasnim rokovima, resursima i merilima.",
        "reading": "යාස්නිම් රොකොවිමා, රෙසූර්සිමා ඉ මෙරිලිමා.",
        "meaning": "පැහැදිලි කාලසීමා, සම්පත් හා මිනුම් මඟින්."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte iskaz i izaberite najpreciznije tumačenje.",
      "audio": "Sažetak jasno izdvaja problem i istraživačko pitanje. Metodologija mora odgovarati ciljevima projekta. Predlog objašnjava zašto su resursi neophodni. Uticaj treba opisati merljivim pokazateljima.",
      "reading": "සාෂෙතාක් යාස්නො ඉස්ද්වොයා ප්‍රොබ්ලෙම් ඉ ඉස්ත්‍රාෂිවාච්කො පිතාන්යේ. මෙතොදොලොගියා මොරා ඔද්ගොවාරාති ට්සිල්යෙවිමා ප්‍රොයෙක්තා. ප්‍රෙද්ලොග් ඔබ්යෂ්න්යාවා සාෂ්තො සු රෙසූර්සි නෙඔප්හොද්නි. උතිට්සායි ත්‍රෙබා ඔපිසාති මෙර්ලිවිම් පොකාසාතෙල්යීමා.",
      "options": [
        "Kontekst nije važan za tumačenje.",
        "Svaka tvrdnja je apsolutno sigurna.",
        "සාරාංශය ගැටලුව හා පර්යේෂණ ප්‍රශ්නය පැහැදිලිව වෙන් කරයි. ක්‍රමවේදය ව්‍යාපෘති අරමුණුවලට ගැළපිය යුතුය."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji izraz je ključan za temu ove lekcije?",
        "options": [
          "doprinos",
          "diseminacija",
          "sažetak"
        ],
        "answer": 2,
        "explanation": "sažetak je ključni pojam ove teme."
      },
      {
        "prompt": "Koji pojam je najbliže povezan sa glavnim izrazom?",
        "options": [
          "budžetsko obrazloženje",
          "metodologija",
          "uticaj"
        ],
        "answer": 0,
        "explanation": "budžetsko obrazloženje je važan povezani pojam."
      },
      {
        "prompt": "Šta je najbolji pristup složenom iskazu?",
        "options": [
          "Zanemariti alternativna tumačenja",
          "Razmotriti kontekst i ograničenja",
          "Pretpostavku prikazati kao činjenicu"
        ],
        "answer": 1,
        "explanation": "Kontekst i ograničenja sprečavaju neosnovane zaključke."
      },
      {
        "prompt": "Kako treba izraziti neizvesnost?",
        "options": [
          "Sakriti nedostatak dokaza",
          "Ukloniti sve ograde",
          "Precizno označiti stepen sigurnosti"
        ],
        "answer": 2,
        "explanation": "Precizno označavanje neizvesnosti povećava pouzdanost."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l37",
    "unit": "C2 · Pregovarački diskurs i upravljanje ustupcima",
    "title": "C2 · 37 · Pregovarački diskurs i upravljanje ustupcima",
    "objective": "Oblikujte predloge, protivpredloge i uslove bez narušavanja odnosa.",
    "vocabulary": [
      {
        "word": "ustupak",
        "reading": "උස්තුපාක්",
        "meaning": "සහනයක් ලබාදීම",
        "example": "Ustupak treba povezati sa jasnom protivvrednošću.",
        "translation": "සහනයක් පැහැදිලි ප්‍රතිලාභයක් සමඟ සම්බන්ධ කළ යුතුය."
      },
      {
        "word": "protivpredlog",
        "reading": "ප්‍රොතිව්ප්‍රෙද්ලොග්",
        "meaning": "ප්‍රති යෝජනාව",
        "example": "Zajednički interes otvara prostor za kompromis.",
        "translation": "පොදු උනන්දුව සම්මුතියකට ඉඩ සලසයි."
      },
      {
        "word": "polazna pozicija",
        "reading": "පොලාස්නා පොසිට්සියා",
        "meaning": "ආරම්භක ස්ථාවරය",
        "example": "Protivpredlog menja uslove, a ne cilj razgovora.",
        "translation": "ප්‍රති යෝජනාව සාකච්ඡාවේ අරමුණ නොව කොන්දේසි වෙනස් කරයි."
      },
      {
        "word": "zajednički interes",
        "reading": "සායෙද්නිච්කි ඉන්ටෙරෙස්",
        "meaning": "පොදු උනන්දුව",
        "example": "Saglasnost mora biti precizno zabeležena.",
        "translation": "එකඟතාව නිවැරදිව ලේඛනගත කළ යුතුය."
      },
      {
        "word": "rezervna opcija",
        "reading": "රෙසර්ව්නා ඔප්ට්සියා",
        "meaning": "විකල්ප සැලැස්ම",
        "example": "U izveštaju se pojam „rezervna opcija“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “විකල්ප සැලැස්ම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "uslovljavanje",
        "reading": "උස්ලොව්ල්යාවාන්යේ",
        "meaning": "කොන්දේසි මත තැබීම",
        "example": "Autori koriste izraz „uslovljavanje“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “කොන්දේසි මත තැබීම” යන පදය භාවිත කරති."
      },
      {
        "word": "deblokada",
        "reading": "දෙබ්ලොකාදා",
        "meaning": "අවහිරය ඉවත් කිරීම",
        "example": "Razumevanje pojma „deblokada“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අවහිරය ඉවත් කිරීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "saglasnost",
        "reading": "සාග්ලාස්නොස්ත්",
        "meaning": "එකඟතාව",
        "example": "U zaključku se jasno navodi kako se „saglasnost“ primenjuje.",
        "translation": "නිගමනයේදී “එකඟතාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U složenom stručnom iskazu precizno odredite odnose među pojmovima, uslovima i zaključcima. Razlikujte činjenice od tumačenja, navedite ograničenja i prilagodite izbor reči publici i komunikacionoj svrsi.",
    "examples": [
      {
        "text": "Ustupak treba povezati sa jasnom protivvrednošću.",
        "reading": "උස්තුපාක් ත්‍රෙබා පොවෙසාති සා යාස්නොම් ප්‍රොතිව්ව්‍රෙද්නොස්චු.",
        "meaning": "සහනයක් පැහැදිලි ප්‍රතිලාභයක් සමඟ සම්බන්ධ කළ යුතුය."
      },
      {
        "text": "Zajednički interes otvara prostor za kompromis.",
        "reading": "සායෙද්නිච්කි ඉන්ටෙරෙස් ඔත්වෝරා ප්‍රොස්තොර් සා කොම්ප්‍රොමිස්.",
        "meaning": "පොදු උනන්දුව සම්මුතියකට ඉඩ සලසයි."
      },
      {
        "text": "Protivpredlog menja uslove, a ne cilj razgovora.",
        "reading": "ප්‍රොතිව්ප්‍රෙද්ලොග් මෙන්යා උස්ලොවේ, ආ නේ ට්සිල්ය් රාස්ගොවොරා.",
        "meaning": "ප්‍රති යෝජනාව සාකච්ඡාවේ අරමුණ නොව කොන්දේසි වෙනස් කරයි."
      },
      {
        "text": "Saglasnost mora biti precizno zabeležena.",
        "reading": "සාග්ලාස්නොස්ත් මොරා බිති ප්‍රෙට්සිස්නො සාබෙලෙෂෙනා.",
        "meaning": "එකඟතාව නිවැරදිව ලේඛනගත කළ යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Možemo li ponuditi drugačiji uslov?",
        "reading": "මොෂෙමො ලි පොනුදිති දෘගාචි යුස්ලොව්?",
        "meaning": "වෙනස් කොන්දේසියක් ඉදිරිපත් කළ හැකිද?"
      },
      {
        "text": "Možemo, ako obe strane imaju korist.",
        "reading": "මොෂෙමො, ආකො ඔබේ ස්ත්‍රානේ ඉමායු කොරිස්ත්.",
        "meaning": "දෙපාර්ශ්වයටම ප්‍රතිලාභයක් තිබේ නම් හැකියි."
      },
      {
        "text": "Šta očekujete zauzvrat?",
        "reading": "ෂ්තා ඔචෙකුයේතේ සවුස්ව්රාත්?",
        "meaning": "ඒ වෙනුවට ඔබ බලාපොරොත්තු වන්නේ කුමක්ද?"
      },
      {
        "text": "Razuman rok i pisanu potvrdu.",
        "reading": "රාසුමාන් රොක් ඉ පිසානු පොත්ව්ර්දු.",
        "meaning": "සාධාරණ කාලසීමාවක් සහ ලිඛිත තහවුරු කිරීමක්."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte iskaz i izaberite najpreciznije tumačenje.",
      "audio": "Ustupak treba povezati sa jasnom protivvrednošću. Zajednički interes otvara prostor za kompromis. Protivpredlog menja uslove, a ne cilj razgovora. Saglasnost mora biti precizno zabeležena.",
      "reading": "උස්තුපාක් ත්‍රෙබා පොවෙසාති සා යාස්නොම් ප්‍රොතිව්ව්‍රෙද්නොස්චු. සායෙද්නිච්කි ඉන්ටෙරෙස් ඔත්වෝරා ප්‍රොස්තොර් සා කොම්ප්‍රොමිස්. ප්‍රොතිව්ප්‍රෙද්ලොග් මෙන්යා උස්ලොවේ, ආ නේ ට්සිල්ය් රාස්ගොවොරා. සාග්ලාස්නොස්ත් මොරා බිති ප්‍රෙට්සිස්නො සාබෙලෙෂෙනා.",
      "options": [
        "සහනයක් පැහැදිලි ප්‍රතිලාභයක් සමඟ සම්බන්ධ කළ යුතුය. පොදු උනන්දුව සම්මුතියකට ඉඩ සලසයි.",
        "Kontekst nije važan za tumačenje.",
        "Svaka tvrdnja je apsolutno sigurna."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji izraz je ključan za temu ove lekcije?",
        "options": [
          "ustupak",
          "zajednički interes",
          "deblokada"
        ],
        "answer": 0,
        "explanation": "ustupak je ključni pojam ove teme."
      },
      {
        "prompt": "Koji pojam je najbliže povezan sa glavnim izrazom?",
        "options": [
          "polazna pozicija",
          "uslovljavanje",
          "saglasnost"
        ],
        "answer": 1,
        "explanation": "uslovljavanje je važan povezani pojam."
      },
      {
        "prompt": "Šta je najbolji pristup složenom iskazu?",
        "options": [
          "Zanemariti alternativna tumačenja",
          "Pretpostavku prikazati kao činjenicu",
          "Razmotriti kontekst i ograničenja"
        ],
        "answer": 2,
        "explanation": "Kontekst i ograničenja sprečavaju neosnovane zaključke."
      },
      {
        "prompt": "Kako treba izraziti neizvesnost?",
        "options": [
          "Precizno označiti stepen sigurnosti",
          "Sakriti nedostatak dokaza",
          "Ukloniti sve ograde"
        ],
        "answer": 0,
        "explanation": "Precizno označavanje neizvesnosti povećava pouzdanost."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l38",
    "unit": "C2 · Sintaksička dvosmislenost i opseg značenja",
    "title": "C2 · 38 · Sintaksička dvosmislenost i opseg značenja",
    "objective": "Razrešite dvosmislenost nastalu zbog reda reči, vezivanja i opsega operatora.",
    "vocabulary": [
      {
        "word": "opseg",
        "reading": "ඔප්සෙග්",
        "meaning": "අර්ථ බලපරාසය",
        "example": "Red reči može promeniti opseg negacije.",
        "translation": "වචන අනුපිළිවෙළ නිෂේධයේ අර්ථ බලපරාසය වෙනස් කළ හැක."
      },
      {
        "word": "vezivanje",
        "reading": "වෙසිවාන්යේ",
        "meaning": "වාක්‍ය අංග සම්බන්ධ කිරීම",
        "example": "Relativna rečenica može imati dva moguća vezivanja.",
        "translation": "සම්බන්ධක උපවාක්‍යයකට සම්බන්ධ විය හැකි ආකාර දෙකක් තිබිය හැක."
      },
      {
        "word": "dvosmislenost",
        "reading": "ද්වොස්මිස්ලෙනොස්ත්",
        "meaning": "ද්විඅර්ථතාව",
        "example": "Kontekst često razrešava sintaksičku dvosmislenost.",
        "translation": "සන්දර්භය බොහෝවිට වාක්‍ය ව්‍යුහයේ ද්විඅර්ථතාව විසඳයි."
      },
      {
        "word": "relativna rečenica",
        "reading": "රෙලාතිව්නා රෙචෙනිට්සා",
        "meaning": "සම්බන්ධක උපවාක්‍යය",
        "example": "Parafraza otkriva razliku između čitanja.",
        "translation": "වෙනත් වචනවලින් දැක්වීම කියවීම් දෙකේ වෙනස හෙළි කරයි."
      },
      {
        "word": "negacija",
        "reading": "නෙගාට්සියා",
        "meaning": "නිෂේධය",
        "example": "U izveštaju se pojam „negacija“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “නිෂේධය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "kvantifikator",
        "reading": "ක්වාන්තිෆිකාතොර්",
        "meaning": "ප්‍රමාණ නිර්ණායකය",
        "example": "Autori koriste izraz „kvantifikator“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ප්‍රමාණ නිර්ණායකය” යන පදය භාවිත කරති."
      },
      {
        "word": "referenca",
        "reading": "රෙෆෙරෙන්ට්සා",
        "meaning": "යොමුව",
        "example": "Razumevanje pojma „referenca“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “යොමුව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "parafraza",
        "reading": "පාරාෆ්‍රාසා",
        "meaning": "වෙනත් වචනවලින් දැක්වීම",
        "example": "U zaključku se jasno navodi kako se „parafraza“ primenjuje.",
        "translation": "නිගමනයේදී “වෙනත් වචනවලින් දැක්වීම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U složenom stručnom iskazu precizno odredite odnose među pojmovima, uslovima i zaključcima. Razlikujte činjenice od tumačenja, navedite ograničenja i prilagodite izbor reči publici i komunikacionoj svrsi.",
    "examples": [
      {
        "text": "Red reči može promeniti opseg negacije.",
        "reading": "රෙද් රෙචි මොෂෙ ප්‍රොමෙනිති ඔප්සෙග් නෙගාට්සියේ.",
        "meaning": "වචන අනුපිළිවෙළ නිෂේධයේ අර්ථ බලපරාසය වෙනස් කළ හැක."
      },
      {
        "text": "Relativna rečenica može imati dva moguća vezivanja.",
        "reading": "රෙලාතිව්නා රෙචෙනිට්සා මොෂෙ ඉමාති ද්වා මොගුචා වෙසිවාන්යා.",
        "meaning": "සම්බන්ධක උපවාක්‍යයකට සම්බන්ධ විය හැකි ආකාර දෙකක් තිබිය හැක."
      },
      {
        "text": "Kontekst često razrešava sintaksičku dvosmislenost.",
        "reading": "කොන්ටෙක්ස්ත් චෙස්තො රාස්‍රෙෂාවා සින්තාක්සිච්කු ද්වොස්මිස්ලෙනොස්ත්.",
        "meaning": "සන්දර්භය බොහෝවිට වාක්‍ය ව්‍යුහයේ ද්විඅර්ථතාව විසඳයි."
      },
      {
        "text": "Parafraza otkriva razliku između čitanja.",
        "reading": "පාරාෆ්‍රාසා ඔත්ක්‍රිවා රාස්ලිකු ඉස්මෙජු චිතාන්යා.",
        "meaning": "වෙනත් වචනවලින් දැක්වීම කියවීම් දෙකේ වෙනස හෙළි කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Da li rečenica ima dva tumačenja?",
        "reading": "ඩා ලි රෙචෙනිට්සා ඉමා ද්වා තුමාචෙන්යා?",
        "meaning": "වාක්‍යයට අර්ථකථන දෙකක් තිබෙනවාද?"
      },
      {
        "text": "Da; zavisi od vezivanja zavisne klauze.",
        "reading": "ඩා; සාවිසි ඔද් වෙසිවාන්යා සාවිස්නේ ක්ලවුසේ.",
        "meaning": "ඔව්; යටත් උපවාක්‍යය සම්බන්ධ කරන ආකාරය මත රඳා පවතී."
      },
      {
        "text": "Kako ćemo ukloniti nejasnoću?",
        "reading": "කාකො චෙමො උක්ලොනිති නෙයාස්නොචු?",
        "meaning": "අපැහැදිලි බව ඉවත් කරන්නේ කෙසේද?"
      },
      {
        "text": "Preformulisaćemo iskaz i imenovati referent.",
        "reading": "ප්‍රෙෆොර්මුලිසාචෙමො ඉස්කාස් ඉ ඉමෙනොවාති රෙෆෙරෙන්ත්.",
        "meaning": "ප්‍රකාශය නැවත සකස් කර යොමුව පැහැදිලි කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte iskaz i izaberite najpreciznije tumačenje.",
      "audio": "Red reči može promeniti opseg negacije. Relativna rečenica može imati dva moguća vezivanja. Kontekst često razrešava sintaksičku dvosmislenost. Parafraza otkriva razliku između čitanja.",
      "reading": "රෙද් රෙචි මොෂෙ ප්‍රොමෙනිති ඔප්සෙග් නෙගාට්සියේ. රෙලාතිව්නා රෙචෙනිට්සා මොෂෙ ඉමාති ද්වා මොගුචා වෙසිවාන්යා. කොන්ටෙක්ස්ත් චෙස්තො රාස්‍රෙෂාවා සින්තාක්සිච්කු ද්වොස්මිස්ලෙනොස්ත්. පාරාෆ්‍රාසා ඔත්ක්‍රිවා රාස්ලිකු ඉස්මෙජු චිතාන්යා.",
      "options": [
        "Kontekst nije važan za tumačenje.",
        "වචන අනුපිළිවෙළ නිෂේධයේ අර්ථ බලපරාසය වෙනස් කළ හැක. සම්බන්ධක උපවාක්‍යයකට සම්බන්ධ විය හැකි ආකාර දෙකක් තිබිය හැක.",
        "Svaka tvrdnja je apsolutno sigurna."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji izraz je ključan za temu ove lekcije?",
        "options": [
          "relativna rečenica",
          "opseg",
          "referenca"
        ],
        "answer": 1,
        "explanation": "opseg je ključni pojam ove teme."
      },
      {
        "prompt": "Koji pojam je najbliže povezan sa glavnim izrazom?",
        "options": [
          "dvosmislenost",
          "parafraza",
          "kvantifikator"
        ],
        "answer": 2,
        "explanation": "kvantifikator je važan povezani pojam."
      },
      {
        "prompt": "Šta je najbolji pristup složenom iskazu?",
        "options": [
          "Razmotriti kontekst i ograničenja",
          "Zanemariti alternativna tumačenja",
          "Pretpostavku prikazati kao činjenicu"
        ],
        "answer": 0,
        "explanation": "Kontekst i ograničenja sprečavaju neosnovane zaključke."
      },
      {
        "prompt": "Kako treba izraziti neizvesnost?",
        "options": [
          "Sakriti nedostatak dokaza",
          "Precizno označiti stepen sigurnosti",
          "Ukloniti sve ograde"
        ],
        "answer": 1,
        "explanation": "Precizno označavanje neizvesnosti povećava pouzdanost."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l39",
    "unit": "C2 · Istorijska semantika i promena značenja",
    "title": "C2 · 39 · Istorijska semantika i promena značenja",
    "objective": "Objasnite kako se značenje reči menja kroz vreme, zajednice i upotrebu.",
    "vocabulary": [
      {
        "word": "semantička promena",
        "reading": "සෙමාන්තිච්කා ප්‍රොමෙනා",
        "meaning": "අර්ථමය වෙනස්වීම",
        "example": "Značenje reči može se suziti tokom generacija.",
        "translation": "පරම්පරා හරහා වචනයක අර්ථය පටු විය හැක."
      },
      {
        "word": "suženje značenja",
        "reading": "සුෂෙන්යේ ස්නාචෙන්යා",
        "meaning": "අර්ථය පටුවීම",
        "example": "Pozajmljenica često dobija novo lokalno značenje.",
        "translation": "ණයට ගත් වචනයකට බොහෝවිට නව දේශීය අර්ථයක් ලැබේ."
      },
      {
        "word": "proširenje značenja",
        "reading": "ප්‍රොෂිරෙන්යේ ස්නාචෙන්යා",
        "meaning": "අර්ථය පුළුල් වීම",
        "example": "Etimologija ne određuje nužno današnju upotrebu.",
        "translation": "වචන මූල ඉතිහාසය අද භාවිතය අනිවාර්යයෙන් තීරණය නොකරයි."
      },
      {
        "word": "pejoracija",
        "reading": "පෙයොරට්සියා",
        "meaning": "අර්ථය පහත් වීම",
        "example": "Promenu treba dokazati istorijskim izvorima.",
        "translation": "වෙනස්වීම ඉතිහාස මූලාශ්‍ර මඟින් සනාථ කළ යුතුය."
      },
      {
        "word": "amelioracija",
        "reading": "අමෙලියොරට්සියා",
        "meaning": "අර්ථය උසස් වීම",
        "example": "U izveštaju se pojam „amelioracija“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “අර්ථය උසස් වීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "etimologija",
        "reading": "එතිමොලොගියා",
        "meaning": "වචන මූල ඉතිහාසය",
        "example": "Autori koriste izraz „etimologija“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “වචන මූල ඉතිහාසය” යන පදය භාවිත කරති."
      },
      {
        "word": "pozajmljenica",
        "reading": "පොසායිම්ලෙනිට්සා",
        "meaning": "ණයට ගත් වචනය",
        "example": "Razumevanje pojma „pozajmljenica“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “ණයට ගත් වචනය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "narodna etimologija",
        "reading": "නාරොද්නා එතිමොලොගියා",
        "meaning": "ජනප්‍රිය මූල අර්ථකථනය",
        "example": "U zaključku se jasno navodi kako se „narodna etimologija“ primenjuje.",
        "translation": "නිගමනයේදී “ජනප්‍රිය මූල අර්ථකථනය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U složenom stručnom iskazu precizno odredite odnose među pojmovima, uslovima i zaključcima. Razlikujte činjenice od tumačenja, navedite ograničenja i prilagodite izbor reči publici i komunikacionoj svrsi.",
    "examples": [
      {
        "text": "Značenje reči može se suziti tokom generacija.",
        "reading": "ස්නාචෙන්යේ රෙචි මොෂෙ සේ සුසිති තොකොම් ජෙනෙරාට්සියා.",
        "meaning": "පරම්පරා හරහා වචනයක අර්ථය පටු විය හැක."
      },
      {
        "text": "Pozajmljenica često dobija novo lokalno značenje.",
        "reading": "පොසායිම්ලෙනිට්සා චෙස්තො දොබියා නොවො ලොකල්නො ස්නාචෙන්යේ.",
        "meaning": "ණයට ගත් වචනයකට බොහෝවිට නව දේශීය අර්ථයක් ලැබේ."
      },
      {
        "text": "Etimologija ne određuje nužno današnju upotrebu.",
        "reading": "එතිමොලොගියා නේ ඔද්‍රෙජුයේ නුෂ්නො දනාෂ්න්යු උපොත්‍රෙබු.",
        "meaning": "වචන මූල ඉතිහාසය අද භාවිතය අනිවාර්යයෙන් තීරණය නොකරයි."
      },
      {
        "text": "Promenu treba dokazati istorijskim izvorima.",
        "reading": "ප්‍රොමෙනු ත්‍රෙබා දොකාසාති ඉස්තොරිස්කිම් ඉස්වොරිමා.",
        "meaning": "වෙනස්වීම ඉතිහාස මූලාශ්‍ර මඟින් සනාථ කළ යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Da li je ovo značenje starije?",
        "reading": "ඩා ලි යේ ඔවො ස්නාචෙන්යේ ස්තාරියේ?",
        "meaning": "මෙම අර්ථය පැරණිද?"
      },
      {
        "text": "Da, ali se upotreba kasnije proširila.",
        "reading": "ඩා, අලි සේ උපොත්‍රෙබා කාස්නියේ ප්‍රොෂිරිලා.",
        "meaning": "ඔව්, නමුත් පසුව භාවිතය පුළුල් වුණා."
      },
      {
        "text": "Možemo li pratiti promenu?",
        "reading": "මොෂෙමො ලි ප්‍රාතිති ප්‍රොමෙනු?",
        "meaning": "වෙනස්වීම අනුගමනය කළ හැකිද?"
      },
      {
        "text": "Možemo poređenjem datiranih tekstova.",
        "reading": "මොෂෙමො පොරෙජෙන්යෙම් දාතිරානිහ් තෙක්ස්තොවා.",
        "meaning": "දින නියම කළ පාඨ සසඳා බැලීමෙන් හැකියි."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte iskaz i izaberite najpreciznije tumačenje.",
      "audio": "Značenje reči može se suziti tokom generacija. Pozajmljenica često dobija novo lokalno značenje. Etimologija ne određuje nužno današnju upotrebu. Promenu treba dokazati istorijskim izvorima.",
      "reading": "ස්නාචෙන්යේ රෙචි මොෂෙ සේ සුසිති තොකොම් ජෙනෙරාට්සියා. පොසායිම්ලෙනිට්සා චෙස්තො දොබියා නොවො ලොකල්නො ස්නාචෙන්යේ. එතිමොලොගියා නේ ඔද්‍රෙජුයේ නුෂ්නො දනාෂ්න්යු උපොත්‍රෙබු. ප්‍රොමෙනු ත්‍රෙබා දොකාසාති ඉස්තොරිස්කිම් ඉස්වොරිමා.",
      "options": [
        "Kontekst nije važan za tumačenje.",
        "Svaka tvrdnja je apsolutno sigurna.",
        "පරම්පරා හරහා වචනයක අර්ථය පටු විය හැක. ණයට ගත් වචනයකට බොහෝවිට නව දේශීය අර්ථයක් ලැබේ."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji izraz je ključan za temu ove lekcije?",
        "options": [
          "pejoracija",
          "pozajmljenica",
          "semantička promena"
        ],
        "answer": 2,
        "explanation": "semantička promena je ključni pojam ove teme."
      },
      {
        "prompt": "Koji pojam je najbliže povezan sa glavnim izrazom?",
        "options": [
          "etimologija",
          "proširenje značenja",
          "narodna etimologija"
        ],
        "answer": 0,
        "explanation": "etimologija je važan povezani pojam."
      },
      {
        "prompt": "Šta je najbolji pristup složenom iskazu?",
        "options": [
          "Zanemariti alternativna tumačenja",
          "Razmotriti kontekst i ograničenja",
          "Pretpostavku prikazati kao činjenicu"
        ],
        "answer": 1,
        "explanation": "Kontekst i ograničenja sprečavaju neosnovane zaključke."
      },
      {
        "prompt": "Kako treba izraziti neizvesnost?",
        "options": [
          "Sakriti nedostatak dokaza",
          "Ukloniti sve ograde",
          "Precizno označiti stepen sigurnosti"
        ],
        "answer": 2,
        "explanation": "Precizno označavanje neizvesnosti povećava pouzdanost."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l40",
    "unit": "C2 · Simultano prevođenje i kognitivno opterećenje",
    "title": "C2 · 40 · Simultano prevođenje i kognitivno opterećenje",
    "objective": "Razumite strategije slušanja, segmentacije i upravljanja informacijama tokom usmenog prevođenja.",
    "vocabulary": [
      {
        "word": "simultano prevođenje",
        "reading": "සිමුල්තානො ප්‍රෙවොජෙන්යේ",
        "meaning": "සමකාලීන පරිවර්තනය",
        "example": "Tumač deli govor na smisaone celine.",
        "translation": "භාෂණය අර්ථවත් කොටස්වලට බෙදයි."
      },
      {
        "word": "Segmentacija deli govor na kraće smisaone celine.",
        "reading": "සෙග්මෙන්තාට්සියා",
        "meaning": "කොටස්වලට බෙදීමෙන් කථනය කෙටි අර්ථවත් කොටස්වලට වෙන් කරයි.",
        "example": "Preveliko zaostajanje povećava rizik od izostavljanja.",
        "translation": "අධික ප්‍රමාදය තොරතුරු මඟහැරීමේ අවදානම වැඩි කරයි."
      },
      {
        "word": "Kognitivno opterećenje raste kada tumač istovremeno obrađuje više zadataka.",
        "reading": "කොග්නිතිව්නො ඔපෙරෙචෙන්යේ",
        "meaning": "පරිවර්තකයා එකවර කාර්ය කිහිපයක් සැකසීමේදී මානසික සැකසුම් බර වැඩි වේ.",
        "example": "Anticipacija zahteva poznavanje teme i konteksta.",
        "translation": "පෙර අනුමානයට මාතෘකාව හා සන්දර්භය දැනගැනීම අවශ්‍යය."
      },
      {
        "word": "vremenski razmak između slušanja i govora",
        "reading": "සාඔස්තායාන්යේ",
        "meaning": "ඇසීම හා කථනය අතර ප්‍රමාදය",
        "example": "Vremenski razmak između slušanja i govora utiče na tačnost tumačenja.",
        "translation": "ඇසීම හා කථනය අතර ප්‍රමාදය පරිවර්තනයේ නිවැරදිභාවයට බලපායි."
      },
      {
        "word": "anticipacija",
        "reading": "අන්තිට්සිපාට්සියා",
        "meaning": "පෙර අනුමානය",
        "example": "U izveštaju se pojam „anticipacija“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “පෙර අනුමානය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "samokorekcija",
        "reading": "සාමොකොරෙක්ට්සියා",
        "meaning": "ස්වයං නිවැරදි කිරීම",
        "example": "Autori koriste izraz „samokorekcija“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ස්වයං නිවැරදි කිරීම” යන පදය භාවිත කරති."
      },
      {
        "word": "terminološka baza",
        "reading": "තෙර්මින්ඔලොෂ්කා බාසා",
        "meaning": "පාරිභාෂික දත්ත ගබඩාව",
        "example": "Razumevanje pojma „terminološka baza“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “පාරිභාෂික දත්ත ගබඩාව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "konsekutivno prevođenje",
        "reading": "කොන්සෙක්තුතිව්නො ප්‍රෙවොජෙන්යේ",
        "meaning": "අනුක්‍රමික පරිවර්තනය",
        "example": "U zaključku se jasno navodi kako se „konsekutivno prevođenje“ primenjuje.",
        "translation": "නිගමනයේදී “අනුක්‍රමික පරිවර්තනය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U složenom stručnom iskazu precizno odredite odnose među pojmovima, uslovima i zaključcima. Razlikujte činjenice od tumačenja, navedite ograničenja i prilagodite izbor reči publici i komunikacionoj svrsi.",
    "examples": [
      {
        "text": "Tumač deli govor na smisaone celine.",
        "reading": "තුමාච් දෙලි ගොවොර් නා ස්මිසාඔනේට්සෙලිනේ.",
        "meaning": "භාෂණය අර්ථවත් කොටස්වලට බෙදයි."
      },
      {
        "text": "Preveliko zaostajanje povećava rizik od izostavljanja.",
        "reading": "ප්‍රෙවෙලිකො සාඔස්තායාන්යේ පොවෙචාවා රිසික් ඔද් ඉසොස්තාව්ල්යාන්යා.",
        "meaning": "අධික ප්‍රමාදය තොරතුරු මඟහැරීමේ අවදානම වැඩි කරයි."
      },
      {
        "text": "Anticipacija zahteva poznavanje teme i konteksta.",
        "reading": "අන්තිට්සිපාට්සියා සාහ්තෙවා පොස්නාවාන්යේ තේමේ ඉ කොන්ටෙක්ස්තා.",
        "meaning": "පෙර අනුමානයට මාතෘකාව හා සන්දර්භය දැනගැනීම අවශ්‍යය."
      },
      {
        "text": "Samokorekcija mora biti kratka i funkcionalna.",
        "reading": "සාමොකොරෙක්ට්සියා මොරා බිති ක්‍රාත්කා ඉ ෆුන්ක්ට්සියොනාල්නා.",
        "meaning": "ස්වයං නිවැරදි කිරීම කෙටි හා කාර්යමය විය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Kako upravljate brzinom govora?",
        "reading": "කාකො උප්‍රාව්ල්යාතේ බ්ර්සිනොම් ගොවොරා?",
        "meaning": "කථන වේගය කළමනාකරණය කරන්නේ කෙසේද?"
      },
      {
        "text": "Segmentiram poruku i čuvam ključne informacije.",
        "reading": "සෙග්මෙන්තිරාම් පොරුකු ඉ චුවාම් ක්ලියුච්නේ ඉන්ෆොර්මාට්සියේ.",
        "meaning": "පණිවිඩය කොටස් කර ප්‍රධාන තොරතුරු රැකගනිමි."
      },
      {
        "text": "Šta radite kada termin nije poznat?",
        "reading": "ෂ්තා රාදිටේ කාදා තෙර්මින් නියේ පොස්නාත්?",
        "meaning": "පාරිභාෂික පදයක් නොදන්නා විට කරන්නේ කුමක්ද?"
      },
      {
        "text": "Koristim kontekst i proverenu terminološku bazu.",
        "reading": "කොරිස්තිම් කොන්ටෙක්ස්ත් ඉ ප්‍රොවෙරෙනු තෙර්මින්ඔලොෂ්කු බාසු.",
        "meaning": "සන්දර්භය සහ තහවුරු කළ පාරිභාෂික දත්ත ගබඩාව භාවිත කරමි."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte iskaz i izaberite najpreciznije tumačenje.",
      "audio": "Tumač deli govor na smisaone celine. Preveliko zaostajanje povećava rizik od izostavljanja. Anticipacija zahteva poznavanje teme i konteksta. Samokorekcija mora biti kratka i funkcionalna.",
      "reading": "තුමාච් දෙලි ගොවොර් නා ස්මිසාඔනේට්සෙලිනේ. ප්‍රෙවෙලිකො සාඔස්තායාන්යේ පොවෙචාවා රිසික් ඔද් ඉසොස්තාව්ල්යාන්යා. අන්තිට්සිපාට්සියා සාහ්තෙවා පොස්නාවාන්යේ තේමේ ඉ කොන්ටෙක්ස්තා. සාමොකොරෙක්ට්සියා මොරා බිති ක්‍රාත්කා ඉ ෆුන්ක්ට්සියොනාල්නා.",
      "options": [
        "භාෂණය අර්ථවත් කොටස්වලට බෙදයි. අධික ප්‍රමාදය තොරතුරු මඟහැරීමේ අවදානම වැඩි කරයි.",
        "Kontekst nije važan za tumačenje.",
        "Svaka tvrdnja je apsolutno sigurna."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji izraz je ključan za temu ove lekcije?",
        "options": [
          "simultano prevođenje",
          "zaostajanje",
          "terminološka baza"
        ],
        "answer": 0,
        "explanation": "simultano prevođenje je ključni pojam ove teme."
      },
      {
        "prompt": "Koji pojam je najbliže povezan sa glavnim izrazom?",
        "options": [
          "kognitivno opterećenje",
          "samokorekcija",
          "konsekutivno prevođenje"
        ],
        "answer": 1,
        "explanation": "samokorekcija je važan povezani pojam."
      },
      {
        "prompt": "Šta je najbolji pristup složenom iskazu?",
        "options": [
          "Zanemariti alternativna tumačenja",
          "Pretpostavku prikazati kao činjenicu",
          "Razmotriti kontekst i ograničenja"
        ],
        "answer": 2,
        "explanation": "Kontekst i ograničenja sprečavaju neosnovane zaključke."
      },
      {
        "prompt": "Kako treba izraziti neizvesnost?",
        "options": [
          "Precizno označiti stepen sigurnosti",
          "Sakriti nedostatak dokaza",
          "Ukloniti sve ograde"
        ],
        "answer": 0,
        "explanation": "Precizno označavanje neizvesnosti povećava pouzdanost."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l41",
    "unit": "C2 · Analiza diskursa, stav i evaluacija",
    "title": "C2 · 41 · Analiza diskursa, stav i evaluacija",
    "objective": "Prepoznajte kako govornik izražava stav, vrednuje informacije i gradi autoritet u diskursu.",
    "vocabulary": [
      {
        "word": "pozicioniranje",
        "reading": "පොසිට්සියොනිරාන්යේ",
        "meaning": "ස්ථාවරය ප්‍රකාශ කිරීම",
        "example": "Autor se ograđuje od zaključka koji podaci ne potvrđuju.",
        "translation": "දත්ත තහවුරු නොකරන නිගමනයෙන් කතුවරයා සීමාසහිතව දුරස් වේ."
      },
      {
        "word": "evaluativnost",
        "reading": "එවාලුආතිව්නොස්ත්",
        "meaning": "ඇගයීම් ස්වභාවය",
        "example": "Izbor glagola otkriva govornikov stav.",
        "translation": "ක්‍රියාපද තේරීම කථකයාගේ ස්ථාවරය හෙළි කරයි."
      },
      {
        "word": "modalnost",
        "reading": "මොදල්නොස්ත්",
        "meaning": "භාවමය අර්ථය",
        "example": "Distanciranje može ublažiti kategoričnu tvrdnju.",
        "translation": "දුරස්ථභාවය නිශ්චිත ප්‍රකාශයක තදබල බව අඩු කළ හැක."
      },
      {
        "word": "autoritativnost",
        "reading": "ඔතොරිටාතිව්නොස්ත්",
        "meaning": "අධිකාරී ස්වභාවය",
        "example": "Diskurzivni markeri usmeravaju tumačenje argumenta.",
        "translation": "කථන සලකුණු තර්කය අර්ථකථනය කිරීමට මඟ පෙන්වයි."
      },
      {
        "word": "distanciranje",
        "reading": "දිස්තාන්ට්සිරාන්යේ",
        "meaning": "දුරස්ථභාවය පවත්වා ගැනීම",
        "example": "U izveštaju se pojam „distanciranje“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “දුරස්ථභාවය පවත්වා ගැනීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "angažovanost",
        "reading": "අංගාෂොවානොස්ත්",
        "meaning": "සම්බන්ධ වීම",
        "example": "Autori koriste izraz „angažovanost“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “සම්බන්ධ වීම” යන පදය භාවිත කරති."
      },
      {
        "word": "perspektivizacija",
        "reading": "පර්ස්පෙක්තිවිසාට්සියා",
        "meaning": "දෘෂ්ටිකෝණගත කිරීම",
        "example": "Razumevanje pojma „perspektivizacija“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “දෘෂ්ටිකෝණගත කිරීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "diskurzivni marker",
        "reading": "දිස්කූර්සිව්නි මාකර්",
        "meaning": "කථන සම්බන්ධක සලකුණ",
        "example": "U zaključku se jasno navodi kako se „diskurzivni marker“ primenjuje.",
        "translation": "නිගමනයේදී “කථන සම්බන්ධක සලකුණ” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U stručnom diskursu razlikujte tvrdnju, dokaz i tumačenje. Jasno označite stepen sigurnosti, navedite ograničenja i povežite svaki zaključak sa odgovarajućim argumentom. Složene odnose izrazite preciznim veznicima i doslednom terminologijom.",
    "examples": [
      {
        "text": "Autor se ograđuje od zaključka koji podaci ne potvrđuju.",
        "reading": "අඋතොර් සේ ඔග්‍රාජුයේ ඔද් සාක්ල්යුච්කා කොයි පොදට්සි නේ පොත්ව්ර්ජුයු.",
        "meaning": "දත්ත තහවුරු නොකරන නිගමනයෙන් කතුවරයා සීමාසහිතව දුරස් වේ."
      },
      {
        "text": "Izbor glagola otkriva govornikov stav.",
        "reading": "ඉස්බොර් ග්ලාගොලා ඔත්ක්‍රිවා ගොවොර්නිකොව් ස්තාව්.",
        "meaning": "ක්‍රියාපද තේරීම කථකයාගේ ස්ථාවරය හෙළි කරයි."
      },
      {
        "text": "Distanciranje može ublažiti kategoričnu tvrdnju.",
        "reading": "දිස්තාන්ට්සිරාන්යේ මොෂෙ උබ්ලාෂිති කාතෙගොරිච්නු ත්ව්ර්ද්න්යු.",
        "meaning": "දුරස්ථභාවය නිශ්චිත ප්‍රකාශයක තදබල බව අඩු කළ හැක."
      },
      {
        "text": "Diskurzivni markeri usmeravaju tumačenje argumenta.",
        "reading": "දිස්කූර්සිව්නි මාකෙරි උස්මෙරාවායු තුමාචෙන්යේ අර්ගුමෙන්තා.",
        "meaning": "කථන සලකුණු තර්කය අර්ථකථනය කිරීමට මඟ පෙන්වයි."
      }
    ],
    "dialogue": [
      {
        "text": "Da li autor podržava ovu tvrdnju?",
        "reading": "ඩා ලි අඋතොර් පොද්ර්ෂාවා ඔව්උ ත්ව්ර්ද්න්යු?",
        "meaning": "කතුවරයා මෙම ප්‍රකාශයට සහාය දක්වනවාද?"
      },
      {
        "text": "Delimično; formulacija pokazuje rezervu.",
        "reading": "දෙලිමිච්නො; ෆොර්මුලාට්සියා පොකාසුයේ රෙසර්වු.",
        "meaning": "අර්ධ වශයෙන්; වචන තේරීමෙන් යම් සීමාවක් පෙන්වයි."
      },
      {
        "text": "Koji izraz ukazuje na distanciranje?",
        "reading": "කොයි ඉස්රාස් උකාසුයේ නා දිස්තාන්ට්සිරාන්යේ?",
        "meaning": "දුරස්ථභාවය පෙන්වන ප්‍රකාශය කුමක්ද?"
      },
      {
        "text": "Izraz „čini se da” ublažava sigurnost.",
        "reading": "ඉස්රාස් චිනි සේ දා උබ්ලාෂාවා සිගුර්නොස්ත්.",
        "meaning": "“එසේ පෙනේ” යන ප්‍රකාශය නිශ්චිතභාවය මෘදු කරයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte iskaz i izaberite najpreciznije tumačenje.",
      "audio": "Autor se ograđuje od zaključka koji podaci ne potvrđuju. Izbor glagola otkriva govornikov stav. Distanciranje može ublažiti kategoričnu tvrdnju. Diskurzivni markeri usmeravaju tumačenje argumenta.",
      "reading": "අඋතොර් සේ ඔග්‍රාජුයේ ඔද් සාක්ල්යුච්කා කොයි පොදට්සි නේ පොත්ව්ර්ජුයු. ඉස්බොර් ග්ලාගොලා ඔත්ක්‍රිවා ගොවොර්නිකොව් ස්තාව්. දිස්තාන්ට්සිරාන්යේ මොෂෙ උබ්ලාෂිති කාතෙගොරිච්නු ත්ව්ර්ද්න්යු. දිස්කූර්සිව්නි මාකෙරි උස්මෙරාවායු තුමාචෙන්යේ අර්ගුමෙන්තා.",
      "options": [
        "Kontekst nije važan za tumačenje.",
        "දත්ත තහවුරු නොකරන නිගමනයෙන් කතුවරයා සීමාසහිතව දුරස් වේ. ක්‍රියාපද තේරීම කථකයාගේ ස්ථාවරය හෙළි කරයි.",
        "Svaka tvrdnja je apsolutno sigurna."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji izraz je ključan za temu ove lekcije?",
        "options": [
          "autoritativnost",
          "pozicioniranje",
          "perspektivizacija"
        ],
        "answer": 1,
        "explanation": "pozicioniranje je ključni pojam ove teme."
      },
      {
        "prompt": "Koji pojam je važan za razumevanje ove oblasti?",
        "options": [
          "modalnost",
          "diskurzivni marker",
          "angažovanost"
        ],
        "answer": 2,
        "explanation": "angažovanost je važan povezani pojam."
      },
      {
        "prompt": "Koji pristup je najpouzdaniji?",
        "options": [
          "Razmotriti kontekst i ograničenja",
          "Zanemariti alternativna tumačenja",
          "Pretpostavku prikazati kao činjenicu"
        ],
        "answer": 0,
        "explanation": "Kontekst i ograničenja sprečavaju neosnovane zaključke."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nedostatak dokaza",
          "Precizno označiti stepen sigurnosti",
          "Ukloniti sve ograde"
        ],
        "answer": 1,
        "explanation": "Precizno označavanje neizvesnosti povećava pouzdanost."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l42",
    "unit": "C2 · Sociolingvistička varijacija i jezička politika",
    "title": "C2 · 42 · Sociolingvistička varijacija i jezička politika",
    "objective": "Procenite odnos između jezičke norme, identiteta, dijalekta i javne politike.",
    "vocabulary": [
      {
        "word": "standardizacija",
        "reading": "ස්තන්දර්දිසාට්සියා",
        "meaning": "ප්‍රමිතිකරණය",
        "example": "Standardizacija često odražava društvene odnose moći.",
        "translation": "ප්‍රමිතිකරණය බොහෝවිට සමාජ බල සම්බන්ධතා පිළිබිඹු කරයි."
      },
      {
        "word": "dijalekatski kontinuum",
        "reading": "දියාලෙකාත්ස්කි කොන්තිනුඋම්",
        "meaning": "උපභාෂා අඛණ්ඩ පරාසය",
        "example": "Dijalekatski kontinuum ne prati uvek državne granice.",
        "translation": "උපභාෂා අඛණ්ඩ පරාසය සැමවිටම රාජ්‍ය සීමා අනුගමනය නොකරයි."
      },
      {
        "word": "jezička ideologija",
        "reading": "යෙසிச்ச්කා ඉදෙඔලොගියා",
        "meaning": "භාෂා දෘෂ්ටිවාදය",
        "example": "Stigmatizacija govora može ograničiti društvenu mobilnost.",
        "translation": "කථන රටාවක් අපකීර්තියට පත් කිරීම සමාජ සංචලතාව සීමා කළ හැක."
      },
      {
        "word": "prestiž",
        "reading": "ප්‍රෙස්තිෂ්",
        "meaning": "සමාජ ගෞරවය",
        "example": "Jezička prava obuhvataju pristup obrazovanju i javnim uslugama.",
        "translation": "භාෂා අයිතිවාසිකම් අධ්‍යාපනයට හා රාජ්‍ය සේවාවලට ප්‍රවේශය ඇතුළත් කරයි."
      },
      {
        "word": "stigmatizacija",
        "reading": "ස්තිග්මාතිසාට්සියා",
        "meaning": "අපකීර්තියට පත් කිරීම",
        "example": "U izveštaju se pojam „stigmatizacija“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “අපකීර්තියට පත් කිරීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "višejezičnost",
        "reading": "විෂෙයෙසිච්නොස්ත්",
        "meaning": "බහුභාෂිකත්වය",
        "example": "Autori koriste izraz „višejezičnost“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “බහුභාෂිකත්වය” යන පදය භාවිත කරති."
      },
      {
        "word": "jezičko planiranje",
        "reading": "යෙසිච්කො ප්ලානිරාන්යේ",
        "meaning": "භාෂා සැලසුම්කරණය",
        "example": "Razumevanje pojma „jezičko planiranje“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “භාෂා සැලසුම්කරණය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "jezička prava",
        "reading": "යෙසිච්කා ප්‍රාවා",
        "meaning": "භාෂා අයිතිවාසිකම්",
        "example": "U zaključku se jasno navodi kako se „jezička prava“ primenjuje.",
        "translation": "නිගමනයේදී “භාෂා අයිතිවාසිකම්” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U stručnom diskursu razlikujte tvrdnju, dokaz i tumačenje. Jasno označite stepen sigurnosti, navedite ograničenja i povežite svaki zaključak sa odgovarajućim argumentom. Složene odnose izrazite preciznim veznicima i doslednom terminologijom.",
    "examples": [
      {
        "text": "Standardizacija često odražava društvene odnose moći.",
        "reading": "ස්තන්දර්දිසාට්සියා චෙස්තො ඔද්‍රාෂාවා දෘෂ්ත්වෙනේ ඔද්නොසේ මොචි.",
        "meaning": "ප්‍රමිතිකරණය බොහෝවිට සමාජ බල සම්බන්ධතා පිළිබිඹු කරයි."
      },
      {
        "text": "Dijalekatski kontinuum ne prati uvek državne granice.",
        "reading": "දියාලෙකාත්ස්කි කොන්තිනුඋම් නේ ප්‍රාති උවෙක් දර්ෂ්තව්නේ ග්‍රානිට්සේ.",
        "meaning": "උපභාෂා අඛණ්ඩ පරාසය සැමවිටම රාජ්‍ය සීමා අනුගමනය නොකරයි."
      },
      {
        "text": "Stigmatizacija govora može ograničiti društvenu mobilnost.",
        "reading": "ස්තිග්මාතිසාට්සියා ගොවොරා මොෂෙ ඔග්‍රානිචිති දෘෂ්ත්වෙනු මොබිල්නොස්ත්.",
        "meaning": "කථන රටාවක් අපකීර්තියට පත් කිරීම සමාජ සංචලතාව සීමා කළ හැක."
      },
      {
        "text": "Jezička prava obuhvataju pristup obrazovanju i javnim uslugama.",
        "reading": "යෙසඉච්්කා ප්‍රාවා ඔබුහ්වාතායු ප්‍රිස්තුප් ඔබ්‍රාසොවාන්යු ඉ යාව්නිම් උස්ලුගාමා.",
        "meaning": "භාෂා අයිතිවාසිකම් අධ්‍යාපනයට හා රාජ්‍ය සේවාවලට ප්‍රවේශය ඇතුළත් කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Da li standardni jezik ima prednost uvek?",
        "reading": "ඩා ලි ස්තන්දර්ද්නි යෙසඉක් ඉමා ප්‍රෙද්නොස්ත් උවෙක්?",
        "meaning": "සම්මත භාෂාවට සැමවිටම ප්‍රමුඛතාව තිබෙනවාද?"
      },
      {
        "text": "Ne; izbor zavisi od konteksta i prava govornika.",
        "reading": "නේ; ඉස්බොර් සාවිසි ඔද් කොන්ටෙක්ස්තා ඉ ප්‍රාවා ගොවොර්නිකා.",
        "meaning": "නැහැ; තේරීම සන්දර්භය හා කථකයාගේ අයිතිවාසිකම් මත රඳා පවතී."
      },
      {
        "text": "Kako politika utiče na dijalekte?",
        "reading": "කාකො පොලිතිකා උතිචේ නා දියාලෙක්තේ?",
        "meaning": "ප්‍රතිපත්තිය උපභාෂාවලට බලපාන්නේ කෙසේද?"
      },
      {
        "text": "Može ih podržati ili marginalizovati.",
        "reading": "මොෂෙ ඉහ් පොද්ර්ෂාති ඉලි මාර්ගිනාලිසොවාති.",
        "meaning": "ඒවාට සහාය දීමට හෝ පසෙකට තල්ලු කිරීමට හැකියි."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte iskaz i izaberite najpreciznije tumačenje.",
      "audio": "Standardizacija često odražava društvene odnose moći. Dijalekatski kontinuum ne prati uvek državne granice. Stigmatizacija govora može ograničiti društvenu mobilnost. Jezička prava obuhvataju pristup obrazovanju i javnim uslugama.",
      "reading": "ස්තන්දර්දිසාට්සියා චෙස්තො ඔද්‍රාෂාවා දෘෂ්ත්වෙනේ ඔද්නොසේ මොචි. දියාලෙකාත්ස්කි කොන්තිනුඋම් නේ ප්‍රාති උවෙක් දර්ෂ්තව්නේ ග්‍රානිට්සේ. ස්තිග්මාතිසාට්සියා ගොවොරා මොෂෙ ඔග්‍රානිචිති දෘෂ්ත්වෙනු මොබිල්නොස්ත්. යෙසඉච්්කා ප්‍රාවා ඔබුහ්වාතායු ප්‍රිස්තුප් ඔබ්‍රාසොවාන්යු ඉ යාව්නිම් උස්ලුගාමා.",
      "options": [
        "Kontekst nije važan za tumačenje.",
        "Svaka tvrdnja je apsolutno sigurna.",
        "ප්‍රමිතිකරණය බොහෝවිට සමාජ බල සම්බන්ධතා පිළිබිඹු කරයි. උපභාෂා අඛණ්ඩ පරාසය සැමවිටම රාජ්‍ය සීමා අනුගමනය නොකරයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji izraz je ključan za temu ove lekcije?",
        "options": [
          "prestiž",
          "jezičko planiranje",
          "standardizacija"
        ],
        "answer": 2,
        "explanation": "standardizacija je ključni pojam ove teme."
      },
      {
        "prompt": "Koji pojam je važan za razumevanje ove oblasti?",
        "options": [
          "višejezičnost",
          "jezička ideologija",
          "jezička prava"
        ],
        "answer": 0,
        "explanation": "višejezičnost je važan povezani pojam."
      },
      {
        "prompt": "Koji pristup je najpouzdaniji?",
        "options": [
          "Zanemariti alternativna tumačenja",
          "Razmotriti kontekst i ograničenja",
          "Pretpostavku prikazati kao činjenicu"
        ],
        "answer": 1,
        "explanation": "Kontekst i ograničenja sprečavaju neosnovane zaključke."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nedostatak dokaza",
          "Ukloniti sve ograde",
          "Precizno označiti stepen sigurnosti"
        ],
        "answer": 2,
        "explanation": "Precizno označavanje neizvesnosti povećava pouzdanost."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l43",
    "unit": "C2 · Filozofija nauke i epistemološka neizvesnost",
    "title": "C2 · 43 · Filozofija nauke i epistemološka neizvesnost",
    "objective": "Razlikujte dokaz, hipotezu, opovrgljivost i granice naučnog zaključivanja.",
    "vocabulary": [
      {
        "word": "hipoteza",
        "reading": "හිපොතෙසා",
        "meaning": "උපකල්පනය",
        "example": "Hipoteza mora biti izložena mogućnosti opovrgavanja.",
        "translation": "උපකල්පනය වැරදි බව පෙන්විය හැකි පරීක්ෂාවකට විවෘත විය යුතුය."
      },
      {
        "word": "opovrgljivost",
        "reading": "ඔපොව්ර්ග්ලිවොස්ත්",
        "meaning": "අසත්‍ය බව පෙන්විය හැකි බව",
        "example": "Korelacija sama po sebi ne dokazuje uzročnost.",
        "translation": "සහසම්බන්ධතාව පමණක් හේතුකත්වය සනාථ නොකරයි."
      },
      {
        "word": "paradigma",
        "reading": "පාරාදිග්මා",
        "meaning": "චින්තන රාමුව",
        "example": "Replikacija proverava stabilnost nalaza.",
        "translation": "ප්‍රතිනිර්මාණ පරීක්ෂාව සොයාගැනීම්වල ස්ථායිතාව පරීක්ෂා කරයි."
      },
      {
        "word": "empirijski dokaz",
        "reading": "එම්පිරිස්කි දොකාස්",
        "meaning": "අත්දැකීම්මය සාක්ෂිය",
        "example": "Svaki model ima epistemičke granice.",
        "translation": "සෑම ආකෘතියකටම දැනුමේ සීමා ඇත."
      },
      {
        "word": "uzročnost",
        "reading": "උස්රොච්නොස්ත්",
        "meaning": "හේතුකත්වය",
        "example": "U izveštaju se pojam „uzročnost“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “හේතුකත්වය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "korelacija",
        "reading": "කොරෙලාට්සියා",
        "meaning": "සහසම්බන්ධතාව",
        "example": "Autori koriste izraz „korelacija“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “සහසම්බන්ධතාව” යන පදය භාවිත කරති."
      },
      {
        "word": "epistemička granica",
        "reading": "එපිස්තෙමිච්කා ග්‍රානිට්සා",
        "meaning": "දැනුමේ සීමාව",
        "example": "Razumevanje pojma „epistemička granica“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “දැනුමේ සීමාව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "replikacija",
        "reading": "රෙප්ලිකාට්සියා",
        "meaning": "ප්‍රතිනිර්මාණ පරීක්ෂාව",
        "example": "U zaključku se jasno navodi kako se „replikacija“ primenjuje.",
        "translation": "නිගමනයේදී “ප්‍රතිනිර්මාණ පරීක්ෂාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U stručnom diskursu razlikujte tvrdnju, dokaz i tumačenje. Jasno označite stepen sigurnosti, navedite ograničenja i povežite svaki zaključak sa odgovarajućim argumentom. Složene odnose izrazite preciznim veznicima i doslednom terminologijom.",
    "examples": [
      {
        "text": "Hipoteza mora biti izložena mogućnosti opovrgavanja.",
        "reading": "හිපොතෙසා මොරා බිති ඉස්ලොෂෙනා මොගුච්නොස්ති ඔපොව්ර්ගාවාන්යා.",
        "meaning": "උපකල්පනය වැරදි බව පෙන්විය හැකි පරීක්ෂාවකට විවෘත විය යුතුය."
      },
      {
        "text": "Korelacija sama po sebi ne dokazuje uzročnost.",
        "reading": "කොරෙලාට්සියා සාමා පො සෙබි නේ දොකාසුයේ උස්රොච්නොස්ත්.",
        "meaning": "සහසම්බන්ධතාව පමණක් හේතුකත්වය සනාථ නොකරයි."
      },
      {
        "text": "Replikacija proverava stabilnost nalaza.",
        "reading": "රෙප්ලිකාට්සියා ප්‍රොවෙරාවා ස්තාබිල්නොස්ත් නාලාසා.",
        "meaning": "ප්‍රතිනිර්මාණ පරීක්ෂාව සොයාගැනීම්වල ස්ථායිතාව පරීක්ෂා කරයි."
      },
      {
        "text": "Svaki model ima epistemičke granice.",
        "reading": "ස්වාකි මොදෙල් ඉමා එපිස්තෙමිච්කේ ග්‍රානිට්සේ.",
        "meaning": "සෑම ආකෘතියකටම දැනුමේ සීමා ඇත."
      }
    ],
    "dialogue": [
      {
        "text": "Da li korelacija dokazuje uzrok?",
        "reading": "ඩා ලි කොරෙලාට්සියා දොකාසුයේ උස්රොක්?",
        "meaning": "සහසම්බන්ධතාව හේතුව සනාථ කරනවාද?"
      },
      {
        "text": "Ne; potrebni su dodatni dokazi.",
        "reading": "නේ; පොත්‍රෙබ්නි සු දොදාත්නි දොකාසි.",
        "meaning": "නැහැ; අමතර සාක්ෂි අවශ්‍යයි."
      },
      {
        "text": "Kako proveravamo hipotezu?",
        "reading": "කාකො ප්‍රොවෙරාවාමො හිපොතෙසු?",
        "meaning": "උපකල්පනය පරීක්ෂා කරන්නේ කෙසේද?"
      },
      {
        "text": "Jasnim postupkom koji može biti ponovljen.",
        "reading": "යාස්නිම් පොස්තුප්කොම් කොයි මොෂෙ බිති පොනොව්ල්යෙන්.",
        "meaning": "නැවත සිදු කළ හැකි පැහැදිලි ක්‍රියාපටිපාටියකින්."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte iskaz i izaberite najpreciznije tumačenje.",
      "audio": "Hipoteza mora biti izložena mogućnosti opovrgavanja. Korelacija sama po sebi ne dokazuje uzročnost. Replikacija proverava stabilnost nalaza. Svaki model ima epistemičke granice.",
      "reading": "හිපොතෙසා මොරා බිති ඉස්ලොෂෙනා මොගුච්නොස්ති ඔපොව්ර්ගාවාන්යා. කොරෙලාට්සියා සාමා පො සෙබි නේ දොකාසුයේ උස්රොච්නොස්ත්. රෙප්ලිකාට්සියා ප්‍රොවෙරාවා ස්තාබිල්නොස්ත් නාලාසා. ස්වාකි මොදෙල් ඉමා එපිස්තෙමිච්කේ ග්‍රානිට්සේ.",
      "options": [
        "උපකල්පනය වැරදි බව පෙන්විය හැකි පරීක්ෂාවකට විවෘත විය යුතුය. සහසම්බන්ධතාව පමණක් හේතුකත්වය සනාථ නොකරයි.",
        "Kontekst nije važan za tumačenje.",
        "Svaka tvrdnja je apsolutno sigurna."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji izraz je ključan za temu ove lekcije?",
        "options": [
          "hipoteza",
          "empirijski dokaz",
          "epistemička granica"
        ],
        "answer": 0,
        "explanation": "hipoteza je ključni pojam ove teme."
      },
      {
        "prompt": "Koji pojam je važan za razumevanje ove oblasti?",
        "options": [
          "paradigma",
          "korelacija",
          "replikacija"
        ],
        "answer": 1,
        "explanation": "korelacija je važan povezani pojam."
      },
      {
        "prompt": "Koji pristup je najpouzdaniji?",
        "options": [
          "Zanemariti alternativna tumačenja",
          "Pretpostavku prikazati kao činjenicu",
          "Razmotriti kontekst i ograničenja"
        ],
        "answer": 2,
        "explanation": "Kontekst i ograničenja sprečavaju neosnovane zaključke."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Precizno označiti stepen sigurnosti",
          "Sakriti nedostatak dokaza",
          "Ukloniti sve ograde"
        ],
        "answer": 0,
        "explanation": "Precizno označavanje neizvesnosti povećava pouzdanost."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l44",
    "unit": "C2 · Pravna argumentacija, presedan i proporcionalnost",
    "title": "C2 · 44 · Pravna argumentacija, presedan i proporcionalnost",
    "objective": "Analizirajte pravne razloge, hijerarhiju izvora i test proporcionalnosti.",
    "vocabulary": [
      {
        "word": "presedan",
        "reading": "ප්‍රෙසෙදාන්",
        "meaning": "පූර්ව නඩු තීන්දුව",
        "example": "Sud razmatra da li je presedan primenljiv.",
        "translation": "පූර්ව තීන්දුව අදාළදැයි අධිකරණය සලකා බලයි."
      },
      {
        "word": "pravni osnov",
        "reading": "ප්‍රාව්නි ඔස්නොව්",
        "meaning": "නීතිමය පදනම",
        "example": "Ograničenje mora proći test proporcionalnosti.",
        "translation": "සීමාවක් සමානුපාතිකභාව පරීක්ෂාව සමත් විය යුතුය."
      },
      {
        "word": "proporcionalnost",
        "reading": "ප්‍රොපොර්ට්සියොනාල්නොස්ත්",
        "meaning": "සමානුපාතිකභාවය",
        "example": "Teret dokazivanja zavisi od vrste postupka.",
        "translation": "සාක්ෂි ඉදිරිපත් කිරීමේ වගකීම නඩු ක්‍රියාවලිය අනුව වෙනස් වේ."
      },
      {
        "word": "teret dokazivanja",
        "reading": "තෙරෙත් දොකාසිවාන්යා",
        "meaning": "සාක්ෂි ඉදිරිපත් කිරීමේ වගකීම",
        "example": "Odluka mora sadržati jasno obrazloženje.",
        "translation": "තීරණයට පැහැදිලි හේතු දැක්වීමක් තිබිය යුතුය."
      },
      {
        "word": "jurisprudencija",
        "reading": "යුරිස්ප්‍රුදෙන්ට්සියා",
        "meaning": "නීති තීන්දු සම්ප්‍රදාය",
        "example": "U izveštaju se pojam „jurisprudencija“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “නීති තීන්දු සම්ප්‍රදාය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "nadređeni propis",
        "reading": "නාද්‍රෙජෙනි ප්‍රොපිස්",
        "meaning": "ඉහළ බලැති නීතිය",
        "example": "Autori koriste izraz „nadređeni propis“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ඉහළ බලැති නීතිය” යන පදය භාවිත කරති."
      },
      {
        "word": "pravni lek",
        "reading": "ප්‍රාව්නි ලෙක්",
        "meaning": "නීතිමය පිළියම",
        "example": "Razumevanje pojma „pravni lek“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “නීතිමය පිළියම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "obrazložena odluka",
        "reading": "ඔබ්‍රාස්ලොෂෙනා ඔද්ලුකා",
        "meaning": "හේතු දැක්වූ තීරණය",
        "example": "U zaključku se jasno navodi kako se „obrazložena odluka“ primenjuje.",
        "translation": "නිගමනයේදී “හේතු දැක්වූ තීරණය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U stručnom diskursu razlikujte tvrdnju, dokaz i tumačenje. Jasno označite stepen sigurnosti, navedite ograničenja i povežite svaki zaključak sa odgovarajućim argumentom. Složene odnose izrazite preciznim veznicima i doslednom terminologijom.",
    "examples": [
      {
        "text": "Sud razmatra da li je presedan primenljiv.",
        "reading": "සුද් රාස්මාත්‍රා දා ලි යේ ප්‍රෙසෙදාන් ප්‍රිමෙන්ලිව්.",
        "meaning": "පූර්ව තීන්දුව අදාළදැයි අධිකරණය සලකා බලයි."
      },
      {
        "text": "Ograničenje mora proći test proporcionalnosti.",
        "reading": "ඔග්‍රානිචෙන්යේ මොරා ප්‍රොචි තෙස්ත් ප්‍රොපොර්ට්සියොනාල්නොස්ති.",
        "meaning": "සීමාවක් සමානුපාතිකභාව පරීක්ෂාව සමත් විය යුතුය."
      },
      {
        "text": "Teret dokazivanja zavisi od vrste postupka.",
        "reading": "තෙරෙත් දොකාසිවාන්යා සාවිසි ඔද් වර්ස්තේ පොස්තුප්කා.",
        "meaning": "සාක්ෂි ඉදිරිපත් කිරීමේ වගකීම නඩු ක්‍රියාවලිය අනුව වෙනස් වේ."
      },
      {
        "text": "Odluka mora sadržati jasno obrazloženje.",
        "reading": "ඔද්ලුකා මොරා සාද්ර්ෂ්තාති යාස්නො ඔබ්‍රාස්ලොෂෙන්යේ.",
        "meaning": "තීරණයට පැහැදිලි හේතු දැක්වීමක් තිබිය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Da li je taj presedan obavezujući?",
        "reading": "ඩා ලි යේ තායි ප්‍රෙසෙදාන් ඔබාවෙසුයුචි?",
        "meaning": "එම පූර්ව තීන්දුව බැඳීම් සහිතද?"
      },
      {
        "text": "Zavisi od nadležnosti i pravne hijerarhije.",
        "reading": "සාවිසි ඔද් නාද්ලෙෂ්නොස්ති ඉ ප්‍රාව්නේ හි‍යෙරාර්හියේ.",
        "meaning": "අධිකරණ බලය හා නීති ධුරාවලිය මත රඳා පවතී."
      },
      {
        "text": "Kako se primenjuje proporcionalnost?",
        "reading": "කාකො සේ ප්‍රිමෙන්යුයේ ප්‍රොපොර්ට්සියොනාල්නොස්ත්?",
        "meaning": "සමානුපාතිකභාවය යොදන්නේ කෙසේද?"
      },
      {
        "text": "Poređenjem cilja, nužnosti i posledica mere.",
        "reading": "පොරෙජෙන්යෙම් ට්සිල්යා, නුෂ්නොස්ති ඉ පොස්ලෙඩිට්සා මෙරේ.",
        "meaning": "අරමුණ, අවශ්‍යතාව සහ පියවරේ ප්‍රතිවිපාක සසඳා බැලීමෙන්."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte iskaz i izaberite najpreciznije tumačenje.",
      "audio": "Sud razmatra da li je presedan primenljiv. Ograničenje mora proći test proporcionalnosti. Teret dokazivanja zavisi od vrste postupka. Odluka mora sadržati jasno obrazloženje.",
      "reading": "සුද් රාස්මාත්‍රා දා ලි යේ ප්‍රෙසෙදාන් ප්‍රිමෙන්ලිව්. ඔග්‍රානිචෙන්යේ මොරා ප්‍රොචි තෙස්ත් ප්‍රොපොර්ට්සියොනාල්නොස්ති. තෙරෙත් දොකාසිවාන්යා සාවිසි ඔද් වර්ස්තේ පොස්තුප්කා. ඔද්ලුකා මොරා සාද්ර්ෂ්තාති යාස්නො ඔබ්‍රාස්ලොෂෙන්යේ.",
      "options": [
        "Kontekst nije važan za tumačenje.",
        "පූර්ව තීන්දුව අදාළදැයි අධිකරණය සලකා බලයි. සීමාවක් සමානුපාතිකභාව පරීක්ෂාව සමත් විය යුතුය.",
        "Svaka tvrdnja je apsolutno sigurna."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji izraz je ključan za temu ove lekcije?",
        "options": [
          "teret dokazivanja",
          "presedan",
          "pravni lek"
        ],
        "answer": 1,
        "explanation": "presedan je ključni pojam ove teme."
      },
      {
        "prompt": "Koji pojam je važan za razumevanje ove oblasti?",
        "options": [
          "proporcionalnost",
          "obrazložena odluka",
          "nadređeni propis"
        ],
        "answer": 2,
        "explanation": "nadređeni propis je važan povezani pojam."
      },
      {
        "prompt": "Koji pristup je najpouzdaniji?",
        "options": [
          "Razmotriti kontekst i ograničenja",
          "Zanemariti alternativna tumačenja",
          "Pretpostavku prikazati kao činjenicu"
        ],
        "answer": 0,
        "explanation": "Kontekst i ograničenja sprečavaju neosnovane zaključke."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nedostatak dokaza",
          "Precizno označiti stepen sigurnosti",
          "Ukloniti sve ograde"
        ],
        "answer": 1,
        "explanation": "Precizno označavanje neizvesnosti povećava pouzdanost."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l45",
    "unit": "C2 · Tekstualna kohezija i organizacija informacija",
    "title": "C2 · 45 · Tekstualna kohezija i organizacija informacija",
    "objective": "Uredite tok informacija pomoću referencije, tematskog razvoja i kohezivnih veza.",
    "vocabulary": [
      {
        "word": "kohezija",
        "reading": "කොහෙසියා",
        "meaning": "පාඨ සම්බන්ධතාව",
        "example": "Kohezija povezuje rečenice vidljivim jezičkim sredstvima.",
        "translation": "පාඨ සම්බන්ධතාව භාෂාමය ක්‍රමවලින් වාක්‍ය එකට බැඳේ."
      },
      {
        "word": "koherencija",
        "reading": "කොහෙරෙන්ට්සියා",
        "meaning": "අර්ථමය අඛණ්ඩතාව",
        "example": "Koherencija zavisi od logičkog razvoja ideja.",
        "translation": "අර්ථමය අඛණ්ඩතාව අදහස්වල තාර්කික වර්ධනය මත රඳා පවතී."
      },
      {
        "word": "referencijalni lanac",
        "reading": "රෙෆෙරෙන්ට්සියාල්නි ලානාට්ස්",
        "meaning": "යොමු සම්බන්ධ දාමය",
        "example": "Anafora upućuje na prethodno pomenuti element.",
        "translation": "අනාෆොරා පෙර සඳහන් කළ අංගයකට යොමු කරයි."
      },
      {
        "word": "tematski progres",
        "reading": "තෙමාත්ස්කි ප්‍රොග්‍රෙස්",
        "meaning": "මාතෘකා ප්‍රගතිය",
        "example": "Tematski progres održava ravnotežu između poznatog i novog.",
        "translation": "මාතෘකා ප්‍රගතිය දන්නා හා නව තොරතුරු අතර සමතුලිතතාව රකියි."
      },
      {
        "word": "anafora",
        "reading": "අනාෆොරා",
        "meaning": "පෙර සඳහන් දෙයට යොමුව",
        "example": "U izveštaju se pojam „anafora“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “පෙර සඳහන් දෙයට යොමුව” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "katafora",
        "reading": "කතාෆොරා",
        "meaning": "ඉදිරියේ සඳහන් දෙයට යොමුව",
        "example": "Autori koriste izraz „katafora“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ඉදිරියේ සඳහන් දෙයට යොමුව” යන පදය භාවිත කරති."
      },
      {
        "word": "elipsa",
        "reading": "එලිප්සා",
        "meaning": "අත්හැරීම",
        "example": "Razumevanje pojma „elipsa“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අත්හැරීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "veznik",
        "reading": "වෙස්නික්",
        "meaning": "සම්බන්ධකය",
        "example": "U zaključku se jasno navodi kako se „veznik“ primenjuje.",
        "translation": "නිගමනයේදී “සම්බන්ධකය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U stručnom diskursu razlikujte tvrdnju, dokaz i tumačenje. Jasno označite stepen sigurnosti, navedite ograničenja i povežite svaki zaključak sa odgovarajućim argumentom. Složene odnose izrazite preciznim veznicima i doslednom terminologijom.",
    "examples": [
      {
        "text": "Kohezija povezuje rečenice vidljivim jezičkim sredstvima.",
        "reading": "කොහෙසියා පොවෙසුයේ රෙචෙනිට්සේ විදිල්යවිම් යෙසඉච්්කිම් ස්‍රෙද්ස්ත්විමා.",
        "meaning": "පාඨ සම්බන්ධතාව භාෂාමය ක්‍රමවලින් වාක්‍ය එකට බැඳේ."
      },
      {
        "text": "Koherencija zavisi od logičkog razvoja ideja.",
        "reading": "කොහෙරෙන්ට්සියා සාවිසි ඔද් ලොගිච්කොග් රාස්වොයා ඉදෙයා.",
        "meaning": "අර්ථමය අඛණ්ඩතාව අදහස්වල තාර්කික වර්ධනය මත රඳා පවතී."
      },
      {
        "text": "Anafora upućuje na prethodno pomenuti element.",
        "reading": "අනාෆොරා උපුචුයේ නා ප්‍රෙත්හොද්නො පොමෙනුති එලෙමෙන්ත්.",
        "meaning": "අනාෆොරා පෙර සඳහන් කළ අංගයකට යොමු කරයි."
      },
      {
        "text": "Tematski progres održava ravnotežu između poznatog i novog.",
        "reading": "තෙමාත්ස්කි ප්‍රොග්‍රෙස් ඔද්ර්ෂාවා රාව්නොතෙෂු ඉස්මෙජු පොස්නාතොග් ඉ නොවොග්.",
        "meaning": "මාතෘකා ප්‍රගතිය දන්නා හා නව තොරතුරු අතර සමතුලිතතාව රකියි."
      }
    ],
    "dialogue": [
      {
        "text": "Zašto je ovaj pasus teško pratiti?",
        "reading": "සාෂ්තො යේ ඔවායි පාසුස් තෙෂ්කො ප්‍රාතිති?",
        "meaning": "මෙම ඡේදය අනුගමනය කිරීමට අපහසු ඇයි?"
      },
      {
        "text": "Referencije nisu dovoljno jasne.",
        "reading": "රෙෆෙරෙන්ට්සේ නීසු දොවොල්ය්නො යාස්නේ.",
        "meaning": "යොමු කිරීම් ප්‍රමාණවත් ලෙස පැහැදිලි නැහැ."
      },
      {
        "text": "Kako možemo poboljšati tok?",
        "reading": "කාකො මොෂෙමො පොබොල්ෂාති තොක්?",
        "meaning": "තොරතුරු ගලායාම වැඩිදියුණු කරන්නේ කෙසේද?"
      },
      {
        "text": "Uvesti jasne veze i postepeno uvoditi nove pojmove.",
        "reading": "උවෙස්ති යාස්නේ වෙසේ ඉ පොස්තෙපෙනො උවොදිති නොවේ පොය්මොවේ.",
        "meaning": "පැහැදිලි සම්බන්ධක යොදා නව සංකල්ප ක්‍රමයෙන් හඳුන්වා දීමෙන්."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte iskaz i izaberite najpreciznije tumačenje.",
      "audio": "Kohezija povezuje rečenice vidljivim jezičkim sredstvima. Koherencija zavisi od logičkog razvoja ideja. Anafora upućuje na prethodno pomenuti element. Tematski progres održava ravnotežu između poznatog i novog.",
      "reading": "කොහෙසියා පොවෙසුයේ රෙචෙනිට්සේ විදිල්යවිම් යෙසඉච්්කිම් ස්‍රෙද්ස්ත්විමා. කොහෙරෙන්ට්සියා සාවිසි ඔද් ලොගිච්කොග් රාස්වොයා ඉදෙයා. අනාෆොරා උපුචුයේ නා ප්‍රෙත්හොද්නො පොමෙනුති එලෙමෙන්ත්. තෙමාත්ස්කි ප්‍රොග්‍රෙස් ඔද්ර්ෂාවා රාව්නොතෙෂු ඉස්මෙජු පොස්නාතොග් ඉ නොවොග්.",
      "options": [
        "Kontekst nije važan za tumačenje.",
        "Svaka tvrdnja je apsolutno sigurna.",
        "පාඨ සම්බන්ධතාව භාෂාමය ක්‍රමවලින් වාක්‍ය එකට බැඳේ. අර්ථමය අඛණ්ඩතාව අදහස්වල තාර්කික වර්ධනය මත රඳා පවතී."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji izraz je ključan za temu ove lekcije?",
        "options": [
          "tematski progres",
          "elipsa",
          "kohezija"
        ],
        "answer": 2,
        "explanation": "kohezija je ključni pojam ove teme."
      },
      {
        "prompt": "Koji pojam je važan za razumevanje ove oblasti?",
        "options": [
          "katafora",
          "referencijalni lanac",
          "veznik"
        ],
        "answer": 0,
        "explanation": "katafora je važan povezani pojam."
      },
      {
        "prompt": "Koji pristup je najpouzdaniji?",
        "options": [
          "Zanemariti alternativna tumačenja",
          "Razmotriti kontekst i ograničenja",
          "Pretpostavku prikazati kao činjenicu"
        ],
        "answer": 1,
        "explanation": "Kontekst i ograničenja sprečavaju neosnovane zaključke."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nedostatak dokaza",
          "Ukloniti sve ograde",
          "Precizno označiti stepen sigurnosti"
        ],
        "answer": 2,
        "explanation": "Precizno označavanje neizvesnosti povećava pouzdanost."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l46",
    "unit": "C2 · Etika prevođenja i vidljivost prevodioca",
    "title": "C2 · 46 · Etika prevođenja i vidljivost prevodioca",
    "objective": "Razmotrite odgovornost prevodioca, intervenciju, vernost i kulturno posredovanje.",
    "vocabulary": [
      {
        "word": "prevodilačka etika",
        "reading": "ප්‍රෙවොදිලාච්කා එතිකා",
        "meaning": "පරිවර්තන ආචාරධර්ම",
        "example": "Prevodilačka odluka može promeniti ton izvornika.",
        "translation": "පරිවර්තන තීරණයක් මුල් පාඨයේ ස්වරය වෙනස් කළ හැක."
      },
      {
        "word": "vidljivost",
        "reading": "විද්ල්යිවොස්ත්",
        "meaning": "දෘශ්‍යමානභාවය",
        "example": "Vidljivost prevodioca zavisi od žanra i izdavačke prakse.",
        "translation": "පරිවර්තකයාගේ දෘශ්‍යමානභාවය ප්‍රභේදය හා ප්‍රකාශන ක්‍රමය මත රඳා පවතී."
      },
      {
        "word": "intervencija",
        "reading": "ඉන්ටර්වෙන්ට්සියා",
        "meaning": "මැදිහත්වීම",
        "example": "Kulturno posredovanje zahteva poznavanje obe sredine.",
        "translation": "සංස්කෘතික මැදිහත්වීමට සංස්කෘතික පරිසර දෙකම දැනගැනීම අවශ්‍යය."
      },
      {
        "word": "vernost",
        "reading": "වෙර්නොස්ත්",
        "meaning": "විශ්වාසනීය අනුගතභාවය",
        "example": "Napomena prevodioca može objasniti neprevodivost.",
        "translation": "පරිවර්තක සටහනක් පරිවර්තනය කළ නොහැකි බව පැහැදිලි කළ හැක."
      },
      {
        "word": "kulturno posredovanje",
        "reading": "කුල්තුර්නො පොස්‍රෙදොවාන්යේ",
        "meaning": "සංස්කෘතික මැදිහත්වීම",
        "example": "U izveštaju se pojam „kulturno posredovanje“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “සංස්කෘතික මැදිහත්වීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "neprevodivost",
        "reading": "නෙප්‍රෙවොදිවොස්ත්",
        "meaning": "පරිවර්තනය කළ නොහැකි බව",
        "example": "Autori koriste izraz „neprevodivost“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “පරිවර්තනය කළ නොහැකි බව” යන පදය භාවිත කරති."
      },
      {
        "word": "paratekst",
        "reading": "පාරාතෙක්ස්ත්",
        "meaning": "අමතර පාඨ",
        "example": "Razumevanje pojma „paratekst“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අමතර පාඨ” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "prevodilačka odluka",
        "reading": "ප්‍රෙවොදිලාච්කා ඔද්ලුකා",
        "meaning": "පරිවර්තන තීරණය",
        "example": "U zaključku se jasno navodi kako se „prevodilačka odluka“ primenjuje.",
        "translation": "නිගමනයේදී “පරිවර්තන තීරණය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U stručnom diskursu razlikujte tvrdnju, dokaz i tumačenje. Jasno označite stepen sigurnosti, navedite ograničenja i povežite svaki zaključak sa odgovarajućim argumentom. Složene odnose izrazite preciznim veznicima i doslednom terminologijom.",
    "examples": [
      {
        "text": "Prevodilačka odluka može promeniti ton izvornika.",
        "reading": "ප්‍රෙවොදිලාච්කා ඔද්ලුකා මොෂෙ ප්‍රොමෙනිති තොන් ඉස්වොර්නිකා.",
        "meaning": "පරිවර්තන තීරණයක් මුල් පාඨයේ ස්වරය වෙනස් කළ හැක."
      },
      {
        "text": "Vidljivost prevodioca zavisi od žanra i izdavačke prakse.",
        "reading": "විදිල්යඉව්ොස්ත් ප්‍රෙවොඩියොට්සා සාවිසි ඔද් ෂාන්රා ඉ ඉස්දාවාච්කේ ප්‍රාක්සේ.",
        "meaning": "පරිවර්තකයාගේ දෘශ්‍යමානභාවය ප්‍රභේදය හා ප්‍රකාශන ක්‍රමය මත රඳා පවතී."
      },
      {
        "text": "Kulturno posredovanje zahteva poznavanje obe sredine.",
        "reading": "කුල්තුර්නො පොස්‍රෙදොවාන්යේ සාහ්තෙවා පොස්නාවාන්යේ ඔබේ ස්‍රෙදිනේ.",
        "meaning": "සංස්කෘතික මැදිහත්වීමට සංස්කෘතික පරිසර දෙකම දැනගැනීම අවශ්‍යය."
      },
      {
        "text": "Napomena prevodioca može objasniti neprevodivost.",
        "reading": "නාපොමෙනා ප්‍රෙවොදියොට්සා මොෂෙ ඔබ්යස්නිති නෙප්‍රෙවොදිවොස්ත්.",
        "meaning": "පරිවර්තක සටහනක් පරිවර්තනය කළ නොහැකි බව පැහැදිලි කළ හැක."
      }
    ],
    "dialogue": [
      {
        "text": "Da li prevodilac sme da interveniše?",
        "reading": "ඩා ලි ප්‍රෙවොදිලාට්ස් ස්මෙ දා ඉන්ටර්වෙනිෂේ?",
        "meaning": "පරිවර්තකයාට මැදිහත් විය හැකිද?"
      },
      {
        "text": "Samo kada je intervencija opravdana i transparentna.",
        "reading": "සාමො කාදා යේ ඉන්ටර්වෙන්ට්සියා ඔප්‍රාව්දානා ඉ ත්‍රාන්ස්පාරෙන්ත්නා.",
        "meaning": "මැදිහත්වීම සාධාරණ හා විනිවිද පෙනෙන විට පමණයි."
      },
      {
        "text": "Kako čuvamo kulturnu nijansu?",
        "reading": "කාකො චුවාමො කුල්තුර්නු නියන්සු?",
        "meaning": "සංස්කෘතික සියුම් අර්ථය රකින්නේ කෙසේද?"
      },
      {
        "text": "Objašnjenjem, prilagođavanjem ili pažljivom napomenom.",
        "reading": "ඔබ්යෂ්න්යෙන්, ප්‍රිලාගොජාවාන්යෙම් ඉලි පාෂ්ල්යඉව්ොම් නාපොමෙනොම්.",
        "meaning": "පැහැදිලි කිරීමෙන්, අනුවර්තනයෙන් හෝ සැලකිලිමත් සටහනකින්."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte iskaz i izaberite najpreciznije tumačenje.",
      "audio": "Prevodilačka odluka može promeniti ton izvornika. Vidljivost prevodioca zavisi od žanra i izdavačke prakse. Kulturno posredovanje zahteva poznavanje obe sredine. Napomena prevodioca može objasniti neprevodivost.",
      "reading": "ප්‍රෙවොදිලාච්කා ඔද්ලුකා මොෂෙ ප්‍රොමෙනිති තොන් ඉස්වොර්නිකා. විදිල්යඉව්ොස්ත් ප්‍රෙවොඩියොට්සා සාවිසි ඔද් ෂාන්රා ඉ ඉස්දාවාච්කේ ප්‍රාක්සේ. කුල්තුර්නො පොස්‍රෙදොවාන්යේ සාහ්තෙවා පොස්නාවාන්යේ ඔබේ ස්‍රෙදිනේ. නාපොමෙනා ප්‍රෙවොදියොට්සා මොෂෙ ඔබ්යස්නිති නෙප්‍රෙවොදිවොස්ත්.",
      "options": [
        "පරිවර්තන තීරණයක් මුල් පාඨයේ ස්වරය වෙනස් කළ හැක. පරිවර්තකයාගේ දෘශ්‍යමානභාවය ප්‍රභේදය හා ප්‍රකාශන ක්‍රමය මත රඳා පවතී.",
        "Kontekst nije važan za tumačenje.",
        "Svaka tvrdnja je apsolutno sigurna."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji izraz je ključan za temu ove lekcije?",
        "options": [
          "prevodilačka etika",
          "vernost",
          "paratekst"
        ],
        "answer": 0,
        "explanation": "prevodilačka etika je ključni pojam ove teme."
      },
      {
        "prompt": "Koji pojam je važan za razumevanje ove oblasti?",
        "options": [
          "intervencija",
          "neprevodivost",
          "prevodilačka odluka"
        ],
        "answer": 1,
        "explanation": "neprevodivost je važan povezani pojam."
      },
      {
        "prompt": "Koji pristup je najpouzdaniji?",
        "options": [
          "Zanemariti alternativna tumačenja",
          "Pretpostavku prikazati kao činjenicu",
          "Razmotriti kontekst i ograničenja"
        ],
        "answer": 2,
        "explanation": "Kontekst i ograničenja sprečavaju neosnovane zaključke."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Precizno označiti stepen sigurnosti",
          "Sakriti nedostatak dokaza",
          "Ukloniti sve ograde"
        ],
        "answer": 0,
        "explanation": "Precizno označavanje neizvesnosti povećava pouzdanost."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l47",
    "unit": "C2 · Krizna komunikacija i poverenje javnosti",
    "title": "C2 · 47 · Krizna komunikacija i poverenje javnosti",
    "objective": "Oblikujte tačne, pravovremene i odgovorne poruke u uslovima neizvesnosti.",
    "vocabulary": [
      {
        "word": "krizno saopštenje",
        "reading": "ක්‍රිස්නො සාඔප්ෂ්තෙන්යේ",
        "meaning": "අර්බුද නිවේදනය",
        "example": "Krizno saopštenje mora jasno razdvojiti činjenice i pretpostavke.",
        "translation": "අර්බුද නිවේදනය කරුණු හා උපකල්පන පැහැදිලිව වෙන් කළ යුතුය."
      },
      {
        "word": "pravovremenost",
        "reading": "ප්‍රාවොව්‍රෙමෙනොස්ත්",
        "meaning": "කාලෝචිතභාවය",
        "example": "Pravovremena ispravka može sprečiti širenje glasina.",
        "translation": "කාලෝචිත නිවැරදි කිරීමකට කටකතා පැතිරීම වැළැක්විය හැක."
      },
      {
        "word": "provera činjenica",
        "reading": "ප්‍රොවෙරා චිනියෙනිට්සා",
        "meaning": "කරුණු පරීක්ෂාව",
        "example": "Transparentnost ne znači objavljivanje neproverenih podataka.",
        "translation": "විනිවිදභාවය යනු තහවුරු නොකළ දත්ත ප්‍රකාශ කිරීම නොවේ."
      },
      {
        "word": "glasina",
        "reading": "ග්ලාසිනා",
        "meaning": "කටකතාව",
        "example": "Odgovorna poruka navodi šta je još nepoznato.",
        "translation": "වගකීම් සහිත පණිවිඩයක් තවමත් නොදන්නා දේ සඳහන් කරයි."
      },
      {
        "word": "transparentnost",
        "reading": "ත්‍රාන්ස්පාරෙන්ත්නොස්ත්",
        "meaning": "විනිවිදභාවය",
        "example": "U izveštaju se pojam „transparentnost“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “විනිවිදභාවය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "odgovornost",
        "reading": "ඔද්ගොවොර්නොස්ත්",
        "meaning": "වගකීම",
        "example": "Autori koriste izraz „odgovornost“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “වගකීම” යන පදය භාවිත කරති."
      },
      {
        "word": "rizik po reputaciju",
        "reading": "රිසික් පො රෙපුතාට්සියු",
        "meaning": "කීර්තිනාම අවදානම",
        "example": "Razumevanje pojma „rizik po reputaciju“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “කීර්තිනාම අවදානම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "korektivna poruka",
        "reading": "කොරෙක්තිව්නා පොරුකා",
        "meaning": "නිවැරදි කිරීමේ පණිවිඩය",
        "example": "U zaključku se jasno navodi kako se „korektivna poruka“ primenjuje.",
        "translation": "නිගමනයේදී “නිවැරදි කිරීමේ පණිවිඩය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U stručnom diskursu razlikujte tvrdnju, dokaz i tumačenje. Jasno označite stepen sigurnosti, navedite ograničenja i povežite svaki zaključak sa odgovarajućim argumentom. Složene odnose izrazite preciznim veznicima i doslednom terminologijom.",
    "examples": [
      {
        "text": "Krizno saopštenje mora jasno razdvojiti činjenice i pretpostavke.",
        "reading": "ක්‍රිස්නො සාඔප්ෂ්තෙන්යේ මොරා යාස්නො රාස්ද්වොයිති චිනියෙනිට්සේ ඉ ප්‍රෙත්පොස්තාව්කේ.",
        "meaning": "අර්බුද නිවේදනය කරුණු හා උපකල්පන පැහැදිලිව වෙන් කළ යුතුය."
      },
      {
        "text": "Pravovremena ispravka može sprečiti širenje glasina.",
        "reading": "ප්‍රාවොව්‍රෙමෙනා ඉස්ප්‍රාව්කා මොෂෙ ස්ප්‍රෙචිති ෂිරෙන්යේ ග්ලාසිනා.",
        "meaning": "කාලෝචිත නිවැරදි කිරීමකට කටකතා පැතිරීම වැළැක්විය හැක."
      },
      {
        "text": "Transparentnost ne znači objavljivanje neproverenih podataka.",
        "reading": "ත්‍රාන්ස්පාරෙන්ත්නොස්ත් නේ ස්නාචි ඔබ්යාව්ල්යාවාන්යේ නෙප්‍රොවෙරෙනිහ් පොදතාකා.",
        "meaning": "විනිවිදභාවය යනු තහවුරු නොකළ දත්ත ප්‍රකාශ කිරීම නොවේ."
      },
      {
        "text": "Odgovorna poruka navodi šta je još nepoznato.",
        "reading": "ඔද්ගොවොර්නා පොරුකා නාවොදි ෂ්තා යේ යොෂ් නෙපොස්නාතො.",
        "meaning": "වගකීම් සහිත පණිවිඩයක් තවමත් නොදන්නා දේ සඳහන් කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Da li imamo potvrđene informacije?",
        "reading": "ඩා ලි ඉමාමො පොත්ව්ර්ජෙනේ ඉන්ෆොර්මාට්සියේ?",
        "meaning": "අපට තහවුරු කළ තොරතුරු තිබෙනවාද?"
      },
      {
        "text": "Imamo deo; ostalo jasno označavamo kao nepoznato.",
        "reading": "ඉමාමො දෙඔ; ඔස්තාලො යාස්නො ඔස්නාචාවාමො කාඔ නෙපොස්නාතො.",
        "meaning": "කොටසක් තිබෙනවා; ඉතිරිය නොදන්නා බව පැහැදිලිව දක්වමු."
      },
      {
        "text": "Kada šaljemo ispravku?",
        "reading": "කාදා ෂාල්යෙමො ඉස්ප්‍රාව්කු?",
        "meaning": "නිවැරදි කිරීම යවන්නේ කවදාද?"
      },
      {
        "text": "Čim proverimo podatke i odobrimo formulaciju.",
        "reading": "චිම් ප්‍රොවෙරිමො පොදත්කේ ඉ ඔදොබ්‍රිමො ෆොර්මුලාට්සියු.",
        "meaning": "දත්ත පරීක්ෂා කර වචන තේරීම අනුමත කළ වහාම."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte iskaz i izaberite najpreciznije tumačenje.",
      "audio": "Krizno saopštenje mora jasno razdvojiti činjenice i pretpostavke. Pravovremena ispravka može sprečiti širenje glasina. Transparentnost ne znači objavljivanje neproverenih podataka. Odgovorna poruka navodi šta je još nepoznato.",
      "reading": "ක්‍රිස්නො සාඔප්ෂ්තෙන්යේ මොරා යාස්නො රාස්ද්වොයිති චිනියෙනිට්සේ ඉ ප්‍රෙත්පොස්තාව්කේ. ප්‍රාවොව්‍රෙමෙනා ඉස්ප්‍රාව්කා මොෂෙ ස්ප්‍රෙචිති ෂිරෙන්යේ ග්ලාසිනා. ත්‍රාන්ස්පාරෙන්ත්නොස්ත් නේ ස්නාචි ඔබ්යාව්ල්යාවාන්යේ නෙප්‍රොවෙරෙනිහ් පොදතාකා. ඔද්ගොවොර්නා පොරුකා නාවොදි ෂ්තා යේ යොෂ් නෙපොස්නාතො.",
      "options": [
        "Kontekst nije važan za tumačenje.",
        "අර්බුද නිවේදනය කරුණු හා උපකල්පන පැහැදිලිව වෙන් කළ යුතුය. කාලෝචිත නිවැරදි කිරීමකට කටකතා පැතිරීම වැළැක්විය හැක.",
        "Svaka tvrdnja je apsolutno sigurna."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji izraz je ključan za temu ove lekcije?",
        "options": [
          "glasina",
          "krizno saopštenje",
          "rizik po reputaciju"
        ],
        "answer": 1,
        "explanation": "krizno saopštenje je ključni pojam ove teme."
      },
      {
        "prompt": "Koji pojam je važan za razumevanje ove oblasti?",
        "options": [
          "provera činjenica",
          "korektivna poruka",
          "odgovornost"
        ],
        "answer": 2,
        "explanation": "odgovornost je važan povezani pojam."
      },
      {
        "prompt": "Koji pristup je najpouzdaniji?",
        "options": [
          "Razmotriti kontekst i ograničenja",
          "Zanemariti alternativna tumačenja",
          "Pretpostavku prikazati kao činjenicu"
        ],
        "answer": 0,
        "explanation": "Kontekst i ograničenja sprečavaju neosnovane zaključke."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nedostatak dokaza",
          "Precizno označiti stepen sigurnosti",
          "Ukloniti sve ograde"
        ],
        "answer": 1,
        "explanation": "Precizno označavanje neizvesnosti povećava pouzdanost."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l48",
    "unit": "C2 · Forenzička pragmatika i tumačenje iskaza",
    "title": "C2 · 48 · Forenzička pragmatika i tumačenje iskaza",
    "objective": "Tumačite govorne činove, implicature i kontekst bez preuranjenih zaključaka.",
    "vocabulary": [
      {
        "word": "govorni čin",
        "reading": "ගොවොර්නි චින්",
        "meaning": "කථන ක්‍රියාව",
        "example": "Doslovni sadržaj ne obuhvata uvek nameru govornika.",
        "translation": "වචනාර්ථය සැමවිටම කථකයාගේ අරමුණ ඇතුළත් නොකරයි."
      },
      {
        "word": "implicatura",
        "reading": "ඉම්ප්ලිකාතුරා",
        "meaning": "අඟවන අර්ථය",
        "example": "Implicatura zavisi od zajedničkog znanja sagovornika.",
        "translation": "අඟවන අර්ථය සංවාදකයන්ගේ පොදු දැනුම මත රඳා පවතී."
      },
      {
        "word": "pretpostavka",
        "reading": "ප්‍රෙත්පොස්තාව්කා",
        "meaning": "පූර්ව උපකල්පනය",
        "example": "Jedan iskaz može istovremeno obavljati više govornih činova.",
        "translation": "එක් ප්‍රකාශයක් එකවර කථන ක්‍රියා කිහිපයක් ඉටු කළ හැක."
      },
      {
        "word": "poricanje",
        "reading": "පොරිකාන්යේ",
        "meaning": "ප්‍රතික්ෂේප කිරීම",
        "example": "Zaključak mora uzeti u obzir alternativna objašnjenja.",
        "translation": "නිගමනය විකල්ප පැහැදිලි කිරීම් සලකා බැලිය යුතුය."
      },
      {
        "word": "indirektnost",
        "reading": "ඉන්දිරෙක්ත්නොස්ත්",
        "meaning": "වක්‍රභාවය",
        "example": "U izveštaju se pojam „indirektnost“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “වක්‍රභාවය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "kontekstualni trag",
        "reading": "කොන්ටෙක්ස්තුආල්නි ත්‍රාග්",
        "meaning": "සන්දර්භීය ඉඟිය",
        "example": "Autori koriste izraz „kontekstualni trag“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “සන්දර්භීය ඉඟිය” යන පදය භාවිත කරති."
      },
      {
        "word": "svedočanstvo",
        "reading": "ස්වෙදොචාන්ස්ත්වො",
        "meaning": "සාක්ෂි ප්‍රකාශය",
        "example": "Razumevanje pojma „svedočanstvo“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “සාක්ෂි ප්‍රකාශය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "interpretativna ograda",
        "reading": "ඉන්ටර්ප්‍රෙතාතිව්නා ඔග්‍රාදා",
        "meaning": "අර්ථකථන සීමා සටහන",
        "example": "U zaključku se jasno navodi kako se „interpretativna ograda“ primenjuje.",
        "translation": "නිගමනයේදී “අර්ථකථන සීමා සටහන” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U stručnom diskursu razlikujte tvrdnju, dokaz i tumačenje. Jasno označite stepen sigurnosti, navedite ograničenja i povežite svaki zaključak sa odgovarajućim argumentom. Složene odnose izrazite preciznim veznicima i doslednom terminologijom.",
    "examples": [
      {
        "text": "Doslovni sadržaj ne obuhvata uvek nameru govornika.",
        "reading": "දොස්ලොව්නි සාද්ර්ෂායි නේ ඔබුහ්වාතා උවෙක් නාමෙරු ගොවොර්නිකා.",
        "meaning": "වචනාර්ථය සැමවිටම කථකයාගේ අරමුණ ඇතුළත් නොකරයි."
      },
      {
        "text": "Implicatura zavisi od zajedničkog znanja sagovornika.",
        "reading": "ඉම්ප්ලිකාතුරා සාවිසි ඔද් සායෙද්නිච්කොග් ස්නාන්යා සාගොවොර්නිකා.",
        "meaning": "අඟවන අර්ථය සංවාදකයන්ගේ පොදු දැනුම මත රඳා පවතී."
      },
      {
        "text": "Jedan iskaz može istovremeno obavljati više govornih činova.",
        "reading": "යෙදාන් ඉස්කාස් මොෂෙ ඉස්තොව්රෙමෙනො ඔබාව්ල්යාති විෂේ ගොවොර්නිහ් චිනොවා.",
        "meaning": "එක් ප්‍රකාශයක් එකවර කථන ක්‍රියා කිහිපයක් ඉටු කළ හැක."
      },
      {
        "text": "Zaključak mora uzeti u obzir alternativna objašnjenja.",
        "reading": "සාක්ල්යුචාක් මොරා උසෙති උ ඔබ්සීර් අල්තෙර්නාතිව්නා ඔබ්යෂ්න්යෙන්යා.",
        "meaning": "නිගමනය විකල්ප පැහැදිලි කිරීම් සලකා බැලිය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Da li je to bilo obećanje ili predlog?",
        "reading": "ඩා ලි යේ තො බිල්ො ඔබෙචාන්යේ ඉලි ප්‍රෙද්ලොග්?",
        "meaning": "එය පොරොන්දුවක්ද යෝජනාවක්ද?"
      },
      {
        "text": "Kontekst ukazuje na predlog, ali nije presudan.",
        "reading": "කොන්ටෙක්ස්ත් උකාසුයේ නා ප්‍රෙද්ලොග්, අලි නියේ ප්‍රෙසුදාන්.",
        "meaning": "සන්දර්භය යෝජනාවක් පෙන්වයි, නමුත් එය තීරණාත්මක නොවේ."
      },
      {
        "text": "Možemo li utvrditi nameru samo iz jedne rečenice?",
        "reading": "මොෂෙමො ලි උත්වර්දිති නාමෙරු සාමො ඉස් යෙදෙනේ රෙචෙනිට්සේ?",
        "meaning": "එක් වාක්‍යයකින් පමණක් අරමුණ තීරණය කළ හැකිද?"
      },
      {
        "text": "Ne; potrebni su širi kontekst i dodatni dokazi.",
        "reading": "නේ; පොත්‍රෙබ්නි සු ෂිරි කොන්ටෙක්ස්ත් ඉ දොදාත්නි දොකාසි.",
        "meaning": "නැහැ; පුළුල් සන්දර්භය හා අමතර සාක්ෂි අවශ්‍යයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte iskaz i izaberite najpreciznije tumačenje.",
      "audio": "Doslovni sadržaj ne obuhvata uvek nameru govornika. Implicatura zavisi od zajedničkog znanja sagovornika. Jedan iskaz može istovremeno obavljati više govornih činova. Zaključak mora uzeti u obzir alternativna objašnjenja.",
      "reading": "දොස්ලොව්නි සාද්ර්ෂායි නේ ඔබුහ්වාතා උවෙක් නාමෙරු ගොවොර්නිකා. ඉම්ප්ලිකාතුරා සාවිසි ඔද් සායෙද්නිච්කොග් ස්නාන්යා සාගොවොර්නිකා. යෙදාන් ඉස්කාස් මොෂෙ ඉස්තොව්රෙමෙනො ඔබාව්ල්යාති විෂේ ගොවොර්නිහ් චිනොවා. සාක්ල්යුචාක් මොරා උසෙති උ ඔබ්සීර් අල්තෙර්නාතිව්නා ඔබ්යෂ්න්යෙන්යා.",
      "options": [
        "Kontekst nije važan za tumačenje.",
        "Svaka tvrdnja je apsolutno sigurna.",
        "වචනාර්ථය සැමවිටම කථකයාගේ අරමුණ ඇතුළත් නොකරයි. අඟවන අර්ථය සංවාදකයන්ගේ පොදු දැනුම මත රඳා පවතී."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji izraz je ključan za temu ove lekcije?",
        "options": [
          "poricanje",
          "svedočanstvo",
          "govorni čin"
        ],
        "answer": 2,
        "explanation": "govorni čin je ključni pojam ove teme."
      },
      {
        "prompt": "Koji pojam je važan za razumevanje ove oblasti?",
        "options": [
          "kontekstualni trag",
          "pretpostavka",
          "interpretativna ograda"
        ],
        "answer": 0,
        "explanation": "kontekstualni trag je važan povezani pojam."
      },
      {
        "prompt": "Koji pristup je najpouzdaniji?",
        "options": [
          "Zanemariti alternativna tumačenja",
          "Razmotriti kontekst i ograničenja",
          "Pretpostavku prikazati kao činjenicu"
        ],
        "answer": 1,
        "explanation": "Kontekst i ograničenja sprečavaju neosnovane zaključke."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nedostatak dokaza",
          "Ukloniti sve ograde",
          "Precizno označiti stepen sigurnosti"
        ],
        "answer": 2,
        "explanation": "Precizno označavanje neizvesnosti povećava pouzdanost."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l49",
    "unit": "C2 · Strukturisana debata, pobijanje i sinteza",
    "title": "C2 · 49 · Strukturisana debata, pobijanje i sinteza",
    "objective": "Branite složen stav, odgovorite na prigovor i integrišite valjane protivargumente.",
    "vocabulary": [
      {
        "word": "teza",
        "reading": "තේසා",
        "meaning": "මූලික තර්කය",
        "example": "Teza mora biti dovoljno precizna da se može osporiti.",
        "translation": "මූලික තර්කය අභියෝග කළ හැකි තරම් නිශ්චිත විය යුතුය."
      },
      {
        "word": "pobijanje",
        "reading": "පොබියාන්යේ",
        "meaning": "ප්‍රතිතර්කයෙන් බිඳ දැමීම",
        "example": "Koncesija može ojačati ukupnu argumentaciju.",
        "translation": "ප්‍රතිපක්ෂයේ කරුණක් පිළිගැනීම සමස්ත තර්කය ශක්තිමත් කළ හැක."
      },
      {
        "word": "koncesija",
        "reading": "කොන්ට්සෙසියා",
        "meaning": "ප්‍රතිපක්ෂයේ කරුණක් පිළිගැනීම",
        "example": "Protuprimer testira domet opšte tvrdnje.",
        "translation": "ප්‍රතිඋදාහරණයක් සාමාන්‍ය ප්‍රකාශයේ පරාසය පරීක්ෂා කරයි."
      },
      {
        "word": "replika",
        "reading": "රෙප්ලිකා",
        "meaning": "පිළිතුරු තර්කය",
        "example": "Sinteza povezuje opravdane uvide obe strane.",
        "translation": "සංශ්ලේෂණය දෙපාර්ශ්වයේ සාධාරණ අදහස් සම්බන්ධ කරයි."
      },
      {
        "word": "sinteza",
        "reading": "සින්තෙසා",
        "meaning": "සංශ්ලේෂණය",
        "example": "U izveštaju se pojam „sinteza“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “සංශ්ලේෂණය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "premisa",
        "reading": "ප්‍රෙමිසා",
        "meaning": "පූර්ව පදනම",
        "example": "Autori koriste izraz „premisa“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “පූර්ව පදනම” යන පදය භාවිත කරති."
      },
      {
        "word": "kontraprimer",
        "reading": "ප්‍රොතුප්‍රිමෙර්",
        "meaning": "ප්‍රතිඋදාහරණය",
        "example": "Razumevanje pojma „kontraprimer“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “ප්‍රතිඋදාහරණය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "teret argumentacije",
        "reading": "තෙරෙත් අර්ගුමෙන්තාට්සියේ",
        "meaning": "තර්ක ඉදිරිපත් කිරීමේ වගකීම",
        "example": "U zaključku se jasno navodi kako se „teret argumentacije“ primenjuje.",
        "translation": "නිගමනයේදී “තර්ක ඉදිරිපත් කිරීමේ වගකීම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U stručnom diskursu razlikujte tvrdnju, dokaz i tumačenje. Jasno označite stepen sigurnosti, navedite ograničenja i povežite svaki zaključak sa odgovarajućim argumentom. Složene odnose izrazite preciznim veznicima i doslednom terminologijom.",
    "examples": [
      {
        "text": "Teza mora biti dovoljno precizna da se može osporiti.",
        "reading": "තේසා මොරා බිති දොවොල්ය්නො ප්‍රෙට්සිස්නා දා සේ මොෂෙ ඔස්පොරිති.",
        "meaning": "මූලික තර්කය අභියෝග කළ හැකි තරම් නිශ්චිත විය යුතුය."
      },
      {
        "text": "Koncesija može ojačati ukupnu argumentaciju.",
        "reading": "කොන්ට්සෙසියා මොෂෙ ඔයාචාති උකුප්නු අර්ගුමෙන්තාට්සියු.",
        "meaning": "ප්‍රතිපක්ෂයේ කරුණක් පිළිගැනීම සමස්ත තර්කය ශක්තිමත් කළ හැක."
      },
      {
        "text": "Protuprimer testira domet opšte tvrdnje.",
        "reading": "ප්‍රොතුප්‍රිමෙර් තෙස්තිරා දොමෙත් ඔප්ෂ්තේ ත්ව්ර්ද්න්යේ.",
        "meaning": "ප්‍රතිඋදාහරණයක් සාමාන්‍ය ප්‍රකාශයේ පරාසය පරීක්ෂා කරයි."
      },
      {
        "text": "Sinteza povezuje opravdane uvide obe strane.",
        "reading": "සින්තෙසා පොවෙසුයේ ඔප්‍රාව්දානේ උවිදේ ඔබේ ස්ත්‍රානේ.",
        "meaning": "සංශ්ලේෂණය දෙපාර්ශ්වයේ සාධාරණ අදහස් සම්බන්ධ කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Koja je najjača primedba na vašu tezu?",
        "reading": "කොයා යේ නායියාචා ප්‍රිමෙද්බා නා වාෂු තේසු?",
        "meaning": "ඔබේ තර්කයට ඇති ප්‍රබලම විවේචනය කුමක්ද?"
      },
      {
        "text": "Da zanemaruje troškove sprovođenja.",
        "reading": "දා සානෙමාරුයේ ත්‍රොෂ්කොවේ ස්ප්‍රොවොජෙන්යා.",
        "meaning": "ක්‍රියාත්මක කිරීමේ වියදම් නොසලකා හරින බවයි."
      },
      {
        "text": "Kako odgovarate na taj prigovor?",
        "reading": "කාකො ඔද්ගොවාරඅතෙ නා තායි ප්‍රිගොවොර්?",
        "meaning": "එම විවේචනයට ඔබ පිළිතුරු දෙන්නේ කෙසේද?"
      },
      {
        "text": "Prihvatam deo primedbe i preciziram uslove primene.",
        "reading": "ප්‍රිහ්වාතාම් දෙඔ ප්‍රිමෙද්බේ ඉ ප්‍රෙට්සිසිරාම් උස්ලොවේ ප්‍රිමෙනේ.",
        "meaning": "විවේචනයේ කොටසක් පිළිගෙන අදාළ වීමේ කොන්දේසි පැහැදිලි කරමි."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte iskaz i izaberite najpreciznije tumačenje.",
      "audio": "Teza mora biti dovoljno precizna da se može osporiti. Koncesija može ojačati ukupnu argumentaciju. Protuprimer testira domet opšte tvrdnje. Sinteza povezuje opravdane uvide obe strane.",
      "reading": "තේසා මොරා බිති දොවොල්ය්නො ප්‍රෙට්සිස්නා දා සේ මොෂෙ ඔස්පොරිති. කොන්ට්සෙසියා මොෂෙ ඔයාචාති උකුප්නු අර්ගුමෙන්තාට්සියු. ප්‍රොතුප්‍රිමෙර් තෙස්තිරා දොමෙත් ඔප්ෂ්තේ ත්ව්ර්ද්න්යේ. සින්තෙසා පොවෙසුයේ ඔප්‍රාව්දානේ උවිදේ ඔබේ ස්ත්‍රානේ.",
      "options": [
        "මූලික තර්කය අභියෝග කළ හැකි තරම් නිශ්චිත විය යුතුය. ප්‍රතිපක්ෂයේ කරුණක් පිළිගැනීම සමස්ත තර්කය ශක්තිමත් කළ හැක.",
        "Kontekst nije važan za tumačenje.",
        "Svaka tvrdnja je apsolutno sigurna."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji izraz je ključan za temu ove lekcije?",
        "options": [
          "teza",
          "replika",
          "kontraprimer"
        ],
        "answer": 0,
        "explanation": "teza je ključni pojam ove teme."
      },
      {
        "prompt": "Koji pojam je važan za razumevanje ove oblasti?",
        "options": [
          "koncesija",
          "premisa",
          "teret argumentacije"
        ],
        "answer": 1,
        "explanation": "premisa je važan povezani pojam."
      },
      {
        "prompt": "Koji pristup je najpouzdaniji?",
        "options": [
          "Zanemariti alternativna tumačenja",
          "Pretpostavku prikazati kao činjenicu",
          "Razmotriti kontekst i ograničenja"
        ],
        "answer": 2,
        "explanation": "Kontekst i ograničenja sprečavaju neosnovane zaključke."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Precizno označiti stepen sigurnosti",
          "Sakriti nedostatak dokaza",
          "Ukloniti sve ograde"
        ],
        "answer": 0,
        "explanation": "Precizno označavanje neizvesnosti povećava pouzdanost."
      }
    ]
  }),
  () => ({
    "id": "sr-c2-l50",
    "unit": "C2 · C2 završni projekat: integrisana stručna komunikacija",
    "title": "C2 · 50 · C2 završni projekat: integrisana stručna komunikacija",
    "objective": "Samostalno izložite, obrazložite i odbranite složen stav uz precizno upravljanje neizvesnošću.",
    "vocabulary": [
      {
        "word": "integrisana kompetencija",
        "reading": "ඉන්ටෙග්‍රිසානා කොම්පෙතෙන්ට්සියා",
        "meaning": "ඒකාබද්ධ නිපුණතාව",
        "example": "Izlaganje povezuje pitanje, metod i nalaze u jednu celinu.",
        "translation": "ඉදිරිපත් කිරීම ප්‍රශ්නය, ක්‍රමය හා සොයාගැනීම් එකම සමස්තයකට සම්බන්ධ කරයි."
      },
      {
        "word": "argumentaciona linija",
        "reading": "අර්ගුමෙන්තාට්සියොනා ලිනියා",
        "meaning": "තර්ක මාලාව",
        "example": "Svaki zaključak mora imati odgovarajuću dokaznu osnovu.",
        "translation": "සෑම නිගමනයකටම ගැළපෙන සාක්ෂි පදනමක් තිබිය යුතුය."
      },
      {
        "word": "metodološko ograničenje",
        "reading": "මෙතොදොලොෂ්කො ඔග්‍රානිචෙන්යේ",
        "meaning": "ක්‍රමවේදී සීමාව",
        "example": "Metodološko ograničenje treba otvoreno navesti.",
        "translation": "ක්‍රමවේදී සීමාව විවෘතව සඳහන් කළ යුතුය."
      },
      {
        "word": "dokazna osnova",
        "reading": "දොකාස්නා ඔස්නොවා",
        "meaning": "සාක්ෂි පදනම",
        "example": "Samoprocena otkriva oblasti za dalji razvoj.",
        "translation": "ස්වයං ඇගයීම තවදුරටත් දියුණු කළ යුතු ක්ෂේත්‍ර හෙළි කරයි."
      },
      {
        "word": "kontraargument",
        "reading": "ප්‍රොතුඅර්ගුමෙන්ත්",
        "meaning": "ප්‍රතිතර්කය",
        "example": "U izveštaju se pojam „kontraargument“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ප්‍රතිතර්කය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "kvalifikacija tvrdnje",
        "reading": "ක්වාලිෆිකාට්සියා ත්ව්ර්ද්න්යේ",
        "meaning": "ප්‍රකාශයක සීමා දැක්වීම",
        "example": "Autori koriste izraz „kvalifikacija tvrdnje“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ප්‍රකාශයක සීමා දැක්වීම” යන පදය භාවිත කරති."
      },
      {
        "word": "zaključna sinteza",
        "reading": "සාක්ල්යුච්නා සින්තෙසා",
        "meaning": "අවසාන සංශ්ලේෂණය",
        "example": "Razumevanje pojma „zaključna sinteza“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අවසාන සංශ්ලේෂණය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "samoprocena",
        "reading": "සාමොප්‍රොට්සෙනා",
        "meaning": "ස්වයං ඇගයීම",
        "example": "U zaključku se jasno navodi kako se „samoprocena“ primenjuje.",
        "translation": "නිගමනයේදී “ස්වයං ඇගයීම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U stručnom diskursu razlikujte tvrdnju, dokaz i tumačenje. Jasno označite stepen sigurnosti, navedite ograničenja i povežite svaki zaključak sa odgovarajućim argumentom. Složene odnose izrazite preciznim veznicima i doslednom terminologijom.",
    "examples": [
      {
        "text": "Izlaganje povezuje pitanje, metod i nalaze u jednu celinu.",
        "reading": "ඉස්ලාගාන්යේ පොවෙසුයේ පිතාන්යේ, මෙතොද් ඉ නාලාසේ උ යෙදුනුට්සෙලිනු.",
        "meaning": "ඉදිරිපත් කිරීම ප්‍රශ්නය, ක්‍රමය හා සොයාගැනීම් එකම සමස්තයකට සම්බන්ධ කරයි."
      },
      {
        "text": "Svaki zaključak mora imati odgovarajuću dokaznu osnovu.",
        "reading": "ස්වාකි සාක්ල්යුචාක් මොරා ඉමාති ඔද්ගොවාරායුචු දොකාස්නු ඔස්නොවු.",
        "meaning": "සෑම නිගමනයකටම ගැළපෙන සාක්ෂි පදනමක් තිබිය යුතුය."
      },
      {
        "text": "Metodološko ograničenje treba otvoreno navesti.",
        "reading": "මෙතොදොලොෂ්කො ඔග්‍රානිචෙන්යේ ත්‍රෙබා ඔත්වොරෙනො නාවෙස්ති.",
        "meaning": "ක්‍රමවේදී සීමාව විවෘතව සඳහන් කළ යුතුය."
      },
      {
        "text": "Samoprocena otkriva oblasti za dalji razvoj.",
        "reading": "සාමොප්‍රොට්සෙනා ඔත්ක්‍රිවා ඔබ්ලාස්ති සා දාල්යි රාස්වොයි.",
        "meaning": "ස්වයං ඇගයීම තවදුරටත් දියුණු කළ යුතු ක්ෂේත්‍ර හෙළි කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Možete li sažeti svoju glavnu tezu?",
        "reading": "මොෂෙතේ ලි සාෂෙති ස්වොයු ග්ලාව්නු තේසු?",
        "meaning": "ඔබේ ප්‍රධාන තර්කය සාරාංශ කළ හැකිද?"
      },
      {
        "text": "Tvrdim da je pristup opravdan, ali samo pod jasno navedenim uslovima.",
        "reading": "ත්වර්දිම් දා යේ ප්‍රිස්තුප් ඔප්‍රාව්දාන්, අලි සාමො පොද් යාස්නො නාවෙදෙනිම් උස්ලොවිමා.",
        "meaning": "මෙම ප්‍රවේශය සාධාරණ බවත් එය පැහැදිලිව සඳහන් කළ කොන්දේසි යටතේ පමණක් බවත් මම තර්ක කරමි."
      },
      {
        "text": "Koje je glavno ograničenje vašeg zaključka?",
        "reading": "කොයේ යේ ග්ලාව්නො ඔග්‍රානිචෙන්යේ වාෂෙග් සාක්ල්යුච්කා?",
        "meaning": "ඔබේ නිගමනයේ ප්‍රධාන සීමාව කුමක්ද?"
      },
      {
        "text": "Dostupni podaci ne omogućavaju potpuno uopštavanje.",
        "reading": "දොස්තුප්නි පොදත්සි නේ ඔමොගුචාවායු පොත්පුනො උඔප්ෂ්තාවාන්යේ.",
        "meaning": "ලබාගත හැකි දත්තවලින් සම්පූර්ණ සාමාන්‍යකරණයක් කළ නොහැක."
      }
    ],
    "listeningPractice": {
      "prompt": "Slušajte iskaz i izaberite najpreciznije tumačenje.",
      "audio": "Izlaganje povezuje pitanje, metod i nalaze u jednu celinu. Svaki zaključak mora imati odgovarajuću dokaznu osnovu. Metodološko ograničenje treba otvoreno navesti. Samoprocena otkriva oblasti za dalji razvoj.",
      "reading": "ඉස්ලාගාන්යේ පොවෙසුයේ පිතාන්යේ, මෙතොද් ඉ නාලාසේ උ යෙදුනුට්සෙලිනු. ස්වාකි සාක්ල්යුචාක් මොරා ඉමාති ඔද්ගොවාරායුචු දොකාස්නු ඔස්නොවු. මෙතොදොලොෂ්කො ඔග්‍රානිචෙන්යේ ත්‍රෙබා ඔත්වොරෙනො නාවෙස්ති. සාමොප්‍රොට්සෙනා ඔත්ක්‍රිවා ඔබ්ලාස්ති සා දාල්යි රාස්වොයි.",
      "options": [
        "Kontekst nije važan za tumačenje.",
        "ඉදිරිපත් කිරීම ප්‍රශ්නය, ක්‍රමය හා සොයාගැනීම් එකම සමස්තයකට සම්බන්ධ කරයි. සෑම නිගමනයකටම ගැළපෙන සාක්ෂි පදනමක් තිබිය යුතුය.",
        "Svaka tvrdnja je apsolutno sigurna."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji izraz je ključan za temu ove lekcije?",
        "options": [
          "dokazna osnova",
          "integrisana kompetencija",
          "zaključna sinteza"
        ],
        "answer": 1,
        "explanation": "integrisana kompetencija je ključni pojam ove teme."
      },
      {
        "prompt": "Koji pojam je važan za razumevanje ove oblasti?",
        "options": [
          "metodološko ograničenje",
          "samoprocena",
          "kvalifikacija tvrdnje"
        ],
        "answer": 2,
        "explanation": "kvalifikacija tvrdnje je važan povezani pojam."
      },
      {
        "prompt": "Koji pristup je najpouzdaniji?",
        "options": [
          "Razmotriti kontekst i ograničenja",
          "Zanemariti alternativna tumačenja",
          "Pretpostavku prikazati kao činjenicu"
        ],
        "answer": 0,
        "explanation": "Kontekst i ograničenja sprečavaju neosnovane zaključke."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nedostatak dokaza",
          "Precizno označiti stepen sigurnosti",
          "Ukloniti sve ograde"
        ],
        "answer": 1,
        "explanation": "Precizno označavanje neizvesnosti povećava pouzdanost."
      }
    ]
  })
];
export const LESSON_COUNT = lessonFactories.length;
export function getLesson(index) { if (!Number.isInteger(index) || index < 0 || index >= LESSON_COUNT) return null; return lessonFactories[index](); }
export function forEachLesson(callback) { for (let index=0; index<LESSON_COUNT; index+=1) callback(lessonFactories[index](),index); }
