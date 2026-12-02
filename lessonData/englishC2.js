// Lazy BasaNova English C2 lesson data. One lesson object is created on demand.
const lessonFactories = [
  () => ({
    "id": "en-c2-l1",
    "unit": "C2 · Pragmatic implicature and indirect meaning",
    "objective": "Interpret implied meaning in context and infer the speaker's intention.",
    "title": "C2 · 1 · Pragmatic implicature and indirect meaning",
    "vocabulary": [
      {
        "word": "implicature",
        "reading": "ඉම්ප්ල්ඉක්ඇට්අර්එ",
        "meaning": "ව්‍යංගාර්ථය",
        "example": "That was an interesting choice of words, to say the least.",
        "translation": "එය අවම වශයෙන් කිවහොත් සිත්ගන්නාසුලු වචන තේරීමක් විය."
      },
      {
        "word": "inference",
        "reading": "ඉන්ෆ්එර්එන්ක්එ",
        "meaning": "නිගමනය",
        "example": "Her pause implied disagreement without stating it directly.",
        "translation": "ඇගේ නිහඬ විරාමය සෘජුව නොකියා එකඟ නොවීමක් ඉඟි කළේය."
      },
      {
        "word": "presupposition",
        "reading": "ප්ර්එස්අප්ප්ඔස්ඉෂන්",
        "meaning": "පූර්ව උපකල්පනය",
        "example": "The remark relies on shared contextual knowledge.",
        "translation": "එම ප්‍රකාශය පොදු සන්දර්භ දැනුම මත රඳා පවතී."
      },
      {
        "word": "subtlety",
        "reading": "ස්අබ්ට්ල්එට්යි",
        "meaning": "සූක්ෂ්ම බව",
        "example": "A careful reader can infer the speaker's unstated position.",
        "translation": "සැලකිලිමත් පාඨකයෙකුට කථකයා නොකී ස්ථාවරය අනුමාන කළ හැකිය."
      },
      {
        "word": "understatement",
        "reading": "අන්ඩ්එර්ස්ට්ඇට්එම්එන්ට්",
        "meaning": "අවම කර පෙන්වීම",
        "example": "In සන්දර්භීය අර්ථකථනය, the term “understatement” helps define the focus of the analysis.",
        "translation": "මෙම සන්දර්භීය අර්ථකථනය තුළ “understatement” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "innuendo",
        "reading": "ඉන්න්අඑන්ඩ්ඔ",
        "meaning": "වක්‍ර ඉඟිය",
        "example": "Without a clear explanation of “innuendo”, a reader may misunderstand the argument.",
        "translation": "“innuendo” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "contextual",
        "reading": "ක්ඔන්ට්එක්ස්ට්අඇල්",
        "meaning": "සන්දර්භානුකූල",
        "example": "The example shows how “contextual” changes interpretation in the context of සන්දර්භීය අර්ථකථනය.",
        "translation": "මෙම උදාහරණය සන්දර්භීය අර්ථකථනය සන්දර්භය තුළ “contextual” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "ambiguous",
        "reading": "ඇම්බ්ඉග්අඔඅස්",
        "meaning": "අර්ථ දෙකක් ඇති",
        "example": "The researcher identified “ambiguous” as an important element when comparing different positions.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “ambiguous” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Grammar, style and meaning",
    "grammar": "In complex discourse, distinguish literal meaning, implicature and speaker intention. Adapt register to the audience and signal how certain an interpretation is.",
    "examples": [
      {
        "text": "That was an interesting choice of words, to say the least.",
        "reading": "ත්ඇට් ව්ඇස් ඇන් ඉන්ට්එර්එස්ට්ඉන්ග් ච්ඔඉක්එ ඔෆ් ව්ඔර්ඩ්ස්, ට්ඔ ස්ඇයි ත්එ ල්එඇස්ට්.",
        "meaning": "එය අවම වශයෙන් කිවහොත් සිත්ගන්නාසුලු වචන තේරීමක් විය."
      },
      {
        "text": "Her pause implied disagreement without stating it directly.",
        "reading": "හ්එර් ප්ඇඅස්එ ඉම්ප්ල්ඉඑඩ් ඩ්ඉස්ඇග්ර්එඑම්එන්ට් ව්ඉත්ඔඅට් ස්ට්ඇට්ඉන්ග් ඉට් ඩ්ඉර්එක්ට්ල්යි.",
        "meaning": "ඇගේ නිහඬ විරාමය සෘජුව නොකියා එකඟ නොවීමක් ඉඟි කළේය."
      },
      {
        "text": "The remark relies on shared contextual knowledge.",
        "reading": "ත්එ ර්එම්ඇර්ක් ර්එල්ඉඑස් ඔන් ෂ්ඇර්එඩ් ක්ඔන්ට්එක්ස්ට්අඇල් ක්න්ඔව්ල්එඩ්ග්එ.",
        "meaning": "එම ප්‍රකාශය පොදු සන්දර්භ දැනුම මත රඳා පවතී."
      },
      {
        "text": "A careful reader can infer the speaker's unstated position.",
        "reading": "ඇ ක්ඇර්එෆ්අල් ර්එඇඩ්එර් ක්ඇන් ඉන්ෆ්එර් ත්එ ස්ප්එඇක්එර්'ස් අන්ස්ට්ඇට්එඩ් ප්ඔස්ඉෂන්.",
        "meaning": "සැලකිලිමත් පාඨකයෙකුට කථකයා නොකී ස්ථාවරය අනුමාන කළ හැකිය."
      }
    ],
    "dialogue": [
      {
        "text": "The remark sounds polite, but what does it imply?",
        "reading": "ට්හ්එ ර්එම්ඇර්ක් ස්ඔඅන්ඩ්ස් ප්ඔල්ඉට්එ, බ්අට් ව්හ්ඇට් ඩ්ඔඑස් ඉට් ඉම්ප්ල්ය්?",
        "meaning": "ප්‍රකාශය ආචාරශීලීව ඇසුණත් එයින් ඉඟි කරන්නේ කුමක්ද?"
      },
      {
        "text": "It presupposes that the deadline has already been missed.",
        "reading": "ඉට් ප්ර්එස්අප්ප්ඔස්එස් ට්හ්ඇට් ට්හ්එ ඩ්එඇඩ්ල්ඉන්එ හ්ඇස් ඇල්ර්එඇඩ්ය් බ්එඑන් ම්ඉස්ස්එඩ්.",
        "meaning": "නියමිත කාලය දැනටමත් ඉක්මවා ඇති බව එහි පූර්වකල්පනයයි."
      },
      {
        "text": "Could the speaker intend a softer criticism?",
        "reading": "ක්ඔඅල්ඩ් ට්හ්එ ස්ප්එඇක්එර් ඉන්ට්එන්ඩ් ඇ ස්ඔෆ්ට්එර් ක්ර්ඉට්ඉක්ඉස්ම්?",
        "meaning": "කථකයා මෘදු විවේචනයක් කිරීමට අදහස් කරනවා විය හැකිද?"
      },
      {
        "text": "Yes; the understatement lets the listener infer the criticism.",
        "reading": "ය්එස්; ට්හ්එ අන්ඩ්එර්ස්ට්ඇට්එම්එන්ට් ල්එට්ස් ට්හ්එ ල්ඉස්ට්එන්එර් ඉන්ෆ්එර් ට්හ්එ ක්ර්ඉට්ඉක්ඉස්ම්.",
        "meaning": "ඔව්. මෘදු ප්‍රකාශය නිසා අසන්නාට විවේචනය අනුමාන කළ හැකිය."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "That was an interesting choice of words, to say the least. Her pause implied disagreement without stating it directly. The remark relies on shared contextual knowledge. A careful reader can infer the speaker's unstated position.",
      "reading": "ත්ඇට් ව්ඇස් ඇන් ඉන්ට්එර්එස්ට්ඉන්ග් ච්ඔඉක්එ ඔෆ් ව්ඔර්ඩ්ස්, ට්ඔ ස්ඇයි ත්එ ල්එඇස්ට්. හ්එර් ප්ඇඅස්එ ඉම්ප්ල්ඉඑඩ් ඩ්ඉස්ඇග්ර්එඑම්එන්ට් ව්ඉත්ඔඅට් ස්ට්ඇට්ඉන්ග් ඉට් ඩ්ඉර්එක්ට්ල්යි. ත්එ ර්එම්ඇර්ක් ර්එල්ඉඑස් ඔන් ෂ්ඇර්එඩ් ක්ඔන්ට්එක්ස්ට්අඇල් ක්න්ඔව්ල්එඩ්ග්එ. ඇ ක්ඇර්එෆ්අල් ර්එඇඩ්එර් ක්ඇන් ඉන්ෆ්එර් ත්එ ස්ප්එඇක්එර්'ස් අන්ස්ට්ඇට්එඩ් ප්ඔස්ඉෂන්.",
      "options": [
        "එය අවම වශයෙන් කිවහොත් සිත්ගන්නාසුලු වචන තේරීමක් විය. ඇගේ නිහඬ විරාමය සෘජුව නොකියා එකඟ නොවීමක් ඉඟි කළේය.",
        "සියලු ප්‍රකාශ සෘජු සහ අර්ථ දෙකක් නැති ඒවාය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which concept is central to this lesson?",
        "options": [
          "implicature",
          "inference",
          "presupposition"
        ],
        "answer": 0,
        "explanation": "implicature is a key term in this topic."
      },
      {
        "prompt": "Choose another relevant specialist term.",
        "options": [
          "subtlety",
          "understatement",
          "innuendo"
        ],
        "answer": 1,
        "explanation": "understatement is also central to this topic."
      },
      {
        "prompt": "What should guide a nuanced interpretation?",
        "options": [
          "Dictionary meaning alone",
          "An unsupported assumption",
          "Context, evidence and speaker intention"
        ],
        "answer": 2,
        "explanation": "Interpretation should consider context and evidence."
      },
      {
        "prompt": "How should uncertainty be expressed?",
        "options": [
          "Qualify the claim precisely",
          "Present inference as proven fact",
          "Ignore alternative readings"
        ],
        "answer": 0,
        "explanation": "C2 discourse requires precise qualification."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l2",
    "unit": "C2 · Irony, sarcasm and sophisticated humour",
    "objective": "Identify irony, sarcasm, tone and social relationships to choose an appropriate response.",
    "title": "C2 · 2 · Irony, sarcasm and sophisticated humour",
    "vocabulary": [
      {
        "word": "irony",
        "reading": "ඉර්ඔන්යි",
        "meaning": "උපහාසය",
        "example": "The irony becomes clear only in the final sentence.",
        "translation": "උපහාසය පැහැදිලි වන්නේ අවසාන වාක්‍යයේදී පමණි."
      },
      {
        "word": "sarcasm",
        "reading": "ස්ඇර්ක්ඇස්ම්",
        "meaning": "උපහාසාත්මක කථනය",
        "example": "His deadpan delivery made the remark unexpectedly funny.",
        "translation": "ඔහු හැඟීම් නොපෙන්වා කී නිසා එම ප්‍රකාශය අනපේක්ෂිත ලෙස විහිළුකාරී විය."
      },
      {
        "word": "parody",
        "reading": "ප්ඇර්ඔඩ්යි",
        "meaning": "අනුකරණ උපහාසය",
        "example": "The parody imitates the style while exposing its weaknesses.",
        "translation": "අනුකරණ උපහාසය ශෛලිය අනුකරණය කරන අතර එහි දුර්වලතා හෙළි කරයි."
      },
      {
        "word": "punchline",
        "reading": "ප්අන්ච්ල්ඉන්එ",
        "meaning": "හාස්‍යයේ අවසාන හැරවුම",
        "example": "Sarcasm can damage trust when the relationship is unclear.",
        "translation": "සම්බන්ධතාව පැහැදිලි නැති විට උපහාසාත්මක කථනය විශ්වාසය බිඳ දැමිය හැකිය."
      },
      {
        "word": "deadpan",
        "reading": "ඩ්එඇඩ්ප්ඇන්",
        "meaning": "හැඟීම් නොපෙන්වන කථන රටාව",
        "example": "In හාස්‍යය සහ උපහාසය, the term “deadpan” helps define the focus of the analysis.",
        "translation": "මෙම හාස්‍යය සහ උපහාසය තුළ “deadpan” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "satirical",
        "reading": "ස්ඇට්ඉර්ඉක්ඇල්",
        "meaning": "උපහාසාත්මක විවේචනාත්මක",
        "example": "Without a clear explanation of “satirical”, a reader may misunderstand the argument.",
        "translation": "“satirical” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "wit",
        "reading": "ව්ඉට්",
        "meaning": "චතුර හාස්‍යය",
        "example": "The example shows how “wit” changes interpretation in the context of හාස්‍යය සහ උපහාසය.",
        "translation": "මෙම උදාහරණය හාස්‍යය සහ උපහාසය සන්දර්භය තුළ “wit” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "tone",
        "reading": "ට්ඔන්එ",
        "meaning": "කථන ස්වරය",
        "example": "The researcher identified “tone” as an important element when comparing different positions.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “tone” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Grammar, style and meaning",
    "grammar": "In complex discourse, distinguish literal meaning, implicature and speaker intention. Adapt register to the audience and signal how certain an interpretation is.",
    "examples": [
      {
        "text": "The irony becomes clear only in the final sentence.",
        "reading": "ත්එ ඉර්ඔන්යි බ්එක්ඔම්එස් ක්ල්එඇර් ඔන්ල්යි ඉන් ත්එ ෆ්ඉන්ඇල් ස්එන්ට්එන්ක්එ.",
        "meaning": "උපහාසය පැහැදිලි වන්නේ අවසාන වාක්‍යයේදී පමණි."
      },
      {
        "text": "His deadpan delivery made the remark unexpectedly funny.",
        "reading": "හ්ඉස් ඩ්එඇඩ්ප්ඇන් ඩ්එල්ඉව්එර්යි ම්ඇඩ්එ ත්එ ර්එම්ඇර්ක් අන්එක්ස්ප්එක්ට්එඩ්ල්යි ෆ්අන්න්යි.",
        "meaning": "ඔහු හැඟීම් නොපෙන්වා කී නිසා එම ප්‍රකාශය අනපේක්ෂිත ලෙස විහිළුකාරී විය."
      },
      {
        "text": "The parody imitates the style while exposing its weaknesses.",
        "reading": "ත්එ ප්ඇර්ඔඩ්යි ඉම්ඉට්ඇට්එස් ත්එ ස්ට්යිල්එ ව්හ්ඉල්එ එක්ස්ප්ඔස්ඉන්ග් ඉට්ස් ව්එඇක්න්එස්ස්එස්.",
        "meaning": "අනුකරණ උපහාසය ශෛලිය අනුකරණය කරන අතර එහි දුර්වලතා හෙළි කරයි."
      },
      {
        "text": "Sarcasm can damage trust when the relationship is unclear.",
        "reading": "ස්ඇර්ක්ඇස්ම් ක්ඇන් ඩ්ඇම්ඇග්එ ට්ර්අස්ට් ව්හ්එන් ත්එ ර්එල්ඇෂන්ෂ්ඉප් ඉස් අන්ක්ල්එඇර්.",
        "meaning": "සම්බන්ධතාව පැහැදිලි නැති විට උපහාසාත්මක කථනය විශ්වාසය බිඳ දැමිය හැකිය."
      }
    ],
    "dialogue": [
      {
        "text": "Why does the final line make the scene ironic?",
        "reading": "ව්හ්ය් ඩ්ඔඑස් ට්හ්එ ෆ්ඉන්ඇල් ල්ඉන්එ ම්ඇක්එ ට්හ්එ ස්ක්එන්එ ඉර්ඔන්ඉක්?",
        "meaning": "අවසාන වාක්‍යය දර්ශනය උපහාසාත්මක කරන්නේ ඇයි?"
      },
      {
        "text": "It reverses the confidence established at the beginning.",
        "reading": "ඉට් ර්එව්එර්ස්එස් ට්හ්එ ක්ඔන්ෆ්ඉඩ්එන්ක්එ එස්ට්ඇබ්ල්ඉස්හ්එඩ් ඇට් ට්හ්එ බ්එග්ඉන්න්ඉන්ග්.",
        "meaning": "එය ආරම්භයේ ඇති කළ විශ්වාසය පෙරළයි."
      },
      {
        "text": "Is the humour aimed at one character?",
        "reading": "ඉස් ට්හ්එ හ්අම්ඔඅර් ඇඉම්එඩ් ඇට් ඔන්එ ක්හ්ඇර්ඇක්ට්එර්?",
        "meaning": "හාස්‍යය එක් චරිතයකට පමණක් යොමු වී තිබේද?"
      },
      {
        "text": "Not only; the parody also exposes the institution's habits.",
        "reading": "න්ඔට් ඔන්ල්ය්; ට්හ්එ ප්ඇර්ඔඩ්ය් ඇල්ස්ඔ එක්ස්ප්ඔස්එස් ට්හ්එ ඉන්ස්ට්ඉට්අට්ඉඔන්'ස් හ්ඇබ්ඉට්ස්.",
        "meaning": "නැහැ. අනුකරණ උපහාසය ආයතනයේ පුරුදුද හෙළි කරයි."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "The irony becomes clear only in the final sentence. His deadpan delivery made the remark unexpectedly funny. The parody imitates the style while exposing its weaknesses. Sarcasm can damage trust when the relationship is unclear.",
      "reading": "ත්එ ඉර්ඔන්යි බ්එක්ඔම්එස් ක්ල්එඇර් ඔන්ල්යි ඉන් ත්එ ෆ්ඉන්ඇල් ස්එන්ට්එන්ක්එ. හ්ඉස් ඩ්එඇඩ්ප්ඇන් ඩ්එල්ඉව්එර්යි ම්ඇඩ්එ ත්එ ර්එම්ඇර්ක් අන්එක්ස්ප්එක්ට්එඩ්ල්යි ෆ්අන්න්යි. ත්එ ප්ඇර්ඔඩ්යි ඉම්ඉට්ඇට්එස් ත්එ ස්ට්යිල්එ ව්හ්ඉල්එ එක්ස්ප්ඔස්ඉන්ග් ඉට්ස් ව්එඇක්න්එස්ස්එස්. ස්ඇර්ක්ඇස්ම් ක්ඇන් ඩ්ඇම්ඇග්එ ට්ර්අස්ට් ව්හ්එන් ත්එ ර්එල්ඇෂන්ෂ්ඉප් ඉස් අන්ක්ල්එඇර්.",
      "options": [
        "සියලු ප්‍රකාශ සෘජු සහ අර්ථ දෙකක් නැති ඒවාය.",
        "උපහාසය පැහැදිලි වන්නේ අවසාන වාක්‍යයේදී පමණි. ඔහු හැඟීම් නොපෙන්වා කී නිසා එම ප්‍රකාශය අනපේක්ෂිත ලෙස විහිළුකාරී විය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which concept is central to this lesson?",
        "options": [
          "sarcasm",
          "irony",
          "parody"
        ],
        "answer": 1,
        "explanation": "irony is a key term in this topic."
      },
      {
        "prompt": "Choose another relevant specialist term.",
        "options": [
          "punchline",
          "satirical",
          "deadpan"
        ],
        "answer": 2,
        "explanation": "deadpan is also central to this topic."
      },
      {
        "prompt": "What should guide a nuanced interpretation?",
        "options": [
          "Context, evidence and speaker intention",
          "Dictionary meaning alone",
          "An unsupported assumption"
        ],
        "answer": 0,
        "explanation": "Interpretation should consider context and evidence."
      },
      {
        "prompt": "How should uncertainty be expressed?",
        "options": [
          "Present inference as proven fact",
          "Qualify the claim precisely",
          "Ignore alternative readings"
        ],
        "answer": 1,
        "explanation": "C2 discourse requires precise qualification."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l3",
    "unit": "C2 · Dialect variation and sociolinguistic identity",
    "objective": "Compare dialect variation, social language patterns and standard English.",
    "title": "C2 · 3 · Dialect variation and sociolinguistic identity",
    "vocabulary": [
      {
        "word": "idiolect",
        "reading": "ඉඩ්ඉඔල්එක්ට්",
        "meaning": "පුද්ගලික භාෂා රටාව",
        "example": "Her idiolect reflects several regional influences.",
        "translation": "ඇගේ පුද්ගලික භාෂා රටාව ප්‍රදේශ කිහිපයක බලපෑම් පෙන්වයි."
      },
      {
        "word": "vernacular",
        "reading": "ව්එර්න්ඇක්අල්ඇර්",
        "meaning": "ප්‍රාදේශීය ජනවහර",
        "example": "Code-switching can signal identity and social alignment.",
        "translation": "භාෂා මාරු කිරීම අනන්‍යතාව සහ සමාජ සම්බන්ධතාව පෙන්විය හැකිය."
      },
      {
        "word": "register",
        "reading": "ර්එග්ඉස්ට්එර්",
        "meaning": "භාෂා භාවිත මට්ටම",
        "example": "A dialect is systematic rather than defective speech.",
        "translation": "උපභාෂාවක් යනු ක්‍රමවත් කථන රටාවකි; දෝෂ සහිත භාෂාවක් නොවේ."
      },
      {
        "word": "code-switching",
        "reading": "ක්ඔඩ්එ-ස්ව්ඉට්ච්ඉන්ග්",
        "meaning": "භාෂා මාරු කිරීම",
        "example": "The standard form is useful, but it does not erase variation.",
        "translation": "සම්මත ආකාරය ප්‍රයෝජනවත් වුවත් භාෂා වෙනස්කම් මකා නොදමයි."
      },
      {
        "word": "accent",
        "reading": "ඇක්ක්එන්ට්",
        "meaning": "උච්චාරණ රටාව",
        "example": "In උපභාෂා විශ්ලේෂණය, the term “accent” helps define the focus of the analysis.",
        "translation": "මෙම උපභාෂා විශ්ලේෂණය තුළ “accent” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "sociolect",
        "reading": "ස්ඔක්ඉඔල්එක්ට්",
        "meaning": "සමාජ කණ්ඩායම් භාෂාව",
        "example": "Without a clear explanation of “sociolect”, a reader may misunderstand the argument.",
        "translation": "“sociolect” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "standardisation",
        "reading": "ස්ට්ඇන්ඩ්ඇර්ඩ්ඉස්ඇෂන්",
        "meaning": "සම්මතකරණය",
        "example": "The example shows how “standardisation” changes interpretation in the context of උපභාෂා විශ්ලේෂණය.",
        "translation": "මෙම උදාහරණය උපභාෂා විශ්ලේෂණය සන්දර්භය තුළ “standardisation” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "variation",
        "reading": "ව්ඇර්ඉඇෂන්",
        "meaning": "වෙනස්කම්",
        "example": "The researcher identified “variation” as an important element when comparing different positions.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “variation” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Grammar, style and meaning",
    "grammar": "In complex discourse, distinguish literal meaning, implicature and speaker intention. Adapt register to the audience and signal how certain an interpretation is.",
    "examples": [
      {
        "text": "Her idiolect reflects several regional influences.",
        "reading": "හ්එර් ඉඩ්ඉඔල්එක්ට් ර්එෆ්ල්එක්ට්ස් ස්එව්එර්ඇල් ර්එග්ඉඔන්ඇල් ඉන්ෆ්ල්අඑන්ක්එස්.",
        "meaning": "ඇගේ පුද්ගලික භාෂා රටාව ප්‍රදේශ කිහිපයක බලපෑම් පෙන්වයි."
      },
      {
        "text": "Code-switching can signal identity and social alignment.",
        "reading": "ක්ඔඩ්එ-ස්ව්ඉට්ච්ඉන්ග් ක්ඇන් ස්ඉග්න්ඇල් ඉඩ්එන්ට්ඉට්යි ඇන්ඩ් ස්ඔක්ඉඇල් ඇල්ඉග්න්ම්එන්ට්.",
        "meaning": "භාෂා මාරු කිරීම අනන්‍යතාව සහ සමාජ සම්බන්ධතාව පෙන්විය හැකිය."
      },
      {
        "text": "A dialect is systematic rather than defective speech.",
        "reading": "ඇ ඩ්ඉඇල්එක්ට් ඉස් ස්යිස්ට්එම්ඇට්ඉක් ර්ඇත්එර් ත්ඇන් ඩ්එෆ්එක්ට්ඉව්එ ස්ප්එඑච්.",
        "meaning": "උපභාෂාවක් යනු ක්‍රමවත් කථන රටාවකි; දෝෂ සහිත භාෂාවක් නොවේ."
      },
      {
        "text": "The standard form is useful, but it does not erase variation.",
        "reading": "ත්එ ස්ට්ඇන්ඩ්ඇර්ඩ් ෆ්ඔර්ම් ඉස් අස්එෆ්අල්, බ්අට් ඉට් ඩ්ඔඑස් න්ඔට් එර්ඇස්එ ව්ඇර්ඉඇෂන්.",
        "meaning": "සම්මත ආකාරය ප්‍රයෝජනවත් වුවත් භාෂා වෙනස්කම් මකා නොදමයි."
      }
    ],
    "dialogue": [
      {
        "text": "Does the speaker change register during the interview?",
        "reading": "ඩ්ඔඑස් ට්හ්එ ස්ප්එඇක්එර් ක්හ්ඇන්ග්එ ර්එග්ඉස්ට්එර් ඩ්අර්ඉන්ග් ට්හ්එ ඉන්ට්එර්ව්ඉඑව්?",
        "meaning": "සම්මුඛ සාකච්ඡාවේදී කථකයා භාෂා මට්ටම වෙනස් කරනවාද?"
      },
      {
        "text": "Yes, the formal register shifts when family memories arise.",
        "reading": "ය්එස්, ට්හ්එ ෆ්ඔර්ම්ඇල් ර්එග්ඉස්ට්එර් ස්හ්ඉෆ්ට්ස් ව්හ්එන් ෆ්ඇම්ඉල්ය් ම්එම්ඔර්ඉඑස් ඇර්ඉස්එ.",
        "meaning": "ඔව්. පවුලේ මතක සඳහන් කරන විට විධිමත් මට්ටම වෙනස් වේ."
      },
      {
        "text": "Is that a sign of inconsistency?",
        "reading": "ඉස් ට්හ්ඇට් ඇ ස්ඉග්න් ඔෆ් ඉන්ක්ඔන්ස්ඉස්ට්එන්ක්ය්?",
        "meaning": "එය නොගැළපීමක ලකුණක්ද?"
      },
      {
        "text": "No; code-switching can signal identity and audience awareness.",
        "reading": "න්ඔ; ක්ඔඩ්එ-ස්ව්ඉට්ක්හ්ඉන්ග් ක්ඇන් ස්ඉග්න්ඇල් ඉඩ්එන්ට්ඉට්ය් ඇන්ඩ් ඇඅඩ්ඉඑන්ක්එ ඇව්ඇර්එන්එස්ස්.",
        "meaning": "නැහැ. භාෂා මාරුව අනන්‍යතාව සහ අසන්නන් පිළිබඳ අවබෝධය පෙන්විය හැකිය."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Her idiolect reflects several regional influences. Code-switching can signal identity and social alignment. A dialect is systematic rather than defective speech. The standard form is useful, but it does not erase variation.",
      "reading": "හ්එර් ඉඩ්ඉඔල්එක්ට් ර්එෆ්ල්එක්ට්ස් ස්එව්එර්ඇල් ර්එග්ඉඔන්ඇල් ඉන්ෆ්ල්අඑන්ක්එස්. ක්ඔඩ්එ-ස්ව්ඉට්ච්ඉන්ග් ක්ඇන් ස්ඉග්න්ඇල් ඉඩ්එන්ට්ඉට්යි ඇන්ඩ් ස්ඔක්ඉඇල් ඇල්ඉග්න්ම්එන්ට්. ඇ ඩ්ඉඇල්එක්ට් ඉස් ස්යිස්ට්එම්ඇට්ඉක් ර්ඇත්එර් ත්ඇන් ඩ්එෆ්එක්ට්ඉව්එ ස්ප්එඑච්. ත්එ ස්ට්ඇන්ඩ්ඇර්ඩ් ෆ්ඔර්ම් ඉස් අස්එෆ්අල්, බ්අට් ඉට් ඩ්ඔඑස් න්ඔට් එර්ඇස්එ ව්ඇර්ඉඇෂන්.",
      "options": [
        "සියලු ප්‍රකාශ සෘජු සහ අර්ථ දෙකක් නැති ඒවාය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "ඇගේ පුද්ගලික භාෂා රටාව ප්‍රදේශ කිහිපයක බලපෑම් පෙන්වයි. භාෂා මාරු කිරීම අනන්‍යතාව සහ සමාජ සම්බන්ධතාව පෙන්විය හැකිය."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which concept is central to this lesson?",
        "options": [
          "vernacular",
          "register",
          "idiolect"
        ],
        "answer": 2,
        "explanation": "idiolect is a key term in this topic."
      },
      {
        "prompt": "Choose another relevant specialist term.",
        "options": [
          "accent",
          "code-switching",
          "sociolect"
        ],
        "answer": 0,
        "explanation": "accent is also central to this topic."
      },
      {
        "prompt": "What should guide a nuanced interpretation?",
        "options": [
          "Dictionary meaning alone",
          "Context, evidence and speaker intention",
          "An unsupported assumption"
        ],
        "answer": 1,
        "explanation": "Interpretation should consider context and evidence."
      },
      {
        "prompt": "How should uncertainty be expressed?",
        "options": [
          "Present inference as proven fact",
          "Ignore alternative readings",
          "Qualify the claim precisely"
        ],
        "answer": 2,
        "explanation": "C2 discourse requires precise qualification."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l4",
    "unit": "C2 · Rhetorical framing and persuasive architecture",
    "objective": "Present complex arguments persuasively using rhetorical framing and counterarguments.",
    "title": "C2 · 4 · Rhetorical framing and persuasive architecture",
    "vocabulary": [
      {
        "word": "framing",
        "reading": "ෆ්ර්ඇම්ඉන්ග්",
        "meaning": "අර්ථ රාමුව සකස් කිරීම",
        "example": "The opening frames the issue as a question of fairness.",
        "translation": "ආරම්භය ගැටලුව සාධාරණත්වය පිළිබඳ ප්‍රශ්නයක් ලෙස රාමුගත කරයි."
      },
      {
        "word": "rhetorical",
        "reading": "ර්හ්එට්ඔර්ඉක්ඇල්",
        "meaning": "වාග්මාලාත්මක",
        "example": "A measured concession can make the rebuttal more credible.",
        "translation": "මධ්‍යස්ථ පිළිගැනීමක් ප්‍රතිතර්කය වඩා විශ්වසනීය කරයි."
      },
      {
        "word": "concession",
        "reading": "ක්ඔන්ක්එස්ස්ඉඔන්",
        "meaning": "සහනය",
        "example": "Parallel structure gives the argument a memorable rhythm.",
        "translation": "සමාන්තර ව්‍යුහය තර්කයට මතකයේ රැඳෙන රිද්මයක් ලබා දෙයි."
      },
      {
        "word": "rebuttal",
        "reading": "ර්එබ්අට්ට්ඇල්",
        "meaning": "ප්‍රතිතර්කයට පිළිතුර",
        "example": "The speaker shifts the frame without changing the underlying facts.",
        "translation": "කථකයා මූලික කරුණු වෙනස් නොකර සාකච්ඡාවේ රාමුව වෙනස් කරයි."
      },
      {
        "word": "anaphora",
        "reading": "ඇන්ඇප්හ්ඔර්ඇ",
        "meaning": "මුලදී වචන නැවත යෙදීම",
        "example": "In වාග්මාලාත්මක උපාය, the term “anaphora” helps define the focus of the analysis.",
        "translation": "මෙම වාග්මාලාත්මක උපාය තුළ “anaphora” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "parallelism",
        "reading": "ප්ඇර්ඇල්ල්එල්ඉස්ම්",
        "meaning": "සමාන්තර වාක්‍ය රටාව",
        "example": "Without a clear explanation of “parallelism”, a reader may misunderstand the argument.",
        "translation": "“parallelism” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "cadence",
        "reading": "ක්ඇඩ්එන්ක්එ",
        "meaning": "කථන රිද්මය",
        "example": "The example shows how “cadence” changes interpretation in the context of වාග්මාලාත්මක උපාය.",
        "translation": "මෙම උදාහරණය වාග්මාලාත්මක උපාය සන්දර්භය තුළ “cadence” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "persuasive",
        "reading": "ප්එර්ස්අඇස්ඉව්එ",
        "meaning": "ඒත්තු ගන්වන",
        "example": "The researcher identified “persuasive” as an important element when comparing different positions.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “persuasive” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Grammar, style and meaning",
    "grammar": "In complex discourse, distinguish literal meaning, implicature and speaker intention. Adapt register to the audience and signal how certain an interpretation is.",
    "examples": [
      {
        "text": "The opening frames the issue as a question of fairness.",
        "reading": "ත්එ ඔප්එන්ඉන්ග් ෆ්ර්ඇම්එස් ත්එ ඉස්ස්අඑ ඇස් ඇ ක්අඑස්ෂන් ඔෆ් ෆ්ඇඉර්න්එස්ස්.",
        "meaning": "ආරම්භය ගැටලුව සාධාරණත්වය පිළිබඳ ප්‍රශ්නයක් ලෙස රාමුගත කරයි."
      },
      {
        "text": "A measured concession can make the rebuttal more credible.",
        "reading": "ඇ ම්එඇස්අර්එඩ් ක්ඔන්ක්එස්ස්ඉඔන් ක්ඇන් ම්ඇක්එ ත්එ ර්එබ්අට්ට්ඇල් ම්ඔර්එ ක්ර්එඩ්ඉබ්ල්එ.",
        "meaning": "මධ්‍යස්ථ පිළිගැනීමක් ප්‍රතිතර්කය වඩා විශ්වසනීය කරයි."
      },
      {
        "text": "Parallel structure gives the argument a memorable rhythm.",
        "reading": "ප්ඇර්ඇල්ල්එල් ස්ට්ර්අක්ට්අර්එ ග්ඉව්එස් ත්එ ඇර්ග්අම්එන්ට් ඇ ම්එම්ඔර්ඇබ්ල්එ ර්හ්යිත්ම්.",
        "meaning": "සමාන්තර ව්‍යුහය තර්කයට මතකයේ රැඳෙන රිද්මයක් ලබා දෙයි."
      },
      {
        "text": "The speaker shifts the frame without changing the underlying facts.",
        "reading": "ත්එ ස්ප්එඇක්එර් ෂ්ඉෆ්ට්ස් ත්එ ෆ්ර්ඇම්එ ව්ඉත්ඔඅට් ච්ඇන්ග්ඉන්ග් ත්එ අන්ඩ්එර්ල්යිඉන්ග් ෆ්ඇක්ට්ස්.",
        "meaning": "කථකයා මූලික කරුණු වෙනස් නොකර සාකච්ඡාවේ රාමුව වෙනස් කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "How does the opening frame the proposal?",
        "reading": "හ්ඔව් ඩ්ඔඑස් ට්හ්එ ඔප්එන්ඉන්ග් ෆ්ර්ඇම්එ ට්හ්එ ප්ර්ඔප්ඔස්ඇල්?",
        "meaning": "ආරම්භය යෝජනාව කෙසේ රාමුගත කරනවාද?"
      },
      {
        "text": "It presents the issue as a question of fairness.",
        "reading": "ඉට් ප්ර්එස්එන්ට්ස් ට්හ්එ ඉස්ස්අඑ ඇස් ඇ ක්අඑස්ට්ඉඔන් ඔෆ් ෆ්ඇඉර්න්එස්ස්.",
        "meaning": "එය ගැටලුව සාධාරණත්වය පිළිබඳ ප්‍රශ්නයක් ලෙස ඉදිරිපත් කරයි."
      },
      {
        "text": "What makes the argument persuasive?",
        "reading": "ව්හ්ඇට් ම්ඇක්එස් ට්හ්එ ඇර්ග්අම්එන්ට් ප්එර්ස්අඇස්ඉව්එ?",
        "meaning": "තර්කය ඒත්තු ගන්වනසුලු කරන්නේ කුමක්ද?"
      },
      {
        "text": "A measured concession is followed by a focused rebuttal.",
        "reading": "ඇ ම්එඇස්අර්එඩ් ක්ඔන්ක්එස්ස්ඉඔන් ඉස් ෆ්ඔල්ල්ඔව්එඩ් බ්ය් ඇ ෆ්ඔක්අස්එඩ් ර්එබ්අට්ට්ඇල්.",
        "meaning": "මධ්‍යස්ථ පිළිගැනීමකට පසු ඉලක්කගත ප්‍රතිතර්කයක් ඉදිරිපත් කිරීමයි."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "The opening frames the issue as a question of fairness. A measured concession can make the rebuttal more credible. Parallel structure gives the argument a memorable rhythm. The speaker shifts the frame without changing the underlying facts.",
      "reading": "ත්එ ඔප්එන්ඉන්ග් ෆ්ර්ඇම්එස් ත්එ ඉස්ස්අඑ ඇස් ඇ ක්අඑස්ෂන් ඔෆ් ෆ්ඇඉර්න්එස්ස්. ඇ ම්එඇස්අර්එඩ් ක්ඔන්ක්එස්ස්ඉඔන් ක්ඇන් ම්ඇක්එ ත්එ ර්එබ්අට්ට්ඇල් ම්ඔර්එ ක්ර්එඩ්ඉබ්ල්එ. ප්ඇර්ඇල්ල්එල් ස්ට්ර්අක්ට්අර්එ ග්ඉව්එස් ත්එ ඇර්ග්අම්එන්ට් ඇ ම්එම්ඔර්ඇබ්ල්එ ර්හ්යිත්ම්. ත්එ ස්ප්එඇක්එර් ෂ්ඉෆ්ට්ස් ත්එ ෆ්ර්ඇම්එ ව්ඉත්ඔඅට් ච්ඇන්ග්ඉන්ග් ත්එ අන්ඩ්එර්ල්යිඉන්ග් ෆ්ඇක්ට්ස්.",
      "options": [
        "ආරම්භය ගැටලුව සාධාරණත්වය පිළිබඳ ප්‍රශ්නයක් ලෙස රාමුගත කරයි. මධ්‍යස්ථ පිළිගැනීමක් ප්‍රතිතර්කය වඩා විශ්වසනීය කරයි.",
        "සියලු ප්‍රකාශ සෘජු සහ අර්ථ දෙකක් නැති ඒවාය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which concept is central to this lesson?",
        "options": [
          "framing",
          "rhetorical",
          "concession"
        ],
        "answer": 0,
        "explanation": "framing is a key term in this topic."
      },
      {
        "prompt": "Choose another relevant specialist term.",
        "options": [
          "rebuttal",
          "anaphora",
          "parallelism"
        ],
        "answer": 1,
        "explanation": "anaphora is also central to this topic."
      },
      {
        "prompt": "What should guide a nuanced interpretation?",
        "options": [
          "Dictionary meaning alone",
          "An unsupported assumption",
          "Context, evidence and speaker intention"
        ],
        "answer": 2,
        "explanation": "Interpretation should consider context and evidence."
      },
      {
        "prompt": "How should uncertainty be expressed?",
        "options": [
          "Qualify the claim precisely",
          "Present inference as proven fact",
          "Ignore alternative readings"
        ],
        "answer": 0,
        "explanation": "C2 discourse requires precise qualification."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l5",
    "unit": "C2 · Lexical nuance and near-synonym discrimination",
    "objective": "Distinguish subtle shades of meaning and usage among near-synonyms.",
    "title": "C2 · 5 · Lexical nuance and near-synonym discrimination",
    "vocabulary": [
      {
        "word": "connotation",
        "reading": "ක්ඔන්න්ඔට්ඇෂන්",
        "meaning": "අමතර හැඟවුම් අර්ථය",
        "example": "The two verbs share a denotation but differ in connotation.",
        "translation": "ක්‍රියාපද දෙකේ මූලික අර්ථය සමාන වුවත් හැඟවුම් අර්ථ වෙනස්ය."
      },
      {
        "word": "denotation",
        "reading": "ඩ්එන්ඔට්ඇෂන්",
        "meaning": "සෘජු ශබ්දකෝෂ අර්ථය",
        "example": "That adjective is too informal for the intended register.",
        "translation": "එම විශේෂණය අපේක්ෂිත භාෂා මට්ටමට වඩා අවිධිමත්ය."
      },
      {
        "word": "register",
        "reading": "ර්එග්ඉස්ට්එර්",
        "meaning": "භාෂා භාවිත මට්ටම",
        "example": "The collocation sounds natural to fluent speakers.",
        "translation": "එම වචන සංයෝගය ස්වදේශීය කථකයන්ට ස්වභාවිකව ඇසේ."
      },
      {
        "word": "collocation",
        "reading": "ක්ඔල්ල්ඔක්ඇෂන්",
        "meaning": "සාමාන්‍ය වචන සංයෝගය",
        "example": "Lexical precision depends on context, not dictionary meaning alone.",
        "translation": "වචන නිරවද්‍යතාව ශබ්දකෝෂ අර්ථයට පමණක් නොව සන්දර්භයටද රඳා පවතී."
      },
      {
        "word": "polysemy",
        "reading": "ප්ඔල්යිස්එම්යි",
        "meaning": "බහුඅර්ථතාව",
        "example": "In වචන තේරීම, the term “polysemy” helps define the focus of the analysis.",
        "translation": "මෙම වචන තේරීම තුළ “polysemy” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "semantic",
        "reading": "ස්එම්ඇන්ට්ඉක්",
        "meaning": "අර්ථමය",
        "example": "Without a clear explanation of “semantic”, a reader may misunderstand the argument.",
        "translation": "“semantic” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "nuance",
        "reading": "න්අඇන්ක්එ",
        "meaning": "සූක්ෂ්ම අර්ථ වෙනස",
        "example": "The example shows how “nuance” changes interpretation in the context of වචන තේරීම.",
        "translation": "මෙම උදාහරණය වචන තේරීම සන්දර්භය තුළ “nuance” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "precision",
        "reading": "ප්ර්එක්ඉස්ඉඔන්",
        "meaning": "නිරවද්‍යතාව",
        "example": "The researcher identified “precision” as an important element when comparing different positions.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “precision” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Grammar, style and meaning",
    "grammar": "In complex discourse, distinguish literal meaning, implicature and speaker intention. Adapt register to the audience and signal how certain an interpretation is.",
    "examples": [
      {
        "text": "The two verbs share a denotation but differ in connotation.",
        "reading": "ත්එ ට්ව්ඔ ව්එර්බ්ස් ෂ්ඇර්එ ඇ ඩ්එන්ඔට්ඇෂන් බ්අට් ඩ්ඉෆ්ෆ්එර් ඉන් ක්ඔන්න්ඔට්ඇෂන්.",
        "meaning": "ක්‍රියාපද දෙකේ මූලික අර්ථය සමාන වුවත් හැඟවුම් අර්ථ වෙනස්ය."
      },
      {
        "text": "That adjective is too informal for the intended register.",
        "reading": "ත්ඇට් ඇඩ්ජ්එක්ට්ඉව්එ ඉස් ට්ඔඔ ඉන්ෆ්ඔර්ම්ඇල් ෆ්ඔර් ත්එ ඉන්ට්එන්ඩ්එඩ් ර්එග්ඉස්ට්එර්.",
        "meaning": "එම විශේෂණය අපේක්ෂිත භාෂා මට්ටමට වඩා අවිධිමත්ය."
      },
      {
        "text": "The collocation sounds natural to fluent speakers.",
        "reading": "ත්එ ක්ඔල්ල්ඔක්ඇෂන් ස්ඔඅන්ඩ්ස් න්ඇට්අර්ඇල් ට්ඔ ෆ්ල්අඑන්ට් ස්ප්එඇක්එර්ස්.",
        "meaning": "එම වචන සංයෝගය ස්වදේශීය කථකයන්ට ස්වභාවිකව ඇසේ."
      },
      {
        "text": "Lexical precision depends on context, not dictionary meaning alone.",
        "reading": "ල්එක්ස්ඉක්ඇල් ප්ර්එක්ඉස්ඉඔන් ඩ්එප්එන්ඩ්ස් ඔන් ක්ඔන්ට්එක්ස්ට්, න්ඔට් ඩ්ඉක්ෂන්ඇර්යි ම්එඇන්ඉන්ග් ඇල්ඔන්එ.",
        "meaning": "වචන නිරවද්‍යතාව ශබ්දකෝෂ අර්ථයට පමණක් නොව සන්දර්භයටද රඳා පවතී."
      }
    ],
    "dialogue": [
      {
        "text": "Would “slim” and “thin” fit equally well here?",
        "reading": "ව්ඔඅල්ඩ් “ස්ල්ඉම්” ඇන්ඩ් “ට්හ්ඉන්” ෆ්ඉට් එක්අඇල්ල්ය් ව්එල්ල් හ්එර්එ?",
        "meaning": "මෙහි “slim” සහ “thin” යන වචන දෙකම සමානව ගැළපෙනවාද?"
      },
      {
        "text": "Their denotation overlaps, but their connotations differ.",
        "reading": "ට්හ්එඉර් ඩ්එන්ඔට්ඇට්ඉඔන් ඔව්එර්ල්ඇප්ස්, බ්අට් ට්හ්එඉර් ක්ඔන්න්ඔට්ඇට්ඉඔන්ස් ඩ්ඉෆ්ෆ්එර්.",
        "meaning": "ඒවායේ සෘජු අර්ථ සමාන වුවත් හැඟවුම් අර්ථ වෙනස්ය."
      },
      {
        "text": "Which expression suits the report?",
        "reading": "ව්හ්ඉක්හ් එක්ස්ප්ර්එස්ස්ඉඔන් ස්අඉට්ස් ට්හ්එ ර්එප්ඔර්ට්?",
        "meaning": "වාර්තාවට ගැළපෙන්නේ කුමන ප්‍රකාශයද?"
      },
      {
        "text": "The neutral collocation is more precise for this register.",
        "reading": "ට්හ්එ න්එඅට්ර්ඇල් ක්ඔල්ල්ඔක්ඇට්ඉඔන් ඉස් ම්ඔර්එ ප්ර්එක්ඉස්එ ෆ්ඔර් ට්හ්ඉස් ර්එග්ඉස්ට්එර්.",
        "meaning": "මෙම භාෂා මට්ටමට මධ්‍යස්ථ වචන සංයෝගය වඩා නිරවද්‍යය."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "The two verbs share a denotation but differ in connotation. That adjective is too informal for the intended register. The collocation sounds natural to fluent speakers. Lexical precision depends on context, not dictionary meaning alone.",
      "reading": "ත්එ ට්ව්ඔ ව්එර්බ්ස් ෂ්ඇර්එ ඇ ඩ්එන්ඔට්ඇෂන් බ්අට් ඩ්ඉෆ්ෆ්එර් ඉන් ක්ඔන්න්ඔට්ඇෂන්. ත්ඇට් ඇඩ්ජ්එක්ට්ඉව්එ ඉස් ට්ඔඔ ඉන්ෆ්ඔර්ම්ඇල් ෆ්ඔර් ත්එ ඉන්ට්එන්ඩ්එඩ් ර්එග්ඉස්ට්එර්. ත්එ ක්ඔල්ල්ඔක්ඇෂන් ස්ඔඅන්ඩ්ස් න්ඇට්අර්ඇල් ට්ඔ ෆ්ල්අඑන්ට් ස්ප්එඇක්එර්ස්. ල්එක්ස්ඉක්ඇල් ප්ර්එක්ඉස්ඉඔන් ඩ්එප්එන්ඩ්ස් ඔන් ක්ඔන්ට්එක්ස්ට්, න්ඔට් ඩ්ඉක්ෂන්ඇර්යි ම්එඇන්ඉන්ග් ඇල්ඔන්එ.",
      "options": [
        "සියලු ප්‍රකාශ සෘජු සහ අර්ථ දෙකක් නැති ඒවාය.",
        "ක්‍රියාපද දෙකේ මූලික අර්ථය සමාන වුවත් හැඟවුම් අර්ථ වෙනස්ය. එම විශේෂණය අපේක්ෂිත භාෂා මට්ටමට වඩා අවිධිමත්ය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which concept is central to this lesson?",
        "options": [
          "denotation",
          "connotation",
          "register"
        ],
        "answer": 1,
        "explanation": "connotation is a key term in this topic."
      },
      {
        "prompt": "Choose another relevant specialist term.",
        "options": [
          "collocation",
          "semantic",
          "polysemy"
        ],
        "answer": 2,
        "explanation": "polysemy is also central to this topic."
      },
      {
        "prompt": "What should guide a nuanced interpretation?",
        "options": [
          "Context, evidence and speaker intention",
          "Dictionary meaning alone",
          "An unsupported assumption"
        ],
        "answer": 0,
        "explanation": "Interpretation should consider context and evidence."
      },
      {
        "prompt": "How should uncertainty be expressed?",
        "options": [
          "Present inference as proven fact",
          "Qualify the claim precisely",
          "Ignore alternative readings"
        ],
        "answer": 1,
        "explanation": "C2 discourse requires precise qualification."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l6",
    "unit": "C2 · Complex literary allusion and intertextuality",
    "objective": "Recognise literary allusions and intertextual connections between works.",
    "title": "C2 · 6 · Complex literary allusion and intertextuality",
    "vocabulary": [
      {
        "word": "allusion",
        "reading": "ඇල්ල්අස්ඉඔන්",
        "meaning": "සෘජුව නොකියන සාහිත්‍ය සඳහන",
        "example": "The allusion enriches the passage without interrupting its flow.",
        "translation": "සාහිත්‍ය සඳහන ඡේදයේ ගලායාම බිඳ නොදමා එය පොහොසත් කරයි."
      },
      {
        "word": "intertextuality",
        "reading": "ඉන්ට්එර්ට්එක්ස්ට්අඇල්ඉට්යි",
        "meaning": "පාඨ අතර අන්තර්සම්බන්ධය",
        "example": "Intertextuality invites readers to connect separate works.",
        "translation": "පාඨ අතර අන්තර්සම්බන්ධය වෙනස් කෘති සම්බන්ධ කිරීමට පාඨකයාට ආරාධනා කරයි."
      },
      {
        "word": "archetype",
        "reading": "ඇර්ච්එට්යිප්එ",
        "meaning": "මූලික සංකේත රටාව",
        "example": "The archetype is reinterpreted rather than simply repeated.",
        "translation": "මූලික සංකේත රටාව සරලව නැවත නොකියා අලුතින් අර්ථකථනය කරයි."
      },
      {
        "word": "motif",
        "reading": "ම්ඔට්ඉෆ්",
        "meaning": "නැවත මතුවන තේමාව",
        "example": "The final image creates an echo of an earlier scene.",
        "translation": "අවසාන රූපය පෙර දර්ශනයක ප්‍රතිධ්වනියක් ඇති කරයි."
      },
      {
        "word": "resonance",
        "reading": "ර්එස්ඔන්ඇන්ක්එ",
        "meaning": "අර්ථමය ප්‍රතිධ්වනි",
        "example": "In සාහිත්‍ය විශ්ලේෂණය, the term “resonance” helps define the focus of the analysis.",
        "translation": "මෙම සාහිත්‍ය විශ්ලේෂණය තුළ “resonance” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "reinterpretation",
        "reading": "ර්එඉන්ට්එර්ප්ර්එට්ඇෂන්",
        "meaning": "නැවත අර්ථකථනය",
        "example": "Without a clear explanation of “reinterpretation”, a reader may misunderstand the argument.",
        "translation": "“reinterpretation” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "canonical",
        "reading": "ක්ඇන්ඔන්ඉක්ඇල්",
        "meaning": "සම්භාව්‍ය ලෙස පිළිගත්",
        "example": "The example shows how “canonical” changes interpretation in the context of සාහිත්‍ය විශ්ලේෂණය.",
        "translation": "මෙම උදාහරණය සාහිත්‍ය විශ්ලේෂණය සන්දර්භය තුළ “canonical” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "evocation",
        "reading": "එව්ඔක්ඇෂන්",
        "meaning": "මතක/හැඟීම් මතු කිරීම",
        "example": "The researcher identified “evocation” as an important element when comparing different positions.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “evocation” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Grammar, style and meaning",
    "grammar": "In complex discourse, distinguish literal meaning, implicature and speaker intention. Adapt register to the audience and signal how certain an interpretation is.",
    "examples": [
      {
        "text": "The allusion enriches the passage without interrupting its flow.",
        "reading": "ත්එ ඇල්ල්අස්ඉඔන් එන්ර්ඉච්එස් ත්එ ප්ඇස්ස්ඇග්එ ව්ඉත්ඔඅට් ඉන්ට්එර්ර්අප්ට්ඉන්ග් ඉට්ස් ෆ්ල්ඔව්.",
        "meaning": "සාහිත්‍ය සඳහන ඡේදයේ ගලායාම බිඳ නොදමා එය පොහොසත් කරයි."
      },
      {
        "text": "Intertextuality invites readers to connect separate works.",
        "reading": "ඉන්ට්එර්ට්එක්ස්ට්අඇල්ඉට්යි ඉන්ව්ඉට්එස් ර්එඇඩ්එර්ස් ට්ඔ ක්ඔන්න්එක්ට් ස්එප්ඇර්ඇට්එ ව්ඔර්ක්ස්.",
        "meaning": "පාඨ අතර අන්තර්සම්බන්ධය වෙනස් කෘති සම්බන්ධ කිරීමට පාඨකයාට ආරාධනා කරයි."
      },
      {
        "text": "The archetype is reinterpreted rather than simply repeated.",
        "reading": "ත්එ ඇර්ච්එට්යිප්එ ඉස් ර්එඉන්ට්එර්ප්ර්එට්එඩ් ර්ඇත්එර් ත්ඇන් ස්ඉම්ප්ල්යි ර්එප්එඇට්එඩ්.",
        "meaning": "මූලික සංකේත රටාව සරලව නැවත නොකියා අලුතින් අර්ථකථනය කරයි."
      },
      {
        "text": "The final image creates an echo of an earlier scene.",
        "reading": "ත්එ ෆ්ඉන්ඇල් ඉම්ඇග්එ ක්ර්එඇට්එස් ඇන් එච්ඔ ඔෆ් ඇන් එඇර්ල්ඉඑර් ස්ක්එන්එ.",
        "meaning": "අවසාන රූපය පෙර දර්ශනයක ප්‍රතිධ්වනියක් ඇති කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Is the ruined garden merely a setting?",
        "reading": "ඉස් ට්හ්එ ර්අඉන්එඩ් ග්ඇර්ඩ්එන් ම්එර්එල්ය් ඇ ස්එට්ට්ඉන්ග්?",
        "meaning": "විනාශ වූ උද්‍යානය කතාවේ පසුබිමක් පමණක්ද?"
      },
      {
        "text": "No, it echoes the novel's earlier image of lost innocence.",
        "reading": "න්ඔ, ඉට් එක්හ්ඔඑස් ට්හ්එ න්ඔව්එල්'ස් එඇර්ල්ඉඑර් ඉම්ඇග්එ ඔෆ් ල්ඔස්ට් ඉන්න්ඔක්එන්ක්එ.",
        "meaning": "නැහැ. එය නවකතාවේ කලින් තිබූ අහිමි නිර්දෝෂීභාවයේ රූපය සිහිගන්වයි."
      },
      {
        "text": "Would every reader recognise the allusion?",
        "reading": "ව්ඔඅල්ඩ් එව්එර්ය් ර්එඇඩ්එර් ර්එක්ඔග්න්ඉස්එ ට්හ්එ ඇල්ල්අස්ඉඔන්?",
        "meaning": "සෑම පාඨකයෙකුම එම වක්‍ර සඳහන හඳුනාගනීවිද?"
      },
      {
        "text": "Not necessarily; intertextual resonance depends on shared reading.",
        "reading": "න්ඔට් න්එක්එස්ස්ඇර්ඉල්ය්; ඉන්ට්එර්ට්එක්ස්ට්අඇල් ර්එස්ඔන්ඇන්ක්එ ඩ්එප්එන්ඩ්ස් ඔන් ස්හ්ඇර්එඩ් ර්එඇඩ්ඉන්ග්.",
        "meaning": "අනිවාර්යයෙන්ම නැහැ. පාඨ අතර ප්‍රතිධ්වනිය පොදු කියවීම් අත්දැකීම් මත රඳා පවතී."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "The allusion enriches the passage without interrupting its flow. Intertextuality invites readers to connect separate works. The archetype is reinterpreted rather than simply repeated. The final image creates an echo of an earlier scene.",
      "reading": "ත්එ ඇල්ල්අස්ඉඔන් එන්ර්ඉච්එස් ත්එ ප්ඇස්ස්ඇග්එ ව්ඉත්ඔඅට් ඉන්ට්එර්ර්අප්ට්ඉන්ග් ඉට්ස් ෆ්ල්ඔව්. ඉන්ට්එර්ට්එක්ස්ට්අඇල්ඉට්යි ඉන්ව්ඉට්එස් ර්එඇඩ්එර්ස් ට්ඔ ක්ඔන්න්එක්ට් ස්එප්ඇර්ඇට්එ ව්ඔර්ක්ස්. ත්එ ඇර්ච්එට්යිප්එ ඉස් ර්එඉන්ට්එර්ප්ර්එට්එඩ් ර්ඇත්එර් ත්ඇන් ස්ඉම්ප්ල්යි ර්එප්එඇට්එඩ්. ත්එ ෆ්ඉන්ඇල් ඉම්ඇග්එ ක්ර්එඇට්එස් ඇන් එච්ඔ ඔෆ් ඇන් එඇර්ල්ඉඑර් ස්ක්එන්එ.",
      "options": [
        "සියලු ප්‍රකාශ සෘජු සහ අර්ථ දෙකක් නැති ඒවාය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "සාහිත්‍ය සඳහන ඡේදයේ ගලායාම බිඳ නොදමා එය පොහොසත් කරයි. පාඨ අතර අන්තර්සම්බන්ධය වෙනස් කෘති සම්බන්ධ කිරීමට පාඨකයාට ආරාධනා කරයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which concept is central to this lesson?",
        "options": [
          "intertextuality",
          "archetype",
          "allusion"
        ],
        "answer": 2,
        "explanation": "allusion is a key term in this topic."
      },
      {
        "prompt": "Choose another relevant specialist term.",
        "options": [
          "resonance",
          "motif",
          "reinterpretation"
        ],
        "answer": 0,
        "explanation": "resonance is also central to this topic."
      },
      {
        "prompt": "What should guide a nuanced interpretation?",
        "options": [
          "Dictionary meaning alone",
          "Context, evidence and speaker intention",
          "An unsupported assumption"
        ],
        "answer": 1,
        "explanation": "Interpretation should consider context and evidence."
      },
      {
        "prompt": "How should uncertainty be expressed?",
        "options": [
          "Present inference as proven fact",
          "Ignore alternative readings",
          "Qualify the claim precisely"
        ],
        "answer": 2,
        "explanation": "C2 discourse requires precise qualification."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l7",
    "unit": "C2 · Forensic editing and textual reconstruction",
    "objective": "Evaluate manuscript variants and justify editorial decisions with evidence.",
    "title": "C2 · 7 · Forensic editing and textual reconstruction",
    "vocabulary": [
      {
        "word": "emendation",
        "reading": "එම්එන්ඩ්ඇෂන්",
        "meaning": "පාඨ සංශෝධනය",
        "example": "The emendation is recorded with an explanation.",
        "translation": "පාඨ සංශෝධනය පැහැදිලි කිරීමක් සමඟ සටහන් කර ඇත."
      },
      {
        "word": "variant",
        "reading": "ව්ඇර්ඉඇන්ට්",
        "meaning": "විකල්ප පාඨ ආකාරය",
        "example": "A manuscript variant changes the meaning of the passage.",
        "translation": "අත්පිටපතේ විකල්ප ආකාරයක් ඡේදයේ අර්ථය වෙනස් කරයි."
      },
      {
        "word": "manuscript",
        "reading": "ම්ඇන්අස්ක්ර්ඉප්ට්",
        "meaning": "අත්පිටපත",
        "example": "The editor marks the lacuna rather than inventing missing text.",
        "translation": "අතුරුදන් පාඨය ගොතා නොදමා සංස්කාරකයා හිස්තැන සලකුණු කරයි."
      },
      {
        "word": "lacuna",
        "reading": "ල්ඇක්අන්ඇ",
        "meaning": "පාඨයේ හිස්තැන",
        "example": "Provenance helps establish the reliability of the source.",
        "translation": "මූලාශ්‍ර ඉතිහාසය මඟින් මූලාශ්‍රයේ විශ්වසනීයත්වය තහවුරු කිරීමට උපකාරී වේ."
      },
      {
        "word": "transcription",
        "reading": "ට්ර්ඇන්ස්ක්ර්ඉප්ෂන්",
        "meaning": "පිටපත් කිරීම",
        "example": "In විවේචනාත්මක සංස්කරණය, the term “transcription” helps define the focus of the analysis.",
        "translation": "මෙම විවේචනාත්මක සංස්කරණය තුළ “transcription” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "provenance",
        "reading": "ප්ර්ඔව්එන්ඇන්ක්එ",
        "meaning": "මූලාශ්‍ර ඉතිහාසය",
        "example": "Without a clear explanation of “provenance”, a reader may misunderstand the argument.",
        "translation": "“provenance” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "annotation",
        "reading": "ඇන්න්ඔට්ඇෂන්",
        "meaning": "සටහන",
        "example": "The example shows how “annotation” changes interpretation in the context of විවේචනාත්මක සංස්කරණය.",
        "translation": "මෙම උදාහරණය විවේචනාත්මක සංස්කරණය සන්දර්භය තුළ “annotation” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "editorial",
        "reading": "එඩ්ඉට්ඔර්ඉඇල්",
        "meaning": "සංස්කාරක සම්බන්ධ",
        "example": "The researcher identified “editorial” as an important element when comparing different positions.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “editorial” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Grammar, style and meaning",
    "grammar": "In complex discourse, distinguish literal meaning, implicature and speaker intention. Adapt register to the audience and signal how certain an interpretation is.",
    "examples": [
      {
        "text": "The emendation is recorded with an explanation.",
        "reading": "ත්එ එම්එන්ඩ්ඇෂන් ඉස් ර්එක්ඔර්ඩ්එඩ් ව්ඉත් ඇන් එක්ස්ප්ල්ඇන්ඇෂන්.",
        "meaning": "පාඨ සංශෝධනය පැහැදිලි කිරීමක් සමඟ සටහන් කර ඇත."
      },
      {
        "text": "A manuscript variant changes the meaning of the passage.",
        "reading": "ඇ ම්ඇන්අස්ක්ර්ඉප්ට් ව්ඇර්ඉඇන්ට් ච්ඇන්ග්එස් ත්එ ම්එඇන්ඉන්ග් ඔෆ් ත්එ ප්ඇස්ස්ඇග්එ.",
        "meaning": "අත්පිටපතේ විකල්ප ආකාරයක් ඡේදයේ අර්ථය වෙනස් කරයි."
      },
      {
        "text": "The editor marks the lacuna rather than inventing missing text.",
        "reading": "ත්එ එඩ්ඉට්ඔර් ම්ඇර්ක්ස් ත්එ ල්ඇක්අන්ඇ ර්ඇත්එර් ත්ඇන් ඉන්ව්එන්ට්ඉන්ග් ම්ඉස්ස්ඉන්ග් ට්එක්ස්ට්.",
        "meaning": "අතුරුදන් පාඨය ගොතා නොදමා සංස්කාරකයා හිස්තැන සලකුණු කරයි."
      },
      {
        "text": "Provenance helps establish the reliability of the source.",
        "reading": "ප්ර්ඔව්එන්ඇන්ක්එ හ්එල්ප්ස් එස්ට්ඇබ්ල්ඉෂ් ත්එ ර්එල්ඉඇබ්ඉල්ඉට්යි ඔෆ් ත්එ ස්ඔඅර්ක්එ.",
        "meaning": "මූලාශ්‍ර ඉතිහාසය මඟින් මූලාශ්‍රයේ විශ්වසනීයත්වය තහවුරු කිරීමට උපකාරී වේ."
      }
    ],
    "dialogue": [
      {
        "text": "Why did you leave a gap in the transcript?",
        "reading": "ව්හ්ය් ඩ්ඉඩ් ය්ඔඅ ල්එඇව්එ ඇ ග්ඇප් ඉන් ට්හ්එ ට්ර්ඇන්ස්ක්ර්ඉප්ට්?",
        "meaning": "පිටපතේ හිස්තැනක් තැබුවේ ඇයි?"
      },
      {
        "text": "The manuscript is damaged at that point.",
        "reading": "ට්හ්එ ම්ඇන්අස්ක්ර්ඉප්ට් ඉස් ඩ්ඇම්ඇග්එඩ් ඇට් ට්හ්ඇට් ප්ඔඉන්ට්.",
        "meaning": "එම ස්ථානයේ අත්පිටපත හානි වී ඇත."
      },
      {
        "text": "Could the missing phrase be reconstructed?",
        "reading": "ක්ඔඅල්ඩ් ට්හ්එ ම්ඉස්ස්ඉන්ග් ප්හ්ර්ඇස්එ බ්එ ර්එක්ඔන්ස්ට්ර්අක්ට්එඩ්?",
        "meaning": "අතුරුදන් ප්‍රකාශය නැවත ගොඩනැගිය හැකිද?"
      },
      {
        "text": "Only as a conjecture, clearly marked in an editorial note.",
        "reading": "ඔන්ල්ය් ඇස් ඇ ක්ඔන්ජ්එක්ට්අර්එ, ක්ල්එඇර්ල්ය් ම්ඇර්ක්එඩ් ඉන් ඇන් එඩ්ඉට්ඔර්ඉඇල් න්ඔට්එ.",
        "meaning": "සංස්කාරක සටහනක පැහැදිලිව සලකුණු කළ අනුමානයක් ලෙස පමණි."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "The emendation is recorded with an explanation. A manuscript variant changes the meaning of the passage. The editor marks the lacuna rather than inventing missing text. Provenance helps establish the reliability of the source.",
      "reading": "ත්එ එම්එන්ඩ්ඇෂන් ඉස් ර්එක්ඔර්ඩ්එඩ් ව්ඉත් ඇන් එක්ස්ප්ල්ඇන්ඇෂන්. ඇ ම්ඇන්අස්ක්ර්ඉප්ට් ව්ඇර්ඉඇන්ට් ච්ඇන්ග්එස් ත්එ ම්එඇන්ඉන්ග් ඔෆ් ත්එ ප්ඇස්ස්ඇග්එ. ත්එ එඩ්ඉට්ඔර් ම්ඇර්ක්ස් ත්එ ල්ඇක්අන්ඇ ර්ඇත්එර් ත්ඇන් ඉන්ව්එන්ට්ඉන්ග් ම්ඉස්ස්ඉන්ග් ට්එක්ස්ට්. ප්ර්ඔව්එන්ඇන්ක්එ හ්එල්ප්ස් එස්ට්ඇබ්ල්ඉෂ් ත්එ ර්එල්ඉඇබ්ඉල්ඉට්යි ඔෆ් ත්එ ස්ඔඅර්ක්එ.",
      "options": [
        "පාඨ සංශෝධනය පැහැදිලි කිරීමක් සමඟ සටහන් කර ඇත. අත්පිටපතේ විකල්ප ආකාරයක් ඡේදයේ අර්ථය වෙනස් කරයි.",
        "සියලු ප්‍රකාශ සෘජු සහ අර්ථ දෙකක් නැති ඒවාය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which concept is central to this lesson?",
        "options": [
          "emendation",
          "variant",
          "manuscript"
        ],
        "answer": 0,
        "explanation": "emendation is a key term in this topic."
      },
      {
        "prompt": "Choose another relevant specialist term.",
        "options": [
          "lacuna",
          "transcription",
          "provenance"
        ],
        "answer": 1,
        "explanation": "transcription is also central to this topic."
      },
      {
        "prompt": "What should guide a nuanced interpretation?",
        "options": [
          "Dictionary meaning alone",
          "An unsupported assumption",
          "Context, evidence and speaker intention"
        ],
        "answer": 2,
        "explanation": "Interpretation should consider context and evidence."
      },
      {
        "prompt": "How should uncertainty be expressed?",
        "options": [
          "Qualify the claim precisely",
          "Present inference as proven fact",
          "Ignore alternative readings"
        ],
        "answer": 0,
        "explanation": "C2 discourse requires precise qualification."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l8",
    "unit": "C2 · High-stakes mediation and face-saving language",
    "objective": "Mediate conflict impartially while preserving the dignity of everyone involved.",
    "title": "C2 · 8 · High-stakes mediation and face-saving language",
    "vocabulary": [
      {
        "word": "face-saving",
        "reading": "ෆ්ඇක්එ-ස්ඇව්ඉන්ග්",
        "meaning": "ගෞරවය රැකගැනීම",
        "example": "A face-saving proposal allows both parties to move forward.",
        "translation": "ගෞරවය රැකගන්නා යෝජනාවක් දෙපාර්ශ්වයටම ඉදිරියට යාමට ඉඩ සලසයි."
      },
      {
        "word": "rapport",
        "reading": "ර්ඇප්ප්ඔර්ට්",
        "meaning": "හොඳ සම්බන්ධතාව",
        "example": "The mediator reframed the accusation as a shared concern.",
        "translation": "මැදිහත්කරු චෝදනාව පොදු සැලකිල්ලක් ලෙස නැවත රාමුගත කළේය."
      },
      {
        "word": "reconciliation",
        "reading": "ර්එක්ඔන්ක්ඉල්ඉඇෂන්",
        "meaning": "සමථයකට පත්වීම",
        "example": "Confidentiality is essential to rebuilding rapport.",
        "translation": "හොඳ සම්බන්ධතාව නැවත ගොඩනැගීමට රහස්‍යභාවය අත්‍යවශ්‍යය."
      },
      {
        "word": "impasse",
        "reading": "ඉම්ප්ඇස්ස්එ",
        "meaning": "අවහිර තත්ත්වය",
        "example": "Impartiality must be visible as well as genuine.",
        "translation": "අපක්ෂපාතීත්වය අවංක වීම පමණක් නොව පෙනී යාමද අවශ්‍යය."
      },
      {
        "word": "de-escalation",
        "reading": "ඩ්එ-එස්ක්ඇල්ඇෂන්",
        "meaning": "ගැටුම තීව්‍ර වීම අඩු කිරීම",
        "example": "In මැදිහත්වීම, the term “de-escalation” helps define the focus of the analysis.",
        "translation": "මෙම මැදිහත්වීම තුළ “de-escalation” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "confidentiality",
        "reading": "ක්ඔන්ෆ්ඉඩ්එන්ට්ඉඇල්ඉට්යි",
        "meaning": "රහස්‍යභාවය",
        "example": "Without a clear explanation of “confidentiality”, a reader may misunderstand the argument.",
        "translation": "“confidentiality” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "impartiality",
        "reading": "ඉම්ප්ඇර්ට්ඉඇල්ඉට්යි",
        "meaning": "අපක්ෂපාතීත්වය",
        "example": "The example shows how “impartiality” changes interpretation in the context of මැදිහත්වීම.",
        "translation": "මෙම උදාහරණය මැදිහත්වීම සන්දර්භය තුළ “impartiality” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "reframing",
        "reading": "ර්එෆ්ර්ඇම්ඉන්ග්",
        "meaning": "නැවත රාමුගත කිරීම",
        "example": "The researcher identified “reframing” as an important element when comparing different positions.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “reframing” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Grammar, style and meaning",
    "grammar": "In complex discourse, distinguish literal meaning, implicature and speaker intention. Adapt register to the audience and signal how certain an interpretation is.",
    "examples": [
      {
        "text": "A face-saving proposal allows both parties to move forward.",
        "reading": "ඇ ෆ්ඇක්එ-ස්ඇව්ඉන්ග් ප්ර්ඔප්ඔස්ඇල් ඇල්ල්ඔව්ස් බ්ඔත් ප්ඇර්ට්ඉඑස් ට්ඔ ම්ඔව්එ ෆ්ඔර්ව්ඇර්ඩ්.",
        "meaning": "ගෞරවය රැකගන්නා යෝජනාවක් දෙපාර්ශ්වයටම ඉදිරියට යාමට ඉඩ සලසයි."
      },
      {
        "text": "The mediator reframed the accusation as a shared concern.",
        "reading": "ත්එ ම්එඩ්ඉඇට්ඔර් ර්එෆ්ර්ඇම්එඩ් ත්එ ඇක්ක්අස්ඇෂන් ඇස් ඇ ෂ්ඇර්එඩ් ක්ඔන්ක්එර්න්.",
        "meaning": "මැදිහත්කරු චෝදනාව පොදු සැලකිල්ලක් ලෙස නැවත රාමුගත කළේය."
      },
      {
        "text": "Confidentiality is essential to rebuilding rapport.",
        "reading": "ක්ඔන්ෆ්ඉඩ්එන්ට්ඉඇල්ඉට්යි ඉස් එස්ස්එන්ට්ඉඇල් ට්ඔ ර්එබ්අඉල්ඩ්ඉන්ග් ර්ඇප්ප්ඔර්ට්.",
        "meaning": "හොඳ සම්බන්ධතාව නැවත ගොඩනැගීමට රහස්‍යභාවය අත්‍යවශ්‍යය."
      },
      {
        "text": "Impartiality must be visible as well as genuine.",
        "reading": "ඉම්ප්ඇර්ට්ඉඇල්ඉට්යි ම්අස්ට් බ්එ ව්ඉස්ඉබ්ල්එ ඇස් ව්එල්ල් ඇස් ග්එන්අඉන්එ.",
        "meaning": "අපක්ෂපාතීත්වය අවංක වීම පමණක් නොව පෙනී යාමද අවශ්‍යය."
      }
    ],
    "dialogue": [
      {
        "text": "Both parties have repeated their positions. What now?",
        "reading": "බ්ඔට්හ් ප්ඇර්ට්ඉඑස් හ්ඇව්එ ර්එප්එඇට්එඩ් ට්හ්එඉර් ප්ඔස්ඉට්ඉඔන්ස්. ව්හ්ඇට් න්ඔව්?",
        "meaning": "දෙපාර්ශ්වයම තම ස්ථාවර නැවත කියා තිබෙනවා. දැන් කුමක්ද?"
      },
      {
        "text": "I will reframe the concern without assigning blame.",
        "reading": "ඉ ව්ඉල්ල් ර්එෆ්ර්ඇම්එ ට්හ්එ ක්ඔන්ක්එර්න් ව්ඉට්හ්ඔඅට් ඇස්ස්ඉග්න්ඉන්ග් බ්ල්ඇම්එ.",
        "meaning": "වරද පවරන්නේ නැතිව ගැටලුව වෙනත් ආකාරයකින් ඉදිරිපත් කරන්නම්."
      },
      {
        "text": "Can the discussion continue confidentially?",
        "reading": "ක්ඇන් ට්හ්එ ඩ්ඉස්ක්අස්ස්ඉඔන් ක්ඔන්ට්ඉන්අඑ ක්ඔන්ෆ්ඉඩ්එන්ට්ඉඇල්ල්ය්?",
        "meaning": "සාකච්ඡාව රහසිගතව ඉදිරියට ගෙන යා හැකිද?"
      },
      {
        "text": "Yes; impartiality and face-saving language may reopen dialogue.",
        "reading": "ය්එස්; ඉම්ප්ඇර්ට්ඉඇල්ඉට්ය් ඇන්ඩ් ෆ්ඇක්එ-ස්ඇව්ඉන්ග් ල්ඇන්ග්අඇග්එ ම්ඇය් ර්එඔප්එන් ඩ්ඉඇල්ඔග්අඑ.",
        "meaning": "ඔව්. අපක්ෂපාතීත්වය සහ ගෞරවය රකින භාෂාව සංවාදය නැවත ආරම්භ කළ හැකිය."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "A face-saving proposal allows both parties to move forward. The mediator reframed the accusation as a shared concern. Confidentiality is essential to rebuilding rapport. Impartiality must be visible as well as genuine.",
      "reading": "ඇ ෆ්ඇක්එ-ස්ඇව්ඉන්ග් ප්ර්ඔප්ඔස්ඇල් ඇල්ල්ඔව්ස් බ්ඔත් ප්ඇර්ට්ඉඑස් ට්ඔ ම්ඔව්එ ෆ්ඔර්ව්ඇර්ඩ්. ත්එ ම්එඩ්ඉඇට්ඔර් ර්එෆ්ර්ඇම්එඩ් ත්එ ඇක්ක්අස්ඇෂන් ඇස් ඇ ෂ්ඇර්එඩ් ක්ඔන්ක්එර්න්. ක්ඔන්ෆ්ඉඩ්එන්ට්ඉඇල්ඉට්යි ඉස් එස්ස්එන්ට්ඉඇල් ට්ඔ ර්එබ්අඉල්ඩ්ඉන්ග් ර්ඇප්ප්ඔර්ට්. ඉම්ප්ඇර්ට්ඉඇල්ඉට්යි ම්අස්ට් බ්එ ව්ඉස්ඉබ්ල්එ ඇස් ව්එල්ල් ඇස් ග්එන්අඉන්එ.",
      "options": [
        "සියලු ප්‍රකාශ සෘජු සහ අර්ථ දෙකක් නැති ඒවාය.",
        "ගෞරවය රැකගන්නා යෝජනාවක් දෙපාර්ශ්වයටම ඉදිරියට යාමට ඉඩ සලසයි. මැදිහත්කරු චෝදනාව පොදු සැලකිල්ලක් ලෙස නැවත රාමුගත කළේය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which concept is central to this lesson?",
        "options": [
          "rapport",
          "face-saving",
          "reconciliation"
        ],
        "answer": 1,
        "explanation": "face-saving is a key term in this topic."
      },
      {
        "prompt": "Choose another relevant specialist term.",
        "options": [
          "impasse",
          "confidentiality",
          "de-escalation"
        ],
        "answer": 2,
        "explanation": "de-escalation is also central to this topic."
      },
      {
        "prompt": "What should guide a nuanced interpretation?",
        "options": [
          "Context, evidence and speaker intention",
          "Dictionary meaning alone",
          "An unsupported assumption"
        ],
        "answer": 0,
        "explanation": "Interpretation should consider context and evidence."
      },
      {
        "prompt": "How should uncertainty be expressed?",
        "options": [
          "Present inference as proven fact",
          "Qualify the claim precisely",
          "Ignore alternative readings"
        ],
        "answer": 1,
        "explanation": "C2 discourse requires precise qualification."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l9",
    "unit": "C2 · Nuanced translation and cultural equivalence",
    "objective": "Translate nuanced meaning naturally while preserving cultural context.",
    "title": "C2 · 9 · Nuanced translation and cultural equivalence",
    "vocabulary": [
      {
        "word": "equivalence",
        "reading": "එක්අඉව්ඇල්එන්ක්එ",
        "meaning": "සමාන අර්ථමය ගැළපීම",
        "example": "A literal translation would preserve words but lose the joke.",
        "translation": "වචනාර්ථ පරිවර්තනය වචන රැකගත්තත් විහිළුවේ අර්ථය නැති කරයි."
      },
      {
        "word": "untranslatable",
        "reading": "අන්ට්ර්ඇන්ස්ල්ඇට්ඇබ්ල්එ",
        "meaning": "සෘජුව පරිවර්තනය කළ නොහැකි",
        "example": "The translator balances fidelity with cultural readability.",
        "translation": "පරිවර්තකයා මුල් පාඨයට විශ්වාසවන්ත බව සහ සංස්කෘතික කියවීමේ පහසුව සමබර කරයි."
      },
      {
        "word": "domestication",
        "reading": "ඩ්ඔම්එස්ට්ඉක්ඇෂන්",
        "meaning": "දේශීය සංස්කෘතියට අනුව හැඩගැස්වීම",
        "example": "Some expressions require a functional rather than formal equivalent.",
        "translation": "සමහර ප්‍රකාශවලට ආකෘතිමය නොව කාර්යමය සමාන පදයක් අවශ්‍ය වේ."
      },
      {
        "word": "foreignisation",
        "reading": "ෆ්ඔර්එඉග්න්ඉස්ඇෂන්",
        "meaning": "විදේශීය ලක්ෂණ රැකගැනීම",
        "example": "The chosen register should suit the target audience.",
        "translation": "තෝරාගත් භාෂා මට්ටම ඉලක්කගත පාඨකයන්ට ගැළපිය යුතුය."
      },
      {
        "word": "pragmatics",
        "reading": "ප්ර්ඇග්ම්ඇට්ඉක්ස්",
        "meaning": "ප්‍රායෝගික භාෂා අර්ථය",
        "example": "In පරිවර්තන තීරණය, the term “pragmatics” helps define the focus of the analysis.",
        "translation": "මෙම පරිවර්තන තීරණය තුළ “pragmatics” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "idiomatic",
        "reading": "ඉඩ්ඉඔම්ඇට්ඉක්",
        "meaning": "ව්‍යවහාරයට ස්වභාවික",
        "example": "Without a clear explanation of “idiomatic”, a reader may misunderstand the argument.",
        "translation": "“idiomatic” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "register",
        "reading": "ර්එග්ඉස්ට්එර්",
        "meaning": "භාෂා භාවිත මට්ටම",
        "example": "The example shows how “register” changes interpretation in the context of පරිවර්තන තීරණය.",
        "translation": "මෙම උදාහරණය පරිවර්තන තීරණය සන්දර්භය තුළ “register” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "fidelity",
        "reading": "ෆ්ඉඩ්එල්ඉට්යි",
        "meaning": "මුල් පාඨයට විශ්වාසවන්ත බව",
        "example": "The researcher identified “fidelity” as an important element when comparing different positions.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “fidelity” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Grammar, style and meaning",
    "grammar": "In complex discourse, distinguish literal meaning, implicature and speaker intention. Adapt register to the audience and signal how certain an interpretation is.",
    "examples": [
      {
        "text": "A literal translation would preserve words but lose the joke.",
        "reading": "ඇ ල්ඉට්එර්ඇල් ට්ර්ඇන්ස්ල්ඇෂන් ව්ඔඅල්ඩ් ප්ර්එස්එර්ව්එ ව්ඔර්ඩ්ස් බ්අට් ල්ඔස්එ ත්එ ජ්ඔක්එ.",
        "meaning": "වචනාර්ථ පරිවර්තනය වචන රැකගත්තත් විහිළුවේ අර්ථය නැති කරයි."
      },
      {
        "text": "The translator balances fidelity with cultural readability.",
        "reading": "ත්එ ට්ර්ඇන්ස්ල්ඇට්ඔර් බ්ඇල්ඇන්ක්එස් ෆ්ඉඩ්එල්ඉට්යි ව්ඉත් ක්අල්ට්අර්ඇල් ර්එඇඩ්ඇබ්ඉල්ඉට්යි.",
        "meaning": "පරිවර්තකයා මුල් පාඨයට විශ්වාසවන්ත බව සහ සංස්කෘතික කියවීමේ පහසුව සමබර කරයි."
      },
      {
        "text": "Some expressions require a functional rather than formal equivalent.",
        "reading": "ස්ඔම්එ එක්ස්ප්ර්එස්ස්ඉඔන්ස් ර්එක්අඉර්එ ඇ ෆ්අන්ක්ෂන්ඇල් ර්ඇත්එර් ත්ඇන් ෆ්ඔර්ම්ඇල් එක්අඉව්ඇල්එන්ට්.",
        "meaning": "සමහර ප්‍රකාශවලට ආකෘතිමය නොව කාර්යමය සමාන පදයක් අවශ්‍ය වේ."
      },
      {
        "text": "The chosen register should suit the target audience.",
        "reading": "ත්එ ච්ඔස්එන් ර්එග්ඉස්ට්එර් ෂ්ඔඅල්ඩ් ස්අඉට් ත්එ ට්ඇර්ග්එට් ඇඅඩ්ඉඑන්ක්එ.",
        "meaning": "තෝරාගත් භාෂා මට්ටම ඉලක්කගත පාඨකයන්ට ගැළපිය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Should the proverb be translated word for word?",
        "reading": "ස්හ්ඔඅල්ඩ් ට්හ්එ ප්ර්ඔව්එර්බ් බ්එ ට්ර්ඇන්ස්ල්ඇට්එඩ් ව්ඔර්ඩ් ෆ්ඔර් ව්ඔර්ඩ්?",
        "meaning": "කියමන වචනයෙන් වචනය පරිවර්තනය කළ යුතුද?"
      },
      {
        "text": "That would preserve its form but lose its pragmatic force.",
        "reading": "ට්හ්ඇට් ව්ඔඅල්ඩ් ප්ර්එස්එර්ව්එ ඉට්ස් ෆ්ඔර්ම් බ්අට් ල්ඔස්එ ඉට්ස් ප්ර්ඇග්ම්ඇට්ඉක් ෆ්ඔර්ක්එ.",
        "meaning": "එසේ කළහොත් ආකාරය රැකුණත් සන්දර්භීය බලපෑම නැති වේ."
      },
      {
        "text": "What is the better option?",
        "reading": "ව්හ්ඇට් ඉස් ට්හ්එ බ්එට්ට්එර් ඔප්ට්ඉඔන්?",
        "meaning": "වඩා හොඳ විසඳුම කුමක්ද?"
      },
      {
        "text": "Choose a culturally equivalent phrase and explain the difference if needed.",
        "reading": "ක්හ්ඔඔස්එ ඇ ක්අල්ට්අර්ඇල්ල්ය් එක්අඉව්ඇල්එන්ට් ප්හ්ර්ඇස්එ ඇන්ඩ් එක්ස්ප්ල්ඇඉන් ට්හ්එ ඩ්ඉෆ්ෆ්එර්එන්ක්එ ඉෆ් න්එඑඩ්එඩ්.",
        "meaning": "සංස්කෘතිකව සමාන ප්‍රකාශයක් තෝරා අවශ්‍ය නම් වෙනස පැහැදිලි කිරීමයි."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "A literal translation would preserve words but lose the joke. The translator balances fidelity with cultural readability. Some expressions require a functional rather than formal equivalent. The chosen register should suit the target audience.",
      "reading": "ඇ ල්ඉට්එර්ඇල් ට්ර්ඇන්ස්ල්ඇෂන් ව්ඔඅල්ඩ් ප්ර්එස්එර්ව්එ ව්ඔර්ඩ්ස් බ්අට් ල්ඔස්එ ත්එ ජ්ඔක්එ. ත්එ ට්ර්ඇන්ස්ල්ඇට්ඔර් බ්ඇල්ඇන්ක්එස් ෆ්ඉඩ්එල්ඉට්යි ව්ඉත් ක්අල්ට්අර්ඇල් ර්එඇඩ්ඇබ්ඉල්ඉට්යි. ස්ඔම්එ එක්ස්ප්ර්එස්ස්ඉඔන්ස් ර්එක්අඉර්එ ඇ ෆ්අන්ක්ෂන්ඇල් ර්ඇත්එර් ත්ඇන් ෆ්ඔර්ම්ඇල් එක්අඉව්ඇල්එන්ට්. ත්එ ච්ඔස්එන් ර්එග්ඉස්ට්එර් ෂ්ඔඅල්ඩ් ස්අඉට් ත්එ ට්ඇර්ග්එට් ඇඅඩ්ඉඑන්ක්එ.",
      "options": [
        "සියලු ප්‍රකාශ සෘජු සහ අර්ථ දෙකක් නැති ඒවාය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "වචනාර්ථ පරිවර්තනය වචන රැකගත්තත් විහිළුවේ අර්ථය නැති කරයි. පරිවර්තකයා මුල් පාඨයට විශ්වාසවන්ත බව සහ සංස්කෘතික කියවීමේ පහසුව සමබර කරයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which concept is central to this lesson?",
        "options": [
          "untranslatable",
          "domestication",
          "equivalence"
        ],
        "answer": 2,
        "explanation": "equivalence is a key term in this topic."
      },
      {
        "prompt": "Choose another relevant specialist term.",
        "options": [
          "pragmatics",
          "foreignisation",
          "idiomatic"
        ],
        "answer": 0,
        "explanation": "pragmatics is also central to this topic."
      },
      {
        "prompt": "What should guide a nuanced interpretation?",
        "options": [
          "Dictionary meaning alone",
          "Context, evidence and speaker intention",
          "An unsupported assumption"
        ],
        "answer": 1,
        "explanation": "Interpretation should consider context and evidence."
      },
      {
        "prompt": "How should uncertainty be expressed?",
        "options": [
          "Present inference as proven fact",
          "Ignore alternative readings",
          "Qualify the claim precisely"
        ],
        "answer": 2,
        "explanation": "C2 discourse requires precise qualification."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l10",
    "unit": "C2 · C2 integrated discourse and expert-level synthesis",
    "objective": "Synthesise different viewpoints into a precise, coherent expert-level conclusion.",
    "title": "C2 · 10 · C2 integrated discourse and expert-level synthesis",
    "vocabulary": [
      {
        "word": "synthesis",
        "reading": "ස්යින්ත්එස්ඉස්",
        "meaning": "සංශ්ලේෂණය",
        "example": "The synthesis reconciles competing interpretations without flattening them.",
        "translation": "සංශ්ලේෂණය එකිනෙකට වෙනස් අර්ථකථන සරල කර නොදමා එකට ගළපයි."
      },
      {
        "word": "coherence",
        "reading": "ක්ඔහ්එර්එන්ක්එ",
        "meaning": "අදහස් ගලායාමේ අනුකූලතාව",
        "example": "A subtle register shift signals a change in audience.",
        "translation": "සූක්ෂ්ම භාෂා මට්ටම් මාරුවක් ප්‍රේක්ෂකයන් වෙනස් වන බව පෙන්වයි."
      },
      {
        "word": "register-shift",
        "reading": "ර්එග්ඉස්ට්එර්-ෂ්ඉෆ්ට්",
        "meaning": "භාෂා මට්ටම වෙනස් කිරීම",
        "example": "The conclusion is carefully qualified to reflect the evidence.",
        "translation": "සාක්ෂි පිළිබිඹු වන ලෙස නිගමනයේ සීමාවන් ප්‍රවේශමෙන් දක්වා ඇත."
      },
      {
        "word": "qualification",
        "reading": "ක්අඇල්ඉෆ්ඉක්ඇෂන්",
        "meaning": "ප්‍රකාශයක සීමාව දැක්වීම",
        "example": "Coherence depends on the relationships between claims, not merely their order.",
        "translation": "අදහස් ගලායාමේ අනුකූලතාව රඳා පවතින්නේ ප්‍රකාශ අතර සම්බන්ධතා මත මිස අනුපිළිවෙළ මත පමණක් නොවේ."
      },
      {
        "word": "counterfactual",
        "reading": "ක්ඔඅන්ට්එර්ෆ්ඇක්ට්අඇල්",
        "meaning": "සිදු නොවූ විකල්ප තත්ත්වයක්",
        "example": "In විශේෂඥ ඉදිරිපත් කිරීම, the term “counterfactual” helps define the focus of the analysis.",
        "translation": "මෙම විශේෂඥ ඉදිරිපත් කිරීම තුළ “counterfactual” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "metadiscourse",
        "reading": "ම්එට්ඇඩ්ඉස්ක්ඔඅර්ස්එ",
        "meaning": "කථනය පිළිබඳ කථනය",
        "example": "Without a clear explanation of “metadiscourse”, a reader may misunderstand the argument.",
        "translation": "“metadiscourse” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "salience",
        "reading": "ස්ඇල්ඉඑන්ක්එ",
        "meaning": "විශේෂ අවධානයට ලක්වීම",
        "example": "The example shows how “salience” changes interpretation in the context of විශේෂඥ ඉදිරිපත් කිරීම.",
        "translation": "මෙම උදාහරණය විශේෂඥ ඉදිරිපත් කිරීම සන්දර්භය තුළ “salience” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "precision",
        "reading": "ප්ර්එක්ඉස්ඉඔන්",
        "meaning": "නිරවද්‍යතාව",
        "example": "In the final presentation, “precision” prevents the claim from exceeding the available evidence.",
        "translation": "අවසාන ඉදිරිපත් කිරීමේදී “නිරවද්‍යතාව” ප්‍රකාශය පවතින සාක්ෂි ඉක්මවා යාම වළක්වයි."
      }
    ],
    "grammarTitle": "Grammar, style and meaning",
    "grammar": "In complex discourse, distinguish literal meaning, implicature and speaker intention. Adapt register to the audience and signal how certain an interpretation is.",
    "examples": [
      {
        "text": "The synthesis reconciles competing interpretations without flattening them.",
        "reading": "ත්එ ස්යින්ත්එස්ඉස් ර්එක්ඔන්ක්ඉල්එස් ක්ඔම්ප්එට්ඉන්ග් ඉන්ට්එර්ප්ර්එට්ඇෂන්ස් ව්ඉත්ඔඅට් ෆ්ල්ඇට්ට්එන්ඉන්ග් ත්එම්.",
        "meaning": "සංශ්ලේෂණය එකිනෙකට වෙනස් අර්ථකථන සරල කර නොදමා එකට ගළපයි."
      },
      {
        "text": "A subtle register shift signals a change in audience.",
        "reading": "ඇ ස්අබ්ට්ල්එ ර්එග්ඉස්ට්එර් ෂ්ඉෆ්ට් ස්ඉග්න්ඇල්ස් ඇ ච්ඇන්ග්එ ඉන් ඇඅඩ්ඉඑන්ක්එ.",
        "meaning": "සූක්ෂ්ම භාෂා මට්ටම් මාරුවක් ප්‍රේක්ෂකයන් වෙනස් වන බව පෙන්වයි."
      },
      {
        "text": "The conclusion is carefully qualified to reflect the evidence.",
        "reading": "ත්එ ක්ඔන්ක්ල්අස්ඉඔන් ඉස් ක්ඇර්එෆ්අල්ල්යි ක්අඇල්ඉෆ්ඉඑඩ් ට්ඔ ර්එෆ්ල්එක්ට් ත්එ එව්ඉඩ්එන්ක්එ.",
        "meaning": "සාක්ෂි පිළිබිඹු වන ලෙස නිගමනයේ සීමාවන් ප්‍රවේශමෙන් දක්වා ඇත."
      },
      {
        "text": "Coherence depends on the relationships between claims, not merely their order.",
        "reading": "ක්ඔහ්එර්එන්ක්එ ඩ්එප්එන්ඩ්ස් ඔන් ත්එ ර්එල්ඇෂන්ෂ්ඉප්ස් බ්එට්ව්එඑන් ක්ල්ඇඉම්ස්, න්ඔට් ම්එර්එල්යි ත්එඉර් ඔර්ඩ්එර්.",
        "meaning": "අදහස් ගලායාමේ අනුකූලතාව රඳා පවතින්නේ ප්‍රකාශ අතර සම්බන්ධතා මත මිස අනුපිළිවෙළ මත පමණක් නොවේ."
      }
    ],
    "dialogue": [
      {
        "text": "Does the conclusion overstate what the data show?",
        "reading": "ඩ්ඔඑස් ට්හ්එ ක්ඔන්ක්ල්අස්ඉඔන් ඔව්එර්ස්ට්ඇට්එ ව්හ්ඇට් ට්හ්එ ඩ්ඇට්ඇ ස්හ්ඔව්?",
        "meaning": "දත්ත පෙන්වන දේට වඩා නිගමනය අතිශයෝක්තියෙන් දක්වනවාද?"
      },
      {
        "text": "Slightly; the qualification should be more explicit.",
        "reading": "ස්ල්ඉග්හ්ට්ල්ය්; ට්හ්එ ක්අඇල්ඉෆ්ඉක්ඇට්ඉඔන් ස්හ්ඔඅල්ඩ් බ්එ ම්ඔර්එ එක්ස්ප්ල්ඉක්ඉට්.",
        "meaning": "ටිකක්. සීමා දැක්වීම වඩා පැහැදිලි විය යුතුයි."
      },
      {
        "text": "How can we improve coherence?",
        "reading": "හ්ඔව් ක්ඇන් ව්එ ඉම්ප්ර්ඔව්එ ක්ඔහ්එර්එන්ක්එ?",
        "meaning": "අර්ථමය එකමුතුව වැඩි කරන්නේ කෙසේද?"
      },
      {
        "text": "Signal the register shift and connect each claim to its evidence.",
        "reading": "ස්ඉග්න්ඇල් ට්හ්එ ර්එග්ඉස්ට්එර් ස්හ්ඉෆ්ට් ඇන්ඩ් ක්ඔන්න්එක්ට් එඇක්හ් ක්ල්ඇඉම් ට්ඔ ඉට්ස් එව්ඉඩ්එන්ක්එ.",
        "meaning": "භාෂා මට්ටමේ වෙනස සලකුණු කර සෑම ප්‍රකාශයක්ම සාක්ෂි සමඟ සම්බන්ධ කළ යුතුය."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "The synthesis reconciles competing interpretations without flattening them. A subtle register shift signals a change in audience. The conclusion is carefully qualified to reflect the evidence. Coherence depends on the relationships between claims, not merely their order.",
      "reading": "ත්එ ස්යින්ත්එස්ඉස් ර්එක්ඔන්ක්ඉල්එස් ක්ඔම්ප්එට්ඉන්ග් ඉන්ට්එර්ප්ර්එට්ඇෂන්ස් ව්ඉත්ඔඅට් ෆ්ල්ඇට්ට්එන්ඉන්ග් ත්එම්. ඇ ස්අබ්ට්ල්එ ර්එග්ඉස්ට්එර් ෂ්ඉෆ්ට් ස්ඉග්න්ඇල්ස් ඇ ච්ඇන්ග්එ ඉන් ඇඅඩ්ඉඑන්ක්එ. ත්එ ක්ඔන්ක්ල්අස්ඉඔන් ඉස් ක්ඇර්එෆ්අල්ල්යි ක්අඇල්ඉෆ්ඉඑඩ් ට්ඔ ර්එෆ්ල්එක්ට් ත්එ එව්ඉඩ්එන්ක්එ. ක්ඔහ්එර්එන්ක්එ ඩ්එප්එන්ඩ්ස් ඔන් ත්එ ර්එල්ඇෂන්ෂ්ඉප්ස් බ්එට්ව්එඑන් ක්ල්ඇඉම්ස්, න්ඔට් ම්එර්එල්යි ත්එඉර් ඔර්ඩ්එර්.",
      "options": [
        "සංශ්ලේෂණය එකිනෙකට වෙනස් අර්ථකථන සරල කර නොදමා එකට ගළපයි. සූක්ෂ්ම භාෂා මට්ටම් මාරුවක් ප්‍රේක්ෂකයන් වෙනස් වන බව පෙන්වයි.",
        "සියලු ප්‍රකාශ සෘජු සහ අර්ථ දෙකක් නැති ඒවාය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which concept is central to this lesson?",
        "options": [
          "synthesis",
          "coherence",
          "register-shift"
        ],
        "answer": 0,
        "explanation": "synthesis is a key term in this topic."
      },
      {
        "prompt": "Choose another relevant specialist term.",
        "options": [
          "qualification",
          "counterfactual",
          "metadiscourse"
        ],
        "answer": 1,
        "explanation": "counterfactual is also central to this topic."
      },
      {
        "prompt": "What should guide a nuanced interpretation?",
        "options": [
          "Dictionary meaning alone",
          "An unsupported assumption",
          "Context, evidence and speaker intention"
        ],
        "answer": 2,
        "explanation": "Interpretation should consider context and evidence."
      },
      {
        "prompt": "How should uncertainty be expressed?",
        "options": [
          "Qualify the claim precisely",
          "Present inference as proven fact",
          "Ignore alternative readings"
        ],
        "answer": 0,
        "explanation": "C2 discourse requires precise qualification."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l11",
    "unit": "C2 · Philosophy of language and conceptual precision",
    "title": "C2 · 11 · Philosophy of language and conceptual precision",
    "objective": "Analyse the relationship between implicit meaning, context and the speaker's intention.",
    "vocabulary": [
      {
        "word": "referent",
        "reading": "ර්එෆ්එර්එන්ට්",
        "meaning": "යොමු වස්තුව",
        "example": "The term has no stable referent outside its context.",
        "translation": "එම පදයට සන්දර්භයෙන් පිටත ස්ථාවර යොමු වස්තුවක් නැත."
      },
      {
        "word": "signifier",
        "reading": "ස්ඉග්න්ඉෆ්ඉඑර්",
        "meaning": "සංකේතකය",
        "example": "A precise definition distinguishes the concept from its examples.",
        "translation": "නිවැරදි නිර්වචනයක් සංකල්පය එහි උදාහරණවලින් වෙන් කරයි."
      },
      {
        "word": "signified",
        "reading": "ස්ඉග්න්ඉෆ්ඉඑඩ්",
        "meaning": "සංකේතනය වූ අර්ථය",
        "example": "The debate is partly epistemic and partly ontological.",
        "translation": "මෙම විවාදය දැනුම හා පැවැත්ම පිළිබඳ ප්‍රශ්න දෙකම අඩංගු කරයි."
      },
      {
        "word": "taxonomy",
        "reading": "ට්ඇක්ස්ඔන්ඔම්යි",
        "meaning": "වර්ගීකරණය",
        "example": "The taxonomy is useful, but its categories overlap.",
        "translation": "වර්ගීකරණය ප්‍රයෝජනවත් වුවත් එහි කාණ්ඩ එකිනෙක අතිච්ඡාදනය වේ."
      },
      {
        "word": "epistemic",
        "reading": "එප්ඉස්ට්එම්ඉක්",
        "meaning": "දැනුම සම්බන්ධ",
        "example": "In අර්ථ න්‍යාය, the term “epistemic” helps define the focus of the analysis.",
        "translation": "මෙම අර්ථ න්‍යාය තුළ “epistemic” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "ontology",
        "reading": "ඔන්ට්ඔල්ඔග්යි",
        "meaning": "පැවැත්ම පිළිබඳ දර්ශනය",
        "example": "Without a clear explanation of “ontology”, a reader may misunderstand the argument.",
        "translation": "“ontology” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "conceptual",
        "reading": "ක්ඔන්ක්එප්ට්අඇල්",
        "meaning": "සංකල්පමය",
        "example": "The example shows how “conceptual” changes interpretation in the context of අර්ථ න්‍යාය.",
        "translation": "මෙම උදාහරණය අර්ථ න්‍යාය සන්දර්භය තුළ “conceptual” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "definition",
        "reading": "ඩ්එෆ්ඉන්ඉෂන්",
        "meaning": "නිර්වචනය",
        "example": "The researcher identified “definition” as an important element when comparing different positions.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “definition” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Distinguish meaning, intention and evidence. In expert discourse, qualify claims carefully, connect competing perspectives and adapt register to the audience.",
    "examples": [
      {
        "text": "The term has no stable referent outside its context.",
        "reading": "ත්එ ට්එර්ම් හ්ඇස් න්ඔ ස්ට්ඇබ්ල්එ ර්එෆ්එර්එන්ට් ඔඅට්ස්ඉඩ්එ ඉට්ස් ක්ඔන්ට්එක්ස්ට්.",
        "meaning": "එම පදයට සන්දර්භයෙන් පිටත ස්ථාවර යොමු වස්තුවක් නැත."
      },
      {
        "text": "A precise definition distinguishes the concept from its examples.",
        "reading": "ඇ ප්ර්එක්ඉස්එ ඩ්එෆ්ඉන්ඉෂන් ඩ්ඉස්ට්ඉන්ග්අඉෂ්එස් ත්එ ක්ඔන්ක්එප්ට් ෆ්ර්ඔම් ඉට්ස් එක්ස්ඇම්ප්ල්එස්.",
        "meaning": "නිවැරදි නිර්වචනයක් සංකල්පය එහි උදාහරණවලින් වෙන් කරයි."
      },
      {
        "text": "The debate is partly epistemic and partly ontological.",
        "reading": "ත්එ ඩ්එබ්ඇට්එ ඉස් ප්ඇර්ට්ල්යි එප්ඉස්ට්එම්ඉක් ඇන්ඩ් ප්ඇර්ට්ල්යි ඔන්ට්ඔල්ඔග්ඉක්ඇල්.",
        "meaning": "මෙම විවාදය දැනුම හා පැවැත්ම පිළිබඳ ප්‍රශ්න දෙකම අඩංගු කරයි."
      },
      {
        "text": "The taxonomy is useful, but its categories overlap.",
        "reading": "ත්එ ට්ඇක්ස්ඔන්ඔම්යි ඉස් අස්එෆ්අල්, බ්අට් ඉට්ස් ක්ඇට්එග්ඔර්ඉඑස් ඔව්එර්ල්ඇප්.",
        "meaning": "වර්ගීකරණය ප්‍රයෝජනවත් වුවත් එහි කාණ්ඩ එකිනෙක අතිච්ඡාදනය වේ."
      }
    ],
    "dialogue": [
      {
        "text": "What exactly does the term refer to in this theory?",
        "reading": "ව්හ්ඇට් එක්ස්ඇක්ට්ල්ය් ඩ්ඔඑස් ට්හ්එ ට්එර්ම් ර්එෆ්එර් ට්ඔ ඉන් ට්හ්ඉස් ට්හ්එඔර්ය්?",
        "meaning": "මෙම න්‍යායේදී පදය නිශ්චිතව යොමු වන්නේ කුමකටද?"
      },
      {
        "text": "It refers to the object designated by the expression.",
        "reading": "ඉට් ර්එෆ්එර්ස් ට්ඔ ට්හ්එ ඔබ්ජ්එක්ට් ඩ්එස්ඉග්න්ඇට්එඩ් බ්ය් ට්හ්එ එක්ස්ප්ර්එස්ස්ඉඔන්.",
        "meaning": "එය ප්‍රකාශය යොමු කරන වස්තුවට යොමු වේ."
      },
      {
        "text": "Is the signifier the same as the referent?",
        "reading": "ඉස් ට්හ්එ ස්ඉග්න්ඉෆ්ඉඑර් ට්හ්එ ස්ඇම්එ ඇස් ට්හ්එ ර්එෆ්එර්එන්ට්?",
        "meaning": "සංඥාකය සහ යොමු වස්තුව එකම දෙයක්ද?"
      },
      {
        "text": "No; the signifier is the form, while the referent is what it points to.",
        "reading": "න්ඔ; ට්හ්එ ස්ඉග්න්ඉෆ්ඉඑර් ඉස් ට්හ්එ ෆ්ඔර්ම්, ව්හ්ඉල්එ ට්හ්එ ර්එෆ්එර්එන්ට් ඉස් ව්හ්ඇට් ඉට් ප්ඔඉන්ට්ස් ට්ඔ.",
        "meaning": "නැහැ. සංඥාකය ආකාරය වන අතර යොමු වස්තුව එය පෙන්වන දෙයයි."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "The term has no stable referent outside its context. A precise definition distinguishes the concept from its examples. The debate is partly epistemic and partly ontological. The taxonomy is useful, but its categories overlap.",
      "reading": "ත්එ ට්එර්ම් හ්ඇස් න්ඔ ස්ට්ඇබ්ල්එ ර්එෆ්එර්එන්ට් ඔඅට්ස්ඉඩ්එ ඉට්ස් ක්ඔන්ට්එක්ස්ට්. ඇ ප්ර්එක්ඉස්එ ඩ්එෆ්ඉන්ඉෂන් ඩ්ඉස්ට්ඉන්ග්අඉෂ්එස් ත්එ ක්ඔන්ක්එප්ට් ෆ්ර්ඔම් ඉට්ස් එක්ස්ඇම්ප්ල්එස්. ත්එ ඩ්එබ්ඇට්එ ඉස් ප්ඇර්ට්ල්යි එප්ඉස්ට්එම්ඉක් ඇන්ඩ් ප්ඇර්ට්ල්යි ඔන්ට්ඔල්ඔග්ඉක්ඇල්. ත්එ ට්ඇක්ස්ඔන්ඔම්යි ඉස් අස්එෆ්අල්, බ්අට් ඉට්ස් ක්ඇට්එග්ඔර්ඉඑස් ඔව්එර්ල්ඇප්.",
      "options": [
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "එම පදයට සන්දර්භයෙන් පිටත ස්ථාවර යොමු වස්තුවක් නැත. නිවැරදි නිර්වචනයක් සංකල්පය එහි උදාහරණවලින් වෙන් කරයි.",
        "එක් අර්ථකථනයක් පමණක් සැමවිටම නිවැරදිය."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which concept is central to this lesson?",
        "options": [
          "signifier",
          "referent",
          "signified"
        ],
        "answer": 1,
        "explanation": "referent je ključni pojam."
      },
      {
        "prompt": "Choose another relevant specialist term.",
        "options": [
          "taxonomy",
          "ontology",
          "epistemic"
        ],
        "answer": 2,
        "explanation": "epistemic je važan stručni izraz."
      },
      {
        "prompt": "සංකීර්ණ අදහසක් නිවැරදිව ඇගයීමට හොඳම ක්‍රමය කුමක්ද?",
        "options": [
          "Consider context, evidence and speaker intention",
          "Rely on the dictionary alone",
          "Ignore alternative interpretations"
        ],
        "answer": 0,
        "explanation": "සන්දර්භය, සාක්ෂි සහ අරමුණ එකට සලකා බලන්න."
      },
      {
        "prompt": "අවිනිශ්චිතතාව ප්‍රකාශ කළ යුත්තේ කෙසේද?",
        "options": [
          "Present an assumption as fact",
          "Qualify the claim precisely",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "නිශ්චිත සීමා දැක්වීම C2 මට්ටමේ වැදගත් කුසලතාවකි."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l12",
    "unit": "C2 · Legal interpretation and competing canons",
    "title": "C2 · 12 · Legal interpretation and competing canons",
    "objective": "Identify irony, tone and social relationships, then choose an appropriate response.",
    "vocabulary": [
      {
        "word": "precedent",
        "reading": "ප්ර්එක්එඩ්එන්ට්",
        "meaning": "පූර්වාදර්ශය",
        "example": "The precedent is persuasive but not binding in this jurisdiction.",
        "translation": "එම පූර්වාදර්ශය ඒත්තු ගන්වන සුළු වුවත් මෙහි බැඳී නොපවතී."
      },
      {
        "word": "jurisdiction",
        "reading": "ජ්අර්ඉස්ඩ්ඉක්ෂන්",
        "meaning": "අධිකරණ බල ප්‍රදේශය",
        "example": "A purposive reading considers the provision's legislative aim.",
        "translation": "අරමුණ පදනම් කරගත් කියවීම නීති වගන්තියේ අරමුණ සලකා බලයි."
      },
      {
        "word": "provision",
        "reading": "ප්ර්ඔව්ඉස්ඉඔන්",
        "meaning": "නීති වගන්තිය",
        "example": "The literal wording leaves a genuine ambiguity.",
        "translation": "වචනාර්ථය තුළ සැබෑ අර්ථ අපැහැදිලි බවක් ඉතිරි වේ."
      },
      {
        "word": "statutory",
        "reading": "ස්ට්ඇට්අට්ඔර්යි",
        "meaning": "ව්‍යවස්ථාපිත",
        "example": "The court must explain why one interpretive canon prevails.",
        "translation": "එක් අර්ථකථන නියමයක් ප්‍රමුඛ වන්නේ ඇයිදැයි අධිකරණය පැහැදිලි කළ යුතුය."
      },
      {
        "word": "purposive",
        "reading": "ප්අර්ප්ඔස්ඉව්එ",
        "meaning": "අරමුණ පදනම් කරගත්",
        "example": "In නීතිමය අර්ථකථනය, the term “purposive” helps define the focus of the analysis.",
        "translation": "මෙම නීතිමය අර්ථකථනය තුළ “purposive” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "literalist",
        "reading": "ල්ඉට්එර්ඇල්ඉස්ට්",
        "meaning": "වචනාර්ථයට සීමා වූ",
        "example": "Without a clear explanation of “literalist”, a reader may misunderstand the argument.",
        "translation": "“literalist” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "ambiguity",
        "reading": "ඇම්බ්ඉග්අඉට්යි",
        "meaning": "අර්ථ අපැහැදිලි බව",
        "example": "The example shows how “ambiguity” changes interpretation in the context of නීතිමය අර්ථකථනය.",
        "translation": "මෙම උදාහරණය නීතිමය අර්ථකථනය සන්දර්භය තුළ “ambiguity” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "jurisprudence",
        "reading": "ජ්අර්ඉස්ප්ර්අඩ්එන්ක්එ",
        "meaning": "නීති න්‍යාය",
        "example": "The researcher identified “jurisprudence” as an important element when comparing different positions.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “jurisprudence” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Distinguish meaning, intention and evidence. In expert discourse, qualify claims carefully, connect competing perspectives and adapt register to the audience.",
    "examples": [
      {
        "text": "The precedent is persuasive but not binding in this jurisdiction.",
        "reading": "ත්එ ප්ර්එක්එඩ්එන්ට් ඉස් ප්එර්ස්අඇස්ඉව්එ බ්අට් න්ඔට් බ්ඉන්ඩ්ඉන්ග් ඉන් ත්ඉස් ජ්අර්ඉස්ඩ්ඉක්ෂන්.",
        "meaning": "එම පූර්වාදර්ශය ඒත්තු ගන්වන සුළු වුවත් මෙහි බැඳී නොපවතී."
      },
      {
        "text": "A purposive reading considers the provision's legislative aim.",
        "reading": "ඇ ප්අර්ප්ඔස්ඉව්එ ර්එඇඩ්ඉන්ග් ක්ඔන්ස්ඉඩ්එර්ස් ත්එ ප්ර්ඔව්ඉස්ඉඔන්'ස් ල්එග්ඉස්ල්ඇට්ඉව්එ ඇඉම්.",
        "meaning": "අරමුණ පදනම් කරගත් කියවීම නීති වගන්තියේ අරමුණ සලකා බලයි."
      },
      {
        "text": "The literal wording leaves a genuine ambiguity.",
        "reading": "ත්එ ල්ඉට්එර්ඇල් ව්ඔර්ඩ්ඉන්ග් ල්එඇව්එස් ඇ ග්එන්අඉන්එ ඇම්බ්ඉග්අඉට්යි.",
        "meaning": "වචනාර්ථය තුළ සැබෑ අර්ථ අපැහැදිලි බවක් ඉතිරි වේ."
      },
      {
        "text": "The court must explain why one interpretive canon prevails.",
        "reading": "ත්එ ක්ඔඅර්ට් ම්අස්ට් එක්ස්ප්ල්ඇඉන් ව්හ්යි ඔන්එ ඉන්ට්එර්ප්ර්එට්ඉව්එ ක්ඇන්ඔන් ප්ර්එව්ඇඉල්ස්.",
        "meaning": "එක් අර්ථකථන නියමයක් ප්‍රමුඛ වන්නේ ඇයිදැයි අධිකරණය පැහැදිලි කළ යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Should the clause be read literally?",
        "reading": "ස්හ්ඔඅල්ඩ් ට්හ්එ ක්ල්ඇඅස්එ බ්එ ර්එඇඩ් ල්ඉට්එර්ඇල්ල්ය්?",
        "meaning": "වගන්තිය වචනාර්ථයෙන්ම අර්ථකථනය කළ යුතුද?"
      },
      {
        "text": "Its wording is clear, but the statutory purpose also matters.",
        "reading": "ඉට්ස් ව්ඔර්ඩ්ඉන්ග් ඉස් ක්ල්එඇර්, බ්අට් ට්හ්එ ස්ට්ඇට්අට්ඔර්ය් ප්අර්ප්ඔස්එ ඇල්ස්ඔ ම්ඇට්ට්එර්ස්.",
        "meaning": "වචන පැහැදිලි වුවත් නීතියේ අරමුණද වැදගත්ය."
      },
      {
        "text": "Which interpretation prevails?",
        "reading": "ව්හ්ඉක්හ් ඉන්ට්එර්ප්ර්එට්ඇට්ඉඔන් ප්ර්එව්ඇඉල්ස්?",
        "meaning": "ප්‍රමුඛ වන්නේ කුමන අර්ථකථනයද?"
      },
      {
        "text": "The court weighs precedent, jurisdiction and legislative purpose.",
        "reading": "ට්හ්එ ක්ඔඅර්ට් ව්එඉග්හ්ස් ප්ර්එක්එඩ්එන්ට්, ජ්අර්ඉස්ඩ්ඉක්ට්ඉඔන් ඇන්ඩ් ල්එග්ඉස්ල්ඇට්ඉව්එ ප්අර්ප්ඔස්එ.",
        "meaning": "අධිකරණය පූර්වාදර්ශය, බලප්‍රදේශය සහ නීති සම්පාදන අරමුණ සලකා බලයි."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "The precedent is persuasive but not binding in this jurisdiction. A purposive reading considers the provision's legislative aim. The literal wording leaves a genuine ambiguity. The court must explain why one interpretive canon prevails.",
      "reading": "ත්එ ප්ර්එක්එඩ්එන්ට් ඉස් ප්එර්ස්අඇස්ඉව්එ බ්අට් න්ඔට් බ්ඉන්ඩ්ඉන්ග් ඉන් ත්ඉස් ජ්අර්ඉස්ඩ්ඉක්ෂන්. ඇ ප්අර්ප්ඔස්ඉව්එ ර්එඇඩ්ඉන්ග් ක්ඔන්ස්ඉඩ්එර්ස් ත්එ ප්ර්ඔව්ඉස්ඉඔන්'ස් ල්එග්ඉස්ල්ඇට්ඉව්එ ඇඉම්. ත්එ ල්ඉට්එර්ඇල් ව්ඔර්ඩ්ඉන්ග් ල්එඇව්එස් ඇ ග්එන්අඉන්එ ඇම්බ්ඉග්අඉට්යි. ත්එ ක්ඔඅර්ට් ම්අස්ට් එක්ස්ප්ල්ඇඉන් ව්හ්යි ඔන්එ ඉන්ට්එර්ප්ර්එට්ඉව්එ ක්ඇන්ඔන් ප්ර්එව්ඇඉල්ස්.",
      "options": [
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "එක් අර්ථකථනයක් පමණක් සැමවිටම නිවැරදිය.",
        "එම පූර්වාදර්ශය ඒත්තු ගන්වන සුළු වුවත් මෙහි බැඳී නොපවතී. අරමුණ පදනම් කරගත් කියවීම නීති වගන්තියේ අරමුණ සලකා බලයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which concept is central to this lesson?",
        "options": [
          "jurisdiction",
          "provision",
          "precedent"
        ],
        "answer": 2,
        "explanation": "precedent je ključni pojam."
      },
      {
        "prompt": "Choose another relevant specialist term.",
        "options": [
          "purposive",
          "statutory",
          "literalist"
        ],
        "answer": 0,
        "explanation": "purposive je važan stručni izraz."
      },
      {
        "prompt": "සංකීර්ණ අදහසක් නිවැරදිව ඇගයීමට හොඳම ක්‍රමය කුමක්ද?",
        "options": [
          "Rely on the dictionary alone",
          "Consider context, evidence and speaker intention",
          "Ignore alternative interpretations"
        ],
        "answer": 1,
        "explanation": "සන්දර්භය, සාක්ෂි සහ අරමුණ එකට සලකා බලන්න."
      },
      {
        "prompt": "අවිනිශ්චිතතාව ප්‍රකාශ කළ යුත්තේ කෙසේද?",
        "options": [
          "Present an assumption as fact",
          "Omit unknown information",
          "Qualify the claim precisely"
        ],
        "answer": 2,
        "explanation": "නිශ්චිත සීමා දැක්වීම C2 මට්ටමේ වැදගත් කුසලතාවකි."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l13",
    "unit": "C2 · Diplomatic protocol and strategic ambiguity",
    "title": "C2 · 13 · Diplomatic protocol and strategic ambiguity",
    "objective": "Analyse differences among dialects, social language patterns and the standard language.",
    "vocabulary": [
      {
        "word": "communiqué",
        "reading": "ක්ඔම්ම්අන්ඉක්අé",
        "meaning": "නිල නිවේදනය",
        "example": "The communiqué preserves room for further negotiation.",
        "translation": "නිල නිවේදනය තවදුරටත් සාකච්ඡා කිරීමට ඉඩ තබයි."
      },
      {
        "word": "protocol",
        "reading": "ප්ර්ඔට්ඔක්ඔල්",
        "meaning": "රාජ්‍යතාන්ත්‍රික ක්‍රමවේදය",
        "example": "Strategic ambiguity can prevent a premature breakdown.",
        "translation": "උපායමාර්ගික අපැහැදිලි බව අකාලයේ සාකච්ඡා බිඳවැටීම වළක්වා ගත හැකිය."
      },
      {
        "word": "envoy",
        "reading": "එන්ව්ඔයි",
        "meaning": "විශේෂ නියෝජිතයා",
        "example": "The envoy used a backchannel to clarify the undertaking.",
        "translation": "විධිමත් බැඳීම පැහැදිලි කිරීමට නියෝජිතයා නිල නොවන මාර්ගයක් භාවිත කළේය."
      },
      {
        "word": "bilateral",
        "reading": "බ්ඉල්ඇට්එර්ඇල්",
        "meaning": "ද්විපාර්ශ්වික",
        "example": "Ratification remains subject to domestic procedures.",
        "translation": "අනුමත කිරීම තවමත් දේශීය ක්‍රියාපටිපාටිවලට යටත් වේ."
      },
      {
        "word": "ratification",
        "reading": "ර්ඇට්ඉෆ්ඉක්ඇෂන්",
        "meaning": "අනුමත කිරීම",
        "example": "In රාජ්‍යතාන්ත්‍රික ක්‍රියාපටිපාටිය, the term “ratification” helps define the focus of the analysis.",
        "translation": "මෙම රාජ්‍යතාන්ත්‍රික ක්‍රියාපටිපාටිය තුළ “ratification” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "undertaking",
        "reading": "අන්ඩ්එර්ට්ඇක්ඉන්ග්",
        "meaning": "විධිමත් බැඳීම",
        "example": "Without a clear explanation of “undertaking”, a reader may misunderstand the argument.",
        "translation": "“undertaking” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "ambiguity",
        "reading": "ඇම්බ්ඉග්අඉට්යි",
        "meaning": "අර්ථ අපැහැදිලි බව",
        "example": "The example shows how “ambiguity” changes interpretation in the context of රාජ්‍යතාන්ත්‍රික ක්‍රියාපටිපාටිය.",
        "translation": "මෙම උදාහරණය රාජ්‍යතාන්ත්‍රික ක්‍රියාපටිපාටිය සන්දර්භය තුළ “ambiguity” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "backchannel",
        "reading": "බ්ඇක්ක්ච්ඇන්න්එල්",
        "meaning": "නිල නොවන සන්නිවේදන මාර්ගය",
        "example": "The researcher identified “backchannel” as an important element when comparing different positions.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “backchannel” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Distinguish meaning, intention and evidence. In expert discourse, qualify claims carefully, connect competing perspectives and adapt register to the audience.",
    "examples": [
      {
        "text": "The communiqué preserves room for further negotiation.",
        "reading": "ත්එ ක්ඔම්ම්අන්ඉක්අé ප්ර්එස්එර්ව්එස් ර්ඔඔම් ෆ්ඔර් ෆ්අර්ත්එර් න්එග්ඔට්ඉඇෂන්.",
        "meaning": "නිල නිවේදනය තවදුරටත් සාකච්ඡා කිරීමට ඉඩ තබයි."
      },
      {
        "text": "Strategic ambiguity can prevent a premature breakdown.",
        "reading": "ස්ට්ර්ඇට්එග්ඉක් ඇම්බ්ඉග්අඉට්යි ක්ඇන් ප්ර්එව්එන්ට් ඇ ප්ර්එම්ඇට්අර්එ බ්ර්එඇක්ඩ්ඔව්න්.",
        "meaning": "උපායමාර්ගික අපැහැදිලි බව අකාලයේ සාකච්ඡා බිඳවැටීම වළක්වා ගත හැකිය."
      },
      {
        "text": "The envoy used a backchannel to clarify the undertaking.",
        "reading": "ත්එ එන්ව්ඔයි අස්එඩ් ඇ බ්ඇක්ක්ච්ඇන්න්එල් ට්ඔ ක්ල්ඇර්ඉෆ්යි ත්එ අන්ඩ්එර්ට්ඇක්ඉන්ග්.",
        "meaning": "විධිමත් බැඳීම පැහැදිලි කිරීමට නියෝජිතයා නිල නොවන මාර්ගයක් භාවිත කළේය."
      },
      {
        "text": "Ratification remains subject to domestic procedures.",
        "reading": "ර්ඇට්ඉෆ්ඉක්ඇෂන් ර්එම්ඇඉන්ස් ස්අබ්ජ්එක්ට් ට්ඔ ඩ්ඔම්එස්ට්ඉක් ප්ර්ඔක්එඩ්අර්එස්.",
        "meaning": "අනුමත කිරීම තවමත් දේශීය ක්‍රියාපටිපාටිවලට යටත් වේ."
      }
    ],
    "dialogue": [
      {
        "text": "Why is the communiqué deliberately noncommittal?",
        "reading": "ව්හ්ය් ඉස් ට්හ්එ ක්ඔම්ම්අන්ඉක්අ ඩ්එල්ඉබ්එර්ඇට්එල්ය් න්ඔන්ක්ඔම්ම්ඉට්ට්ඇල්?",
        "meaning": "නිවේදනය හිතාමතාම නිශ්චිත නොවන ලෙස ලියා ඇත්තේ ඇයි?"
      },
      {
        "text": "The parties have not agreed on the wording of the undertaking.",
        "reading": "ට්හ්එ ප්ඇර්ට්ඉඑස් හ්ඇව්එ න්ඔට් ඇග්ර්එඑඩ් ඔන් ට්හ්එ ව්ඔර්ඩ්ඉන්ග් ඔෆ් ට්හ්එ අන්ඩ්එර්ට්ඇක්ඉන්ග්.",
        "meaning": "පාර්ශ්වයන් බැඳීමේ වචන පිළිබඳ එකඟ වී නැත."
      },
      {
        "text": "Was the issue discussed through a backchannel?",
        "reading": "ව්ඇස් ට්හ්එ ඉස්ස්අඑ ඩ්ඉස්ක්අස්ස්එඩ් ට්හ්ර්ඔඅග්හ් ඇ බ්ඇක්ක්ක්හ්ඇන්න්එල්?",
        "meaning": "මෙම කරුණ නිල නොවන මාර්ගයකින් සාකච්ඡා කළාද?"
      },
      {
        "text": "Yes, before the envoy presented the bilateral draft for ratification.",
        "reading": "ය්එස්, බ්එෆ්ඔර්එ ට්හ්එ එන්ව්ඔය් ප්ර්එස්එන්ට්එඩ් ට්හ්එ බ්ඉල්ඇට්එර්ඇල් ඩ්ර්ඇෆ්ට් ෆ්ඔර් ර්ඇට්ඉෆ්ඉක්ඇට්ඉඔන්.",
        "meaning": "ඔව්. නියෝජිතයා ද්විපාර්ශ්වික කෙටුම්පත අනුමැතියට ඉදිරිපත් කිරීමට පෙරය."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "The communiqué preserves room for further negotiation. Strategic ambiguity can prevent a premature breakdown. The envoy used a backchannel to clarify the undertaking. Ratification remains subject to domestic procedures.",
      "reading": "ත්එ ක්ඔම්ම්අන්ඉක්අé ප්ර්එස්එර්ව්එස් ර්ඔඔම් ෆ්ඔර් ෆ්අර්ත්එර් න්එග්ඔට්ඉඇෂන්. ස්ට්ර්ඇට්එග්ඉක් ඇම්බ්ඉග්අඉට්යි ක්ඇන් ප්ර්එව්එන්ට් ඇ ප්ර්එම්ඇට්අර්එ බ්ර්එඇක්ඩ්ඔව්න්. ත්එ එන්ව්ඔයි අස්එඩ් ඇ බ්ඇක්ක්ච්ඇන්න්එල් ට්ඔ ක්ල්ඇර්ඉෆ්යි ත්එ අන්ඩ්එර්ට්ඇක්ඉන්ග්. ර්ඇට්ඉෆ්ඉක්ඇෂන් ර්එම්ඇඉන්ස් ස්අබ්ජ්එක්ට් ට්ඔ ඩ්ඔම්එස්ට්ඉක් ප්ර්ඔක්එඩ්අර්එස්.",
      "options": [
        "නිල නිවේදනය තවදුරටත් සාකච්ඡා කිරීමට ඉඩ තබයි. උපායමාර්ගික අපැහැදිලි බව අකාලයේ සාකච්ඡා බිඳවැටීම වළක්වා ගත හැකිය.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "එක් අර්ථකථනයක් පමණක් සැමවිටම නිවැරදිය."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which concept is central to this lesson?",
        "options": [
          "communiqué",
          "protocol",
          "envoy"
        ],
        "answer": 0,
        "explanation": "communiqué je ključni pojam."
      },
      {
        "prompt": "Choose another relevant specialist term.",
        "options": [
          "bilateral",
          "ratification",
          "undertaking"
        ],
        "answer": 1,
        "explanation": "ratification je važan stručni izraz."
      },
      {
        "prompt": "සංකීර්ණ අදහසක් නිවැරදිව ඇගයීමට හොඳම ක්‍රමය කුමක්ද?",
        "options": [
          "Rely on the dictionary alone",
          "Ignore alternative interpretations",
          "Consider context, evidence and speaker intention"
        ],
        "answer": 2,
        "explanation": "සන්දර්භය, සාක්ෂි සහ අරමුණ එකට සලකා බලන්න."
      },
      {
        "prompt": "අවිනිශ්චිතතාව ප්‍රකාශ කළ යුත්තේ කෙසේද?",
        "options": [
          "Qualify the claim precisely",
          "Present an assumption as fact",
          "Omit unknown information"
        ],
        "answer": 0,
        "explanation": "නිශ්චිත සීමා දැක්වීම C2 මට්ටමේ වැදගත් කුසලතාවකි."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l14",
    "unit": "C2 · Academic synthesis across conflicting evidence",
    "title": "C2 · 14 · Academic synthesis across conflicting evidence",
    "objective": "Present a complex idea persuasively using rhetorical framing and counterarguments.",
    "vocabulary": [
      {
        "word": "triangulation",
        "reading": "ට්ර්ඉඇන්ග්අල්ඇෂන්",
        "meaning": "බහු මූලාශ්‍ර සාක්ෂි සැසඳීම",
        "example": "Triangulation reduces reliance on a single method.",
        "translation": "බහු මූලාශ්‍ර සාක්ෂි සැසඳීම එක් ක්‍රමයක් මත පමණක් රඳා සිටීම අඩු කරයි."
      },
      {
        "word": "meta-analysis",
        "reading": "ම්එට්ඇ-ඇන්ඇල්යිස්ඉස්",
        "meaning": "අධ්‍යයන එකතුවක විශ්ලේෂණය",
        "example": "The meta-analysis reports substantial heterogeneity.",
        "translation": "අධ්‍යයන එකතුවේ විශ්ලේෂණය සැලකිය යුතු විෂමතාවක් වාර්තා කරයි."
      },
      {
        "word": "heterogeneity",
        "reading": "හ්එට්එර්ඔග්එන්එඉට්යි",
        "meaning": "විෂමතාව",
        "example": "The conclusion remains robust under alternative specifications.",
        "translation": "විකල්ප විශ්ලේෂණ ආකෘති යටතේද නිගමනය ශක්තිමත්ව පවතී."
      },
      {
        "word": "confounding",
        "reading": "ක්ඔන්ෆ්ඔඅන්ඩ්ඉන්ග්",
        "meaning": "ව්‍යාකූල බලපෑම",
        "example": "The synthesis should preserve disagreements rather than conceal them.",
        "translation": "සංශ්ලේෂණය එකඟ නොවීම් සඟවා නොගෙන ඒවා රැකගත යුතුය."
      },
      {
        "word": "robustness",
        "reading": "ර්ඔබ්අස්ට්න්එස්ස්",
        "meaning": "ශක්තිමත් බව",
        "example": "In පර්යේෂණ සංශ්ලේෂණය, the term “robustness” helps define the focus of the analysis.",
        "translation": "මෙම පර්යේෂණ සංශ්ලේෂණය තුළ “robustness” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "replicability",
        "reading": "ර්එප්ල්ඉක්ඇබ්ඉල්ඉට්යි",
        "meaning": "නැවත ලබාගත හැකි බව",
        "example": "Without a clear explanation of “replicability”, a reader may misunderstand the argument.",
        "translation": "“replicability” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "synthesis",
        "reading": "ස්යින්ත්එස්ඉස්",
        "meaning": "සංශ්ලේෂණය",
        "example": "The example shows how “synthesis” changes interpretation in the context of පර්යේෂණ සංශ්ලේෂණය.",
        "translation": "මෙම උදාහරණය පර්යේෂණ සංශ්ලේෂණය සන්දර්භය තුළ “synthesis” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "limitation",
        "reading": "ල්ඉම්ඉට්ඇෂන්",
        "meaning": "සීමාව",
        "example": "The researcher identified “limitation” as an important element when comparing different positions.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “limitation” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Distinguish meaning, intention and evidence. In expert discourse, qualify claims carefully, connect competing perspectives and adapt register to the audience.",
    "examples": [
      {
        "text": "Triangulation reduces reliance on a single method.",
        "reading": "ට්ර්ඉඇන්ග්අල්ඇෂන් ර්එඩ්අක්එස් ර්එල්ඉඇන්ක්එ ඔන් ඇ ස්ඉන්ග්ල්එ ම්එත්ඔඩ්.",
        "meaning": "බහු මූලාශ්‍ර සාක්ෂි සැසඳීම එක් ක්‍රමයක් මත පමණක් රඳා සිටීම අඩු කරයි."
      },
      {
        "text": "The meta-analysis reports substantial heterogeneity.",
        "reading": "ත්එ ම්එට්ඇ-ඇන්ඇල්යිස්ඉස් ර්එප්ඔර්ට්ස් ස්අබ්ස්ට්ඇන්ට්ඉඇල් හ්එට්එර්ඔග්එන්එඉට්යි.",
        "meaning": "අධ්‍යයන එකතුවේ විශ්ලේෂණය සැලකිය යුතු විෂමතාවක් වාර්තා කරයි."
      },
      {
        "text": "The conclusion remains robust under alternative specifications.",
        "reading": "ත්එ ක්ඔන්ක්ල්අස්ඉඔන් ර්එම්ඇඉන්ස් ර්ඔබ්අස්ට් අන්ඩ්එර් ඇල්ට්එර්න්ඇට්ඉව්එ ස්ප්එක්ඉෆ්ඉක්ඇෂන්ස්.",
        "meaning": "විකල්ප විශ්ලේෂණ ආකෘති යටතේද නිගමනය ශක්තිමත්ව පවතී."
      },
      {
        "text": "The synthesis should preserve disagreements rather than conceal them.",
        "reading": "ත්එ ස්යින්ත්එස්ඉස් ෂ්ඔඅල්ඩ් ප්ර්එස්එර්ව්එ ඩ්ඉස්ඇග්ර්එඑම්එන්ට්ස් ර්ඇත්එර් ත්ඇන් ක්ඔන්ක්එඇල් ත්එම්.",
        "meaning": "සංශ්ලේෂණය එකඟ නොවීම් සඟවා නොගෙන ඒවා රැකගත යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Do the studies support the same conclusion?",
        "reading": "ඩ්ඔ ට්හ්එ ස්ට්අඩ්ඉඑස් ස්අප්ප්ඔර්ට් ට්හ්එ ස්ඇම්එ ක්ඔන්ක්ල්අස්ඉඔන්?",
        "meaning": "අධ්‍යයන සියල්ල එකම නිගමනයට සහාය දක්වනවාද?"
      },
      {
        "text": "Not entirely; their methods and samples are heterogeneous.",
        "reading": "න්ඔට් එන්ට්ඉර්එල්ය්; ට්හ්එඉර් ම්එට්හ්ඔඩ්ස් ඇන්ඩ් ස්ඇම්ප්ල්එස් ඇර්එ හ්එට්එර්ඔග්එන්එඔඅස්.",
        "meaning": "සම්පූර්ණයෙන්ම නැහැ. ක්‍රම සහ නියැදි විවිධය."
      },
      {
        "text": "What does triangulation add?",
        "reading": "ව්හ්ඇට් ඩ්ඔඑස් ට්ර්ඉඇන්ග්අල්ඇට්ඉඔන් ඇඩ්ඩ්?",
        "meaning": "බහු මූලාශ්‍ර සැසඳීමෙන් ලැබෙන්නේ කුමක්ද?"
      },
      {
        "text": "It tests whether the finding persists across independent methods.",
        "reading": "ඉට් ට්එස්ට්ස් ව්හ්එට්හ්එර් ට්හ්එ ෆ්ඉන්ඩ්ඉන්ග් ප්එර්ස්ඉස්ට්ස් ඇක්ර්ඔස්ස් ඉන්ඩ්එප්එන්ඩ්එන්ට් ම්එට්හ්ඔඩ්ස්.",
        "meaning": "ස්වාධීන ක්‍රම හරහා සොයාගැනීම පවතිනවාද යන්න පරීක්ෂා කරයි."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Triangulation reduces reliance on a single method. The meta-analysis reports substantial heterogeneity. The conclusion remains robust under alternative specifications. The synthesis should preserve disagreements rather than conceal them.",
      "reading": "ට්ර්ඉඇන්ග්අල්ඇෂන් ර්එඩ්අක්එස් ර්එල්ඉඇන්ක්එ ඔන් ඇ ස්ඉන්ග්ල්එ ම්එත්ඔඩ්. ත්එ ම්එට්ඇ-ඇන්ඇල්යිස්ඉස් ර්එප්ඔර්ට්ස් ස්අබ්ස්ට්ඇන්ට්ඉඇල් හ්එට්එර්ඔග්එන්එඉට්යි. ත්එ ක්ඔන්ක්ල්අස්ඉඔන් ර්එම්ඇඉන්ස් ර්ඔබ්අස්ට් අන්ඩ්එර් ඇල්ට්එර්න්ඇට්ඉව්එ ස්ප්එක්ඉෆ්ඉක්ඇෂන්ස්. ත්එ ස්යින්ත්එස්ඉස් ෂ්ඔඅල්ඩ් ප්ර්එස්එර්ව්එ ඩ්ඉස්ඇග්ර්එඑම්එන්ට්ස් ර්ඇත්එර් ත්ඇන් ක්ඔන්ක්එඇල් ත්එම්.",
      "options": [
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "බහු මූලාශ්‍ර සාක්ෂි සැසඳීම එක් ක්‍රමයක් මත පමණක් රඳා සිටීම අඩු කරයි. අධ්‍යයන එකතුවේ විශ්ලේෂණය සැලකිය යුතු විෂමතාවක් වාර්තා කරයි.",
        "එක් අර්ථකථනයක් පමණක් සැමවිටම නිවැරදිය."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which concept is central to this lesson?",
        "options": [
          "meta-analysis",
          "triangulation",
          "heterogeneity"
        ],
        "answer": 1,
        "explanation": "triangulation je ključni pojam."
      },
      {
        "prompt": "Choose another relevant specialist term.",
        "options": [
          "confounding",
          "replicability",
          "robustness"
        ],
        "answer": 2,
        "explanation": "robustness je važan stručni izraz."
      },
      {
        "prompt": "සංකීර්ණ අදහසක් නිවැරදිව ඇගයීමට හොඳම ක්‍රමය කුමක්ද?",
        "options": [
          "Consider context, evidence and speaker intention",
          "Rely on the dictionary alone",
          "Ignore alternative interpretations"
        ],
        "answer": 0,
        "explanation": "සන්දර්භය, සාක්ෂි සහ අරමුණ එකට සලකා බලන්න."
      },
      {
        "prompt": "අවිනිශ්චිතතාව ප්‍රකාශ කළ යුත්තේ කෙසේද?",
        "options": [
          "Present an assumption as fact",
          "Qualify the claim precisely",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "නිශ්චිත සීමා දැක්වීම C2 මට්ටමේ වැදගත් කුසලතාවකි."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l15",
    "unit": "C2 · Cognitive bias and argument evaluation",
    "title": "C2 · 15 · Cognitive bias and argument evaluation",
    "objective": "Distinguish subtle differences in the meaning and use of near-synonyms precisely.",
    "vocabulary": [
      {
        "word": "anchoring",
        "reading": "ඇන්ච්ඔර්ඉන්ග්",
        "meaning": "මුල් අගයකට බැඳීම",
        "example": "Anchoring can distort later estimates.",
        "translation": "මුල් අගයකට බැඳීම පසුකාලීන ඇස්තමේන්තු විකෘති කළ හැකිය."
      },
      {
        "word": "availability",
        "reading": "ඇව්ඇඉල්ඇබ්ඉල්ඉට්යි",
        "meaning": "මතකයට පහසුවෙන් පැමිණීම",
        "example": "Availability bias makes vivid examples seem more common.",
        "translation": "මතකයට පහසුවෙන් පැමිණීමේ පක්ෂපාතීත්වය කැපී පෙනෙන උදාහරණ නිතර සිදුවන ලෙස පෙන්වයි."
      },
      {
        "word": "confirmation bias",
        "reading": "ක්ඔන්ෆ්ඉර්ම්ඇෂන් බ්ඉඇස්",
        "meaning": "තම මතය තහවුරු කරන දේ සෙවීම",
        "example": "A sound evaluation compares the claim with the base rate.",
        "translation": "හොඳ ඇගයීමක් ප්‍රකාශය මූලික අනුපාතය සමඟ සසඳයි."
      },
      {
        "word": "heuristic",
        "reading": "හ්එඅර්ඉස්ට්ඉක්",
        "meaning": "සරල තීරණ නියමය",
        "example": "Confidence should be calibrated to the quality of evidence.",
        "translation": "විශ්වාස මට්ටම සාක්ෂිවල ගුණාත්මකභාවයට ගැළපිය යුතුය."
      },
      {
        "word": "base rate",
        "reading": "බ්ඇස්එ ර්ඇට්එ",
        "meaning": "මූලික සිදුවීම් අනුපාතය",
        "example": "In තර්ක ඇගයීම, the term “base rate” helps define the focus of the analysis.",
        "translation": "මෙම තර්ක ඇගයීම තුළ “base rate” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "salience",
        "reading": "ස්ඇල්ඉඑන්ක්එ",
        "meaning": "විශේෂ අවධානයට ලක්වීම",
        "example": "Without a clear explanation of “salience”, a reader may misunderstand the argument.",
        "translation": "“salience” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "fallacy",
        "reading": "ෆ්ඇල්ල්ඇක්යි",
        "meaning": "තර්ක දෝෂය",
        "example": "The example shows how “fallacy” changes interpretation in the context of තර්ක ඇගයීම.",
        "translation": "මෙම උදාහරණය තර්ක ඇගයීම සන්දර්භය තුළ “fallacy” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "calibration",
        "reading": "ක්ඇල්ඉබ්ර්ඇෂන්",
        "meaning": "ඇස්තමේන්තු නිරවද්‍යතාව",
        "example": "The researcher identified “calibration” as an important element when comparing different positions.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “calibration” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Distinguish meaning, intention and evidence. In expert discourse, qualify claims carefully, connect competing perspectives and adapt register to the audience.",
    "examples": [
      {
        "text": "Anchoring can distort later estimates.",
        "reading": "ඇන්ච්ඔර්ඉන්ග් ක්ඇන් ඩ්ඉස්ට්ඔර්ට් ල්ඇට්එර් එස්ට්ඉම්ඇට්එස්.",
        "meaning": "මුල් අගයකට බැඳීම පසුකාලීන ඇස්තමේන්තු විකෘති කළ හැකිය."
      },
      {
        "text": "Availability bias makes vivid examples seem more common.",
        "reading": "ඇව්ඇඉල්ඇබ්ඉල්ඉට්යි බ්ඉඇස් ම්ඇක්එස් ව්ඉව්ඉඩ් එක්ස්ඇම්ප්ල්එස් ස්එඑම් ම්ඔර්එ ක්ඔම්ම්ඔන්.",
        "meaning": "මතකයට පහසුවෙන් පැමිණීමේ පක්ෂපාතීත්වය කැපී පෙනෙන උදාහරණ නිතර සිදුවන ලෙස පෙන්වයි."
      },
      {
        "text": "A sound evaluation compares the claim with the base rate.",
        "reading": "ඇ ස්ඔඅන්ඩ් එව්ඇල්අඇෂන් ක්ඔම්ප්ඇර්එස් ත්එ ක්ල්ඇඉම් ව්ඉත් ත්එ බ්ඇස්එ ර්ඇට්එ.",
        "meaning": "හොඳ ඇගයීමක් ප්‍රකාශය මූලික අනුපාතය සමඟ සසඳයි."
      },
      {
        "text": "Confidence should be calibrated to the quality of evidence.",
        "reading": "ක්ඔන්ෆ්ඉඩ්එන්ක්එ ෂ්ඔඅල්ඩ් බ්එ ක්ඇල්ඉබ්ර්ඇට්එඩ් ට්ඔ ත්එ ක්අඇල්ඉට්යි ඔෆ් එව්ඉඩ්එන්ක්එ.",
        "meaning": "විශ්වාස මට්ටම සාක්ෂිවල ගුණාත්මකභාවයට ගැළපිය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Why does the first estimate influence the panel?",
        "reading": "ව්හ්ය් ඩ්ඔඑස් ට්හ්එ ෆ්ඉර්ස්ට් එස්ට්ඉම්ඇට්එ ඉන්ෆ්ල්අඑන්ක්එ ට්හ්එ ප්ඇන්එල්?",
        "meaning": "පළමු ඇස්තමේන්තුව කමිටුවට බලපාන්නේ ඇයි?"
      },
      {
        "text": "Anchoring makes later figures cluster around the initial number.",
        "reading": "ඇන්ක්හ්ඔර්ඉන්ග් ම්ඇක්එස් ල්ඇට්එර් ෆ්ඉග්අර්එස් ක්ල්අස්ට්එර් ඇර්ඔඅන්ඩ් ට්හ්එ ඉන්ඉට්ඉඇල් න්අම්බ්එර්.",
        "meaning": "මුල් අගයට බැඳීම නිසා පසුව ලැබෙන අගයන් එයට ආසන්නව පවතී."
      },
      {
        "text": "How should the reviewers respond?",
        "reading": "හ්ඔව් ස්හ්ඔඅල්ඩ් ට්හ්එ ර්එව්ඉඑව්එර්ස් ර්එස්ප්ඔන්ඩ්?",
        "meaning": "සමාලෝචකයන් ප්‍රතිචාර දැක්විය යුත්තේ කෙසේද?"
      },
      {
        "text": "Compare the estimate with the base rate and recalibrate confidence.",
        "reading": "ක්ඔම්ප්ඇර්එ ට්හ්එ එස්ට්ඉම්ඇට්එ ව්ඉට්හ් ට්හ්එ බ්ඇස්එ ර්ඇට්එ ඇන්ඩ් ර්එක්ඇල්ඉබ්ර්ඇට්එ ක්ඔන්ෆ්ඉඩ්එන්ක්එ.",
        "meaning": "ඇස්තමේන්තුව මූලික අනුපාතය සමඟ සසඳා විශ්වාස මට්ටම නැවත සකස් කළ යුතුය."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Anchoring can distort later estimates. Availability bias makes vivid examples seem more common. A sound evaluation compares the claim with the base rate. Confidence should be calibrated to the quality of evidence.",
      "reading": "ඇන්ච්ඔර්ඉන්ග් ක්ඇන් ඩ්ඉස්ට්ඔර්ට් ල්ඇට්එර් එස්ට්ඉම්ඇට්එස්. ඇව්ඇඉල්ඇබ්ඉල්ඉට්යි බ්ඉඇස් ම්ඇක්එස් ව්ඉව්ඉඩ් එක්ස්ඇම්ප්ල්එස් ස්එඑම් ම්ඔර්එ ක්ඔම්ම්ඔන්. ඇ ස්ඔඅන්ඩ් එව්ඇල්අඇෂන් ක්ඔම්ප්ඇර්එස් ත්එ ක්ල්ඇඉම් ව්ඉත් ත්එ බ්ඇස්එ ර්ඇට්එ. ක්ඔන්ෆ්ඉඩ්එන්ක්එ ෂ්ඔඅල්ඩ් බ්එ ක්ඇල්ඉබ්ර්ඇට්එඩ් ට්ඔ ත්එ ක්අඇල්ඉට්යි ඔෆ් එව්ඉඩ්එන්ක්එ.",
      "options": [
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "එක් අර්ථකථනයක් පමණක් සැමවිටම නිවැරදිය.",
        "මුල් අගයකට බැඳීම පසුකාලීන ඇස්තමේන්තු විකෘති කළ හැකිය. මතකයට පහසුවෙන් පැමිණීමේ පක්ෂපාතීත්වය කැපී පෙනෙන උදාහරණ නිතර සිදුවන ලෙස පෙන්වයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which concept is central to this lesson?",
        "options": [
          "availability",
          "confirmation bias",
          "anchoring"
        ],
        "answer": 2,
        "explanation": "anchoring je ključni pojam."
      },
      {
        "prompt": "Choose another relevant specialist term.",
        "options": [
          "base rate",
          "heuristic",
          "salience"
        ],
        "answer": 0,
        "explanation": "base rate je važan stručni izraz."
      },
      {
        "prompt": "සංකීර්ණ අදහසක් නිවැරදිව ඇගයීමට හොඳම ක්‍රමය කුමක්ද?",
        "options": [
          "Rely on the dictionary alone",
          "Consider context, evidence and speaker intention",
          "Ignore alternative interpretations"
        ],
        "answer": 1,
        "explanation": "සන්දර්භය, සාක්ෂි සහ අරමුණ එකට සලකා බලන්න."
      },
      {
        "prompt": "අවිනිශ්චිතතාව ප්‍රකාශ කළ යුත්තේ කෙසේද?",
        "options": [
          "Present an assumption as fact",
          "Omit unknown information",
          "Qualify the claim precisely"
        ],
        "answer": 2,
        "explanation": "නිශ්චිත සීමා දැක්වීම C2 මට්ටමේ වැදගත් කුසලතාවකි."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l16",
    "unit": "C2 · Semantic change and historical linguistics",
    "title": "C2 · 16 · Semantic change and historical linguistics",
    "objective": "Identify allusions and intertextual connections between literary works.",
    "vocabulary": [
      {
        "word": "semantic shift",
        "reading": "ස්එම්ඇන්ට්ඉක් ෂ්ඉෆ්ට්",
        "meaning": "අර්ථමය වෙනස්වීම",
        "example": "The word underwent a semantic shift over several centuries.",
        "translation": "එම වචනය සියවස් කිහිපයක් තුළ අර්ථමය වෙනස්වීමකට ලක් විය."
      },
      {
        "word": "pejoration",
        "reading": "ප්එජ්ඔර්ඇෂන්",
        "meaning": "අර්ථය පහත් වීම",
        "example": "Etymology explains origin, not necessarily present-day meaning.",
        "translation": "වචන මූල ඉතිහාසය මූලාරම්භය පැහැදිලි කළත් වර්තමාන අර්ථය අනිවාර්යයෙන් නොපෙන්වයි."
      },
      {
        "word": "amelioration",
        "reading": "ඇම්එල්ඉඔර්ඇෂන්",
        "meaning": "අර්ථය උසස් වීම",
        "example": "Borrowing often reflects sustained cultural contact.",
        "translation": "වචන ණයට ගැනීම දිගුකාලීන සංස්කෘතික සම්බන්ධතා පිළිබිඹු කරයි."
      },
      {
        "word": "etymology",
        "reading": "එට්යිම්ඔල්ඔග්යි",
        "meaning": "වචන මූල ඉතිහාසය",
        "example": "A calque reproduces the structure of a foreign expression.",
        "translation": "වචනානුකරණ පරිවර්තනයක් විදේශීය ප්‍රකාශයක ව්‍යුහය නැවත නිර්මාණය කරයි."
      },
      {
        "word": "borrowing",
        "reading": "බ්ඔර්ර්ඔව්ඉන්ග්",
        "meaning": "වචන ණයට ගැනීම",
        "example": "In ඓතිහාසික භාෂා විද්‍යාව, the term “borrowing” helps define the focus of the analysis.",
        "translation": "මෙම ඓතිහාසික භාෂා විද්‍යාව තුළ “borrowing” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "calque",
        "reading": "ක්ඇල්ක්අඑ",
        "meaning": "වචනානුකරණ පරිවර්තනය",
        "example": "Without a clear explanation of “calque”, a reader may misunderstand the argument.",
        "translation": "“calque” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "archaism",
        "reading": "ඇර්ච්ඇඉස්ම්",
        "meaning": "පැරණි වචන භාවිතය",
        "example": "The example shows how “archaism” changes interpretation in the context of ඓතිහාසික භාෂා විද්‍යාව.",
        "translation": "මෙම උදාහරණය ඓතිහාසික භාෂා විද්‍යාව සන්දර්භය තුළ “archaism” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "neologism",
        "reading": "න්එඔල්ඔග්ඉස්ම්",
        "meaning": "නව වචනය",
        "example": "The researcher identified “neologism” as an important element when comparing different positions.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “neologism” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Distinguish meaning, intention and evidence. In expert discourse, qualify claims carefully, connect competing perspectives and adapt register to the audience.",
    "examples": [
      {
        "text": "The word underwent a semantic shift over several centuries.",
        "reading": "ත්එ ව්ඔර්ඩ් අන්ඩ්එර්ව්එන්ට් ඇ ස්එම්ඇන්ට්ඉක් ෂ්ඉෆ්ට් ඔව්එර් ස්එව්එර්ඇල් ක්එන්ට්අර්ඉඑස්.",
        "meaning": "එම වචනය සියවස් කිහිපයක් තුළ අර්ථමය වෙනස්වීමකට ලක් විය."
      },
      {
        "text": "Etymology explains origin, not necessarily present-day meaning.",
        "reading": "එට්යිම්ඔල්ඔග්යි එක්ස්ප්ල්ඇඉන්ස් ඔර්ඉග්ඉන්, න්ඔට් න්එක්එස්ස්ඇර්ඉල්යි ප්ර්එස්එන්ට්-ඩ්ඇයි ම්එඇන්ඉන්ග්.",
        "meaning": "වචන මූල ඉතිහාසය මූලාරම්භය පැහැදිලි කළත් වර්තමාන අර්ථය අනිවාර්යයෙන් නොපෙන්වයි."
      },
      {
        "text": "Borrowing often reflects sustained cultural contact.",
        "reading": "බ්ඔර්ර්ඔව්ඉන්ග් ඔෆ්ට්එන් ර්එෆ්ල්එක්ට්ස් ස්අස්ට්ඇඉන්එඩ් ක්අල්ට්අර්ඇල් ක්ඔන්ට්ඇක්ට්.",
        "meaning": "වචන ණයට ගැනීම දිගුකාලීන සංස්කෘතික සම්බන්ධතා පිළිබිඹු කරයි."
      },
      {
        "text": "A calque reproduces the structure of a foreign expression.",
        "reading": "ඇ ක්ඇල්ක්අඑ ර්එප්ර්ඔඩ්අක්එස් ත්එ ස්ට්ර්අක්ට්අර්එ ඔෆ් ඇ ෆ්ඔර්එඉග්න් එක්ස්ප්ර්එස්ස්ඉඔන්.",
        "meaning": "වචනානුකරණ පරිවර්තනයක් විදේශීය ප්‍රකාශයක ව්‍යුහය නැවත නිර්මාණය කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Did the word always carry this negative meaning?",
        "reading": "ඩ්ඉඩ් ට්හ්එ ව්ඔර්ඩ් ඇල්ව්ඇය්ස් ක්ඇර්ර්ය් ට්හ්ඉස් න්එග්ඇට්ඉව්එ ම්එඇන්ඉන්ග්?",
        "meaning": "මෙම වචනයට සැමවිටම තිබුණේ මෙම ඍණාත්මක අර්ථයද?"
      },
      {
        "text": "No; its semantic shift developed over time.",
        "reading": "න්ඔ; ඉට්ස් ස්එම්ඇන්ට්ඉක් ස්හ්ඉෆ්ට් ඩ්එව්එල්ඔප්එඩ් ඔව්එර් ට්ඉම්එ.",
        "meaning": "නැහැ. එහි අර්ථමය වෙනස්වීම කාලයත් සමඟ සිදු විය."
      },
      {
        "text": "Can etymology settle its current use?",
        "reading": "ක්ඇන් එට්ය්ම්ඔල්ඔග්ය් ස්එට්ට්ල්එ ඉට්ස් ක්අර්ර්එන්ට් අස්එ?",
        "meaning": "වචන මූල ඉතිහාසයෙන් වර්තමාන භාවිතය තීරණය කළ හැකිද?"
      },
      {
        "text": "No; present context matters more than an older origin.",
        "reading": "න්ඔ; ප්ර්එස්එන්ට් ක්ඔන්ට්එක්ස්ට් ම්ඇට්ට්එර්ස් ම්ඔර්එ ට්හ්ඇන් ඇන් ඔල්ඩ්එර් ඔර්ඉග්ඉන්.",
        "meaning": "නැහැ. පැරණි මූලාරම්භයට වඩා වර්තමාන සන්දර්භය වැදගත්ය."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "The word underwent a semantic shift over several centuries. Etymology explains origin, not necessarily present-day meaning. Borrowing often reflects sustained cultural contact. A calque reproduces the structure of a foreign expression.",
      "reading": "ත්එ ව්ඔර්ඩ් අන්ඩ්එර්ව්එන්ට් ඇ ස්එම්ඇන්ට්ඉක් ෂ්ඉෆ්ට් ඔව්එර් ස්එව්එර්ඇල් ක්එන්ට්අර්ඉඑස්. එට්යිම්ඔල්ඔග්යි එක්ස්ප්ල්ඇඉන්ස් ඔර්ඉග්ඉන්, න්ඔට් න්එක්එස්ස්ඇර්ඉල්යි ප්ර්එස්එන්ට්-ඩ්ඇයි ම්එඇන්ඉන්ග්. බ්ඔර්ර්ඔව්ඉන්ග් ඔෆ්ට්එන් ර්එෆ්ල්එක්ට්ස් ස්අස්ට්ඇඉන්එඩ් ක්අල්ට්අර්ඇල් ක්ඔන්ට්ඇක්ට්. ඇ ක්ඇල්ක්අඑ ර්එප්ර්ඔඩ්අක්එස් ත්එ ස්ට්ර්අක්ට්අර්එ ඔෆ් ඇ ෆ්ඔර්එඉග්න් එක්ස්ප්ර්එස්ස්ඉඔන්.",
      "options": [
        "එම වචනය සියවස් කිහිපයක් තුළ අර්ථමය වෙනස්වීමකට ලක් විය. වචන මූල ඉතිහාසය මූලාරම්භය පැහැදිලි කළත් වර්තමාන අර්ථය අනිවාර්යයෙන් නොපෙන්වයි.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "එක් අර්ථකථනයක් පමණක් සැමවිටම නිවැරදිය."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which concept is central to this lesson?",
        "options": [
          "semantic shift",
          "pejoration",
          "amelioration"
        ],
        "answer": 0,
        "explanation": "semantic shift je ključni pojam."
      },
      {
        "prompt": "Choose another relevant specialist term.",
        "options": [
          "etymology",
          "borrowing",
          "calque"
        ],
        "answer": 1,
        "explanation": "borrowing je važan stručni izraz."
      },
      {
        "prompt": "සංකීර්ණ අදහසක් නිවැරදිව ඇගයීමට හොඳම ක්‍රමය කුමක්ද?",
        "options": [
          "Rely on the dictionary alone",
          "Ignore alternative interpretations",
          "Consider context, evidence and speaker intention"
        ],
        "answer": 2,
        "explanation": "සන්දර්භය, සාක්ෂි සහ අරමුණ එකට සලකා බලන්න."
      },
      {
        "prompt": "අවිනිශ්චිතතාව ප්‍රකාශ කළ යුත්තේ කෙසේද?",
        "options": [
          "Qualify the claim precisely",
          "Present an assumption as fact",
          "Omit unknown information"
        ],
        "answer": 0,
        "explanation": "නිශ්චිත සීමා දැක්වීම C2 මට්ටමේ වැදගත් කුසලතාවකි."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l17",
    "unit": "C2 · Cross-cultural pragmatics and politeness systems",
    "title": "C2 · 17 · Cross-cultural pragmatics and politeness systems",
    "objective": "Examine manuscripts and alternative text versions, and justify editorial decisions.",
    "vocabulary": [
      {
        "word": "mitigation",
        "reading": "ම්ඉට්ඉග්ඇෂන්",
        "meaning": "ප්‍රකාශය මෘදු කිරීම",
        "example": "Mitigation reduces the force of a potentially face-threatening request.",
        "translation": "ගෞරවයට තර්ජනය කළ හැකි ඉල්ලීමක බලපෑම මෘදු කිරීම අඩු කරයි."
      },
      {
        "word": "deference",
        "reading": "ඩ්එෆ්එර්එන්ක්එ",
        "meaning": "ගෞරවයෙන් යටත්වීම",
        "example": "Politeness conventions differ without being arbitrary.",
        "translation": "ආචාරශීලීත්වයේ සම්ප්‍රදායන් වෙනස් වුවත් ඒවා අහඹු නොවේ."
      },
      {
        "word": "solidarity",
        "reading": "ස්ඔල්ඉඩ්ඇර්ඉට්යි",
        "meaning": "එක්සත්භාවය",
        "example": "Reciprocity shapes how offers and refusals are interpreted.",
        "translation": "අන්‍යෝන්‍යභාවය යෝජනා සහ ප්‍රතික්ෂේප කිරීම් අර්ථකථනය කරන ආකාරය හැඩගස්වයි."
      },
      {
        "word": "imposition",
        "reading": "ඉම්ප්ඔස්ඉෂන්",
        "meaning": "අනවශ්‍ය බලපෑම",
        "example": "The honorific signals social distance and respect.",
        "translation": "ගෞරව රූපය සමාජ දුරස්ථභාවය සහ ගෞරවය පෙන්වයි."
      },
      {
        "word": "reciprocity",
        "reading": "ර්එක්ඉප්ර්ඔක්ඉට්යි",
        "meaning": "අන්‍යෝන්‍යභාවය",
        "example": "In අන්තර්සංස්කෘතික සන්නිවේදනය, the term “reciprocity” helps define the focus of the analysis.",
        "translation": "මෙම අන්තර්සංස්කෘතික සන්නිවේදනය තුළ “reciprocity” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "honorific",
        "reading": "හ්ඔන්ඔර්ඉෆ්ඉක්",
        "meaning": "ගෞරව රූපය",
        "example": "Without a clear explanation of “honorific”, a reader may misunderstand the argument.",
        "translation": "“honorific” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "pragmatic",
        "reading": "ප්ර්ඇග්ම්ඇට්ඉක්",
        "meaning": "සන්දර්භීය භාවිතයට අදාළ",
        "example": "The example shows how “pragmatic” changes interpretation in the context of අන්තර්සංස්කෘතික සන්නිවේදනය.",
        "translation": "මෙම උදාහරණය අන්තර්සංස්කෘතික සන්නිවේදනය සන්දර්භය තුළ “pragmatic” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "face-threatening",
        "reading": "ෆ්ඇක්එ-ත්ර්එඇට්එන්ඉන්ග්",
        "meaning": "ගෞරවයට තර්ජනය කරන",
        "example": "The researcher identified “face-threatening” as an important element when comparing different positions.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “face-threatening” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Distinguish meaning, intention and evidence. In expert discourse, qualify claims carefully, connect competing perspectives and adapt register to the audience.",
    "examples": [
      {
        "text": "Mitigation reduces the force of a potentially face-threatening request.",
        "reading": "ම්ඉට්ඉග්ඇෂන් ර්එඩ්අක්එස් ත්එ ෆ්ඔර්ක්එ ඔෆ් ඇ ප්ඔට්එන්ට්ඉඇල්ල්යි ෆ්ඇක්එ-ත්ර්එඇට්එන්ඉන්ග් ර්එක්අඑස්ට්.",
        "meaning": "ගෞරවයට තර්ජනය කළ හැකි ඉල්ලීමක බලපෑම මෘදු කිරීම අඩු කරයි."
      },
      {
        "text": "Politeness conventions differ without being arbitrary.",
        "reading": "ප්ඔල්ඉට්එන්එස්ස් ක්ඔන්ව්එන්ෂන්ස් ඩ්ඉෆ්ෆ්එර් ව්ඉත්ඔඅට් බ්එඉන්ග් ඇර්බ්ඉට්ර්ඇර්යි.",
        "meaning": "ආචාරශීලීත්වයේ සම්ප්‍රදායන් වෙනස් වුවත් ඒවා අහඹු නොවේ."
      },
      {
        "text": "Reciprocity shapes how offers and refusals are interpreted.",
        "reading": "ර්එක්ඉප්ර්ඔක්ඉට්යි ෂ්ඇප්එස් හ්ඔව් ඔෆ්ෆ්එර්ස් ඇන්ඩ් ර්එෆ්අස්ඇල්ස් ඇර්එ ඉන්ට්එර්ප්ර්එට්එඩ්.",
        "meaning": "අන්‍යෝන්‍යභාවය යෝජනා සහ ප්‍රතික්ෂේප කිරීම් අර්ථකථනය කරන ආකාරය හැඩගස්වයි."
      },
      {
        "text": "The honorific signals social distance and respect.",
        "reading": "ත්එ හ්ඔන්ඔර්ඉෆ්ඉක් ස්ඉග්න්ඇල්ස් ස්ඔක්ඉඇල් ඩ්ඉස්ට්ඇන්ක්එ ඇන්ඩ් ර්එස්ප්එක්ට්.",
        "meaning": "ගෞරව රූපය සමාජ දුරස්ථභාවය සහ ගෞරවය පෙන්වයි."
      }
    ],
    "dialogue": [
      {
        "text": "Could you make the request less imposing?",
        "reading": "ක්ඔඅල්ඩ් ය්ඔඅ ම්ඇක්එ ට්හ්එ ර්එක්අඑස්ට් ල්එස්ස් ඉම්ප්ඔස්ඉන්ග්?",
        "meaning": "ඉල්ලීම බලපෑම්කාරී නොවන ලෙස මෘදු කළ හැකිද?"
      },
      {
        "text": "I can add mitigation and acknowledge the other person's time.",
        "reading": "ඉ ක්ඇන් ඇඩ්ඩ් ම්ඉට්ඉග්ඇට්ඉඔන් ඇන්ඩ් ඇක්ක්න්ඔව්ල්එඩ්ග්එ ට්හ්එ ඔට්හ්එර් ප්එර්ස්ඔන්'ස් ට්ඉම්එ.",
        "meaning": "අනෙක් පුද්ගලයාගේ කාලය පිළිගෙන මෘදු ප්‍රකාශයක් එක් කළ හැකිය."
      },
      {
        "text": "Would an honorific be appropriate?",
        "reading": "ව්ඔඅල්ඩ් ඇන් හ්ඔන්ඔර්ඉෆ්ඉක් බ්එ ඇප්ප්ර්ඔප්ර්ඉඇට්එ?",
        "meaning": "ගෞරව ආමන්ත්‍රණයක් සුදුසුද?"
      },
      {
        "text": "Yes, if it matches the relationship and local convention.",
        "reading": "ය්එස්, ඉෆ් ඉට් ම්ඇට්ක්හ්එස් ට්හ්එ ර්එල්ඇට්ඉඔන්ස්හ්ඉප් ඇන්ඩ් ල්ඔක්ඇල් ක්ඔන්ව්එන්ට්ඉඔන්.",
        "meaning": "එය සම්බන්ධතාවයට සහ ප්‍රදේශීය සම්ප්‍රදායට ගැළපේ නම් ඔව්."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "Mitigation reduces the force of a potentially face-threatening request. Politeness conventions differ without being arbitrary. Reciprocity shapes how offers and refusals are interpreted. The honorific signals social distance and respect.",
      "reading": "ම්ඉට්ඉග්ඇෂන් ර්එඩ්අක්එස් ත්එ ෆ්ඔර්ක්එ ඔෆ් ඇ ප්ඔට්එන්ට්ඉඇල්ල්යි ෆ්ඇක්එ-ත්ර්එඇට්එන්ඉන්ග් ර්එක්අඑස්ට්. ප්ඔල්ඉට්එන්එස්ස් ක්ඔන්ව්එන්ෂන්ස් ඩ්ඉෆ්ෆ්එර් ව්ඉත්ඔඅට් බ්එඉන්ග් ඇර්බ්ඉට්ර්ඇර්යි. ර්එක්ඉප්ර්ඔක්ඉට්යි ෂ්ඇප්එස් හ්ඔව් ඔෆ්ෆ්එර්ස් ඇන්ඩ් ර්එෆ්අස්ඇල්ස් ඇර්එ ඉන්ට්එර්ප්ර්එට්එඩ්. ත්එ හ්ඔන්ඔර්ඉෆ්ඉක් ස්ඉග්න්ඇල්ස් ස්ඔක්ඉඇල් ඩ්ඉස්ට්ඇන්ක්එ ඇන්ඩ් ර්එස්ප්එක්ට්.",
      "options": [
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "ගෞරවයට තර්ජනය කළ හැකි ඉල්ලීමක බලපෑම මෘදු කිරීම අඩු කරයි. ආචාරශීලීත්වයේ සම්ප්‍රදායන් වෙනස් වුවත් ඒවා අහඹු නොවේ.",
        "එක් අර්ථකථනයක් පමණක් සැමවිටම නිවැරදිය."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which concept is central to this lesson?",
        "options": [
          "deference",
          "mitigation",
          "solidarity"
        ],
        "answer": 1,
        "explanation": "mitigation je ključni pojam."
      },
      {
        "prompt": "Choose another relevant specialist term.",
        "options": [
          "imposition",
          "honorific",
          "reciprocity"
        ],
        "answer": 2,
        "explanation": "reciprocity je važan stručni izraz."
      },
      {
        "prompt": "සංකීර්ණ අදහසක් නිවැරදිව ඇගයීමට හොඳම ක්‍රමය කුමක්ද?",
        "options": [
          "Consider context, evidence and speaker intention",
          "Rely on the dictionary alone",
          "Ignore alternative interpretations"
        ],
        "answer": 0,
        "explanation": "සන්දර්භය, සාක්ෂි සහ අරමුණ එකට සලකා බලන්න."
      },
      {
        "prompt": "අවිනිශ්චිතතාව ප්‍රකාශ කළ යුත්තේ කෙසේද?",
        "options": [
          "Present an assumption as fact",
          "Qualify the claim precisely",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "නිශ්චිත සීමා දැක්වීම C2 මට්ටමේ වැදගත් කුසලතාවකි."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l18",
    "unit": "C2 · Ethical reasoning in emerging technologies",
    "title": "C2 · 18 · Ethical reasoning in emerging technologies",
    "objective": "Mediate conflictual discussions impartially while preserving the dignity of everyone involved.",
    "vocabulary": [
      {
        "word": "proportionality",
        "reading": "ප්ර්ඔප්ඔර්ෂන්ඇල්ඉට්යි",
        "meaning": "අනුපාතිකත්වය",
        "example": "The intervention must satisfy a proportionality test.",
        "translation": "මැදිහත්වීම අනුපාතිකත්ව පරීක්ෂණය සපුරාලිය යුතුය."
      },
      {
        "word": "precautionary",
        "reading": "ප්ර්එක්ඇඅෂන්ඇර්යි",
        "meaning": "පූර්ව ආරක්ෂාකාරී",
        "example": "Explainability alone does not guarantee accountability.",
        "translation": "පැහැදිලි කළ හැකි බව පමණක් වගවීම සහතික නොකරයි."
      },
      {
        "word": "explainability",
        "reading": "එක්ස්ප්ල්ඇඉන්ඇබ්ඉල්ඉට්යි",
        "meaning": "පැහැදිලි කළ හැකි බව",
        "example": "Affected people need a meaningful route to contest decisions.",
        "translation": "බලපෑමට ලක්වූ පුද්ගලයන්ට තීරණ අභියෝග කිරීමට සැබෑ මාර්ගයක් තිබිය යුතුය."
      },
      {
        "word": "contestability",
        "reading": "ක්ඔන්ට්එස්ට්ඇබ්ඉල්ඉට්යි",
        "meaning": "අභියෝග කළ හැකි බව",
        "example": "The precautionary approach should be balanced against potential benefits.",
        "translation": "පූර්ව ආරක්ෂාකාරී ප්‍රවේශය හැකි ප්‍රතිලාභ සමඟ සමබර කළ යුතුය."
      },
      {
        "word": "externality",
        "reading": "එක්ස්ට්එර්න්ඇල්ඉට්යි",
        "meaning": "බාහිර බලපෑම",
        "example": "In තාක්ෂණයේ සදාචාර ඇගයීම, the term “externality” helps define the focus of the analysis.",
        "translation": "මෙම තාක්ෂණයේ සදාචාර ඇගයීම තුළ “externality” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "accountability",
        "reading": "ඇක්ක්ඔඅන්ට්ඇබ්ඉල්ඉට්යි",
        "meaning": "වගවීම",
        "example": "Without a clear explanation of “accountability”, a reader may misunderstand the argument.",
        "translation": "“accountability” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "governance",
        "reading": "ග්ඔව්එර්න්ඇන්ක්එ",
        "meaning": "පාලන ක්‍රමවේදය",
        "example": "The example shows how “governance” changes interpretation in the context of තාක්ෂණයේ සදාචාර ඇගයීම.",
        "translation": "මෙම උදාහරණය තාක්ෂණයේ සදාචාර ඇගයීම සන්දර්භය තුළ “governance” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "redress",
        "reading": "ර්එඩ්ර්එස්ස්",
        "meaning": "ප්‍රතිකර්මය",
        "example": "The researcher identified “redress” as an important element when comparing different positions.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “redress” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Distinguish meaning, intention and evidence. In expert discourse, qualify claims carefully, connect competing perspectives and adapt register to the audience.",
    "examples": [
      {
        "text": "The intervention must satisfy a proportionality test.",
        "reading": "ත්එ ඉන්ට්එර්ව්එන්ෂන් ම්අස්ට් ස්ඇට්ඉස්ෆ්යි ඇ ප්ර්ඔප්ඔර්ෂන්ඇල්ඉට්යි ට්එස්ට්.",
        "meaning": "මැදිහත්වීම අනුපාතිකත්ව පරීක්ෂණය සපුරාලිය යුතුය."
      },
      {
        "text": "Explainability alone does not guarantee accountability.",
        "reading": "එක්ස්ප්ල්ඇඉන්ඇබ්ඉල්ඉට්යි ඇල්ඔන්එ ඩ්ඔඑස් න්ඔට් ග්අඇර්ඇන්ට්එඑ ඇක්ක්ඔඅන්ට්ඇබ්ඉල්ඉට්යි.",
        "meaning": "පැහැදිලි කළ හැකි බව පමණක් වගවීම සහතික නොකරයි."
      },
      {
        "text": "Affected people need a meaningful route to contest decisions.",
        "reading": "ඇෆ්ෆ්එක්ට්එඩ් ප්එඔප්ල්එ න්එඑඩ් ඇ ම්එඇන්ඉන්ග්ෆ්අල් ර්ඔඅට්එ ට්ඔ ක්ඔන්ට්එස්ට් ඩ්එක්ඉස්ඉඔන්ස්.",
        "meaning": "බලපෑමට ලක්වූ පුද්ගලයන්ට තීරණ අභියෝග කිරීමට සැබෑ මාර්ගයක් තිබිය යුතුය."
      },
      {
        "text": "The precautionary approach should be balanced against potential benefits.",
        "reading": "ත්එ ප්ර්එක්ඇඅෂන්ඇර්යි ඇප්ප්ර්ඔඇච් ෂ්ඔඅල්ඩ් බ්එ බ්ඇල්ඇන්ක්එඩ් ඇග්ඇඉන්ස්ට් ප්ඔට්එන්ට්ඉඇල් බ්එන්එෆ්ඉට්ස්.",
        "meaning": "පූර්ව ආරක්ෂාකාරී ප්‍රවේශය හැකි ප්‍රතිලාභ සමඟ සමබර කළ යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Is transparency sufficient to justify the system?",
        "reading": "ඉස් ට්ර්ඇන්ස්ප්ඇර්එන්ක්ය් ස්අෆ්ෆ්ඉක්ඉඑන්ට් ට්ඔ ජ්අස්ට්ඉෆ්ය් ට්හ්එ ස්ය්ස්ට්එම්?",
        "meaning": "පද්ධතිය සාධාරණීකරණය කිරීමට විනිවිදභාවය පමණක් ප්‍රමාණවත්ද?"
      },
      {
        "text": "No; proportionality and contestability are also required.",
        "reading": "න්ඔ; ප්ර්ඔප්ඔර්ට්ඉඔන්ඇල්ඉට්ය් ඇන්ඩ් ක්ඔන්ට්එස්ට්ඇබ්ඉල්ඉට්ය් ඇර්එ ඇල්ස්ඔ ර්එක්අඉර්එඩ්.",
        "meaning": "නැහැ. අනුපාතිකත්වය සහ අභියෝග කිරීමේ හැකියාවද අවශ්‍යයි."
      },
      {
        "text": "Who is responsible when harm occurs?",
        "reading": "ව්හ්ඔ ඉස් ර්එස්ප්ඔන්ස්ඉබ්ල්එ ව්හ්එන් හ්ඇර්ම් ඔක්ක්අර්ස්?",
        "meaning": "හානියක් සිදු වූ විට වගකිව යුත්තේ කවුද?"
      },
      {
        "text": "Governance must assign accountability and provide redress.",
        "reading": "ග්ඔව්එර්න්ඇන්ක්එ ම්අස්ට් ඇස්ස්ඉග්න් ඇක්ක්ඔඅන්ට්ඇබ්ඉල්ඉට්ය් ඇන්ඩ් ප්ර්ඔව්ඉඩ්එ ර්එඩ්ර්එස්ස්.",
        "meaning": "පාලන ක්‍රමය වගවීම නියම කර ප්‍රතිකර්මයක් ලබා දිය යුතුය."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "The intervention must satisfy a proportionality test. Explainability alone does not guarantee accountability. Affected people need a meaningful route to contest decisions. The precautionary approach should be balanced against potential benefits.",
      "reading": "ත්එ ඉන්ට්එර්ව්එන්ෂන් ම්අස්ට් ස්ඇට්ඉස්ෆ්යි ඇ ප්ර්ඔප්ඔර්ෂන්ඇල්ඉට්යි ට්එස්ට්. එක්ස්ප්ල්ඇඉන්ඇබ්ඉල්ඉට්යි ඇල්ඔන්එ ඩ්ඔඑස් න්ඔට් ග්අඇර්ඇන්ට්එඑ ඇක්ක්ඔඅන්ට්ඇබ්ඉල්ඉට්යි. ඇෆ්ෆ්එක්ට්එඩ් ප්එඔප්ල්එ න්එඑඩ් ඇ ම්එඇන්ඉන්ග්ෆ්අල් ර්ඔඅට්එ ට්ඔ ක්ඔන්ට්එස්ට් ඩ්එක්ඉස්ඉඔන්ස්. ත්එ ප්ර්එක්ඇඅෂන්ඇර්යි ඇප්ප්ර්ඔඇච් ෂ්ඔඅල්ඩ් බ්එ බ්ඇල්ඇන්ක්එඩ් ඇග්ඇඉන්ස්ට් ප්ඔට්එන්ට්ඉඇල් බ්එන්එෆ්ඉට්ස්.",
      "options": [
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "එක් අර්ථකථනයක් පමණක් සැමවිටම නිවැරදිය.",
        "මැදිහත්වීම අනුපාතිකත්ව පරීක්ෂණය සපුරාලිය යුතුය. පැහැදිලි කළ හැකි බව පමණක් වගවීම සහතික නොකරයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which concept is central to this lesson?",
        "options": [
          "precautionary",
          "explainability",
          "proportionality"
        ],
        "answer": 2,
        "explanation": "proportionality je ključni pojam."
      },
      {
        "prompt": "Choose another relevant specialist term.",
        "options": [
          "externality",
          "contestability",
          "accountability"
        ],
        "answer": 0,
        "explanation": "externality je važan stručni izraz."
      },
      {
        "prompt": "සංකීර්ණ අදහසක් නිවැරදිව ඇගයීමට හොඳම ක්‍රමය කුමක්ද?",
        "options": [
          "Rely on the dictionary alone",
          "Consider context, evidence and speaker intention",
          "Ignore alternative interpretations"
        ],
        "answer": 1,
        "explanation": "සන්දර්භය, සාක්ෂි සහ අරමුණ එකට සලකා බලන්න."
      },
      {
        "prompt": "අවිනිශ්චිතතාව ප්‍රකාශ කළ යුත්තේ කෙසේද?",
        "options": [
          "Present an assumption as fact",
          "Omit unknown information",
          "Qualify the claim precisely"
        ],
        "answer": 2,
        "explanation": "නිශ්චිත සීමා දැක්වීම C2 මට්ටමේ වැදගත් කුසලතාවකි."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l19",
    "unit": "C2 · Expert dialogue and integrated C2 performance",
    "title": "C2 · 19 · Expert dialogue and integrated C2 performance",
    "objective": "Translate meaning naturally while preserving the cultural context.",
    "vocabulary": [
      {
        "word": "dialectic",
        "reading": "ඩ්ඉඇල්එක්ට්ඉක්",
        "meaning": "විරුද්ධ අදහස් අතර විමර්ශනය",
        "example": "The dialectic exposes assumptions on both sides.",
        "translation": "විරුද්ධ අදහස් අතර විමර්ශනය දෙපාර්ශ්වයේම උපකල්පන හෙළි කරයි."
      },
      {
        "word": "synthesis",
        "reading": "ස්යින්ත්එස්ඉස්",
        "meaning": "සංශ්ලේෂණය",
        "example": "A strong synthesis preserves nuance while reaching a clear conclusion.",
        "translation": "හොඳ සංශ්ලේෂණයක් සූක්ෂ්ම වෙනස්කම් රැකගෙන පැහැදිලි නිගමනයකට පැමිණේ."
      },
      {
        "word": "qualification",
        "reading": "ක්අඇල්ඉෆ්ඉක්ඇෂන්",
        "meaning": "ප්‍රකාශයේ සීමාව දැක්වීම",
        "example": "The claim requires qualification because the evidence is mixed.",
        "translation": "සාක්ෂි මිශ්‍ර බැවින් එම ප්‍රකාශයේ සීමාවන් දැක්විය යුතුය."
      },
      {
        "word": "concession",
        "reading": "ක්ඔන්ක්එස්ස්ඉඔන්",
        "meaning": "විරුද්ධ කරුණක් පිළිගැනීම",
        "example": "The rebuttal addresses the strongest version of the opposing argument.",
        "translation": "ප්‍රතිතර්කය විරුද්ධ තර්කයේ ශක්තිමත්ම ආකාරයට පිළිතුරු දෙයි."
      },
      {
        "word": "rebuttal",
        "reading": "ර්එබ්අට්ට්ඇල්",
        "meaning": "ප්‍රතිතර්කය නිෂ්ප්‍රභ කිරීම",
        "example": "In විශේෂඥ සාකච්ඡාව, the term “rebuttal” helps define the focus of the analysis.",
        "translation": "මෙම විශේෂඥ සාකච්ඡාව තුළ “rebuttal” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "cohesion",
        "reading": "ක්ඔහ්එස්ඉඔන්",
        "meaning": "වාක්‍ය සම්බන්ධතාව",
        "example": "Without a clear explanation of “cohesion”, a reader may misunderstand the argument.",
        "translation": "“cohesion” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "salience",
        "reading": "ස්ඇල්ඉඑන්ක්එ",
        "meaning": "ප්‍රමුඛත්වය",
        "example": "The example shows how “salience” changes interpretation in the context of විශේෂඥ සාකච්ඡාව.",
        "translation": "මෙම උදාහරණය විශේෂඥ සාකච්ඡාව සන්දර්භය තුළ “salience” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "nuance",
        "reading": "න්අඇන්ක්එ",
        "meaning": "සූක්ෂ්ම අර්ථ වෙනස",
        "example": "The researcher identified “nuance” as an important element when comparing different positions.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “nuance” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Distinguish meaning, intention and evidence. In expert discourse, qualify claims carefully, connect competing perspectives and adapt register to the audience.",
    "examples": [
      {
        "text": "The dialectic exposes assumptions on both sides.",
        "reading": "ත්එ ඩ්ඉඇල්එක්ට්ඉක් එක්ස්ප්ඔස්එස් ඇස්ස්අම්ප්ෂන්ස් ඔන් බ්ඔත් ස්ඉඩ්එස්.",
        "meaning": "විරුද්ධ අදහස් අතර විමර්ශනය දෙපාර්ශ්වයේම උපකල්පන හෙළි කරයි."
      },
      {
        "text": "A strong synthesis preserves nuance while reaching a clear conclusion.",
        "reading": "ඇ ස්ට්ර්ඔන්ග් ස්යින්ත්එස්ඉස් ප්ර්එස්එර්ව්එස් න්අඇන්ක්එ ව්හ්ඉල්එ ර්එඇච්ඉන්ග් ඇ ක්ල්එඇර් ක්ඔන්ක්ල්අස්ඉඔන්.",
        "meaning": "හොඳ සංශ්ලේෂණයක් සූක්ෂ්ම වෙනස්කම් රැකගෙන පැහැදිලි නිගමනයකට පැමිණේ."
      },
      {
        "text": "The claim requires qualification because the evidence is mixed.",
        "reading": "ත්එ ක්ල්ඇඉම් ර්එක්අඉර්එස් ක්අඇල්ඉෆ්ඉක්ඇෂන් බ්එක්ඇඅස්එ ත්එ එව්ඉඩ්එන්ක්එ ඉස් ම්ඉක්ස්එඩ්.",
        "meaning": "සාක්ෂි මිශ්‍ර බැවින් එම ප්‍රකාශයේ සීමාවන් දැක්විය යුතුය."
      },
      {
        "text": "The rebuttal addresses the strongest version of the opposing argument.",
        "reading": "ත්එ ර්එබ්අට්ට්ඇල් ඇඩ්ඩ්ර්එස්ස්එස් ත්එ ස්ට්ර්ඔන්ග්එස්ට් ව්එර්ස්ඉඔන් ඔෆ් ත්එ ඔප්ප්ඔස්ඉන්ග් ඇර්ග්අම්එන්ට්.",
        "meaning": "ප්‍රතිතර්කය විරුද්ධ තර්කයේ ශක්තිමත්ම ආකාරයට පිළිතුරු දෙයි."
      }
    ],
    "dialogue": [
      {
        "text": "Have you addressed the strongest opposing argument?",
        "reading": "හ්ඇව්එ ය්ඔඅ ඇඩ්ඩ්ර්එස්ස්එඩ් ට්හ්එ ස්ට්ර්ඔන්ග්එස්ට් ඔප්ප්ඔස්ඉන්ග් ඇර්ග්අම්එන්ට්?",
        "meaning": "ඔබ විරුද්ධ පාර්ශ්වයේ ශක්තිමත්ම තර්කයට පිළිතුරු දුන්නාද?"
      },
      {
        "text": "I have conceded its valid point before presenting the rebuttal.",
        "reading": "ඉ හ්ඇව්එ ක්ඔන්ක්එඩ්එඩ් ඉට්ස් ව්ඇල්ඉඩ් ප්ඔඉන්ට් බ්එෆ්ඔර්එ ප්ර්එස්එන්ට්ඉන්ග් ට්හ්එ ර්එබ්අට්ට්ඇල්.",
        "meaning": "ප්‍රතිතර්කය ඉදිරිපත් කිරීමට පෙර එහි සාධාරණ කරුණ පිළිගත්තා."
      },
      {
        "text": "Does the synthesis remove every disagreement?",
        "reading": "ඩ්ඔඑස් ට්හ්එ ස්ය්න්ට්හ්එස්ඉස් ර්එම්ඔව්එ එව්එර්ය් ඩ්ඉස්ඇග්ර්එඑම්එන්ට්?",
        "meaning": "සංශ්ලේෂණය සියලු එකඟ නොවීම් ඉවත් කරනවාද?"
      },
      {
        "text": "No; it preserves the nuance and clarifies the remaining difference.",
        "reading": "න්ඔ; ඉට් ප්ර්එස්එර්ව්එස් ට්හ්එ න්අඇන්ක්එ ඇන්ඩ් ක්ල්ඇර්ඉෆ්ඉඑස් ට්හ්එ ර්එම්ඇඉන්ඉන්ග් ඩ්ඉෆ්ෆ්එර්එන්ක්එ.",
        "meaning": "නැහැ. එය සූක්ෂ්ම වෙනස්කම් රැකගෙන ඉතිරි වෙනස පැහැදිලි කරයි."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "The dialectic exposes assumptions on both sides. A strong synthesis preserves nuance while reaching a clear conclusion. The claim requires qualification because the evidence is mixed. The rebuttal addresses the strongest version of the opposing argument.",
      "reading": "ත්එ ඩ්ඉඇල්එක්ට්ඉක් එක්ස්ප්ඔස්එස් ඇස්ස්අම්ප්ෂන්ස් ඔන් බ්ඔත් ස්ඉඩ්එස්. ඇ ස්ට්ර්ඔන්ග් ස්යින්ත්එස්ඉස් ප්ර්එස්එර්ව්එස් න්අඇන්ක්එ ව්හ්ඉල්එ ර්එඇච්ඉන්ග් ඇ ක්ල්එඇර් ක්ඔන්ක්ල්අස්ඉඔන්. ත්එ ක්ල්ඇඉම් ර්එක්අඉර්එස් ක්අඇල්ඉෆ්ඉක්ඇෂන් බ්එක්ඇඅස්එ ත්එ එව්ඉඩ්එන්ක්එ ඉස් ම්ඉක්ස්එඩ්. ත්එ ර්එබ්අට්ට්ඇල් ඇඩ්ඩ්ර්එස්ස්එස් ත්එ ස්ට්ර්ඔන්ග්එස්ට් ව්එර්ස්ඉඔන් ඔෆ් ත්එ ඔප්ප්ඔස්ඉන්ග් ඇර්ග්අම්එන්ට්.",
      "options": [
        "විරුද්ධ අදහස් අතර විමර්ශනය දෙපාර්ශ්වයේම උපකල්පන හෙළි කරයි. හොඳ සංශ්ලේෂණයක් සූක්ෂ්ම වෙනස්කම් රැකගෙන පැහැදිලි නිගමනයකට පැමිණේ.",
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "එක් අර්ථකථනයක් පමණක් සැමවිටම නිවැරදිය."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which concept is central to this lesson?",
        "options": [
          "dialectic",
          "synthesis",
          "qualification"
        ],
        "answer": 0,
        "explanation": "dialectic je ključni pojam."
      },
      {
        "prompt": "Choose another relevant specialist term.",
        "options": [
          "concession",
          "rebuttal",
          "cohesion"
        ],
        "answer": 1,
        "explanation": "rebuttal je važan stručni izraz."
      },
      {
        "prompt": "සංකීර්ණ අදහසක් නිවැරදිව ඇගයීමට හොඳම ක්‍රමය කුමක්ද?",
        "options": [
          "Rely on the dictionary alone",
          "Ignore alternative interpretations",
          "Consider context, evidence and speaker intention"
        ],
        "answer": 2,
        "explanation": "සන්දර්භය, සාක්ෂි සහ අරමුණ එකට සලකා බලන්න."
      },
      {
        "prompt": "අවිනිශ්චිතතාව ප්‍රකාශ කළ යුත්තේ කෙසේද?",
        "options": [
          "Qualify the claim precisely",
          "Present an assumption as fact",
          "Omit unknown information"
        ],
        "answer": 0,
        "explanation": "නිශ්චිත සීමා දැක්වීම C2 මට්ටමේ වැදගත් කුසලතාවකි."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l20",
    "unit": "C2 · C2 capstone: nuanced position under uncertainty",
    "title": "C2 · 20 · C2 capstone: nuanced position under uncertainty",
    "objective": "Connect different viewpoints and present a precise, coherent conclusion.",
    "vocabulary": [
      {
        "word": "contingent",
        "reading": "ක්ඔන්ට්ඉන්ග්එන්ට්",
        "meaning": "කොන්දේසි මත රඳා පවතින",
        "example": "The conclusion is provisional and contingent on further evidence.",
        "translation": "නිගමනය තාවකාලික වන අතර තවත් සාක්ෂි මත රඳා පවතී."
      },
      {
        "word": "provisional",
        "reading": "ප්ර්ඔව්ඉස්ඉඔන්ඇල්",
        "meaning": "තාවකාලික",
        "example": "Independent sources corroborate the central finding.",
        "translation": "ස්වාධීන මූලාශ්‍ර ප්‍රධාන සොයාගැනීම තහවුරු කරයි."
      },
      {
        "word": "qualified",
        "reading": "ක්අඇල්ඉෆ්ඉඑඩ්",
        "meaning": "සීමා දක්වා ඇති",
        "example": "A counterfactual comparison clarifies what the intervention changed.",
        "translation": "විකල්ප තත්ත්වයක් සමඟ සැසඳීමෙන් මැදිහත්වීම වෙනස් කළ දේ පැහැදිලි වේ."
      },
      {
        "word": "corroborate",
        "reading": "ක්ඔර්ර්ඔබ්ඔර්ඇට්එ",
        "meaning": "තවත් සාක්ෂිවලින් තහවුරු කිරීම",
        "example": "The final judgement acknowledges trade-offs without overstating certainty.",
        "translation": "අවසන් විනිශ්චය විශ්වාස මට්ටම අතිශයෝක්තියෙන් නොදක්වා තේරීම් අතර හුවමාරු පිළිගනී."
      },
      {
        "word": "counterfactual",
        "reading": "ක්ඔඅන්ට්එර්ෆ්ඇක්ට්අඇල්",
        "meaning": "සිදු නොවූ විකල්ප තත්ත්වය",
        "example": "In අවසාන ඇගයීම, the term “counterfactual” helps define the focus of the analysis.",
        "translation": "මෙම අවසාන ඇගයීම තුළ “counterfactual” යන පදය විශ්ලේෂණයේ අවධානය නිශ්චිත කරයි."
      },
      {
        "word": "trade-off",
        "reading": "ට්ර්ඇඩ්එ-ඔෆ්ෆ්",
        "meaning": "එකක් වෙනුවට අනෙකක් තෝරාගැනීම",
        "example": "Without a clear explanation of “trade-off”, a reader may misunderstand the argument.",
        "translation": "“trade-off” යන්න පැහැදිලි නොකළහොත් පාඨකයාට තර්කය වැරදි ලෙස තේරුම් ගත හැකිය."
      },
      {
        "word": "synthesis",
        "reading": "ස්යින්ත්එස්ඉස්",
        "meaning": "සංශ්ලේෂණය",
        "example": "The example shows how “synthesis” changes interpretation in the context of අවසාන ඇගයීම.",
        "translation": "මෙම උදාහරණය අවසාන ඇගයීම සන්දර්භය තුළ “synthesis” අර්ථකථනය වෙනස් කරන ආකාරය පෙන්වයි."
      },
      {
        "word": "judgement",
        "reading": "ජ්අඩ්ග්එම්එන්ට්",
        "meaning": "විචාරශීලී තීරණය",
        "example": "The researcher identified “judgement” as an important element when comparing different positions.",
        "translation": "විවිධ ස්ථාවර සසඳන විට “judgement” වැදගත් අංගයක් ලෙස පර්යේෂකයා හඳුනාගත්තේය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Distinguish meaning, intention and evidence. In expert discourse, qualify claims carefully, connect competing perspectives and adapt register to the audience.",
    "examples": [
      {
        "text": "The conclusion is provisional and contingent on further evidence.",
        "reading": "ත්එ ක්ඔන්ක්ල්අස්ඉඔන් ඉස් ප්ර්ඔව්ඉස්ඉඔන්ඇල් ඇන්ඩ් ක්ඔන්ට්ඉන්ග්එන්ට් ඔන් ෆ්අර්ත්එර් එව්ඉඩ්එන්ක්එ.",
        "meaning": "නිගමනය තාවකාලික වන අතර තවත් සාක්ෂි මත රඳා පවතී."
      },
      {
        "text": "Independent sources corroborate the central finding.",
        "reading": "ඉන්ඩ්එප්එන්ඩ්එන්ට් ස්ඔඅර්ක්එස් ක්ඔර්ර්ඔබ්ඔර්ඇට්එ ත්එ ක්එන්ට්ර්ඇල් ෆ්ඉන්ඩ්ඉන්ග්.",
        "meaning": "ස්වාධීන මූලාශ්‍ර ප්‍රධාන සොයාගැනීම තහවුරු කරයි."
      },
      {
        "text": "A counterfactual comparison clarifies what the intervention changed.",
        "reading": "ඇ ක්ඔඅන්ට්එර්ෆ්ඇක්ට්අඇල් ක්ඔම්ප්ඇර්ඉස්ඔන් ක්ල්ඇර්ඉෆ්ඉඑස් ව්හ්ඇට් ත්එ ඉන්ට්එර්ව්එන්ෂන් ච්ඇන්ග්එඩ්.",
        "meaning": "විකල්ප තත්ත්වයක් සමඟ සැසඳීමෙන් මැදිහත්වීම වෙනස් කළ දේ පැහැදිලි වේ."
      },
      {
        "text": "The final judgement acknowledges trade-offs without overstating certainty.",
        "reading": "ත්එ ෆ්ඉන්ඇල් ජ්අඩ්ග්එම්එන්ට් ඇක්ක්න්ඔව්ල්එඩ්ග්එස් ට්ර්ඇඩ්එ-ඔෆ්ෆ්ස් ව්ඉත්ඔඅට් ඔව්එර්ස්ට්ඇට්ඉන්ග් ක්එර්ට්ඇඉන්ට්යි.",
        "meaning": "අවසන් විනිශ්චය විශ්වාස මට්ටම අතිශයෝක්තියෙන් නොදක්වා තේරීම් අතර හුවමාරු පිළිගනී."
      }
    ],
    "dialogue": [
      {
        "text": "How certain is your conclusion?",
        "reading": "හ්ඔව් ක්එර්ට්ඇඉන් ඉස් ය්ඔඅර් ක්ඔන්ක්ල්අස්ඉඔන්?",
        "meaning": "ඔබේ නිගමනය පිළිබඳ කොපමණ විශ්වාසයක් තිබේද?"
      },
      {
        "text": "It is provisional and contingent on the next dataset.",
        "reading": "ඉට් ඉස් ප්ර්ඔව්ඉස්ඉඔන්ඇල් ඇන්ඩ් ක්ඔන්ට්ඉන්ග්එන්ට් ඔන් ට්හ්එ න්එක්ස්ට් ඩ්ඇට්ඇස්එට්.",
        "meaning": "එය තාවකාලික වන අතර ඊළඟ දත්ත කට්ටලය මත රඳා පවතී."
      },
      {
        "text": "What would strengthen the claim?",
        "reading": "ව්හ්ඇට් ව්ඔඅල්ඩ් ස්ට්ර්එන්ග්ට්හ්එන් ට්හ්එ ක්ල්ඇඉම්?",
        "meaning": "ප්‍රකාශය වඩා ශක්තිමත් කරන්නේ කුමක්ද?"
      },
      {
        "text": "Independent evidence could corroborate it, while a counterfactual tests the trade-off.",
        "reading": "ඉන්ඩ්එප්එන්ඩ්එන්ට් එව්ඉඩ්එන්ක්එ ක්ඔඅල්ඩ් ක්ඔර්ර්ඔබ්ඔර්ඇට්එ ඉට්, ව්හ්ඉල්එ ඇ ක්ඔඅන්ට්එර්ෆ්ඇක්ට්අඇල් ට්එස්ට්ස් ට්හ්එ ට්ර්ඇඩ්එ-ඔෆ්ෆ්.",
        "meaning": "ස්වාධීන සාක්ෂි එය තහවුරු කළ හැකි අතර විකල්ප තත්ත්ව විශ්ලේෂණය තේරීම් අතර හුවමාරුව පරීක්ෂා කරයි."
      }
    ],
    "listeningPractice": {
      "prompt": "සවන් දී වඩාත් නිවැරදි අර්ථකථනය තෝරන්න.",
      "audio": "The conclusion is provisional and contingent on further evidence. Independent sources corroborate the central finding. A counterfactual comparison clarifies what the intervention changed. The final judgement acknowledges trade-offs without overstating certainty.",
      "reading": "ත්එ ක්ඔන්ක්ල්අස්ඉඔන් ඉස් ප්ර්ඔව්ඉස්ඉඔන්ඇල් ඇන්ඩ් ක්ඔන්ට්ඉන්ග්එන්ට් ඔන් ෆ්අර්ත්එර් එව්ඉඩ්එන්ක්එ. ඉන්ඩ්එප්එන්ඩ්එන්ට් ස්ඔඅර්ක්එස් ක්ඔර්ර්ඔබ්ඔර්ඇට්එ ත්එ ක්එන්ට්ර්ඇල් ෆ්ඉන්ඩ්ඉන්ග්. ඇ ක්ඔඅන්ට්එර්ෆ්ඇක්ට්අඇල් ක්ඔම්ප්ඇර්ඉස්ඔන් ක්ල්ඇර්ඉෆ්ඉඑස් ව්හ්ඇට් ත්එ ඉන්ට්එර්ව්එන්ෂන් ච්ඇන්ග්එඩ්. ත්එ ෆ්ඉන්ඇල් ජ්අඩ්ග්එම්එන්ට් ඇක්ක්න්ඔව්ල්එඩ්ග්එස් ට්ර්ඇඩ්එ-ඔෆ්ෆ්ස් ව්ඉත්ඔඅට් ඔව්එර්ස්ට්ඇට්ඉන්ග් ක්එර්ට්ඇඉන්ට්යි.",
      "options": [
        "සන්දර්භය කිසිසේත් වැදගත් නොවේ.",
        "නිගමනය තාවකාලික වන අතර තවත් සාක්ෂි මත රඳා පවතී. ස්වාධීන මූලාශ්‍ර ප්‍රධාන සොයාගැනීම තහවුරු කරයි.",
        "එක් අර්ථකථනයක් පමණක් සැමවිටම නිවැරදිය."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which concept is central to this lesson?",
        "options": [
          "provisional",
          "contingent",
          "qualified"
        ],
        "answer": 1,
        "explanation": "contingent je ključni pojam."
      },
      {
        "prompt": "Choose another relevant specialist term.",
        "options": [
          "corroborate",
          "trade-off",
          "counterfactual"
        ],
        "answer": 2,
        "explanation": "counterfactual je važan stručni izraz."
      },
      {
        "prompt": "සංකීර්ණ අදහසක් නිවැරදිව ඇගයීමට හොඳම ක්‍රමය කුමක්ද?",
        "options": [
          "Consider context, evidence and speaker intention",
          "Rely on the dictionary alone",
          "Ignore alternative interpretations"
        ],
        "answer": 0,
        "explanation": "සන්දර්භය, සාක්ෂි සහ අරමුණ එකට සලකා බලන්න."
      },
      {
        "prompt": "අවිනිශ්චිතතාව ප්‍රකාශ කළ යුත්තේ කෙසේද?",
        "options": [
          "Present an assumption as fact",
          "Qualify the claim precisely",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "නිශ්චිත සීමා දැක්වීම C2 මට්ටමේ වැදගත් කුසලතාවකි."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l21",
    "unit": "C2 · Advanced corpus linguistics and concordance analysis",
    "title": "C2 · 21 · Advanced corpus linguistics and concordance analysis",
    "objective": "Evaluate linguistic patterns through corpora, concordances and sampling decisions.",
    "vocabulary": [
      {
        "word": "corpus",
        "reading": "කෝර්පස්",
        "meaning": "භාෂා දත්ත සමුදාය",
        "example": "The corpus spans several registers and genres.",
        "translation": "දත්ත සමුදාය විවිධ භාෂා රෙජිස්ටර් හා ප්‍රභේද ආවරණය කරයි."
      },
      {
        "word": "concordance",
        "reading": "කොන්කෝඩන්ස්",
        "meaning": "සන්දර්භයේ පද ලැයිස්තුව",
        "example": "A concordance places each token in context.",
        "translation": "සන්දර්භ ලැයිස්තුවක් එක් එක් පදය සන්දර්භය තුළ පෙන්වයි."
      },
      {
        "word": "A frequent collocation links an adjective with a particular noun.",
        "reading": "කොලකේෂන්",
        "meaning": "නිතර යෙදෙන සහපද භාවිතයක් විශේෂණයක් නිශ්චිත නාම පදයක් සමඟ සම්බන්ධ කරයි.",
        "example": "Frequency alone does not establish significance.",
        "translation": "සංඛ්‍යාතය පමණක් වැදගත්කම සනාථ නොකරයි."
      },
      {
        "word": "Frequency shows how often a unit occurs in the corpus.",
        "reading": "ෆ්‍රීක්වන්සි",
        "meaning": "සංඛ්‍යාතය මඟින් ඒකකයක් දත්ත සමුදායේ කොපමණ වාරයක් පෙනී සිටිනවාදැයි පෙන්වයි.",
        "example": "Results must be interpreted against the sampling frame.",
        "translation": "ප්‍රතිඵල නියැදි රාමුව අනුව අර්ථකථනය කළ යුතුය."
      },
      {
        "word": "sampling frame",
        "reading": "සැම්ප්ලිං ෆ්‍රේම්",
        "meaning": "නියැදි රාමුව",
        "example": "The sampling frame defines which units can enter the study.",
        "translation": "නියැදි රාමුව පර්යේෂණයට ඇතුළත් කළ හැකි ඒකක තීරණය කරයි."
      },
      {
        "word": "metadata",
        "reading": "මෙටාඩේටා",
        "meaning": "පාරදත්ත",
        "example": "The authors explain what they mean by “metadata”.",
        "translation": "කතුවරු “පාරදත්ත” යන සංකල්පයෙන් අදහස් කරන්නේ කුමක්දැයි පැහැදිලි කරති."
      },
      {
        "word": "annotation",
        "reading": "ඇනටේෂන්",
        "meaning": "සටහන් සලකුණු කිරීම",
        "example": "Understanding “annotation” helps readers interpret the findings.",
        "translation": "“සටහන් සලකුණු කිරීම” තේරුම් ගැනීම ප්‍රතිඵල අර්ථකථනයට උපකාරී වේ."
      },
      {
        "word": "representativeness",
        "reading": "රෙප්‍රසෙන්ටටිව්නස්",
        "meaning": "නියෝජනීය බව",
        "example": "The final report uses “representativeness” consistently.",
        "translation": "අවසාන වාර්තාවේ “නියෝජනීය බව” යන සංකල්පය එකම අර්ථයෙන් භාවිත කළ යුතුය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In expert discourse, distinguish data, interpretation and evaluation. Qualify claims according to evidence, signal perspective clearly and connect arguments without losing nuance.",
    "examples": [
      {
        "text": "The corpus spans several registers and genres.",
        "reading": "ද කෝර්පස් ස්පෑන්ස් සෙවරල් රෙජිස්ටර්ස් ඇන්ඩ් ෂොන්රස්.",
        "meaning": "දත්ත සමුදාය විවිධ භාෂා රෙජිස්ටර් හා ප්‍රභේද ආවරණය කරයි."
      },
      {
        "text": "A concordance places each token in context.",
        "reading": "අ කොන්කෝඩන්ස් ප්ලේසිස් ඊච් ටෝකන් ඉන් කොන්ටෙක්ස්ට්.",
        "meaning": "සන්දර්භ ලැයිස්තුවක් එක් එක් පදය සන්දර්භය තුළ පෙන්වයි."
      },
      {
        "text": "Frequency alone does not establish significance.",
        "reading": "ෆ්‍රීක්වන්සි අලෝන් ඩස් නොට් එස්ටැබ්ලිෂ් සිග්නිෆිකන්ස්.",
        "meaning": "සංඛ්‍යාතය පමණක් වැදගත්කම සනාථ නොකරයි."
      },
      {
        "text": "Results must be interpreted against the sampling frame.",
        "reading": "රිසල්ට්ස් මස්ට් බී ඉන්ටර්ප්‍රිටඩ් අගේන්ස්ට් ද සැම්ප්ලිං ෆ්‍රේම්.",
        "meaning": "ප්‍රතිඵල නියැදි රාමුව අනුව අර්ථකථනය කළ යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Is the corpus representative?",
        "reading": "ඉස් ද කෝර්පස් රෙප්‍රසෙන්ටටිව්?",
        "meaning": "දත්ත සමුදාය නියෝජනීයද?"
      },
      {
        "text": "That depends on the target population.",
        "reading": "දැට් ඩිපෙන්ඩ්ස් ඔන් ද ටාගට් පොප්‍යුලේෂන්.",
        "meaning": "එය ඉලක්ක ජනගහනය මත රඳා පවතී."
      },
      {
        "text": "Can we compare registers?",
        "reading": "කැන් වී කම්පෙයාර් රෙජිස්ටර්ස්?",
        "meaning": "අපට භාෂා රෙජිස්ටර් සසඳන්න පුළුවන්ද?"
      },
      {
        "text": "Yes, provided the metadata are controlled.",
        "reading": "යෙස්, ප්‍රොවයිඩඩ් ද මෙටාඩේටා ආර් කන්ට්‍රෝල්ඩ්.",
        "meaning": "ඔව්, පාරදත්ත පාලනය කර තිබේ නම්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and select the most precise interpretation.",
      "audio": "The corpus spans several registers and genres. A concordance places each token in context. Frequency alone does not establish significance. Results must be interpreted against the sampling frame.",
      "reading": "ද කෝර්පස් ස්පෑන්ස් සෙවරල් රෙජිස්ටර්ස් ඇන්ඩ් ෂොන්රස්. අ කොන්කෝඩන්ස් ප්ලේසිස් ඊච් ටෝකන් ඉන් කොන්ටෙක්ස්ට්. ෆ්‍රීක්වන්සි අලෝන් ඩස් නොට් එස්ටැබ්ලිෂ් සිග්නිෆිකන්ස්. රිසල්ට්ස් මස්ට් බී ඉන්ටර්ප්‍රිටඩ් අගේන්ස්ට් ද සැම්ප්ලිං ෆ්‍රේම්.",
      "options": [
        "Context and evidence are irrelevant.",
        "Only one interpretation is always possible.",
        "දත්ත සමුදාය විවිධ භාෂා රෙජිස්ටර් හා ප්‍රභේද ආවරණය කරයි. සන්දර්භ ලැයිස්තුවක් එක් එක් පදය සන්දර්භය තුළ පෙන්වයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which specialist term best describes this lesson's topic?",
        "options": [
          "frequency",
          "annotation",
          "corpus"
        ],
        "answer": 2,
        "explanation": "corpus is a key term in this topic."
      },
      {
        "prompt": "Choose a term that complements the central concept.",
        "options": [
          "metadata",
          "collocation",
          "representativeness"
        ],
        "answer": 0,
        "explanation": "metadata is an important related concept."
      },
      {
        "prompt": "What matters most when interpreting complex evidence?",
        "options": [
          "Ignore alternative explanations",
          "Consider context and limitations",
          "Present an assumption as fact"
        ],
        "answer": 1,
        "explanation": "Context and limitations prevent overclaiming."
      },
      {
        "prompt": "How should uncertainty be communicated?",
        "options": [
          "Hide the lack of evidence",
          "Remove all qualifications",
          "State the degree of certainty precisely"
        ],
        "answer": 2,
        "explanation": "Careful qualification makes an argument more reliable."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l22",
    "unit": "C2 · Discourse markers and information structure",
    "title": "C2 · 22 · Discourse markers and information structure",
    "objective": "Distinguish topic, focus and the pragmatic work of discourse markers.",
    "vocabulary": [
      {
        "word": "thematization",
        "reading": "තීමටයිසේෂන්",
        "meaning": "මාතෘකාව ඉදිරිපත් කිරීම",
        "example": "Nevertheless, the conclusion does not follow from the premise.",
        "translation": "කෙසේවෙතත්, නිගමනය පූර්වකල්පනයෙන් අනුගමනය නොවේ."
      },
      {
        "word": "focus",
        "reading": "ෆෝකස්",
        "meaning": "අවධානයේ කේන්ද්‍රය",
        "example": "That particular datum shifts the focus of the debate.",
        "translation": "එම දත්තය සාකච්ඡාවේ අවධානය වෙනස් කරයි."
      },
      {
        "word": "topicalization",
        "reading": "ටොපිකලයිසේෂන්",
        "meaning": "මාතෘකාකරණය",
        "example": "The marker links the utterance to the wider discourse.",
        "translation": "සලකුණ ප්‍රකාශය පුළුල් සංවාදයට සම්බන්ධ කරයි."
      },
      {
        "word": "rheme",
        "reading": "රීම්",
        "meaning": "නව තොරතුරු කොටස",
        "example": "The rheme adds new information about the established topic.",
        "translation": "රීමා කොටස දැනටමත් හඳුන්වා දුන් මාතෘකාව පිළිබඳ නව තොරතුරු එක් කරයි."
      },
      {
        "word": "cohesion",
        "reading": "කෝහීෂන්",
        "meaning": "පෙළ සම්බන්ධතාව",
        "example": "The analysis uses “cohesion” as a precise technical concept.",
        "translation": "විශ්ලේෂණයේදී “පෙළ සම්බන්ධතාව” යන සංකල්පය නිශ්චිත විෂයමය පදයක් ලෙස භාවිත කරයි."
      },
      {
        "word": "coherence",
        "reading": "කෝහිරන්ස්",
        "meaning": "අර්ථමය එකමුතුව",
        "example": "The authors explain what they mean by “coherence”.",
        "translation": "කතුවරු “අර්ථමය එකමුතුව” යන සංකල්පයෙන් අදහස් කරන්නේ කුමක්දැයි පැහැදිලි කරති."
      },
      {
        "word": "discourse marker",
        "reading": "ඩිස්කෝර්ස් මාකර්",
        "meaning": "සංවාද සලකුණ",
        "example": "Understanding “discourse marker” helps readers interpret the findings.",
        "translation": "“සංවාද සලකුණ” තේරුම් ගැනීම ප්‍රතිඵල අර්ථකථනයට උපකාරී වේ."
      },
      {
        "word": "presupposition",
        "reading": "ප්‍රීසප්පසිෂන්",
        "meaning": "පූර්ව උපකල්පනය",
        "example": "The final report uses “presupposition” consistently.",
        "translation": "අවසාන වාර්තාවේ “පූර්ව උපකල්පනය” යන සංකල්පය එකම අර්ථයෙන් භාවිත කළ යුතුය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In expert discourse, distinguish data, interpretation and evaluation. Qualify claims according to evidence, signal perspective clearly and connect arguments without losing nuance.",
    "examples": [
      {
        "text": "Nevertheless, the conclusion does not follow from the premise.",
        "reading": "නෙවර්දලස්, ද කන්ක්ලූෂන් ඩස් නොට් ෆොලෝ ෆ්‍රම් ද ප්‍රෙමිස්.",
        "meaning": "කෙසේවෙතත්, නිගමනය පූර්වකල්පනයෙන් අනුගමනය නොවේ."
      },
      {
        "text": "That particular datum shifts the focus of the debate.",
        "reading": "දැට් පර්ටිකියුලර් ඩේටම් ෂිෆ්ට්ස් ද ෆෝකස් ඔෆ් ද ඩිබේට්.",
        "meaning": "එම දත්තය සාකච්ඡාවේ අවධානය වෙනස් කරයි."
      },
      {
        "text": "The marker links the utterance to the wider discourse.",
        "reading": "ද මාකර් ලින්ක්ස් ද අටරන්ස් ටු ද වයිඩර් ඩිස්කෝර්ස්.",
        "meaning": "සලකුණ ප්‍රකාශය පුළුල් සංවාදයට සම්බන්ධ කරයි."
      },
      {
        "text": "The presupposition remains unspoken yet active.",
        "reading": "ද ප්‍රීසප්පසිෂන් රිමේන්ස් අන්ස්පෝකන් යෙට් ඇක්ටිව්.",
        "meaning": "පූර්ව උපකල්පනය නොකියා තිබුණත් ක්‍රියාත්මකව පවතී."
      }
    ],
    "dialogue": [
      {
        "text": "Why begin with “nevertheless”?",
        "reading": "වයි බිගින් විත් නෙවර්දලස්?",
        "meaning": "“කෙසේවෙතත්” යන්නෙන් ආරම්භ කරන්නේ ඇයි?"
      },
      {
        "text": "I want to signal a contrast.",
        "reading": "අයි වොන්ට් ටු සිග්නල් අ කොන්ට්‍රාස්ට්.",
        "meaning": "විරුද්ධතාව සලකුණු කිරීමටයි."
      },
      {
        "text": "What is in focus here?",
        "reading": "වොට් ඉස් ඉන් ෆෝකස් හියර්?",
        "meaning": "මෙහි අවධානයේ කේන්ද්‍රය කුමක්ද?"
      },
      {
        "text": "The new evidence, not the old assumption.",
        "reading": "ද නියු එවිඩන්ස්, නොට් ද ඕල්ඩ් අසම්ප්ෂන්.",
        "meaning": "පැරණි උපකල්පනය නොව නව සාක්ෂියයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and select the most precise interpretation.",
      "audio": "Nevertheless, the conclusion does not follow from the premise. That particular datum shifts the focus of the debate. The marker links the utterance to the wider discourse. The presupposition remains unspoken yet active.",
      "reading": "නෙවර්දලස්, ද කන්ක්ලූෂන් ඩස් නොට් ෆොලෝ ෆ්‍රම් ද ප්‍රෙමිස්. දැට් පර්ටිකියුලර් ඩේටම් ෂිෆ්ට්ස් ද ෆෝකස් ඔෆ් ද ඩිබේට්. ද මාකර් ලින්ක්ස් ද අටරන්ස් ටු ද වයිඩර් ඩිස්කෝර්ස්. ද ප්‍රීසප්පසිෂන් රිමේන්ස් අන්ස්පෝකන් යෙට් ඇක්ටිව්.",
      "options": [
        "කෙසේවෙතත්, නිගමනය පූර්වකල්පනයෙන් අනුගමනය නොවේ. එම දත්තය සාකච්ඡාවේ අවධානය වෙනස් කරයි.",
        "Context and evidence are irrelevant.",
        "Only one interpretation is always possible."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which specialist term best describes this lesson's topic?",
        "options": [
          "thematization",
          "rheme",
          "discourse marker"
        ],
        "answer": 0,
        "explanation": "thematization is a key term in this topic."
      },
      {
        "prompt": "Choose a term that complements the central concept.",
        "options": [
          "topicalization",
          "coherence",
          "presupposition"
        ],
        "answer": 1,
        "explanation": "coherence is an important related concept."
      },
      {
        "prompt": "What matters most when interpreting complex evidence?",
        "options": [
          "Ignore alternative explanations",
          "Present an assumption as fact",
          "Consider context and limitations"
        ],
        "answer": 2,
        "explanation": "Context and limitations prevent overclaiming."
      },
      {
        "prompt": "How should uncertainty be communicated?",
        "options": [
          "State the degree of certainty precisely",
          "Hide the lack of evidence",
          "Remove all qualifications"
        ],
        "answer": 0,
        "explanation": "Careful qualification makes an argument more reliable."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l23",
    "unit": "C2 · Advanced phonological variation and prosody",
    "title": "C2 · 23 · Advanced phonological variation and prosody",
    "objective": "Explain how stress, rhythm and intonation shape interpretation.",
    "vocabulary": [
      {
        "word": "Prosody includes rhythm, stress and intonation in speech.",
        "reading": "ප්‍රොසඩි",
        "meaning": "ප්‍රොසෝඩියාව කථනයේ රිද්මය, අවධාරණය සහ ස්වර නැගීම ඇතුළත් කරයි.",
        "example": "Intonation can signal reservation without explicit wording.",
        "translation": "වචන පැහැදිලිව නොකියා ස්වරය සැකය පෙන්විය හැක."
      },
      {
        "word": "Intonation can distinguish a question from a statement.",
        "reading": "ඉන්ටනේෂන්",
        "meaning": "ස්වර නැගීම හා බැසීම ප්‍රශ්නයක් සහ ප්‍රකාශයක් අතර වෙනස පෙන්විය හැක.",
        "example": "Stress distinguishes information focus.",
        "translation": "උච්චාරණ බලය තොරතුරු අවධානය වෙනස් කරයි."
      },
      {
        "word": "stress pattern",
        "reading": "ස්ට්‍රෙස් පැටර්න්",
        "meaning": "උච්චාරණ බල රටාව",
        "example": "A stress pattern determines which syllable receives prominence.",
        "translation": "උච්චාරණ බල රටාවෙන් අවධාරණය ලැබෙන අක්ෂර ඛණ්ඩය තීරණය වේ."
      },
      {
        "word": "Quantity distinguishes short and long vowels in a language.",
        "reading": "ක්වොන්ටිටි",
        "meaning": "භාෂාවේ කෙටි හා දිගු ස්වර අතර වෙනස ශබ්ද දිග මඟින් පෙන්වයි.",
        "example": "Phonotactics constrains possible sound sequences.",
        "translation": "ශබ්ද සංයෝජන නීති හැකි ශබ්ද අනුපිළිවෙළ සීමා කරයි."
      },
      {
        "word": "reduction",
        "reading": "රිඩක්ෂන්",
        "meaning": "ශබ්ද කෙටිවීම",
        "example": "The analysis uses “reduction” as a precise technical concept.",
        "translation": "විශ්ලේෂණයේදී “ශබ්ද කෙටිවීම” යන සංකල්පය නිශ්චිත විෂයමය පදයක් ලෙස භාවිත කරයි."
      },
      {
        "word": "allophone",
        "reading": "ඇලෆෝන්",
        "meaning": "ශබ්ද ප්‍රභේදය",
        "example": "The authors explain what they mean by “allophone”.",
        "translation": "කතුවරු “ශබ්ද ප්‍රභේදය” යන සංකල්පයෙන් අදහස් කරන්නේ කුමක්දැයි පැහැදිලි කරති."
      },
      {
        "word": "phonotactics",
        "reading": "ෆොනටැක්ටික්ස්",
        "meaning": "ශබ්ද සංයෝජන නීති",
        "example": "Understanding “phonotactics” helps readers interpret the findings.",
        "translation": "“ශබ්ද සංයෝජන නීති” තේරුම් ගැනීම ප්‍රතිඵල අර්ථකථනයට උපකාරී වේ."
      },
      {
        "word": "rhythmic",
        "reading": "රිද්මික්",
        "meaning": "රිද්මයට අදාළ",
        "example": "The final report uses “rhythmic” consistently.",
        "translation": "අවසාන වාර්තාවේ “රිද්මයට අදාළ” යන සංකල්පය එකම අර්ථයෙන් භාවිත කළ යුතුය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In expert discourse, distinguish data, interpretation and evaluation. Qualify claims according to evidence, signal perspective clearly and connect arguments without losing nuance.",
    "examples": [
      {
        "text": "Intonation can signal reservation without explicit wording.",
        "reading": "ඉන්ටනේෂන් කැන් සිග්නල් රිසර්වේෂන් විදවුට් එක්ස්ප්ලිසිට් වර්ඩිං.",
        "meaning": "වචන පැහැදිලිව නොකියා ස්වරය සැකය පෙන්විය හැක."
      },
      {
        "text": "Stress distinguishes information focus.",
        "reading": "ස්ට්‍රෙස් ඩිස්ටිංග්විෂස් ඉන්ෆර්මේෂන් ෆෝකස්.",
        "meaning": "උච්චාරණ බලය තොරතුරු අවධානය වෙනස් කරයි."
      },
      {
        "text": "Speech rhythm varies across languages and registers.",
        "reading": "ස්පීච් රිදම් වෙරීස් අක්‍රොස් ලැන්ග්විජස් ඇන්ඩ් රෙජිස්ටර්ස්.",
        "meaning": "කථන රිද්මය භාෂා හා රෙජිස්ටර් අනුව වෙනස් වේ."
      },
      {
        "text": "Phonotactics constrains possible sound sequences.",
        "reading": "ෆොනටැක්ටික්ස් කන්ස්ට්‍රේන්ස් පොසිබල් සවුන්ඩ් සීක්වන්සස්.",
        "meaning": "ශබ්ද සංයෝජන නීති හැකි ශබ්ද අනුපිළිවෙළ සීමා කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Is the difference only in stress?",
        "reading": "ඉස් ද ඩිෆරන්ස් ඕන්ලි ඉන් ස්ට්‍රෙස්?",
        "meaning": "වෙනස උච්චාරණ බලයේ පමණක්ද?"
      },
      {
        "text": "No, the intonation pattern changes too.",
        "reading": "නෝ, දි ඉන්ටනේෂන් පැටර්න් චේන්ජස් ටූ.",
        "meaning": "නැහැ, ස්වර රටාවත් වෙනස් වෙනවා."
      },
      {
        "text": "Could you repeat that more slowly?",
        "reading": "කුඩ් යූ රිපීට් දැට් මෝර් ස්ලෝලි?",
        "meaning": "තව ටිකක් හෙමින් නැවත කියන්න පුළුවන්ද?"
      },
      {
        "text": "Certainly; listen to the final contour.",
        "reading": "සර්ටන්ලි; ලිසන් ටු ද ෆයිනල් කොන්ටූර්.",
        "meaning": "ඇත්තෙන්ම, අවසාන ස්වර රටාවට සවන් දෙන්න."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and select the most precise interpretation.",
      "audio": "Intonation can signal reservation without explicit wording. Stress distinguishes information focus. Speech rhythm varies across languages and registers. Phonotactics constrains possible sound sequences.",
      "reading": "ඉන්ටනේෂන් කැන් සිග්නල් රිසර්වේෂන් විදවුට් එක්ස්ප්ලිසිට් වර්ඩිං. ස්ට්‍රෙස් ඩිස්ටිංග්විෂස් ඉන්ෆර්මේෂන් ෆෝකස්. ස්පීච් රිදම් වෙරීස් අක්‍රොස් ලැන්ග්විජස් ඇන්ඩ් රෙජිස්ටර්ස්. ෆොනටැක්ටික්ස් කන්ස්ට්‍රේන්ස් පොසිබල් සවුන්ඩ් සීක්වන්සස්.",
      "options": [
        "Context and evidence are irrelevant.",
        "වචන පැහැදිලිව නොකියා ස්වරය සැකය පෙන්විය හැක. උච්චාරණ බලය තොරතුරු අවධානය වෙනස් කරයි.",
        "Only one interpretation is always possible."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which specialist term best describes this lesson's topic?",
        "options": [
          "quantity",
          "prosody",
          "phonotactics"
        ],
        "answer": 1,
        "explanation": "prosody is a key term in this topic."
      },
      {
        "prompt": "Choose a term that complements the central concept.",
        "options": [
          "stress pattern",
          "rhythmic",
          "allophone"
        ],
        "answer": 2,
        "explanation": "allophone is an important related concept."
      },
      {
        "prompt": "What matters most when interpreting complex evidence?",
        "options": [
          "Consider context and limitations",
          "Ignore alternative explanations",
          "Present an assumption as fact"
        ],
        "answer": 0,
        "explanation": "Context and limitations prevent overclaiming."
      },
      {
        "prompt": "How should uncertainty be communicated?",
        "options": [
          "Hide the lack of evidence",
          "State the degree of certainty precisely",
          "Remove all qualifications"
        ],
        "answer": 1,
        "explanation": "Careful qualification makes an argument more reliable."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l24",
    "unit": "C2 · Philosophy of translation and untranslatability",
    "title": "C2 · 24 · Philosophy of translation and untranslatability",
    "objective": "Assess what can be transferred and what requires cultural mediation.",
    "vocabulary": [
      {
        "word": "untranslatability",
        "reading": "අන්ස්ට්‍රාන්ස්ලේටබිලිටි",
        "meaning": "සෘජුව පරිවර්තනය කළ නොහැකි බව යනු අර්ථය වෙනත් භාෂාවකට ගෙන යාමේ අපහසුතාවයි.",
        "example": "A literal rendering loses the cultural allusion.",
        "translation": "වචනාර්ථ පරිවර්තනය සංස්කෘතික ඉඟිය අහිමි කරයි."
      },
      {
        "word": "equivalence",
        "reading": "ඉක්විවලන්ස්",
        "meaning": "සමාන අර්ථ ගැළපීම",
        "example": "The translator selects a strategy for the audience.",
        "translation": "පරිවර්තකයා පාඨකයා අනුව උපාය තෝරයි."
      },
      {
        "word": "domestication",
        "reading": "ඩොමෙස්ටිකේෂන්",
        "meaning": "දේශීය සංස්කෘතියට හැඩගැස්වීම",
        "example": "Domestication adapts cultural elements for the target audience.",
        "translation": "දේශීය සංස්කෘතියට හැඩගැස්වීමෙන් සංස්කෘතික අංග ඉලක්ක පාඨකයන්ට ගැළපේ."
      },
      {
        "word": "foreignization",
        "reading": "ෆොරිනයිසේෂන්",
        "meaning": "විදේශීය බව රැකීම",
        "example": "Compensation can recover an effect elsewhere.",
        "translation": "වෙනත් තැනකින් අර්ථ පිරවීමෙන් නැතිවූ බලපෑම පුරවයි."
      },
      {
        "word": "paratext",
        "reading": "පැරටෙක්ස්ට්",
        "meaning": "අමතර පාඨමය තොරතුරු",
        "example": "The analysis uses “paratext” as a precise technical concept.",
        "translation": "විශ්ලේෂණයේදී “අමතර පාඨමය තොරතුරු” යන සංකල්පය නිශ්චිත විෂයමය පදයක් ලෙස භාවිත කරයි."
      },
      {
        "word": "pragmatic",
        "reading": "ප්‍රැග්මැටික්",
        "meaning": "ප්‍රායෝගික අර්ථ සම්බන්ධ",
        "example": "The authors explain what they mean by “pragmatic”.",
        "translation": "කතුවරු “ප්‍රායෝගික අර්ථ සම්බන්ධ” යන සංකල්පයෙන් අදහස් කරන්නේ කුමක්දැයි පැහැදිලි කරති."
      },
      {
        "word": "cultural code",
        "reading": "කල්චරල් කෝඩ්",
        "meaning": "සංස්කෘතික සංකේත පද්ධතිය",
        "example": "Understanding “cultural code” helps readers interpret the findings.",
        "translation": "“සංස්කෘතික සංකේත පද්ධතිය” තේරුම් ගැනීම ප්‍රතිඵල අර්ථකථනයට උපකාරී වේ."
      },
      {
        "word": "compensation",
        "reading": "කොම්පෙන්සේෂන්",
        "meaning": "වෙනත් තැනකින් අර්ථ පිරවීම",
        "example": "The final report uses “compensation” consistently.",
        "translation": "අවසාන වාර්තාවේ “වෙනත් තැනකින් අර්ථ පිරවීම” යන සංකල්පය එකම අර්ථයෙන් භාවිත කළ යුතුය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In expert discourse, distinguish data, interpretation and evaluation. Qualify claims according to evidence, signal perspective clearly and connect arguments without losing nuance.",
    "examples": [
      {
        "text": "A literal rendering loses the cultural allusion.",
        "reading": "අ ලිටරල් රෙන්ඩරින් ලූසස් ද කල්චරල් අලූෂන්.",
        "meaning": "වචනාර්ථ පරිවර්තනය සංස්කෘතික ඉඟිය අහිමි කරයි."
      },
      {
        "text": "The translator selects a strategy for the audience.",
        "reading": "ද ට්‍රාන්ස්ලේටර් සිලෙක්ට්ස් අ ස්ට්‍රැටජි ෆෝර් දි ඕඩියන්ස්.",
        "meaning": "පරිවර්තකයා පාඨකයා අනුව උපාය තෝරයි."
      },
      {
        "text": "A footnote may preserve the historical context.",
        "reading": "අ ෆුට්නෝට් මේ ප්‍රිසර්ව් ද හිස්ටොරිකල් කොන්ටෙක්ස්ට්.",
        "meaning": "පාදසටහනක් ඉතිහාස සන්දර්භය රැකිය හැක."
      },
      {
        "text": "Compensation can recover an effect elsewhere.",
        "reading": "කොම්පෙන්සේෂන් කැන් රිකවර් ඇන් ඉෆෙක්ට් එල්ස්වෙයර්.",
        "meaning": "වෙනත් තැනකින් අර්ථ පිරවීමෙන් නැතිවූ බලපෑම පුරවයි."
      }
    ],
    "dialogue": [
      {
        "text": "Is this expression translatable?",
        "reading": "ඉස් දිස් එක්ස්ප්‍රෙෂන් ට්‍රාන්ස්ලේටබල්?",
        "meaning": "මෙම ප්‍රකාශය පරිවර්තනය කළ හැකිද?"
      },
      {
        "text": "The meaning is, but the allusion is not fully transferable.",
        "reading": "ද මීනින් ඉස්, බට් දි අලූෂන් ඉස් නොට් ෆුලි ට්‍රාන්ස්ෆරබල්.",
        "meaning": "අර්ථය හැකියි, නමුත් ඉඟිය සම්පූර්ණයෙන් නොවේ."
      },
      {
        "text": "Which strategy would work best?",
        "reading": "විච් ස්ට්‍රැටජි වුඩ් වර්ක් බෙස්ට්?",
        "meaning": "හොඳම උපාය කුමක්ද?"
      },
      {
        "text": "One that preserves the function in the target culture.",
        "reading": "වන් දැට් ප්‍රිසර්ව්ස් ද ෆන්ක්ෂන් ඉන් ද ටාගට් කල්චර්.",
        "meaning": "ඉලක්ක සංස්කෘතියේ කාර්යය රකින එකයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and select the most precise interpretation.",
      "audio": "A literal rendering loses the cultural allusion. The translator selects a strategy for the audience. A footnote may preserve the historical context. Compensation can recover an effect elsewhere.",
      "reading": "අ ලිටරල් රෙන්ඩරින් ලූසස් ද කල්චරල් අලූෂන්. ද ට්‍රාන්ස්ලේටර් සිලෙක්ට්ස් අ ස්ට්‍රැටජි ෆෝර් දි ඕඩියන්ස්. අ ෆුට්නෝට් මේ ප්‍රිසර්ව් ද හිස්ටොරිකල් කොන්ටෙක්ස්ට්. කොම්පෙන්සේෂන් කැන් රිකවර් ඇන් ඉෆෙක්ට් එල්ස්වෙයර්.",
      "options": [
        "Context and evidence are irrelevant.",
        "Only one interpretation is always possible.",
        "වචනාර්ථ පරිවර්තනය සංස්කෘතික ඉඟිය අහිමි කරයි. පරිවර්තකයා පාඨකයා අනුව උපාය තෝරයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which specialist term best describes this lesson's topic?",
        "options": [
          "foreignization",
          "cultural code",
          "untranslatability"
        ],
        "answer": 2,
        "explanation": "untranslatability is a key term in this topic."
      },
      {
        "prompt": "Choose a term that complements the central concept.",
        "options": [
          "pragmatic",
          "domestication",
          "compensation"
        ],
        "answer": 0,
        "explanation": "pragmatic is an important related concept."
      },
      {
        "prompt": "What matters most when interpreting complex evidence?",
        "options": [
          "Ignore alternative explanations",
          "Consider context and limitations",
          "Present an assumption as fact"
        ],
        "answer": 1,
        "explanation": "Context and limitations prevent overclaiming."
      },
      {
        "prompt": "How should uncertainty be communicated?",
        "options": [
          "Hide the lack of evidence",
          "Remove all qualifications",
          "State the degree of certainty precisely"
        ],
        "answer": 2,
        "explanation": "Careful qualification makes an argument more reliable."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l25",
    "unit": "C2 · Public narratives and historical memory",
    "title": "C2 · 25 · Public narratives and historical memory",
    "objective": "Examine how language shapes collective memory and public narratives.",
    "vocabulary": [
      {
        "word": "collective memory",
        "reading": "කලෙක්ටිව් මෙමරි",
        "meaning": "සාමූහික මතකය",
        "example": "Public narratives often simplify a complex past.",
        "translation": "පොදු කථනය සංකීර්ණ අතීතය බොහෝවිට සරල කරයි."
      },
      {
        "word": "narrativization",
        "reading": "නැරටිවයිසේෂන්",
        "meaning": "කතාවක් ලෙස ගොඩනැගීම",
        "example": "Archival sources require critical reading.",
        "translation": "ලේඛනාගාර මූලාශ්‍ර විවේචනාත්මකව කියවිය යුතුය."
      },
      {
        "word": "commemoration",
        "reading": "කමෙමරේෂන්",
        "meaning": "අනුස්මරණය",
        "example": "Silencing is also a form of selection.",
        "translation": "නොකියා හැරීමත් තේරීමේ ආකාරයකි."
      },
      {
        "word": "revisionism",
        "reading": "රිවිෂනිසම්",
        "meaning": "ඉතිහාසය නැවත අර්ථකථනය",
        "example": "Memory changes across generations.",
        "translation": "පරම්පරා හරහා මතකය වෙනස් වේ."
      },
      {
        "word": "testimony",
        "reading": "ටෙස්ටිමනි",
        "meaning": "සාක්ෂි ප්‍රකාශය",
        "example": "The analysis uses “testimony” as a precise technical concept.",
        "translation": "විශ්ලේෂණයේදී “සාක්ෂි ප්‍රකාශය” යන සංකල්පය නිශ්චිත විෂයමය පදයක් ලෙස භාවිත කරයි."
      },
      {
        "word": "archival",
        "reading": "ආර්කයිවල්",
        "meaning": "ලේඛනාගාර සම්බන්ධ",
        "example": "The authors explain what they mean by “archival”.",
        "translation": "කතුවරු “ලේඛනාගාර සම්බන්ධ” යන සංකල්පයෙන් අදහස් කරන්නේ කුමක්දැයි පැහැදිලි කරති."
      },
      {
        "word": "silencing",
        "reading": "සයිලන්සිං",
        "meaning": "හිතාමතා නොකීම",
        "example": "Understanding “silencing” helps readers interpret the findings.",
        "translation": "“හිතාමතා නොකීම” තේරුම් ගැනීම ප්‍රතිඵල අර්ථකථනයට උපකාරී වේ."
      },
      {
        "word": "legacy",
        "reading": "ලෙගසි",
        "meaning": "උරුමය",
        "example": "The final report uses “legacy” consistently.",
        "translation": "අවසාන වාර්තාවේ “උරුමය” යන සංකල්පය එකම අර්ථයෙන් භාවිත කළ යුතුය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In expert discourse, distinguish data, interpretation and evaluation. Qualify claims according to evidence, signal perspective clearly and connect arguments without losing nuance.",
    "examples": [
      {
        "text": "Public narratives often simplify a complex past.",
        "reading": "පබ්ලික් නැරටිව්ස් ඔෆන් සිම්ප්ලිෆයි අ කොම්ප්ලෙක්ස් පාස්ට්.",
        "meaning": "පොදු කථනය සංකීර්ණ අතීතය බොහෝවිට සරල කරයි."
      },
      {
        "text": "Archival sources require critical reading.",
        "reading": "ආර්කයිවල් සෝර්සිස් රික්වයර් ක්‍රිටිකල් රීඩිං.",
        "meaning": "ලේඛනාගාර මූලාශ්‍ර විවේචනාත්මකව කියවිය යුතුය."
      },
      {
        "text": "Silencing is also a form of selection.",
        "reading": "සයිලන්සිං ඉස් ඕල්සෝ අ ෆෝම් ඔෆ් සිලෙක්ෂන්.",
        "meaning": "නොකියා හැරීමත් තේරීමේ ආකාරයකි."
      },
      {
        "text": "Memory changes across generations.",
        "reading": "මෙමරි චේන්ජස් අක්‍රොස් ජෙනරේෂන්ස්.",
        "meaning": "පරම්පරා හරහා මතකය වෙනස් වේ."
      }
    ],
    "dialogue": [
      {
        "text": "Who shapes this narrative?",
        "reading": "හූ ෂේප්ස් දිස් නැරටිව්?",
        "meaning": "මෙම කථනය හැඩගස්වන්නේ කවුද?"
      },
      {
        "text": "Institutions, media and witnesses.",
        "reading": "ඉන්ස්ටිටියුෂන්ස්, මීඩියා ඇන්ඩ් විට්නසස්.",
        "meaning": "ආයතන, මාධ්‍ය සහ සාක්ෂිකරුවන්."
      },
      {
        "text": "Does the archive provide a complete picture?",
        "reading": "ඩස් දි ආර්කයිව් ප්‍රොවයිඩ් අ කම්ප්ලීට් පික්චර්?",
        "meaning": "ලේඛනාගාරය සම්පූර්ණ චිත්‍රය දෙනවාද?"
      },
      {
        "text": "No; we must compare different sources.",
        "reading": "නෝ; වී මස්ට් කම්පෙයාර් ඩිෆරන්ට් සෝර්සිස්.",
        "meaning": "නැහැ; විවිධ මූලාශ්‍ර සසඳන්න ඕන."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and select the most precise interpretation.",
      "audio": "Public narratives often simplify a complex past. Archival sources require critical reading. Silencing is also a form of selection. Memory changes across generations.",
      "reading": "පබ්ලික් නැරටිව්ස් ඔෆන් සිම්ප්ලිෆයි අ කොම්ප්ලෙක්ස් පාස්ට්. ආර්කයිවල් සෝර්සිස් රික්වයර් ක්‍රිටිකල් රීඩිං. සයිලන්සිං ඉස් ඕල්සෝ අ ෆෝම් ඔෆ් සිලෙක්ෂන්. මෙමරි චේන්ජස් අක්‍රොස් ජෙනරේෂන්ස්.",
      "options": [
        "පොදු කථනය සංකීර්ණ අතීතය බොහෝවිට සරල කරයි. ලේඛනාගාර මූලාශ්‍ර විවේචනාත්මකව කියවිය යුතුය.",
        "Context and evidence are irrelevant.",
        "Only one interpretation is always possible."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which specialist term best describes this lesson's topic?",
        "options": [
          "collective memory",
          "revisionism",
          "silencing"
        ],
        "answer": 0,
        "explanation": "collective memory is a key term in this topic."
      },
      {
        "prompt": "Choose a term that complements the central concept.",
        "options": [
          "commemoration",
          "archival",
          "legacy"
        ],
        "answer": 1,
        "explanation": "archival is an important related concept."
      },
      {
        "prompt": "What matters most when interpreting complex evidence?",
        "options": [
          "Ignore alternative explanations",
          "Present an assumption as fact",
          "Consider context and limitations"
        ],
        "answer": 2,
        "explanation": "Context and limitations prevent overclaiming."
      },
      {
        "prompt": "How should uncertainty be communicated?",
        "options": [
          "State the degree of certainty precisely",
          "Hide the lack of evidence",
          "Remove all qualifications"
        ],
        "answer": 0,
        "explanation": "Careful qualification makes an argument more reliable."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l26",
    "unit": "C2 · Epistemic modality and evidentiality",
    "title": "C2 · 26 · Epistemic modality and evidentiality",
    "objective": "Mark degrees of certainty and the sources from which claims are known.",
    "vocabulary": [
      {
        "word": "evidentiality",
        "reading": "එවිඩෙන්ෂියැලිටි",
        "meaning": "සාක්ෂි මූලාශ්‍රය සලකුණු කිරීම",
        "example": "On the available evidence, the hypothesis is plausible.",
        "translation": "ලබාගත හැකි සාක්ෂි අනුව උපකල්පනය සම්භාව්‍යය."
      },
      {
        "word": "epistemic modality",
        "reading": "එපිස්ටෙමික් මොඩැලිටි",
        "meaning": "දැනුම පිළිබඳ නිශ්චිතතා මට්ටම",
        "example": "Allegedly does not mean that a claim is verified.",
        "translation": "“කියන පරිදි” යන්නෙන් ප්‍රකාශය තහවුරු වූ බව අදහස් නොවේ."
      },
      {
        "word": "certainty",
        "reading": "සර්ටන්ටි",
        "meaning": "නිශ්චිතභාවය",
        "example": "The conclusion is inferred from indirect evidence.",
        "translation": "නිගමනය වක්‍ර සාක්ෂිවලින් ලබාගෙන ඇත."
      },
      {
        "word": "assumption",
        "reading": "අසම්ප්ෂන්",
        "meaning": "උපකල්පනය",
        "example": "The speaker explicitly qualifies the degree of certainty.",
        "translation": "කථිකයා නිශ්චිතතා මට්ටම පැහැදිලිව සීමා කරයි."
      },
      {
        "word": "circumstantial evidence",
        "reading": "සර්කම්ස්ටැන්ෂල් එවිඩන්ස්",
        "meaning": "වක්‍ර සාක්ෂිය",
        "example": "The analysis uses “circumstantial evidence” as a precise technical concept.",
        "translation": "විශ්ලේෂණයේදී “වක්‍ර සාක්ෂිය” යන සංකල්පය නිශ්චිත විෂයමය පදයක් ලෙස භාවිත කරයි."
      },
      {
        "word": "hedging",
        "reading": "හෙජිං",
        "meaning": "ප්‍රකාශය සීමා කිරීම",
        "example": "The authors explain what they mean by “hedging”.",
        "translation": "කතුවරු “ප්‍රකාශය සීමා කිරීම” යන සංකල්පයෙන් අදහස් කරන්නේ කුමක්දැයි පැහැදිලි කරති."
      },
      {
        "word": "reliability",
        "reading": "රිලයබිලිටි",
        "meaning": "විශ්වසනීයත්වය",
        "example": "Understanding “reliability” helps readers interpret the findings.",
        "translation": "“විශ්වසනීයත්වය” තේරුම් ගැනීම ප්‍රතිඵල අර්ථකථනයට උපකාරී වේ."
      },
      {
        "word": "inference",
        "reading": "ඉන්ෆරන්ස්",
        "meaning": "නිගමනාත්මක අනුමානය",
        "example": "The final report uses “inference” consistently.",
        "translation": "අවසාන වාර්තාවේ “නිගමනාත්මක අනුමානය” යන සංකල්පය එකම අර්ථයෙන් භාවිත කළ යුතුය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In expert discourse, distinguish data, interpretation and evaluation. Qualify claims according to evidence, signal perspective clearly and connect arguments without losing nuance.",
    "examples": [
      {
        "text": "On the available evidence, the hypothesis is plausible.",
        "reading": "ඔන් දි අවේලබල් එවිඩන්ස්, ද හයිපොතිසිස් ඉස් ප්ලාසිබල්.",
        "meaning": "ලබාගත හැකි සාක්ෂි අනුව උපකල්පනය සම්භාව්‍යය."
      },
      {
        "text": "Allegedly does not mean that a claim is verified.",
        "reading": "අලෙජඩ්ලි ඩස් නොට් මීන් දැට් අ ක්ලේම් ඉස් වෙරිෆයිඩ්.",
        "meaning": "“කියන පරිදි” යන්නෙන් ප්‍රකාශය තහවුරු වූ බව අදහස් නොවේ."
      },
      {
        "text": "The conclusion is inferred from indirect evidence.",
        "reading": "ද කන්ක්ලූෂන් ඉස් ඉන්ෆර්ඩ් ෆ්‍රම් ඉන්ඩිරෙක්ට් එවිඩන්ස්.",
        "meaning": "නිගමනය වක්‍ර සාක්ෂිවලින් ලබාගෙන ඇත."
      },
      {
        "text": "The speaker explicitly qualifies the degree of certainty.",
        "reading": "ද ස්පීකර් එක්ස්ප්ලිසිට්ලි ක්වොලිෆයිස් ද ඩිග්‍රී ඔෆ් සර්ටන්ටි.",
        "meaning": "කථිකයා නිශ්චිතතා මට්ටම පැහැදිලිව සීමා කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "How certain are you about the finding?",
        "reading": "හවු සර්ටන් ආර් යූ අබවුට් ද ෆයින්ඩිං?",
        "meaning": "සොයාගැනීම ගැන ඔබට කොතරම් විශ්වාසද?"
      },
      {
        "text": "Moderately; the evidence is indirect.",
        "reading": "මොඩරට්ලි; දි එවිඩන්ස් ඉස් ඉන්ඩිරෙක්ට්.",
        "meaning": "මධ්‍යස්ථයි; සාක්ෂි වක්‍රයි."
      },
      {
        "text": "Is the source reliable?",
        "reading": "ඉස් ද සෝර්ස් රිලයබල්?",
        "meaning": "මූලාශ්‍රය විශ්වසනීයද?"
      },
      {
        "text": "That still needs independent verification.",
        "reading": "දැට් ස්ටිල් නීඩ්ස් ඉන්ඩිපෙන්ඩන්ට් වෙරිෆිකේෂන්.",
        "meaning": "එය තවම ස්වාධීනව පරීක්ෂා කළ යුතුයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and select the most precise interpretation.",
      "audio": "On the available evidence, the hypothesis is plausible. Allegedly does not mean that a claim is verified. The conclusion is inferred from indirect evidence. The speaker explicitly qualifies the degree of certainty.",
      "reading": "ඔන් දි අවේලබල් එවිඩන්ස්, ද හයිපොතිසිස් ඉස් ප්ලාසිබල්. අලෙජඩ්ලි ඩස් නොට් මීන් දැට් අ ක්ලේම් ඉස් වෙරිෆයිඩ්. ද කන්ක්ලූෂන් ඉස් ඉන්ෆර්ඩ් ෆ්‍රම් ඉන්ඩිරෙක්ට් එවිඩන්ස්. ද ස්පීකර් එක්ස්ප්ලිසිට්ලි ක්වොලිෆයිස් ද ඩිග්‍රී ඔෆ් සර්ටන්ටි.",
      "options": [
        "Context and evidence are irrelevant.",
        "ලබාගත හැකි සාක්ෂි අනුව උපකල්පනය සම්භාව්‍යය. “කියන පරිදි” යන්නෙන් ප්‍රකාශය තහවුරු වූ බව අදහස් නොවේ.",
        "Only one interpretation is always possible."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which specialist term best describes this lesson's topic?",
        "options": [
          "assumption",
          "evidentiality",
          "reliability"
        ],
        "answer": 1,
        "explanation": "evidentiality is a key term in this topic."
      },
      {
        "prompt": "Choose a term that complements the central concept.",
        "options": [
          "certainty",
          "inference",
          "hedging"
        ],
        "answer": 2,
        "explanation": "hedging is an important related concept."
      },
      {
        "prompt": "What matters most when interpreting complex evidence?",
        "options": [
          "Consider context and limitations",
          "Ignore alternative explanations",
          "Present an assumption as fact"
        ],
        "answer": 0,
        "explanation": "Context and limitations prevent overclaiming."
      },
      {
        "prompt": "How should uncertainty be communicated?",
        "options": [
          "Hide the lack of evidence",
          "State the degree of certainty precisely",
          "Remove all qualifications"
        ],
        "answer": 1,
        "explanation": "Careful qualification makes an argument more reliable."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l27",
    "unit": "C2 · Advanced academic peer review and editorial decisions",
    "title": "C2 · 27 · Advanced academic peer review and editorial decisions",
    "objective": "Write constructive peer reviews and justify editorial recommendations.",
    "vocabulary": [
      {
        "word": "peer review",
        "reading": "පියර් රිවියූ",
        "meaning": "ශාස්ත්‍රීය සමාලෝචනය",
        "example": "A review should distinguish findings from interpretation.",
        "translation": "සමාලෝචනය සොයාගැනීම් හා අර්ථකථන වෙන් කළ යුතුය."
      },
      {
        "word": "reviewer",
        "reading": "රිවියුවර්",
        "meaning": "සමාලෝචකයා",
        "example": "A methodological limitation does not invalidate every result.",
        "translation": "ක්‍රමවේද සීමාවක් සියලු ප්‍රතිඵල අහෝසි නොකරයි."
      },
      {
        "word": "methodological",
        "reading": "මෙතඩොලොජිකල්",
        "meaning": "ක්‍රමවේදයට අදාළ",
        "example": "The editor requests a clearer rationale for the contribution.",
        "translation": "සංස්කාරක දායකත්වය වඩා පැහැදිලිව දැක්වීමට ඉල්ලයි."
      },
      {
        "word": "replication",
        "reading": "රෙප්ලිකේෂන්",
        "meaning": "ප්‍රතිනිර්මාණ පරීක්ෂාව",
        "example": "The authors addressed every comment.",
        "translation": "කතුවරු සෑම විවේචනයකටම පිළිතුරු දුන්හ."
      },
      {
        "word": "editorial decision",
        "reading": "එඩිටෝරියල් ඩිසිෂන්",
        "meaning": "සංස්කාරක තීරණය",
        "example": "The analysis uses “editorial decision” as a precise technical concept.",
        "translation": "විශ්ලේෂණයේදී “සංස්කාරක තීරණය” යන සංකල්පය නිශ්චිත විෂයමය පදයක් ලෙස භාවිත කරයි."
      },
      {
        "word": "revision",
        "reading": "රිවිෂන්",
        "meaning": "සංශෝධනය",
        "example": "The authors explain what they mean by “revision”.",
        "translation": "කතුවරු “සංශෝධනය” යන සංකල්පයෙන් අදහස් කරන්නේ කුමක්දැයි පැහැදිලි කරති."
      },
      {
        "word": "manuscript",
        "reading": "මැනියුස්ක්‍රිප්ට්",
        "meaning": "අත්පිටපත",
        "example": "Understanding “manuscript” helps readers interpret the findings.",
        "translation": "“අත්පිටපත” තේරුම් ගැනීම ප්‍රතිඵල අර්ථකථනයට උපකාරී වේ."
      },
      {
        "word": "rationale",
        "reading": "රැෂනල්",
        "meaning": "හේතු දැක්වීම",
        "example": "The final report uses “rationale” consistently.",
        "translation": "අවසාන වාර්තාවේ “හේතු දැක්වීම” යන සංකල්පය එකම අර්ථයෙන් භාවිත කළ යුතුය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In expert discourse, distinguish data, interpretation and evaluation. Qualify claims according to evidence, signal perspective clearly and connect arguments without losing nuance.",
    "examples": [
      {
        "text": "A review should distinguish findings from interpretation.",
        "reading": "අ රිවියු ෂුඩ් ඩිස්ටිංග්විෂ් ෆයින්ඩිංස් ෆ්‍රම් ඉන්ටර්ප්‍රිටේෂන්.",
        "meaning": "සමාලෝචනය සොයාගැනීම් හා අර්ථකථන වෙන් කළ යුතුය."
      },
      {
        "text": "A methodological limitation does not invalidate every result.",
        "reading": "අ මෙතඩොලොජිකල් ලිමිටේෂන් ඩස් නොට් ඉන්වැලිඩේට් එව්රි රිසල්ට්.",
        "meaning": "ක්‍රමවේද සීමාවක් සියලු ප්‍රතිඵල අහෝසි නොකරයි."
      },
      {
        "text": "The editor requests a clearer rationale for the contribution.",
        "reading": "දි එඩිටර් රික්වෙස්ට්ස් අ ක්ලියර් රැෂනල් ෆෝර් ද කොන්ට්‍රිබියුෂන්.",
        "meaning": "සංස්කාරක දායකත්වය වඩා පැහැදිලිව දැක්වීමට ඉල්ලයි."
      },
      {
        "text": "The authors addressed every comment.",
        "reading": "දි ඕතර්ස් ඇඩ්‍රෙස්ඩ් එව්රි කමෙන්ට්.",
        "meaning": "කතුවරු සෑම විවේචනයකටම පිළිතුරු දුන්හ."
      }
    ],
    "dialogue": [
      {
        "text": "Would you recommend acceptance?",
        "reading": "වුඩ් යූ රෙකමෙන්ඩ් ඇක්සෙප්ටන්ස්?",
        "meaning": "පිළිගැනීම නිර්දේශ කරනවාද?"
      },
      {
        "text": "After a minor revision.",
        "reading": "ආෆ්ටර් අ මයිනර් රිවිෂන්.",
        "meaning": "සුළු සංශෝධනයකින් පසු."
      },
      {
        "text": "Which section needs revision?",
        "reading": "විච් සෙක්ෂන් නීඩ්ස් රිවිෂන්?",
        "meaning": "කුමන කොටස නැවත සකස් කළ යුතුද?"
      },
      {
        "text": "The sampling description and limitations.",
        "reading": "ද සැම්ප්ලිං ඩිස්ක්‍රිප්ෂන් ඇන්ඩ් ලිමිටේෂන්ස්.",
        "meaning": "නියැදිය සහ සීමාවන් විස්තර කිරීම."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and select the most precise interpretation.",
      "audio": "A review should distinguish findings from interpretation. A methodological limitation does not invalidate every result. The editor requests a clearer rationale for the contribution. The authors addressed every comment.",
      "reading": "අ රිවියු ෂුඩ් ඩිස්ටිංග්විෂ් ෆයින්ඩිංස් ෆ්‍රම් ඉන්ටර්ප්‍රිටේෂන්. අ මෙතඩොලොජිකල් ලිමිටේෂන් ඩස් නොට් ඉන්වැලිඩේට් එව්රි රිසල්ට්. දි එඩිටර් රික්වෙස්ට්ස් අ ක්ලියර් රැෂනල් ෆෝර් ද කොන්ට්‍රිබියුෂන්. දි ඕතර්ස් ඇඩ්‍රෙස්ඩ් එව්රි කමෙන්ට්.",
      "options": [
        "Context and evidence are irrelevant.",
        "Only one interpretation is always possible.",
        "සමාලෝචනය සොයාගැනීම් හා අර්ථකථන වෙන් කළ යුතුය. ක්‍රමවේද සීමාවක් සියලු ප්‍රතිඵල අහෝසි නොකරයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which specialist term best describes this lesson's topic?",
        "options": [
          "replication",
          "manuscript",
          "peer review"
        ],
        "answer": 2,
        "explanation": "peer review is a key term in this topic."
      },
      {
        "prompt": "Choose a term that complements the central concept.",
        "options": [
          "revision",
          "methodological",
          "rationale"
        ],
        "answer": 0,
        "explanation": "revision is an important related concept."
      },
      {
        "prompt": "What matters most when interpreting complex evidence?",
        "options": [
          "Ignore alternative explanations",
          "Consider context and limitations",
          "Present an assumption as fact"
        ],
        "answer": 1,
        "explanation": "Context and limitations prevent overclaiming."
      },
      {
        "prompt": "How should uncertainty be communicated?",
        "options": [
          "Hide the lack of evidence",
          "Remove all qualifications",
          "State the degree of certainty precisely"
        ],
        "answer": 2,
        "explanation": "Careful qualification makes an argument more reliable."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l28",
    "unit": "C2 · Conflict-sensitive public discourse",
    "title": "C2 · 28 · Conflict-sensitive public discourse",
    "objective": "Use precise language that reduces polarization without erasing accountability.",
    "vocabulary": [
      {
        "word": "De-escalation reduces tension through calm and precise communication.",
        "reading": "ඩි-එස්කලේෂන්",
        "meaning": "උණුසුම අඩු කිරීම සන්සුන් හා නිවැරදි සන්නිවේදනයෙන් ආතතිය අඩු කරයි.",
        "example": "Precise language must not conceal accountability.",
        "translation": "නිවැරදි භාෂාව වගකීම සඟවා නොදැමිය යුතුය."
      },
      {
        "word": "Polarization deepens divisions between social groups.",
        "reading": "පෝලරයිසේෂන්",
        "meaning": "ධ්‍රැවීකරණය සමාජ කණ්ඩායම් අතර බෙදීම් ගැඹුරු කරයි.",
        "example": "De-escalation begins by acknowledging harm.",
        "translation": "උණුසුම අඩු කිරීම හානිය පිළිගැනීමෙන් ආරම්භ වේ."
      },
      {
        "word": "attribution",
        "reading": "ඇට්‍රිබියුෂන්",
        "meaning": "වගකීම/මූලාශ්‍රය ආරෝපණය",
        "example": "Attribution must rest on verifiable facts.",
        "translation": "වගකීම ආරෝපණය කළ යුත්තේ පරීක්ෂා කළ හැකි කරුණු මතය."
      },
      {
        "word": "Dehumanization portrays people as if they lack human qualities.",
        "reading": "ඩි-හියුමනයිසේෂන්",
        "meaning": "මනුෂ්‍යත්වය අහිමි කර දැක්වීමෙන් මිනිසුන්ට මනුෂ්‍ය ගුණ නැති ලෙස නිරූපණය කරයි.",
        "example": "Dialogue does not require abandoning principles.",
        "translation": "සංවාදයට මූලධර්ම අත්හැරීම අවශ්‍ය නොවේ."
      },
      {
        "word": "reconciliation",
        "reading": "රෙකන්සිලියේෂන්",
        "meaning": "සමගි කිරීම",
        "example": "The analysis uses “reconciliation” as a precise technical concept.",
        "translation": "විශ්ලේෂණයේදී “සමගි කිරීම” යන සංකල්පය නිශ්චිත විෂයමය පදයක් ලෙස භාවිත කරයි."
      },
      {
        "word": "accountability",
        "reading": "අකවුන්ටබිලිටි",
        "meaning": "වගවීම",
        "example": "Clear accountability requires explaining decisions and their consequences.",
        "translation": "පැහැදිලි වගවීම යනු තීරණ සහ ඒවායේ ප්‍රතිවිපාක පැහැදිලි කිරීමයි."
      },
      {
        "word": "sensitivity",
        "reading": "සෙන්සිටිවිටි",
        "meaning": "සංවේදී බව",
        "example": "Understanding “sensitivity” helps readers interpret the findings.",
        "translation": "“සංවේදී බව” තේරුම් ගැනීම ප්‍රතිඵල අර්ථකථනයට උපකාරී වේ."
      },
      {
        "word": "mediation",
        "reading": "මීඩියේෂන්",
        "meaning": "මැදිහත් වීම",
        "example": "The final report uses “mediation” consistently.",
        "translation": "අවසාන වාර්තාවේ “මැදිහත් වීම” යන සංකල්පය එකම අර්ථයෙන් භාවිත කළ යුතුය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In expert discourse, distinguish data, interpretation and evaluation. Qualify claims according to evidence, signal perspective clearly and connect arguments without losing nuance.",
    "examples": [
      {
        "text": "Precise language must not conceal accountability.",
        "reading": "ප්‍රිසයිස් ලැන්ග්විජ් මස්ට් නොට් කන්සීල් අකවුන්ටබිලිටි.",
        "meaning": "නිවැරදි භාෂාව වගකීම සඟවා නොදැමිය යුතුය."
      },
      {
        "text": "De-escalation begins by acknowledging harm.",
        "reading": "ඩි-එස්කලේෂන් බිගින්ස් බයි ඇක්නොලෙජිං හාම්.",
        "meaning": "උණුසුම අඩු කිරීම හානිය පිළිගැනීමෙන් ආරම්භ වේ."
      },
      {
        "text": "Attribution must rest on verifiable facts.",
        "reading": "ඇට්‍රිබියුෂන් මස්ට් රෙස්ට් ඔන් වෙරිෆයිබල් ෆැක්ට්ස්.",
        "meaning": "වගකීම ආරෝපණය කළ යුත්තේ පරීක්ෂා කළ හැකි කරුණු මතය."
      },
      {
        "text": "Dialogue does not require abandoning principles.",
        "reading": "ඩයලොග් ඩස් නොට් රික්වයර් අබැන්ඩනින් ප්‍රින්සිපල්ස්.",
        "meaning": "සංවාදයට මූලධර්ම අත්හැරීම අවශ්‍ය නොවේ."
      }
    ],
    "dialogue": [
      {
        "text": "How can we speak without deepening polarization?",
        "reading": "හවු කැන් වී ස්පීක් විදවුට් ඩීපනින් පෝලරයිසේෂන්?",
        "meaning": "තවත් ධ්‍රැවීකරණයක් නොකර කතා කරන්නේ කෙසේද?"
      },
      {
        "text": "Separate verified facts from evaluations.",
        "reading": "සෙපරේට් වෙරිෆයිඩ් ෆැක්ට්ස් ෆ්‍රම් ඉවැල්යුවේෂන්ස්.",
        "meaning": "තහවුරු කරුණු හා ඇගයීම් වෙන් කරන්න."
      },
      {
        "text": "Does that diminish accountability?",
        "reading": "ඩස් දැට් ඩිමිණිෂ් අකවුන්ටබිලිටි?",
        "meaning": "එය වගකීම අඩු කර පෙන්වනවාද?"
      },
      {
        "text": "Not if we identify actors and evidence clearly.",
        "reading": "නොට් ඉෆ් වී අයිඩෙන්ටිෆයි ඇක්ටර්ස් ඇන්ඩ් එවිඩන්ස් ක්ලියර්ලි.",
        "meaning": "නැහැ, ක්‍රියාකාරීන් හා සාක්ෂි පැහැදිලිව සඳහන් කළොත්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and select the most precise interpretation.",
      "audio": "Precise language must not conceal accountability. De-escalation begins by acknowledging harm. Attribution must rest on verifiable facts. Dialogue does not require abandoning principles.",
      "reading": "ප්‍රිසයිස් ලැන්ග්විජ් මස්ට් නොට් කන්සීල් අකවුන්ටබිලිටි. ඩි-එස්කලේෂන් බිගින්ස් බයි ඇක්නොලෙජිං හාම්. ඇට්‍රිබියුෂන් මස්ට් රෙස්ට් ඔන් වෙරිෆයිබල් ෆැක්ට්ස්. ඩයලොග් ඩස් නොට් රික්වයර් අබැන්ඩනින් ප්‍රින්සිපල්ස්.",
      "options": [
        "නිවැරදි භාෂාව වගකීම සඟවා නොදැමිය යුතුය. උණුසුම අඩු කිරීම හානිය පිළිගැනීමෙන් ආරම්භ වේ.",
        "Context and evidence are irrelevant.",
        "Only one interpretation is always possible."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which specialist term best describes this lesson's topic?",
        "options": [
          "de-escalation",
          "dehumanization",
          "sensitivity"
        ],
        "answer": 0,
        "explanation": "de-escalation is a key term in this topic."
      },
      {
        "prompt": "Choose a term that complements the central concept.",
        "options": [
          "attribution",
          "accountability",
          "mediation"
        ],
        "answer": 1,
        "explanation": "accountability is an important related concept."
      },
      {
        "prompt": "What matters most when interpreting complex evidence?",
        "options": [
          "Ignore alternative explanations",
          "Present an assumption as fact",
          "Consider context and limitations"
        ],
        "answer": 2,
        "explanation": "Context and limitations prevent overclaiming."
      },
      {
        "prompt": "How should uncertainty be communicated?",
        "options": [
          "State the degree of certainty precisely",
          "Hide the lack of evidence",
          "Remove all qualifications"
        ],
        "answer": 0,
        "explanation": "Careful qualification makes an argument more reliable."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l29",
    "unit": "C2 · Humour, satire and intercultural transfer",
    "title": "C2 · 29 · Humour, satire and intercultural transfer",
    "objective": "Interpret irony and satire, then adapt their effects for another culture.",
    "vocabulary": [
      {
        "word": "satire",
        "reading": "සැටයර්",
        "meaning": "උපහාසාත්මක විවේචනය",
        "example": "Satire criticizes an institution through exaggeration.",
        "translation": "අතිශයෝක්තියෙන් ආයතනයක් විවේචනය කිරීම උපහාසයයි."
      },
      {
        "word": "parody",
        "reading": "පැරඩි",
        "meaning": "අනුකරණ උපහාසය",
        "example": "Parody depends on a recognizable pattern.",
        "translation": "අනුකරණ උපහාසය හඳුනාගත හැකි රටාවක් මත රඳා පවතී."
      },
      {
        "word": "ironic distance",
        "reading": "අයිරොනික් ඩිස්ටන්ස්",
        "meaning": "උපහාසයෙන් දුරස්ථ බව",
        "example": "An allusion may disappear in literal translation.",
        "translation": "වචනාර්ථ පරිවර්තනයේදී සංස්කෘතික ඉඟිය නැති විය හැක."
      },
      {
        "word": "allusion",
        "reading": "අලූෂන්",
        "meaning": "සංස්කෘතික ඉඟිය",
        "example": "A translator may need to replace the joke.",
        "translation": "පරිවර්තකයා සමහරවිට විහිළුව වෙනස් කළ යුතුය."
      },
      {
        "word": "witticism",
        "reading": "විටිසිසම්",
        "meaning": "වචන ක්‍රීඩාව",
        "example": "The analysis uses “witticism” as a precise technical concept.",
        "translation": "විශ්ලේෂණයේදී “වචන ක්‍රීඩාව” යන සංකල්පය නිශ්චිත විෂයමය පදයක් ලෙස භාවිත කරයි."
      },
      {
        "word": "double entendre",
        "reading": "ඩබල් ඔන්ටොන්ඩර්",
        "meaning": "ද්විඅර්ථ ප්‍රකාශය",
        "example": "The authors explain what they mean by “double entendre”.",
        "translation": "කතුවරු “ද්විඅර්ථ ප්‍රකාශය” යන සංකල්පයෙන් අදහස් කරන්නේ කුමක්දැයි පැහැදිලි කරති."
      },
      {
        "word": "meta-humour",
        "reading": "මෙටා-හියුමර්",
        "meaning": "හාස්‍යය ගැන හාස්‍යය",
        "example": "Understanding “meta-humour” helps readers interpret the findings.",
        "translation": "“හාස්‍යය ගැන හාස්‍යය” තේරුම් ගැනීම ප්‍රතිඵල අර්ථකථනයට උපකාරී වේ."
      },
      {
        "word": "cultural cue",
        "reading": "කල්චරල් කියු",
        "meaning": "සංස්කෘතික ඉඟි අගය",
        "example": "The final report uses “cultural cue” consistently.",
        "translation": "අවසාන වාර්තාවේ “සංස්කෘතික ඉඟි අගය” යන සංකල්පය එකම අර්ථයෙන් භාවිත කළ යුතුය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In expert discourse, distinguish data, interpretation and evaluation. Qualify claims according to evidence, signal perspective clearly and connect arguments without losing nuance.",
    "examples": [
      {
        "text": "Satire criticizes an institution through exaggeration.",
        "reading": "සැටයර් ක්‍රිටිසයිසස් ඇන් ඉන්ස්ටිටියුෂන් ත්‍රූ ඉග්සැජරේෂන්.",
        "meaning": "අතිශයෝක්තියෙන් ආයතනයක් විවේචනය කිරීම උපහාසයයි."
      },
      {
        "text": "Parody depends on a recognizable pattern.",
        "reading": "පැරඩි ඩිපෙන්ඩ්ස් ඔන් අ රෙකග්නයිසබල් පැටර්න්.",
        "meaning": "අනුකරණ උපහාසය හඳුනාගත හැකි රටාවක් මත රඳා පවතී."
      },
      {
        "text": "An allusion may disappear in literal translation.",
        "reading": "ඇන් අලූෂන් මේ ඩිසඅපියර් ඉන් ලිටරල් ට්‍රාන්ස්ලේෂන්.",
        "meaning": "වචනාර්ථ පරිවර්තනයේදී සංස්කෘතික ඉඟිය නැති විය හැක."
      },
      {
        "text": "A translator may need to replace the joke.",
        "reading": "අ ට්‍රාන්ස්ලේටර් මේ නීඩ් ටු රිප්ලේස් ද ජෝක්.",
        "meaning": "පරිවර්තකයා සමහරවිට විහිළුව වෙනස් කළ යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Will the audience understand the allusion?",
        "reading": "විල් දි ඕඩියන්ස් අන්ඩර්ස්ටෑන්ඩ් දි අලූෂන්?",
        "meaning": "ප්‍රේක්ෂකයන්ට ඉඟිය තේරෙනවාද?"
      },
      {
        "text": "Probably not without context.",
        "reading": "ප්‍රොබබ්ලි නොට් විදවුට් කොන්ටෙක්ස්ට්.",
        "meaning": "සන්දර්භය නැතිව බොහෝවිට නැහැ."
      },
      {
        "text": "Could we replace the cultural reference?",
        "reading": "කුඩ් වී රිප්ලේස් ද කල්චරල් රෙෆරන්ස්?",
        "meaning": "සංස්කෘතික සඳහන වෙනස් කළ හැකිද?"
      },
      {
        "text": "Yes, if we preserve the comic effect.",
        "reading": "යෙස්, ඉෆ් වී ප්‍රිසර්ව් ද කොමික් ඉෆෙක්ට්.",
        "meaning": "ඔව්, හාස්‍යමය බලපෑම රැකගත්තොත්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and select the most precise interpretation.",
      "audio": "Satire criticizes an institution through exaggeration. Parody depends on a recognizable pattern. An allusion may disappear in literal translation. A translator may need to replace the joke.",
      "reading": "සැටයර් ක්‍රිටිසයිසස් ඇන් ඉන්ස්ටිටියුෂන් ත්‍රූ ඉග්සැජරේෂන්. පැරඩි ඩිපෙන්ඩ්ස් ඔන් අ රෙකග්නයිසබල් පැටර්න්. ඇන් අලූෂන් මේ ඩිසඅපියර් ඉන් ලිටරල් ට්‍රාන්ස්ලේෂන්. අ ට්‍රාන්ස්ලේටර් මේ නීඩ් ටු රිප්ලේස් ද ජෝක්.",
      "options": [
        "Context and evidence are irrelevant.",
        "අතිශයෝක්තියෙන් ආයතනයක් විවේචනය කිරීම උපහාසයයි. අනුකරණ උපහාසය හඳුනාගත හැකි රටාවක් මත රඳා පවතී.",
        "Only one interpretation is always possible."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which specialist term best describes this lesson's topic?",
        "options": [
          "allusion",
          "satire",
          "meta-humour"
        ],
        "answer": 1,
        "explanation": "satire is a key term in this topic."
      },
      {
        "prompt": "Choose a term that complements the central concept.",
        "options": [
          "ironic distance",
          "cultural cue",
          "double entendre"
        ],
        "answer": 2,
        "explanation": "double entendre is an important related concept."
      },
      {
        "prompt": "What matters most when interpreting complex evidence?",
        "options": [
          "Consider context and limitations",
          "Ignore alternative explanations",
          "Present an assumption as fact"
        ],
        "answer": 0,
        "explanation": "Context and limitations prevent overclaiming."
      },
      {
        "prompt": "How should uncertainty be communicated?",
        "options": [
          "Hide the lack of evidence",
          "State the degree of certainty precisely",
          "Remove all qualifications"
        ],
        "answer": 1,
        "explanation": "Careful qualification makes an argument more reliable."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l30",
    "unit": "C2 · Research presentation and expert defence",
    "title": "C2 · 30 · Research presentation and expert defence",
    "objective": "Build a research presentation and defend conclusions before an expert audience.",
    "vocabulary": [
      {
        "word": "thesis",
        "reading": "තීසිස්",
        "meaning": "මූලික තර්කය",
        "example": "The thesis must be clear and testable.",
        "translation": "මූලික තර්කය පැහැදිලි හා පරීක්ෂා කළ හැකි විය යුතුය."
      },
      {
        "word": "operationalization",
        "reading": "ඔපරේෂනලයිසේෂන්",
        "meaning": "මැනිය හැකි ලෙස නිර්වචනය",
        "example": "Triangulation strengthens the credibility of findings.",
        "translation": "බහු මූලාශ්‍ර සසඳා බැලීම සොයාගැනීමේ විශ්වසනීයත්වය වැඩි කරයි."
      },
      {
        "word": "triangulation",
        "reading": "ට්‍රයැංගියුලේෂන්",
        "meaning": "බහු මූලාශ්‍ර සසඳා තහවුරු කිරීම",
        "example": "Limitations should be stated before the conclusion.",
        "translation": "නිගමනයට පෙර සීමාවන් සඳහන් කළ යුතුය."
      },
      {
        "word": "robustness",
        "reading": "රොබස්ට්නස්",
        "meaning": "ප්‍රතිඵලයේ ස්ථායිතාව",
        "example": "A defence responds to the strongest objections.",
        "translation": "තර්ක ආරක්ෂාව ශක්තිමත්ම විවේචනවලට පිළිතුරු දෙයි."
      },
      {
        "word": "limitation",
        "reading": "ලිමිටේෂන්",
        "meaning": "සීමාව",
        "example": "The analysis uses “limitation” as a precise technical concept.",
        "translation": "විශ්ලේෂණයේදී “සීමාව” යන සංකල්පය නිශ්චිත විෂයමය පදයක් ලෙස භාවිත කරයි."
      },
      {
        "word": "contribution",
        "reading": "කන්ට්‍රිබියුෂන්",
        "meaning": "දායකත්වය",
        "example": "The authors explain what they mean by “contribution”.",
        "translation": "කතුවරු “දායකත්වය” යන සංකල්පයෙන් අදහස් කරන්නේ කුමක්දැයි පැහැදිලි කරති."
      },
      {
        "word": "defence",
        "reading": "ඩිෆෙන්ස්",
        "meaning": "තර්ක ආරක්ෂා කිරීම",
        "example": "Understanding “defence” helps readers interpret the findings.",
        "translation": "“තර්ක ආරක්ෂා කිරීම” තේරුම් ගැනීම ප්‍රතිඵල අර්ථකථනයට උපකාරී වේ."
      },
      {
        "word": "implication",
        "reading": "ඉම්ප්ලිකේෂන්",
        "meaning": "ප්‍රතිවිපාකය",
        "example": "The final report uses “implication” consistently.",
        "translation": "අවසාන වාර්තාවේ “ප්‍රතිවිපාකය” යන සංකල්පය එකම අර්ථයෙන් භාවිත කළ යුතුය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In expert discourse, distinguish data, interpretation and evaluation. Qualify claims according to evidence, signal perspective clearly and connect arguments without losing nuance.",
    "examples": [
      {
        "text": "The thesis must be clear and testable.",
        "reading": "ද තීසිස් මස්ට් බී ක්ලියර් ඇන්ඩ් ටෙස්ටබල්.",
        "meaning": "මූලික තර්කය පැහැදිලි හා පරීක්ෂා කළ හැකි විය යුතුය."
      },
      {
        "text": "Triangulation strengthens the credibility of findings.",
        "reading": "ට්‍රයැංගියුලේෂන් ස්ට්‍රෙන්ග්දන්ස් ද ක්‍රෙඩිබිලිටි ඔෆ් ෆයින්ඩිංස්.",
        "meaning": "බහු මූලාශ්‍ර සසඳා බැලීම සොයාගැනීමේ විශ්වසනීයත්වය වැඩි කරයි."
      },
      {
        "text": "Limitations should be stated before the conclusion.",
        "reading": "ලිමිටේෂන්ස් ෂුඩ් බී ස්ටේටඩ් බිෆෝර් ද කන්ක්ලූෂන්.",
        "meaning": "නිගමනයට පෙර සීමාවන් සඳහන් කළ යුතුය."
      },
      {
        "text": "A defence responds to the strongest objections.",
        "reading": "අ ඩිෆෙන්ස් රිස්පොන්ඩ්ස් ටු ද ස්ට්‍රොන්ගස්ට් ඔබ්ජෙක්ෂන්ස්.",
        "meaning": "තර්ක ආරක්ෂාව ශක්තිමත්ම විවේචනවලට පිළිතුරු දෙයි."
      }
    ],
    "dialogue": [
      {
        "text": "What is the study's main contribution?",
        "reading": "වොට් ඉස් ද ස්ටඩීස් මේන් කන්ට්‍රිබියුෂන්?",
        "meaning": "මෙම අධ්‍යයනයේ ප්‍රධාන දායකත්වය කුමක්ද?"
      },
      {
        "text": "A new method and a verifiable dataset.",
        "reading": "අ නියු මෙතඩ් ඇන්ඩ් අ වෙරිෆයිබල් ඩේටසෙට්.",
        "meaning": "නව ක්‍රමයක් සහ පරීක්ෂා කළ හැකි දත්ත කට්ටලයක්."
      },
      {
        "text": "How do you defend the limitations?",
        "reading": "හවු ඩූ යූ ඩිෆෙන්ඩ් ද ලිමිටේෂන්ස්?",
        "meaning": "සීමාවන් පිළිබඳව ඔබ තර්ක කරන්නේ කෙසේද?"
      },
      {
        "text": "I state them openly and explain their impact.",
        "reading": "අයි ස්ටේට් දෙම් ඕපන්ලි ඇන්ඩ් එක්ස්ප්ලේන් දෙයර් ඉම්පැක්ට්.",
        "meaning": "ඒවා විවෘතව සඳහන් කර බලපෑම පැහැදිලි කරමි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and select the most precise interpretation.",
      "audio": "The thesis must be clear and testable. Triangulation strengthens the credibility of findings. Limitations should be stated before the conclusion. A defence responds to the strongest objections.",
      "reading": "ද තීසිස් මස්ට් බී ක්ලියර් ඇන්ඩ් ටෙස්ටබල්. ට්‍රයැංගියුලේෂන් ස්ට්‍රෙන්ග්දන්ස් ද ක්‍රෙඩිබිලිටි ඔෆ් ෆයින්ඩිංස්. ලිමිටේෂන්ස් ෂුඩ් බී ස්ටේටඩ් බිෆෝර් ද කන්ක්ලූෂන්. අ ඩිෆෙන්ස් රිස්පොන්ඩ්ස් ටු ද ස්ට්‍රොන්ගස්ට් ඔබ්ජෙක්ෂන්ස්.",
      "options": [
        "Context and evidence are irrelevant.",
        "Only one interpretation is always possible.",
        "මූලික තර්කය පැහැදිලි හා පරීක්ෂා කළ හැකි විය යුතුය. බහු මූලාශ්‍ර සසඳා බැලීම සොයාගැනීමේ විශ්වසනීයත්වය වැඩි කරයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which specialist term best describes this lesson's topic?",
        "options": [
          "robustness",
          "defence",
          "thesis"
        ],
        "answer": 2,
        "explanation": "thesis is a key term in this topic."
      },
      {
        "prompt": "Choose a term that complements the central concept.",
        "options": [
          "contribution",
          "triangulation",
          "implication"
        ],
        "answer": 0,
        "explanation": "contribution is an important related concept."
      },
      {
        "prompt": "What matters most when interpreting complex evidence?",
        "options": [
          "Ignore alternative explanations",
          "Consider context and limitations",
          "Present an assumption as fact"
        ],
        "answer": 1,
        "explanation": "Context and limitations prevent overclaiming."
      },
      {
        "prompt": "How should uncertainty be communicated?",
        "options": [
          "Hide the lack of evidence",
          "Remove all qualifications",
          "State the degree of certainty precisely"
        ],
        "answer": 2,
        "explanation": "Careful qualification makes an argument more reliable."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l31",
    "unit": "C2 · Advanced rhetoric and conceptual metaphor",
    "title": "C2 · 31 · Advanced rhetoric and conceptual metaphor",
    "objective": "Analyze how rhetorical figures and conceptual metaphors guide argumentation.",
    "vocabulary": [
      {
        "word": "metaphor",
        "reading": "මෙටෆර්",
        "meaning": "රූපකය",
        "example": "A metaphor turns an abstract problem into an accessible image.",
        "translation": "රූපකය සංකීර්ණ ගැටලුවක් තේරුම්ගත හැකි රූපයක් බවට පත් කරයි."
      },
      {
        "word": "metonymy",
        "reading": "මෙටොනිමි",
        "meaning": "සම්බන්ධ පද ආදේශය",
        "example": "Metonymy links an institution to its representatives.",
        "translation": "සම්බන්ධ පද ආදේශය ආයතනයක් එහි නියෝජිතයන් සමඟ සම්බන්ධ කරයි."
      },
      {
        "word": "hyperbole",
        "reading": "හයිපර්බලි",
        "meaning": "අතිශයෝක්තිය",
        "example": "Antithesis highlights the difference between two positions.",
        "translation": "විරුද්ධ අදහස් තැබීමෙන් ස්ථාවර දෙකක වෙනස ඉස්මතු කරයි."
      },
      {
        "word": "litotes",
        "reading": "ලයිටටීස්",
        "meaning": "අවමෝක්තිය",
        "example": "Rhetorical framing affects how an audience evaluates evidence.",
        "translation": "වාග්මය රාමුව ප්‍රේක්ෂකයා සාක්ෂි ඇගයෙන ආකාරයට බලපායි."
      },
      {
        "word": "antithesis",
        "reading": "ඇන්ටිතිසිස්",
        "meaning": "විරුද්ධ අදහස් තැබීම",
        "example": "The report defines “antithesis” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “විරුද්ධ අදහස් තැබීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "parallelism",
        "reading": "පැරලලිසම්",
        "meaning": "සමාන්තර වාක්‍ය රටාව",
        "example": "The authors use “parallelism” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “සමාන්තර වාක්‍ය රටාව” යන පදය භාවිත කරති."
      },
      {
        "word": "framing",
        "reading": "ෆ්‍රේමිං",
        "meaning": "අර්ථ රාමුව සැකසීම",
        "example": "Understanding “framing” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අර්ථ රාමුව සැකසීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "argumentative move",
        "reading": "ආර්ගියුමෙන්ටටිව් මූව්",
        "meaning": "තර්කමය පියවර",
        "example": "The conclusion explains how “argumentative move” applies in this context.",
        "translation": "නිගමනයේදී “තර්කමය පියවර” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In complex expert discourse, define relationships among concepts, conditions and conclusions precisely. Distinguish facts from interpretation, state limitations, and adapt wording to the audience and communicative purpose.",
    "examples": [
      {
        "text": "A metaphor turns an abstract problem into an accessible image.",
        "reading": "අ මෙටෆර් ටර්න්ස් ඇන් ඇබ්ස්ට්‍රැක්ට් ප්‍රොබ්ලම් ඉන්ටු ඇන් ඇක්සෙසිබල් ඉමේජ්.",
        "meaning": "රූපකය සංකීර්ණ ගැටලුවක් තේරුම්ගත හැකි රූපයක් බවට පත් කරයි."
      },
      {
        "text": "Metonymy links an institution to its representatives.",
        "reading": "මෙටොනිමි ලින්ක්ස් ඇන් ඉන්ස්ටිටියුෂන් ටු ඉට්ස් රෙප්‍රසෙන්ටටිව්ස්.",
        "meaning": "සම්බන්ධ පද ආදේශය ආයතනයක් එහි නියෝජිතයන් සමඟ සම්බන්ධ කරයි."
      },
      {
        "text": "Antithesis highlights the difference between two positions.",
        "reading": "ඇන්ටිතිසිස් හයිලයිට්ස් ද ඩිෆරන්ස් බිට්වීන් ටූ පොසිෂන්ස්.",
        "meaning": "විරුද්ධ අදහස් තැබීමෙන් ස්ථාවර දෙකක වෙනස ඉස්මතු කරයි."
      },
      {
        "text": "Rhetorical framing affects how an audience evaluates evidence.",
        "reading": "රෙටොරිකල් ෆ්‍රේමිං අෆෙක්ට්ස් හවු ඇන් ඕඩියන්ස් ඉවැල්යුවේට්ස් එවිඩන්ස්.",
        "meaning": "වාග්මය රාමුව ප්‍රේක්ෂකයා සාක්ෂි ඇගයෙන ආකාරයට බලපායි."
      }
    ],
    "dialogue": [
      {
        "text": "Why use that metaphor?",
        "reading": "වයි යූස් දැට් මෙටෆර්?",
        "meaning": "ඔබ එම රූපකය භාවිත කරන්නේ ඇයි?"
      },
      {
        "text": "To make a complex relationship clearer.",
        "reading": "ටු මේක් අ කොම්ප්ලෙක්ස් රිලේෂන්ෂිප් ක්ලියර්.",
        "meaning": "සංකීර්ණ සම්බන්ධය පැහැදිලි කිරීමටයි."
      },
      {
        "text": "Can framing change the conclusion?",
        "reading": "කැන් ෆ්‍රේමිං චේන්ජ් ද කන්ක්ලූෂන්?",
        "meaning": "රාමුව නිගමනය වෙනස් කරනවාද?"
      },
      {
        "text": "It can change how the same facts are interpreted.",
        "reading": "ඉට් කැන් චේන්ජ් හවු ද සේම් ෆැක්ට්ස් ආර් ඉන්ටර්ප්‍රිටඩ්.",
        "meaning": "එකම කරුණු අර්ථකථනය කරන ආකාරය වෙනස් කළ හැක."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen to the statement and choose the most precise interpretation.",
      "audio": "A metaphor turns an abstract problem into an accessible image. Metonymy links an institution to its representatives. Antithesis highlights the difference between two positions. Rhetorical framing affects how an audience evaluates evidence.",
      "reading": "අ මෙටෆර් ටර්න්ස් ඇන් ඇබ්ස්ට්‍රැක්ට් ප්‍රොබ්ලම් ඉන්ටු ඇන් ඇක්සෙසිබල් ඉමේජ්. මෙටොනිමි ලින්ක්ස් ඇන් ඉන්ස්ටිටියුෂන් ටු ඉට්ස් රෙප්‍රසෙන්ටටිව්ස්. ඇන්ටිතිසිස් හයිලයිට්ස් ද ඩිෆරන්ස් බිට්වීන් ටූ පොසිෂන්ස්. රෙටොරිකල් ෆ්‍රේමිං අෆෙක්ට්ස් හවු ඇන් ඕඩියන්ස් ඉවැල්යුවේට්ස් එවිඩන්ස්.",
      "options": [
        "රූපකය සංකීර්ණ ගැටලුවක් තේරුම්ගත හැකි රූපයක් බවට පත් කරයි. සම්බන්ධ පද ආදේශය ආයතනයක් එහි නියෝජිතයන් සමඟ සම්බන්ධ කරයි.",
        "Context is irrelevant to interpretation.",
        "Every claim is absolutely certain."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson's topic?",
        "options": [
          "metaphor",
          "litotes",
          "framing"
        ],
        "answer": 0,
        "explanation": "metaphor is a key concept in this topic."
      },
      {
        "prompt": "Which term is most closely related to the central concept?",
        "options": [
          "hyperbole",
          "parallelism",
          "argumentative move"
        ],
        "answer": 1,
        "explanation": "parallelism is an important related concept."
      },
      {
        "prompt": "What is the best approach to a complex statement?",
        "options": [
          "Ignore alternative interpretations",
          "Present an assumption as fact",
          "Consider context and limitations"
        ],
        "answer": 2,
        "explanation": "Context and limitations help prevent unsupported conclusions."
      },
      {
        "prompt": "How should uncertainty be expressed?",
        "options": [
          "State the degree of certainty precisely",
          "Hide the lack of evidence",
          "Remove every qualification"
        ],
        "answer": 0,
        "explanation": "Precisely marking uncertainty improves reliability."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l32",
    "unit": "C2 · Contractual language and normative precision",
    "title": "C2 · 32 · Contractual language and normative precision",
    "objective": "Identify duties, exceptions and conditions in complex contractual clauses.",
    "vocabulary": [
      {
        "word": "clause",
        "reading": "ක්ලෝස්",
        "meaning": "ගිවිසුම් වගන්තිය",
        "example": "The clause takes effect after signature.",
        "translation": "අත්සන් කිරීමෙන් පසු වගන්තිය බලපැවැත්වේ."
      },
      {
        "word": "obligation",
        "reading": "ඔබ්ලිගේෂන්",
        "meaning": "බැඳීම",
        "example": "The exception applies only under the stated conditions.",
        "translation": "ව්‍යතිරේකය සඳහන් කොන්දේසි යටතේ පමණක් යෙදේ."
      },
      {
        "word": "exception",
        "reading": "එක්සෙප්ෂන්",
        "meaning": "ව්‍යතිරේකය",
        "example": "Ambiguous wording may trigger a dispute.",
        "translation": "අපැහැදිලි වචන භාවිතය ආරවුලක් ඇති කළ හැක."
      },
      {
        "word": "condition",
        "reading": "කන්ඩිෂන්",
        "meaning": "කොන්දේසිය",
        "example": "The text must comply with applicable regulations.",
        "translation": "පාඨය බලපැවැත්වෙන නීති සමඟ අනුකූල විය යුතුය."
      },
      {
        "word": "jurisdiction",
        "reading": "ජුරිස්ඩික්ෂන්",
        "meaning": "අධිකරණ බලය",
        "example": "The report defines “jurisdiction” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “අධිකරණ බලය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "nullity",
        "reading": "නලිටි",
        "meaning": "අවලංගුභාවය",
        "example": "The authors use “nullity” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “අවලංගුභාවය” යන පදය භාවිත කරති."
      },
      {
        "word": "interpretation",
        "reading": "ඉන්ටර්ප්‍රිටේෂන්",
        "meaning": "අර්ථකථනය",
        "example": "Understanding “interpretation” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අර්ථකථනය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "compliance",
        "reading": "කම්ප්ලයන්ස්",
        "meaning": "අනුකූලතාව",
        "example": "The conclusion explains how “compliance” applies in this context.",
        "translation": "නිගමනයේදී “අනුකූලතාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In complex expert discourse, define relationships among concepts, conditions and conclusions precisely. Distinguish facts from interpretation, state limitations, and adapt wording to the audience and communicative purpose.",
    "examples": [
      {
        "text": "The clause takes effect after signature.",
        "reading": "ද ක්ලෝස් ටේක්ස් ඉෆෙක්ට් ආෆ්ටර් සිග්නචර්.",
        "meaning": "අත්සන් කිරීමෙන් පසු වගන්තිය බලපැවැත්වේ."
      },
      {
        "text": "The exception applies only under the stated conditions.",
        "reading": "දි එක්සෙප්ෂන් අප්ලයිස් ඕන්ලි අන්ඩර් ද ස්ටේටඩ් කන්ඩිෂන්ස්.",
        "meaning": "ව්‍යතිරේකය සඳහන් කොන්දේසි යටතේ පමණක් යෙදේ."
      },
      {
        "text": "Ambiguous wording may trigger a dispute.",
        "reading": "ඇම්බිග්‍යුවස් වර්ඩිං මේ ට්‍රිගර් අ ඩිස්පියුට්.",
        "meaning": "අපැහැදිලි වචන භාවිතය ආරවුලක් ඇති කළ හැක."
      },
      {
        "text": "The text must comply with applicable regulations.",
        "reading": "ද ටෙක්ස්ට් මස්ට් කම්ප්ලයි විත් ඇප්ලිකබල් රෙගියුලේෂන්ස්.",
        "meaning": "පාඨය බලපැවැත්වෙන නීති සමඟ අනුකූල විය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Does this obligation have an exception?",
        "reading": "ඩස් දිස් ඔබ්ලිගේෂන් හැව් ඇන් එක්සෙප්ෂන්?",
        "meaning": "මෙම බැඳීමට ව්‍යතිරේකයක් තිබෙනවාද?"
      },
      {
        "text": "Yes, but only in exceptional circumstances.",
        "reading": "යෙස්, බට් ඕන්ලි ඉන් එක්සෙප්ෂනල් සර්කම්ස්ටැන්සිස්.",
        "meaning": "තිබෙනවා, නමුත් අසාමාන්‍ය තත්ත්වයන්හි පමණයි."
      },
      {
        "text": "Who interprets the disputed clause?",
        "reading": "හූ ඉන්ටර්ප්‍රිට්ස් ද ඩිස්පියුටඩ් ක්ලෝස්?",
        "meaning": "විවාදාත්මක වගන්තිය අර්ථකථනය කරන්නේ කවුද?"
      },
      {
        "text": "The competent authority, in accordance with the law.",
        "reading": "ද කොම්පිටන්ට් ඔතෝරිටි, ඉන් අකෝර්ඩන්ස් විත් ද ලෝ.",
        "meaning": "නීතියට අනුව බලයලත් ආයතනයයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen to the statement and choose the most precise interpretation.",
      "audio": "The clause takes effect after signature. The exception applies only under the stated conditions. Ambiguous wording may trigger a dispute. The text must comply with applicable regulations.",
      "reading": "ද ක්ලෝස් ටේක්ස් ඉෆෙක්ට් ආෆ්ටර් සිග්නචර්. දි එක්සෙප්ෂන් අප්ලයිස් ඕන්ලි අන්ඩර් ද ස්ටේටඩ් කන්ඩිෂන්ස්. ඇම්බිග්‍යුවස් වර්ඩිං මේ ට්‍රිගර් අ ඩිස්පියුට්. ද ටෙක්ස්ට් මස්ට් කම්ප්ලයි විත් ඇප්ලිකබල් රෙගියුලේෂන්ස්.",
      "options": [
        "Context is irrelevant to interpretation.",
        "අත්සන් කිරීමෙන් පසු වගන්තිය බලපැවැත්වේ. ව්‍යතිරේකය සඳහන් කොන්දේසි යටතේ පමණක් යෙදේ.",
        "Every claim is absolutely certain."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson's topic?",
        "options": [
          "condition",
          "clause",
          "interpretation"
        ],
        "answer": 1,
        "explanation": "clause is a key concept in this topic."
      },
      {
        "prompt": "Which term is most closely related to the central concept?",
        "options": [
          "exception",
          "compliance",
          "nullity"
        ],
        "answer": 2,
        "explanation": "nullity is an important related concept."
      },
      {
        "prompt": "What is the best approach to a complex statement?",
        "options": [
          "Consider context and limitations",
          "Ignore alternative interpretations",
          "Present an assumption as fact"
        ],
        "answer": 0,
        "explanation": "Context and limitations help prevent unsupported conclusions."
      },
      {
        "prompt": "How should uncertainty be expressed?",
        "options": [
          "Hide the lack of evidence",
          "State the degree of certainty precisely",
          "Remove every qualification"
        ],
        "answer": 1,
        "explanation": "Precisely marking uncertainty improves reliability."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l33",
    "unit": "C2 · Multimodal communication and semiotics",
    "title": "C2 · 33 · Multimodal communication and semiotics",
    "objective": "Interpret meaning created through the combination of text, image, sound and layout.",
    "vocabulary": [
      {
        "word": "semiotics",
        "reading": "සෙමියොටික්ස්",
        "meaning": "සංකේත විද්‍යාව",
        "example": "Element placement guides the reader's gaze.",
        "translation": "අංග සැකැස්ම පාඨකයාගේ බැල්ම යොමු කරයි."
      },
      {
        "word": "mode",
        "reading": "මෝඩ්",
        "meaning": "සන්නිවේදන මාධ්‍ය ආකාරය",
        "example": "An image can complement or challenge the text.",
        "translation": "රූපයක් පාඨය පූරණය කිරීමටත් අභියෝග කිරීමටත් හැක."
      },
      {
        "word": "visual hierarchy",
        "reading": "විෂුවල් හයිරාර්කි",
        "meaning": "දෘශ්‍ය ප්‍රමුඛතා අනුපිළිවෙළ",
        "example": "Meaning emerges through relations among different modes.",
        "translation": "විවිධ මාධ්‍ය ආකාර අතර සම්බන්ධයෙන් අර්ථය උපදියි."
      },
      {
        "word": "iconography",
        "reading": "අයිකනොග්‍රෆි",
        "meaning": "රූප සංකේත පද්ධතිය",
        "example": "Synchronizing sound and image changes the message experience.",
        "translation": "ශබ්දය හා රූපය සමමුහුර්ත කිරීම පණිවිඩයේ අත්දැකීම වෙනස් කරයි."
      },
      {
        "word": "typography",
        "reading": "ටයිපොග්‍රෆි",
        "meaning": "අකුරු සැලසුම",
        "example": "The report defines “typography” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “අකුරු සැලසුම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "composition",
        "reading": "කොම්පොසිෂන්",
        "meaning": "සංයෝජනය",
        "example": "The authors use “composition” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “සංයෝජනය” යන පදය භාවිත කරති."
      },
      {
        "word": "synchronization",
        "reading": "සින්ක්‍රනයිසේෂන්",
        "meaning": "කාල සමමුහුර්තකරණය",
        "example": "Understanding “synchronization” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “කාල සමමුහුර්තකරණය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "intermodality",
        "reading": "ඉන්ටර්මොඩැලිටි",
        "meaning": "මාධ්‍ය අතර අන්තර්ක්‍රියාව",
        "example": "The conclusion explains how “intermodality” applies in this context.",
        "translation": "නිගමනයේදී “මාධ්‍ය අතර අන්තර්ක්‍රියාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In complex expert discourse, define relationships among concepts, conditions and conclusions precisely. Distinguish facts from interpretation, state limitations, and adapt wording to the audience and communicative purpose.",
    "examples": [
      {
        "text": "Element placement guides the reader's gaze.",
        "reading": "එලිමන්ට් ප්ලේස්මන්ට් ගයිඩ්ස් ද රීඩර්ස් ගේස්.",
        "meaning": "අංග සැකැස්ම පාඨකයාගේ බැල්ම යොමු කරයි."
      },
      {
        "text": "An image can complement or challenge the text.",
        "reading": "ඇන් ඉමේජ් කැන් කොම්ප්ලිමන්ට් ඕර් චැලෙන්ජ් ද ටෙක්ස්ට්.",
        "meaning": "රූපයක් පාඨය පූරණය කිරීමටත් අභියෝග කිරීමටත් හැක."
      },
      {
        "text": "Meaning emerges through relations among different modes.",
        "reading": "මීනින් ඉමර්ජස් ත්‍රූ රිලේෂන්ස් අමං ඩිෆරන්ට් මෝඩ්ස්.",
        "meaning": "විවිධ මාධ්‍ය ආකාර අතර සම්බන්ධයෙන් අර්ථය උපදියි."
      },
      {
        "text": "Synchronizing sound and image changes the message experience.",
        "reading": "සින්ක්‍රනයිසිං සවුන්ඩ් ඇන්ඩ් ඉමේජ් චේන්ජස් ද මෙසේජ් එක්ස්පීරියන්ස්.",
        "meaning": "ශබ්දය හා රූපය සමමුහුර්ත කිරීම පණිවිඩයේ අත්දැකීම වෙනස් කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Why is the heading visually prominent?",
        "reading": "වයි ඉස් ද හෙඩිං විෂුවලි ප්‍රොමිනන්ට්?",
        "meaning": "මාතෘකාව දෘශ්‍යමය ලෙස කැපී පෙනෙන්නේ ඇයි?"
      },
      {
        "text": "It establishes the reader's entry point.",
        "reading": "ඉට් එස්ටැබ්ලිෂස් ද රීඩර්ස් එන්ට්‍රි පොයින්ට්.",
        "meaning": "එය කියවීමේ ආරම්භක ස්ථානය තීරණය කරයි."
      },
      {
        "text": "Does the photograph confirm the text?",
        "reading": "ඩස් ද ෆොටොග්‍රාෆ් කන්ෆර්ම් ද ටෙක්ස්ට්?",
        "meaning": "ඡායාරූපය පාඨය තහවුරු කරනවාද?"
      },
      {
        "text": "Not necessarily; its context is decisive.",
        "reading": "නොට් නෙසසරලි; ඉට්ස් කොන්ටෙක්ස්ට් ඉස් ඩිසයිසිව්.",
        "meaning": "අනිවාර්යයෙන්ම නැහැ; එහි සන්දර්භය තීරණාත්මකයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen to the statement and choose the most precise interpretation.",
      "audio": "Element placement guides the reader's gaze. An image can complement or challenge the text. Meaning emerges through relations among different modes. Synchronizing sound and image changes the message experience.",
      "reading": "එලිමන්ට් ප්ලේස්මන්ට් ගයිඩ්ස් ද රීඩර්ස් ගේස්. ඇන් ඉමේජ් කැන් කොම්ප්ලිමන්ට් ඕර් චැලෙන්ජ් ද ටෙක්ස්ට්. මීනින් ඉමර්ජස් ත්‍රූ රිලේෂන්ස් අමං ඩිෆරන්ට් මෝඩ්ස්. සින්ක්‍රනයිසිං සවුන්ඩ් ඇන්ඩ් ඉමේජ් චේන්ජස් ද මෙසේජ් එක්ස්පීරියන්ස්.",
      "options": [
        "Context is irrelevant to interpretation.",
        "Every claim is absolutely certain.",
        "අංග සැකැස්ම පාඨකයාගේ බැල්ම යොමු කරයි. රූපයක් පාඨය පූරණය කිරීමටත් අභියෝග කිරීමටත් හැක."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson's topic?",
        "options": [
          "iconography",
          "synchronization",
          "semiotics"
        ],
        "answer": 2,
        "explanation": "semiotics is a key concept in this topic."
      },
      {
        "prompt": "Which term is most closely related to the central concept?",
        "options": [
          "composition",
          "visual hierarchy",
          "intermodality"
        ],
        "answer": 0,
        "explanation": "composition is an important related concept."
      },
      {
        "prompt": "What is the best approach to a complex statement?",
        "options": [
          "Ignore alternative interpretations",
          "Consider context and limitations",
          "Present an assumption as fact"
        ],
        "answer": 1,
        "explanation": "Context and limitations help prevent unsupported conclusions."
      },
      {
        "prompt": "How should uncertainty be expressed?",
        "options": [
          "Hide the lack of evidence",
          "Remove every qualification",
          "State the degree of certainty precisely"
        ],
        "answer": 2,
        "explanation": "Precisely marking uncertainty improves reliability."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l34",
    "unit": "C2 · Computational linguistics and language-model bias",
    "title": "C2 · 34 · Computational linguistics and language-model bias",
    "objective": "Evaluate the limits of automated language processing and sources of systematic bias.",
    "vocabulary": [
      {
        "word": "tokenization",
        "reading": "ටෝකනයිසේෂන්",
        "meaning": "පද කොටස්වලට බෙදීම",
        "example": "A model inherits patterns present in its training data.",
        "translation": "ආකෘතිය පුහුණු දත්තවල පවතින රටා උරුම කරගනී."
      },
      {
        "word": "training corpus",
        "reading": "ට්‍රේනිං කෝර්පස්",
        "meaning": "පුහුණු දත්ත සමුදාය",
        "example": "Rare dialects may be underrepresented.",
        "translation": "දුර්ලභ උපභාෂා අඩුවෙන් නියෝජනය විය හැක."
      },
      {
        "word": "bias",
        "reading": "බයස්",
        "meaning": "පක්ෂපාතීත්වය",
        "example": "A high score does not guarantee reliability in every context.",
        "translation": "ඉහළ ලකුණක් සෑම සන්දර්භයකම විශ්වසනීයත්වය සහතික නොකරයි."
      },
      {
        "word": "hallucination",
        "reading": "හලූසිනේෂන්",
        "meaning": "ව්‍යාජ ජනනය",
        "example": "Evaluation must include diverse speech communities.",
        "translation": "ඇගයීමට විවිධ කථන ප්‍රජාවන් ඇතුළත් විය යුතුය."
      },
      {
        "word": "evaluation",
        "reading": "ඉවැල්යුවේෂන්",
        "meaning": "ඇගයීම",
        "example": "The report defines “evaluation” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ඇගයීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "generalization",
        "reading": "ජෙනරලයිසේෂන්",
        "meaning": "සාමාන්‍යකරණය",
        "example": "The authors use “generalization” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “සාමාන්‍යකරණය” යන පදය භාවිත කරති."
      },
      {
        "word": "transparency",
        "reading": "ට්‍රාන්ස්පැරන්සි",
        "meaning": "විනිවිදභාවය",
        "example": "Understanding “transparency” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “විනිවිදභාවය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "robustness",
        "reading": "රොබස්ට්නස්",
        "meaning": "ප්‍රතිරෝධී ස්ථායිතාව",
        "example": "The conclusion explains how “robustness” applies in this context.",
        "translation": "නිගමනයේදී “ප්‍රතිරෝධී ස්ථායිතාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In complex expert discourse, define relationships among concepts, conditions and conclusions precisely. Distinguish facts from interpretation, state limitations, and adapt wording to the audience and communicative purpose.",
    "examples": [
      {
        "text": "A model inherits patterns present in its training data.",
        "reading": "අ මොඩල් ඉන්හෙරිට්ස් පැටර්න්ස් ප්‍රෙසන්ට් ඉන් ඉට්ස් ට්‍රේනිං ඩේටා.",
        "meaning": "ආකෘතිය පුහුණු දත්තවල පවතින රටා උරුම කරගනී."
      },
      {
        "text": "Rare dialects may be underrepresented.",
        "reading": "රෙයාර් ඩයලෙක්ට්ස් මේ බී අන්ඩර්රෙප්‍රසෙන්ටඩ්.",
        "meaning": "දුර්ලභ උපභාෂා අඩුවෙන් නියෝජනය විය හැක."
      },
      {
        "text": "A high score does not guarantee reliability in every context.",
        "reading": "අ හයි ස්කෝර් ඩස් නොට් ගැරන්ටී රිලයබිලිටි ඉන් එව්රි කොන්ටෙක්ස්ට්.",
        "meaning": "ඉහළ ලකුණක් සෑම සන්දර්භයකම විශ්වසනීයත්වය සහතික නොකරයි."
      },
      {
        "text": "Evaluation must include diverse speech communities.",
        "reading": "ඉවැල්යුවේෂන් මස්ට් ඉන්ක්ලූඩ් ඩයිවර්ස් ස්පීච් කමියුනිටීස්.",
        "meaning": "ඇගයීමට විවිධ කථන ප්‍රජාවන් ඇතුළත් විය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "How do we test model bias?",
        "reading": "හවු ඩූ වී ටෙස්ට් මොඩල් බයස්?",
        "meaning": "ආකෘතියේ පක්ෂපාතීත්වය පරීක්ෂා කරන්නේ කෙසේද?"
      },
      {
        "text": "We test it on diverse datasets.",
        "reading": "වී ටෙස්ට් ඉට් ඔන් ඩයිවර්ස් ඩේටසෙට්ස්.",
        "meaning": "විවිධ දත්ත මත එය පරීක්ෂා කරමු."
      },
      {
        "text": "Is an explanation always accurate?",
        "reading": "ඉස් ඇන් එක්ස්ප්ලනේෂන් ඕල්වේස් ඇකියුරට්?",
        "meaning": "පැහැදිලි කිරීම සැමවිටම නිවැරදිද?"
      },
      {
        "text": "No; results need independent verification.",
        "reading": "නෝ; රිසල්ට්ස් නීඩ් ඉන්ඩිපෙන්ඩන්ට් වෙරිෆිකේෂන්.",
        "meaning": "නැහැ; ප්‍රතිඵල ස්වාධීනව පරීක්ෂා කළ යුතුයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen to the statement and choose the most precise interpretation.",
      "audio": "A model inherits patterns present in its training data. Rare dialects may be underrepresented. A high score does not guarantee reliability in every context. Evaluation must include diverse speech communities.",
      "reading": "අ මොඩල් ඉන්හෙරිට්ස් පැටර්න්ස් ප්‍රෙසන්ට් ඉන් ඉට්ස් ට්‍රේනිං ඩේටා. රෙයාර් ඩයලෙක්ට්ස් මේ බී අන්ඩර්රෙප්‍රසෙන්ටඩ්. අ හයි ස්කෝර් ඩස් නොට් ගැරන්ටී රිලයබිලිටි ඉන් එව්රි කොන්ටෙක්ස්ට්. ඉවැල්යුවේෂන් මස්ට් ඉන්ක්ලූඩ් ඩයිවර්ස් ස්පීච් කමියුනිටීස්.",
      "options": [
        "ආකෘතිය පුහුණු දත්තවල පවතින රටා උරුම කරගනී. දුර්ලභ උපභාෂා අඩුවෙන් නියෝජනය විය හැක.",
        "Context is irrelevant to interpretation.",
        "Every claim is absolutely certain."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson's topic?",
        "options": [
          "tokenization",
          "hallucination",
          "transparency"
        ],
        "answer": 0,
        "explanation": "tokenization is a key concept in this topic."
      },
      {
        "prompt": "Which term is most closely related to the central concept?",
        "options": [
          "bias",
          "generalization",
          "robustness"
        ],
        "answer": 1,
        "explanation": "generalization is an important related concept."
      },
      {
        "prompt": "What is the best approach to a complex statement?",
        "options": [
          "Ignore alternative interpretations",
          "Present an assumption as fact",
          "Consider context and limitations"
        ],
        "answer": 2,
        "explanation": "Context and limitations help prevent unsupported conclusions."
      },
      {
        "prompt": "How should uncertainty be expressed?",
        "options": [
          "State the degree of certainty precisely",
          "Hide the lack of evidence",
          "Remove every qualification"
        ],
        "answer": 0,
        "explanation": "Precisely marking uncertainty improves reliability."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l35",
    "unit": "C2 · Register shifting and strategic code-switching",
    "title": "C2 · 35 · Register shifting and strategic code-switching",
    "objective": "Adapt linguistic register to audience, situation and professional role.",
    "vocabulary": [
      {
        "word": "register",
        "reading": "රෙජිස්ටර්",
        "meaning": "භාෂා භාවිත මට්ටම",
        "example": "Register shifts according to the interlocutor.",
        "translation": "සංවාදකයා අනුව භාෂා භාවිත මට්ටම වෙනස් වේ."
      },
      {
        "word": "code-switching",
        "reading": "කෝඩ් ස්විචිං",
        "meaning": "භාෂා අතර මාරුවීම",
        "example": "Code-switching can signal group affiliation.",
        "translation": "භාෂා මාරුවීම කණ්ඩායමකට අයත් බව පෙන්විය හැක."
      },
      {
        "word": "stylistic consistency",
        "reading": "ස්ටයිලිස්ටික් කන්සිස්ටන්සි",
        "meaning": "ශෛලීය අඛණ්ඩතාව",
        "example": "Jargon helps only when the audience understands it.",
        "translation": "ප්‍රේක්ෂකයාට තේරේ නම් පමණක් පාරිභාෂික භාෂාව ප්‍රයෝජනවත්ය."
      },
      {
        "word": "formality",
        "reading": "ෆෝමැලිටි",
        "meaning": "විධිමත්භාවය",
        "example": "Consistency does not mean refusing to adapt.",
        "translation": "අඛණ්ඩතාව යනු අනුවර්තනය නොකිරීම නොවේ."
      },
      {
        "word": "colloquialism",
        "reading": "කලෝකුවියලිසම්",
        "meaning": "කථන ව්‍යවහාරය",
        "example": "The report defines “colloquialism” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “කථන ව්‍යවහාරය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "professional jargon",
        "reading": "ප්‍රොෆෙෂනල් ජාර්ගන්",
        "meaning": "වෘත්තීය පාරිභාෂික භාෂාව",
        "example": "The authors use “professional jargon” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “වෘත්තීය පාරිභාෂික භාෂාව” යන පදය භාවිත කරති."
      },
      {
        "word": "accommodation",
        "reading": "අකමඩේෂන්",
        "meaning": "අනුවර්තනය",
        "example": "Understanding “accommodation” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අනුවර්තනය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "identity marker",
        "reading": "අයිඩෙන්ටිටි මාකර්",
        "meaning": "අනන්‍යතා සංඥාව",
        "example": "The conclusion explains how “identity marker” applies in this context.",
        "translation": "නිගමනයේදී “අනන්‍යතා සංඥාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In complex expert discourse, define relationships among concepts, conditions and conclusions precisely. Distinguish facts from interpretation, state limitations, and adapt wording to the audience and communicative purpose.",
    "examples": [
      {
        "text": "Register shifts according to the interlocutor.",
        "reading": "රෙජිස්ටර් ෂිෆ්ට්ස් අකෝර්ඩිං ටු දි ඉන්ටර්ලොකියුටර්.",
        "meaning": "සංවාදකයා අනුව භාෂා භාවිත මට්ටම වෙනස් වේ."
      },
      {
        "text": "Code-switching can signal group affiliation.",
        "reading": "කෝඩ් ස්විචිං කැන් සිග්නල් ගෲප් අෆිලියේෂන්.",
        "meaning": "භාෂා මාරුවීම කණ්ඩායමකට අයත් බව පෙන්විය හැක."
      },
      {
        "text": "Jargon helps only when the audience understands it.",
        "reading": "ජාර්ගන් හෙල්ප්ස් ඕන්ලි වෙන් දි ඕඩියන්ස් අන්ඩර්ස්ටෑන්ඩ්ස් ඉට්.",
        "meaning": "ප්‍රේක්ෂකයාට තේරේ නම් පමණක් පාරිභාෂික භාෂාව ප්‍රයෝජනවත්ය."
      },
      {
        "text": "Consistency does not mean refusing to adapt.",
        "reading": "කන්සිස්ටන්සි ඩස් නොට් මීන් රිෆියුසිං ටු අඩැප්ට්.",
        "meaning": "අඛණ්ඩතාව යනු අනුවර්තනය නොකිරීම නොවේ."
      }
    ],
    "dialogue": [
      {
        "text": "Should we use specialist jargon?",
        "reading": "ෂුඩ් වී යූස් ස්පෙෂලිස්ට් ජාර්ගන්?",
        "meaning": "වෘත්තීය පාරිභාෂික භාෂාව භාවිත කළ යුතුද?"
      },
      {
        "text": "Only if the audience knows it.",
        "reading": "ඕන්ලි ඉෆ් දි ඕඩියන්ස් නොස් ඉට්.",
        "meaning": "ප්‍රේක්ෂකයන්ට හුරු නම් පමණයි."
      },
      {
        "text": "Why did you switch languages?",
        "reading": "වයි ඩිඩ් යූ ස්විච් ලැන්ග්විජස්?",
        "meaning": "ඔබ වෙනත් භාෂාවකට මාරු වූයේ ඇයි?"
      },
      {
        "text": "I used it to emphasize a particular identity.",
        "reading": "අයි යූස්ඩ් ඉට් ටු එම්ෆසයිස් අ පර්ටිකියුලර් අයිඩෙන්ටිටි.",
        "meaning": "එමඟින් විශේෂ අනන්‍යතාවක් අවධාරණය කළා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen to the statement and choose the most precise interpretation.",
      "audio": "Register shifts according to the interlocutor. Code-switching can signal group affiliation. Jargon helps only when the audience understands it. Consistency does not mean refusing to adapt.",
      "reading": "රෙජිස්ටර් ෂිෆ්ට්ස් අකෝර්ඩිං ටු දි ඉන්ටර්ලොකියුටර්. කෝඩ් ස්විචිං කැන් සිග්නල් ගෲප් අෆිලියේෂන්. ජාර්ගන් හෙල්ප්ස් ඕන්ලි වෙන් දි ඕඩියන්ස් අන්ඩර්ස්ටෑන්ඩ්ස් ඉට්. කන්සිස්ටන්සි ඩස් නොට් මීන් රිෆියුසිං ටු අඩැප්ට්.",
      "options": [
        "Context is irrelevant to interpretation.",
        "සංවාදකයා අනුව භාෂා භාවිත මට්ටම වෙනස් වේ. භාෂා මාරුවීම කණ්ඩායමකට අයත් බව පෙන්විය හැක.",
        "Every claim is absolutely certain."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson's topic?",
        "options": [
          "formality",
          "register",
          "accommodation"
        ],
        "answer": 1,
        "explanation": "register is a key concept in this topic."
      },
      {
        "prompt": "Which term is most closely related to the central concept?",
        "options": [
          "stylistic consistency",
          "identity marker",
          "professional jargon"
        ],
        "answer": 2,
        "explanation": "professional jargon is an important related concept."
      },
      {
        "prompt": "What is the best approach to a complex statement?",
        "options": [
          "Consider context and limitations",
          "Ignore alternative interpretations",
          "Present an assumption as fact"
        ],
        "answer": 0,
        "explanation": "Context and limitations help prevent unsupported conclusions."
      },
      {
        "prompt": "How should uncertainty be expressed?",
        "options": [
          "Hide the lack of evidence",
          "State the degree of certainty precisely",
          "Remove every qualification"
        ],
        "answer": 1,
        "explanation": "Precisely marking uncertainty improves reliability."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l36",
    "unit": "C2 · Academic abstracts and project proposals",
    "title": "C2 · 36 · Academic abstracts and project proposals",
    "objective": "Present a research problem, method, contribution and expected impact concisely.",
    "vocabulary": [
      {
        "word": "abstract",
        "reading": "ඇබ්ස්ට්‍රැක්ට්",
        "meaning": "සාරාංශය",
        "example": "The abstract clearly identifies the problem and research question.",
        "translation": "සාරාංශය ගැටලුව හා පර්යේෂණ ප්‍රශ්නය පැහැදිලිව වෙන් කරයි."
      },
      {
        "word": "research question",
        "reading": "රිසර්ච් ක්වෙස්චන්",
        "meaning": "පර්යේෂණ ප්‍රශ්නය",
        "example": "The methodology must match the project's objectives.",
        "translation": "ක්‍රමවේදය ව්‍යාපෘති අරමුණුවලට ගැළපිය යුතුය."
      },
      {
        "word": "methodology",
        "reading": "මෙතඩොලොජි",
        "meaning": "ක්‍රමවේදය",
        "example": "The proposal explains why the resources are necessary.",
        "translation": "යෝජනාව සම්පත් අවශ්‍ය වන්නේ ඇයිදැයි පැහැදිලි කරයි."
      },
      {
        "word": "contribution",
        "reading": "කන්ට්‍රිබියුෂන්",
        "meaning": "දායකත්වය",
        "example": "Impact should be described through measurable indicators.",
        "translation": "බලපෑම මැනිය හැකි දර්ශකවලින් විස්තර කළ යුතුය."
      },
      {
        "word": "feasibility",
        "reading": "ෆීසිබිලිටි",
        "meaning": "ක්‍රියාත්මක කළ හැකි බව",
        "example": "The report defines “feasibility” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ක්‍රියාත්මක කළ හැකි බව” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "budget justification",
        "reading": "බජට් ජස්ටිෆිකේෂන්",
        "meaning": "අයවැය හේතු දැක්වීම",
        "example": "The authors use “budget justification” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “අයවැය හේතු දැක්වීම” යන පදය භාවිත කරති."
      },
      {
        "word": "dissemination",
        "reading": "ඩිසෙමිනේෂන්",
        "meaning": "දැනුම ප්‍රචාරය",
        "example": "Understanding “dissemination” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “දැනුම ප්‍රචාරය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "impact",
        "reading": "ඉම්පැක්ට්",
        "meaning": "බලපෑම",
        "example": "The conclusion explains how “impact” applies in this context.",
        "translation": "නිගමනයේදී “බලපෑම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In complex expert discourse, define relationships among concepts, conditions and conclusions precisely. Distinguish facts from interpretation, state limitations, and adapt wording to the audience and communicative purpose.",
    "examples": [
      {
        "text": "The abstract clearly identifies the problem and research question.",
        "reading": "දි ඇබ්ස්ට්‍රැක්ට් ක්ලියර්ලි අයිඩෙන්ටිෆයිස් ද ප්‍රොබ්ලම් ඇන්ඩ් රිසර්ච් ක්වෙස්චන්.",
        "meaning": "සාරාංශය ගැටලුව හා පර්යේෂණ ප්‍රශ්නය පැහැදිලිව වෙන් කරයි."
      },
      {
        "text": "The methodology must match the project's objectives.",
        "reading": "ද මෙතඩොලොජි මස්ට් මැච් ද ප්‍රොජෙක්ට්ස් ඔබ්ජෙක්ටිව්ස්.",
        "meaning": "ක්‍රමවේදය ව්‍යාපෘති අරමුණුවලට ගැළපිය යුතුය."
      },
      {
        "text": "The proposal explains why the resources are necessary.",
        "reading": "ද ප්‍රපෝසල් එක්ස්ප්ලේන්ස් වයි ද රිසෝර්සිස් ආ නෙසසරි.",
        "meaning": "යෝජනාව සම්පත් අවශ්‍ය වන්නේ ඇයිදැයි පැහැදිලි කරයි."
      },
      {
        "text": "Impact should be described through measurable indicators.",
        "reading": "ඉම්පැක්ට් ෂුඩ් බී ඩිස්ක්‍රයිබ්ඩ් ත්‍රූ මෙෂරබල් ඉන්ඩිකේටර්ස්.",
        "meaning": "බලපෑම මැනිය හැකි දර්ශකවලින් විස්තර කළ යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "What is the project's main contribution?",
        "reading": "වොට් ඉස් ද ප්‍රොජෙක්ට්ස් මේන් කන්ට්‍රිබියුෂන්?",
        "meaning": "ව්‍යාපෘතියේ ප්‍රධාන දායකත්වය කුමක්ද?"
      },
      {
        "text": "A new method and an open dataset.",
        "reading": "අ නියු මෙතඩ් ඇන්ඩ් ඇන් ඕපන් ඩේටසෙට්.",
        "meaning": "නව ක්‍රමයක් සහ විවෘත දත්ත කට්ටලයක්."
      },
      {
        "text": "How do you demonstrate feasibility?",
        "reading": "හවු ඩූ යූ ඩෙමන්ස්ට්‍රේට් ෆීසිබිලිටි?",
        "meaning": "ක්‍රියාත්මක කළ හැකි බව පෙන්වන්නේ කෙසේද?"
      },
      {
        "text": "With clear timelines, resources and measures.",
        "reading": "විත් ක්ලියර් ටයිම්ලයින්ස්, රිසෝර්සිස් ඇන්ඩ් මෙෂර්ස්.",
        "meaning": "පැහැදිලි කාලසීමා, සම්පත් හා මිනුම් මඟින්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen to the statement and choose the most precise interpretation.",
      "audio": "The abstract clearly identifies the problem and research question. The methodology must match the project's objectives. The proposal explains why the resources are necessary. Impact should be described through measurable indicators.",
      "reading": "දි ඇබ්ස්ට්‍රැක්ට් ක්ලියර්ලි අයිඩෙන්ටිෆයිස් ද ප්‍රොබ්ලම් ඇන්ඩ් රිසර්ච් ක්වෙස්චන්. ද මෙතඩොලොජි මස්ට් මැච් ද ප්‍රොජෙක්ට්ස් ඔබ්ජෙක්ටිව්ස්. ද ප්‍රපෝසල් එක්ස්ප්ලේන්ස් වයි ද රිසෝර්සිස් ආ නෙසසරි. ඉම්පැක්ට් ෂුඩ් බී ඩිස්ක්‍රයිබ්ඩ් ත්‍රූ මෙෂරබල් ඉන්ඩිකේටර්ස්.",
      "options": [
        "Context is irrelevant to interpretation.",
        "Every claim is absolutely certain.",
        "සාරාංශය ගැටලුව හා පර්යේෂණ ප්‍රශ්නය පැහැදිලිව වෙන් කරයි. ක්‍රමවේදය ව්‍යාපෘති අරමුණුවලට ගැළපිය යුතුය."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson's topic?",
        "options": [
          "contribution",
          "dissemination",
          "abstract"
        ],
        "answer": 2,
        "explanation": "abstract is a key concept in this topic."
      },
      {
        "prompt": "Which term is most closely related to the central concept?",
        "options": [
          "budget justification",
          "methodology",
          "impact"
        ],
        "answer": 0,
        "explanation": "budget justification is an important related concept."
      },
      {
        "prompt": "What is the best approach to a complex statement?",
        "options": [
          "Ignore alternative interpretations",
          "Consider context and limitations",
          "Present an assumption as fact"
        ],
        "answer": 1,
        "explanation": "Context and limitations help prevent unsupported conclusions."
      },
      {
        "prompt": "How should uncertainty be expressed?",
        "options": [
          "Hide the lack of evidence",
          "Remove every qualification",
          "State the degree of certainty precisely"
        ],
        "answer": 2,
        "explanation": "Precisely marking uncertainty improves reliability."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l37",
    "unit": "C2 · Negotiation discourse and managing concessions",
    "title": "C2 · 37 · Negotiation discourse and managing concessions",
    "objective": "Frame proposals, counterproposals and conditions while maintaining working relationships.",
    "vocabulary": [
      {
        "word": "concession",
        "reading": "කන්සෙෂන්",
        "meaning": "සහනයක් ලබාදීම",
        "example": "A concession should be linked to clear reciprocity.",
        "translation": "සහනයක් පැහැදිලි ප්‍රතිලාභයක් සමඟ සම්බන්ධ කළ යුතුය."
      },
      {
        "word": "counterproposal",
        "reading": "කවුන්ටර්ප්‍රපෝසල්",
        "meaning": "ප්‍රති යෝජනාව",
        "example": "Shared interests create room for compromise.",
        "translation": "පොදු උනන්දුව සම්මුතියකට ඉඩ සලසයි."
      },
      {
        "word": "starting position",
        "reading": "ස්ටාර්ටිං පොසිෂන්",
        "meaning": "ආරම්භක ස්ථාවරය",
        "example": "A counterproposal changes the terms, not the purpose of the discussion.",
        "translation": "ප්‍රති යෝජනාව සාකච්ඡාවේ අරමුණ නොව කොන්දේසි වෙනස් කරයි."
      },
      {
        "word": "shared interest",
        "reading": "ෂෙයර්ඩ් ඉන්ටරස්ට්",
        "meaning": "පොදු උනන්දුව",
        "example": "Consent must be recorded precisely.",
        "translation": "එකඟතාව නිවැරදිව ලේඛනගත කළ යුතුය."
      },
      {
        "word": "fallback option",
        "reading": "ෆෝල්බැක් ඔප්ෂන්",
        "meaning": "විකල්ප සැලැස්ම",
        "example": "The report defines “fallback option” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “විකල්ප සැලැස්ම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "conditionality",
        "reading": "කන්ඩිෂනැලිටි",
        "meaning": "කොන්දේසි මත තැබීම",
        "example": "The authors use “conditionality” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “කොන්දේසි මත තැබීම” යන පදය භාවිත කරති."
      },
      {
        "word": "deadlock-breaking",
        "reading": "ඩෙඩ්ලොක් බ්‍රේකිං",
        "meaning": "අවහිරය ඉවත් කිරීම",
        "example": "Understanding “deadlock-breaking” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අවහිරය ඉවත් කිරීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "consent",
        "reading": "කන්සෙන්ට්",
        "meaning": "එකඟතාව",
        "example": "The conclusion explains how “consent” applies in this context.",
        "translation": "නිගමනයේදී “එකඟතාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In complex expert discourse, define relationships among concepts, conditions and conclusions precisely. Distinguish facts from interpretation, state limitations, and adapt wording to the audience and communicative purpose.",
    "examples": [
      {
        "text": "A concession should be linked to clear reciprocity.",
        "reading": "අ කන්සෙෂන් ෂුඩ් බී ලින්ක්ඩ් ටු ක්ලියර් රෙසිප්‍රොසිටි.",
        "meaning": "සහනයක් පැහැදිලි ප්‍රතිලාභයක් සමඟ සම්බන්ධ කළ යුතුය."
      },
      {
        "text": "Shared interests create room for compromise.",
        "reading": "ෂෙයර්ඩ් ඉන්ටරස්ට්ස් ක්‍රියේට් රූම් ෆෝර් කොම්ප්‍රමයිස්.",
        "meaning": "පොදු උනන්දුව සම්මුතියකට ඉඩ සලසයි."
      },
      {
        "text": "A counterproposal changes the terms, not the purpose of the discussion.",
        "reading": "අ කවුන්ටර්ප්‍රපෝසල් චේන්ජස් ද ටර්ම්ස්, නොට් ද පර්පස් ඔෆ් ද ඩිස්කෂන්.",
        "meaning": "ප්‍රති යෝජනාව සාකච්ඡාවේ අරමුණ නොව කොන්දේසි වෙනස් කරයි."
      },
      {
        "text": "Consent must be recorded precisely.",
        "reading": "කන්සෙන්ට් මස්ට් බී රිකෝර්ඩඩ් ප්‍රිසයිස්ලි.",
        "meaning": "එකඟතාව නිවැරදිව ලේඛනගත කළ යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Could we offer a different condition?",
        "reading": "කුඩ් වී ඔෆර් අ ඩිෆරන්ට් කන්ඩිෂන්?",
        "meaning": "වෙනස් කොන්දේසියක් ඉදිරිපත් කළ හැකිද?"
      },
      {
        "text": "We could, if both sides benefit.",
        "reading": "වී කුඩ්, ඉෆ් බෝත් සයිඩ්ස් බෙනිෆිට්.",
        "meaning": "දෙපාර්ශ්වයටම ප්‍රතිලාභයක් තිබේ නම් හැකියි."
      },
      {
        "text": "What would you expect in return?",
        "reading": "වොට් වුඩ් යූ එක්ස්පෙක්ට් ඉන් රිටර්න්?",
        "meaning": "ඒ වෙනුවට ඔබ බලාපොරොත්තු වන්නේ කුමක්ද?"
      },
      {
        "text": "A reasonable deadline and written confirmation.",
        "reading": "අ රීසනබල් ඩෙඩ්ලයින් ඇන්ඩ් රිටන් කන්ෆර්මේෂන්.",
        "meaning": "සාධාරණ කාලසීමාවක් සහ ලිඛිත තහවුරු කිරීමක්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen to the statement and choose the most precise interpretation.",
      "audio": "A concession should be linked to clear reciprocity. Shared interests create room for compromise. A counterproposal changes the terms, not the purpose of the discussion. Consent must be recorded precisely.",
      "reading": "අ කන්සෙෂන් ෂුඩ් බී ලින්ක්ඩ් ටු ක්ලියර් රෙසිප්‍රොසිටි. ෂෙයර්ඩ් ඉන්ටරස්ට්ස් ක්‍රියේට් රූම් ෆෝර් කොම්ප්‍රමයිස්. අ කවුන්ටර්ප්‍රපෝසල් චේන්ජස් ද ටර්ම්ස්, නොට් ද පර්පස් ඔෆ් ද ඩිස්කෂන්. කන්සෙන්ට් මස්ට් බී රිකෝර්ඩඩ් ප්‍රිසයිස්ලි.",
      "options": [
        "සහනයක් පැහැදිලි ප්‍රතිලාභයක් සමඟ සම්බන්ධ කළ යුතුය. පොදු උනන්දුව සම්මුතියකට ඉඩ සලසයි.",
        "Context is irrelevant to interpretation.",
        "Every claim is absolutely certain."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson's topic?",
        "options": [
          "concession",
          "shared interest",
          "deadlock-breaking"
        ],
        "answer": 0,
        "explanation": "concession is a key concept in this topic."
      },
      {
        "prompt": "Which term is most closely related to the central concept?",
        "options": [
          "starting position",
          "conditionality",
          "consent"
        ],
        "answer": 1,
        "explanation": "conditionality is an important related concept."
      },
      {
        "prompt": "What is the best approach to a complex statement?",
        "options": [
          "Ignore alternative interpretations",
          "Present an assumption as fact",
          "Consider context and limitations"
        ],
        "answer": 2,
        "explanation": "Context and limitations help prevent unsupported conclusions."
      },
      {
        "prompt": "How should uncertainty be expressed?",
        "options": [
          "State the degree of certainty precisely",
          "Hide the lack of evidence",
          "Remove every qualification"
        ],
        "answer": 0,
        "explanation": "Precisely marking uncertainty improves reliability."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l38",
    "unit": "C2 · Syntactic ambiguity and scope of meaning",
    "title": "C2 · 38 · Syntactic ambiguity and scope of meaning",
    "objective": "Resolve ambiguity caused by word order, attachment and operator scope.",
    "vocabulary": [
      {
        "word": "scope",
        "reading": "ස්කෝප්",
        "meaning": "අර්ථ බලපරාසය",
        "example": "Word order can alter the scope of negation.",
        "translation": "වචන අනුපිළිවෙළ නිෂේධයේ අර්ථ බලපරාසය වෙනස් කළ හැක."
      },
      {
        "word": "attachment",
        "reading": "අටැච්මන්ට්",
        "meaning": "වාක්‍ය අංග සම්බන්ධ කිරීම",
        "example": "A relative clause may have two possible attachments.",
        "translation": "සම්බන්ධක උපවාක්‍යයකට සම්බන්ධ විය හැකි ආකාර දෙකක් තිබිය හැක."
      },
      {
        "word": "ambiguity",
        "reading": "ඇම්බිග්‍යුවිටි",
        "meaning": "ද්විඅර්ථතාව",
        "example": "Context often resolves syntactic ambiguity.",
        "translation": "සන්දර්භය බොහෝවිට වාක්‍ය ව්‍යුහයේ ද්විඅර්ථතාව විසඳයි."
      },
      {
        "word": "relative clause",
        "reading": "රෙලටිව් ක්ලෝස්",
        "meaning": "සම්බන්ධක උපවාක්‍යය",
        "example": "A paraphrase exposes the difference between readings.",
        "translation": "වෙනත් වචනවලින් දැක්වීම කියවීම් දෙකේ වෙනස හෙළි කරයි."
      },
      {
        "word": "negation",
        "reading": "නිගේෂන්",
        "meaning": "නිෂේධය",
        "example": "The report defines “negation” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “නිෂේධය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "quantifier",
        "reading": "ක්වොන්ටිෆයර්",
        "meaning": "ප්‍රමාණ නිර්ණායකය",
        "example": "The authors use “quantifier” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ප්‍රමාණ නිර්ණායකය” යන පදය භාවිත කරති."
      },
      {
        "word": "reference",
        "reading": "රෙෆරන්ස්",
        "meaning": "යොමුව",
        "example": "Understanding “reference” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “යොමුව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "paraphrase",
        "reading": "පැරෆ්‍රේස්",
        "meaning": "වෙනත් වචනවලින් දැක්වීම",
        "example": "The conclusion explains how “paraphrase” applies in this context.",
        "translation": "නිගමනයේදී “වෙනත් වචනවලින් දැක්වීම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In complex expert discourse, define relationships among concepts, conditions and conclusions precisely. Distinguish facts from interpretation, state limitations, and adapt wording to the audience and communicative purpose.",
    "examples": [
      {
        "text": "Word order can alter the scope of negation.",
        "reading": "වර්ඩ් ඕඩර් කැන් ඕල්ටර් ද ස්කෝප් ඔෆ් නිගේෂන්.",
        "meaning": "වචන අනුපිළිවෙළ නිෂේධයේ අර්ථ බලපරාසය වෙනස් කළ හැක."
      },
      {
        "text": "A relative clause may have two possible attachments.",
        "reading": "අ රෙලටිව් ක්ලෝස් මේ හැව් ටූ පොසිබල් අටැච්මන්ට්ස්.",
        "meaning": "සම්බන්ධක උපවාක්‍යයකට සම්බන්ධ විය හැකි ආකාර දෙකක් තිබිය හැක."
      },
      {
        "text": "Context often resolves syntactic ambiguity.",
        "reading": "කොන්ටෙක්ස්ට් ඔෆන් රිසෝල්ව්ස් සින්ටැක්ටික් ඇම්බිග්‍යුවිටි.",
        "meaning": "සන්දර්භය බොහෝවිට වාක්‍ය ව්‍යුහයේ ද්විඅර්ථතාව විසඳයි."
      },
      {
        "text": "A paraphrase exposes the difference between readings.",
        "reading": "අ පැරෆ්‍රේස් එක්ස්පෝසස් ද ඩිෆරන්ස් බිට්වීන් රීඩිංස්.",
        "meaning": "වෙනත් වචනවලින් දැක්වීම කියවීම් දෙකේ වෙනස හෙළි කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Does the sentence have two readings?",
        "reading": "ඩස් ද සෙන්ටන්ස් හැව් ටූ රීඩිංස්?",
        "meaning": "වාක්‍යයට අර්ථකථන දෙකක් තිබෙනවාද?"
      },
      {
        "text": "Yes; it depends on how the subordinate clause attaches.",
        "reading": "යෙස්; ඉට් ඩිපෙන්ඩ්ස් ඔන් හවු ද සබෝර්ඩිනට් ක්ලෝස් අටැචස්.",
        "meaning": "ඔව්; යටත් උපවාක්‍යය සම්බන්ධ කරන ආකාරය මත රඳා පවතී."
      },
      {
        "text": "How can we remove the ambiguity?",
        "reading": "හවු කැන් වී රිමූව් දි ඇම්බිග්‍යුවිටි?",
        "meaning": "අපැහැදිලි බව ඉවත් කරන්නේ කෙසේද?"
      },
      {
        "text": "We can rephrase the statement and name the referent.",
        "reading": "වී කැන් රිෆ්‍රේස් ද ස්ටේට්මන්ට් ඇන්ඩ් නේම් ද රෙෆරන්ට්.",
        "meaning": "ප්‍රකාශය නැවත සකස් කර යොමුව පැහැදිලි කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen to the statement and choose the most precise interpretation.",
      "audio": "Word order can alter the scope of negation. A relative clause may have two possible attachments. Context often resolves syntactic ambiguity. A paraphrase exposes the difference between readings.",
      "reading": "වර්ඩ් ඕඩර් කැන් ඕල්ටර් ද ස්කෝප් ඔෆ් නිගේෂන්. අ රෙලටිව් ක්ලෝස් මේ හැව් ටූ පොසිබල් අටැච්මන්ට්ස්. කොන්ටෙක්ස්ට් ඔෆන් රිසෝල්ව්ස් සින්ටැක්ටික් ඇම්බිග්‍යුවිටි. අ පැරෆ්‍රේස් එක්ස්පෝසස් ද ඩිෆරන්ස් බිට්වීන් රීඩිංස්.",
      "options": [
        "Context is irrelevant to interpretation.",
        "වචන අනුපිළිවෙළ නිෂේධයේ අර්ථ බලපරාසය වෙනස් කළ හැක. සම්බන්ධක උපවාක්‍යයකට සම්බන්ධ විය හැකි ආකාර දෙකක් තිබිය හැක.",
        "Every claim is absolutely certain."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson's topic?",
        "options": [
          "relative clause",
          "scope",
          "reference"
        ],
        "answer": 1,
        "explanation": "scope is a key concept in this topic."
      },
      {
        "prompt": "Which term is most closely related to the central concept?",
        "options": [
          "ambiguity",
          "paraphrase",
          "quantifier"
        ],
        "answer": 2,
        "explanation": "quantifier is an important related concept."
      },
      {
        "prompt": "What is the best approach to a complex statement?",
        "options": [
          "Consider context and limitations",
          "Ignore alternative interpretations",
          "Present an assumption as fact"
        ],
        "answer": 0,
        "explanation": "Context and limitations help prevent unsupported conclusions."
      },
      {
        "prompt": "How should uncertainty be expressed?",
        "options": [
          "Hide the lack of evidence",
          "State the degree of certainty precisely",
          "Remove every qualification"
        ],
        "answer": 1,
        "explanation": "Precisely marking uncertainty improves reliability."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l39",
    "unit": "C2 · Historical semantics and meaning change",
    "title": "C2 · 39 · Historical semantics and meaning change",
    "objective": "Explain how word meanings evolve across time, communities and patterns of use.",
    "vocabulary": [
      {
        "word": "semantic change",
        "reading": "සෙමැන්ටික් චේන්ජ්",
        "meaning": "අර්ථමය වෙනස්වීම",
        "example": "A word's meaning may narrow across generations.",
        "translation": "පරම්පරා හරහා වචනයක අර්ථය පටු විය හැක."
      },
      {
        "word": "narrowing",
        "reading": "නැරෝවිං",
        "meaning": "අර්ථය පටුවීම",
        "example": "A loanword often acquires a new local meaning.",
        "translation": "ණයට ගත් වචනයකට බොහෝවිට නව දේශීය අර්ථයක් ලැබේ."
      },
      {
        "word": "broadening",
        "reading": "බ්‍රෝඩනිං",
        "meaning": "අර්ථය පුළුල් වීම",
        "example": "Etymology does not necessarily determine present usage.",
        "translation": "වචන මූල ඉතිහාසය අද භාවිතය අනිවාර්යයෙන් තීරණය නොකරයි."
      },
      {
        "word": "pejoration",
        "reading": "පෙජරේෂන්",
        "meaning": "අර්ථය පහත් වීම",
        "example": "Change must be demonstrated through historical sources.",
        "translation": "වෙනස්වීම ඉතිහාස මූලාශ්‍ර මඟින් සනාථ කළ යුතුය."
      },
      {
        "word": "amelioration",
        "reading": "අමීලියරේෂන්",
        "meaning": "අර්ථය උසස් වීම",
        "example": "The report defines “amelioration” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “අර්ථය උසස් වීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "etymology",
        "reading": "එටිමොලොජි",
        "meaning": "වචන මූල ඉතිහාසය",
        "example": "The authors use “etymology” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “වචන මූල ඉතිහාසය” යන පදය භාවිත කරති."
      },
      {
        "word": "loanword",
        "reading": "ලෝන්වර්ඩ්",
        "meaning": "ණයට ගත් වචනය",
        "example": "Understanding “loanword” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “ණයට ගත් වචනය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "folk etymology",
        "reading": "ෆෝක් එටිමොලොජි",
        "meaning": "ජනප්‍රිය මූල අර්ථකථනය",
        "example": "The conclusion explains how “folk etymology” applies in this context.",
        "translation": "නිගමනයේදී “ජනප්‍රිය මූල අර්ථකථනය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In complex expert discourse, define relationships among concepts, conditions and conclusions precisely. Distinguish facts from interpretation, state limitations, and adapt wording to the audience and communicative purpose.",
    "examples": [
      {
        "text": "A word's meaning may narrow across generations.",
        "reading": "අ වර්ඩ්ස් මීනින් මේ නැරෝ අක්‍රොස් ජෙනරේෂන්ස්.",
        "meaning": "පරම්පරා හරහා වචනයක අර්ථය පටු විය හැක."
      },
      {
        "text": "A loanword often acquires a new local meaning.",
        "reading": "අ ලෝන්වර්ඩ් ඔෆන් අක්වයර්ස් අ නියු ලෝකල් මීනින්.",
        "meaning": "ණයට ගත් වචනයකට බොහෝවිට නව දේශීය අර්ථයක් ලැබේ."
      },
      {
        "text": "Etymology does not necessarily determine present usage.",
        "reading": "එටිමොලොජි ඩස් නොට් නෙසසරලි ඩිටර්මින් ප්‍රෙසන්ට් යූසිජ්.",
        "meaning": "වචන මූල ඉතිහාසය අද භාවිතය අනිවාර්යයෙන් තීරණය නොකරයි."
      },
      {
        "text": "Change must be demonstrated through historical sources.",
        "reading": "චේන්ජ් මස්ට් බී ඩෙමන්ස්ට්‍රේටඩ් ත්‍රූ හිස්ටොරිකල් සෝර්සිස්.",
        "meaning": "වෙනස්වීම ඉතිහාස මූලාශ්‍ර මඟින් සනාථ කළ යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Is this meaning older?",
        "reading": "ඉස් දිස් මීනින් ඕල්ඩර්?",
        "meaning": "මෙම අර්ථය පැරණිද?"
      },
      {
        "text": "Yes, but usage broadened later.",
        "reading": "යෙස්, බට් යූසිජ් බ්‍රෝඩන්ඩ් ලේටර්.",
        "meaning": "ඔව්, නමුත් පසුව භාවිතය පුළුල් වුණා."
      },
      {
        "text": "Can we trace the change?",
        "reading": "කැන් වී ට්‍රේස් ද චේන්ජ්?",
        "meaning": "වෙනස්වීම අනුගමනය කළ හැකිද?"
      },
      {
        "text": "By comparing dated texts.",
        "reading": "බයි කම්පෙයාරිං ඩේටඩ් ටෙක්ස්ට්ස්.",
        "meaning": "දින නියම කළ පාඨ සසඳා බැලීමෙන් හැකියි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen to the statement and choose the most precise interpretation.",
      "audio": "A word's meaning may narrow across generations. A loanword often acquires a new local meaning. Etymology does not necessarily determine present usage. Change must be demonstrated through historical sources.",
      "reading": "අ වර්ඩ්ස් මීනින් මේ නැරෝ අක්‍රොස් ජෙනරේෂන්ස්. අ ලෝන්වර්ඩ් ඔෆන් අක්වයර්ස් අ නියු ලෝකල් මීනින්. එටිමොලොජි ඩස් නොට් නෙසසරලි ඩිටර්මින් ප්‍රෙසන්ට් යූසිජ්. චේන්ජ් මස්ට් බී ඩෙමන්ස්ට්‍රේටඩ් ත්‍රූ හිස්ටොරිකල් සෝර්සිස්.",
      "options": [
        "Context is irrelevant to interpretation.",
        "Every claim is absolutely certain.",
        "පරම්පරා හරහා වචනයක අර්ථය පටු විය හැක. ණයට ගත් වචනයකට බොහෝවිට නව දේශීය අර්ථයක් ලැබේ."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson's topic?",
        "options": [
          "pejoration",
          "loanword",
          "semantic change"
        ],
        "answer": 2,
        "explanation": "semantic change is a key concept in this topic."
      },
      {
        "prompt": "Which term is most closely related to the central concept?",
        "options": [
          "etymology",
          "broadening",
          "folk etymology"
        ],
        "answer": 0,
        "explanation": "etymology is an important related concept."
      },
      {
        "prompt": "What is the best approach to a complex statement?",
        "options": [
          "Ignore alternative interpretations",
          "Consider context and limitations",
          "Present an assumption as fact"
        ],
        "answer": 1,
        "explanation": "Context and limitations help prevent unsupported conclusions."
      },
      {
        "prompt": "How should uncertainty be expressed?",
        "options": [
          "Hide the lack of evidence",
          "Remove every qualification",
          "State the degree of certainty precisely"
        ],
        "answer": 2,
        "explanation": "Precisely marking uncertainty improves reliability."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l40",
    "unit": "C2 · Simultaneous interpreting and cognitive load",
    "title": "C2 · 40 · Simultaneous interpreting and cognitive load",
    "objective": "Understand strategies for listening, segmentation and information management in oral interpreting.",
    "vocabulary": [
      {
        "word": "simultaneous interpreting",
        "reading": "සිමල්ටේනියස් ඉන්ටර්ප්‍රිටිං",
        "meaning": "සමකාලීන පරිවර්තනය",
        "example": "The interpreter divides speech into meaningful units.",
        "translation": "භාෂණය අර්ථවත් කොටස්වලට බෙදයි."
      },
      {
        "word": "Segmentation divides speech into shorter units of meaning.",
        "reading": "සෙග්මෙන්ටේෂන්",
        "meaning": "කොටස්වලට බෙදීමෙන් කථනය කෙටි අර්ථවත් කොටස්වලට වෙන් කරයි.",
        "example": "An excessive ear-voice span increases omission risk.",
        "translation": "අධික ප්‍රමාදය තොරතුරු මඟහැරීමේ අවදානම වැඩි කරයි."
      },
      {
        "word": "Cognitive load rises when an interpreter processes several tasks at once.",
        "reading": "කොග්නිටිව් ලෝඩ්",
        "meaning": "පරිවර්තකයා එකවර කාර්ය කිහිපයක් සැකසීමේදී මානසික සැකසුම් බර වැඩි වේ.",
        "example": "Anticipation requires knowledge of the topic and context.",
        "translation": "පෙර අනුමානයට මාතෘකාව හා සන්දර්භය දැනගැනීම අවශ්‍යය."
      },
      {
        "word": "ear-voice span",
        "reading": "ඊයර්-වොයිස් ස්පෑන්",
        "meaning": "ඇසීම හා කථනය අතර ප්‍රමාදය",
        "example": "The ear-voice span affects the accuracy of an interpretation.",
        "translation": "ඇසීම හා කථනය අතර ප්‍රමාදය පරිවර්තනයේ නිවැරදිභාවයට බලපායි."
      },
      {
        "word": "anticipation",
        "reading": "ඇන්ටිසිපේෂන්",
        "meaning": "පෙර අනුමානය",
        "example": "The report defines “anticipation” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “පෙර අනුමානය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "self-correction",
        "reading": "සෙල්ෆ් කරෙක්ෂන්",
        "meaning": "ස්වයං නිවැරදි කිරීම",
        "example": "The authors use “self-correction” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ස්වයං නිවැරදි කිරීම” යන පදය භාවිත කරති."
      },
      {
        "word": "terminology bank",
        "reading": "ටර්මිනොලොජි බැංක",
        "meaning": "පාරිභාෂික දත්ත ගබඩාව",
        "example": "Understanding “terminology bank” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “පාරිභාෂික දත්ත ගබඩාව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "consecutive interpreting",
        "reading": "කන්සෙකියුටිව් ඉන්ටර්ප්‍රිටිං",
        "meaning": "අනුක්‍රමික පරිවර්තනය",
        "example": "The conclusion explains how “consecutive interpreting” applies in this context.",
        "translation": "නිගමනයේදී “අනුක්‍රමික පරිවර්තනය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In complex expert discourse, define relationships among concepts, conditions and conclusions precisely. Distinguish facts from interpretation, state limitations, and adapt wording to the audience and communicative purpose.",
    "examples": [
      {
        "text": "The interpreter divides speech into meaningful units.",
        "reading": "දි ඉන්ටර්ප්‍රිටර් ඩිවයිඩ්ස් ස්පීච් ඉන්ටු මීනින්ෆුල් යුනිට්ස්.",
        "meaning": "භාෂණය අර්ථවත් කොටස්වලට බෙදයි."
      },
      {
        "text": "An excessive ear-voice span increases omission risk.",
        "reading": "ඇන් එක්සෙසివ్ ඊයර් වොයිස් ස්පෑන් ඉන්ක්‍රීසස් ඔමිෂන් රිස්ක්.",
        "meaning": "අධික ප්‍රමාදය තොරතුරු මඟහැරීමේ අවදානම වැඩි කරයි."
      },
      {
        "text": "Anticipation requires knowledge of the topic and context.",
        "reading": "ඇන්ටිසිපේෂන් රික්වයර්ස් නාලිජ් ඔෆ් ද ටොපික් ඇන්ඩ් කොන්ටෙක්ස්ට්.",
        "meaning": "පෙර අනුමානයට මාතෘකාව හා සන්දර්භය දැනගැනීම අවශ්‍යය."
      },
      {
        "text": "Self-correction should be brief and functional.",
        "reading": "සෙල්ෆ් කරෙක්ෂන් ෂුඩ් බී බ්‍රීෆ් ඇන්ඩ් ෆන්ක්ෂනල්.",
        "meaning": "ස්වයං නිවැරදි කිරීම කෙටි හා කාර්යමය විය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "How do you manage speaking speed?",
        "reading": "හවු ඩූ යූ මැනේජ් ස්පීකිං ස්පීඩ්?",
        "meaning": "කථන වේගය කළමනාකරණය කරන්නේ කෙසේද?"
      },
      {
        "text": "I segment the message and retain key information.",
        "reading": "අයි සෙග්මන්ට් ද මෙසේජ් ඇන්ඩ් රිටේන් කී ඉන්ෆොමේෂන්.",
        "meaning": "පණිවිඩය කොටස් කර ප්‍රධාන තොරතුරු රැකගනිමි."
      },
      {
        "text": "What do you do when a term is unfamiliar?",
        "reading": "වොට් ඩූ යූ ඩූ වෙන් අ ටර්ම් ඉස් අන්ෆමීලියර්?",
        "meaning": "පාරිභාෂික පදයක් නොදන්නා විට කරන්නේ කුමක්ද?"
      },
      {
        "text": "I use context and a verified terminology bank.",
        "reading": "අයි යූස් කොන්ටෙක්ස්ට් ඇන්ඩ් අ වෙරිෆයිඩ් ටර්මිනොලොජි බැංක.",
        "meaning": "සන්දර්භය සහ තහවුරු කළ පාරිභාෂික දත්ත ගබඩාව භාවිත කරමි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen to the statement and choose the most precise interpretation.",
      "audio": "The interpreter divides speech into meaningful units. An excessive ear-voice span increases omission risk. Anticipation requires knowledge of the topic and context. Self-correction should be brief and functional.",
      "reading": "දි ඉන්ටර්ප්‍රිටර් ඩිවයිඩ්ස් ස්පීච් ඉන්ටු මීනින්ෆුල් යුනිට්ස්. ඇන් එක්සෙසివ్ ඊයර් වොයිස් ස්පෑන් ඉන්ක්‍රීසස් ඔමිෂන් රිස්ක්. ඇන්ටිසිපේෂන් රික්වයර්ස් නාලිජ් ඔෆ් ද ටොපික් ඇන්ඩ් කොන්ටෙක්ස්ට්. සෙල්ෆ් කරෙක්ෂන් ෂුඩ් බී බ්‍රීෆ් ඇන්ඩ් ෆන්ක්ෂනල්.",
      "options": [
        "භාෂණය අර්ථවත් කොටස්වලට බෙදයි. අධික ප්‍රමාදය තොරතුරු මඟහැරීමේ අවදානම වැඩි කරයි.",
        "Context is irrelevant to interpretation.",
        "Every claim is absolutely certain."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson's topic?",
        "options": [
          "simultaneous interpreting",
          "ear-voice span",
          "terminology bank"
        ],
        "answer": 0,
        "explanation": "simultaneous interpreting is a key concept in this topic."
      },
      {
        "prompt": "Which term is most closely related to the central concept?",
        "options": [
          "cognitive load",
          "self-correction",
          "consecutive interpreting"
        ],
        "answer": 1,
        "explanation": "self-correction is an important related concept."
      },
      {
        "prompt": "What is the best approach to a complex statement?",
        "options": [
          "Ignore alternative interpretations",
          "Present an assumption as fact",
          "Consider context and limitations"
        ],
        "answer": 2,
        "explanation": "Context and limitations help prevent unsupported conclusions."
      },
      {
        "prompt": "How should uncertainty be expressed?",
        "options": [
          "State the degree of certainty precisely",
          "Hide the lack of evidence",
          "Remove every qualification"
        ],
        "answer": 0,
        "explanation": "Precisely marking uncertainty improves reliability."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l41",
    "unit": "C2 · Discourse analysis, stance and evaluation",
    "title": "C2 · 41 · Discourse analysis, stance and evaluation",
    "objective": "Identify how speakers express stance, evaluate information and construct authority in discourse.",
    "vocabulary": [
      {
        "word": "positioning",
        "reading": "පොසිෂනිං",
        "meaning": "ස්ථාවරය ප්‍රකාශ කිරීම",
        "example": "The author distances themself from a conclusion the data do not support.",
        "translation": "දත්ත තහවුරු නොකරන නිගමනයෙන් කතුවරයා සීමාසහිතව දුරස් වේ."
      },
      {
        "word": "evaluativity",
        "reading": "ඉවැල්යුවටිවිටි",
        "meaning": "ඇගයීම් ස්වභාවය",
        "example": "Verb choice reveals the speaker's stance.",
        "translation": "ක්‍රියාපද තේරීම කථකයාගේ ස්ථාවරය හෙළි කරයි."
      },
      {
        "word": "modality",
        "reading": "මොඩැලිටි",
        "meaning": "භාවමය අර්ථය",
        "example": "Distancing can soften a categorical claim.",
        "translation": "දුරස්ථභාවය නිශ්චිත ප්‍රකාශයක තදබල බව අඩු කළ හැක."
      },
      {
        "word": "authoritativeness",
        "reading": "ඔතොරටේටිව්නස්",
        "meaning": "අධිකාරී ස්වභාවය",
        "example": "Discourse markers guide the interpretation of an argument.",
        "translation": "කථන සලකුණු තර්කය අර්ථකථනය කිරීමට මඟ පෙන්වයි."
      },
      {
        "word": "distancing",
        "reading": "ඩිස්ටැන්සිං",
        "meaning": "දුරස්ථභාවය පවත්වා ගැනීම",
        "example": "The report defines “distancing” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “දුරස්ථභාවය පවත්වා ගැනීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "engagement",
        "reading": "එන්ගේජ්මන්ට්",
        "meaning": "සම්බන්ධ වීම",
        "example": "The authors use “engagement” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “සම්බන්ධ වීම” යන පදය භාවිත කරති."
      },
      {
        "word": "perspectivization",
        "reading": "පර්ස්පෙක්ටිවයිසේෂන්",
        "meaning": "දෘෂ්ටිකෝණගත කිරීම",
        "example": "Understanding “perspectivization” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “දෘෂ්ටිකෝණගත කිරීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "discourse marker",
        "reading": "ඩിസ്කෝර්ස් මාකර්",
        "meaning": "කථන සම්බන්ධක සලකුණ",
        "example": "The conclusion explains how “discourse marker” applies in this context.",
        "translation": "නිගමනයේදී “කථන සම්බන්ධක සලකුණ” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In expert discourse, distinguish claims, evidence and interpretation. Mark degrees of certainty clearly, state limitations and connect each conclusion to an appropriate argument. Express complex relationships through precise linking devices and consistent terminology.",
    "examples": [
      {
        "text": "The author distances themself from a conclusion the data do not support.",
        "reading": "දි ඔතර් ඩිස්ටැන්සිස් දෙම්සෙල්ෆ් ෆ්‍රම් අ කන්ක්ලූෂන් ද ඩේටා ඩූ නොට් සපෝර්ට්.",
        "meaning": "දත්ත තහවුරු නොකරන නිගමනයෙන් කතුවරයා සීමාසහිතව දුරස් වේ."
      },
      {
        "text": "Verb choice reveals the speaker's stance.",
        "reading": "වර්බ් චොයිස් රිවීල්ස් ද ස්පීකර්ස් ස්ටෑන්ස්.",
        "meaning": "ක්‍රියාපද තේරීම කථකයාගේ ස්ථාවරය හෙළි කරයි."
      },
      {
        "text": "Distancing can soften a categorical claim.",
        "reading": "ඩිස්ටැන්සිං කැන් සොෆන් අ කැටගොරිකල් ක්ලේම්.",
        "meaning": "දුරස්ථභාවය නිශ්චිත ප්‍රකාශයක තදබල බව අඩු කළ හැක."
      },
      {
        "text": "Discourse markers guide the interpretation of an argument.",
        "reading": "ඩිස්කෝර්ස් මාකර්ස් ගයිඩ් දි ඉන්ටර්ප්‍රිටේෂන් ඔෆ් ඇන් ආර්ගියුමන්ට්.",
        "meaning": "කථන සලකුණු තර්කය අර්ථකථනය කිරීමට මඟ පෙන්වයි."
      }
    ],
    "dialogue": [
      {
        "text": "Does the author endorse this claim?",
        "reading": "ඩස් දි ඔතර් එන්ඩෝර්ස් දිස් ක්ලේම්?",
        "meaning": "කතුවරයා මෙම ප්‍රකාශයට සහාය දක්වනවාද?"
      },
      {
        "text": "Partly; the wording signals a reservation.",
        "reading": "පාර්ට්ලි; ද වර්ඩිං සිග්නල්ස් අ රිසර්වේෂන්.",
        "meaning": "අර්ධ වශයෙන්; වචන තේරීමෙන් යම් සීමාවක් පෙන්වයි."
      },
      {
        "text": "Which expression signals distancing?",
        "reading": "විච් එක්ස්ප්‍රෙෂන් සිග්නල්ස් ඩිස්ටැන්සිං?",
        "meaning": "දුරස්ථභාවය පෙන්වන ප්‍රකාශය කුමක්ද?"
      },
      {
        "text": "The phrase “it appears that” softens certainty.",
        "reading": "ද ෆ්‍රේස් ඉට් අපියර්ස් දැට් සොෆන්ස් සර්ටන්ටි.",
        "meaning": "“එසේ පෙනේ” යන ප්‍රකාශය නිශ්චිතභාවය මෘදු කරයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen to the statement and choose the most precise interpretation.",
      "audio": "The author distances themself from a conclusion the data do not support. Verb choice reveals the speaker's stance. Distancing can soften a categorical claim. Discourse markers guide the interpretation of an argument.",
      "reading": "දි ඔතර් ඩිස්ටැන්සිස් දෙම්සෙල්ෆ් ෆ්‍රම් අ කන්ක්ලූෂන් ද ඩේටා ඩූ නොට් සපෝර්ට්. වර්බ් චොයිස් රිවීල්ස් ද ස්පීකර්ස් ස්ටෑන්ස්. ඩිස්ටැන්සිං කැන් සොෆන් අ කැටගොරිකල් ක්ලේම්. ඩිස්කෝර්ස් මාකර්ස් ගයිඩ් දි ඉන්ටර්ප්‍රිටේෂන් ඔෆ් ඇන් ආර්ගියුමන්ට්.",
      "options": [
        "Context is irrelevant to interpretation.",
        "දත්ත තහවුරු නොකරන නිගමනයෙන් කතුවරයා සීමාසහිතව දුරස් වේ. ක්‍රියාපද තේරීම කථකයාගේ ස්ථාවරය හෙළි කරයි.",
        "Every claim is absolutely certain."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson's topic?",
        "options": [
          "authoritativeness",
          "positioning",
          "perspectivization"
        ],
        "answer": 1,
        "explanation": "positioning is a key concept in this topic."
      },
      {
        "prompt": "Which term is important for understanding this field?",
        "options": [
          "modality",
          "discourse marker",
          "engagement"
        ],
        "answer": 2,
        "explanation": "engagement is an important related concept."
      },
      {
        "prompt": "Which approach is most reliable?",
        "options": [
          "Consider context and limitations",
          "Ignore alternative interpretations",
          "Present an assumption as fact"
        ],
        "answer": 0,
        "explanation": "Context and limitations help prevent unsupported conclusions."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Hide the lack of evidence",
          "State the degree of certainty precisely",
          "Remove every qualification"
        ],
        "answer": 1,
        "explanation": "Precisely marking uncertainty improves reliability."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l42",
    "unit": "C2 · Sociolinguistic variation and language policy",
    "title": "C2 · 42 · Sociolinguistic variation and language policy",
    "objective": "Evaluate the relationship among linguistic norms, identity, dialect and public policy.",
    "vocabulary": [
      {
        "word": "standardization",
        "reading": "ස්ටැන්ඩර්ඩයිසේෂන්",
        "meaning": "ප්‍රමිතිකරණය",
        "example": "Standardization often reflects social power relations.",
        "translation": "ප්‍රමිතිකරණය බොහෝවිට සමාජ බල සම්බන්ධතා පිළිබිඹු කරයි."
      },
      {
        "word": "dialect continuum",
        "reading": "ඩයලෙක්ට් කන්ටිනියුවම්",
        "meaning": "උපභාෂා අඛණ්ඩ පරාසය",
        "example": "A dialect continuum does not always follow state borders.",
        "translation": "උපභාෂා අඛණ්ඩ පරාසය සැමවිටම රාජ්‍ය සීමා අනුගමනය නොකරයි."
      },
      {
        "word": "language ideology",
        "reading": "ලැන්ග්විජ් අයිඩියොලොජි",
        "meaning": "භාෂා දෘෂ්ටිවාදය",
        "example": "Stigmatizing speech can restrict social mobility.",
        "translation": "කථන රටාවක් අපකීර්තියට පත් කිරීම සමාජ සංචලතාව සීමා කළ හැක."
      },
      {
        "word": "prestige",
        "reading": "ප්‍රෙස්ටීජ්",
        "meaning": "සමාජ ගෞරවය",
        "example": "Language rights include access to education and public services.",
        "translation": "භාෂා අයිතිවාසිකම් අධ්‍යාපනයට හා රාජ්‍ය සේවාවලට ප්‍රවේශය ඇතුළත් කරයි."
      },
      {
        "word": "stigmatization",
        "reading": "ස්ටිග්මටයිසේෂන්",
        "meaning": "අපකීර්තියට පත් කිරීම",
        "example": "The report defines “stigmatization” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “අපකීර්තියට පත් කිරීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "multilingualism",
        "reading": "මල්ටිලිංග්විසම්",
        "meaning": "බහුභාෂිකත්වය",
        "example": "The authors use “multilingualism” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “බහුභාෂිකත්වය” යන පදය භාවිත කරති."
      },
      {
        "word": "language planning",
        "reading": "ලැන්ග්විජ් ප්ලැනිං",
        "meaning": "භාෂා සැලසුම්කරණය",
        "example": "Understanding “language planning” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “භාෂා සැලසුම්කරණය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "language rights",
        "reading": "ලැන්ග්විජ් රයිට්ස්",
        "meaning": "භාෂා අයිතිවාසිකම්",
        "example": "The conclusion explains how “language rights” applies in this context.",
        "translation": "නිගමනයේදී “භාෂා අයිතිවාසිකම්” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In expert discourse, distinguish claims, evidence and interpretation. Mark degrees of certainty clearly, state limitations and connect each conclusion to an appropriate argument. Express complex relationships through precise linking devices and consistent terminology.",
    "examples": [
      {
        "text": "Standardization often reflects social power relations.",
        "reading": "ස්ටැන්ඩර්ඩයිසේෂන් ඔෆන් රිෆ්ලෙක්ට්ස් සෝෂල් පවර් රිලේෂන්ෂිප්ස්.",
        "meaning": "ප්‍රමිතිකරණය බොහෝවිට සමාජ බල සම්බන්ධතා පිළිබිඹු කරයි."
      },
      {
        "text": "A dialect continuum does not always follow state borders.",
        "reading": "අ ඩයලෙක්ට් කන්ටිනියුවම් ඩස් නොට් ඕල්වේස් ෆොලෝ ස්ටේට් බෝඩර්ස්.",
        "meaning": "උපභාෂා අඛණ්ඩ පරාසය සැමවිටම රාජ්‍ය සීමා අනුගමනය නොකරයි."
      },
      {
        "text": "Stigmatizing speech can restrict social mobility.",
        "reading": "ස්ටිග්මටයිසිං ස්පීච් කැන් රිස්ට්‍රික්ට් සෝෂල් මොබිලිටි.",
        "meaning": "කථන රටාවක් අපකීර්තියට පත් කිරීම සමාජ සංචලතාව සීමා කළ හැක."
      },
      {
        "text": "Language rights include access to education and public services.",
        "reading": "ලැන්ග්විජ් රයිට්ස් ඉන්ක්ලූඩ් ඇක්සෙස් ටු එජුකේෂන් ඇන්ඩ් පබ්ලික් සර්විසිස්.",
        "meaning": "භාෂා අයිතිවාසිකම් අධ්‍යාපනයට හා රාජ්‍ය සේවාවලට ප්‍රවේශය ඇතුළත් කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Should the standard language always take priority?",
        "reading": "ෂුඩ් ද ස්ටැන්ඩර්ඩ් ලැන්ග්විජ් ඕල්වේස් ටේක් ප්‍රයෝරිටි?",
        "meaning": "සම්මත භාෂාවට සැමවිටම ප්‍රමුඛතාව තිබෙනවාද?"
      },
      {
        "text": "No; the choice depends on context and speakers' rights.",
        "reading": "නෝ; ද චොයිස් ඩිපෙන්ඩ්ස් ඔන් කොන්ටෙක්ස්ට් ඇන්ඩ් ස්පීකර්ස් රයිට්ස්.",
        "meaning": "නැහැ; තේරීම සන්දර්භය හා කථකයාගේ අයිතිවාසිකම් මත රඳා පවතී."
      },
      {
        "text": "How does policy affect dialects?",
        "reading": "හවු ඩස් පොලිසි අෆෙක්ට් ඩයලෙක්ට්ස්?",
        "meaning": "ප්‍රතිපත්තිය උපභාෂාවලට බලපාන්නේ කෙසේද?"
      },
      {
        "text": "It can support them or marginalize them.",
        "reading": "ඉට් කැන් සපෝර්ට් දෙම් ඕර් මාජිනලයිස් දෙම්.",
        "meaning": "ඒවාට සහාය දීමට හෝ පසෙකට තල්ලු කිරීමට හැකියි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen to the statement and choose the most precise interpretation.",
      "audio": "Standardization often reflects social power relations. A dialect continuum does not always follow state borders. Stigmatizing speech can restrict social mobility. Language rights include access to education and public services.",
      "reading": "ස්ටැන්ඩර්ඩයිසේෂන් ඔෆන් රිෆ්ලෙක්ට්ස් සෝෂල් පවර් රිලේෂන්ෂිප්ස්. අ ඩයලෙක්ට් කන්ටිනියුවම් ඩස් නොට් ඕල්වේස් ෆොලෝ ස්ටේට් බෝඩර්ස්. ස්ටිග්මටයිසිං ස්පීච් කැන් රිස්ට්‍රික්ට් සෝෂල් මොබිලිටි. ලැන්ග්විජ් රයිට්ස් ඉන්ක්ලූඩ් ඇක්සෙස් ටු එජුකේෂන් ඇන්ඩ් පබ්ලික් සර්විසිස්.",
      "options": [
        "Context is irrelevant to interpretation.",
        "Every claim is absolutely certain.",
        "ප්‍රමිතිකරණය බොහෝවිට සමාජ බල සම්බන්ධතා පිළිබිඹු කරයි. උපභාෂා අඛණ්ඩ පරාසය සැමවිටම රාජ්‍ය සීමා අනුගමනය නොකරයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson's topic?",
        "options": [
          "prestige",
          "language planning",
          "standardization"
        ],
        "answer": 2,
        "explanation": "standardization is a key concept in this topic."
      },
      {
        "prompt": "Which term is important for understanding this field?",
        "options": [
          "multilingualism",
          "language ideology",
          "language rights"
        ],
        "answer": 0,
        "explanation": "multilingualism is an important related concept."
      },
      {
        "prompt": "Which approach is most reliable?",
        "options": [
          "Ignore alternative interpretations",
          "Consider context and limitations",
          "Present an assumption as fact"
        ],
        "answer": 1,
        "explanation": "Context and limitations help prevent unsupported conclusions."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Hide the lack of evidence",
          "Remove every qualification",
          "State the degree of certainty precisely"
        ],
        "answer": 2,
        "explanation": "Precisely marking uncertainty improves reliability."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l43",
    "unit": "C2 · Philosophy of science and epistemic uncertainty",
    "title": "C2 · 43 · Philosophy of science and epistemic uncertainty",
    "objective": "Distinguish evidence, hypothesis, falsifiability and the limits of scientific inference.",
    "vocabulary": [
      {
        "word": "hypothesis",
        "reading": "හයිපොතිසිස්",
        "meaning": "උපකල්පනය",
        "example": "A hypothesis must be open to possible falsification.",
        "translation": "උපකල්පනය වැරදි බව පෙන්විය හැකි පරීක්ෂාවකට විවෘත විය යුතුය."
      },
      {
        "word": "falsifiability",
        "reading": "ෆැල්සිෆයබිලිටි",
        "meaning": "අසත්‍ය බව පෙන්විය හැකි බව",
        "example": "Correlation alone does not establish causality.",
        "translation": "සහසම්බන්ධතාව පමණක් හේතුකත්වය සනාථ නොකරයි."
      },
      {
        "word": "paradigm",
        "reading": "පැරඩයිම්",
        "meaning": "චින්තන රාමුව",
        "example": "Replication tests the stability of findings.",
        "translation": "ප්‍රතිනිර්මාණ පරීක්ෂාව සොයාගැනීම්වල ස්ථායිතාව පරීක්ෂා කරයි."
      },
      {
        "word": "empirical evidence",
        "reading": "එම්පිරිකල් එවිඩන්ස්",
        "meaning": "අත්දැකීම්මය සාක්ෂිය",
        "example": "Every model has epistemic limits.",
        "translation": "සෑම ආකෘතියකටම දැනුමේ සීමා ඇත."
      },
      {
        "word": "causality",
        "reading": "කෝසැලිටි",
        "meaning": "හේතුකත්වය",
        "example": "The report defines “causality” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “හේතුකත්වය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "correlation",
        "reading": "කොරලේෂන්",
        "meaning": "සහසම්බන්ධතාව",
        "example": "The authors use “correlation” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “සහසම්බන්ධතාව” යන පදය භාවිත කරති."
      },
      {
        "word": "epistemic limit",
        "reading": "එපිස්ටීමික් ලිමිට්",
        "meaning": "දැනුමේ සීමාව",
        "example": "Understanding “epistemic limit” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “දැනුමේ සීමාව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "replication",
        "reading": "රෙප්ලිකේෂන්",
        "meaning": "ප්‍රතිනිර්මාණ පරීක්ෂාව",
        "example": "The conclusion explains how “replication” applies in this context.",
        "translation": "නිගමනයේදී “ප්‍රතිනිර්මාණ පරීක්ෂාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In expert discourse, distinguish claims, evidence and interpretation. Mark degrees of certainty clearly, state limitations and connect each conclusion to an appropriate argument. Express complex relationships through precise linking devices and consistent terminology.",
    "examples": [
      {
        "text": "A hypothesis must be open to possible falsification.",
        "reading": "අ හයිපොතිසිස් මස්ට් බී ඕපන් ටු පොසිබල් ෆැල්සිෆිකේෂන්.",
        "meaning": "උපකල්පනය වැරදි බව පෙන්විය හැකි පරීක්ෂාවකට විවෘත විය යුතුය."
      },
      {
        "text": "Correlation alone does not establish causality.",
        "reading": "කොරලේෂන් අලෝන් ඩස් නොට් එස්ටැබ්ලිෂ් කෝසැලිටි.",
        "meaning": "සහසම්බන්ධතාව පමණක් හේතුකත්වය සනාථ නොකරයි."
      },
      {
        "text": "Replication tests the stability of findings.",
        "reading": "රෙප්ලිකේෂන් ටෙස්ට්ස් ද ස්ටබිලිටි ඔෆ් ෆයින්ඩිංස්.",
        "meaning": "ප්‍රතිනිර්මාණ පරීක්ෂාව සොයාගැනීම්වල ස්ථායිතාව පරීක්ෂා කරයි."
      },
      {
        "text": "Every model has epistemic limits.",
        "reading": "එව්රි මොඩල් හැස් එපිස්ටීමික් ලිමිට්ස්.",
        "meaning": "සෑම ආකෘතියකටම දැනුමේ සීමා ඇත."
      }
    ],
    "dialogue": [
      {
        "text": "Does correlation prove a cause?",
        "reading": "ඩස් කොරලේෂන් ප්‍රූව් අ කෝස්?",
        "meaning": "සහසම්බන්ධතාව හේතුව සනාථ කරනවාද?"
      },
      {
        "text": "No; additional evidence is required.",
        "reading": "නෝ; අඩිෂනල් එවිඩන්ස් ඉස් රික්වයර්ඩ්.",
        "meaning": "නැහැ; අමතර සාක්ෂි අවශ්‍යයි."
      },
      {
        "text": "How do we test a hypothesis?",
        "reading": "හවු ඩූ වී ටෙස්ට් අ හයිපොතිසිස්?",
        "meaning": "උපකල්පනය පරීක්ෂා කරන්නේ කෙසේද?"
      },
      {
        "text": "Through a clear procedure that can be repeated.",
        "reading": "ත්‍රූ අ ක්ලියර් ප්‍රසීජර් දැට් කැන් බී රිපීටඩ්.",
        "meaning": "නැවත සිදු කළ හැකි පැහැදිලි ක්‍රියාපටිපාටියකින්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen to the statement and choose the most precise interpretation.",
      "audio": "A hypothesis must be open to possible falsification. Correlation alone does not establish causality. Replication tests the stability of findings. Every model has epistemic limits.",
      "reading": "අ හයිපොතිසිස් මස්ට් බී ඕපන් ටු පොසිබල් ෆැල්සිෆිකේෂන්. කොරලේෂන් අලෝන් ඩස් නොට් එස්ටැබ්ලිෂ් කෝසැලිටි. රෙප්ලිකේෂන් ටෙස්ට්ස් ද ස්ටබිලිටි ඔෆ් ෆයින්ඩිංස්. එව්රි මොඩල් හැස් එපිස්ටීමික් ලිමිට්ස්.",
      "options": [
        "උපකල්පනය වැරදි බව පෙන්විය හැකි පරීක්ෂාවකට විවෘත විය යුතුය. සහසම්බන්ධතාව පමණක් හේතුකත්වය සනාථ නොකරයි.",
        "Context is irrelevant to interpretation.",
        "Every claim is absolutely certain."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson's topic?",
        "options": [
          "hypothesis",
          "empirical evidence",
          "epistemic limit"
        ],
        "answer": 0,
        "explanation": "hypothesis is a key concept in this topic."
      },
      {
        "prompt": "Which term is important for understanding this field?",
        "options": [
          "paradigm",
          "correlation",
          "replication"
        ],
        "answer": 1,
        "explanation": "correlation is an important related concept."
      },
      {
        "prompt": "Which approach is most reliable?",
        "options": [
          "Ignore alternative interpretations",
          "Present an assumption as fact",
          "Consider context and limitations"
        ],
        "answer": 2,
        "explanation": "Context and limitations help prevent unsupported conclusions."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "State the degree of certainty precisely",
          "Hide the lack of evidence",
          "Remove every qualification"
        ],
        "answer": 0,
        "explanation": "Precisely marking uncertainty improves reliability."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l44",
    "unit": "C2 · Legal argumentation, precedent and proportionality",
    "title": "C2 · 44 · Legal argumentation, precedent and proportionality",
    "objective": "Analyze legal reasoning, source hierarchy and the proportionality test.",
    "vocabulary": [
      {
        "word": "precedent",
        "reading": "ප්‍රෙසඩන්ට්",
        "meaning": "පූර්ව නඩු තීන්දුව",
        "example": "The court considers whether the precedent applies.",
        "translation": "පූර්ව තීන්දුව අදාළදැයි අධිකරණය සලකා බලයි."
      },
      {
        "word": "legal basis",
        "reading": "ලීගල් බේසිස්",
        "meaning": "නීතිමය පදනම",
        "example": "A restriction must pass the proportionality test.",
        "translation": "සීමාවක් සමානුපාතිකභාව පරීක්ෂාව සමත් විය යුතුය."
      },
      {
        "word": "proportionality",
        "reading": "ප්‍රපෝර්ෂනැලිටි",
        "meaning": "සමානුපාතිකභාවය",
        "example": "The burden of proof depends on the type of proceedings.",
        "translation": "සාක්ෂි ඉදිරිපත් කිරීමේ වගකීම නඩු ක්‍රියාවලිය අනුව වෙනස් වේ."
      },
      {
        "word": "burden of proof",
        "reading": "බර්ඩන් ඔෆ් ප්‍රූෆ්",
        "meaning": "සාක්ෂි ඉදිරිපත් කිරීමේ වගකීම",
        "example": "A decision must contain clear reasoning.",
        "translation": "තීරණයට පැහැදිලි හේතු දැක්වීමක් තිබිය යුතුය."
      },
      {
        "word": "jurisprudence",
        "reading": "ජුරිස්ප්‍රූඩන්ස්",
        "meaning": "නීති තීන්දු සම්ප්‍රදාය",
        "example": "The report defines “jurisprudence” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “නීති තීන්දු සම්ප්‍රදාය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "higher-ranking provision",
        "reading": "හයර් රැන්කිං ප්‍රවිෂන්",
        "meaning": "ඉහළ බලැති නීතිය",
        "example": "The authors use “higher-ranking provision” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ඉහළ බලැති නීතිය” යන පදය භාවිත කරති."
      },
      {
        "word": "legal remedy",
        "reading": "ලීගල් රෙමඩි",
        "meaning": "නීතිමය පිළියම",
        "example": "Understanding “legal remedy” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “නීතිමය පිළියම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "reasoned decision",
        "reading": "රීසන්ඩ් ඩිසිෂන්",
        "meaning": "හේතු දැක්වූ තීරණය",
        "example": "The conclusion explains how “reasoned decision” applies in this context.",
        "translation": "නිගමනයේදී “හේතු දැක්වූ තීරණය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In expert discourse, distinguish claims, evidence and interpretation. Mark degrees of certainty clearly, state limitations and connect each conclusion to an appropriate argument. Express complex relationships through precise linking devices and consistent terminology.",
    "examples": [
      {
        "text": "The court considers whether the precedent applies.",
        "reading": "ද කෝර්ට් කන්සිඩර්ස් වෙදර් ද ප්‍රෙසඩන්ට් අප්ලයිස්.",
        "meaning": "පූර්ව තීන්දුව අදාළදැයි අධිකරණය සලකා බලයි."
      },
      {
        "text": "A restriction must pass the proportionality test.",
        "reading": "අ රිස්ට්‍රික්ෂන් මස්ට් පාස් ද ප්‍රපෝර්ෂනැලිටි ටෙස්ට්.",
        "meaning": "සීමාවක් සමානුපාතිකභාව පරීක්ෂාව සමත් විය යුතුය."
      },
      {
        "text": "The burden of proof depends on the type of proceedings.",
        "reading": "ද බර්ඩන් ඔෆ් ප්‍රූෆ් ඩිපෙන්ඩ්ස් ඔන් ද ටයිප් ඔෆ් ප්‍රසීඩිංස්.",
        "meaning": "සාක්ෂි ඉදිරිපත් කිරීමේ වගකීම නඩු ක්‍රියාවලිය අනුව වෙනස් වේ."
      },
      {
        "text": "A decision must contain clear reasoning.",
        "reading": "අ ඩිසිෂන් මස්ට් කන්ටේන් ක්ලියර් රීසනිං.",
        "meaning": "තීරණයට පැහැදිලි හේතු දැක්වීමක් තිබිය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Is that precedent binding?",
        "reading": "ඉස් දැට් ප්‍රෙසඩන්ට් බයින්ඩිං?",
        "meaning": "එම පූර්ව තීන්දුව බැඳීම් සහිතද?"
      },
      {
        "text": "It depends on jurisdiction and legal hierarchy.",
        "reading": "ඉට් ඩිපෙන්ඩ්ස් ඔන් ජුරිස්ඩික්ෂන් ඇන්ඩ් ලීගල් හයිරාර්කි.",
        "meaning": "අධිකරණ බලය හා නීති ධුරාවලිය මත රඳා පවතී."
      },
      {
        "text": "How is proportionality applied?",
        "reading": "හවු ඉස් ප්‍රපෝර්ෂනැලිටි අප්ලයිඩ්?",
        "meaning": "සමානුපාතිකභාවය යොදන්නේ කෙසේද?"
      },
      {
        "text": "By comparing the aim, necessity and consequences of the measure.",
        "reading": "බයි කම්පෙයාරිං දි ඒම්, නෙසසිටි ඇන්ඩ් ද කොන්සික්වෙන්සිස් ඔෆ් ද මෙෂර්.",
        "meaning": "අරමුණ, අවශ්‍යතාව සහ පියවරේ ප්‍රතිවිපාක සසඳා බැලීමෙන්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen to the statement and choose the most precise interpretation.",
      "audio": "The court considers whether the precedent applies. A restriction must pass the proportionality test. The burden of proof depends on the type of proceedings. A decision must contain clear reasoning.",
      "reading": "ද කෝර්ට් කන්සිඩර්ස් වෙදර් ද ප්‍රෙසඩන්ට් අප්ලයිස්. අ රිස්ට්‍රික්ෂන් මස්ට් පාස් ද ප්‍රපෝර්ෂනැලිටි ටෙස්ට්. ද බර්ඩන් ඔෆ් ප්‍රූෆ් ඩිපෙන්ඩ්ස් ඔන් ද ටයිප් ඔෆ් ප්‍රසීඩිංස්. අ ඩිසිෂන් මස්ට් කන්ටේන් ක්ලියර් රීසනිං.",
      "options": [
        "Context is irrelevant to interpretation.",
        "පූර්ව තීන්දුව අදාළදැයි අධිකරණය සලකා බලයි. සීමාවක් සමානුපාතිකභාව පරීක්ෂාව සමත් විය යුතුය.",
        "Every claim is absolutely certain."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson's topic?",
        "options": [
          "burden of proof",
          "precedent",
          "legal remedy"
        ],
        "answer": 1,
        "explanation": "precedent is a key concept in this topic."
      },
      {
        "prompt": "Which term is important for understanding this field?",
        "options": [
          "proportionality",
          "reasoned decision",
          "higher-ranking provision"
        ],
        "answer": 2,
        "explanation": "higher-ranking provision is an important related concept."
      },
      {
        "prompt": "Which approach is most reliable?",
        "options": [
          "Consider context and limitations",
          "Ignore alternative interpretations",
          "Present an assumption as fact"
        ],
        "answer": 0,
        "explanation": "Context and limitations help prevent unsupported conclusions."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Hide the lack of evidence",
          "State the degree of certainty precisely",
          "Remove every qualification"
        ],
        "answer": 1,
        "explanation": "Precisely marking uncertainty improves reliability."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l45",
    "unit": "C2 · Textual cohesion and information structure",
    "title": "C2 · 45 · Textual cohesion and information structure",
    "objective": "Organize information flow through reference, thematic development and cohesive links.",
    "vocabulary": [
      {
        "word": "cohesion",
        "reading": "කොහීෂන්",
        "meaning": "පාඨ සම්බන්ධතාව",
        "example": "Cohesion links sentences through visible linguistic devices.",
        "translation": "පාඨ සම්බන්ධතාව භාෂාමය ක්‍රමවලින් වාක්‍ය එකට බැඳේ."
      },
      {
        "word": "coherence",
        "reading": "කෝහීරන්ස්",
        "meaning": "අර්ථමය අඛණ්ඩතාව",
        "example": "Coherence depends on the logical development of ideas.",
        "translation": "අර්ථමය අඛණ්ඩතාව අදහස්වල තාර්කික වර්ධනය මත රඳා පවතී."
      },
      {
        "word": "referential chain",
        "reading": "රෙෆරෙන්ෂල් චේන්",
        "meaning": "යොමු සම්බන්ධ දාමය",
        "example": "Anaphora refers back to an element mentioned earlier.",
        "translation": "අනාෆොරා පෙර සඳහන් කළ අංගයකට යොමු කරයි."
      },
      {
        "word": "thematic progression",
        "reading": "තිමැටික් ප්‍රග්‍රෙෂන්",
        "meaning": "මාතෘකා ප්‍රගතිය",
        "example": "Thematic progression balances given and new information.",
        "translation": "මාතෘකා ප්‍රගතිය දන්නා හා නව තොරතුරු අතර සමතුලිතතාව රකියි."
      },
      {
        "word": "anaphora",
        "reading": "අනෆර",
        "meaning": "පෙර සඳහන් දෙයට යොමුව",
        "example": "The report defines “anaphora” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “පෙර සඳහන් දෙයට යොමුව” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "cataphora",
        "reading": "කැටෆර",
        "meaning": "ඉදිරියේ සඳහන් දෙයට යොමුව",
        "example": "The authors use “cataphora” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ඉදිරියේ සඳහන් දෙයට යොමුව” යන පදය භාවිත කරති."
      },
      {
        "word": "ellipsis",
        "reading": "එලිප්සිස්",
        "meaning": "අත්හැරීම",
        "example": "Understanding “ellipsis” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අත්හැරීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "conjunction",
        "reading": "කන්ජන්ක්ෂන්",
        "meaning": "සම්බන්ධකය",
        "example": "The conclusion explains how “conjunction” applies in this context.",
        "translation": "නිගමනයේදී “සම්බන්ධකය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In expert discourse, distinguish claims, evidence and interpretation. Mark degrees of certainty clearly, state limitations and connect each conclusion to an appropriate argument. Express complex relationships through precise linking devices and consistent terminology.",
    "examples": [
      {
        "text": "Cohesion links sentences through visible linguistic devices.",
        "reading": "කොහීෂන් ලින්ක්ස් සෙන්ටන්සිස් ත්‍රූ විසිබල් ලින්ග්විස්ටික් ඩිවයිසිස්.",
        "meaning": "පාඨ සම්බන්ධතාව භාෂාමය ක්‍රමවලින් වාක්‍ය එකට බැඳේ."
      },
      {
        "text": "Coherence depends on the logical development of ideas.",
        "reading": "කෝහීරන්ස් ඩිපෙන්ඩ්ස් ඔන් ද ලොජිකල් ඩිවෙලප්මන්ට් ඔෆ් අයිඩියස්.",
        "meaning": "අර්ථමය අඛණ්ඩතාව අදහස්වල තාර්කික වර්ධනය මත රඳා පවතී."
      },
      {
        "text": "Anaphora refers back to an element mentioned earlier.",
        "reading": "අනෆර රිෆර්ස් බැක් ටු ඇන් එලිමන්ට් මෙන්ෂන්ඩ් අර්ලියර්.",
        "meaning": "අනාෆොරා පෙර සඳහන් කළ අංගයකට යොමු කරයි."
      },
      {
        "text": "Thematic progression balances given and new information.",
        "reading": "තිමැටික් ප්‍රග්‍රෙෂන් බැලන්සිස් ගිවන් ඇන්ඩ් නියු ඉන්ෆොමේෂන්.",
        "meaning": "මාතෘකා ප්‍රගතිය දන්නා හා නව තොරතුරු අතර සමතුලිතතාව රකියි."
      }
    ],
    "dialogue": [
      {
        "text": "Why is this paragraph difficult to follow?",
        "reading": "වයි ඉස් දිස් පැරග්‍රාෆ් ඩිෆිකල්ට් ටු ෆොලෝ?",
        "meaning": "මෙම ඡේදය අනුගමනය කිරීමට අපහසු ඇයි?"
      },
      {
        "text": "The references are not sufficiently clear.",
        "reading": "ද රෙෆරන්සිස් ආ නොට් සෆිෂන්ට්ලි ක්ලියර්.",
        "meaning": "යොමු කිරීම් ප්‍රමාණවත් ලෙස පැහැදිලි නැහැ."
      },
      {
        "text": "How can we improve the flow?",
        "reading": "හවු කැන් වී ඉම්ප්‍රූව් ද ෆ්ලෝ?",
        "meaning": "තොරතුරු ගලායාම වැඩිදියුණු කරන්නේ කෙසේද?"
      },
      {
        "text": "Use clear links and introduce new concepts gradually.",
        "reading": "යූස් ක්ලියර් ලින්ක්ස් ඇන්ඩ් ඉන්ට්‍රඩූස් නියු කොන්සෙප්ට්ස් ග්‍රැජුවලි.",
        "meaning": "පැහැදිලි සම්බන්ධක යොදා නව සංකල්ප ක්‍රමයෙන් හඳුන්වා දීමෙන්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen to the statement and choose the most precise interpretation.",
      "audio": "Cohesion links sentences through visible linguistic devices. Coherence depends on the logical development of ideas. Anaphora refers back to an element mentioned earlier. Thematic progression balances given and new information.",
      "reading": "කොහීෂන් ලින්ක්ස් සෙන්ටන්සිස් ත්‍රූ විසිබල් ලින්ග්විස්ටික් ඩිවයිසිස්. කෝහීරන්ස් ඩිපෙන්ඩ්ස් ඔන් ද ලොජිකල් ඩිවෙලප්මන්ට් ඔෆ් අයිඩියස්. අනෆර රිෆර්ස් බැක් ටු ඇන් එලිමන්ට් මෙන්ෂන්ඩ් අර්ලියර්. තිමැටික් ප්‍රග්‍රෙෂන් බැලන්සිස් ගිවන් ඇන්ඩ් නියු ඉන්ෆොමේෂන්.",
      "options": [
        "Context is irrelevant to interpretation.",
        "Every claim is absolutely certain.",
        "පාඨ සම්බන්ධතාව භාෂාමය ක්‍රමවලින් වාක්‍ය එකට බැඳේ. අර්ථමය අඛණ්ඩතාව අදහස්වල තාර්කික වර්ධනය මත රඳා පවතී."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson's topic?",
        "options": [
          "thematic progression",
          "ellipsis",
          "cohesion"
        ],
        "answer": 2,
        "explanation": "cohesion is a key concept in this topic."
      },
      {
        "prompt": "Which term is important for understanding this field?",
        "options": [
          "cataphora",
          "referential chain",
          "conjunction"
        ],
        "answer": 0,
        "explanation": "cataphora is an important related concept."
      },
      {
        "prompt": "Which approach is most reliable?",
        "options": [
          "Ignore alternative interpretations",
          "Consider context and limitations",
          "Present an assumption as fact"
        ],
        "answer": 1,
        "explanation": "Context and limitations help prevent unsupported conclusions."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Hide the lack of evidence",
          "Remove every qualification",
          "State the degree of certainty precisely"
        ],
        "answer": 2,
        "explanation": "Precisely marking uncertainty improves reliability."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l46",
    "unit": "C2 · Translation ethics and translator visibility",
    "title": "C2 · 46 · Translation ethics and translator visibility",
    "objective": "Examine translator responsibility, intervention, fidelity and cultural mediation.",
    "vocabulary": [
      {
        "word": "translation ethics",
        "reading": "ට්‍රාන්ස්ලේෂන් එතික්ස්",
        "meaning": "පරිවර්තන ආචාරධර්ම",
        "example": "A translation decision can alter the tone of the source text.",
        "translation": "පරිවර්තන තීරණයක් මුල් පාඨයේ ස්වරය වෙනස් කළ හැක."
      },
      {
        "word": "visibility",
        "reading": "විසිබිලිටි",
        "meaning": "දෘශ්‍යමානභාවය",
        "example": "Translator visibility depends on genre and publishing practice.",
        "translation": "පරිවර්තකයාගේ දෘශ්‍යමානභාවය ප්‍රභේදය හා ප්‍රකාශන ක්‍රමය මත රඳා පවතී."
      },
      {
        "word": "intervention",
        "reading": "ඉන්ටර්වෙන්ෂන්",
        "meaning": "මැදිහත්වීම",
        "example": "Cultural mediation requires knowledge of both contexts.",
        "translation": "සංස්කෘතික මැදිහත්වීමට සංස්කෘතික පරිසර දෙකම දැනගැනීම අවශ්‍යය."
      },
      {
        "word": "fidelity",
        "reading": "ෆිඩෙලිටි",
        "meaning": "විශ්වාසනීය අනුගතභාවය",
        "example": "A translator's note can explain untranslatability.",
        "translation": "පරිවර්තක සටහනක් පරිවර්තනය කළ නොහැකි බව පැහැදිලි කළ හැක."
      },
      {
        "word": "cultural mediation",
        "reading": "කල්චරල් මීඩියේෂන්",
        "meaning": "සංස්කෘතික මැදිහත්වීම",
        "example": "The report defines “cultural mediation” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “සංස්කෘතික මැදිහත්වීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "untranslatability",
        "reading": "අන්ට්‍රාන්ස්ලේටබිලිටි",
        "meaning": "පරිවර්තනය කළ නොහැකි බව",
        "example": "The authors use “untranslatability” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “පරිවර්තනය කළ නොහැකි බව” යන පදය භාවිත කරති."
      },
      {
        "word": "paratext",
        "reading": "පැරටෙක්ස්ට්",
        "meaning": "අමතර පාඨ",
        "example": "Understanding “paratext” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අමතර පාඨ” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "translation decision",
        "reading": "ට්‍රාන්ස්ලේෂන් ඩිසිෂන්",
        "meaning": "පරිවර්තන තීරණය",
        "example": "The conclusion explains how “translation decision” applies in this context.",
        "translation": "නිගමනයේදී “පරිවර්තන තීරණය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In expert discourse, distinguish claims, evidence and interpretation. Mark degrees of certainty clearly, state limitations and connect each conclusion to an appropriate argument. Express complex relationships through precise linking devices and consistent terminology.",
    "examples": [
      {
        "text": "A translation decision can alter the tone of the source text.",
        "reading": "අ ට්‍රාන්ස්ලේෂන් ඩිසිෂන් කැන් ඕල්ටර් ද ටෝන් ඔෆ් ද සෝර්ස් ටෙක්ස්ට්.",
        "meaning": "පරිවර්තන තීරණයක් මුල් පාඨයේ ස්වරය වෙනස් කළ හැක."
      },
      {
        "text": "Translator visibility depends on genre and publishing practice.",
        "reading": "ට්‍රාන්ස්ලේටර් විසිබිලිටි ඩිපෙන්ඩ්ස් ඔන් ෂෝන්‍ර ඇන්ඩ් පබ්ලිෂිං ප්‍රැක්ටිස්.",
        "meaning": "පරිවර්තකයාගේ දෘශ්‍යමානභාවය ප්‍රභේදය හා ප්‍රකාශන ක්‍රමය මත රඳා පවතී."
      },
      {
        "text": "Cultural mediation requires knowledge of both contexts.",
        "reading": "කල්චරල් මීඩියේෂන් රික්වයර්ස් නාලිජ් ඔෆ් බෝත් කොන්ටෙක්ස්ට්ස්.",
        "meaning": "සංස්කෘතික මැදිහත්වීමට සංස්කෘතික පරිසර දෙකම දැනගැනීම අවශ්‍යය."
      },
      {
        "text": "A translator's note can explain untranslatability.",
        "reading": "අ ට්‍රාන්ස්ලේටර්ස් නෝට් කැන් එක්ස්ප්ලේන් අන්ට්‍රාන්ස්ලේටබිලිටි.",
        "meaning": "පරිවර්තක සටහනක් පරිවර්තනය කළ නොහැකි බව පැහැදිලි කළ හැක."
      }
    ],
    "dialogue": [
      {
        "text": "May a translator intervene?",
        "reading": "මේ අ ට්‍රාන්ස්ලේටර් ඉන්ටර්වීන්?",
        "meaning": "පරිවර්තකයාට මැදිහත් විය හැකිද?"
      },
      {
        "text": "Only when the intervention is justified and transparent.",
        "reading": "ඕන්ලි වෙන් දි ඉන්ටර්වෙන්ෂන් ඉස් ජස්ටිෆයිඩ් ඇන්ඩ් ට්‍රාන්ස්පැරන්ට්.",
        "meaning": "මැදිහත්වීම සාධාරණ හා විනිවිද පෙනෙන විට පමණයි."
      },
      {
        "text": "How do we preserve cultural nuance?",
        "reading": "හවු ඩූ වී ප්‍රිසර්ව් කල්චරල් නූආන්ස්?",
        "meaning": "සංස්කෘතික සියුම් අර්ථය රකින්නේ කෙසේද?"
      },
      {
        "text": "Through explanation, adaptation or a careful note.",
        "reading": "ත්‍රූ එක්ස්ප්ලනේෂන්, ඇඩැප්ටේෂන් ඕර් අ කෙයර්ෆුල් නෝට්.",
        "meaning": "පැහැදිලි කිරීමෙන්, අනුවර්තනයෙන් හෝ සැලකිලිමත් සටහනකින්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen to the statement and choose the most precise interpretation.",
      "audio": "A translation decision can alter the tone of the source text. Translator visibility depends on genre and publishing practice. Cultural mediation requires knowledge of both contexts. A translator's note can explain untranslatability.",
      "reading": "අ ට්‍රාන්ස්ලේෂන් ඩිසිෂන් කැන් ඕල්ටර් ද ටෝන් ඔෆ් ද සෝර්ස් ටෙක්ස්ට්. ට්‍රාන්ස්ලේටර් විසිබිලිටි ඩිපෙන්ඩ්ස් ඔන් ෂෝන්‍ර ඇන්ඩ් පබ්ලිෂිං ප්‍රැක්ටිස්. කල්චරල් මීඩියේෂන් රික්වයර්ස් නාලිජ් ඔෆ් බෝත් කොන්ටෙක්ස්ට්ස්. අ ට්‍රාන්ස්ලේටර්ස් නෝට් කැන් එක්ස්ප්ලේන් අන්ට්‍රාන්ස්ලේටබිලිටි.",
      "options": [
        "පරිවර්තන තීරණයක් මුල් පාඨයේ ස්වරය වෙනස් කළ හැක. පරිවර්තකයාගේ දෘශ්‍යමානභාවය ප්‍රභේදය හා ප්‍රකාශන ක්‍රමය මත රඳා පවතී.",
        "Context is irrelevant to interpretation.",
        "Every claim is absolutely certain."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson's topic?",
        "options": [
          "translation ethics",
          "fidelity",
          "paratext"
        ],
        "answer": 0,
        "explanation": "translation ethics is a key concept in this topic."
      },
      {
        "prompt": "Which term is important for understanding this field?",
        "options": [
          "intervention",
          "untranslatability",
          "translation decision"
        ],
        "answer": 1,
        "explanation": "untranslatability is an important related concept."
      },
      {
        "prompt": "Which approach is most reliable?",
        "options": [
          "Ignore alternative interpretations",
          "Present an assumption as fact",
          "Consider context and limitations"
        ],
        "answer": 2,
        "explanation": "Context and limitations help prevent unsupported conclusions."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "State the degree of certainty precisely",
          "Hide the lack of evidence",
          "Remove every qualification"
        ],
        "answer": 0,
        "explanation": "Precisely marking uncertainty improves reliability."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l47",
    "unit": "C2 · Crisis communication and public trust",
    "title": "C2 · 47 · Crisis communication and public trust",
    "objective": "Craft accurate, timely and accountable messages under conditions of uncertainty.",
    "vocabulary": [
      {
        "word": "crisis statement",
        "reading": "ක්‍රයිසිස් ස්ටේට්මන්ට්",
        "meaning": "අර්බුද නිවේදනය",
        "example": "A crisis statement must separate facts from assumptions clearly.",
        "translation": "අර්බුද නිවේදනය කරුණු හා උපකල්පන පැහැදිලිව වෙන් කළ යුතුය."
      },
      {
        "word": "timeliness",
        "reading": "ටයිම්ලිනස්",
        "meaning": "කාලෝචිතභාවය",
        "example": "A timely correction can prevent rumours from spreading.",
        "translation": "කාලෝචිත නිවැරදි කිරීමකට කටකතා පැතිරීම වැළැක්විය හැක."
      },
      {
        "word": "fact-checking",
        "reading": "ෆැක්ට් චෙකිං",
        "meaning": "කරුණු පරීක්ෂාව",
        "example": "Transparency does not mean publishing unverified data.",
        "translation": "විනිවිදභාවය යනු තහවුරු නොකළ දත්ත ප්‍රකාශ කිරීම නොවේ."
      },
      {
        "word": "rumour",
        "reading": "රූමර්",
        "meaning": "කටකතාව",
        "example": "An accountable message states what remains unknown.",
        "translation": "වගකීම් සහිත පණිවිඩයක් තවමත් නොදන්නා දේ සඳහන් කරයි."
      },
      {
        "word": "transparency",
        "reading": "ට්‍රාන්ස්පැරන්සි",
        "meaning": "විනිවිදභාවය",
        "example": "The report defines “transparency” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “විනිවිදභාවය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "accountability",
        "reading": "අකවුන්ටබිලිටි",
        "meaning": "වගකීම",
        "example": "The authors use “accountability” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “වගකීම” යන පදය භාවිත කරති."
      },
      {
        "word": "reputational risk",
        "reading": "රෙපියුටේෂනල් රිස්ක්",
        "meaning": "කීර්තිනාම අවදානම",
        "example": "Understanding “reputational risk” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “කීර්තිනාම අවදානම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "corrective message",
        "reading": "කරෙක්ටිව් මෙසේජ්",
        "meaning": "නිවැරදි කිරීමේ පණිවිඩය",
        "example": "The conclusion explains how “corrective message” applies in this context.",
        "translation": "නිගමනයේදී “නිවැරදි කිරීමේ පණිවිඩය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In expert discourse, distinguish claims, evidence and interpretation. Mark degrees of certainty clearly, state limitations and connect each conclusion to an appropriate argument. Express complex relationships through precise linking devices and consistent terminology.",
    "examples": [
      {
        "text": "A crisis statement must separate facts from assumptions clearly.",
        "reading": "අ ක්‍රයිසිස් ස්ටේට්මන්ට් මස්ට් සෙපරේට් ෆැක්ට්ස් ෆ්‍රම් අසම්ප්ෂන්ස් ක්ලියර්ලි.",
        "meaning": "අර්බුද නිවේදනය කරුණු හා උපකල්පන පැහැදිලිව වෙන් කළ යුතුය."
      },
      {
        "text": "A timely correction can prevent rumours from spreading.",
        "reading": "අ ටයිම්ලි කරෙක්ෂන් කැන් ප්‍රිවෙන්ට් රූමර්ස් ෆ්‍රම් ස්ප්‍රෙඩිං.",
        "meaning": "කාලෝචිත නිවැරදි කිරීමකට කටකතා පැතිරීම වැළැක්විය හැක."
      },
      {
        "text": "Transparency does not mean publishing unverified data.",
        "reading": "ට්‍රාන්ස්පැරන්සි ඩස් නොට් මීන් පබ්ලිෂිං අන්වෙරිෆයිඩ් ඩේටා.",
        "meaning": "විනිවිදභාවය යනු තහවුරු නොකළ දත්ත ප්‍රකාශ කිරීම නොවේ."
      },
      {
        "text": "An accountable message states what remains unknown.",
        "reading": "ඇන් අකවුන්ටබල් මෙසේජ් ස්ටේට්ස් වොට් රිමේන්ස් අන්නෝන්.",
        "meaning": "වගකීම් සහිත පණිවිඩයක් තවමත් නොදන්නා දේ සඳහන් කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Do we have confirmed information?",
        "reading": "ඩූ වී හැව් කන්ෆර්ම්ඩ් ඉන්ෆොමේෂන්?",
        "meaning": "අපට තහවුරු කළ තොරතුරු තිබෙනවාද?"
      },
      {
        "text": "We have some; we clearly mark the rest as unknown.",
        "reading": "වී හැව් සම්; වී ක්ලියර්ලි මාක් ද රෙස්ට් ඇස් අන්නෝන්.",
        "meaning": "කොටසක් තිබෙනවා; ඉතිරිය නොදන්නා බව පැහැදිලිව දක්වමු."
      },
      {
        "text": "When should we issue a correction?",
        "reading": "වෙන් ෂුඩ් වී ඉෂූ අ කරෙක්ෂන්?",
        "meaning": "නිවැරදි කිරීම යවන්නේ කවදාද?"
      },
      {
        "text": "As soon as the data are checked and the wording approved.",
        "reading": "ඇස් සූන් ඇස් ද ඩේටා ආ චෙක්ඩ් ඇන්ඩ් ද වර්ඩිං අප්‍රූව්ඩ්.",
        "meaning": "දත්ත පරීක්ෂා කර වචන තේරීම අනුමත කළ වහාම."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen to the statement and choose the most precise interpretation.",
      "audio": "A crisis statement must separate facts from assumptions clearly. A timely correction can prevent rumours from spreading. Transparency does not mean publishing unverified data. An accountable message states what remains unknown.",
      "reading": "අ ක්‍රයිසිස් ස්ටේට්මන්ට් මස්ට් සෙපරේට් ෆැක්ට්ස් ෆ්‍රම් අසම්ප්ෂන්ස් ක්ලියර්ලි. අ ටයිම්ලි කරෙක්ෂන් කැන් ප්‍රිවෙන්ට් රූමර්ස් ෆ්‍රම් ස්ප්‍රෙඩිං. ට්‍රාන්ස්පැරන්සි ඩස් නොට් මීන් පබ්ලිෂිං අන්වෙරිෆයිඩ් ඩේටා. ඇන් අකවුන්ටබල් මෙසේජ් ස්ටේට්ස් වොට් රිමේන්ස් අන්නෝන්.",
      "options": [
        "Context is irrelevant to interpretation.",
        "අර්බුද නිවේදනය කරුණු හා උපකල්පන පැහැදිලිව වෙන් කළ යුතුය. කාලෝචිත නිවැරදි කිරීමකට කටකතා පැතිරීම වැළැක්විය හැක.",
        "Every claim is absolutely certain."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson's topic?",
        "options": [
          "rumour",
          "crisis statement",
          "reputational risk"
        ],
        "answer": 1,
        "explanation": "crisis statement is a key concept in this topic."
      },
      {
        "prompt": "Which term is important for understanding this field?",
        "options": [
          "fact-checking",
          "corrective message",
          "accountability"
        ],
        "answer": 2,
        "explanation": "accountability is an important related concept."
      },
      {
        "prompt": "Which approach is most reliable?",
        "options": [
          "Consider context and limitations",
          "Ignore alternative interpretations",
          "Present an assumption as fact"
        ],
        "answer": 0,
        "explanation": "Context and limitations help prevent unsupported conclusions."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Hide the lack of evidence",
          "State the degree of certainty precisely",
          "Remove every qualification"
        ],
        "answer": 1,
        "explanation": "Precisely marking uncertainty improves reliability."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l48",
    "unit": "C2 · Forensic pragmatics and utterance interpretation",
    "title": "C2 · 48 · Forensic pragmatics and utterance interpretation",
    "objective": "Interpret speech acts, implicatures and context without premature conclusions.",
    "vocabulary": [
      {
        "word": "speech act",
        "reading": "ස්පීච් ඇක්ට්",
        "meaning": "කථන ක්‍රියාව",
        "example": "Literal content does not always capture a speaker's intention.",
        "translation": "වචනාර්ථය සැමවිටම කථකයාගේ අරමුණ ඇතුළත් නොකරයි."
      },
      {
        "word": "implicature",
        "reading": "ඉම්ප්ලිකචර්",
        "meaning": "අඟවන අර්ථය",
        "example": "An implicature depends on the speakers' shared knowledge.",
        "translation": "අඟවන අර්ථය සංවාදකයන්ගේ පොදු දැනුම මත රඳා පවතී."
      },
      {
        "word": "presupposition",
        "reading": "ප්‍රීසප්පොසිෂන්",
        "meaning": "පූර්ව උපකල්පනය",
        "example": "One utterance can perform several speech acts at once.",
        "translation": "එක් ප්‍රකාශයක් එකවර කථන ක්‍රියා කිහිපයක් ඉටු කළ හැක."
      },
      {
        "word": "denial",
        "reading": "ඩිනයිල්",
        "meaning": "ප්‍රතික්ෂේප කිරීම",
        "example": "A conclusion must consider alternative explanations.",
        "translation": "නිගමනය විකල්ප පැහැදිලි කිරීම් සලකා බැලිය යුතුය."
      },
      {
        "word": "indirectness",
        "reading": "ඉන්ඩිරෙක්ට්නස්",
        "meaning": "වක්‍රභාවය",
        "example": "The report defines “indirectness” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “වක්‍රභාවය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "contextual cue",
        "reading": "කන්ටෙක්ස්චුවල් කියු",
        "meaning": "සන්දර්භීය ඉඟිය",
        "example": "The authors use “contextual cue” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “සන්දර්භීය ඉඟිය” යන පදය භාවිත කරති."
      },
      {
        "word": "testimony",
        "reading": "ටෙස්ටිමනි",
        "meaning": "සාක්ෂි ප්‍රකාශය",
        "example": "Understanding “testimony” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “සාක්ෂි ප්‍රකාශය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "interpretive caveat",
        "reading": "ඉන්ටර්ප්‍රිටිව් කැවියට්",
        "meaning": "අර්ථකථන සීමා සටහන",
        "example": "The conclusion explains how “interpretive caveat” applies in this context.",
        "translation": "නිගමනයේදී “අර්ථකථන සීමා සටහන” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In expert discourse, distinguish claims, evidence and interpretation. Mark degrees of certainty clearly, state limitations and connect each conclusion to an appropriate argument. Express complex relationships through precise linking devices and consistent terminology.",
    "examples": [
      {
        "text": "Literal content does not always capture a speaker's intention.",
        "reading": "ලිටරල් කන්ටෙන්ට් ඩස් නොට් ඕල්වේස් කැප්චර් අ ස්පීකර්ස් ඉන්ටෙන්ෂන්.",
        "meaning": "වචනාර්ථය සැමවිටම කථකයාගේ අරමුණ ඇතුළත් නොකරයි."
      },
      {
        "text": "An implicature depends on the speakers' shared knowledge.",
        "reading": "ඇන් ඉම්ප්ලිකචර් ඩිපෙන්ඩ්ස් ඔන් ද ස්පීකර්ස් ෂෙයර්ඩ් නාලිජ්.",
        "meaning": "අඟවන අර්ථය සංවාදකයන්ගේ පොදු දැනුම මත රඳා පවතී."
      },
      {
        "text": "One utterance can perform several speech acts at once.",
        "reading": "වන් අටරන්ස් කැන් පර්ෆෝර්ම් සෙවරල් ස්පීච් ඇක්ට්ස් ඇට් වන්ස්.",
        "meaning": "එක් ප්‍රකාශයක් එකවර කථන ක්‍රියා කිහිපයක් ඉටු කළ හැක."
      },
      {
        "text": "A conclusion must consider alternative explanations.",
        "reading": "අ කන්ක්ලූෂන් මස්ට් කන්සිඩර් අල්ටර්නටිව් එක්ස්ප්ලනේෂන්ස්.",
        "meaning": "නිගමනය විකල්ප පැහැදිලි කිරීම් සලකා බැලිය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Was that a promise or a proposal?",
        "reading": "වොස් දැට් අ ප්‍රොමිස් ඕර් අ ප්‍රපෝසල්?",
        "meaning": "එය පොරොන්දුවක්ද යෝජනාවක්ද?"
      },
      {
        "text": "The context suggests a proposal, but is not decisive.",
        "reading": "ද කොන්ටෙක්ස්ට් සජෙස්ට්ස් අ ප්‍රපෝසල්, බට් ඉස් නොට් ඩිසයිසිව්.",
        "meaning": "සන්දර්භය යෝජනාවක් පෙන්වයි, නමුත් එය තීරණාත්මක නොවේ."
      },
      {
        "text": "Can intention be established from one sentence alone?",
        "reading": "කැන් ඉන්ටෙන්ෂන් බී එස්ටැබ්ලිෂ්ඩ් ෆ්‍රම් වන් සෙන්ටන්ස් අලෝන්?",
        "meaning": "එක් වාක්‍යයකින් පමණක් අරමුණ තීරණය කළ හැකිද?"
      },
      {
        "text": "No; broader context and additional evidence are needed.",
        "reading": "නෝ; බ්‍රෝඩර් කොන්ටෙක්ස්ට් ඇන්ඩ් අඩිෂනල් එවිඩන්ස් ආ නීඩඩ්.",
        "meaning": "නැහැ; පුළුල් සන්දර්භය හා අමතර සාක්ෂි අවශ්‍යයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen to the statement and choose the most precise interpretation.",
      "audio": "Literal content does not always capture a speaker's intention. An implicature depends on the speakers' shared knowledge. One utterance can perform several speech acts at once. A conclusion must consider alternative explanations.",
      "reading": "ලිටරල් කන්ටෙන්ට් ඩස් නොට් ඕල්වේස් කැප්චර් අ ස්පීකර්ස් ඉන්ටෙන්ෂන්. ඇන් ඉම්ප්ලිකචර් ඩිපෙන්ඩ්ස් ඔන් ද ස්පීකර්ස් ෂෙයර්ඩ් නාලිජ්. වන් අටරන්ස් කැන් පර්ෆෝර්ම් සෙවරල් ස්පීච් ඇක්ට්ස් ඇට් වන්ස්. අ කන්ක්ලූෂන් මස්ට් කන්සිඩර් අල්ටර්නටිව් එක්ස්ප්ලනේෂන්ස්.",
      "options": [
        "Context is irrelevant to interpretation.",
        "Every claim is absolutely certain.",
        "වචනාර්ථය සැමවිටම කථකයාගේ අරමුණ ඇතුළත් නොකරයි. අඟවන අර්ථය සංවාදකයන්ගේ පොදු දැනුම මත රඳා පවතී."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson's topic?",
        "options": [
          "denial",
          "testimony",
          "speech act"
        ],
        "answer": 2,
        "explanation": "speech act is a key concept in this topic."
      },
      {
        "prompt": "Which term is important for understanding this field?",
        "options": [
          "contextual cue",
          "presupposition",
          "interpretive caveat"
        ],
        "answer": 0,
        "explanation": "contextual cue is an important related concept."
      },
      {
        "prompt": "Which approach is most reliable?",
        "options": [
          "Ignore alternative interpretations",
          "Consider context and limitations",
          "Present an assumption as fact"
        ],
        "answer": 1,
        "explanation": "Context and limitations help prevent unsupported conclusions."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Hide the lack of evidence",
          "Remove every qualification",
          "State the degree of certainty precisely"
        ],
        "answer": 2,
        "explanation": "Precisely marking uncertainty improves reliability."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l49",
    "unit": "C2 · Structured debate, rebuttal and synthesis",
    "title": "C2 · 49 · Structured debate, rebuttal and synthesis",
    "objective": "Defend a complex position, answer objections and integrate valid counterarguments.",
    "vocabulary": [
      {
        "word": "thesis",
        "reading": "තිසිස්",
        "meaning": "මූලික තර්කය",
        "example": "A thesis must be precise enough to be challenged.",
        "translation": "මූලික තර්කය අභියෝග කළ හැකි තරම් නිශ්චිත විය යුතුය."
      },
      {
        "word": "rebuttal",
        "reading": "රිබටල්",
        "meaning": "ප්‍රතිතර්කයෙන් බිඳ දැමීම",
        "example": "A concession can strengthen the overall argument.",
        "translation": "ප්‍රතිපක්ෂයේ කරුණක් පිළිගැනීම සමස්ත තර්කය ශක්තිමත් කළ හැක."
      },
      {
        "word": "concession",
        "reading": "කන්සෙෂන්",
        "meaning": "ප්‍රතිපක්ෂයේ කරුණක් පිළිගැනීම",
        "example": "A counterexample tests the reach of a general claim.",
        "translation": "ප්‍රතිඋදාහරණයක් සාමාන්‍ය ප්‍රකාශයේ පරාසය පරීක්ෂා කරයි."
      },
      {
        "word": "response",
        "reading": "රිස්පොන්ස්",
        "meaning": "පිළිතුරු තර්කය",
        "example": "Synthesis connects the justified insights of both sides.",
        "translation": "සංශ්ලේෂණය දෙපාර්ශ්වයේ සාධාරණ අදහස් සම්බන්ධ කරයි."
      },
      {
        "word": "synthesis",
        "reading": "සින්තිසිස්",
        "meaning": "සංශ්ලේෂණය",
        "example": "The report defines “synthesis” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “සංශ්ලේෂණය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "premise",
        "reading": "ප්‍රෙමිස්",
        "meaning": "පූර්ව පදනම",
        "example": "The authors use “premise” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “පූර්ව පදනම” යන පදය භාවිත කරති."
      },
      {
        "word": "counterexample",
        "reading": "කවුන්ටරෙක්සැම්පල්",
        "meaning": "ප්‍රතිඋදාහරණය",
        "example": "Understanding “counterexample” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “ප්‍රතිඋදාහරණය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "burden of argument",
        "reading": "බර්ඩන් ඔෆ් ආර්ගියුමන්ට්",
        "meaning": "තර්ක ඉදිරිපත් කිරීමේ වගකීම",
        "example": "The conclusion explains how “burden of argument” applies in this context.",
        "translation": "නිගමනයේදී “තර්ක ඉදිරිපත් කිරීමේ වගකීම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In expert discourse, distinguish claims, evidence and interpretation. Mark degrees of certainty clearly, state limitations and connect each conclusion to an appropriate argument. Express complex relationships through precise linking devices and consistent terminology.",
    "examples": [
      {
        "text": "A thesis must be precise enough to be challenged.",
        "reading": "අ තිසිස් මස්ට් බී ප්‍රිසයිස් ඉනෆ් ටු බී චැලෙන්ජ්ඩ්.",
        "meaning": "මූලික තර්කය අභියෝග කළ හැකි තරම් නිශ්චිත විය යුතුය."
      },
      {
        "text": "A concession can strengthen the overall argument.",
        "reading": "අ කන්සෙෂන් කැන් ස්ට්‍රෙන්ග්තන් දි ඕවරෝල් ආර්ගියුමන්ට්.",
        "meaning": "ප්‍රතිපක්ෂයේ කරුණක් පිළිගැනීම සමස්ත තර්කය ශක්තිමත් කළ හැක."
      },
      {
        "text": "A counterexample tests the reach of a general claim.",
        "reading": "අ කවුන්ටරෙක්සැම්පල් ටෙස්ට්ස් ද රීච් ඔෆ් අ ජෙනරල් ක්ලේම්.",
        "meaning": "ප්‍රතිඋදාහරණයක් සාමාන්‍ය ප්‍රකාශයේ පරාසය පරීක්ෂා කරයි."
      },
      {
        "text": "Synthesis connects the justified insights of both sides.",
        "reading": "සින්තිසිස් කනෙක්ට්ස් ද ජස්ටිෆයිඩ් ඉන්සයිට්ස් ඔෆ් බෝත් සයිඩ්ස්.",
        "meaning": "සංශ්ලේෂණය දෙපාර්ශ්වයේ සාධාරණ අදහස් සම්බන්ධ කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "What is the strongest objection to your thesis?",
        "reading": "වොට් ඉස් ද ස්ට්‍රොන්ගස්ට් ඔබ්ජෙක්ෂන් ටු යෝර් තිසිස්?",
        "meaning": "ඔබේ තර්කයට ඇති ප්‍රබලම විවේචනය කුමක්ද?"
      },
      {
        "text": "That it overlooks implementation costs.",
        "reading": "දැට් ඉට් ඕවර්ලුක්ස් ඉම්ප්ලිමෙන්ටේෂන් කොස්ට්ස්.",
        "meaning": "ක්‍රියාත්මක කිරීමේ වියදම් නොසලකා හරින බවයි."
      },
      {
        "text": "How do you respond to that objection?",
        "reading": "හවු ඩූ යූ රිස්පොන්ඩ් ටු දැට් ඔබ්ජෙක්ෂන්?",
        "meaning": "එම විවේචනයට ඔබ පිළිතුරු දෙන්නේ කෙසේද?"
      },
      {
        "text": "I accept part of it and clarify the conditions of application.",
        "reading": "අයි ඇක්සෙප්ට් පාර්ට් ඔෆ් ඉට් ඇන්ඩ් ක්ලැරිෆයි ද කන්ඩිෂන්ස් ඔෆ් ඇප්ලිකේෂන්.",
        "meaning": "විවේචනයේ කොටසක් පිළිගෙන අදාළ වීමේ කොන්දේසි පැහැදිලි කරමි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen to the statement and choose the most precise interpretation.",
      "audio": "A thesis must be precise enough to be challenged. A concession can strengthen the overall argument. A counterexample tests the reach of a general claim. Synthesis connects the justified insights of both sides.",
      "reading": "අ තිසිස් මස්ට් බී ප්‍රිසයිස් ඉනෆ් ටු බී චැලෙන්ජ්ඩ්. අ කන්සෙෂන් කැන් ස්ට්‍රෙන්ග්තන් දි ඕවරෝල් ආර්ගියුමන්ට්. අ කවුන්ටරෙක්සැම්පල් ටෙස්ට්ස් ද රීච් ඔෆ් අ ජෙනරල් ක්ලේම්. සින්තිසිස් කනෙක්ට්ස් ද ජස්ටිෆයිඩ් ඉන්සයිට්ස් ඔෆ් බෝත් සයිඩ්ස්.",
      "options": [
        "මූලික තර්කය අභියෝග කළ හැකි තරම් නිශ්චිත විය යුතුය. ප්‍රතිපක්ෂයේ කරුණක් පිළිගැනීම සමස්ත තර්කය ශක්තිමත් කළ හැක.",
        "Context is irrelevant to interpretation.",
        "Every claim is absolutely certain."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson's topic?",
        "options": [
          "thesis",
          "response",
          "counterexample"
        ],
        "answer": 0,
        "explanation": "thesis is a key concept in this topic."
      },
      {
        "prompt": "Which term is important for understanding this field?",
        "options": [
          "concession",
          "premise",
          "burden of argument"
        ],
        "answer": 1,
        "explanation": "premise is an important related concept."
      },
      {
        "prompt": "Which approach is most reliable?",
        "options": [
          "Ignore alternative interpretations",
          "Present an assumption as fact",
          "Consider context and limitations"
        ],
        "answer": 2,
        "explanation": "Context and limitations help prevent unsupported conclusions."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "State the degree of certainty precisely",
          "Hide the lack of evidence",
          "Remove every qualification"
        ],
        "answer": 0,
        "explanation": "Precisely marking uncertainty improves reliability."
      }
    ]
  }),
  () => ({
    "id": "en-c2-l50",
    "unit": "C2 · C2 capstone: integrated expert communication",
    "title": "C2 · 50 · C2 capstone: integrated expert communication",
    "objective": "Independently present, justify and defend a complex position while managing uncertainty precisely.",
    "vocabulary": [
      {
        "word": "integrated competence",
        "reading": "ඉන්ටග්‍රේටඩ් කොම්පිටන්ස්",
        "meaning": "ඒකාබද්ධ නිපුණතාව",
        "example": "The presentation links the question, method and findings into one whole.",
        "translation": "ඉදිරිපත් කිරීම ප්‍රශ්නය, ක්‍රමය හා සොයාගැනීම් එකම සමස්තයකට සම්බන්ධ කරයි."
      },
      {
        "word": "line of argument",
        "reading": "ලයින් ඔෆ් ආර්ගියුමන්ට්",
        "meaning": "තර්ක මාලාව",
        "example": "Every conclusion must have an adequate evidential basis.",
        "translation": "සෑම නිගමනයකටම ගැළපෙන සාක්ෂි පදනමක් තිබිය යුතුය."
      },
      {
        "word": "methodological limitation",
        "reading": "මෙතඩොලොජිකල් ලිමිටේෂන්",
        "meaning": "ක්‍රමවේදී සීමාව",
        "example": "A methodological limitation should be stated openly.",
        "translation": "ක්‍රමවේදී සීමාව විවෘතව සඳහන් කළ යුතුය."
      },
      {
        "word": "evidential basis",
        "reading": "එවිඩෙන්ෂල් බේසිස්",
        "meaning": "සාක්ෂි පදනම",
        "example": "Self-assessment identifies areas for further development.",
        "translation": "ස්වයං ඇගයීම තවදුරටත් දියුණු කළ යුතු ක්ෂේත්‍ර හෙළි කරයි."
      },
      {
        "word": "counterargument",
        "reading": "කවුන්ටරාර්ගියුමන්ට්",
        "meaning": "ප්‍රතිතර්කය",
        "example": "The report defines “counterargument” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ප්‍රතිතර්කය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "qualification of a claim",
        "reading": "ක්වොලිෆිකේෂන් ඔෆ් අ ක්ලේම්",
        "meaning": "ප්‍රකාශයක සීමා දැක්වීම",
        "example": "The authors use “qualification of a claim” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ප්‍රකාශයක සීමා දැක්වීම” යන පදය භාවිත කරති."
      },
      {
        "word": "concluding synthesis",
        "reading": "කන්ක්ලූඩිං සින්තිසිස්",
        "meaning": "අවසාන සංශ්ලේෂණය",
        "example": "Understanding “concluding synthesis” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අවසාන සංශ්ලේෂණය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "self-assessment",
        "reading": "සෙල්ෆ් අසෙස්මන්ට්",
        "meaning": "ස්වයං ඇගයීම",
        "example": "The conclusion explains how “self-assessment” applies in this context.",
        "translation": "නිගමනයේදී “ස්වයං ඇගයීම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In expert discourse, distinguish claims, evidence and interpretation. Mark degrees of certainty clearly, state limitations and connect each conclusion to an appropriate argument. Express complex relationships through precise linking devices and consistent terminology.",
    "examples": [
      {
        "text": "The presentation links the question, method and findings into one whole.",
        "reading": "ද ප්‍රෙසන්ටේෂන් ලින්ක්ස් ද ක්වෙස්චන්, මෙතඩ් ඇන්ඩ් ෆයින්ඩිංස් ඉන්ටු වන් හෝල්.",
        "meaning": "ඉදිරිපත් කිරීම ප්‍රශ්නය, ක්‍රමය හා සොයාගැනීම් එකම සමස්තයකට සම්බන්ධ කරයි."
      },
      {
        "text": "Every conclusion must have an adequate evidential basis.",
        "reading": "එව්රි කන්ක්ලූෂන් මස්ට් හැව් ඇන් ඇඩිකුවට් එවිඩෙන්ෂල් බේසිස්.",
        "meaning": "සෑම නිගමනයකටම ගැළපෙන සාක්ෂි පදනමක් තිබිය යුතුය."
      },
      {
        "text": "A methodological limitation should be stated openly.",
        "reading": "අ මෙතඩොලොජිකල් ලිමිටේෂන් ෂුඩ් බී ස්ටේටඩ් ඕපන්ලි.",
        "meaning": "ක්‍රමවේදී සීමාව විවෘතව සඳහන් කළ යුතුය."
      },
      {
        "text": "Self-assessment identifies areas for further development.",
        "reading": "සෙල්ෆ් අසෙස්මන්ට් අයිඩෙන්ටිෆයිස් එරියස් ෆෝර් ෆර්දර් ඩිවෙලප්මන්ට්.",
        "meaning": "ස්වයං ඇගයීම තවදුරටත් දියුණු කළ යුතු ක්ෂේත්‍ර හෙළි කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Can you summarize your central thesis?",
        "reading": "කැන් යූ සමරයිස් යෝර් සෙන්ට්‍රල් තිසිස්?",
        "meaning": "ඔබේ ප්‍රධාන තර්කය සාරාංශ කළ හැකිද?"
      },
      {
        "text": "I argue that the approach is justified, but only under clearly stated conditions.",
        "reading": "අයි ආර්ග්යු දැට් දි අප්‍රෝච් ඉස් ජස්ටිෆයිඩ්, බට් ඕන්ලි අන්ඩර් ක්ලියර්ලි ස්ටේටඩ් කන්ඩිෂන්ස්.",
        "meaning": "මෙම ප්‍රවේශය සාධාරණ බවත් එය පැහැදිලිව සඳහන් කළ කොන්දේසි යටතේ පමණක් බවත් මම තර්ක කරමි."
      },
      {
        "text": "What is the main limitation of your conclusion?",
        "reading": "වොට් ඉස් ද මේන් ලිමිටේෂන් ඔෆ් යෝර් කන්ක්ලූෂන්?",
        "meaning": "ඔබේ නිගමනයේ ප්‍රධාන සීමාව කුමක්ද?"
      },
      {
        "text": "The available data do not permit full generalization.",
        "reading": "දි ඇවේලබල් ඩේටා ඩූ නොට් පර්මිට් ෆුල් ජෙනරලයිසේෂන්.",
        "meaning": "ලබාගත හැකි දත්තවලින් සම්පූර්ණ සාමාන්‍යකරණයක් කළ නොහැක."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen to the statement and choose the most precise interpretation.",
      "audio": "The presentation links the question, method and findings into one whole. Every conclusion must have an adequate evidential basis. A methodological limitation should be stated openly. Self-assessment identifies areas for further development.",
      "reading": "ද ප්‍රෙසන්ටේෂන් ලින්ක්ස් ද ක්වෙස්චන්, මෙතඩ් ඇන්ඩ් ෆයින්ඩිංස් ඉන්ටු වන් හෝල්. එව්රි කන්ක්ලූෂන් මස්ට් හැව් ඇන් ඇඩිකුවට් එවිඩෙන්ෂල් බේසිස්. අ මෙතඩොලොජිකල් ලිමිටේෂන් ෂුඩ් බී ස්ටේටඩ් ඕපන්ලි. සෙල්ෆ් අසෙස්මන්ට් අයිඩෙන්ටිෆයිස් එරියස් ෆෝර් ෆර්දර් ඩිවෙලප්මන්ට්.",
      "options": [
        "Context is irrelevant to interpretation.",
        "ඉදිරිපත් කිරීම ප්‍රශ්නය, ක්‍රමය හා සොයාගැනීම් එකම සමස්තයකට සම්බන්ධ කරයි. සෑම නිගමනයකටම ගැළපෙන සාක්ෂි පදනමක් තිබිය යුතුය.",
        "Every claim is absolutely certain."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson's topic?",
        "options": [
          "evidential basis",
          "integrated competence",
          "concluding synthesis"
        ],
        "answer": 1,
        "explanation": "integrated competence is a key concept in this topic."
      },
      {
        "prompt": "Which term is important for understanding this field?",
        "options": [
          "methodological limitation",
          "self-assessment",
          "qualification of a claim"
        ],
        "answer": 2,
        "explanation": "qualification of a claim is an important related concept."
      },
      {
        "prompt": "Which approach is most reliable?",
        "options": [
          "Consider context and limitations",
          "Ignore alternative interpretations",
          "Present an assumption as fact"
        ],
        "answer": 0,
        "explanation": "Context and limitations help prevent unsupported conclusions."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Hide the lack of evidence",
          "State the degree of certainty precisely",
          "Remove every qualification"
        ],
        "answer": 1,
        "explanation": "Precisely marking uncertainty improves reliability."
      }
    ]
  })
];
export const LESSON_COUNT = lessonFactories.length;
export function getLesson(index) { if (!Number.isInteger(index) || index < 0 || index >= LESSON_COUNT) return null; return lessonFactories[index](); }
export function forEachLesson(callback) { for (let index=0; index<LESSON_COUNT; index+=1) callback(lessonFactories[index](),index); }
