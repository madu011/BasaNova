// Lazy BasaNova English C1 lesson data. One lesson object is created on demand.
const lessonFactories = [
  () => ({
    "id": "en-c1-l1",
    "unit": "C1 · Nuance and register",
    "title": "C1 · 1 · Nuance and register",
    "objective": "Choose natural, precise language for formal and informal situations.",
    "vocabulary": [
      {
        "word": "nuance",
        "reading": "න්‍යුවාන්ස්",
        "meaning": "සූක්ෂ්ම වෙනස",
        "example": "A small nuance changes the meaning.",
        "exampleReading": "න්‍යුවාන්ස්",
        "translation": "කුඩා සූක්ෂ්ම වෙනසක් අර්ථය වෙනස් කරයි."
      },
      {
        "word": "register",
        "reading": "රෙජිස්ටර්",
        "meaning": "භාෂා භාවිත මට්ටම",
        "example": "The register is too informal.",
        "exampleReading": "රෙජිස්ටර්",
        "translation": "භාෂා භාවිතය අතිශය අවිධිමත්ය."
      },
      {
        "word": "appropriate",
        "reading": "අප්‍රෝප්‍රියේට්",
        "meaning": "සුදුසු",
        "example": "Choose an appropriate expression.",
        "exampleReading": "අප්‍රෝප්‍රියේට්",
        "translation": "සුදුසු ප්‍රකාශයක් තෝරන්න."
      },
      {
        "word": "reserved",
        "reading": "රිසර්ව්ඩ්",
        "meaning": "සංයමයෙන් යුතු",
        "example": "Her response was reserved.",
        "exampleReading": "රිසර්ව්ඩ්",
        "translation": "ඇගේ පිළිතුර සංයමයෙන් යුතු විය."
      },
      {
        "word": "ambiguous",
        "reading": "ඇම්බිග්යුවස්",
        "meaning": "අර්ථ දෙකක් ඇති",
        "example": "The sentence is ambiguous.",
        "exampleReading": "ඇම්බිග්යුවස්",
        "translation": "වාක්‍යය අර්ථ දෙකක් ඇති එකකි."
      },
      {
        "word": "precise",
        "reading": "ප්‍රිසයිස්",
        "meaning": "නිශ්චිත",
        "example": "The deadline must be precise.",
        "exampleReading": "ප්‍රිසයිස්",
        "translation": "කාලසීමාව නිශ්චිත විය යුතුය."
      },
      {
        "word": "emphasis",
        "reading": "එම්ෆසිස්",
        "meaning": "අවධාරණය",
        "example": "Place emphasis on the outcome.",
        "exampleReading": "එම්ෆසිස්",
        "translation": "ප්‍රතිඵලය අවධාරණය කරන්න."
      },
      {
        "word": "wording",
        "reading": "වර්ඩිං",
        "meaning": "වචන ගැළපීම",
        "example": "Suggest clearer wording.",
        "exampleReading": "වර්ඩිං",
        "translation": "වඩා පැහැදිලි වචන යෝජනා කරන්න."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Formal contexts favour precise, neutral wording. Informal conversations often allow shorter, more direct expressions. Match tone to audience and purpose.",
    "examples": [
      {
        "text": "In this context, the expression is not entirely appropriate.",
        "reading": "ඉන් දිස් කොන්ටෙක්ස්ට්, දි එක්ස්ප්‍රෙෂන් ඉස් නොට් එන්ටයර්ලි අප්‍රෝප්‍රියේට්.",
        "meaning": "මෙම සන්දර්භයේදී එම ප්‍රකාශය සම්පූර්ණයෙන් සුදුසු නැත."
      },
      {
        "text": "I would like to clarify my point.",
        "reading": "අයි වුඩ් ලයික් ටු ක්ලැරිෆයි මයි පොයින්ට්.",
        "meaning": "මගේ අදහස වඩා පැහැදිලි කිරීමට කැමතියි."
      },
      {
        "text": "A more neutral wording might be better.",
        "reading": "අ මෝර් නියුට්‍රල් වර්ඩිං මයිට් බී බෙටර්.",
        "meaning": "වඩා මධ්‍යස්ථ වචන යෙදීම හොඳ වේවි."
      },
      {
        "text": "The emphasis should be on the evidence.",
        "reading": "දි එම්ෆසිස් ෂුඩ් බී ඔන් දි එවිඩන්ස්.",
        "meaning": "අවධාරණය සාක්ෂි මත තිබිය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Is this sentence sufficiently formal?",
        "reading": "ඉස් දිස් සෙන්ටන්ස් සෆිෂන්ට්ලි ෆෝමල්?",
        "meaning": "මෙම වාක්‍යය ප්‍රමාණවත් තරම් විධිමත්ද?"
      },
      {
        "text": "For the report, yes; in conversation it sounds stiff.",
        "reading": "ෆෝ දි රිපෝර්ට්, යෙස්; ඉන් කොන්වර්සේෂන් ඉට් සවුන්ඩ්ස් ස්ටිෆ්.",
        "meaning": "වාර්තාවට ගැළපේ, නමුත් කතාබහේදී දැඩි ලෙස ඇසේ."
      },
      {
        "text": "How would you rephrase it?",
        "reading": "හව් වුඩ් යූ රීෆ්‍රේස් ඉට්?",
        "meaning": "ඔබ එය නැවත වචනගත කරන්නේ කෙසේද?"
      },
      {
        "text": "I would suggest a more neutral expression.",
        "reading": "අයි වුඩ් සජෙස්ට් අ මෝර් නියුට්‍රල් එක්ස්ප්‍රෙෂන්.",
        "meaning": "මම වඩා මධ්‍යස්ථ ප්‍රකාශයක් යෝජනා කරමි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning: The expression is not entirely appropriate.",
      "audio": "The expression is not entirely appropriate.",
      "reading": "දි එක්ස්ප්‍රෙෂන් ඉස් නොට් එන්ටයර්ලි අප්‍රෝප්‍රියේට්.",
      "options": [
        "එම ප්‍රකාශය සම්පූර්ණයෙන්ම ගැළපෙන්නේ නැත.",
        "ප්‍රකාශය සම්පූර්ණයෙන් සුදුසු නැත.",
        "Neither answer is correct."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "A subtle difference in meaning?",
        "options": [
          "register",
          "nuance",
          "emphasis"
        ],
        "answer": 1,
        "explanation": "nuance — correct answer"
      },
      {
        "prompt": "Best for a formal report?",
        "options": [
          "slang",
          "ambiguous wording",
          "precise wording"
        ],
        "answer": 2,
        "explanation": "precise wording — correct answer"
      },
      {
        "prompt": "Meaning of reserved?",
        "options": [
          "restrained",
          "loud",
          "unclear"
        ],
        "answer": 0,
        "explanation": "restrained — correct answer"
      },
      {
        "prompt": "If a sentence has two possible meanings?",
        "options": [
          "precise",
          "ambiguous",
          "appropriate"
        ],
        "answer": 1,
        "explanation": "ambiguous — correct answer"
      }
    ]
  }),
  () => ({
    "id": "en-c1-l2",
    "unit": "C1 · Executive summaries and concise reports",
    "title": "C1 · 2 · Executive summaries and concise reports",
    "objective": "Condense complex information without losing essential evidence or conclusions.",
    "vocabulary": [
      {
        "word": "summary",
        "reading": "සමරි",
        "meaning": "සාරාංශය",
        "example": "The summary highlights the main findings.",
        "exampleReading": "සමරි",
        "translation": "සාරාංශය ප්‍රධාන සොයාගැනීම් පෙන්වයි."
      },
      {
        "word": "finding",
        "reading": "ෆයින්ඩිං",
        "meaning": "සොයාගැනීම",
        "example": "The key finding was confirmed.",
        "exampleReading": "ෆයින්ඩිං",
        "translation": "ප්‍රධාන සොයාගැනීම තහවුරු විය."
      },
      {
        "word": "scope",
        "reading": "ස්කෝප්",
        "meaning": "පරාසය",
        "example": "The report has a limited scope.",
        "exampleReading": "ස්කෝප්",
        "translation": "වාර්තාවට සීමිත පරාසයක් ඇත."
      },
      {
        "word": "crucial",
        "reading": "ක්‍රූෂල්",
        "meaning": "තීරණාත්මක",
        "example": "This is a crucial conclusion.",
        "exampleReading": "ක්‍රූෂල්",
        "translation": "මෙය තීරණාත්මක නිගමනයකි."
      },
      {
        "word": "highlight",
        "reading": "හයිලයිට්",
        "meaning": "ඉස්මතු කිරීම",
        "example": "Highlight the three main points.",
        "exampleReading": "හයිලයිට්",
        "translation": "ප්‍රධාන කරුණු තුන ඉස්මතු කරන්න."
      },
      {
        "word": "substantiation",
        "reading": "සබ්ස්ටැන්ෂියේෂන්",
        "meaning": "සාක්ෂිමය සහාය",
        "example": "The claim needs substantiation.",
        "exampleReading": "සබ්ස්ටැන්ෂියේෂන්",
        "translation": "ප්‍රකාශයට සාක්ෂිමය සහාය අවශ්‍යය."
      },
      {
        "word": "conclusion",
        "reading": "කන්ක්ලූෂන්",
        "meaning": "නිගමනය",
        "example": "The conclusion follows from the data.",
        "exampleReading": "කන්ක්ලූෂන්",
        "translation": "නිගමනය දත්තවලින් ලැබේ."
      },
      {
        "word": "overview",
        "reading": "ඕවර්වියු",
        "meaning": "සමාලෝචනය",
        "example": "Prepare a concise overview.",
        "exampleReading": "ඕවර්වියු",
        "translation": "කෙටි සමාලෝචනයක් සකස් කරන්න."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Organise a summary around purpose, key findings and conclusion. Remove secondary detail without changing the source's meaning or overstating certainty.",
    "examples": [
      {
        "text": "In brief, the results support the initial assumption.",
        "reading": "ඉන් බ්‍රීෆ්, දි රිසල්ට්ස් සපෝර්ට් දි ඉනිෂල් අසම්ප්ෂන්.",
        "meaning": "කෙටියෙන්, ප්‍රතිඵල ආරම්භක උපකල්පනයට සහාය දක්වයි."
      },
      {
        "text": "Three findings deserve particular attention.",
        "reading": "ත්‍රී ෆයින්ඩිංස් ඩිසර්ව් පර්ටිකියුලර් අටෙන්ෂන්.",
        "meaning": "සොයාගැනීම් තුනක් විශේෂ අවධානයට ලක්විය යුතුය."
      },
      {
        "text": "The conclusion is based on the available data.",
        "reading": "දි කන්ක්ලූෂන් ඉස් බේස්ඩ් ඔන් දි අවේලබල් ඩේටා.",
        "meaning": "නිගමනය පවතින දත්ත මත පදනම් වේ."
      },
      {
        "text": "A fuller analysis is included in the appendix.",
        "reading": "අ ෆුලර් අනැලිසිස් ඉස් ඉන්ක්ලූඩඩ් ඉන් දි අපෙන්ඩික්ස්.",
        "meaning": "වඩාත් සවිස්තර විශ්ලේෂණය ඇමුණුමේ ඇත."
      }
    ],
    "dialogue": [
      {
        "text": "Could you summarise the report briefly?",
        "reading": "කුඩ් යූ සමරයිස් දි රිපෝර්ට් බ්‍රීෆ්ලි?",
        "meaning": "වාර්තාව කෙටියෙන් සාරාංශ කළ හැකිද?"
      },
      {
        "text": "The main finding is that costs are declining.",
        "reading": "දි මේන් ෆයින්ඩිං ඉස් දැට් කොස්ට්ස් ආ ඩික්ලයිනිං.",
        "meaning": "ප්‍රධාන සොයාගැනීම වියදම් අඩුවීමයි."
      },
      {
        "text": "What supports that conclusion?",
        "reading": "වොට් සපෝර්ට්ස් දැට් කන්ක්ලූෂන්?",
        "meaning": "එම නිගමනයට සහාය වන්නේ කුමක්ද?"
      },
      {
        "text": "Data from the last three quarters.",
        "reading": "ඩේටා ෆ්‍රම් දි ලාස්ට් ත්‍රී ක්වාටර්ස්.",
        "meaning": "අවසන් කාර්තු තුනේ දත්තයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning: The main finding was confirmed.",
      "audio": "The main finding was confirmed.",
      "reading": "දි මේන් ෆයින්ඩිං වොස් කන්ෆර්ම්ඩ්.",
      "options": [
        "ප්‍රධාන සොයාගැනීම තවමත් තහවුරු කර නැත.",
        "Ниједан одговор није тачан.",
        "ප්‍රධාන සොයාගැනීම තහවුරු විය."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "A concise overview?",
        "options": [
          "scope",
          "summary",
          "appendix"
        ],
        "answer": 1,
        "explanation": "summary — correct answer"
      },
      {
        "prompt": "To select key points?",
        "options": [
          "omit",
          "expand",
          "highlight"
        ],
        "answer": 2,
        "explanation": "highlight — correct answer"
      },
      {
        "prompt": "Evidence supporting a claim?",
        "options": [
          "substantiation",
          "pause",
          "decoration"
        ],
        "answer": 0,
        "explanation": "substantiation — correct answer"
      },
      {
        "prompt": "A good summary focuses on?",
        "options": [
          "every minor detail",
          "key information",
          "unsupported opinions"
        ],
        "answer": 1,
        "explanation": "key information — correct answer"
      }
    ]
  }),
  () => ({
    "id": "en-c1-l3",
    "unit": "C1 · Academic seminars and argumentation",
    "title": "C1 · 3 · Academic seminars and argumentation",
    "objective": "Contribute to academic discussion, qualify claims and evaluate evidence.",
    "vocabulary": [
      {
        "word": "hypothesis",
        "reading": "හයිපොතසිස්",
        "meaning": "උපකල්පනය",
        "example": "The hypothesis is tested through research.",
        "exampleReading": "හයිපොතසිස්",
        "translation": "උපකල්පනය පර්යේෂණයෙන් පරීක්ෂා කරයි."
      },
      {
        "word": "methodology",
        "reading": "මෙතඩොලජි",
        "meaning": "ක්‍රමවේදය",
        "example": "The methodology must be transparent.",
        "exampleReading": "මෙතඩොලජි",
        "translation": "ක්‍රමවේදය පැහැදිලි විය යුතුය."
      },
      {
        "word": "sample",
        "reading": "සැම්පල්",
        "meaning": "නියැදිය",
        "example": "The sample is relatively small.",
        "exampleReading": "සැම්පල්",
        "translation": "නියැදිය සාපේක්ෂව කුඩාය."
      },
      {
        "word": "limitation",
        "reading": "ලිමිටේෂන්",
        "meaning": "සීමාව",
        "example": "The study has several limitations.",
        "exampleReading": "ලිමිටේෂන්",
        "translation": "අධ්‍යයනයට සීමා කිහිපයක් ඇත."
      },
      {
        "word": "correlation",
        "reading": "කොරලේෂන්",
        "meaning": "සහසම්බන්ධතාව",
        "example": "Correlation does not prove causation.",
        "exampleReading": "කොරලේෂන්",
        "translation": "සහසම්බන්ධතාව හේතුකාරකත්වය සනාථ නොකරයි."
      },
      {
        "word": "causation",
        "reading": "කොසේෂන්",
        "meaning": "හේතුකාරකත්වය",
        "example": "Causation requires further evidence.",
        "exampleReading": "කොසේෂන්",
        "translation": "හේතුකාරකත්වයට තවත් සාක්ෂි අවශ්‍යය."
      },
      {
        "word": "assumption",
        "reading": "අසම්ප්ෂන්",
        "meaning": "පූර්ව උපකල්පනය",
        "example": "That assumption remains unverified.",
        "exampleReading": "අසම්ප්ෂන්",
        "translation": "එම පූර්ව උපකල්පනය තහවුරු වී නැත."
      },
      {
        "word": "contribution",
        "reading": "කොන්ට්‍රිබියුෂන්",
        "meaning": "දායකත්වය",
        "example": "The paper makes a significant contribution.",
        "exampleReading": "කොන්ට්‍රිබියුෂන්",
        "translation": "ලිපිය සැලකිය යුතු දායකත්වයක් සපයයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Distinguish evidence, assumption and interpretation. Qualify claims with phrases such as “the findings suggest” or “within this sample” when evidence is not conclusive.",
    "examples": [
      {
        "text": "These data suggest a possible association.",
        "reading": "දීස් ඩේටා සජෙස්ට් අ පොසිබල් අසෝසියේෂන්.",
        "meaning": "මෙම දත්ත හැකි සම්බන්ධතාවක් පෙන්වයි."
      },
      {
        "text": "However, causation has not yet been established.",
        "reading": "හවෙවර්, කොසේෂන් හැස් නොට් යෙට් බීන් ඉස්ටැබ්ලිෂ්ඩ්.",
        "meaning": "කෙසේවෙතත් හේතුකාරකත්වය තවම සනාථ වී නැත."
      },
      {
        "text": "The methodology has certain limitations.",
        "reading": "දි මෙතඩොලජි හැස් සර්ටන් ලිමිටේෂන්ස්.",
        "meaning": "ක්‍රමවේදයට යම් සීමා තිබේ."
      },
      {
        "text": "The results should be interpreted cautiously.",
        "reading": "දි රිසල්ට්ස් ෂුඩ් බී ඉන්ටර්ප්‍රිටඩ් කොෂස්ලි.",
        "meaning": "ප්‍රතිඵල ප්‍රවේශමෙන් අර්ථ දැක්විය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "What is the central hypothesis?",
        "reading": "වොට් ඉස් දි සෙන්ට්‍රල් හයිපොතසිස්?",
        "meaning": "ප්‍රධාන උපකල්පනය කුමක්ද?"
      },
      {
        "text": "We assume that the work environment affects motivation.",
        "reading": "වී අසූම් දැට් දි වර්ක් එන්වයරන්මන්ට් අෆෙක්ට්ස් මෝටිවේෂන්.",
        "meaning": "වැඩ පරිසරය අභිප්‍රේරණයට බලපාන බව අපි උපකල්පනය කරමු."
      },
      {
        "text": "Does the sample support that conclusion?",
        "reading": "ඩස් දි සැම්පල් සපෝර්ට් දැට් කන්ක්ලූෂන්?",
        "meaning": "නියැදිය එම නිගමනයට සහාය දක්වනවාද?"
      },
      {
        "text": "Partly, although further research is needed.",
        "reading": "පාට්ලි, ඕල්දෝ ෆර්දර් රිසර්ච් ඉස් නීඩඩ්.",
        "meaning": "අර්ධ වශයෙන්, නමුත් තවත් පර්යේෂණ අවශ්‍යයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning: Correlation does not prove causation.",
      "audio": "Correlation does not prove causation.",
      "reading": "කොරලේෂන් ඩස් නොට් ප්‍රූව් කොසේෂන්.",
      "options": [
        "සහසම්බන්ධතාව හේතුකාරකත්වය සනාථ නොකරයි.",
        "සහසම්බන්ධතාව හේතුකාරකත්වය සනාථ කරයි.",
        "Ниједан одговор није тачан."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "A proposed explanation to test?",
        "options": [
          "conclusion",
          "hypothesis",
          "sample"
        ],
        "answer": 1,
        "explanation": "hypothesis — correct answer"
      },
      {
        "prompt": "Correlation does not prove?",
        "options": [
          "methodology",
          "contribution",
          "causation"
        ],
        "answer": 2,
        "explanation": "causation — correct answer"
      },
      {
        "prompt": "How should uncertain results be read?",
        "options": [
          "cautiously",
          "randomly",
          "without context"
        ],
        "answer": 0,
        "explanation": "cautiously — correct answer"
      },
      {
        "prompt": "Research method?",
        "options": [
          "correlation",
          "methodology",
          "limitation"
        ],
        "answer": 1,
        "explanation": "methodology — correct answer"
      }
    ]
  }),
  () => ({
    "id": "en-c1-l4",
    "unit": "C1 · Metaphor, idiom and implied meaning",
    "title": "C1 · 4 · Metaphor, idiom and implied meaning",
    "objective": "Interpret figurative language and use idioms naturally and accurately.",
    "vocabulary": [
      {
        "word": "metaphor",
        "reading": "මෙටෆර්",
        "meaning": "උපමාරූපකය",
        "example": "The metaphor strengthens the message.",
        "exampleReading": "මෙටෆර්",
        "translation": "උපමාරූපකය පණිවිඩය ශක්තිමත් කරයි."
      },
      {
        "word": "idiom",
        "reading": "ඉඩියම්",
        "meaning": "ව්‍යවහාර ප්‍රකාශය",
        "example": "An idiom is not translated word for word.",
        "exampleReading": "ඉඩියම්",
        "translation": "ව්‍යවහාරය වචනයෙන් වචනය පරිවර්තනය නොකරයි."
      },
      {
        "word": "literal",
        "reading": "ලිටරල්",
        "meaning": "වචනාර්ථමය",
        "example": "A literal translation does not always convey the intention.",
        "exampleReading": "ලිටරල්",
        "translation": "වචනාර්ථමය පරිවර්තනය සෑමවිටම අරමුණ ගෙන නොයයි."
      },
      {
        "word": "allusion",
        "reading": "අලූෂන්",
        "meaning": "සංकेतමය ඉඟිය",
        "example": "The allusion is subtle.",
        "exampleReading": "අලූෂන්",
        "translation": "සංकेतමය ඉඟිය සියුම්ය."
      },
      {
        "word": "connotation",
        "reading": "කොනටේෂන්",
        "meaning": "අනුසම්බන්ධ අර්ථය",
        "example": "The word has a negative connotation.",
        "exampleReading": "කොනටේෂන්",
        "translation": "වචනයට ඍණාත්මක අනුසම්බන්ධයක් ඇත."
      },
      {
        "word": "irony",
        "reading": "අයරනි",
        "meaning": "උපහාසය",
        "example": "Irony depends on context.",
        "exampleReading": "අයරනි",
        "translation": "උපහාසය සන්දර්භය මත රඳා පවතී."
      },
      {
        "word": "vivid",
        "reading": "විවිඩ්",
        "meaning": "චිත්‍රාත්මක",
        "example": "The description is vivid but remains clear.",
        "exampleReading": "විවිඩ්",
        "translation": "විස්තරය චිත්‍රාත්මක වුවත් පැහැදිලිව පවතී."
      },
      {
        "word": "convey",
        "reading": "කන්වේ",
        "meaning": "සන්නිවේදනය කිරීම",
        "example": "An expression can convey a strong emotion.",
        "exampleReading": "කන්වේ",
        "translation": "ප්‍රකාශයකට ප්‍රබල හැඟීමක් සන්නිවේදනය කළ හැක."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "The meaning of an idiom is often not the sum of its individual words. Check context, tone and cultural appropriateness before using it.",
    "examples": [
      {
        "text": "That is only the tip of the iceberg.",
        "reading": "දැට් ඉස් ඕන්ලි දි ටිප් ඔෆ් දි අයිස්බර්ග්.",
        "meaning": "එය විශාල ගැටලුවක කුඩා කොටසක් පමණි."
      },
      {
        "text": "Please do not take the remark literally.",
        "reading": "ප්ලීස් ඩූ නොට් ටේක් දි රිමාර්ක් ලිටරලි.",
        "meaning": "එම ප්‍රකාශය වචනාර්ථයෙන් නොගන්න."
      },
      {
        "text": "His comment carries a touch of irony.",
        "reading": "හිස් කොමෙන්ට් කැරීස් අ ටච් ඔෆ් අයරනි.",
        "meaning": "ඔහුගේ අදහසෙහි උපහාසයක් ඇත."
      },
      {
        "text": "The metaphor makes the text more vivid.",
        "reading": "දි මෙටෆර් මේක්ස් දි ටෙක්ස්ට් මෝර් විවිඩ්.",
        "meaning": "උපමාරූපකය පාඨය වඩා ජීවමාන කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "What does “the tip of the iceberg” imply?",
        "reading": "වොට් ඩස් දි ටිප් ඔෆ් දි අයිස්බර්ග් ඉම්ප්ලයි?",
        "meaning": "එම ප්‍රකාශයේ අදහස කුමක්ද?"
      },
      {
        "text": "It is a small part of a much larger issue.",
        "reading": "ඉට් ඉස් අ ස්මෝල් පාට් ඔෆ් අ මච් ලාජර් ඉෂූ.",
        "meaning": "එය ඊට වඩා විශාල ගැටලුවක කුඩා කොටසකි."
      },
      {
        "text": "So the meaning is not literal?",
        "reading": "සෝ දි මීනිං ඉස් නොට් ලිටරල්?",
        "meaning": "එසේ නම් වචනාර්ථය නොවේද?"
      },
      {
        "text": "Exactly; context reveals the figurative meaning.",
        "reading": "ඉග්සැක්ට්ලි; කොන්ටෙක්ස්ට් රිවීල්ස් දි ෆිගරටිව් මීනිං.",
        "meaning": "හරි; සන්දර්භය රූපක අර්ථය හෙළි කරයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning: Do not take the remark literally.",
      "audio": "Do not take the remark literally.",
      "reading": "ඩූ නොට් ටේක් දි රිමාර්ක් ලිටරලි.",
      "options": [
        "ප්‍රකාශය වචනාර්ථයෙන්ම ගන්න.",
        "ප්‍රකාශය වචනාර්ථයෙන් නොගන්න.",
        "Ниједан одговор није тачан."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "A fixed figurative expression?",
        "options": [
          "number",
          "idiom",
          "date"
        ],
        "answer": 1,
        "explanation": "idiom — correct answer"
      },
      {
        "prompt": "“Tip of the iceberg” means?",
        "options": [
          "the whole issue",
          "a literal iceberg",
          "a small visible part"
        ],
        "answer": 2,
        "explanation": "a small visible part — correct answer"
      },
      {
        "prompt": "Associated meaning?",
        "options": [
          "connotation",
          "metaphor",
          "literal"
        ],
        "answer": 0,
        "explanation": "connotation — correct answer"
      },
      {
        "prompt": "Irony depends on?",
        "options": [
          "temperature",
          "context",
          "spelling"
        ],
        "answer": 1,
        "explanation": "context — correct answer"
      }
    ]
  }),
  () => ({
    "id": "en-c1-l5",
    "unit": "C1 · Extended listening and inference",
    "title": "C1 · 5 · Extended listening and inference",
    "objective": "Identify a speaker’s position, tone, assumptions and implied conclusions in extended speech.",
    "vocabulary": [
      {
        "word": "implication",
        "reading": "ඉම්ප්ලිකේෂන්",
        "meaning": "අඟවන අදහස",
        "example": "The implication is not stated directly.",
        "exampleReading": "ඉම්ප්ලිකේෂන්",
        "translation": "අඟවන අදහස සෘජුව කියා නැත."
      },
      {
        "word": "tone",
        "reading": "ටෝන්",
        "meaning": "කථන ස්වරය",
        "example": "The speaker sounds sceptical.",
        "exampleReading": "ටෝන්",
        "translation": "කථකයාගේ ස්වරය සැක සහිතය."
      },
      {
        "word": "stance",
        "reading": "ස්ටෑන්ස්",
        "meaning": "ස්ථාවරය",
        "example": "The author takes a clear stance.",
        "exampleReading": "ස්ටෑන්ස්",
        "translation": "කර්තෘ පැහැදිලි ස්ථාවරයක් ගනී."
      },
      {
        "word": "assumption",
        "reading": "අසම්ප්ෂන්",
        "meaning": "පූර්ව උපකල්පනය",
        "example": "A hidden assumption shapes the conclusion.",
        "exampleReading": "අසම්ප්ෂන්",
        "translation": "සැඟවුණු උපකල්පනය නිගමනයට බලපායි."
      },
      {
        "word": "hint at",
        "reading": "හිન્ટ්",
        "meaning": "ඉඟි කිරීම",
        "example": "The speaker hints at a change.",
        "exampleReading": "හිન્ટ්",
        "translation": "කථකයා වෙනසක් ගැන ඉඟි කරයි."
      },
      {
        "word": "contradiction",
        "reading": "කොන්ට්‍රඩික්ෂන්",
        "meaning": "පරස්පරතාව",
        "example": "There is a contradiction in the text.",
        "exampleReading": "කොන්ට්‍රඩික්ෂන්",
        "translation": "පාඨයේ පරස්පරතාවක් ඇත."
      },
      {
        "word": "infer",
        "reading": "ඉන්ෆර්",
        "meaning": "නිගමනය කිරීම",
        "example": "We can infer that the plan was delayed.",
        "exampleReading": "ඉන්ෆර්",
        "translation": "සැලැස්ම කල් දැමූ බව නිගමනය කළ හැක."
      },
      {
        "word": "convincing",
        "reading": "කන්වින්සිං",
        "meaning": "ඒත්තුගන්වන",
        "example": "The argument is not fully convincing.",
        "exampleReading": "කන්වින්සිං",
        "translation": "තර්කය සම්පූර්ණයෙන් ඒත්තුගන්වන්නේ නැත."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "When listening, separate what is explicitly said from what is implied. Notice pauses, emphasis, hedging language and changes in tone.",
    "examples": [
      {
        "text": "The speaker did not object directly, but expressed doubt.",
        "reading": "දි ස්පීකර් ඩිඩ් නොට් ඔබ්ජෙක්ට් ඩිරෙක්ට්ලි, බට් එක්ස්ප්‍රෙස්ඩ් ඩවුට්.",
        "meaning": "කථකයා සෘජු විරෝධයක් නොදැක්වූ නමුත් සැකය පළ කළේය."
      },
      {
        "text": "From the tone, we can infer that she is unconvinced.",
        "reading": "ෆ්‍රම් දි ටෝන්, වී කැන් ඉන්ෆර් දැට් ෂී ඉස් අන්කන්වින්ස්ඩ්.",
        "meaning": "ස්වරයෙන් ඇය ඒත්තු ගොස් නැති බව නිගමනය කළ හැක."
      },
      {
        "text": "The claim rests on an unverified assumption.",
        "reading": "දි ක්ලේම් රෙස්ට්ස් ඔන් ඇන් අන්වෙරිෆයිඩ් අසම්ප්ෂන්.",
        "meaning": "ප්‍රකාශය පරීක්ෂා නොකළ උපකල්පනයක් මත පදනම් වේ."
      },
      {
        "text": "The conclusion is possible, but not inevitable.",
        "reading": "දි කන්ක්ලූෂන් ඉස් පොසිබල්, බට් නොට් ඉන්එවිටබල්.",
        "meaning": "එම නිගමනය හැකි නමුත් අනිවාර්ය නොවේ."
      }
    ],
    "dialogue": [
      {
        "text": "Did the speaker reject the proposal?",
        "reading": "ඩිඩ් දි ස්පීකර් රිජෙක්ට් දි ප්‍රපෝසල්?",
        "meaning": "කථකයා යෝජනාව ප්‍රතික්ෂේප කළාද?"
      },
      {
        "text": "Not directly, but she expressed serious doubt.",
        "reading": "නොට් ඩිරෙක්ට්ලි, බට් ෂී එක්ස්ප්‍රෙස්ඩ් සීරියස් ඩවුට්.",
        "meaning": "සෘජුව නොවේ, නමුත් බරපතළ සැකයක් පළ කළාය."
      },
      {
        "text": "What can we infer from her tone?",
        "reading": "වොට් කැන් වී ඉන්ෆර් ෆ්‍රම් හර් ටෝන්?",
        "meaning": "ඇගේ ස්වරයෙන් කුමක් නිගමනය කළ හැකිද?"
      },
      {
        "text": "She is probably not ready to support the plan.",
        "reading": "ෂී ඉස් ප්‍රොබබ්ලි නොට් රෙඩි ටු සපෝර්ට් දි ප්ලෑන්.",
        "meaning": "සැලැස්මට සහාය දීමට ඇය තවම සූදානම් නැති බව පෙනේ."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning: From the tone, we can infer that she is unconvinced.",
      "audio": "From the tone, we can infer that she is unconvinced.",
      "reading": "ෆ්‍රම් දි ටෝන්, වී කැන් ඉන්ෆර් දැට් ෂී ඉස් අන්කන්වින්ස්ඩ්.",
      "options": [
        "කථිකාව තවමත් ඒත්තු ගොස් නැති බවයි.",
        "Neither answer is correct.",
        "ස්වරයෙන් ඇය ඒත්තු ගොස් නැති බව නිගමනය කළ හැක."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "An unstated suggested meaning?",
        "options": [
          "title",
          "implication",
          "pause"
        ],
        "answer": 1,
        "explanation": "implication — correct answer"
      },
      {
        "prompt": "The speaker’s manner of speaking?",
        "options": [
          "sample",
          "summary",
          "tone"
        ],
        "answer": 2,
        "explanation": "tone — correct answer"
      },
      {
        "prompt": "An unexamined starting belief?",
        "options": [
          "assumption",
          "conclusion",
          "metaphor"
        ],
        "answer": 0,
        "explanation": "assumption — correct answer"
      },
      {
        "prompt": "Explicit and implied meanings are?",
        "options": [
          "always identical",
          "different",
          "unrelated to context"
        ],
        "answer": 1,
        "explanation": "different — correct answer"
      }
    ]
  }),
  () => ({
    "id": "en-c1-l6",
    "unit": "C1 · Presentations and challenging questions",
    "title": "C1 · 6 · Presentations and challenging questions",
    "objective": "Deliver complex presentations and answer critical questions with clarity and composure.",
    "vocabulary": [
      {
        "word": "presentation",
        "reading": "ප්‍රෙසන්ටේෂන්",
        "meaning": "ඉදිරිපත් කිරීම",
        "example": "The presentation lasts twenty minutes.",
        "exampleReading": "ප්‍රෙසන්ටේෂන්",
        "translation": "ඉදිරිපත් කිරීම විනාඩි විස්සක් පවතී."
      },
      {
        "word": "audience",
        "reading": "ඔඩියන්ස්",
        "meaning": "ප්‍රේක්ෂක පිරිස",
        "example": "The audience raised challenging questions.",
        "exampleReading": "ඔඩියන්ස්",
        "translation": "ප්‍රේක්ෂකයන් අභියෝගාත්මක ප්‍රශ්න ඇසූහ."
      },
      {
        "word": "thesis",
        "reading": "තීසිස්",
        "meaning": "මූලික තර්කය",
        "example": "The thesis must be clearly stated.",
        "exampleReading": "තීසිස්",
        "translation": "මූලික තර්කය පැහැදිලිව කිව යුතුය."
      },
      {
        "word": "clarification",
        "reading": "ක්ලැරිෆිකේෂන්",
        "meaning": "අතිරේක පැහැදිලි කිරීම",
        "example": "A clarification may help.",
        "exampleReading": "ක්ලැරිෆිකේෂන්",
        "translation": "අතිරේක පැහැදිලි කිරීමක් උපකාරී වේ."
      },
      {
        "word": "address",
        "reading": "අඩ්‍රෙස්",
        "meaning": "අදහස් දැක්වීම",
        "example": "I will address that comment.",
        "exampleReading": "අඩ්‍රෙස්",
        "translation": "එම අදහස ගැන අදහස් දක්වමි."
      },
      {
        "word": "reservation",
        "reading": "රෙසර්වේෂන්",
        "meaning": "සැකයක් / සීමාවක්",
        "example": "I understand your reservation.",
        "exampleReading": "රෙසර්වේෂන්",
        "translation": "ඔබගේ සැකය මට වැටහේ."
      },
      {
        "word": "rephrase",
        "reading": "රීෆ්‍රේස්",
        "meaning": "නැවත වචනගත කිරීම",
        "example": "I can rephrase my answer.",
        "exampleReading": "රීෆ්‍රේස්",
        "translation": "පිළිතුර නැවත වචනගත කළ හැක."
      },
      {
        "word": "concise",
        "reading": "කන්සයිස්",
        "meaning": "කෙටි හා පැහැදිලි",
        "example": "The answer should be concise.",
        "exampleReading": "කන්සයිස්",
        "translation": "පිළිතුර කෙටි හා පැහැදිලි විය යුතුය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Start with the central thesis, then provide evidence and an example. For a difficult question, acknowledge a limitation, clarify the term and explain your position.",
    "examples": [
      {
        "text": "I will begin by outlining the central thesis.",
        "reading": "අයි විල් බිගින් බයි අවුට්ලයිනිං දි සෙන්ට්‍රල් තීසිස්.",
        "meaning": "පළමුව ප්‍රධාන තර්කය ඉදිරිපත් කරමි."
      },
      {
        "text": "Allow me to clarify one assumption.",
        "reading": "අලවු මී ටු ක්ලැරිෆයි වන් අසම්ප්ෂන්.",
        "meaning": "එක් උපකල්පනයක් පැහැදිලි කිරීමට ඉඩ දෙන්න."
      },
      {
        "text": "That is a fair reservation; the data remain limited.",
        "reading": "දැට් ඉස් අ ෆෙයර් රෙසර්වේෂන්; දි ඩේටා රිමේන් ලිමිටඩ්.",
        "meaning": "එය සාධාරණ සැකයකි; දත්ත තවම සීමිතය."
      },
      {
        "text": "In short, the proposal remains viable.",
        "reading": "ඉන් ෂෝර්ට්, දි ප්‍රපෝසල් රිමේන්ස් වයබල්.",
        "meaning": "කෙටියෙන්, යෝජනාව තවම ක්‍රියාත්මක කළ හැකිය."
      }
    ],
    "dialogue": [
      {
        "text": "How would you respond to criticism of the method?",
        "reading": "හව් වුඩ් යූ රිස්පොන්ඩ් ටු ක්‍රිටිසිසම් ඔෆ් දි මෙතඩ්?",
        "meaning": "ක්‍රමවේදය පිළිබඳ විවේචනයකට පිළිතුරු දෙන්නේ කෙසේද?"
      },
      {
        "text": "I would first acknowledge the sample limitation.",
        "reading": "අයි වුඩ් ෆර්ස්ට් ඇක්නොලෙජ් දි සැම්පල් ලිමිටේෂන්.",
        "meaning": "පළමුව නියැදියේ සීමාව පිළිගනිමි."
      },
      {
        "text": "Does that change your central thesis?",
        "reading": "ඩස් දැට් චේන්ජ් යුවර් සෙන්ට්‍රල් තීසිස්?",
        "meaning": "එය ඔබගේ ප්‍රධාන තර්කය වෙනස් කරනවාද?"
      },
      {
        "text": "Not entirely, but it requires a more precise interpretation.",
        "reading": "නොට් එන්ටයර්ලි, බට් ඉට් රික්වයර්ස් අ මෝර් ප්‍රිසයිස් ඉන්ටර්ප්‍රිටේෂන්.",
        "meaning": "සම්පූර්ණයෙන් නොවේ, නමුත් වඩා නිවැරදි අර්ථකථනයක් අවශ්‍යය."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning: That is a fair reservation; the data remain limited.",
      "audio": "That is a fair reservation; the data remain limited.",
      "reading": "දැට් ඉස් අ ෆෙයර් රෙසර්වේෂන්; දි ඩේටා රිමේන් ලිමිටඩ්.",
      "options": [
        "එය සාධාරණ සැකයකි; දත්ත තවම සීමිතය.",
        "දත්ත තවම සීමිත බැවින් එය සාධාරණ සැකයකි.",
        "Neither answer is correct."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "The central argument?",
        "options": [
          "audience",
          "thesis",
          "clarification"
        ],
        "answer": 1,
        "explanation": "thesis — correct answer"
      },
      {
        "prompt": "Brief and clear?",
        "options": [
          "ambiguous",
          "reserved",
          "concise"
        ],
        "answer": 2,
        "explanation": "concise — correct answer"
      },
      {
        "prompt": "An added explanation?",
        "options": [
          "clarification",
          "reservation",
          "tone"
        ],
        "answer": 0,
        "explanation": "clarification — correct answer"
      },
      {
        "prompt": "A strong response to criticism?",
        "options": [
          "change the subject",
          "acknowledge and explain with evidence",
          "ignore the question"
        ],
        "answer": 1,
        "explanation": "acknowledge and explain with evidence — correct answer"
      }
    ]
  }),
  () => ({
    "id": "en-c1-l7",
    "unit": "C1 · Editing and stylistic consistency",
    "title": "C1 · 7 · Editing and stylistic consistency",
    "objective": "Identify stylistic, logical and grammatical inconsistencies and improve a text.",
    "vocabulary": [
      {
        "word": "consistency",
        "reading": "කන්සිස්ටන්සි",
        "meaning": "අනුකූලතාව",
        "example": "Check terminological consistency.",
        "exampleReading": "කන්සිස්ටන්සි",
        "translation": "පාරිභාෂික අනුකූලතාව පරීක්ෂා කරන්න."
      },
      {
        "word": "editing",
        "reading": "එඩිටිං",
        "meaning": "සංස්කරණය",
        "example": "Editing improves clarity.",
        "exampleReading": "එඩිටිං",
        "translation": "සංස්කරණය පැහැදිලි බව වැඩි කරයි."
      },
      {
        "word": "coherence",
        "reading": "කොහීරන්ස්",
        "meaning": "අදහස් සම්බන්ධතාව",
        "example": "The text lacks coherence.",
        "exampleReading": "කොහීරන්ස්",
        "translation": "පාඨයට අදහස් සම්බන්ධතාව අඩුය."
      },
      {
        "word": "redundant",
        "reading": "රිඩන්ඩන්ට්",
        "meaning": "අනවශ්‍ය",
        "example": "Remove redundant details.",
        "exampleReading": "රිඩන්ඩන්ට්",
        "translation": "අනවශ්‍ය විස්තර ඉවත් කරන්න."
      },
      {
        "word": "ambiguity",
        "reading": "ඇම්බිග්යුවිටි",
        "meaning": "අර්ථ අපැහැදිලි බව",
        "example": "Remove any ambiguity from the text.",
        "exampleReading": "ඇම්බිග්යුවිටි",
        "translation": "පාඨයෙන් සෑම අර්ථ අපැහැදිලි බවක්ම ඉවත් කරන්න."
      },
      {
        "word": "structure",
        "reading": "ස්ට්‍රක්චර්",
        "meaning": "ව්‍යුහය",
        "example": "The text has a clear structure.",
        "exampleReading": "ස්ට්‍රක්චර්",
        "translation": "පාඨයේ ව්‍යුහය පැහැදිලිය."
      },
      {
        "word": "transition",
        "reading": "ට්‍රාන්සිෂන්",
        "meaning": "සංක්‍රාන්තිය",
        "example": "A smoother transition is needed.",
        "exampleReading": "ට්‍රාන්සිෂන්",
        "translation": "වඩා සුමට සංක්‍රාන්තියක් අවශ්‍යය."
      },
      {
        "word": "proofread",
        "reading": "ප්‍රූෆ්රීඩ්",
        "meaning": "භාෂා නිවැරදි කිරීම",
        "example": "The text needs proofreading.",
        "exampleReading": "ප්‍රූෆ්රීඩ්",
        "translation": "පාඨය භාෂාමය ලෙස නිවැරදි කළ යුතුය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "A strong text uses consistent terminology, logical sequencing and clear transitions. Remove repetition and ensure every claim connects to the central topic.",
    "examples": [
      {
        "text": "The second paragraph repeats information already given.",
        "reading": "දි සෙකන්ඩ් පැරග්‍රාෆ් රිපීට්ස් ඉන්ෆොමේෂන් ඕල්රෙඩි ගිවන්.",
        "meaning": "දෙවන ඡේදය දැනටමත් සඳහන් කළ තොරතුරු නැවත කියයි."
      },
      {
        "text": "This transition makes the argument more coherent.",
        "reading": "දිස් ට්‍රාන්සිෂන් මේක්ස් දි ආර්ගියුමන්ට් මෝර් කොහීරන්ට්.",
        "meaning": "මෙම සංක්‍රාන්තිය තර්කය වඩා සම්බන්ධ කරයි."
      },
      {
        "text": "Terminology must remain consistent.",
        "reading": "ටර්මිනොලජි මස්ට් රිමේන් කන්සිස්ටන්ට්.",
        "meaning": "පාරිභාෂික භාවිතය අනුකූලව පැවතිය යුතුය."
      },
      {
        "text": "I removed the redundant details.",
        "reading": "අයි රිමූව්ඩ් දි රිඩන්ඩන්ට් ඩීටේල්ස්.",
        "meaning": "මම අනවශ්‍ය විස්තර ඉවත් කළෙමි."
      }
    ],
    "dialogue": [
      {
        "text": "Could you review the final version?",
        "reading": "කුඩ් යූ රිවියු දි ෆයිනල් වර්ෂන්?",
        "meaning": "අවසන් පිටපත සමාලෝචනය කළ හැකිද?"
      },
      {
        "text": "Certainly. I will check the structure first.",
        "reading": "සර්ටන්ලි. අයි විල් චෙක් දි ස්ට්‍රක්චර් ෆර්ස්ට්.",
        "meaning": "අනිවාර්යයෙන්. පළමුව ව්‍යුහය පරීක්ෂා කරමි."
      },
      {
        "text": "Please focus on repetition and transitions.",
        "reading": "ප්ලීස් ෆෝකස් ඔන් රිපිටිෂන් ඇන්ඩ් ට්‍රාන්සිෂන්ස්.",
        "meaning": "පුනරාවර්තන සහ සංක්‍රාන්ති ගැන අවධානය දෙන්න."
      },
      {
        "text": "Then I will proofread the whole document.",
        "reading": "දෙන් අයි විල් ප්‍රූෆ්රීඩ් දි හෝල් ඩොකියුමන්ට්.",
        "meaning": "ඉන්පසු සම්පූර්ණ ලේඛනය භාෂාමය ලෙස නිවැරදි කරමි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning: Terminology must remain consistent.",
      "audio": "Terminology must remain consistent.",
      "reading": "ටර්මිනොලජි මස්ට් රිමේන් කන්සිස්ටන්ට්.",
      "options": [
        "පාරිභාෂික වචන එකම අර්ථයෙන් අඛණ්ඩව භාවිත කළ යුතුය.",
        "පාරිභාෂික භාවිතය අනුකූලව පැවතිය යුතුය.",
        "Neither answer is correct."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Consistent use?",
        "options": [
          "ambiguity",
          "consistency",
          "redundancy"
        ],
        "answer": 1,
        "explanation": "consistency — correct answer"
      },
      {
        "prompt": "Logical connection of ideas?",
        "options": [
          "tone",
          "sample",
          "coherence"
        ],
        "answer": 2,
        "explanation": "coherence — correct answer"
      },
      {
        "prompt": "Unnecessary?",
        "options": [
          "redundant",
          "crucial",
          "precise"
        ],
        "answer": 0,
        "explanation": "redundant — correct answer"
      },
      {
        "prompt": "Final language check?",
        "options": [
          "presentation",
          "proofreading",
          "hypothesis"
        ],
        "answer": 1,
        "explanation": "proofreading — correct answer"
      }
    ]
  }),
  () => ({
    "id": "en-c1-l8",
    "unit": "C1 · Policy analysis and consequences",
    "title": "C1 · 8 · Policy analysis and consequences",
    "objective": "Evaluate policy proposals, stakeholders, risks and unintended consequences.",
    "vocabulary": [
      {
        "word": "measure",
        "reading": "මෙෂර්",
        "meaning": "ප්‍රතිපත්ති පියවර",
        "example": "The proposed measure is costly.",
        "exampleReading": "මෙෂර්",
        "translation": "යෝජිත පියවර මිල අධිකය."
      },
      {
        "word": "stakeholder",
        "reading": "ස්ටේක්හෝල්ඩර්",
        "meaning": "පාර්ශ්වකරුවා",
        "example": "Each stakeholder has different interests.",
        "exampleReading": "ස්ටේක්හෝල්ඩර්",
        "translation": "එක් එක් පාර්ශ්වයට වෙනස් අවශ්‍යතා ඇත."
      },
      {
        "word": "consequence",
        "reading": "කොන්සිකුවෙන්ස්",
        "meaning": "ප්‍රතිවිපාකය",
        "example": "Unintended consequences may arise.",
        "exampleReading": "කොන්සිකුවෙන්ස්",
        "translation": "අනපේක්ෂිත ප්‍රතිවිපාක ඇති විය හැක."
      },
      {
        "word": "feasibility",
        "reading": "ෆීසබිලිටි",
        "meaning": "ක්‍රියාත්මක කළ හැකියාව",
        "example": "Feasibility must be assessed.",
        "exampleReading": "ෆීසබිලිටි",
        "translation": "ක්‍රියාත්මක කළ හැකියාව ඇගයිය යුතුය."
      },
      {
        "word": "expenditure",
        "reading": "එක්ස්පෙන්ඩිචර්",
        "meaning": "වියදම",
        "example": "Expenditure exceeds the estimate.",
        "exampleReading": "එක්ස්පෙන්ඩිචර්",
        "translation": "වියදම ඇස්තමේන්තුව ඉක්මවයි."
      },
      {
        "word": "benefit",
        "reading": "බෙනිෆිට්",
        "meaning": "ප්‍රතිලාභය",
        "example": "The long-term benefit is substantial.",
        "exampleReading": "බෙනිෆිට්",
        "translation": "දිගුකාලීන ප්‍රතිලාභය සැලකිය යුතුය."
      },
      {
        "word": "mitigate",
        "reading": "මිටිගේට්",
        "meaning": "අඩු කිරීම",
        "example": "The plan may mitigate risk.",
        "exampleReading": "මිටිගේට්",
        "translation": "සැලැස්ම අවදානම අඩු කළ හැක."
      },
      {
        "word": "impact assessment",
        "reading": "ඉම්පැක්ට් ඇසෙස්මන්ට්",
        "meaning": "බලපෑම් ඇගයීම",
        "example": "An impact assessment is required.",
        "exampleReading": "ඉම්පැක්ට් ඇසෙස්මන්ට්",
        "translation": "බලපෑම් ඇගයීමක් අවශ්‍යය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Separate a policy goal from the instrument used to achieve it. Compare short- and long-term effects, stakeholder interests and unintended outcomes.",
    "examples": [
      {
        "text": "The proposal is feasible but requires additional resources.",
        "reading": "දි ප්‍රපෝසල් ඉස් ෆීසබල් බට් රික්වයර්ස් අඩිෂනල් රිසෝර්සස්.",
        "meaning": "යෝජනාව ක්‍රියාත්මක කළ හැකි නමුත් අමතර සම්පත් අවශ්‍යය."
      },
      {
        "text": "Long-term benefits may outweigh the initial cost.",
        "reading": "ලෝන්ග් ටර්ම් බෙනිෆිට්ස් මේ අවර්වේ දි ඉනිෂල් කොස්ට්.",
        "meaning": "දිගුකාලීන ප්‍රතිලාභ ආරම්භක වියදම ඉක්මවා යා හැක."
      },
      {
        "text": "The risk to vulnerable groups should be mitigated.",
        "reading": "දි රිස්ක් ටු වල්නරබල් ග්‍රූප්ස් ෂුඩ් බී මිටිගේටඩ්.",
        "meaning": "අවදානමට ලක්විය හැකි කණ්ඩායම් සඳහා අවදානම අඩු කළ යුතුය."
      },
      {
        "text": "The impact assessment is not yet complete.",
        "reading": "දි ඉම්පැක්ට් ඇසෙස්මන්ට් ඉස් නොට් යෙට් කම්ප්ලීට්.",
        "meaning": "බලපෑම් ඇගයීම තවම අවසන් නැත."
      }
    ],
    "dialogue": [
      {
        "text": "What are the main benefits of this measure?",
        "reading": "වොට් ආ දි මේන් බෙනිෆිට්ස් ඔෆ් දිස් මෙෂර්?",
        "meaning": "මෙම පියවරේ ප්‍රධාන ප්‍රතිලාභ මොනවාද?"
      },
      {
        "text": "It reduces expenditure in the long term.",
        "reading": "ඉට් රිඩියුසස් එක්ස්පෙන්ඩිචර් ඉන් දි ලෝන්ග් ටර්ම්.",
        "meaning": "දිගුකාලීනව වියදම් අඩු කරයි."
      },
      {
        "text": "What unintended consequences are possible?",
        "reading": "වොට් අන්ඉන්ටෙන්ඩඩ් කොන්සිකුවෙන්සිස් ආ පොසිබල්?",
        "meaning": "අනපේක්ෂිත ප්‍රතිවිපාක මොනවාද?"
      },
      {
        "text": "Some groups may face limited access.",
        "reading": "සම් ග්‍රූප්ස් මේ ෆේස් ලිමිටඩ් ඇක්සස්.",
        "meaning": "සමහර කණ්ඩායම්වලට සීමිත ප්‍රවේශයක් ලැබිය හැක."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning: The proposal is feasible but requires additional resources.",
      "audio": "The proposal is feasible but requires additional resources.",
      "reading": "දි ප්‍රපෝසල් ඉස් ෆීසබල් බට් රික්වයර්ස් අඩිෂනල් රිසෝර්සස්.",
      "options": [
        "යෝජනාව කළ හැකි නමුත් අමතර සම්පත් අවශ්‍යයි.",
        "Neither answer is correct.",
        "යෝජනාව ක්‍රියාත්මක කළ හැකි නමුත් අමතර සම්පත් අවශ්‍යය."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Practical possibility?",
        "options": [
          "consequence",
          "feasibility",
          "expenditure"
        ],
        "answer": 1,
        "explanation": "feasibility — correct answer"
      },
      {
        "prompt": "An outcome or result?",
        "options": [
          "measure",
          "benefit",
          "consequence"
        ],
        "answer": 2,
        "explanation": "consequence — correct answer"
      },
      {
        "prompt": "To reduce a risk?",
        "options": [
          "mitigate",
          "increase",
          "ignore"
        ],
        "answer": 0,
        "explanation": "mitigate — correct answer"
      },
      {
        "prompt": "Policy analysis should consider?",
        "options": [
          "one interest only",
          "stakeholders and effects",
          "no evidence"
        ],
        "answer": 1,
        "explanation": "stakeholders and effects — correct answer"
      }
    ]
  }),
  () => ({
    "id": "en-c1-l9",
    "unit": "C1 · Complex professional correspondence",
    "title": "C1 · 9 · Complex professional correspondence",
    "objective": "Write diplomatic messages, reasoned requests and clear professional responses.",
    "vocabulary": [
      {
        "word": "correspondence",
        "reading": "කොරස්පොන්ඩන්ස්",
        "meaning": "ලිපි හුවමාරුව",
        "example": "The correspondence remained professional.",
        "exampleReading": "කොරස්පොන්ඩන්ස්",
        "translation": "ලිපි හුවමාරුව වෘත්තීය මට්ටමේ පැවතුණි."
      },
      {
        "word": "diplomatic",
        "reading": "ඩිප්ලොමැටික්",
        "meaning": "රාජ්‍යතාන්ත්‍රික / මෘදු",
        "example": "The reply should be diplomatic.",
        "exampleReading": "ඩිප්ලොමැටික්",
        "translation": "පිළිතුර රාජ්‍යතාන්ත්‍රික විය යුතුය."
      },
      {
        "word": "justify",
        "reading": "ජස්ටිෆයි",
        "meaning": "හේතු දක්වා පැහැදිලි කිරීම",
        "example": "Please justify the decision.",
        "exampleReading": "ජස්ටිෆයි",
        "translation": "තීරණය හේතු සහිතව පැහැදිලි කරන්න."
      },
      {
        "word": "deadline",
        "reading": "ඩෙඩ්ලයින්",
        "meaning": "කාලසීමාව",
        "example": "The deadline is Friday.",
        "exampleReading": "ඩෙඩ්ලයින්",
        "translation": "කාලසීමාව සිකුරාදාය."
      },
      {
        "word": "request",
        "reading": "රික්වෙස්ට්",
        "meaning": "ඉල්ලීම",
        "example": "The request has been reviewed.",
        "exampleReading": "රික්වෙස්ට්",
        "translation": "ඉල්ලීම සලකා බැලීය."
      },
      {
        "word": "attachment",
        "reading": "අටැච්මන්ට්",
        "meaning": "ඇමුණුම",
        "example": "The file is in the attachment.",
        "exampleReading": "අටැච්මන්ට්",
        "translation": "ගොනුව ඇමුණුමේ ඇත."
      },
      {
        "word": "postpone",
        "reading": "පෝස්ට්පෝන්",
        "meaning": "කල් දැමීම",
        "example": "We must postpone the meeting.",
        "exampleReading": "පෝස්ට්පෝන්",
        "translation": "රැස්වීම කල් දැමිය යුතුය."
      },
      {
        "word": "confirmation",
        "reading": "කන්ෆර්මේෂන්",
        "meaning": "තහවුරු කිරීම",
        "example": "We await your confirmation.",
        "exampleReading": "කන්ෆර්මේෂන්",
        "translation": "ඔබගේ තහවුරු කිරීම බලාපොරොත්තු වෙමු."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "State the purpose, relevant facts and next action. Express disagreement politely, explain the reason and offer a workable alternative.",
    "examples": [
      {
        "text": "Thank you for the detailed justification.",
        "reading": "තෑන්ක් යූ ෆෝ දි ඩීටේල්ඩ් ජස්ටිෆිකේෂන්.",
        "meaning": "සවිස්තර හේතු පැහැදිලි කිරීම සඳහා ස්තුතියි."
      },
      {
        "text": "Please confirm receipt of the document.",
        "reading": "ප්ලීස් කන්ෆර්ම් රිසීට් ඔෆ් දි ඩොකියුමන්ට්.",
        "meaning": "ලේඛනය ලැබුණු බව කරුණාකර තහවුරු කරන්න."
      },
      {
        "text": "I suggest extending the deadline until Friday.",
        "reading": "අයි සජෙස්ට් එක්ස්ටෙන්ඩිං දි ඩෙඩ්ලයින් අන්ටිල් ෆ්‍රයිඩේ.",
        "meaning": "කාලසීමාව සිකුරාදා දක්වා දිගු කරමු යැයි යෝජනා කරමි."
      },
      {
        "text": "The revised version is attached.",
        "reading": "දි රිවයිස්ඩ් වර්ෂන් ඉස් අටැච්ඩ්.",
        "meaning": "සංශෝධිත පිටපත ඇමුණුමෙන් එවා ඇත."
      }
    ],
    "dialogue": [
      {
        "text": "Have you received our request?",
        "reading": "හැව් යූ රිසීව්ඩ් අවර් රික්වෙස්ට්?",
        "meaning": "අපගේ ඉල්ලීම ලැබුණාද?"
      },
      {
        "text": "Yes, we will review it by Thursday.",
        "reading": "යෙස්, වී විල් රිවියු ඉට් බයි තර්ස්ඩේ.",
        "meaning": "ඔව්, බ්‍රහස්පතින්දා වන විට සලකා බලමු."
      },
      {
        "text": "It would help to receive a justification.",
        "reading": "ඉට් වුඩ් හෙල්ප් ටු රිසීව් අ ජස්ටිෆිකේෂන්.",
        "meaning": "හේතු පැහැදිලි කිරීමක් ලැබුණොත් ප්‍රයෝජනවත් වේ."
      },
      {
        "text": "Certainly; we will send it with the revised document.",
        "reading": "සර්ටන්ලි; වී විල් සෙන්ඩ් ඉට් විත් දි රිවයිස්ඩ් ඩොකියුමන්ට්.",
        "meaning": "අනිවාර්යයෙන්, සංශෝධිත ලේඛනය සමඟ එවන්නම්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning: The revised version is attached.",
      "audio": "The revised version is attached.",
      "reading": "දි රිවයිස්ඩ් වර්ෂන් ඉස් අටැච්ඩ්.",
      "options": [
        "සංශෝධිත පිටපත ඇමුණුමෙන් එවා ඇත.",
        "සංශෝධිත පිටපත වෙනම තැපෑලකින් එවා ඇත.",
        "Neither answer is correct."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Professional letters/messages?",
        "options": [
          "attachment",
          "correspondence",
          "deadline"
        ],
        "answer": 1,
        "explanation": "correspondence — correct answer"
      },
      {
        "prompt": "Explain the reasons for?",
        "options": [
          "postpone",
          "confirm",
          "justify"
        ],
        "answer": 2,
        "explanation": "justify — correct answer"
      },
      {
        "prompt": "Time limit?",
        "options": [
          "deadline",
          "request",
          "confirmation"
        ],
        "answer": 0,
        "explanation": "deadline — correct answer"
      },
      {
        "prompt": "A tactful response?",
        "options": [
          "ambiguous",
          "diplomatic",
          "rude"
        ],
        "answer": 1,
        "explanation": "diplomatic — correct answer"
      }
    ]
  }),
  () => ({
    "id": "en-c1-l10",
    "unit": "C1 · Integrated C1 communication",
    "title": "C1 · 10 · Integrated C1 communication",
    "objective": "Combine listening, speaking, reading and writing in a demanding professional task.",
    "vocabulary": [
      {
        "word": "integrate",
        "reading": "ඉන්ටිග්‍රේට්",
        "meaning": "ඒකාබද්ධ කිරීම",
        "example": "Integrate evidence from several sources.",
        "exampleReading": "ඉන්ටිග්‍රේට්",
        "translation": "මූලාශ්‍ර කිහිපයක සාක්ෂි ඒකාබද්ධ කරන්න."
      },
      {
        "word": "synthesis",
        "reading": "සින්තසිස්",
        "meaning": "සංශ්ලේෂණය",
        "example": "The synthesis connects key ideas.",
        "exampleReading": "සින්තසිස්",
        "translation": "සංශ්ලේෂණය ප්‍රධාන අදහස් සම්බන්ධ කරයි."
      },
      {
        "word": "well-founded",
        "reading": "වෙල් ෆවුන්ඩඩ්",
        "meaning": "තර්කානුකූලව සහාය ලැබූ",
        "example": "Give a well-founded response.",
        "exampleReading": "වෙල් ෆවුන්ඩඩ්",
        "translation": "සාක්ෂි සහිත පිළිතුරක් දෙන්න."
      },
      {
        "word": "nuanced",
        "reading": "න්‍යුවාන්ස්ඩ්",
        "meaning": "සූක්ෂ්ම වෙනස්කම් සහිත",
        "example": "Offer a nuanced conclusion.",
        "exampleReading": "න්‍යුවාන්ස්ඩ්",
        "translation": "සූක්ෂ්ම නිගමනයක් ඉදිරිපත් කරන්න."
      },
      {
        "word": "consistently",
        "reading": "කන්සිස්ටන්ට්ලි",
        "meaning": "අනුකූලව",
        "example": "Communicate consistently.",
        "exampleReading": "කන්සිස්ටන්ට්ලි",
        "translation": "අනුකූලව සන්නිවේදනය කරන්න."
      },
      {
        "word": "persuasively",
        "reading": "පර්ස්වේසිව්ලි",
        "meaning": "ඒත්තුගන්වන ලෙස",
        "example": "Present the findings persuasively.",
        "exampleReading": "පර්ස්වේසිව්ලි",
        "translation": "සොයාගැනීම් ඒත්තුගන්වන ලෙස ඉදිරිපත් කරන්න."
      },
      {
        "word": "independently",
        "reading": "ඉන්ඩිපෙන්ඩන්ට්ලි",
        "meaning": "ස්වාධීනව",
        "example": "Work independently.",
        "exampleReading": "ඉන්ඩිපෙන්ඩන්ට්ලි",
        "translation": "ස්වාධීනව වැඩ කරන්න."
      },
      {
        "word": "comprehensive",
        "reading": "කොම්ප්‍රිහෙන්සිව්",
        "meaning": "සමස්තය ආවරණය කරන",
        "example": "Prepare a comprehensive overview.",
        "exampleReading": "කොම්ප්‍රිහෙන්සිව්",
        "translation": "සමස්ත සමාලෝචනයක් සකස් කරන්න."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "At C1, integrate sources, evaluate reliability and adapt register to the audience. Conclusions should be nuanced, explicit and supported by evidence.",
    "examples": [
      {
        "text": "A synthesis of the sources reveals several shared patterns.",
        "reading": "අ සින්තසිස් ඔෆ් දි සෝර්සිස් රිවීල්ස් සෙවරල් ෂෙයර්ඩ් පැටර්න්ස්.",
        "meaning": "මූලාශ්‍ර සංශ්ලේෂණයෙන් පොදු රටා කිහිපයක් හෙළි වේ."
      },
      {
        "text": "The conclusion is nuanced but clearly substantiated.",
        "reading": "දි කන්ක්ලූෂන් ඉස් න්‍යුවාන්ස්ඩ් බට් ක්ලියර්ලි සබ්ස්ටැන්ෂියේටඩ්.",
        "meaning": "නිගමනය සියුම් නමුත් පැහැදිලි සාක්ෂි සහිතය."
      },
      {
        "text": "Adapt your response to the specialist audience.",
        "reading": "අඩැප්ට් යුවර් රිස්පොන්ස් ටු දි ස්පෙෂලිස්ට් ඔඩියන්ස්.",
        "meaning": "පිළිතුර විශේෂඥ ප්‍රේක්ෂකයන්ට ගැළපෙන්න සකස් කරන්න."
      },
      {
        "text": "All skills should work together as a whole.",
        "reading": "ඕල් ස්කිල්ස් ෂුඩ් වර්ක් ටුගෙදර් ඇස් අ හෝල්.",
        "meaning": "සියලු කුසලතා එක සමස්තයකට සම්බන්ධ විය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "How will you integrate findings from three sources?",
        "reading": "හව් විල් යූ ඉන්ටිග්‍රේට් ෆයින්ඩිංස් ෆ්‍රම් ත්‍රී සෝර්සිස්?",
        "meaning": "මූලාශ්‍ර තුනේ සොයාගැනීම් සම්බන්ධ කරන්නේ කෙසේද?"
      },
      {
        "text": "I will compare them and identify shared patterns.",
        "reading": "අයි විල් කම්පෙයර් දෙම් ඇන්ඩ් අයිඩෙන්ටිෆයි ෂෙයර්ඩ් පැටර්න්ස්.",
        "meaning": "ඒවා සසඳා පොදු රටා වෙන්කර දක්වමි."
      },
      {
        "text": "How will you present the limitations?",
        "reading": "හව් විල් යූ ප්‍රෙසන්ට් දි ලිමිටේෂන්ස්?",
        "meaning": "සීමා ඉදිරිපත් කරන්නේ කෙසේද?"
      },
      {
        "text": "I will state them clearly and explain their impact.",
        "reading": "අයි විල් ස්ටේට් දෙම් ක්ලියර්ලි ඇන්ඩ් එක්ස්ප්ලේන් දෙයර් ඉම්පැක්ට්.",
        "meaning": "ඒවා පැහැදිලිව සඳහන් කර බලපෑම විස්තර කරමි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning: The conclusion is nuanced but clearly substantiated.",
      "audio": "The conclusion is nuanced but clearly substantiated.",
      "reading": "දි කන්ක්ලූෂන් ඉස් න්‍යුවාන්ස්ඩ් බට් ක්ලියර්ලි සබ්ස්ටැන්ෂියේටඩ්.",
      "options": [
        "නිගමනයට සූක්ෂ්ම අර්ථයක් තිබුණත් එය සාක්ෂි සහිතය.",
        "නිගමනය සියුම් නමුත් පැහැදිලි සාක්ෂි සහිතය.",
        "Neither answer is correct."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Combining ideas from sources?",
        "options": [
          "isolation",
          "synthesis",
          "pause"
        ],
        "answer": 1,
        "explanation": "synthesis — correct answer"
      },
      {
        "prompt": "Showing subtle distinctions?",
        "options": [
          "literal",
          "superficial",
          "nuanced"
        ],
        "answer": 2,
        "explanation": "nuanced — correct answer"
      },
      {
        "prompt": "In a persuasive way?",
        "options": [
          "persuasively",
          "randomly",
          "unclearly"
        ],
        "answer": 0,
        "explanation": "persuasively — correct answer"
      },
      {
        "prompt": "C1 communication requires?",
        "options": [
          "memorising words only",
          "evidence, nuance and audience awareness",
          "ignoring context"
        ],
        "answer": 1,
        "explanation": "evidence, nuance and audience awareness — correct answer"
      }
    ]
  }),
  () => ({
    "id": "en-c1-l11",
    "unit": "C1 · Negotiation and consensus",
    "title": "C1 · 11 · Negotiation and consensus",
    "objective": "Negotiate priorities, make concessions and reach a balanced agreement.",
    "vocabulary": [
      {
        "word": "concession",
        "reading": "කන්සෙෂන්",
        "meaning": "සහනයක් ලබාදීම",
        "example": "A limited concession can help the parties reach agreement.",
        "translation": "සීමිත සහනයක් ලබාදීම එකඟතාවකට පැමිණීමට උපකාරී විය හැක."
      },
      {
        "word": "compromise",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "සම්මුතිය",
        "example": "We are prepared to make a limited concession.",
        "translation": "සීමිත සහනයක් ලබා දීමට අපි සූදානම්ය."
      },
      {
        "word": "negotiation",
        "reading": "බාගනිං",
        "meaning": "සාකච්ඡා කිරීම",
        "example": "Negotiation requires a clear understanding of both sides' priorities.",
        "translation": "සාකච්ඡා කිරීම සඳහා දෙපාර්ශ්වයේ ප්‍රමුඛතා පැහැදිලිව තේරුම් ගැනීම අවශ්‍යය."
      },
      {
        "word": "mutual",
        "reading": "මියුචුවල්",
        "meaning": "අන්‍යෝන්‍ය",
        "example": "The proposal seems feasible to both parties.",
        "translation": "යෝජනාව දෙපාර්ශ්වයටම ක්‍රියාත්මක කළ හැකි බව පෙනේ."
      },
      {
        "word": "priority",
        "reading": "ප්‍රයෝරිටි",
        "meaning": "ප්‍රමුඛතාව",
        "example": "The report defines “priority” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ප්‍රමුඛතාව” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "trade-off",
        "reading": "ට්‍රේඩ්-ඔෆ්",
        "meaning": "වාසි හා අවාසි අතර තේරීම",
        "example": "Every proposal involves a trade-off between benefits and costs.",
        "translation": "සෑම යෝජනාවකම වාසි හා අවාසි අතර තේරීමක් ඇත."
      },
      {
        "word": "consensus",
        "reading": "කන්සෙන්සස්",
        "meaning": "එකඟතාව",
        "example": "Understanding “consensus” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “එකඟතාව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "feasible",
        "reading": "ෆීසිබල්",
        "meaning": "ක්‍රියාත්මක කළ හැකි",
        "example": "The conclusion explains how “feasible” applies in this context.",
        "translation": "නිගමනයේදී “ක්‍රියාත්මක කළ හැකි” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "In negotiation, distinguish positions from underlying interests. State conditions clearly, make proportionate concessions and summarise the points agreed.",
    "examples": [
      {
        "text": "A workable compromise must address both sides' priorities.",
        "reading": "අ වර්කබල් කොම්ප්‍රමයිස් මස්ට් අඩ්‍රෙස් බෝත් සයිඩ්ස් ප්‍රයෝරිටීස්.",
        "meaning": "ක්‍රියාත්මක කළ හැකි සම්මුතිය දෙපාර්ශ්වයේ ප්‍රමුඛතා සලකා බැලිය යුතුය."
      },
      {
        "text": "We are prepared to make a limited concession.",
        "reading": "වී ආ ප්‍රිපෙයර්ඩ් ටු මේක් අ ලිමිටඩ් කන්සෙෂන්.",
        "meaning": "සීමිත සහනයක් ලබා දීමට අපි සූදානම්ය."
      },
      {
        "text": "Could we agree on a phased approach?",
        "reading": "කුඩ් වී අග්‍රී ඔන් අ ෆේස්ඩ් අප්‍රෝච්?",
        "meaning": "අදියරෙන් අදියර ක්‍රමයකට එකඟ විය හැකිද?"
      },
      {
        "text": "The proposal seems feasible to both parties.",
        "reading": "දි ප්‍රපෝසල් සීම්ස් ෆීසිබල් ටු බෝත් පාර්ටීස්.",
        "meaning": "යෝජනාව දෙපාර්ශ්වයටම ක්‍රියාත්මක කළ හැකි බව පෙනේ."
      }
    ],
    "dialogue": [
      {
        "text": "What would make this arrangement acceptable?",
        "reading": "වොට් වුඩ් මේක් දිස් අරේන්ජ්මන්ට් ඇක්සෙප්ටබල්?",
        "meaning": "මෙම එකඟතාව පිළිගත හැකි වන්නේ කුමකින්ද?"
      },
      {
        "text": "A clearer deadline and shared responsibilities.",
        "reading": "අ ක්ලියර් ඩෙඩ්ලයින් ඇන්ඩ් ෂෙයර්ඩ් රිස්පොන්සිබිලිටීස්.",
        "meaning": "පැහැදිලි කාලසීමාවක් සහ හවුල් වගකීම්."
      },
      {
        "text": "We can consider a phased compromise.",
        "reading": "වී කැන් කන්සිඩර් අ ෆේස්ඩ් කොම්ප්‍රමයිස්.",
        "meaning": "අදියරගත සම්මුතියක් සලකා බැලිය හැක."
      },
      {
        "text": "Then let us record the points of consensus.",
        "reading": "දෙන් ලෙට් අස් රෙකෝර්ඩ් දි පොයින්ට්ස් ඔෆ් කන්සෙන්සස්.",
        "meaning": "එසේ නම් එකඟ වූ කරුණු සටහන් කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "The parties reached consensus after adjusting the deadline.",
      "reading": "දි පාර්ටීස් රීච්ඩ් කන්සෙන්සස් ආෆ්ටර් අජස්ටිං දි ඩෙඩ්ලයින්.",
      "options": [
        "The parties agreed on a deadline.",
        "කාලසීමාව සංශෝධනය කිරීමෙන් පසු පාර්ශ්ව එකඟතාවකට පැමිණියහ.",
        "Neither answer is correct."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "A mutually acceptable middle position?",
        "options": [
          "deadline",
          "compromise",
          "objection"
        ],
        "answer": 1,
        "explanation": "compromise — correct answer"
      },
      {
        "prompt": "A small amount given up to reach agreement?",
        "options": [
          "priority",
          "delay",
          "concession"
        ],
        "answer": 2,
        "explanation": "concession — correct answer"
      },
      {
        "prompt": "Agreement shared by a group?",
        "options": [
          "consensus",
          "conflict",
          "estimate"
        ],
        "answer": 0,
        "explanation": "consensus — correct answer"
      },
      {
        "prompt": "A realistic proposal is?",
        "options": [
          "ambiguous",
          "feasible",
          "unrelated"
        ],
        "answer": 1,
        "explanation": "feasible — correct answer"
      }
    ]
  }),
  () => ({
    "id": "en-c1-l12",
    "unit": "C1 · Risk assessment and uncertainty",
    "title": "C1 · 12 · Risk assessment and uncertainty",
    "objective": "Assess likelihood, impact and uncertainty without overstating predictions.",
    "vocabulary": [
      {
        "word": "likelihood",
        "reading": "ලයික්ලිහුඩ්",
        "meaning": "සිදුවීමේ හැකියාව",
        "example": "The likelihood is low, but the potential impact is substantial.",
        "translation": "සිදුවීමේ හැකියාව අඩු නමුත් ඇති විය හැකි බලපෑම සැලකිය යුතුය."
      },
      {
        "word": "severity",
        "reading": "සෙවෙරිටි",
        "meaning": "බරපතළකම",
        "example": "We should define a clear escalation threshold.",
        "translation": "පියවර ඉහළ නැංවීමේ පැහැදිලි සීමාවක් තීරණය කළ යුතුය."
      },
      {
        "word": "exposure",
        "reading": "එක්ස්පෝෂර්",
        "meaning": "නිරාවරණය",
        "example": "A contingency plan would reduce exposure.",
        "translation": "විකල්ප සැලැස්මක් නිරාවරණය අඩු කරනු ඇත."
      },
      {
        "word": "mitigation",
        "reading": "මිටිගේෂන්",
        "meaning": "අවදානම අඩු කිරීම",
        "example": "The estimate carries considerable uncertainty.",
        "translation": "ඇස්තමේන්තුවේ සැලකිය යුතු අනිශ්චිතතාවක් ඇත."
      },
      {
        "word": "contingency",
        "reading": "කන්ටින්ජන්සි",
        "meaning": "හදිසි විකල්ප සැලැස්ම",
        "example": "A contingency plan sets out what to do if the risk occurs.",
        "translation": "අවදානම සැබෑ වුවහොත් ගත යුතු පියවර හදිසි විකල්ප සැලැස්මෙන් දක්වයි."
      },
      {
        "word": "uncertainty",
        "reading": "අන්සර්ටන්ටි",
        "meaning": "අනිශ්චිතතාව",
        "example": "The authors use “uncertainty” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “අනිශ්චිතතාව” යන පදය භාවිත කරති."
      },
      {
        "word": "threshold",
        "reading": "ත්‍රෙෂ්හෝල්ඩ්",
        "meaning": "සීමා අගය",
        "example": "Understanding “threshold” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “සීමා අගය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "resilience",
        "reading": "රිසිලියන්ස්",
        "meaning": "ඔරොත්තු දීමේ හැකියාව",
        "example": "The conclusion explains how “resilience” applies in this context.",
        "translation": "නිගමනයේදී “ඔරොත්තු දීමේ හැකියාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Separate likelihood from impact. State assumptions, confidence and possible scenarios; update an assessment when new evidence appears.",
    "examples": [
      {
        "text": "The likelihood is low, but the potential impact is substantial.",
        "reading": "දි ලයික්ලිහුඩ් ඉස් ලෝ, බට් දි පොටෙන්ෂල් ඉම්පැක්ට් ඉස් සබ්ස්ටැන්ෂල්.",
        "meaning": "සිදුවීමේ හැකියාව අඩු නමුත් ඇති විය හැකි බලපෑම සැලකිය යුතුය."
      },
      {
        "text": "We should define a clear escalation threshold.",
        "reading": "වී ෂුඩ් ඩිෆයින් අ ක්ලියර් එස්කලේෂන් ත්‍රෙෂ්හෝල්ඩ්.",
        "meaning": "පියවර ඉහළ නැංවීමේ පැහැදිලි සීමාවක් තීරණය කළ යුතුය."
      },
      {
        "text": "A contingency plan would reduce exposure.",
        "reading": "අ කන්ටින්ජන්සි ප්ලෑන් වුඩ් රිඩියුස් එක්ස්පෝෂර්.",
        "meaning": "විකල්ප සැලැස්මක් නිරාවරණය අඩු කරනු ඇත."
      },
      {
        "text": "The estimate carries considerable uncertainty.",
        "reading": "දි එස්ටිමෙට් කැරීස් කන්සිඩරබල් අන්සර්ටන්ටි.",
        "meaning": "ඇස්තමේන්තුවේ සැලකිය යුතු අනිශ්චිතතාවක් ඇත."
      }
    ],
    "dialogue": [
      {
        "text": "How confident are we in this estimate?",
        "reading": "හව් කන්ෆිඩන්ට් ආ වී ඉන් දිස් එස්ටිමෙට්?",
        "meaning": "මෙම ඇස්තමේන්තුව ගැන අපට කොපමණ විශ්වාසයක් තිබේද?"
      },
      {
        "text": "Moderately confident; some data are still missing.",
        "reading": "මොඩරට්ලි කන්ෆිඩන්ට්; සම් ඩේටා ආ ස්ටිල් මිසිං.",
        "meaning": "මධ්‍යස්ථ විශ්වාසයක් පමණයි; දත්ත කිහිපයක් තවම නැහැ."
      },
      {
        "text": "What would trigger the contingency plan?",
        "reading": "වොට් වුඩ් ට්‍රිගර් දි කන්ටින්ජන්සි ප්ලෑන්?",
        "meaning": "විකල්ප සැලැස්ම ක්‍රියාත්මක කරන්නේ කුමක් සිදු වුවහොත්ද?"
      },
      {
        "text": "A sustained rise above the agreed threshold.",
        "reading": "අ සස්ටේන්ඩ් රයිස් අබව් දි අග්‍රීඩ් ත්‍රෙෂ්හෝල්ඩ්.",
        "meaning": "එකඟ වූ සීමාවට ඉහළින් අඛණ්ඩ වැඩිවීමක්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "The probability is uncertain, so the team prepared an alternative plan.",
      "reading": "දි ප්‍රොබබිලිටි ඉස් අන්සර්ටන්, සෝ දි ටීම් ප්‍රිපෙයර්ඩ් ඇන් අල්ටර්නටිව් ප්ලෑන්.",
      "options": [
        "The team ignored the uncertainty.",
        "Neither answer is correct.",
        "හැකියාව අනිශ්චිත බැවින් කණ්ඩායම විකල්ප සැලැස්මක් සකස් කළේය."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "How likely an event is?",
        "options": [
          "severity",
          "likelihood",
          "threshold"
        ],
        "answer": 1,
        "explanation": "likelihood — correct answer"
      },
      {
        "prompt": "A backup arrangement?",
        "options": [
          "exposure",
          "estimate",
          "contingency"
        ],
        "answer": 2,
        "explanation": "contingency — correct answer"
      },
      {
        "prompt": "A boundary value?",
        "options": [
          "threshold",
          "resilience",
          "impact"
        ],
        "answer": 0,
        "explanation": "threshold — correct answer"
      },
      {
        "prompt": "Risk assessment should separate?",
        "options": [
          "facts and spelling",
          "likelihood and impact",
          "titles and names"
        ],
        "answer": 1,
        "explanation": "likelihood and impact — correct answer"
      }
    ]
  }),
  () => ({
    "id": "en-c1-l13",
    "unit": "C1 · Data interpretation and statistical caution",
    "title": "C1 · 13 · Data interpretation and statistical caution",
    "objective": "Interpret trends, distributions and comparisons while recognising limits in data.",
    "vocabulary": [
      {
        "word": "distribution",
        "reading": "ඩිස්ට්‍රිබියුෂන්",
        "meaning": "ව්‍යාප්තිය",
        "example": "The median is less affected by extreme values.",
        "translation": "අන්ත අගයන් මධ්‍යස්ථ අගයට අඩු බලපෑමක් කරයි."
      },
      {
        "word": "median",
        "reading": "මීඩියන්",
        "meaning": "මධ්‍යස්ථ අගය",
        "example": "The sample size limits how confidently we can generalise.",
        "translation": "නියැදි ප්‍රමාණය සාමාන්‍ය නිගමනවල විශ්වාසය සීමා කරයි."
      },
      {
        "word": "average",
        "reading": "ඇවරේජ්",
        "meaning": "සාමාන්‍යය",
        "example": "The trend is visible across several periods.",
        "translation": "කාල පරිච්ඡේද කිහිපයකම ප්‍රවණතාව පෙනේ."
      },
      {
        "word": "outlier",
        "reading": "අවුට්ලයර්",
        "meaning": "අසාමාන්‍ය දත්ත අගය",
        "example": "Statistical significance does not guarantee practical value.",
        "translation": "සංඛ්‍යානමය වැදගත්කම ප්‍රායෝගික වටිනාකම සහතික නොකරයි."
      },
      {
        "word": "sample size",
        "reading": "සැම්පල් සයිස්",
        "meaning": "නියැදි ප්‍රමාණය",
        "example": "The report defines “sample size” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “නියැදි ප්‍රමාණය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "variance",
        "reading": "වේරියන්ස්",
        "meaning": "විචලනය",
        "example": "The authors use “variance” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “විචලනය” යන පදය භාවිත කරති."
      },
      {
        "word": "trend",
        "reading": "ට්‍රෙන්ඩ්",
        "meaning": "ප්‍රවණතාව",
        "example": "Understanding “trend” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “ප්‍රවණතාව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "significance",
        "reading": "සිග්නිෆිකන්ස්",
        "meaning": "සංඛ්‍යානමය වැදගත්කම",
        "example": "The conclusion explains how “significance” applies in this context.",
        "translation": "නිගමනයේදී “සංඛ්‍යානමය වැදගත්කම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Describe what the data show before explaining why. Distinguish average from median, correlation from causation and statistical significance from practical importance.",
    "examples": [
      {
        "text": "The median is less affected by extreme values.",
        "reading": "දි මීඩියන් ඉස් ලෙස් අෆෙක්ටඩ් බයි එක්ස්ට්‍රීම් වැලියුස්.",
        "meaning": "අන්ත අගයන් මධ්‍යස්ථ අගයට අඩු බලපෑමක් කරයි."
      },
      {
        "text": "The sample size limits how confidently we can generalise.",
        "reading": "දි සැම්පල් සයිස් ලිමිට්ස් හව් කන්ෆිඩන්ට්ලි වී කැන් ජෙනරලයිස්.",
        "meaning": "නියැදි ප්‍රමාණය සාමාන්‍ය නිගමනවල විශ්වාසය සීමා කරයි."
      },
      {
        "text": "The trend is visible across several periods.",
        "reading": "දි ට්‍රෙන්ඩ් ඉස් විසිබල් අක්‍රොස් සෙවරල් පීරියඩ්ස්.",
        "meaning": "කාල පරිච්ඡේද කිහිපයකම ප්‍රවණතාව පෙනේ."
      },
      {
        "text": "Statistical significance does not guarantee practical value.",
        "reading": "ස්ටැටිස්ටිකල් සිග්නිෆිකන්ස් ඩස් නොට් ගැරන්ටී ප්‍රැක්ටිකල් වැලියු.",
        "meaning": "සංඛ්‍යානමය වැදගත්කම ප්‍රායෝගික වටිනාකම සහතික නොකරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Why did you choose the median?",
        "reading": "වයි ඩිඩ් යූ චූස් දි මීඩියන්?",
        "meaning": "ඔබ මධ්‍යස්ථ අගය තෝරාගත්තේ ඇයි?"
      },
      {
        "text": "The distribution contains a few extreme values.",
        "reading": "දි ඩිස්ට්‍රිබියුෂන් කන්ටේන්ස් අ ෆියු එක්ස්ට්‍රීම් වැලියුස්.",
        "meaning": "ව්‍යාප්තියේ අන්ත අගයන් කිහිපයක් තිබේ."
      },
      {
        "text": "Can we generalise the result?",
        "reading": "කැන් වී ජෙනරලයිස් දි රිසල්ට්?",
        "meaning": "ප්‍රතිඵලය සාමාන්‍යකරණය කළ හැකිද?"
      },
      {
        "text": "Only cautiously, because the sample is limited.",
        "reading": "ඕන්ලි කොෂස්ලි, බිකෝස් දි සැම්පල් ඉස් ලිමිටඩ්.",
        "meaning": "නියැදිය සීමිත නිසා ප්‍රවේශමෙන් පමණයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "The median was reported because several extreme observations distorted the average.",
      "reading": "දි මීඩියන් වොස් රිපෝර්ටඩ් බිකෝස් සෙවරල් එක්ස්ට්‍රීම් ඔබ්සර්වේෂන්ස් ඩිස්ටෝර්ටඩ් දි ඇවරේජ්.",
      "options": [
        "අන්ත නිරීක්ෂණ කිහිපයක් සාමාන්‍යය විකෘති කළ නිසා මධ්‍යස්ථ අගය වාර්තා කරන ලදී.",
        "The average was unaffected.",
        "Neither answer is correct."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "The middle value in ordered data?",
        "options": [
          "variance",
          "median",
          "trend"
        ],
        "answer": 1,
        "explanation": "median — correct answer"
      },
      {
        "prompt": "An unusually distant observation?",
        "options": [
          "average",
          "distribution",
          "outlier"
        ],
        "answer": 2,
        "explanation": "outlier — correct answer"
      },
      {
        "prompt": "How many observations are included?",
        "options": [
          "sample size",
          "significance",
          "period"
        ],
        "answer": 0,
        "explanation": "sample size — correct answer"
      },
      {
        "prompt": "Statistical significance guarantees?",
        "options": [
          "causation",
          "not necessarily practical importance",
          "a large sample"
        ],
        "answer": 1,
        "explanation": "not necessarily practical importance — correct answer"
      }
    ]
  }),
  () => ({
    "id": "en-c1-l14",
    "unit": "C1 · Ethical dilemmas and professional judgement",
    "title": "C1 · 14 · Ethical dilemmas and professional judgement",
    "objective": "Discuss competing values, confidentiality and accountability with balanced judgement.",
    "vocabulary": [
      {
        "word": "integrity",
        "reading": "ඉන්ටෙග්‍රිටි",
        "meaning": "අවංකභාවය",
        "example": "Transparency must be balanced with confidentiality.",
        "translation": "විනිවිදභාවය රහස්‍යභාවය සමඟ සමබර කළ යුතුය."
      },
      {
        "word": "accountability",
        "reading": "අකවුන්ටබිලිටි",
        "meaning": "වගවීම",
        "example": "The decision requires impartial professional judgement.",
        "translation": "තීරණයට පක්ෂපාතී නොවන වෘත්තීය විනිශ්චයක් අවශ්‍යය."
      },
      {
        "word": "confidentiality",
        "reading": "කොන්ෆිඩෙන්ෂියැලිටි",
        "meaning": "රහස්‍යභාවය",
        "example": "Any conflict of interest should be disclosed.",
        "translation": "ඕනෑම हित ගැටුමක් හෙළි කළ යුතුය."
      },
      {
        "word": "consent",
        "reading": "කන්සෙන්ට්",
        "meaning": "කැමැත්ත",
        "example": "Accountability includes explaining the reasoning.",
        "translation": "වගවීමට තීරණයේ හේතු පැහැදිලි කිරීමද ඇතුළත්ය."
      },
      {
        "word": "conflict of interest",
        "reading": "කොන්ෆ්ලික්ට් ඔෆ් ඉන්ටරෙස්ට්",
        "meaning": "हित ගැටුම",
        "example": "The report defines “conflict of interest” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “हित ගැටුම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "impartial",
        "reading": "ඉම්පාර්ෂල්",
        "meaning": "පක්ෂපාතී නොවන",
        "example": "The authors use “impartial” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “පක්ෂපාතී නොවන” යන පදය භාවිත කරති."
      },
      {
        "word": "disclosure",
        "reading": "ඩිස්ක්ලෝෂර්",
        "meaning": "හෙළිදරව් කිරීම",
        "example": "Understanding “disclosure” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “හෙළිදරව් කිරීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "dilemma",
        "reading": "ඩිලෙමා",
        "meaning": "සදාචාරාත්මක උභතෝකෝටිකය",
        "example": "The conclusion explains how “dilemma” applies in this context.",
        "translation": "නිගමනයේදී “සදාචාරාත්මක උභතෝකෝටිකය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Identify stakeholders and values in tension. Explain the consequences of each option, respect confidentiality and make the reasoning behind a decision transparent.",
    "examples": [
      {
        "text": "Transparency must be balanced with confidentiality.",
        "reading": "ට්‍රාන්ස්පැරන්සි මස්ට් බී බැලන්ස්ඩ් විත් කොන්ෆිඩෙන්ෂියැලිටි.",
        "meaning": "විනිවිදභාවය රහස්‍යභාවය සමඟ සමබර කළ යුතුය."
      },
      {
        "text": "The decision requires impartial professional judgement.",
        "reading": "දි ඩිසිෂන් රික්වයර්ස් ඉම්පාර්ෂල් ප්‍රොෆෙෂනල් ජජ්මන්ට්.",
        "meaning": "තීරණයට පක්ෂපාතී නොවන වෘත්තීය විනිශ්චයක් අවශ්‍යය."
      },
      {
        "text": "Any conflict of interest should be disclosed.",
        "reading": "එනි කොන්ෆ්ලික්ට් ඔෆ් ඉන්ටරෙස්ට් ෂුඩ් බී ඩිස්ක්ලෝස්ඩ්.",
        "meaning": "ඕනෑම हित ගැටුමක් හෙළි කළ යුතුය."
      },
      {
        "text": "Accountability includes explaining the reasoning.",
        "reading": "අකවුන්ටබිලිටි ඉන්ක්ලූඩ්ස් එක්ස්ප්ලේනිං දි රීසනිං.",
        "meaning": "වගවීමට තීරණයේ හේතු පැහැදිලි කිරීමද ඇතුළත්ය."
      }
    ],
    "dialogue": [
      {
        "text": "Should every detail be made public?",
        "reading": "ෂුඩ් එව්රි ඩීටේල් බී මේඩ් පබ්ලික්?",
        "meaning": "සෑම විස්තරයක්ම ප්‍රසිද්ධ කළ යුතුද?"
      },
      {
        "text": "Not if disclosure would violate legitimate confidentiality.",
        "reading": "නොට් ඉෆ් ඩිස්ක්ලෝෂර් වුඩ් වයලේට් ලෙජිටිමෙට් කොන්ෆිඩෙන්ෂියැලිටි.",
        "meaning": "හෙළිදරව් කිරීම නීත්‍යනුකූල රහස්‍යභාවය කඩ කරන්නේ නම් නොවේ."
      },
      {
        "text": "How can we remain accountable?",
        "reading": "හව් කැන් වී රිමේන් අකවුන්ටබල්?",
        "meaning": "අපට වගවීම පවත්වාගත හැක්කේ කෙසේද?"
      },
      {
        "text": "By recording the reasoning and reviewing the decision.",
        "reading": "බයි රෙකෝර්ඩිං දි රීසනිං ඇන්ඩ් රිවියුඉං දි ඩිසිෂන්.",
        "meaning": "හේතු සටහන් කර තීරණය සමාලෝචනය කිරීමෙන්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "The panel documented its reasoning while protecting confidential information.",
      "reading": "දි පැනල් ඩොකියුමෙන්ටඩ් ඉට්ස් රීසනිං වයිල් ප්‍රොටෙක්ටිං කොන්ෆිඩෙන්ෂල් ඉන්ෆොමේෂන්.",
      "options": [
        "The panel published all private records.",
        "රහස්‍ය තොරතුරු ආරක්ෂා කරමින් මණ්ඩලය තීරණයේ හේතු ලේඛනගත කළේය.",
        "Neither answer is correct."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Being answerable for decisions?",
        "options": [
          "confidentiality",
          "accountability",
          "consent"
        ],
        "answer": 1,
        "explanation": "accountability — correct answer"
      },
      {
        "prompt": "Keeping information private?",
        "options": [
          "disclosure",
          "dilemma",
          "confidentiality"
        ],
        "answer": 2,
        "explanation": "confidentiality — correct answer"
      },
      {
        "prompt": "A personal interest affecting judgement?",
        "options": [
          "conflict of interest",
          "consensus",
          "integrity"
        ],
        "answer": 0,
        "explanation": "conflict of interest — correct answer"
      },
      {
        "prompt": "Ethical judgement should consider?",
        "options": [
          "only convenience",
          "values and consequences",
          "rumours"
        ],
        "answer": 1,
        "explanation": "values and consequences — correct answer"
      }
    ]
  }),
  () => ({
    "id": "en-c1-l15",
    "unit": "C1 · Cross-cultural communication and pragmatics",
    "title": "C1 · 15 · Cross-cultural communication and pragmatics",
    "objective": "Adapt communication to cultural expectations, context and indirect meaning.",
    "vocabulary": [
      {
        "word": "pragmatics",
        "reading": "ප්‍රැග්මැටික්ස්",
        "meaning": "භාෂා භාවිත සන්දර්භය",
        "example": "The phrase may carry an implicit meaning.",
        "translation": "එම ප්‍රකාශයට ව්‍යංග අර්ථයක් තිබිය හැක."
      },
      {
        "word": "implicit",
        "reading": "ඉම්ප්ලිසිට්",
        "meaning": "අඟවන / ව්‍යංග",
        "example": "Courtesy conventions differ across contexts.",
        "translation": "ආචාරශීලීත්වයේ සම්මත සන්දර්භ අනුව වෙනස් වේ."
      },
      {
        "word": "convention",
        "reading": "කන්වෙන්ෂන්",
        "meaning": "සම්මත චාරිත්‍රය",
        "example": "It is better to clarify than to assume.",
        "translation": "අනුමාන කරනවාට වඩා පැහැදිලි කරගැනීම හොඳය."
      },
      {
        "word": "courtesy",
        "reading": "කර්ටසි",
        "meaning": "ආචාරශීලීත්වය",
        "example": "A different perspective can prevent misunderstanding.",
        "translation": "වෙනස් දෘෂ්ටිකෝණයක් වැරදි අවබෝධය වළක්වාගත හැක."
      },
      {
        "word": "misunderstanding",
        "reading": "මිස්අන්ඩර්ස්ටැන්ඩිං",
        "meaning": "වැරදි අවබෝධය",
        "example": "The report defines “misunderstanding” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “වැරදි අවබෝධය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "gesture",
        "reading": "ජෙස්චර්",
        "meaning": "අංග චලනය",
        "example": "The authors use “gesture” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “අංග චලනය” යන පදය භාවිත කරති."
      },
      {
        "word": "adaptability",
        "reading": "අඩැප්ටබිලිටි",
        "meaning": "අනුවර්තනය වීමේ හැකියාව",
        "example": "Understanding “adaptability” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අනුවර්තනය වීමේ හැකියාව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "perspective",
        "reading": "පර්ස්පෙක්ටිව්",
        "meaning": "දෘෂ්ටිකෝණය",
        "example": "The conclusion explains how “perspective” applies in this context.",
        "translation": "නිගමනයේදී “දෘෂ්ටිකෝණය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Avoid treating cultural patterns as universal rules. Check understanding, observe context and ask respectful clarifying questions when a phrase or gesture is unclear.",
    "examples": [
      {
        "text": "The phrase may carry an implicit meaning.",
        "reading": "දි ෆ්‍රේස් මේ කැරී ඇන් ඉම්ප්ලිසිට් මීනිං.",
        "meaning": "එම ප්‍රකාශයට ව්‍යංග අර්ථයක් තිබිය හැක."
      },
      {
        "text": "Courtesy conventions differ across contexts.",
        "reading": "කර්ටසි කන්වෙන්ෂන්ස් ඩිෆර් අක්‍රොස් කොන්ටෙක්ස්ට්ස්.",
        "meaning": "ආචාරශීලීත්වයේ සම්මත සන්දර්භ අනුව වෙනස් වේ."
      },
      {
        "text": "It is better to clarify than to assume.",
        "reading": "ඉට් ඉස් බෙටර් ටු ක්ලැරිෆයි දැන් ටු අසූම්.",
        "meaning": "අනුමාන කරනවාට වඩා පැහැදිලි කරගැනීම හොඳය."
      },
      {
        "text": "A different perspective can prevent misunderstanding.",
        "reading": "අ ඩිෆරන්ට් පර්ස්පෙක්ටිව් කැන් ප්‍රිවෙන්ට් මිස්අන්ඩර්ස්ටැන්ඩිං.",
        "meaning": "වෙනස් දෘෂ්ටිකෝණයක් වැරදි අවබෝධය වළක්වාගත හැක."
      }
    ],
    "dialogue": [
      {
        "text": "I am not sure I understood the implication.",
        "reading": "අයි ඇම් නොට් ෂුවර් අයි අන්ඩර්ස්ටුඩ් දි ඉම්ප්ලිਕੇෂන්.",
        "meaning": "එහි අඟවන අදහස මට හරියට වැටහුණාදැයි විශ්වාස නැහැ."
      },
      {
        "text": "I meant it as a polite suggestion, not a demand.",
        "reading": "අයි මෙන්ට් ඉට් ඇස් අ පොලයිට් සජෙෂන්, නොට් අ ඩිමාන්ඩ්.",
        "meaning": "එය ඉල්ලීමක් නොව ආචාරශීලී යෝජනාවක් ලෙස අදහස් කළෙමි."
      },
      {
        "text": "Thank you for clarifying the context.",
        "reading": "තෑන්ක් යූ ෆෝ ක්ලැරිෆයිං දි කොන්ටෙක්ස්ට්.",
        "meaning": "සන්දර්භය පැහැදිලි කළාට ස්තුතියි."
      },
      {
        "text": "Of course; I appreciate the question.",
        "reading": "ඔෆ් කෝර්ස්; අයි ඇප්‍රීෂියේට් දි ක්වෙස්චන්.",
        "meaning": "අනිවාර්යයෙන්; ප්‍රශ්නය අගය කරමි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "The speaker used an indirect phrase as a courteous suggestion rather than a firm instruction.",
      "reading": "දි ස්පීකර් යූස්ඩ් ඇන් ඉන්ඩිරෙක්ට් ෆ්‍රේස් ඇස් අ කර්ටියස් සජෙෂන් රදර් දැන් අ ෆර්ම් ඉන්ස්ට්‍රක්ෂන්.",
      "options": [
        "The speaker issued a strict order.",
        "Neither answer is correct.",
        "කථකයා සෘජු උපදෙසක් වෙනුවට වක්‍ර ප්‍රකාශයක් ආචාරශීලී යෝජනාවක් ලෙස භාවිත කළේය."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Meaning suggested but not directly stated?",
        "options": [
          "literal",
          "implicit",
          "formal"
        ],
        "answer": 1,
        "explanation": "implicit — correct answer"
      },
      {
        "prompt": "A polite social practice?",
        "options": [
          "variance",
          "deadline",
          "convention"
        ],
        "answer": 2,
        "explanation": "convention — correct answer"
      },
      {
        "prompt": "A movement used to communicate?",
        "options": [
          "gesture",
          "sample",
          "trend"
        ],
        "answer": 0,
        "explanation": "gesture — correct answer"
      },
      {
        "prompt": "When uncertain about meaning, it is best to?",
        "options": [
          "assume immediately",
          "ask respectfully",
          "ignore context"
        ],
        "answer": 1,
        "explanation": "ask respectfully — correct answer"
      }
    ]
  }),
  () => ({
    "id": "en-c1-l16",
    "unit": "C1 · Complex sentence structure and cohesion",
    "title": "C1 · 16 · Complex sentence structure and cohesion",
    "objective": "Use subordination, concession and cohesive devices to build precise extended arguments.",
    "vocabulary": [
      {
        "word": "whereas",
        "reading": "වෙයරෑස්",
        "meaning": "එසේ වුවද / අතර",
        "example": "Whereas the first proposal is cheaper, the second is more reliable.",
        "translation": "පළමු යෝජනාව ලාභදායී වුවද දෙවැන්න වඩා විශ්වාසදායකය."
      },
      {
        "word": "nevertheless",
        "reading": "නෙවර්දලෙස්",
        "meaning": "එසේ වුවත්",
        "example": "The plan can proceed, provided that funding is secured.",
        "translation": "අරමුදල් තහවුරු කළහොත් සැලැස්ම ඉදිරියට යා හැක."
      },
      {
        "word": "provided that",
        "reading": "ප්‍රොවයිඩඩ් දැට්",
        "meaning": "එම කොන්දේසිය මත",
        "example": "The evidence was incomplete; nevertheless, a cautious conclusion was possible.",
        "translation": "සාක්ෂි අසම්පූර්ණ වුවත් ප්‍රවේශම් නිගමනයක් කළ හැකි විය."
      },
      {
        "word": "consequently",
        "reading": "කන්සික්වෙන්ට්ලි",
        "meaning": "එහි ප්‍රතිඵලයක් ලෙස",
        "example": "The procedure was simplified, thereby reducing delays.",
        "translation": "ක්‍රියාවලිය සරල කිරීමෙන් ප්‍රමාද අඩු විය."
      },
      {
        "word": "albeit",
        "reading": "ඕල්බීට්",
        "meaning": "එසේ වුවද",
        "example": "The report defines “albeit” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “එසේ වුවද” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "thereby",
        "reading": "දෙයර්බයි",
        "meaning": "එමඟින්",
        "example": "The authors use “thereby” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “එමඟින්” යන පදය භාවිත කරති."
      },
      {
        "word": "notwithstanding",
        "reading": "නොට්විත්ස්ටෑන්ඩිං",
        "meaning": "නොතකා",
        "example": "Understanding “notwithstanding” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “නොතකා” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "cohesion",
        "reading": "කොහීෂන්",
        "meaning": "පාඨ සම්බන්ධතාව",
        "example": "The conclusion explains how “cohesion” applies in this context.",
        "translation": "නිගමනයේදී “පාඨ සම්බන්ධතාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Use subordinate clauses to show cause, contrast and condition. Keep reference words clear, vary sentence length and ensure each paragraph advances one connected idea.",
    "examples": [
      {
        "text": "Whereas the first option is cheaper, the second is more reliable.",
        "reading": "වෙයරෑස් දි ෆර්ස්ට් ඔප්ෂන් ඉස් චීපර්, දි සෙකන්ඩ් ඉස් මෝර් රිලයබල්.",
        "meaning": "පළමු විකල්පය ලාභදායී වුවද දෙවැන්න වඩා විශ්වාසදායකය."
      },
      {
        "text": "The plan can proceed, provided that funding is secured.",
        "reading": "දි ප්ලෑන් කැන් ප්‍රසීඩ්, ප්‍රොවයිඩඩ් දැට් ෆන්ඩිං ඉස් සිකියුර්ඩ්.",
        "meaning": "අරමුදල් තහවුරු කළහොත් සැලැස්ම ඉදිරියට යා හැක."
      },
      {
        "text": "The evidence was incomplete; nevertheless, a cautious conclusion was possible.",
        "reading": "දි එවිඩන්ස් වොස් ඉන්කම්ප්ලීට්; නෙවර්දලෙස්, අ කොෂස් කන්ක්ලූෂන් වොස් පොසිබල්.",
        "meaning": "සාක්ෂි අසම්පූර්ණ වුවත් ප්‍රවේශම් නිගමනයක් කළ හැකි විය."
      },
      {
        "text": "The procedure was simplified, thereby reducing delays.",
        "reading": "දි ප්‍රසීජර් වොස් සිම්ප්ලිෆයිඩ්, දෙයර්බයි රිඩියුසිං ඩිලේස්.",
        "meaning": "ක්‍රියාවලිය සරල කිරීමෙන් ප්‍රමාද අඩු විය."
      }
    ],
    "dialogue": [
      {
        "text": "Can the project continue despite the delay?",
        "reading": "කැන් දි ප්‍රොජෙක්ට් කන්ටිනියු ඩිස්පයිට් දි ඩිලේ?",
        "meaning": "ප්‍රමාදය තිබුණත් ව්‍යාපෘතිය ඉදිරියට යා හැකිද?"
      },
      {
        "text": "Yes, provided that the revised schedule is approved.",
        "reading": "යෙස්, ප්‍රොවයිඩඩ් දැට් දි රිවයිස්ඩ් ස්කෙජුල් ඉස් අප්‍රූව්ඩ්.",
        "meaning": "සංශෝධිත කාලසටහන අනුමත කළහොත් ඔව්."
      },
      {
        "text": "Nevertheless, we should explain the consequences.",
        "reading": "නෙවර්දලෙස්, වී ෂුඩ් එක්ස්ප්ලේන් දි කොන්සිකුවෙන්සිස්.",
        "meaning": "එසේ වුවත් ප්‍රතිවිපාක පැහැදිලි කළ යුතුය."
      },
      {
        "text": "Agreed; this will make the decision more transparent.",
        "reading": "අග්‍රීඩ්; දිස් විල් මේක් දි ඩිසිෂන් මෝර් ට්‍රාන්ස්පැරන්ට්.",
        "meaning": "එකඟයි; මෙය තීරණය වඩා විනිවිදභාවයෙන් යුක්ත කරයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "The plan may continue provided that the revised schedule is approved; nevertheless, the delay must be explained.",
      "reading": "දි ප්ලෑන් මේ කන්ටිනියු ප්‍රොවයිඩඩ් දැට් දි රිවයිස්ඩ් ස්කෙජුල් ඉස් අප්‍රූව්ඩ්; නෙවර්දලෙස්, දි ඩිලේ මස්ට් බී එක්ස්ප්ලේන්ඩ්.",
      "options": [
        "සංශෝධිත කාලසටහන අනුමත කළහොත් සැලැස්ම ඉදිරියට යා හැකි නමුත් ප්‍රමාදය පැහැදිලි කළ යුතුය.",
        "The delay automatically cancels the plan.",
        "Neither answer is correct."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "A condition that must be met?",
        "options": [
          "whereas",
          "provided that",
          "nevertheless"
        ],
        "answer": 1,
        "explanation": "provided that — correct answer"
      },
      {
        "prompt": "Shows contrast despite something?",
        "options": [
          "thereby",
          "consequently",
          "nevertheless"
        ],
        "answer": 2,
        "explanation": "nevertheless — correct answer"
      },
      {
        "prompt": "Shows result or effect?",
        "options": [
          "consequently",
          "whereas",
          "albeit"
        ],
        "answer": 0,
        "explanation": "consequently — correct answer"
      },
      {
        "prompt": "Textual connection between parts?",
        "options": [
          "variance",
          "cohesion",
          "exposure"
        ],
        "answer": 1,
        "explanation": "cohesion — correct answer"
      }
    ]
  }),
  () => ({
    "id": "en-c1-l17",
    "unit": "C1 · Mediation and resolving disagreement",
    "title": "C1 · 17 · Mediation and resolving disagreement",
    "objective": "Reframe opposing views, identify shared interests and guide constructive resolution.",
    "vocabulary": [
      {
        "word": "mediate",
        "reading": "මීඩියේට්",
        "meaning": "මැදිහත් වීම",
        "example": "Let me paraphrase your concern to check my understanding.",
        "translation": "මගේ අවබෝධය පරීක්ෂා කිරීමට ඔබගේ ගැටලුව වෙනත් වචනවලින් කියන්නම්."
      },
      {
        "word": "reconcile",
        "reading": "රෙකන්සයිල්",
        "meaning": "සමථයකට පත් කිරීම",
        "example": "Both teams appear to share a common interest.",
        "translation": "කණ්ඩායම් දෙකම පොදු අවශ්‍යතාවක් බෙදාගන්නා බව පෙනේ."
      },
      {
        "word": "grievance",
        "reading": "ග්‍රීවන්ස්",
        "meaning": "පැමිණිල්ල / අසතුට",
        "example": "We should de-escalate the discussion before deciding.",
        "translation": "තීරණය කිරීමට පෙර සාකච්ඡාවේ උණුසුම අඩු කළ යුතුය."
      },
      {
        "word": "facilitate",
        "reading": "ෆසිලිටේට්",
        "meaning": "පහසුකම් සැලසීම",
        "example": "A durable resolution requires clear follow-up.",
        "translation": "දිගුකාලීන විසඳුමකට පැහැදිලි පසු විපරමක් අවශ්‍යය."
      },
      {
        "word": "paraphrase",
        "reading": "පැරෆ්‍රේස්",
        "meaning": "වෙනත් වචනවලින් කීම",
        "example": "The report defines “paraphrase” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “වෙනත් වචනවලින් කීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "common ground",
        "reading": "කොමන් ග්‍රවුන්ඩ්",
        "meaning": "පොදු එකඟතාව",
        "example": "The authors use “common ground” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “පොදු එකඟතාව” යන පදය භාවිත කරති."
      },
      {
        "word": "de-escalate",
        "reading": "ඩී-එස්කලේට්",
        "meaning": "ගැටුමේ උණුසුම අඩු කිරීම",
        "example": "The mediator tries to de-escalate the conflict before talks continue.",
        "translation": "සාකච්ඡාව ඉදිරියට ගෙන යාමට පෙර මැදිහත්කරු ගැටුමේ උණුසුම අඩු කිරීමට උත්සාහ කරයි."
      },
      {
        "word": "resolution",
        "reading": "රෙසලූෂන්",
        "meaning": "විසඳුම",
        "example": "The conclusion explains how “resolution” applies in this context.",
        "translation": "නිගමනයේදී “විසඳුම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "A mediator paraphrases each position neutrally, checks understanding and separates people from the issue. Avoid assigning blame; invite options and confirm agreed next steps.",
    "examples": [
      {
        "text": "Let me paraphrase your concern to check my understanding.",
        "reading": "ලෙට් මී පැරෆ්‍රේස් යුවර් කන්සර්න් ටු චෙක් මයි අන්ඩර්ස්ටැන්ඩිං.",
        "meaning": "මගේ අවබෝධය පරීක්ෂා කිරීමට ඔබගේ ගැටලුව වෙනත් වචනවලින් කියන්නම්."
      },
      {
        "text": "Both teams appear to share a common interest.",
        "reading": "බෝත් ටීම්ස් අපියර් ටු ෂෙයර් අ කොමන් ඉන්ටරෙස්ට්.",
        "meaning": "කණ්ඩායම් දෙකම පොදු අවශ්‍යතාවක් බෙදාගන්නා බව පෙනේ."
      },
      {
        "text": "We should de-escalate the discussion before deciding.",
        "reading": "වී ෂුඩ් ඩී-එස්කලේට් දි ඩිස්කෂන් බිෆෝර් ඩිසයිඩිං.",
        "meaning": "තීරණය කිරීමට පෙර සාකච්ඡාවේ උණුසුම අඩු කළ යුතුය."
      },
      {
        "text": "A durable resolution requires clear follow-up.",
        "reading": "අ ඩියුරබල් රෙසලූෂන් රික්වයර්ස් ක්ලියර් ෆොලෝ-අප්.",
        "meaning": "දිගුකාලීන විසඳුමකට පැහැදිලි පසු විපරමක් අවශ්‍යය."
      }
    ],
    "dialogue": [
      {
        "text": "Each side feels that its concerns were ignored.",
        "reading": "ඊච් සයිඩ් ෆීල්ස් දැට් ඉට්ස් කන්සර්න්ස් වර් ඉග්නෝර්ඩ්.",
        "meaning": "දෙපාර්ශ්වයම තම ගැටලු නොසලකා හැර ඇති බව සිතයි."
      },
      {
        "text": "Let us identify the concern both sides share.",
        "reading": "ලෙට් අස් අයිඩෙන්ටිෆයි දි කන්සර්න් බෝත් සයිඩ්ස් ෂෙයර්.",
        "meaning": "දෙපාර්ශ්වයම බෙදාගන්නා ගැටලුව හඳුනාගනිමු."
      },
      {
        "text": "We both want a predictable process.",
        "reading": "වී බෝත් වොන්ට් අ ප්‍රිඩික්ටබල් ප්‍රොසෙස්.",
        "meaning": "අප දෙපාර්ශ්වයටම පුරෝකථනය කළ හැකි ක්‍රියාවලියක් අවශ්‍යය."
      },
      {
        "text": "That gives us a basis for resolution.",
        "reading": "දැට් ගිව්ස් අස් අ බේසිස් ෆෝ රෙසලූෂන්.",
        "meaning": "එය විසඳුමකට පදනමක් සපයයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "The mediator restated both concerns neutrally and identified a shared interest in a predictable process.",
      "reading": "දි මීඩියේටර් රිස්ටේටඩ් බෝත් කන්සර්න්ස් නියුට්‍රලි ඇන්ඩ් අයිඩෙන්ටිෆයිඩ් අ ෂෙයර්ඩ් ඉන්ටරෙස්ට් ඉන් අ ප්‍රිඩික්ටබල් ප්‍රොසෙස්.",
      "options": [
        "The mediator blamed one side.",
        "මැදිහත්කරු ගැටලු දෙකම මධ්‍යස්ථව නැවත කියා පොදු අවශ්‍යතාවක් හඳුනාගත්තේය.",
        "Neither answer is correct."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "To express someone's idea in new words?",
        "options": [
          "accuse",
          "paraphrase",
          "interrupt"
        ],
        "answer": 1,
        "explanation": "paraphrase — correct answer"
      },
      {
        "prompt": "A shared area of agreement?",
        "options": [
          "grievance",
          "deadline",
          "common ground"
        ],
        "answer": 2,
        "explanation": "common ground — correct answer"
      },
      {
        "prompt": "To calm a tense discussion?",
        "options": [
          "de-escalate",
          "intensify",
          "withdraw"
        ],
        "answer": 0,
        "explanation": "de-escalate — correct answer"
      },
      {
        "prompt": "A mediator should?",
        "options": [
          "assign blame",
          "listen and restate neutrally",
          "choose a side"
        ],
        "answer": 1,
        "explanation": "listen and restate neutrally — correct answer"
      }
    ]
  }),
  () => ({
    "id": "en-c1-l18",
    "unit": "C1 · Research design and evidence quality",
    "title": "C1 · 18 · Research design and evidence quality",
    "objective": "Evaluate research design, bias, reliability and the strength of supporting evidence.",
    "vocabulary": [
      {
        "word": "validity",
        "reading": "වැලිඩිටි",
        "meaning": "වලංගුභාවය",
        "example": "The method is replicable, but its validity remains uncertain.",
        "translation": "ක්‍රමය නැවත කළ හැකි නමුත් එහි වලංගුභාවය තවම අනිශ්චිතය."
      },
      {
        "word": "reliability",
        "reading": "රිලයබිලිටි",
        "meaning": "විශ්වසනීයත්වය",
        "example": "A representative sample strengthens the evidence base.",
        "translation": "නියෝජිත නියැදියක් සාක්ෂි පදනම ශක්තිමත් කරයි."
      },
      {
        "word": "replicable",
        "reading": "රිප්ලිකබල්",
        "meaning": "නැවත කළ හැකි",
        "example": "Potential bias should be disclosed explicitly.",
        "translation": "හැකි පක්ෂපාතීත්වය පැහැදිලිව හෙළි කළ යුතුය."
      },
      {
        "word": "bias",
        "reading": "බයස්",
        "meaning": "පක්ෂපාතීත්වය",
        "example": "Peer review can identify weaknesses in the design.",
        "translation": "සම-විශේෂඥ සමාලෝචනයෙන් සැලසුමේ දුර්වලතා හඳුනාගත හැක."
      },
      {
        "word": "representative",
        "reading": "රෙප්‍රසෙන්ටටිව්",
        "meaning": "නියෝජිත",
        "example": "The report defines “representative” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “නියෝජිත” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "method",
        "reading": "මෙතඩ්",
        "meaning": "ක්‍රමය",
        "example": "The authors use “method” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ක්‍රමය” යන පදය භාවිත කරති."
      },
      {
        "word": "evidence base",
        "reading": "එවිඩන්ස් බේස්",
        "meaning": "සාක්ෂි පදනම",
        "example": "Understanding “evidence base” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “සාක්ෂි පදනම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "peer review",
        "reading": "පියර් රිවියු",
        "meaning": "සම-විශේෂඥ සමාලෝචනය",
        "example": "The conclusion explains how “peer review” applies in this context.",
        "translation": "නිගමනයේදී “සම-විශේෂඥ සමාලෝචනය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Ask how evidence was collected, whether the sample is representative and whether the method can be replicated. Distinguish reliability from validity and disclose possible bias.",
    "examples": [
      {
        "text": "The method is replicable, but its validity remains uncertain.",
        "reading": "දි මෙතඩ් ඉස් රිප්ලිකබල්, බට් ඉට්ස් වැලිඩිටි රිමේන්ස් අන්සර්ටන්.",
        "meaning": "ක්‍රමය නැවත කළ හැකි නමුත් එහි වලංගුභාවය තවම අනිශ්චිතය."
      },
      {
        "text": "A representative sample strengthens the evidence base.",
        "reading": "අ රෙප්‍රසෙන්ටටිව් සැම්පල් ස්ට්‍රෙන්ත්න්ස් දි එවිඩන්ස් බේස්.",
        "meaning": "නියෝජිත නියැදියක් සාක්ෂි පදනම ශක්තිමත් කරයි."
      },
      {
        "text": "Potential bias should be disclosed explicitly.",
        "reading": "පොටෙන්ෂල් බයස් ෂුඩ් බී ඩිස්ක්ලෝස්ඩ් එක්ස්ප්ලිසිට්ලි.",
        "meaning": "හැකි පක්ෂපාතීත්වය පැහැදිලිව හෙළි කළ යුතුය."
      },
      {
        "text": "Peer review can identify weaknesses in the design.",
        "reading": "පියර් රිවියු කැන් අයිඩෙන්ටිෆයි වීක්නසස් ඉන් දි ඩිසයින්.",
        "meaning": "සම-විශේෂඥ සමාලෝචනයෙන් සැලසුමේ දුර්වලතා හඳුනාගත හැක."
      }
    ],
    "dialogue": [
      {
        "text": "Does a repeatable method guarantee validity?",
        "reading": "ඩස් අ රිපීටබල් මෙතඩ් ගැරන්ටී වැලිඩිටි?",
        "meaning": "නැවත කළ හැකි ක්‍රමයක් වලංගුභාවය සහතික කරනවාද?"
      },
      {
        "text": "No. It may be consistent without measuring the intended concept.",
        "reading": "නෝ. ඉට් මේ බී කන්සිස්ටන්ට් විදවුට් මෙෂරින් දි ඉන්ටෙන්ඩඩ් කොන්සෙප්ට්.",
        "meaning": "නැහැ. අපේක්ෂිත සංකල්පය මනින්නේ නැතිව එය ස්ථාවර විය හැක."
      },
      {
        "text": "What would improve the design?",
        "reading": "වොට් වුඩ් ඉම්ප්‍රූව් දි ඩිසයින්?",
        "meaning": "සැලසුම වැඩිදියුණු කරන්නේ කුමක්ද?"
      },
      {
        "text": "A more representative sample and independent review.",
        "reading": "අ මෝර් රෙප්‍රසෙන්ටටිව් සැම්පල් ඇන්ඩ් ඉන්ඩිපෙන්ඩන්ට් රිවියු.",
        "meaning": "වඩා නියෝජිත නියැදියක් සහ ස්වාධීන සමාලෝචනයක්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "The study used a repeatable method, but reviewers questioned whether the sample represented the wider population.",
      "reading": "දි ස්ටඩි යූස්ඩ් අ රිපීටබල් මෙතඩ්, බට් රිවියුවර්ස් ක්වෙස්චන්ඩ් වෙදර් දි සැම්පල් රෙප්‍රසෙන්ටඩ් දි වයිඩර් පොපියුලේෂන්.",
      "options": [
        "Reviewers confirmed the sample was representative.",
        "Neither answer is correct.",
        "අධ්‍යයනය නැවත කළ හැකි ක්‍රමයක් භාවිත කළත් නියැදිය සමස්ත ජනගහනය නියෝජනය කරනවාදැයි සමාලෝචකයෝ ප්‍රශ්න කළහ."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Measuring what is intended?",
        "options": [
          "reliability",
          "validity",
          "bias"
        ],
        "answer": 1,
        "explanation": "validity — correct answer"
      },
      {
        "prompt": "Consistency of a measurement?",
        "options": [
          "validity",
          "sample",
          "reliability"
        ],
        "answer": 2,
        "explanation": "reliability — correct answer"
      },
      {
        "prompt": "A systematic distortion?",
        "options": [
          "bias",
          "review",
          "method"
        ],
        "answer": 0,
        "explanation": "bias — correct answer"
      },
      {
        "prompt": "An independent expert assessment?",
        "options": [
          "self-praise",
          "peer review",
          "forecast"
        ],
        "answer": 1,
        "explanation": "peer review — correct answer"
      }
    ]
  }),
  () => ({
    "id": "en-c1-l19",
    "unit": "C1 · Strategic planning and long-term priorities",
    "title": "C1 · 19 · Strategic planning and long-term priorities",
    "objective": "Connect long-term objectives with milestones, resources and measurable outcomes.",
    "vocabulary": [
      {
        "word": "roadmap",
        "reading": "රෝඩ්මැප්",
        "meaning": "මාර්ග සිතියම",
        "example": "The roadmap links strategic objectives to clear milestones.",
        "translation": "මාර්ග සිතියම උපායමාර්ගික අරමුණු පැහැදිලි අදියරවලට සම්බන්ධ කරයි."
      },
      {
        "word": "milestone",
        "reading": "මයිල්ස්ටෝන්",
        "meaning": "වැදගත් අදියර",
        "example": "Resources should be allocated according to priorities.",
        "translation": "ප්‍රමුඛතා අනුව සම්පත් වෙන් කළ යුතුය."
      },
      {
        "word": "objective",
        "reading": "ඔබ්ජෙක්ටිව්",
        "meaning": "අරමුණ",
        "example": "Each indicator should measure a meaningful outcome.",
        "translation": "සෑම දර්ශකයක්ම අර්ථවත් ප්‍රතිඵලයක් මැනිය යුතුය."
      },
      {
        "word": "indicator",
        "reading": "ඉන්ඩිකේටර්",
        "meaning": "දර්ශකය",
        "example": "Long-term sustainability requires periodic review.",
        "translation": "දිගුකාලීන තිරසාරභාවයට කාලානුරූප සමාලෝචනය අවශ්‍යය."
      },
      {
        "word": "allocation",
        "reading": "ඇලකේෂන්",
        "meaning": "වෙන් කිරීම",
        "example": "The report defines “allocation” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “වෙන් කිරීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "sustainability",
        "reading": "සස්ටේනබිලිටි",
        "meaning": "තිරසාරභාවය",
        "example": "The authors use “sustainability” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “තිරසාරභාවය” යන පදය භාවිත කරති."
      },
      {
        "word": "benchmark",
        "reading": "බෙන්ච්මාර්ක්",
        "meaning": "සංසන්දනාත්මක ප්‍රමිතිය",
        "example": "Understanding “benchmark” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “සංසන්දනාත්මක ප්‍රමිතිය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "strategic",
        "reading": "ස්ට්‍රැටීජික්",
        "meaning": "උපායමාර්ගික",
        "example": "The conclusion explains how “strategic” applies in this context.",
        "translation": "නිගමනයේදී “උපායමාර්ගික” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Translate a broad vision into specific objectives, milestones and indicators. Review assumptions periodically and adjust the plan when evidence or priorities change.",
    "examples": [
      {
        "text": "The roadmap links strategic objectives to clear milestones.",
        "reading": "දි රෝඩ්මැප් ලිංක්ස් ස්ට්‍රැටීජික් ඔබ්ජෙක්ටිව්ස් ටු ක්ලියර් මයිල්ස්ටෝන්ස්.",
        "meaning": "මාර්ග සිතියම උපායමාර්ගික අරමුණු පැහැදිලි අදියරවලට සම්බන්ධ කරයි."
      },
      {
        "text": "Resources should be allocated according to priorities.",
        "reading": "රිසෝර්සස් ෂුඩ් බී ඇලකේටඩ් අකෝර්ඩිං ටු ප්‍රයෝරිටීස්.",
        "meaning": "ප්‍රමුඛතා අනුව සම්පත් වෙන් කළ යුතුය."
      },
      {
        "text": "Each indicator should measure a meaningful outcome.",
        "reading": "ඊච් ඉන්ඩිකේටර් ෂුඩ් මෙෂර් අ මීනිංෆුල් අවුට්කම්.",
        "meaning": "සෑම දර්ශකයක්ම අර්ථවත් ප්‍රතිඵලයක් මැනිය යුතුය."
      },
      {
        "text": "Long-term sustainability requires periodic review.",
        "reading": "ලෝන්ග්-ටර්ම් සස්ටේනබිලිටි රික්වයර්ස් පීරියොඩික් රිවියු.",
        "meaning": "දිගුකාලීන තිරසාරභාවයට කාලානුරූප සමාලෝචනය අවශ්‍යය."
      }
    ],
    "dialogue": [
      {
        "text": "How will we know the strategy is working?",
        "reading": "හව් විල් වී නෝ දි ස්ට්‍රැටජි ඉස් වර්කිං?",
        "meaning": "උපායමාර්ගය සාර්ථකදැයි දැනගන්නේ කෙසේද?"
      },
      {
        "text": "We will track measurable indicators at each milestone.",
        "reading": "වී විල් ට්‍රැක් මෙෂරබල් ඉන්ඩිකේටර්ස් ඇට් ඊච් මයිල්ස්ටෝන්.",
        "meaning": "සෑම අදියරකදීම මැනිය හැකි දර්ශක නිරීක්ෂණය කරමු."
      },
      {
        "text": "What if the priorities change?",
        "reading": "වොට් ඉෆ් දි ප්‍රයෝරිටීස් චේන්ජ්?",
        "meaning": "ප්‍රමුඛතා වෙනස් වුවහොත් කුමක්ද?"
      },
      {
        "text": "We will review the assumptions and adjust the roadmap.",
        "reading": "වී විල් රිවියු දි අසම්ප්ෂන්ස් ඇන්ඩ් අජස්ට් දි රෝඩ්මැප්.",
        "meaning": "උපකල්පන සමාලෝචනය කර මාර්ග සිතියම සකස් කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "The strategy will be reviewed at each milestone using measurable indicators, and the roadmap may be adjusted if priorities change.",
      "reading": "දි ස්ට්‍රැටජි විල් බී රිවියුඩ් ඇට් ඊච් මයිල්ස්ටෝන් යූසිං මෙෂරබල් ඉන්ඩිකේටර්ස්, ඇන්ඩ් දි රෝඩ්මැප් මේ බී අජස්ටඩ් ඉෆ් ප්‍රයෝරිටීස් චේන්ජ්.",
      "options": [
        "ප්‍රමුඛතා වෙනස් වුවහොත් මාර්ග සිතියම සංශෝධනය කරමින් මැනිය හැකි දර්ශක මඟින් සෑම අදියරකදීම උපායමාර්ගය සමාලෝචනය කරනු ඇත.",
        "The roadmap will never be reviewed.",
        "Neither answer is correct."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "A key stage in a plan?",
        "options": [
          "bias",
          "milestone",
          "grievance"
        ],
        "answer": 1,
        "explanation": "milestone — correct answer"
      },
      {
        "prompt": "A measurable sign of progress?",
        "options": [
          "concession",
          "gesture",
          "indicator"
        ],
        "answer": 2,
        "explanation": "indicator — correct answer"
      },
      {
        "prompt": "A long-term direction and action map?",
        "options": [
          "roadmap",
          "dilemma",
          "median"
        ],
        "answer": 0,
        "explanation": "roadmap — correct answer"
      },
      {
        "prompt": "A strategic plan should be?",
        "options": [
          "fixed regardless of evidence",
          "reviewed and adjusted",
          "without measurable goals"
        ],
        "answer": 1,
        "explanation": "reviewed and adjusted — correct answer"
      }
    ]
  }),
  () => ({
    "id": "en-c1-l20",
    "unit": "C1 · C1 integrated case study and synthesis",
    "title": "C1 · 20 · C1 integrated case study and synthesis",
    "objective": "Synthesize multiple sources, weigh competing explanations and present a defensible recommendation.",
    "vocabulary": [
      {
        "word": "synthesize",
        "reading": "සින්තසයිස්",
        "meaning": "සංශ්ලේෂණය කිරීම",
        "example": "The sources corroborate the overall trend, despite one discrepancy.",
        "translation": "එක් නොගැළපීමක් තිබුණද මූලාශ්‍ර සමස්ත ප්‍රවණතාව තහවුරු කරයි."
      },
      {
        "word": "weigh",
        "reading": "වේ",
        "meaning": "සලකා බර තැබීම",
        "example": "We should weigh the evidence against explicit criteria.",
        "translation": "පැහැදිලි නිර්ණායක අනුව සාක්ෂි සලකා බැලිය යුතුය."
      },
      {
        "word": "criterion",
        "reading": "ක්‍රයිටීරියන්",
        "meaning": "නිර්ණායකය",
        "example": "This recommendation is defensible within the stated limits.",
        "translation": "සඳහන් කළ සීමා තුළ මෙම නිර්දේශය සාධාරණව ඉදිරිපත් කළ හැක."
      },
      {
        "word": "defensible",
        "reading": "ඩිෆෙන්සිබල්",
        "meaning": "සාධාරණව ආරක්ෂා කළ හැකි",
        "example": "The synthesis reveals where the sources disagree.",
        "translation": "මූලාශ්‍ර එකඟ නොවන ස්ථාන සංශ්ලේෂණයෙන් හෙළි වේ."
      },
      {
        "word": "corroborate",
        "reading": "කරොබරේට්",
        "meaning": "තහවුරු කිරීම",
        "example": "The report defines “corroborate” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “තහවුරු කිරීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "discrepancy",
        "reading": "ඩිස්ක්‍රෙපන්සි",
        "meaning": "නොගැළපීම",
        "example": "The authors use “discrepancy” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “නොගැළපීම” යන පදය භාවිත කරති."
      },
      {
        "word": "recommendation",
        "reading": "රෙකමෙන්ඩේෂන්",
        "meaning": "නිර්දේශය",
        "example": "Understanding “recommendation” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “නිර්දේශය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "synthesis",
        "reading": "සින්තසිස්",
        "meaning": "සංශ්ලේෂණය",
        "example": "The conclusion explains how “synthesis” applies in this context.",
        "translation": "නිගමනයේදී “සංශ්ලේෂණය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "A strong synthesis compares sources rather than listing them. Identify agreement and disagreement, assess evidence quality, state limitations and connect the recommendation to explicit criteria.",
    "examples": [
      {
        "text": "The sources corroborate the overall trend, despite one discrepancy.",
        "reading": "දි සෝර්සිස් කරොබරේට් දි ඕවර්ඕල් ට්‍රෙන්ඩ්, ඩිස්පයිට් වන් ඩිස්ක්‍රෙපන්සි.",
        "meaning": "එක් නොගැළපීමක් තිබුණද මූලාශ්‍ර සමස්ත ප්‍රවණතාව තහවුරු කරයි."
      },
      {
        "text": "We should weigh the evidence against explicit criteria.",
        "reading": "වී ෂුඩ් වේ දි එවිඩන්ස් අගෙන්ස්ට් එක්ස්ප්ලිසිට් ක්‍රයිටීරියා.",
        "meaning": "පැහැදිලි නිර්ණායක අනුව සාක්ෂි සලකා බැලිය යුතුය."
      },
      {
        "text": "This recommendation is defensible within the stated limits.",
        "reading": "දිස් රෙකමෙන්ඩේෂන් ඉස් ඩිෆෙන්සිබල් විදින් දි ස්ටේටඩ් ලිමිට්ස්.",
        "meaning": "සඳහන් කළ සීමා තුළ මෙම නිර්දේශය සාධාරණව ඉදිරිපත් කළ හැක."
      },
      {
        "text": "The synthesis reveals where the sources disagree.",
        "reading": "දි සින්තසිස් රිවීල්ස් වෙයර් දි සෝර්සිස් ඩිසග්‍රී.",
        "meaning": "මූලාශ්‍ර එකඟ නොවන ස්ථාන සංශ්ලේෂණයෙන් හෙළි වේ."
      }
    ],
    "dialogue": [
      {
        "text": "Which recommendation is best supported?",
        "reading": "විච් රෙකමෙන්ඩේෂන් ඉස් බෙස්ට් සපෝර්ටඩ්?",
        "meaning": "වඩාත් හොඳින් සාක්ෂි සහිත නිර්දේශය කුමක්ද?"
      },
      {
        "text": "The option that meets the criteria across all sources.",
        "reading": "දි ඔප්ෂන් දැට් මීට්ස් දි ක්‍රයිටීරියා අක්‍රොස් ඕල් සෝර්සිස්.",
        "meaning": "සියලු මූලාශ්‍රවල නිර්ණායක සපුරන විකල්පයයි."
      },
      {
        "text": "What should we do with conflicting evidence?",
        "reading": "වොට් ෂුඩ් වී ඩූ විත් කොන්ෆ්ලික්ටිං එවිඩන්ස්?",
        "meaning": "පරස්පර සාක්ෂි සමඟ කුමක් කළ යුතුද?"
      },
      {
        "text": "Explain the discrepancy and state the remaining uncertainty.",
        "reading": "එක්ස්ප්ලේන් දි ඩිස්ක්‍රෙපන්සි ඇන්ඩ් ස්ටේට් දි රිමේනිං අන්සර්ටන්ටි.",
        "meaning": "නොගැළපීම පැහැදිලි කර ඉතිරි අනිශ්චිතතාව සඳහන් කරන්න."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "The review found broad agreement among sources, but one dataset differed; the recommendation was therefore qualified by that limitation.",
      "reading": "දි රිවියු ෆවුන්ඩ් බ්‍රෝඩ් අග්‍රීමන්ට් අමං සෝර්සිස්, බට් වන් ඩේටාසෙට් ඩිෆර්ඩ්; දි රෙකමෙන්ඩේෂන් වොස් දෙයර්ෆෝර් ක්වොලිෆයිඩ් බයි දැට් ලිමිටේෂන්.",
      "options": [
        "All sources agreed completely.",
        "මූලාශ්‍ර අතර පුළුල් එකඟතාවක් තිබුණත් එක් දත්ත කට්ටලයක් වෙනස් වූ නිසා නිර්දේශය එම සීමාවට යටත් කර ඉදිරිපත් කරන ලදී.",
        "Neither answer is correct."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "To combine findings from sources?",
        "options": [
          "isolate",
          "synthesize",
          "omit"
        ],
        "answer": 1,
        "explanation": "synthesize — correct answer"
      },
      {
        "prompt": "A standard used to judge options?",
        "options": [
          "gesture",
          "deadline",
          "criterion"
        ],
        "answer": 2,
        "explanation": "criterion — correct answer"
      },
      {
        "prompt": "Evidence that supports another source?",
        "options": [
          "corroborate",
          "contradict",
          "delay"
        ],
        "answer": 0,
        "explanation": "corroborate — correct answer"
      },
      {
        "prompt": "A defensible recommendation should?",
        "options": [
          "hide disagreement",
          "state evidence and limitations",
          "ignore criteria"
        ],
        "answer": 1,
        "explanation": "state evidence and limitations — correct answer"
      }
    ]
  }),
  () => ({
    "id": "en-c1-l21",
    "unit": "C1 · Rhetoric and persuasive communication",
    "title": "C1 · 21 · Rhetoric and persuasive communication",
    "objective": "Use rhetorical techniques and clear structure to present a persuasive case.",
    "vocabulary": [
      {
        "word": "persuasive",
        "reading": "ප්එර්ස්අඇස්ඉව්එ",
        "meaning": "ඒත්තු ගන්වන",
        "example": "A clear claim must be supported by evidence.",
        "translation": "පැහැදිලි ප්‍රකාශයක් සාක්ෂි මඟින් තහවුරු කළ යුතුය."
      },
      {
        "word": "claim",
        "reading": "ක්ල්ඒම්",
        "meaning": "ප්‍රකාශය",
        "example": "The speaker emphasised the key distinction.",
        "translation": "කථිකයා ප්‍රධාන වෙනස අවධාරණය කළේය."
      },
      {
        "word": "evidence",
        "reading": "එව්ඉඩ්එන්ක්එ",
        "meaning": "සාක්ෂිය",
        "example": "Contrast makes the argument more persuasive.",
        "translation": "විරුද්ධතාව තර්කය වඩාත් ඒත්තු ගන්වන සුළු කරයි."
      },
      {
        "word": "emphasis",
        "reading": "එම්ෆ්ඇස්ඉස්",
        "meaning": "අවධාරණය",
        "example": "The conclusion should answer the initial question.",
        "translation": "නිගමනය ආරම්භක ප්‍රශ්නයට පිළිතුරු දිය යුතුය."
      },
      {
        "word": "rhetoric",
        "reading": "ර්හ්එට්ඔර්ඉක්",
        "meaning": "වාග් ශෛලිය",
        "example": "The report defines “rhetoric” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “වාග් ශෛලිය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "audience",
        "reading": "ඇඅඩ්ඉඑන්ක්එ",
        "meaning": "ප්‍රේක්ෂක පිරිස",
        "example": "The authors use “audience” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ප්‍රේක්ෂක පිරිස” යන පදය භාවිත කරති."
      },
      {
        "word": "contrast",
        "reading": "ක්ඔන්ට්ර්ඇස්ට්",
        "meaning": "විරුද්ධතාව",
        "example": "Understanding “contrast” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “විරුද්ධතාව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "conclusion",
        "reading": "ක්ඔන්ක්ල්අෂන්",
        "meaning": "නිගමනය",
        "example": "The conclusion explains how “conclusion” applies in this context.",
        "translation": "නිගමනයේදී “නිගමනය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Уверљиво излагање повезује тврдњу, разлог и доказ. Умерене формулације попут „чини се“, „могло би се закључити“ и „у великој мери“ помажу да се избегну претеране тврдње.",
    "examples": [
      {
        "text": "A clear claim must be supported by evidence.",
        "reading": "ඇ ක්ල්ඊර් ක්ල්ඒම් ම්අස්ට් බ්එ ස්අප්ප්ඔර්ට්එඩ් බ්යි එව්ඉඩ්එන්ක්එ.",
        "meaning": "පැහැදිලි ප්‍රකාශයක් සාක්ෂි මඟින් තහවුරු කළ යුතුය."
      },
      {
        "text": "The speaker emphasised the key distinction.",
        "reading": "ත්එ ස්ප්ඊක්එර් එම්ෆ්ඇස්ඉස්එඩ් ත්එ ක්එයි ඩ්ඉස්ට්ඉන්ක්ෂන්.",
        "meaning": "කථිකයා ප්‍රධාන වෙනස අවධාරණය කළේය."
      },
      {
        "text": "Contrast makes the argument more persuasive.",
        "reading": "ක්ඔන්ට්ර්ඇස්ට් ම්ඇක්එස් ත්එ ඇර්ග්අම්එන්ට් ම්ඔර්එ ප්එර්ස්අඇස්ඉව්එ.",
        "meaning": "විරුද්ධතාව තර්කය වඩාත් ඒත්තු ගන්වන සුළු කරයි."
      },
      {
        "text": "The conclusion should answer the initial question.",
        "reading": "ත්එ ක්ඔන්ක්ල්අෂන් ෂ්අවුල්ඩ් ඇන්ස්ව්එර් ත්එ ඉන්ඉට්ඉඇල් ක්වඑස්ෂන්.",
        "meaning": "නිගමනය ආරම්භක ප්‍රශ්නයට පිළිතුරු දිය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Which evidence supports this claim?",
        "meaning": "මෙම ප්‍රකාශයට සහාය දෙන සාක්ෂිය කුමක්ද?"
      },
      {
        "text": "Independent data from several sources.",
        "meaning": "මූලාශ්‍ර කිහිපයක ස්වාධීන දත්ත."
      },
      {
        "text": "How do we answer the counterargument?",
        "meaning": "විරුද්ධ තර්කයට පිළිතුරු දෙන්නේ කෙසේද?"
      },
      {
        "text": "Acknowledge its strength, then explain the distinction.",
        "meaning": "එහි ශක්තිය පිළිගෙන වෙනස පැහැදිලි කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate meaning.",
      "audio": "A clear claim must be supported by evidence. The speaker emphasised the key distinction. Contrast makes the argument more persuasive.",
      "reading": "ඇ ක්ල්ඊර් ක්ල්ඒම් ම්අස්ට් බ්එ ස්අප්ප්ඔර්ට්එඩ් බ්යි එව්ඉඩ්එන්ක්එ. ත්එ ස්ප්ඊක්එර් එම්ෆ්ඇස්ඉස්එඩ් ත්එ ක්එයි ඩ්ඉස්ට්ඉන්ක්ෂන්. ක්ඔන්ට්ර්ඇස්ට් ම්ඇක්එස් ත්එ ඇර්ග්අම්එන්ට් ම්ඔර්එ ප්එර්ස්අඇස්ඉව්එ.",
      "options": [
        "Every statement is completely certain.",
        "පැහැදිලි ප්‍රකාශයක් සාක්ෂි මඟින් තහවුරු කළ යුතුය. කථිකයා ප්‍රධාන වෙනස අවධාරණය කළේය.",
        "Neither answer is correct."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which term best describes the central idea?",
        "options": [
          "emphasis",
          "persuasive",
          "contrast"
        ],
        "answer": 1,
        "explanation": "The first term is a key concept in this lesson."
      },
      {
        "prompt": "Choose the relevant specialist term.",
        "options": [
          "claim",
          "conclusion",
          "rhetoric"
        ],
        "answer": 2,
        "explanation": "Check the vocabulary list for the precise meaning."
      },
      {
        "prompt": "What improves the clarity of an argument?",
        "options": [
          "A clear structure and evidence",
          "Vague claims",
          "Removing context"
        ],
        "answer": 0,
        "explanation": "A clear structure helps readers follow the argument."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Hide unknown facts",
          "State limitations precisely",
          "Make an absolute claim"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated openly and precisely."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l22",
    "unit": "C1 · Discourse markers and cohesion",
    "title": "C1 · 22 · Discourse markers and cohesion",
    "objective": "Connect complex arguments with precise discourse markers.",
    "vocabulary": [
      {
        "word": "moreover",
        "reading": "ම්ඔර්එඔව්එර්",
        "meaning": "තවද",
        "example": "The proposal is costly; nevertheless, it is worthwhile in the long term.",
        "translation": "යෝජනාව මිල අධිකය; එසේ වුවත් දිගුකාලීනව වටිනාකමක් ඇත."
      },
      {
        "word": "nevertheless",
        "reading": "න්එව්එර්ත්එල්එස්ස්",
        "meaning": "එසේ වුවත්",
        "example": "The data are limited; therefore, the conclusion is provisional.",
        "translation": "දත්ත සීමිතය; එබැවින් නිගමනය තාවකාලිකය."
      },
      {
        "word": "therefore",
        "reading": "ත්එර්එෆ්ඔර්එ",
        "meaning": "එබැවින්",
        "example": "Moreover, the results confirm the earlier assumption.",
        "translation": "තවද, ප්‍රතිඵල පෙර උපකල්පනය තහවුරු කරයි."
      },
      {
        "word": "conversely",
        "reading": "ක්ඔන්ව්එර්ස්එල්යි",
        "meaning": "ඊට ප්‍රතිවිරුද්ධව",
        "example": "Conversely, the second study points to the opposite trend.",
        "translation": "ඊට ප්‍රතිවිරුද්ධව, දෙවන අධ්‍යයනය වෙනස් ප්‍රවණතාවක් පෙන්වයි."
      },
      {
        "word": "consistency",
        "reading": "ක්ඔන්ස්ඉස්ට්එන්ක්යි",
        "meaning": "අනුකූලතාව",
        "example": "The report defines “consistency” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “අනුකූලතාව” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "cohesion",
        "reading": "ක්ඔහ්එෂන්",
        "meaning": "සම්බන්ධීකරණය",
        "example": "The authors use “cohesion” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “සම්බන්ධීකරණය” යන පදය භාවිත කරති."
      },
      {
        "word": "transition",
        "reading": "ට්ර්ඇන්ස්ඉෂන්",
        "meaning": "සංක්‍රාන්තිය",
        "example": "Understanding “transition” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “සංක්‍රාන්තිය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "nuance",
        "reading": "න්අඇන්ක්එ",
        "meaning": "අර්ථ සූක්ෂ්මතාව",
        "example": "The conclusion explains how “nuance” applies in this context.",
        "translation": "නිගමනයේදී “අර්ථ සූක්ෂ්මතාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Дискурсни маркери показују однос међу идејама: допуну („штавише“), уступање („ипак“), последицу („стога“) и преусмеравање („с друге стране“). Избор маркера мора одговарати стварном логичком односу.",
    "examples": [
      {
        "text": "The proposal is costly; nevertheless, it is worthwhile in the long term.",
        "reading": "ත්එ ප්ර්ඔප්ඔස්ඇල් ඉස් ක්ඔස්ට්ල්යි; න්එව්එර්ත්එල්එස්ස්, ඉට් ඉස් ව්ඔර්ත්ව්ඉල්එ ඉන් ත්එ ල්ඔං ට්එර්ම්.",
        "meaning": "යෝජනාව මිල අධිකය; එසේ වුවත් දිගුකාලීනව වටිනාකමක් ඇත."
      },
      {
        "text": "The data are limited; therefore, the conclusion is provisional.",
        "reading": "ත්එ ඩ්ඇට්ඇ ඇර්එ ල්ඉම්ඉට්එඩ්; ත්එර්එෆ්ඔර්එ, ත්එ ක්ඔන්ක්ල්අෂන් ඉස් ප්ර්ඔව්ඉෂන්ඇල්.",
        "meaning": "දත්ත සීමිතය; එබැවින් නිගමනය තාවකාලිකය."
      },
      {
        "text": "Moreover, the results confirm the earlier assumption.",
        "reading": "ම්ඔර්එඔව්එර්, ත්එ ර්එස්අල්ට්ස් ක්ඔන්ෆ්ඉර්ම් ත්එ ඊර්ල්ඉඑර් ඇස්ස්අම්ප්ෂන්.",
        "meaning": "තවද, ප්‍රතිඵල පෙර උපකල්පනය තහවුරු කරයි."
      },
      {
        "text": "Conversely, the second study points to the opposite trend.",
        "reading": "ක්ඔන්ව්එර්ස්එල්යි, ත්එ ස්එක්ඔන්ඩ් ස්ට්අඩ්යි ප්ඔඉන්ට්ස් ට්ඔ ත්එ ඔප්ප්ඔස්ඉට්එ ට්ර්එන්ඩ්.",
        "meaning": "ඊට ප්‍රතිවිරුද්ධව, දෙවන අධ්‍යයනය වෙනස් ප්‍රවණතාවක් පෙන්වයි."
      }
    ],
    "dialogue": [
      {
        "text": "How can we connect these two paragraphs?",
        "meaning": "මෙම ඡේද දෙක සම්බන්ධ කරන්නේ කෙසේද?"
      },
      {
        "text": "We could begin with “moreover”.",
        "meaning": "“ඊට අමතරව” යන්නෙන් ආරම්භ කළ හැකියි."
      },
      {
        "text": "How do we show a contrast?",
        "meaning": "විරුද්ධතාව පෙන්වන්නේ කෙසේද?"
      },
      {
        "text": "“Nevertheless” sounds more natural here.",
        "meaning": "“එසේ වුවත්” යන්න මෙහි වඩාත් ස්වාභාවිකයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate meaning.",
      "audio": "The proposal is costly; nevertheless, it is worthwhile in the long term. The data are limited; therefore, the conclusion is provisional. Moreover, the results confirm the earlier assumption.",
      "reading": "ත්එ ප්ර්ඔප්ඔස්ඇල් ඉස් ක්ඔස්ට්ල්යි; න්එව්එර්ත්එල්එස්ස්, ඉට් ඉස් ව්ඔර්ත්ව්ඉල්එ ඉන් ත්එ ල්ඔං ට්එර්ම්. ත්එ ඩ්ඇට්ඇ ඇර්එ ල්ඉම්ඉට්එඩ්; ත්එර්එෆ්ඔර්එ, ත්එ ක්ඔන්ක්ල්අෂන් ඉස් ප්ර්ඔව්ඉෂන්ඇල්. ම්ඔර්එඔව්එර්, ත්එ ර්එස්අල්ට්ස් ක්ඔන්ෆ්ඉර්ම් ත්එ ඊර්ල්ඉඑර් ඇස්ස්අම්ප්ෂන්.",
      "options": [
        "Every statement is completely certain.",
        "Neither answer is correct.",
        "යෝජනාව මිල අධිකය; එසේ වුවත් දිගුකාලීනව වටිනාකමක් ඇත. දත්ත සීමිතය; එබැවින් නිගමනය තාවකාලිකය."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which term best describes the central idea?",
        "options": [
          "conversely",
          "moreover",
          "transition"
        ],
        "answer": 1,
        "explanation": "The first term is a key concept in this lesson."
      },
      {
        "prompt": "Choose the relevant specialist term.",
        "options": [
          "nevertheless",
          "nuance",
          "consistency"
        ],
        "answer": 2,
        "explanation": "Check the vocabulary list for the precise meaning."
      },
      {
        "prompt": "What improves the clarity of an argument?",
        "options": [
          "A clear structure and evidence",
          "Vague claims",
          "Removing context"
        ],
        "answer": 0,
        "explanation": "A clear structure helps readers follow the argument."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Hide unknown facts",
          "State limitations precisely",
          "Make an absolute claim"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated openly and precisely."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l23",
    "unit": "C1 · Contracts and formal terms",
    "title": "C1 · 23 · Contracts and formal terms",
    "objective": "Interpret contractual clauses, obligations and exceptions.",
    "vocabulary": [
      {
        "word": "clause",
        "reading": "ක්ල්ඇඅස්එ",
        "meaning": "වගන්තිය",
        "example": "The agreement takes effect after it is signed.",
        "translation": "අත්සන් කිරීමෙන් පසු ගිවිසුම බලාත්මක වේ."
      },
      {
        "word": "obligation",
        "reading": "ඔබ්ල්ඉග්ඇෂන්",
        "meaning": "බැඳීම",
        "example": "The exception applies only under the stated conditions.",
        "translation": "සඳහන් කොන්දේසි යටතේ පමණක් ව්‍යතිරේකය අදාළ වේ."
      },
      {
        "word": "condition",
        "reading": "ක්ඔන්ඩ්ඉෂන්",
        "meaning": "කොන්දේසිය",
        "example": "The parties are required to observe the deadline.",
        "translation": "පාර්ශ්වයන් කාලසීමාව පිළිපැදීමට බැඳී සිටී."
      },
      {
        "word": "exception",
        "reading": "එක්ස්ක්එප්ෂන්",
        "meaning": "ව්‍යතිරේකය",
        "example": "Liability is defined in a separate clause.",
        "translation": "වගකීම වෙනම වගන්තියකින් නිර්වචනය කර ඇත."
      },
      {
        "word": "termination",
        "reading": "ට්එර්ම්ඉන්ඇෂන්",
        "meaning": "අවසන් කිරීම",
        "example": "The report defines “termination” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “අවසන් කිරීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "deadline",
        "reading": "ඩ්ඊඩ්ල්ඉන්එ",
        "meaning": "කාලසීමාව",
        "example": "The authors use “deadline” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “කාලසීමාව” යන පදය භාවිත කරති."
      },
      {
        "word": "compliance",
        "reading": "ක්ඔම්ප්ල්ඉඇන්ක්එ",
        "meaning": "අනුකූලතාව",
        "example": "Understanding “compliance” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අනුකූලතාව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "liability",
        "reading": "ල්ඉඇබ්ඉල්ඉට්යි",
        "meaning": "වගකීම",
        "example": "The conclusion explains how “liability” applies in this context.",
        "translation": "නිගමනයේදී “වගකීම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Формални услови често користе конструкције „уколико“, „под условом да“ и „осим ако“. Пажљиво разликујте обавезу, дозволу и могућност: мора, може и смеју.",
    "examples": [
      {
        "text": "The agreement takes effect after it is signed.",
        "reading": "ත්එ ඇග්ර්ඊම්එන්ට් ට්ඇක්එස් එෆ්ෆ්එක්ට් ඇෆ්ට්එර් ඉට් ඉස් ස්ඉග්න්එඩ්.",
        "meaning": "අත්සන් කිරීමෙන් පසු ගිවිසුම බලාත්මක වේ."
      },
      {
        "text": "The exception applies only under the stated conditions.",
        "reading": "ත්එ එක්ස්ක්එප්ෂන් ඇප්ප්ල්ඉඑස් ඔන්ල්යි අන්ඩ්එර් ත්එ ස්ට්ඇට්එඩ් ක්ඔන්ඩ්ඉෂන්ස්.",
        "meaning": "සඳහන් කොන්දේසි යටතේ පමණක් ව්‍යතිරේකය අදාළ වේ."
      },
      {
        "text": "The parties are required to observe the deadline.",
        "reading": "ත්එ ප්ඇර්ට්ඉඑස් ඇර්එ ර්එක්වඉර්එඩ් ට්ඔ ඔබ්ස්එර්ව්එ ත්එ ඩ්ඊඩ්ල්ඉන්එ.",
        "meaning": "පාර්ශ්වයන් කාලසීමාව පිළිපැදීමට බැඳී සිටී."
      },
      {
        "text": "Liability is defined in a separate clause.",
        "reading": "ල්ඉඇබ්ඉල්ඉට්යි ඉස් ඩ්එෆ්ඉන්එඩ් ඉන් ඇ ස්එප්ඇර්ඇට්එ ක්ල්ඇඅස්එ.",
        "meaning": "වගකීම වෙනම වගන්තියකින් නිර්වචනය කර ඇත."
      }
    ],
    "dialogue": [
      {
        "text": "Who is responsible for delivery?",
        "meaning": "භාරදීම සඳහා වගකිව යුත්තේ කවුද?"
      },
      {
        "text": "The supplier, under the second clause.",
        "meaning": "දෙවන වගන්තිය අනුව සැපයුම්කරුයි."
      },
      {
        "text": "Can we change the deadline?",
        "meaning": "අපට අවසන් දිනය වෙනස් කළ හැකිද?"
      },
      {
        "text": "Only with written consent from both parties.",
        "meaning": "දෙපාර්ශ්වයේ ලිඛිත කැමැත්තෙන් පමණයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate meaning.",
      "audio": "The agreement takes effect after it is signed. The exception applies only under the stated conditions. The parties are required to observe the deadline.",
      "reading": "ත්එ ඇග්ර්ඊම්එන්ට් ට්ඇක්එස් එෆ්ෆ්එක්ට් ඇෆ්ට්එර් ඉට් ඉස් ස්ඉග්න්එඩ්. ත්එ එක්ස්ක්එප්ෂන් ඇප්ප්ල්ඉඑස් ඔන්ල්යි අන්ඩ්එර් ත්එ ස්ට්ඇට්එඩ් ක්ඔන්ඩ්ඉෂන්ස්. ත්එ ප්ඇර්ට්ඉඑස් ඇර්එ ර්එක්වඉර්එඩ් ට්ඔ ඔබ්ස්එර්ව්එ ත්එ ඩ්ඊඩ්ල්ඉන්එ.",
      "options": [
        "අත්සන් කිරීමෙන් පසු ගිවිසුම බලාත්මක වේ. සඳහන් කොන්දේසි යටතේ පමණක් ව්‍යතිරේකය අදාළ වේ.",
        "Every statement is completely certain.",
        "Neither answer is correct."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which term best describes the central idea?",
        "options": [
          "exception",
          "clause",
          "compliance"
        ],
        "answer": 1,
        "explanation": "The first term is a key concept in this lesson."
      },
      {
        "prompt": "Choose the relevant specialist term.",
        "options": [
          "obligation",
          "liability",
          "termination"
        ],
        "answer": 2,
        "explanation": "Check the vocabulary list for the precise meaning."
      },
      {
        "prompt": "What improves the clarity of an argument?",
        "options": [
          "A clear structure and evidence",
          "Vague claims",
          "Removing context"
        ],
        "answer": 0,
        "explanation": "A clear structure helps readers follow the argument."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Hide unknown facts",
          "State limitations precisely",
          "Make an absolute claim"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated openly and precisely."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l24",
    "unit": "C1 · Communication during a crisis",
    "title": "C1 · 24 · Communication during a crisis",
    "objective": "Communicate verified information calmly and responsibly during a crisis.",
    "vocabulary": [
      {
        "word": "statement",
        "reading": "ස්ට්ඇට්එම්එන්ට්",
        "meaning": "නිවේදනය",
        "example": "We will publish verified information as soon as it is available.",
        "translation": "තහවුරු කළ තොරතුරු ලැබුණු වහාම අපි ප්‍රකාශ කරන්නෙමු."
      },
      {
        "word": "verification",
        "reading": "ව්එර්ඉෆ්ඉක්ඇෂන්",
        "meaning": "තහවුරු කිරීම",
        "example": "At present, we cannot confirm the cause of the incident.",
        "translation": "දැනට සිදුවීමට හේතුව තහවුරු කළ නොහැක."
      },
      {
        "word": "rumour",
        "reading": "ර්අම්අවුර්",
        "meaning": "කටකතාව",
        "example": "The next update will be issued at noon.",
        "translation": "ඊළඟ යාවත්කාලීනය දහවල් නිකුත් කෙරේ."
      },
      {
        "word": "incident",
        "reading": "ඉන්ක්ඉඩ්එන්ට්",
        "meaning": "සිදුවීම",
        "example": "Transparency matters even when the facts are incomplete.",
        "translation": "කරුණු අසම්පූර්ණ වූ විට පවා විනිවිදභාවය වැදගත්ය."
      },
      {
        "word": "recovery",
        "reading": "ර්එක්ඔව්එර්යි",
        "meaning": "ප්‍රකෘති තත්ත්වයට පත්වීම",
        "example": "The report defines “recovery” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ප්‍රකෘති තත්ත්වයට පත්වීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "transparency",
        "reading": "ට්ර්ඇන්ස්ප්ඇර්එන්ක්යි",
        "meaning": "විනිවිදභාවය",
        "example": "The authors use “transparency” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “විනිවිදභාවය” යන පදය භාවිත කරති."
      },
      {
        "word": "update",
        "reading": "අප්ඩ්ඇට්එ",
        "meaning": "යාවත්කාලීන කිරීම",
        "example": "Understanding “update” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “යාවත්කාලීන කිරීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "responsibility",
        "reading": "ර්එස්ප්ඔන්ස්ඉබ්ඉල්ඉට්යි",
        "meaning": "බලය සහ වගකීම",
        "example": "The conclusion explains how “responsibility” applies in this context.",
        "translation": "නිගමනයේදී “බලය සහ වගකීම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Кризна порука треба да раздвоји потврђене чињенице, непознате околности и следеће кораке. Користите кратке реченице, активне глаголе и временске оквире; не обећавајте оно што није потврђено.",
    "examples": [
      {
        "text": "We will publish verified information as soon as it is available.",
        "reading": "ව්එ ව්ඉල්ල් ප්අබ්ල්ඉෂ් ව්එර්ඉෆ්ඉඑඩ් ඉන්ෆ්ඔර්ම්ඇෂන් ඇස් ස්උන් ඇස් ඉට් ඉස් ඇව්ඒල්ඇබ්ල්එ.",
        "meaning": "තහවුරු කළ තොරතුරු ලැබුණු වහාම අපි ප්‍රකාශ කරන්නෙමු."
      },
      {
        "text": "At present, we cannot confirm the cause of the incident.",
        "reading": "ඇට් ප්ර්එස්එන්ට්, ව්එ ක්ඇන්න්ඔට් ක්ඔන්ෆ්ඉර්ම් ත්එ ක්ඇඅස්එ ඔෆ් ත්එ ඉන්ක්ඉඩ්එන්ට්.",
        "meaning": "දැනට සිදුවීමට හේතුව තහවුරු කළ නොහැක."
      },
      {
        "text": "The next update will be issued at noon.",
        "reading": "ත්එ න්එක්ස්ට් අප්ඩ්ඇට්එ ව්ඉල්ල් බ්එ ඉස්ස්අඑඩ් ඇට් න්උන්.",
        "meaning": "ඊළඟ යාවත්කාලීනය දහවල් නිකුත් කෙරේ."
      },
      {
        "text": "Transparency matters even when the facts are incomplete.",
        "reading": "ට්ර්ඇන්ස්ප්ඇර්එන්ක්යි ම්ඇට්ට්එර්ස් එව්එන් ව්එන් ත්එ ෆ්ඇක්ට්ස් ඇර්එ ඉන්ක්ඔම්ප්ල්එට්එ.",
        "meaning": "කරුණු අසම්පූර්ණ වූ විට පවා විනිවිදභාවය වැදගත්ය."
      }
    ],
    "dialogue": [
      {
        "text": "Has the information been verified?",
        "meaning": "තොරතුර තහවුරු කර තිබේද?"
      },
      {
        "text": "We are waiting for official confirmation.",
        "meaning": "නිල තහවුරු කිරීම බලා සිටිනවා."
      },
      {
        "text": "What should we publish meanwhile?",
        "meaning": "ඒ අතරතුර අප ප්‍රකාශ කළ යුත්තේ කුමක්ද?"
      },
      {
        "text": "Known facts and the next update time.",
        "meaning": "දන්නා කරුණු සහ ඊළඟ යාවත්කාලීන වේලාව."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate meaning.",
      "audio": "We will publish verified information as soon as it is available. At present, we cannot confirm the cause of the incident. The next update will be issued at noon.",
      "reading": "ව්එ ව්ඉල්ල් ප්අබ්ල්ඉෂ් ව්එර්ඉෆ්ඉඑඩ් ඉන්ෆ්ඔර්ම්ඇෂන් ඇස් ස්උන් ඇස් ඉට් ඉස් ඇව්ඒල්ඇබ්ල්එ. ඇට් ප්ර්එස්එන්ට්, ව්එ ක්ඇන්න්ඔට් ක්ඔන්ෆ්ඉර්ම් ත්එ ක්ඇඅස්එ ඔෆ් ත්එ ඉන්ක්ඉඩ්එන්ට්. ත්එ න්එක්ස්ට් අප්ඩ්ඇට්එ ව්ඉල්ල් බ්එ ඉස්ස්අඑඩ් ඇට් න්උන්.",
      "options": [
        "Every statement is completely certain.",
        "තහවුරු කළ තොරතුරු ලැබුණු වහාම අපි ප්‍රකාශ කරන්නෙමු. දැනට සිදුවීමට හේතුව තහවුරු කළ නොහැක.",
        "Neither answer is correct."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which term best describes the central idea?",
        "options": [
          "incident",
          "statement",
          "update"
        ],
        "answer": 1,
        "explanation": "The first term is a key concept in this lesson."
      },
      {
        "prompt": "Choose the relevant specialist term.",
        "options": [
          "verification",
          "responsibility",
          "recovery"
        ],
        "answer": 2,
        "explanation": "Check the vocabulary list for the precise meaning."
      },
      {
        "prompt": "What improves the clarity of an argument?",
        "options": [
          "A clear structure and evidence",
          "Vague claims",
          "Removing context"
        ],
        "answer": 0,
        "explanation": "A clear structure helps readers follow the argument."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Hide unknown facts",
          "State limitations precisely",
          "Make an absolute claim"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated openly and precisely."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l25",
    "unit": "C1 · Innovation and change management",
    "title": "C1 · 25 · Innovation and change management",
    "objective": "Evaluate innovation and guide organisational change.",
    "vocabulary": [
      {
        "word": "innovation",
        "reading": "ඉන්න්ඔව්ඇෂන්",
        "meaning": "නවෝත්පාදනය",
        "example": "The pilot project showed that the solution is feasible.",
        "translation": "පරීක්ෂණ ව්‍යාපෘතියෙන් විසඳුම ක්‍රියාත්මක කළ හැකි බව පෙන්වීය."
      },
      {
        "word": "implementation",
        "reading": "ඉම්ප්ල්එම්එන්ට්ඇෂන්",
        "meaning": "හඳුන්වාදීම",
        "example": "Adopting the new system requires training.",
        "translation": "නව පද්ධතිය භාවිතයට ගැනීමට පුහුණුව අවශ්‍යය."
      },
      {
        "word": "adoption",
        "reading": "ඇඩ්ඔප්ෂන්",
        "meaning": "භාවිතයට ගැනීම",
        "example": "Resistance to change often stems from uncertainty.",
        "translation": "වෙනස්කම්වලට ඇති විරෝධය බොහෝවිට අනිශ්චිතතාවයෙන් ඇතිවේ."
      },
      {
        "word": "resistance",
        "reading": "ර්එස්ඉස්ට්ඇන්ක්එ",
        "meaning": "විරෝධය",
        "example": "Feedback helps improve the prototype.",
        "translation": "ප්‍රතිචාර මූලාකෘතිය වැඩිදියුණු කිරීමට උපකාරී වේ."
      },
      {
        "word": "prototype",
        "reading": "ප්ර්ඔට්ඔට්යිප්එ",
        "meaning": "මූලාකෘතිය",
        "example": "The report defines “prototype” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “මූලාකෘතිය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "scaling",
        "reading": "ස්ක්ඇල්ඉං",
        "meaning": "පුළුල් කිරීම",
        "example": "The authors use “scaling” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “පුළුල් කිරීම” යන පදය භාවිත කරති."
      },
      {
        "word": "feasibility",
        "reading": "ෆ්ඊස්ඉබ්ඉල්ඉට්යි",
        "meaning": "කළ හැකි බව",
        "example": "Understanding “feasibility” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “කළ හැකි බව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "feedback",
        "reading": "ෆ්ඊඩ්බ්ඇක්ක්",
        "meaning": "ප්‍රතිචාර",
        "example": "The conclusion explains how “feedback” applies in this context.",
        "translation": "නිගමනයේදී “ප්‍රතිචාර” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "За опис промене разликујте покретање, спровођење и усвајање. Конструкције „не толико X колико Y“ и „утолико што“ помажу у прецизном поређењу узрока и утицаја.",
    "examples": [
      {
        "text": "The pilot project showed that the solution is feasible.",
        "reading": "ත්එ ප්ඉල්ඔට් ප්ර්ඔජ්එක්ට් ෂ්ඔඑඩ් ත්ඇට් ත්එ ස්ඔල්අෂන් ඉස් ෆ්ඊස්ඉබ්ල්එ.",
        "meaning": "පරීක්ෂණ ව්‍යාපෘතියෙන් විසඳුම ක්‍රියාත්මක කළ හැකි බව පෙන්වීය."
      },
      {
        "text": "Adopting the new system requires training.",
        "reading": "ඇඩ්ඔප්ට්ඉං ත්එ න්එව් ස්යිස්ට්එම් ර්එක්වඉර්එස් ට්ර්ඒන්ඉං.",
        "meaning": "නව පද්ධතිය භාවිතයට ගැනීමට පුහුණුව අවශ්‍යය."
      },
      {
        "text": "Resistance to change often stems from uncertainty.",
        "reading": "ර්එස්ඉස්ට්ඇන්ක්එ ට්ඔ ච්ඇංඑ ඔෆ්ට්එන් ස්ට්එම්ස් ෆ්ර්ඔම් අන්ක්එර්ට්ඒන්ට්යි.",
        "meaning": "වෙනස්කම්වලට ඇති විරෝධය බොහෝවිට අනිශ්චිතතාවයෙන් ඇතිවේ."
      },
      {
        "text": "Feedback helps improve the prototype.",
        "reading": "ෆ්ඊඩ්බ්ඇක්ක් හ්එල්ප්ස් ඉම්ප්ර්ඔව්එ ත්එ ප්ර්ඔට්ඔට්යිප්එ.",
        "meaning": "ප්‍රතිචාර මූලාකෘතිය වැඩිදියුණු කිරීමට උපකාරී වේ."
      }
    ],
    "dialogue": [
      {
        "text": "Why are staff avoiding the new system?",
        "meaning": "සේවකයන් නව පද්ධතිය මඟහරින්නේ ඇයි?"
      },
      {
        "text": "The training did not reflect their tasks.",
        "meaning": "පුහුණුව ඔවුන්ගේ කාර්යයන්ට ගැළපුණේ නැහැ."
      },
      {
        "text": "How can we improve implementation?",
        "meaning": "ක්‍රියාත්මක කිරීම වැඩිදියුණු කරන්නේ කෙසේද?"
      },
      {
        "text": "Involve users in the pilot phase.",
        "meaning": "පරීක්ෂණ අදියරට පරිශීලකයන් එක්කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate meaning.",
      "audio": "The pilot project showed that the solution is feasible. Adopting the new system requires training. Resistance to change often stems from uncertainty.",
      "reading": "ත්එ ප්ඉල්ඔට් ප්ර්ඔජ්එක්ට් ෂ්ඔඑඩ් ත්ඇට් ත්එ ස්ඔල්අෂන් ඉස් ෆ්ඊස්ඉබ්ල්එ. ඇඩ්ඔප්ට්ඉං ත්එ න්එව් ස්යිස්ට්එම් ර්එක්වඉර්එස් ට්ර්ඒන්ඉං. ර්එස්ඉස්ට්ඇන්ක්එ ට්ඔ ච්ඇංඑ ඔෆ්ට්එන් ස්ට්එම්ස් ෆ්ර්ඔම් අන්ක්එර්ට්ඒන්ට්යි.",
      "options": [
        "Every statement is completely certain.",
        "Neither answer is correct.",
        "පරීක්ෂණ ව්‍යාපෘතියෙන් විසඳුම ක්‍රියාත්මක කළ හැකි බව පෙන්වීය. නව පද්ධතිය භාවිතයට ගැනීමට පුහුණුව අවශ්‍යය."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which term best describes the central idea?",
        "options": [
          "resistance",
          "innovation",
          "feasibility"
        ],
        "answer": 1,
        "explanation": "The first term is a key concept in this lesson."
      },
      {
        "prompt": "Choose the relevant specialist term.",
        "options": [
          "implementation",
          "feedback",
          "prototype"
        ],
        "answer": 2,
        "explanation": "Check the vocabulary list for the precise meaning."
      },
      {
        "prompt": "What improves the clarity of an argument?",
        "options": [
          "A clear structure and evidence",
          "Vague claims",
          "Removing context"
        ],
        "answer": 0,
        "explanation": "A clear structure helps readers follow the argument."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Hide unknown facts",
          "State limitations precisely",
          "Make an absolute claim"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated openly and precisely."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l26",
    "unit": "C1 · Sustainability and social impact",
    "title": "C1 · 26 · Sustainability and social impact",
    "objective": "Examine long-term sustainability and the social consequences of decisions.",
    "vocabulary": [
      {
        "word": "sustainability",
        "reading": "ස්අස්ට්ඒන්ඇබ්ඉල්ඉට්යි",
        "meaning": "තිරසාරභාවය",
        "example": "Sustainability requires responsible use of resources.",
        "translation": "තිරසාරභාවයට සම්පත් වගකීමෙන් භාවිත කිරීම අවශ්‍යය."
      },
      {
        "word": "impact",
        "reading": "ඉම්ප්ඇක්ට්",
        "meaning": "බලපෑම",
        "example": "Impact should be measured over a longer period.",
        "translation": "බලපෑම දිගු කාලයක් පුරා මැනිය යුතුය."
      },
      {
        "word": "resource",
        "reading": "ර්එස්අවුර්ක්එ",
        "meaning": "සම්පත",
        "example": "The programme benefited the local community.",
        "translation": "වැඩසටහන ප්‍රාදේශීය ප්‍රජාවට ප්‍රතිලාභ ලබා දුන්නේය."
      },
      {
        "word": "emission",
        "reading": "එම්ඉස්ෂන්",
        "meaning": "විමෝචනය",
        "example": "Emission indicators point to gradual improvement.",
        "translation": "විමෝචන දර්ශක ක්‍රමික දියුණුවක් පෙන්වයි."
      },
      {
        "word": "community",
        "reading": "ක්ඔම්ම්අන්ඉට්යි",
        "meaning": "ප්‍රජාව",
        "example": "The report defines “community” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ප්‍රජාව” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "equity",
        "reading": "එක්වඉට්යි",
        "meaning": "සාධාරණත්වය",
        "example": "The authors use “equity” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “සාධාරණත්වය” යන පදය භාවිත කරති."
      },
      {
        "word": "indicator",
        "reading": "ඉන්ඩ්ඉක්ඇට්ඔර්",
        "meaning": "දර්ශකය",
        "example": "Understanding “indicator” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “දර්ශකය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "long-term",
        "reading": "ල්ඔං-ට්එර්ම්",
        "meaning": "දිගුකාලීන",
        "example": "The conclusion explains how “long-term” applies in this context.",
        "translation": "නිගමනයේදී “දිගුකාලීන” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Када говорите о утицају, наведите мерило, временски период и заинтересоване групе. Разликујте корелацију од узрочности и избегавајте опште тврдње без мерљивих показатеља.",
    "examples": [
      {
        "text": "Sustainability requires responsible use of resources.",
        "reading": "ස්අස්ට්ඒන්ඇබ්ඉල්ඉට්යි ර්එක්වඉර්එස් ර්එස්ප්ඔන්ස්ඉබ්ල්එ අස්එ ඔෆ් ර්එස්අවුර්ක්එස්.",
        "meaning": "තිරසාරභාවයට සම්පත් වගකීමෙන් භාවිත කිරීම අවශ්‍යය."
      },
      {
        "text": "Impact should be measured over a longer period.",
        "reading": "ඉම්ප්ඇක්ට් ෂ්අවුල්ඩ් බ්එ ම්ඊස්අර්එඩ් ඔව්එර් ඇ ල්ඔංඑර් ප්එර්ඉඔඩ්.",
        "meaning": "බලපෑම දිගු කාලයක් පුරා මැනිය යුතුය."
      },
      {
        "text": "The programme benefited the local community.",
        "reading": "ත්එ ප්ර්ඔග්ර්ඇම්ම්එ බ්එන්එෆ්ඉට්එඩ් ත්එ ල්ඔක්ඇල් ක්ඔම්ම්අන්ඉට්යි.",
        "meaning": "වැඩසටහන ප්‍රාදේශීය ප්‍රජාවට ප්‍රතිලාභ ලබා දුන්නේය."
      },
      {
        "text": "Emission indicators point to gradual improvement.",
        "reading": "එම්ඉස්ෂන් ඉන්ඩ්ඉක්ඇට්ඔර්ස් ප්ඔඉන්ට් ට්ඔ ග්ර්ඇඩ්අඇල් ඉම්ප්ර්ඔව්එම්එන්ට්.",
        "meaning": "විමෝචන දර්ශක ක්‍රමික දියුණුවක් පෙන්වයි."
      }
    ],
    "dialogue": [
      {
        "text": "What is the main environmental impact?",
        "meaning": "ප්‍රධාන පාරිසරික බලපෑම කුමක්ද?"
      },
      {
        "text": "The project reduces waste and consumption.",
        "meaning": "ව්‍යාපෘතිය අපද්‍රව්‍ය සහ පරිභෝජනය අඩු කරනවා."
      },
      {
        "text": "How do we measure sustainability?",
        "meaning": "තිරසාරභාවය මනින්නේ කෙසේද?"
      },
      {
        "text": "Track resources and long-term outcomes.",
        "meaning": "සම්පත් සහ දිගුකාලීන ප්‍රතිඵල නිරීක්ෂණය කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate meaning.",
      "audio": "Sustainability requires responsible use of resources. Impact should be measured over a longer period. The programme benefited the local community.",
      "reading": "ස්අස්ට්ඒන්ඇබ්ඉල්ඉට්යි ර්එක්වඉර්එස් ර්එස්ප්ඔන්ස්ඉබ්ල්එ අස්එ ඔෆ් ර්එස්අවුර්ක්එස්. ඉම්ප්ඇක්ට් ෂ්අවුල්ඩ් බ්එ ම්ඊස්අර්එඩ් ඔව්එර් ඇ ල්ඔංඑර් ප්එර්ඉඔඩ්. ත්එ ප්ර්ඔග්ර්ඇම්ම්එ බ්එන්එෆ්ඉට්එඩ් ත්එ ල්ඔක්ඇල් ක්ඔම්ම්අන්ඉට්යි.",
      "options": [
        "තිරසාරභාවයට සම්පත් වගකීමෙන් භාවිත කිරීම අවශ්‍යය. බලපෑම දිගු කාලයක් පුරා මැනිය යුතුය.",
        "Every statement is completely certain.",
        "Neither answer is correct."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which term best describes the central idea?",
        "options": [
          "emission",
          "sustainability",
          "indicator"
        ],
        "answer": 1,
        "explanation": "The first term is a key concept in this lesson."
      },
      {
        "prompt": "Choose the relevant specialist term.",
        "options": [
          "impact",
          "long-term",
          "community"
        ],
        "answer": 2,
        "explanation": "Check the vocabulary list for the precise meaning."
      },
      {
        "prompt": "What improves the clarity of an argument?",
        "options": [
          "A clear structure and evidence",
          "Vague claims",
          "Removing context"
        ],
        "answer": 0,
        "explanation": "A clear structure helps readers follow the argument."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Hide unknown facts",
          "State limitations precisely",
          "Make an absolute claim"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated openly and precisely."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l27",
    "unit": "C1 · Critical reading and literary interpretation",
    "title": "C1 · 27 · Critical reading and literary interpretation",
    "objective": "Interpret perspective, symbolism and the unreliable narrator.",
    "vocabulary": [
      {
        "word": "narrator",
        "reading": "න්ඇර්ර්ඇට්ඔර්",
        "meaning": "කථකයා",
        "example": "The unreliable narrator shifts the reader's perspective.",
        "translation": "විශ්වාස කළ නොහැකි කථකයා පාඨකයාගේ දෘෂ්ටිකෝණය වෙනස් කරයි."
      },
      {
        "word": "perspective",
        "reading": "ප්එර්ස්ප්එක්ට්ඉව්එ",
        "meaning": "දෘෂ්ටිකෝණය",
        "example": "The symbolism develops through a recurring motif.",
        "translation": "නැවත නැවත මතුවන තේමාවක් හරහා සංකේතවාදය වර්ධනය වේ."
      },
      {
        "word": "symbolism",
        "reading": "ස්යිම්බ්ඔල්ඉස්ම්",
        "meaning": "සංකේතවාදය",
        "example": "This detail can be read as foreshadowing the conflict.",
        "translation": "මෙම විස්තරය ගැටුම පිළිබඳ පූර්ව ඉඟියක් ලෙස කියවිය හැක."
      },
      {
        "word": "foreshadowing",
        "reading": "ෆ්ඔර්එෂ්ඇඩ්ඔඉං",
        "meaning": "පූර්ව ඉඟිය",
        "example": "An interpretation should be supported by textual evidence.",
        "translation": "අර්ථකථනය පාඨමය සාක්ෂිවලින් තහවුරු කළ යුතුය."
      },
      {
        "word": "ambiguity",
        "reading": "ඇම්බ්ඉග්අඉට්යි",
        "meaning": "ද්විත්ව අර්ථය",
        "example": "The report defines “ambiguity” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ද්විත්ව අර්ථය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "motif",
        "reading": "ම්ඔට්ඉෆ්",
        "meaning": "පුනරාවර්තන තේමාව",
        "example": "The authors use “motif” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “පුනරාවර්තන තේමාව” යන පදය භාවිත කරති."
      },
      {
        "word": "interpretation",
        "reading": "ඉන්ට්එර්ප්ර්එට්ඇෂන්",
        "meaning": "අර්ථකථනය",
        "example": "Understanding “interpretation” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අර්ථකථනය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "allusion",
        "reading": "ඇල්ල්අෂන්",
        "meaning": "සෘජු නොවන සඳහන",
        "example": "The conclusion explains how “allusion” applies in this context.",
        "translation": "නිගමනයේදී “සෘජු නොවන සඳහන” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Књижевно тумачење треба да разликује текстуални доказ од личног утиска. Формулације „може се читати као“, „наговештава“ и „приповедач прећуткује“ представљају аргументовану, а не апсолутну интерпретацију.",
    "examples": [
      {
        "text": "The unreliable narrator shifts the reader's perspective.",
        "reading": "ත්එ අන්ර්එල්ඉඇබ්ල්එ න්ඇර්ර්ඇට්ඔර් ෂ්ඉෆ්ට්ස් ත්එ ර්ඊඩ්එර්'ස් ප්එර්ස්ප්එක්ට්ඉව්එ.",
        "meaning": "විශ්වාස කළ නොහැකි කථකයා පාඨකයාගේ දෘෂ්ටිකෝණය වෙනස් කරයි."
      },
      {
        "text": "The symbolism develops through a recurring motif.",
        "reading": "ත්එ ස්යිම්බ්ඔල්ඉස්ම් ඩ්එව්එල්ඔප්ස් ත්ර්ඔෆ් ඇ ර්එක්අර්ර්ඉං ම්ඔට්ඉෆ්.",
        "meaning": "නැවත නැවත මතුවන තේමාවක් හරහා සංකේතවාදය වර්ධනය වේ."
      },
      {
        "text": "This detail can be read as foreshadowing the conflict.",
        "reading": "ත්ඉස් ඩ්එට්ඒල් ක්ඇන් බ්එ ර්ඊඩ් ඇස් ෆ්ඔර්එෂ්ඇඩ්ඔඉං ත්එ ක්ඔන්ෆ්ල්ඉක්ට්.",
        "meaning": "මෙම විස්තරය ගැටුම පිළිබඳ පූර්ව ඉඟියක් ලෙස කියවිය හැක."
      },
      {
        "text": "An interpretation should be supported by textual evidence.",
        "reading": "ඇන් ඉන්ට්එර්ප්ර්එට්ඇෂන් ෂ්අවුල්ඩ් බ්එ ස්අප්ප්ඔර්ට්එඩ් බ්යි ට්එක්ස්ට්අඇල් එව්ඉඩ්එන්ක්එ.",
        "meaning": "අර්ථකථනය පාඨමය සාක්ෂිවලින් තහවුරු කළ යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Why does the narrator seem unreliable?",
        "meaning": "කථකයා විශ්වාස කළ නොහැකි බව පෙනෙන්නේ ඇයි?"
      },
      {
        "text": "The account differs from the others.",
        "meaning": "ඔහුගේ විස්තරය අනෙක් ඒවාට වෙනස්."
      },
      {
        "text": "What does the symbol mean at the end?",
        "meaning": "අවසානයේ සංකේතයෙන් අදහස් වන්නේ කුමක්ද?"
      },
      {
        "text": "It may foreshadow the character’s change.",
        "meaning": "එය චරිතයේ වෙනසක් ඉඟි කරනවා විය හැකියි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate meaning.",
      "audio": "The unreliable narrator shifts the reader's perspective. The symbolism develops through a recurring motif. This detail can be read as foreshadowing the conflict.",
      "reading": "ත්එ අන්ර්එල්ඉඇබ්ල්එ න්ඇර්ර්ඇට්ඔර් ෂ්ඉෆ්ට්ස් ත්එ ර්ඊඩ්එර්'ස් ප්එර්ස්ප්එක්ට්ඉව්එ. ත්එ ස්යිම්බ්ඔල්ඉස්ම් ඩ්එව්එල්ඔප්ස් ත්ර්ඔෆ් ඇ ර්එක්අර්ර්ඉං ම්ඔට්ඉෆ්. ත්ඉස් ඩ්එට්ඒල් ක්ඇන් බ්එ ර්ඊඩ් ඇස් ෆ්ඔර්එෂ්ඇඩ්ඔඉං ත්එ ක්ඔන්ෆ්ල්ඉක්ට්.",
      "options": [
        "Every statement is completely certain.",
        "විශ්වාස කළ නොහැකි කථකයා පාඨකයාගේ දෘෂ්ටිකෝණය වෙනස් කරයි. නැවත නැවත මතුවන තේමාවක් හරහා සංකේතවාදය වර්ධනය වේ.",
        "Neither answer is correct."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which term best describes the central idea?",
        "options": [
          "foreshadowing",
          "narrator",
          "interpretation"
        ],
        "answer": 1,
        "explanation": "The first term is a key concept in this lesson."
      },
      {
        "prompt": "Choose the relevant specialist term.",
        "options": [
          "perspective",
          "allusion",
          "ambiguity"
        ],
        "answer": 2,
        "explanation": "Check the vocabulary list for the precise meaning."
      },
      {
        "prompt": "What improves the clarity of an argument?",
        "options": [
          "A clear structure and evidence",
          "Vague claims",
          "Removing context"
        ],
        "answer": 0,
        "explanation": "A clear structure helps readers follow the argument."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Hide unknown facts",
          "State limitations precisely",
          "Make an absolute claim"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated openly and precisely."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l28",
    "unit": "C1 · Media framing and bias",
    "title": "C1 · 28 · Media framing and bias",
    "objective": "Recognise framing choices, bias and headline language.",
    "vocabulary": [
      {
        "word": "framing",
        "reading": "ෆ්ර්ඇම්ඉං",
        "meaning": "රාමුව / ඉදිරිපත් කිරීමේ කෝණය",
        "example": "The headline emphasises conflict rather than agreement.",
        "translation": "සිරස්තලය එකඟතාවට වඩා ගැටුම අවධාරණය කරයි."
      },
      {
        "word": "bias",
        "reading": "බ්ඉඇස්",
        "meaning": "පක්ෂපාතීත්වය",
        "example": "Missing context can change the meaning of a statement.",
        "translation": "අතුරුදහන් සන්දර්භය ප්‍රකාශයක අර්ථය වෙනස් කළ හැක."
      },
      {
        "word": "headline",
        "reading": "හ්ඊඩ්ල්ඉන්එ",
        "meaning": "සිරස්තලය",
        "example": "Fact-checking revealed an inaccurate figure.",
        "translation": "කරුණු පරීක්ෂාවෙන් වැරදි දත්තයක් හෙළි විය."
      },
      {
        "word": "source",
        "reading": "ස්අවුර්ක්එ",
        "meaning": "මූලාශ්‍රය",
        "example": "Several independent sources should be compared.",
        "translation": "ස්වාධීන මූලාශ්‍ර කිහිපයක් සසඳා බැලිය යුතුය."
      },
      {
        "word": "omission",
        "reading": "ඔම්ඉස්ෂන්",
        "meaning": "අත්හැරීම",
        "example": "The report defines “omission” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “අත්හැරීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "fact-checking",
        "reading": "ෆ්ඇක්ට්-ච්එක්ක්ඉං",
        "meaning": "කරුණු පරීක්ෂාව",
        "example": "The authors use “fact-checking” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “කරුණු පරීක්ෂාව” යන පදය භාවිත කරති."
      },
      {
        "word": "tone",
        "reading": "ට්ඔන්එ",
        "meaning": "ස්වරය",
        "example": "Understanding “tone” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “ස්වරය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "context",
        "reading": "ක්ඔන්ට්එක්ස්ට්",
        "meaning": "සන්දර්භය",
        "example": "The conclusion explains how “context” applies in this context.",
        "translation": "නිගමනයේදී “සන්දර්භය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Медијски оквир утиче на то шта публика сматра важним. Упоредите наслов, избор извора, изостављене чињенице и тон. Разликујте чињеничну грешку од пристрасног избора нагласка.",
    "examples": [
      {
        "text": "The headline emphasises conflict rather than agreement.",
        "reading": "ත්එ හ්ඊඩ්ල්ඉන්එ එම්ෆ්ඇස්ඉස්එස් ක්ඔන්ෆ්ල්ඉක්ට් ර්ඇත්එර් ත්ඇන් ඇග්ර්ඊම්එන්ට්.",
        "meaning": "සිරස්තලය එකඟතාවට වඩා ගැටුම අවධාරණය කරයි."
      },
      {
        "text": "Missing context can change the meaning of a statement.",
        "reading": "ම්ඉස්ස්ඉං ක්ඔන්ට්එක්ස්ට් ක්ඇන් ච්ඇංඑ ත්එ ම්ඊන්ඉං ඔෆ් ඇ ස්ට්ඇට්එම්එන්ට්.",
        "meaning": "අතුරුදහන් සන්දර්භය ප්‍රකාශයක අර්ථය වෙනස් කළ හැක."
      },
      {
        "text": "Fact-checking revealed an inaccurate figure.",
        "reading": "ෆ්ඇක්ට්-ච්එක්ක්ඉං ර්එව්ඊල්එඩ් ඇන් ඉන්ඇක්ක්අර්ඇට්එ ෆ්ඉග්අර්එ.",
        "meaning": "කරුණු පරීක්ෂාවෙන් වැරදි දත්තයක් හෙළි විය."
      },
      {
        "text": "Several independent sources should be compared.",
        "reading": "ස්එව්එර්ඇල් ඉන්ඩ්එප්එන්ඩ්එන්ට් ස්අවුර්ක්එස් ෂ්අවුල්ඩ් බ්එ ක්ඔම්ප්ඇර්එඩ්.",
        "meaning": "ස්වාධීන මූලාශ්‍ර කිහිපයක් සසඳා බැලිය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Why does the headline highlight one detail?",
        "meaning": "ශීර්ෂය එක් විස්තරයක් පමණක් ඉස්මතු කරන්නේ ඇයි?"
      },
      {
        "text": "That framing shapes the reader’s impression.",
        "meaning": "එම ඉදිරිපත් කිරීම පාඨකයාගේ හැඟීමට බලපානවා."
      },
      {
        "text": "Does the article show the other side?",
        "meaning": "ලිපිය අනෙක් පැත්තත් පෙන්වනවාද?"
      },
      {
        "text": "It mentions it only in the final paragraph.",
        "meaning": "එය සඳහන් කරන්නේ අවසාන ඡේදයේ පමණයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate meaning.",
      "audio": "The headline emphasises conflict rather than agreement. Missing context can change the meaning of a statement. Fact-checking revealed an inaccurate figure.",
      "reading": "ත්එ හ්ඊඩ්ල්ඉන්එ එම්ෆ්ඇස්ඉස්එස් ක්ඔන්ෆ්ල්ඉක්ට් ර්ඇත්එර් ත්ඇන් ඇග්ර්ඊම්එන්ට්. ම්ඉස්ස්ඉං ක්ඔන්ට්එක්ස්ට් ක්ඇන් ච්ඇංඑ ත්එ ම්ඊන්ඉං ඔෆ් ඇ ස්ට්ඇට්එම්එන්ට්. ෆ්ඇක්ට්-ච්එක්ක්ඉං ර්එව්ඊල්එඩ් ඇන් ඉන්ඇක්ක්අර්ඇට්එ ෆ්ඉග්අර්එ.",
      "options": [
        "Every statement is completely certain.",
        "Neither answer is correct.",
        "සිරස්තලය එකඟතාවට වඩා ගැටුම අවධාරණය කරයි. අතුරුදහන් සන්දර්භය ප්‍රකාශයක අර්ථය වෙනස් කළ හැක."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which term best describes the central idea?",
        "options": [
          "source",
          "framing",
          "tone"
        ],
        "answer": 1,
        "explanation": "The first term is a key concept in this lesson."
      },
      {
        "prompt": "Choose the relevant specialist term.",
        "options": [
          "bias",
          "context",
          "omission"
        ],
        "answer": 2,
        "explanation": "Check the vocabulary list for the precise meaning."
      },
      {
        "prompt": "What improves the clarity of an argument?",
        "options": [
          "A clear structure and evidence",
          "Vague claims",
          "Removing context"
        ],
        "answer": 0,
        "explanation": "A clear structure helps readers follow the argument."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Hide unknown facts",
          "State limitations precisely",
          "Make an absolute claim"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated openly and precisely."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l29",
    "unit": "C1 · Advanced conditionals and hedging",
    "title": "C1 · 29 · Advanced conditionals and hedging",
    "objective": "Express complex conditions, assumptions and degrees of certainty.",
    "vocabulary": [
      {
        "word": "assumption",
        "reading": "ඇස්ස්අම්ප්ෂන්",
        "meaning": "උපකල්පනය",
        "example": "Had we acted earlier, the consequences would have been less severe.",
        "translation": "අපි කලින් ක්‍රියා කළා නම්, ප්‍රතිවිපාක අඩු විය හැකිව තිබුණි."
      },
      {
        "word": "likelihood",
        "reading": "ල්ඉක්එල්ඉහ්උඩ්",
        "meaning": "සම්භාවිතාව",
        "example": "If the assumption is confirmed, the plan will be revised.",
        "translation": "උපකල්පනය තහවුරු වුවහොත් සැලැස්ම සංශෝධනය කෙරේ."
      },
      {
        "word": "conditional",
        "reading": "ක්ඔන්ඩ්ඉෂන්ඇල්",
        "meaning": "කොන්දේසි සහිත",
        "example": "The possibility of additional costs cannot be ruled out.",
        "translation": "අමතර වියදම් ඇතිවීමේ හැකියාව බැහැර කළ නොහැක."
      },
      {
        "word": "hypothetical",
        "reading": "හ්යිප්ඔත්එට්ඉක්ඇල්",
        "meaning": "කල්පිත",
        "example": "The conclusion holds provided that the data are accurate.",
        "translation": "දත්ත නිවැරදි නම් පමණක් නිගමනය වලංගු වේ."
      },
      {
        "word": "qualification",
        "reading": "ක්වඇල්ඉෆ්ඉක්ඇෂන්",
        "meaning": "සීමා දැක්වීම",
        "example": "The report defines “qualification” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “සීමා දැක්වීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "certainty",
        "reading": "ක්එර්ට්ඒන්ට්යි",
        "meaning": "නිශ්චිතභාවය",
        "example": "The authors use “certainty” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “නිශ්චිතභාවය” යන පදය භාවිත කරති."
      },
      {
        "word": "consequence",
        "reading": "ක්ඔන්ස්එක්වඑන්ක්එ",
        "meaning": "ප්‍රතිවිපාකය",
        "example": "Understanding “consequence” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “ප්‍රතිවිපාකය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "counterfactual",
        "reading": "ක්අවුන්ට්එර්ෆ්ඇක්ට්අඇල්",
        "meaning": "විකල්ප අතීත තත්ත්වයක්",
        "example": "The conclusion explains how “counterfactual” applies in this context.",
        "translation": "නිගමනයේදී “විකල්ප අතීත තත්ත්වයක්” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Ограђивање тврдње прецизира степен сигурности: „вероватно“, „под условом да“, „уколико се покаже“ и „не може се искључити“. Условне реченице могу описивати стварне, хипотетичке или контрафактичке ситуације.",
    "examples": [
      {
        "text": "Had we acted earlier, the consequences would have been less severe.",
        "reading": "හ්ඇඩ් ව්එ ඇක්ට්එඩ් ඊර්ල්ඉඑර්, ත්එ ක්ඔන්ස්එක්වඑන්ක්එස් ව්අවුල්ඩ් හ්ඇව්එ බ්ඊන් ල්එස්ස් ස්එව්එර්එ.",
        "meaning": "අපි කලින් ක්‍රියා කළා නම්, ප්‍රතිවිපාක අඩු විය හැකිව තිබුණි."
      },
      {
        "text": "If the assumption is confirmed, the plan will be revised.",
        "reading": "ඉෆ් ත්එ ඇස්ස්අම්ප්ෂන් ඉස් ක්ඔන්ෆ්ඉර්ම්එඩ්, ත්එ ප්ල්ඇන් ව්ඉල්ල් බ්එ ර්එව්ඉස්එඩ්.",
        "meaning": "උපකල්පනය තහවුරු වුවහොත් සැලැස්ම සංශෝධනය කෙරේ."
      },
      {
        "text": "The possibility of additional costs cannot be ruled out.",
        "reading": "ත්එ ප්ඔස්ස්ඉබ්ඉල්ඉට්යි ඔෆ් ඇඩ්ඩ්ඉෂන්ඇල් ක්ඔස්ට්ස් ක්ඇන්න්ඔට් බ්එ ර්අල්එඩ් අවුට්.",
        "meaning": "අමතර වියදම් ඇතිවීමේ හැකියාව බැහැර කළ නොහැක."
      },
      {
        "text": "The conclusion holds provided that the data are accurate.",
        "reading": "ත්එ ක්ඔන්ක්ල්අෂන් හ්ඔල්ඩ්ස් ප්ර්ඔව්ඉඩ්එඩ් ත්ඇට් ත්එ ඩ්ඇට්ඇ ඇර්එ ඇක්ක්අර්ඇට්එ.",
        "meaning": "දත්ත නිවැරදි නම් පමණක් නිගමනය වලංගු වේ."
      }
    ],
    "dialogue": [
      {
        "text": "Is the forecast completely certain?",
        "meaning": "පුරෝකථනය සම්පූර්ණයෙන් නිශ්චිතද?"
      },
      {
        "text": "It holds if the current trend continues.",
        "meaning": "දැනට ඇති ප්‍රවණතාව පැවතුණොත් එය වලංගුයි."
      },
      {
        "text": "What if costs rise?",
        "meaning": "වියදම් වැඩි වුවහොත්?"
      },
      {
        "text": "Then we must adjust the estimate.",
        "meaning": "එවිට ඇස්තමේන්තුව සකස් කළ යුතුයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate meaning.",
      "audio": "Had we acted earlier, the consequences would have been less severe. If the assumption is confirmed, the plan will be revised. The possibility of additional costs cannot be ruled out.",
      "reading": "හ්ඇඩ් ව්එ ඇක්ට්එඩ් ඊර්ල්ඉඑර්, ත්එ ක්ඔන්ස්එක්වඑන්ක්එස් ව්අවුල්ඩ් හ්ඇව්එ බ්ඊන් ල්එස්ස් ස්එව්එර්එ. ඉෆ් ත්එ ඇස්ස්අම්ප්ෂන් ඉස් ක්ඔන්ෆ්ඉර්ම්එඩ්, ත්එ ප්ල්ඇන් ව්ඉල්ල් බ්එ ර්එව්ඉස්එඩ්. ත්එ ප්ඔස්ස්ඉබ්ඉල්ඉට්යි ඔෆ් ඇඩ්ඩ්ඉෂන්ඇල් ක්ඔස්ට්ස් ක්ඇන්න්ඔට් බ්එ ර්අල්එඩ් අවුට්.",
      "options": [
        "අපි කලින් ක්‍රියා කළා නම්, ප්‍රතිවිපාක අඩු විය හැකිව තිබුණි. උපකල්පනය තහවුරු වුවහොත් සැලැස්ම සංශෝධනය කෙරේ.",
        "Every statement is completely certain.",
        "Neither answer is correct."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which term best describes the central idea?",
        "options": [
          "hypothetical",
          "assumption",
          "consequence"
        ],
        "answer": 1,
        "explanation": "The first term is a key concept in this lesson."
      },
      {
        "prompt": "Choose the relevant specialist term.",
        "options": [
          "likelihood",
          "counterfactual",
          "qualification"
        ],
        "answer": 2,
        "explanation": "Check the vocabulary list for the precise meaning."
      },
      {
        "prompt": "What improves the clarity of an argument?",
        "options": [
          "A clear structure and evidence",
          "Vague claims",
          "Removing context"
        ],
        "answer": 0,
        "explanation": "A clear structure helps readers follow the argument."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Hide unknown facts",
          "State limitations precisely",
          "Make an absolute claim"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated openly and precisely."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l30",
    "unit": "C1 · Editing complex texts and precision",
    "title": "C1 · 30 · Editing complex texts and precision",
    "objective": "Edit complex texts for clarity, accuracy and consistency.",
    "vocabulary": [
      {
        "word": "precision",
        "reading": "ප්ර්එක්ඉෂන්",
        "meaning": "නිරවද්‍යතාව",
        "example": "This paragraph should be rephrased for clarity.",
        "translation": "පැහැදිලිභාවය සඳහා මෙම ඡේදය නැවත සකස් කළ යුතුය."
      },
      {
        "word": "ambiguous",
        "reading": "ඇම්බ්ඉග්අඅවුස්",
        "meaning": "අපැහැදිලි / දෙඅර්ථ",
        "example": "Inconsistent terminology confuses the reader.",
        "translation": "අනුකූල නොවන පාරිභාෂික වචන පාඨකයා ව්‍යාකූල කරයි."
      },
      {
        "word": "consistent",
        "reading": "ක්ඔන්ස්ඉස්ට්එන්ට්",
        "meaning": "අනුකූල",
        "example": "Remove redundant repetition, but preserve the nuance.",
        "translation": "අනවශ්‍ය පුනරාවර්තන ඉවත් කළත් අර්ථ සූක්ෂ්මතාව රැකගන්න."
      },
      {
        "word": "redundant",
        "reading": "ර්එඩ්අන්ඩ්ඇන්ට්",
        "meaning": "අනවශ්‍ය නැවතීම",
        "example": "Proofreading covers grammar and punctuation.",
        "translation": "භාෂා නිවැරදි කිරීමේදී ව්‍යාකරණය සහ විරාම ලකුණු පරීක්ෂා කෙරේ."
      },
      {
        "word": "rephrase",
        "reading": "ර්එෆ්ර්ඇස්එ",
        "meaning": "නැවත සකස් කිරීම",
        "example": "The report defines “rephrase” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “නැවත සකස් කිරීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "reference",
        "reading": "ර්එෆ්එර්එන්ක්එ",
        "meaning": "යොමුව",
        "example": "The authors use “reference” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “යොමුව” යන පදය භාවිත කරති."
      },
      {
        "word": "conciseness",
        "reading": "ක්ඔන්ක්ඉස්එන්එස්ස්",
        "meaning": "සංක්ෂිප්තභාවය",
        "example": "Understanding “conciseness” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “සංක්ෂිප්තභාවය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "proofreading",
        "reading": "ප්ර්උෆ්ර්ඊඩ්ඉං",
        "meaning": "භාෂා නිවැරදි කිරීම",
        "example": "The conclusion explains how “proofreading” applies in this context.",
        "translation": "නිගමනයේදී “භාෂා නිවැරදි කිරීම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "При уређивању проверите структуру пасуса, референце заменица, доследност термина и сувишна понављања. Сложену реченицу поделите када однос међу идејама постане нејасан; сажетост не сме уклонити важну нијансу.",
    "examples": [
      {
        "text": "This paragraph should be rephrased for clarity.",
        "reading": "ත්ඉස් ප්ඇර්ඇග්ර්ඇෆ් ෂ්අවුල්ඩ් බ්එ ර්එෆ්ර්ඇස්එඩ් ෆ්ඔර් ක්ල්ඇර්ඉට්යි.",
        "meaning": "පැහැදිලිභාවය සඳහා මෙම ඡේදය නැවත සකස් කළ යුතුය."
      },
      {
        "text": "Inconsistent terminology confuses the reader.",
        "reading": "ඉන්ක්ඔන්ස්ඉස්ට්එන්ට් ට්එර්ම්ඉන්ඔල්ඔග්යි ක්ඔන්ෆ්අස්එස් ත්එ ර්ඊඩ්එර්.",
        "meaning": "අනුකූල නොවන පාරිභාෂික වචන පාඨකයා ව්‍යාකූල කරයි."
      },
      {
        "text": "Remove redundant repetition, but preserve the nuance.",
        "reading": "ර්එම්ඔව්එ ර්එඩ්අන්ඩ්ඇන්ට් ර්එප්එට්ඉෂන්, බ්අට් ප්ර්එස්එර්ව්එ ත්එ න්අඇන්ක්එ.",
        "meaning": "අනවශ්‍ය පුනරාවර්තන ඉවත් කළත් අර්ථ සූක්ෂ්මතාව රැකගන්න."
      },
      {
        "text": "Proofreading covers grammar and punctuation.",
        "reading": "ප්ර්උෆ්ර්ඊඩ්ඉං ක්ඔව්එර්ස් ග්ර්ඇම්ම්ඇර් ඇන්ඩ් ප්අන්ක්ට්අඇෂන්.",
        "meaning": "භාෂා නිවැරදි කිරීමේදී ව්‍යාකරණය සහ විරාම ලකුණු පරීක්ෂා කෙරේ."
      }
    ],
    "dialogue": [
      {
        "text": "This paragraph has two possible meanings.",
        "meaning": "මෙම ඡේදයට අර්ථ දෙකක් තිබිය හැකියි."
      },
      {
        "text": "We should clarify what the pronoun refers to.",
        "meaning": "සර්වනාමය යොමු වන්නේ කුමකටදැයි පැහැදිලි කළ යුතුයි."
      },
      {
        "text": "Is the term consistent throughout the text?",
        "meaning": "ලේඛනය පුරාම පදය එකසේ භාවිතා කර තිබේද?"
      },
      {
        "text": "I will check every section and standardise it.",
        "meaning": "සෑම කොටසක්ම පරීක්ෂා කර එය සම්මත කරන්නම්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate meaning.",
      "audio": "This paragraph should be rephrased for clarity. Inconsistent terminology confuses the reader. Remove redundant repetition, but preserve the nuance.",
      "reading": "ත්ඉස් ප්ඇර්ඇග්ර්ඇෆ් ෂ්අවුල්ඩ් බ්එ ර්එෆ්ර්ඇස්එඩ් ෆ්ඔර් ක්ල්ඇර්ඉට්යි. ඉන්ක්ඔන්ස්ඉස්ට්එන්ට් ට්එර්ම්ඉන්ඔල්ඔග්යි ක්ඔන්ෆ්අස්එස් ත්එ ර්ඊඩ්එර්. ර්එම්ඔව්එ ර්එඩ්අන්ඩ්ඇන්ට් ර්එප්එට්ඉෂන්, බ්අට් ප්ර්එස්එර්ව්එ ත්එ න්අඇන්ක්එ.",
      "options": [
        "Every statement is completely certain.",
        "පැහැදිලිභාවය සඳහා මෙම ඡේදය නැවත සකස් කළ යුතුය. අනුකූල නොවන පාරිභාෂික වචන පාඨකයා ව්‍යාකූල කරයි.",
        "Neither answer is correct."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which term best describes the central idea?",
        "options": [
          "redundant",
          "precision",
          "conciseness"
        ],
        "answer": 1,
        "explanation": "The first term is a key concept in this lesson."
      },
      {
        "prompt": "Choose the relevant specialist term.",
        "options": [
          "ambiguous",
          "proofreading",
          "rephrase"
        ],
        "answer": 2,
        "explanation": "Check the vocabulary list for the precise meaning."
      },
      {
        "prompt": "What improves the clarity of an argument?",
        "options": [
          "A clear structure and evidence",
          "Vague claims",
          "Removing context"
        ],
        "answer": 0,
        "explanation": "A clear structure helps readers follow the argument."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Hide unknown facts",
          "State limitations precisely",
          "Make an absolute claim"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated openly and precisely."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l31",
    "unit": "C1 · Diplomacy and tactful communication",
    "title": "C1 · 31 · Diplomacy and tactful communication",
    "objective": "Express disagreement respectfully by using softened suggestions in sensitive situations.",
    "vocabulary": [
      {
        "word": "tactful",
        "reading": "ට්ඇක්ට්ෆ්අල්",
        "meaning": "උපායශීලී",
        "example": "It is important to acknowledge a different opinion.",
        "translation": "වෙනස් මතයක්ද සලකා පිළිගැනීම වැදගත්ය."
      },
      {
        "word": "diplomacy",
        "reading": "ඩ්ඉප්ල්ඔම්ඇක්යි",
        "meaning": "රාජ්‍යතාන්ත්‍රිකභාවය",
        "example": "Perhaps we could consider another possibility.",
        "translation": "සමහරවිට අපට වෙනත් හැකියාවක් සලකා බැලිය හැක."
      },
      {
        "word": "acknowledge",
        "reading": "ඇක්ක්න්ඔව්ල්එඩ්ග්එ",
        "meaning": "සලකා පිළිගැනීම",
        "example": "His wording was tactful and clear.",
        "translation": "ඔහුගේ වචන යෙදීම උපායශීලී සහ පැහැදිලි විය."
      },
      {
        "word": "disagreement",
        "reading": "ඩ්ඉස්ඇග්ර්ඊම්එන්ට්",
        "meaning": "එකඟ නොවීම",
        "example": "With some consideration, the discussion remains constructive.",
        "translation": "මඳ සැලකිල්ලකින් සාකච්ඡාව ඵලදායීව පවත්වාගත හැක."
      },
      {
        "word": "consideration",
        "reading": "ක්ඔන්ස්ඉඩ්එර්ඇෂන්",
        "meaning": "සැලකිල්ල",
        "example": "The report defines “consideration” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “සැලකිල්ල” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "wording",
        "reading": "ව්ඔර්ඩ්ඉං",
        "meaning": "වචන යෙදීම",
        "example": "The authors use “wording” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “වචන යෙදීම” යන පදය භාවිත කරති."
      },
      {
        "word": "restrained",
        "reading": "ර්එස්ට්ර්ඇඉන්එඩ්",
        "meaning": "සංයමයෙන් යුතු",
        "example": "Understanding “restrained” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “සංයමයෙන් යුතු” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "proposal",
        "reading": "ප්ර්ඔප්ඔස්ඇල්",
        "meaning": "යෝජනාව",
        "example": "The conclusion explains how “proposal” applies in this context.",
        "translation": "නිගමනයේදී “යෝජනාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "සංවේදී අවස්ථාවලදී මෘදු යෝජනා භාවිත කරමින් විරුද්ධතාව ගෞරවයෙන් ප්‍රකාශ කරන්න.",
    "examples": [
      {
        "text": "It is important to acknowledge a different opinion.",
        "reading": "ඉට් ඉස් ඉම්ප්ඔර්ට්ඇන්ට් ට්ඔ ඇක්ක්න්ඔව්ල්එඩ්ග්එ ඇ ඩ්ඉෆ්ෆ්එර්එන්ට් ඔප්ඉන්ඉඔන්.",
        "meaning": "වෙනස් මතයක්ද සලකා පිළිගැනීම වැදගත්ය."
      },
      {
        "text": "Perhaps we could consider another possibility.",
        "reading": "ප්එර්හ්ඇප්ස් ව්එ ක්ඔඅල්ඩ් ක්ඔන්ස්ඉඩ්එර් ඇන්ඔත්එර් ප්ඔස්ස්ඉබ්ඉල්ඉට්යි.",
        "meaning": "සමහරවිට අපට වෙනත් හැකියාවක් සලකා බැලිය හැක."
      },
      {
        "text": "His wording was tactful and clear.",
        "reading": "හ්ඉස් ව්ඔර්ඩ්ඉං ව්ඇස් ට්ඇක්ට්ෆ්අල් ඇන්ඩ් ක්ල්එඇර්.",
        "meaning": "ඔහුගේ වචන යෙදීම උපායශීලී සහ පැහැදිලි විය."
      },
      {
        "text": "With some consideration, the discussion remains constructive.",
        "reading": "ව්ඉත් ස්ඔම්එ ක්ඔන්ස්ඉඩ්එර්ඇෂන්, ත්එ ඩ්ඉස්ක්අස්ස්ඉඔන් ර්එම්ඇඉන්ස් ක්ඔන්ස්ට්ර්අක්ට්ඉව්එ.",
        "meaning": "මඳ සැලකිල්ලකින් සාකච්ඡාව ඵලදායීව පවත්වාගත හැක."
      }
    ],
    "dialogue": [
      {
        "text": "How can we express disagreement tactfully?",
        "meaning": "එකඟ නොවීම රාජ්‍යතාන්ත්‍රිකව ප්‍රකාශ කරන්නේ කෙසේද?"
      },
      {
        "text": "Start with the shared objective.",
        "meaning": "පොදු අරමුණෙන් ආරම්භ කරමු."
      },
      {
        "text": "Then should we state our reservations?",
        "meaning": "ඉන්පසු අපගේ සැකයන් ඉදිරිපත් කළ යුතුද?"
      },
      {
        "text": "Yes, clearly and respectfully.",
        "meaning": "ඔව්, පැහැදිලිව සහ ගෞරවයෙන්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate interpretation.",
      "audio": "It is important to acknowledge a different opinion. Perhaps we could consider another possibility. His wording was tactful and clear. With some consideration, the discussion remains constructive.",
      "reading": "ඉට් ඉස් ඉම්ප්ඔර්ට්ඇන්ට් ට්ඔ ඇක්ක්න්ඔව්ල්එඩ්ග්එ ඇ ඩ්ඉෆ්ෆ්එර්එන්ට් ඔප්ඉන්ඉඔන්. ප්එර්හ්ඇප්ස් ව්එ ක්ඔඅල්ඩ් ක්ඔන්ස්ඉඩ්එර් ඇන්ඔත්එර් ප්ඔස්ස්ඉබ්ඉල්ඉට්යි. හ්ඉස් ව්ඔර්ඩ්ඉං ව්ඇස් ට්ඇක්ට්ෆ්අල් ඇන්ඩ් ක්ල්එඇර්. ව්ඉත් ස්ඔම්එ ක්ඔන්ස්ඉඩ්එර්ඇෂන්, ත්එ ඩ්ඉස්ක්අස්ස්ඉඔන් ර්එම්ඇඉන්ස් ක්ඔන්ස්ට්ර්අක්ට්ඉව්එ.",
      "options": [
        "All information is completely certain.",
        "වෙනස් මතයක්ද සලකා පිළිගැනීම වැදගත්ය. සමහරවිට අපට වෙනත් හැකියාවක් සලකා බැලිය හැක.",
        "Ниједан одговор није тачан."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson?",
        "options": [
          "disagreement",
          "tactful",
          "restrained"
        ],
        "answer": 1,
        "explanation": "The first item is a key term."
      },
      {
        "prompt": "Choose the relevant specialist expression.",
        "options": [
          "diplomacy",
          "proposal",
          "consideration"
        ],
        "answer": 2,
        "explanation": "Check the vocabulary list for its meaning."
      },
      {
        "prompt": "What best supports a reliable conclusion?",
        "options": [
          "Clear criteria and verifiable evidence",
          "Omitting limitations",
          "Overgeneralising"
        ],
        "answer": 0,
        "explanation": "Conclusions should be based on evidence."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Present assumptions as facts",
          "State limitations openly",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated clearly."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l32",
    "unit": "C1 · Public policy evaluation",
    "title": "C1 · 32 · Public policy evaluation",
    "objective": "Evaluate policies by considering objectives, baselines, indicators and unintended consequences.",
    "vocabulary": [
      {
        "word": "measure",
        "reading": "ම්එඇස්අර්එ",
        "meaning": "ක්‍රියාමාර්ගය",
        "example": "An evaluation includes unintended consequences too.",
        "translation": "ඇගයීමට අනපේක්ෂිත ප්‍රතිවිපාකද ඇතුළත් වේ."
      },
      {
        "word": "outcome",
        "reading": "ඔඅට්ක්ඔම්එ",
        "meaning": "ප්‍රතිඵලය",
        "example": "A baseline makes meaningful comparison possible.",
        "translation": "ආරම්භක මට්ටම අර්ථවත් සැසඳීමකට ඉඩ සලසයි."
      },
      {
        "word": "effectiveness",
        "reading": "එෆ්ෆ්එක්ට්ඉව්එන්එස්ස්",
        "meaning": "ඵලදායීතාව",
        "example": "Indicators should be measurable and relevant.",
        "translation": "දර්ශක මැනිය හැකි සහ අදාළ විය යුතුය."
      },
      {
        "word": "indicator",
        "reading": "ඉන්ඩ්ඉක්ඇට්ඔර්",
        "meaning": "දර්ශකය",
        "example": "A positive outcome alone does not prove causation.",
        "translation": "හොඳ ප්‍රතිඵලයක් පමණක් හේතුකාරකත්වය තහවුරු නොකරයි."
      },
      {
        "word": "baseline",
        "reading": "බ්ඇස්එල්ඉන්එ",
        "meaning": "ආරම්භක මට්ටම",
        "example": "The report defines “baseline” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ආරම්භක මට්ටම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "evaluation",
        "reading": "එව්ඇල්අඇෂන්",
        "meaning": "ඇගයීම",
        "example": "The authors use “evaluation” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ඇගයීම” යන පදය භාවිත කරති."
      },
      {
        "word": "implementation",
        "reading": "ඉම්ප්ල්එම්එන්ට්ඇෂන්",
        "meaning": "ක්‍රියාත්මක කිරීම",
        "example": "Understanding “implementation” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “ක්‍රියාත්මක කිරීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "unintended consequence",
        "reading": "අන්ඉන්ට්එන්ඩ්එඩ් ක්ඔන්ස්එඅඑන්ක්එ",
        "meaning": "අනපේක්ෂිත ප්‍රතිවිපාකය",
        "example": "The conclusion explains how “unintended consequence” applies in this context.",
        "translation": "නිගමනයේදී “අනපේක්ෂිත ප්‍රතිවිපාකය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "ප්‍රතිපත්ති ඇගයීමේදී අරමුණු, ආරම්භක මට්ටම්, මිනුම් දර්ශක සහ අනපේක්ෂිත ප්‍රතිවිපාක සලකා බලන්න.",
    "examples": [
      {
        "text": "An evaluation includes unintended consequences too.",
        "reading": "ඇන් එව්ඇල්අඇෂන් ඉන්ක්ල්අඩ්එස් අන්ඉන්ට්එන්ඩ්එඩ් ක්ඔන්ස්එඅඑන්ක්එස් ට්උ.",
        "meaning": "ඇගයීමට අනපේක්ෂිත ප්‍රතිවිපාකද ඇතුළත් වේ."
      },
      {
        "text": "A baseline makes meaningful comparison possible.",
        "reading": "ඇ බ්ඇස්එල්ඉන්එ ම්ඇක්එස් ම්එඇන්ඉංෆ්අල් ක්ඔම්ප්ඇර්ඉස්ඔන් ප්ඔස්ස්ඉබ්ල්එ.",
        "meaning": "ආරම්භක මට්ටම අර්ථවත් සැසඳීමකට ඉඩ සලසයි."
      },
      {
        "text": "Indicators should be measurable and relevant.",
        "reading": "ඉන්ඩ්ඉක්ඇට්ඔර්ස් ෂ්ඔඅල්ඩ් බ්එ ම්එඇස්අර්ඇබ්ල්එ ඇන්ඩ් ර්එල්එව්ඇන්ට්.",
        "meaning": "දර්ශක මැනිය හැකි සහ අදාළ විය යුතුය."
      },
      {
        "text": "A positive outcome alone does not prove causation.",
        "reading": "ඇ ප්ඔස්ඉට්ඉව්එ ඔඅට්ක්ඔම්එ ඇල්ඔන්එ ඩ්ඔඑස් න්ඔට් ප්ර්ඔව්එ ක්ඇඅස්ඇෂන්.",
        "meaning": "හොඳ ප්‍රතිඵලයක් පමණක් හේතුකාරකත්වය තහවුරු නොකරයි."
      }
    ],
    "dialogue": [
      {
        "text": "How will we evaluate this measure?",
        "meaning": "මෙම පියවර තක්සේරු කරන්නේ කෙසේද?"
      },
      {
        "text": "We will compare baseline and final indicators.",
        "meaning": "ආරම්භක සහ අවසාන දර්ශක සසඳමු."
      },
      {
        "text": "Will that be enough?",
        "meaning": "එය ප්‍රමාණවත් වේවිද?"
      },
      {
        "text": "We will also include public feedback.",
        "meaning": "මහජන ප්‍රතිචාරද ඇතුළත් කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate interpretation.",
      "audio": "An evaluation includes unintended consequences too. A baseline makes meaningful comparison possible. Indicators should be measurable and relevant. A positive outcome alone does not prove causation.",
      "reading": "ඇන් එව්ඇල්අඇෂන් ඉන්ක්ල්අඩ්එස් අන්ඉන්ට්එන්ඩ්එඩ් ක්ඔන්ස්එඅඑන්ක්එස් ට්උ. ඇ බ්ඇස්එල්ඉන්එ ම්ඇක්එස් ම්එඇන්ඉංෆ්අල් ක්ඔම්ප්ඇර්ඉස්ඔන් ප්ඔස්ස්ඉබ්ල්එ. ඉන්ඩ්ඉක්ඇට්ඔර්ස් ෂ්ඔඅල්ඩ් බ්එ ම්එඇස්අර්ඇබ්ල්එ ඇන්ඩ් ර්එල්එව්ඇන්ට්. ඇ ප්ඔස්ඉට්ඉව්එ ඔඅට්ක්ඔම්එ ඇල්ඔන්එ ඩ්ඔඑස් න්ඔට් ප්ර්ඔව්එ ක්ඇඅස්ඇෂන්.",
      "options": [
        "All information is completely certain.",
        "Ниједан одговор није тачан.",
        "ඇගයීමට අනපේක්ෂිත ප්‍රතිවිපාකද ඇතුළත් වේ. ආරම්භක මට්ටම අර්ථවත් සැසඳීමකට ඉඩ සලසයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson?",
        "options": [
          "indicator",
          "measure",
          "implementation"
        ],
        "answer": 1,
        "explanation": "The first item is a key term."
      },
      {
        "prompt": "Choose the relevant specialist expression.",
        "options": [
          "outcome",
          "unintended consequence",
          "baseline"
        ],
        "answer": 2,
        "explanation": "Check the vocabulary list for its meaning."
      },
      {
        "prompt": "What best supports a reliable conclusion?",
        "options": [
          "Clear criteria and verifiable evidence",
          "Omitting limitations",
          "Overgeneralising"
        ],
        "answer": 0,
        "explanation": "Conclusions should be based on evidence."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Present assumptions as facts",
          "State limitations openly",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated clearly."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l33",
    "unit": "C1 · Financial reporting and accountability",
    "title": "C1 · 33 · Financial reporting and accountability",
    "objective": "Distinguish revenue, expenses, liabilities and cash flow in reporting; do not present estimates as actual figures.",
    "vocabulary": [
      {
        "word": "revenue",
        "reading": "ර්එව්එන්අඑ",
        "meaning": "ආදායම",
        "example": "The report shows revenue and expenditure for the quarter.",
        "translation": "වාර්තාව කාර්තුවේ ආදායම සහ වියදම පෙන්වයි."
      },
      {
        "word": "expenditure",
        "reading": "එප්එන්ඩ්ඉට්අර්එ",
        "meaning": "වියදම",
        "example": "Cash flow differs from accounting profit.",
        "translation": "මුදල් ප්‍රවාහය ගිණුම්කරණ ලාභයෙන් වෙනස් වේ."
      },
      {
        "word": "cash flow",
        "reading": "ක්ඇෂ් ෆ්ල්ඔව්",
        "meaning": "මුදල් ප්‍රවාහය",
        "example": "The audit identified a variance in the records.",
        "translation": "විගණනයෙන් වාර්තාවල විචලනයක් හඳුනාගන්නා ලදී."
      },
      {
        "word": "balance sheet",
        "reading": "බ්ඇල්ඇන්ක්එ ෂ්ඊට්",
        "meaning": "ශේෂ පත්‍රය",
        "example": "Transparency requires a clear explanation of assumptions.",
        "translation": "විනිවිදභාවයට උපකල්පන පැහැදිලි කිරීම අවශ්‍යය."
      },
      {
        "word": "liability",
        "reading": "ල්ඉඇබ්ඉල්ඉට්යි",
        "meaning": "වගකීම / ණය බැඳීම",
        "example": "The report defines “liability” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “වගකීම / ණය බැඳීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "audit",
        "reading": "ඇඅඩ්ඉට්",
        "meaning": "විගණනය",
        "example": "The authors use “audit” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “විගණනය” යන පදය භාවිත කරති."
      },
      {
        "word": "variance",
        "reading": "ව්ඇර්ඉඇන්ක්එ",
        "meaning": "විචලනය",
        "example": "Understanding “variance” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “විචලනය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "transparency",
        "reading": "ට්ර්ඇන්ස්ප්ඇර්එන්ක්යි",
        "meaning": "විනිවිදභාවය",
        "example": "The conclusion explains how “transparency” applies in this context.",
        "translation": "නිගමනයේදී “විනිවිදභාවය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "වාර්තාකරණයේදී ආදායම, වියදම, බැඳීම් සහ මුදල් ප්‍රවාහය වෙන්කර දක්වන්න; ඇස්තමේන්තු සැබෑ අගයන් ලෙස නොපෙන්වන්න.",
    "examples": [
      {
        "text": "The report shows revenue and expenditure for the quarter.",
        "reading": "ත්එ ර්එප්ඔර්ට් ෂ්ඔව්ස් ර්එව්එන්අඑ ඇන්ඩ් එප්එන්ඩ්ඉට්අර්එ ෆ්ඔර් ත්එ අඇර්ට්එර්.",
        "meaning": "වාර්තාව කාර්තුවේ ආදායම සහ වියදම පෙන්වයි."
      },
      {
        "text": "Cash flow differs from accounting profit.",
        "reading": "ක්ඇෂ් ෆ්ල්ඔව් ඩ්ඉෆ්ෆ්එර්ස් ෆ්ර්ඔම් ඇක්ක්ඔඅන්ට්ඉං ප්ර්ඔෆ්ඉට්.",
        "meaning": "මුදල් ප්‍රවාහය ගිණුම්කරණ ලාභයෙන් වෙනස් වේ."
      },
      {
        "text": "The audit identified a variance in the records.",
        "reading": "ත්එ ඇඅඩ්ඉට් ඉඩ්එන්ට්ඉෆ්ඉඑඩ් ඇ ව්ඇර්ඉඇන්ක්එ ඉන් ත්එ ර්එක්ඔර්ඩ්ස්.",
        "meaning": "විගණනයෙන් වාර්තාවල විචලනයක් හඳුනාගන්නා ලදී."
      },
      {
        "text": "Transparency requires a clear explanation of assumptions.",
        "reading": "ට්ර්ඇන්ස්ප්ඇර්එන්ක්යි ර්එඅඉර්එස් ඇ ක්ල්එඇර් එප්ල්ඇන්ඇෂන් ඔෆ් ඇස්ස්අම්ප්ෂන්ස්.",
        "meaning": "විනිවිදභාවයට උපකල්පන පැහැදිලි කිරීම අවශ්‍යය."
      }
    ],
    "dialogue": [
      {
        "text": "Why does cash flow differ from profit?",
        "meaning": "මුදල් ප්‍රවාහය ලාභයෙන් වෙනස් වන්නේ ඇයි?"
      },
      {
        "text": "Receipts and payments occur at different times.",
        "meaning": "ලැබීම් සහ ගෙවීම් සිදුවන්නේ වෙනස් වේලාවලයි."
      },
      {
        "text": "Does revenue show the whole picture?",
        "meaning": "ආදායමෙන් සම්පූර්ණ තත්ත්වය පෙන්වනවාද?"
      },
      {
        "text": "No, we must include expenses and liabilities.",
        "meaning": "නැහැ, වියදම් සහ වගකීම්ද ඇතුළත් කළ යුතුයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate interpretation.",
      "audio": "The report shows revenue and expenditure for the quarter. Cash flow differs from accounting profit. The audit identified a variance in the records. Transparency requires a clear explanation of assumptions.",
      "reading": "ත්එ ර්එප්ඔර්ට් ෂ්ඔව්ස් ර්එව්එන්අඑ ඇන්ඩ් එප්එන්ඩ්ඉට්අර්එ ෆ්ඔර් ත්එ අඇර්ට්එර්. ක්ඇෂ් ෆ්ල්ඔව් ඩ්ඉෆ්ෆ්එර්ස් ෆ්ර්ඔම් ඇක්ක්ඔඅන්ට්ඉං ප්ර්ඔෆ්ඉට්. ත්එ ඇඅඩ්ඉට් ඉඩ්එන්ට්ඉෆ්ඉඑඩ් ඇ ව්ඇර්ඉඇන්ක්එ ඉන් ත්එ ර්එක්ඔර්ඩ්ස්. ට්ර්ඇන්ස්ප්ඇර්එන්ක්යි ර්එඅඉර්එස් ඇ ක්ල්එඇර් එප්ල්ඇන්ඇෂන් ඔෆ් ඇස්ස්අම්ප්ෂන්ස්.",
      "options": [
        "වාර්තාව කාර්තුවේ ආදායම සහ වියදම පෙන්වයි. මුදල් ප්‍රවාහය ගිණුම්කරණ ලාභයෙන් වෙනස් වේ.",
        "All information is completely certain.",
        "Ниједан одговор није тачан."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson?",
        "options": [
          "balance sheet",
          "revenue",
          "variance"
        ],
        "answer": 1,
        "explanation": "The first item is a key term."
      },
      {
        "prompt": "Choose the relevant specialist expression.",
        "options": [
          "expenditure",
          "transparency",
          "liability"
        ],
        "answer": 2,
        "explanation": "Check the vocabulary list for its meaning."
      },
      {
        "prompt": "What best supports a reliable conclusion?",
        "options": [
          "Clear criteria and verifiable evidence",
          "Omitting limitations",
          "Overgeneralising"
        ],
        "answer": 0,
        "explanation": "Conclusions should be based on evidence."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Present assumptions as facts",
          "State limitations openly",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated clearly."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l34",
    "unit": "C1 · Scientific uncertainty and peer review",
    "title": "C1 · 34 · Scientific uncertainty and peer review",
    "objective": "Distinguish hypotheses, findings and scientific consensus in academic writing, and state the limits of the evidence.",
    "vocabulary": [
      {
        "word": "hypothesis",
        "reading": "හ්යිප්ඔත්එස්ඉස්",
        "meaning": "උපකල්පනය",
        "example": "The finding should be interpreted in light of sample size.",
        "translation": "නියැදි ප්‍රමාණය සලකා සොයාගැනීම අර්ථකථනය කළ යුතුය."
      },
      {
        "word": "finding",
        "reading": "ෆ්ඉන්ඩ්ඉං",
        "meaning": "සොයාගැනීම",
        "example": "The study underwent independent peer review.",
        "translation": "අධ්‍යයනය ස්වාධීන සම-විශේෂඥ සමාලෝචනයකට ලක් විය."
      },
      {
        "word": "peer review",
        "reading": "ප්ඊර් ර්එව්ඉඑව්",
        "meaning": "සම-විශේෂඥ සමාලෝචනය",
        "example": "The results have not yet been replicated elsewhere.",
        "translation": "ප්‍රතිඵල වෙනත් පර්යේෂණාගාරවල තවමත් නැවත තහවුරු කර නැත."
      },
      {
        "word": "sample",
        "reading": "ස්ඇම්ප්ල්එ",
        "meaning": "නියැදිය",
        "example": "Statistical significance does not always mean practical importance.",
        "translation": "සංඛ්‍යානමය වැදගත්කම සැමවිටම ප්‍රායෝගික වැදගත්කමක් නොවේ."
      },
      {
        "word": "replicability",
        "reading": "ර්එප්ල්ඉක්ඇබ්ඉල්ඉට්යි",
        "meaning": "නැවත තහවුරු කළ හැකි බව",
        "example": "The report defines “replicability” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “නැවත තහවුරු කළ හැකි බව” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "consensus",
        "reading": "ක්ඔන්ස්එන්ස්අස්",
        "meaning": "එකඟතාව",
        "example": "The authors use “consensus” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “එකඟතාව” යන පදය භාවිත කරති."
      },
      {
        "word": "limitation",
        "reading": "ල්ඉම්ඉට්ඇෂන්",
        "meaning": "සීමාව",
        "example": "Understanding “limitation” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “සීමාව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "significance",
        "reading": "ස්ඉග්න්ඉෆ්ඉක්ඇන්ක්එ",
        "meaning": "වැදගත්කම",
        "example": "The conclusion explains how “significance” applies in this context.",
        "translation": "නිගමනයේදී “වැදගත්කම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "විද්‍යාත්මක ලිවීමේදී උපකල්පනය, සොයාගැනීම සහ විද්‍යාත්මක එකඟතාව වෙන්කරන්න; සාක්ෂිවල සීමා සඳහන් කරන්න.",
    "examples": [
      {
        "text": "The finding should be interpreted in light of sample size.",
        "reading": "ත්එ ෆ්ඉන්ඩ්ඉං ෂ්ඔඅල්ඩ් බ්එ ඉන්ට්එර්ප්ර්එට්එඩ් ඉන් ල්ඉග්හ්ට් ඔෆ් ස්ඇම්ප්ල්එ ස්ඉස්එ.",
        "meaning": "නියැදි ප්‍රමාණය සලකා සොයාගැනීම අර්ථකථනය කළ යුතුය."
      },
      {
        "text": "The study underwent independent peer review.",
        "reading": "ත්එ ස්ට්අඩ්යි අන්ඩ්එර්ව්එන්ට් ඉන්ඩ්එප්එන්ඩ්එන්ට් ප්ඊර් ර්එව්ඉඑව්.",
        "meaning": "අධ්‍යයනය ස්වාධීන සම-විශේෂඥ සමාලෝචනයකට ලක් විය."
      },
      {
        "text": "The results have not yet been replicated elsewhere.",
        "reading": "ත්එ ර්එස්අල්ට්ස් හ්ඇව්එ න්ඔට් යිඑට් බ්ඊන් ර්එප්ල්ඉක්ඇට්එඩ් එල්ස්එව්හ්එර්එ.",
        "meaning": "ප්‍රතිඵල වෙනත් පර්යේෂණාගාරවල තවමත් නැවත තහවුරු කර නැත."
      },
      {
        "text": "Statistical significance does not always mean practical importance.",
        "reading": "ස්ට්ඇට්ඉස්ට්ඉක්ඇල් ස්ඉග්න්ඉෆ්ඉක්ඇන්ක්එ ඩ්ඔඑස් න්ඔට් ඇල්ව්ඇයිස් ම්එඇන් ප්ර්ඇක්ට්ඉක්ඇල් ඉම්ප්ඔර්ට්ඇන්ක්එ.",
        "meaning": "සංඛ්‍යානමය වැදගත්කම සැමවිටම ප්‍රායෝගික වැදගත්කමක් නොවේ."
      }
    ],
    "dialogue": [
      {
        "text": "Does the finding confirm the hypothesis?",
        "meaning": "සොයාගැනීම උපකල්පනය තහවුරු කරනවාද?"
      },
      {
        "text": "It supports it, but limitations remain.",
        "meaning": "එයට සහාය දෙන නමුත් සීමාවන් තිබෙනවා."
      },
      {
        "text": "Who reviewed the methodology?",
        "meaning": "ක්‍රමවේදය සමාලෝචනය කළේ කවුද?"
      },
      {
        "text": "Independent reviewers suggested controls.",
        "meaning": "ස්වාධීන සමාලෝචකයන් පාලන ක්‍රම යෝජනා කළා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate interpretation.",
      "audio": "The finding should be interpreted in light of sample size. The study underwent independent peer review. The results have not yet been replicated elsewhere. Statistical significance does not always mean practical importance.",
      "reading": "ත්එ ෆ්ඉන්ඩ්ඉං ෂ්ඔඅල්ඩ් බ්එ ඉන්ට්එර්ප්ර්එට්එඩ් ඉන් ල්ඉග්හ්ට් ඔෆ් ස්ඇම්ප්ල්එ ස්ඉස්එ. ත්එ ස්ට්අඩ්යි අන්ඩ්එර්ව්එන්ට් ඉන්ඩ්එප්එන්ඩ්එන්ට් ප්ඊර් ර්එව්ඉඑව්. ත්එ ර්එස්අල්ට්ස් හ්ඇව්එ න්ඔට් යිඑට් බ්ඊන් ර්එප්ල්ඉක්ඇට්එඩ් එල්ස්එව්හ්එර්එ. ස්ට්ඇට්ඉස්ට්ඉක්ඇල් ස්ඉග්න්ඉෆ්ඉක්ඇන්ක්එ ඩ්ඔඑස් න්ඔට් ඇල්ව්ඇයිස් ම්එඇන් ප්ර්ඇක්ට්ඉක්ඇල් ඉම්ප්ඔර්ට්ඇන්ක්එ.",
      "options": [
        "All information is completely certain.",
        "නියැදි ප්‍රමාණය සලකා සොයාගැනීම අර්ථකථනය කළ යුතුය. අධ්‍යයනය ස්වාධීන සම-විශේෂඥ සමාලෝචනයකට ලක් විය.",
        "Ниједан одговор није тачан."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson?",
        "options": [
          "sample",
          "hypothesis",
          "limitation"
        ],
        "answer": 1,
        "explanation": "The first item is a key term."
      },
      {
        "prompt": "Choose the relevant specialist expression.",
        "options": [
          "finding",
          "significance",
          "replicability"
        ],
        "answer": 2,
        "explanation": "Check the vocabulary list for its meaning."
      },
      {
        "prompt": "What best supports a reliable conclusion?",
        "options": [
          "Clear criteria and verifiable evidence",
          "Omitting limitations",
          "Overgeneralising"
        ],
        "answer": 0,
        "explanation": "Conclusions should be based on evidence."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Present assumptions as facts",
          "State limitations openly",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated clearly."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l35",
    "unit": "C1 · Leadership and organisational culture",
    "title": "C1 · 35 · Leadership and organisational culture",
    "objective": "When discussing leadership, consider not only authority but also accountability, trust and feedback.",
    "vocabulary": [
      {
        "word": "leadership",
        "reading": "ල්එඇඩ්එර්ෂ්ඉප්",
        "meaning": "නායකත්වය",
        "example": "A good leader allocates responsibility clearly.",
        "translation": "හොඳ නායකයෙක් වගකීම් පැහැදිලිව බෙදා දෙයි."
      },
      {
        "word": "empowerment",
        "reading": "එම්ප්ඔව්එර්ම්එන්ට්",
        "meaning": "බලය පැවරීම",
        "example": "Trust is built through consistent actions.",
        "translation": "අනුකූල ක්‍රියාමාර්ග මඟින් විශ්වාසය ගොඩනැගේ."
      },
      {
        "word": "trust",
        "reading": "ට්ර්අස්ට්",
        "meaning": "විශ්වාසය",
        "example": "Employees should be enabled to take initiative.",
        "translation": "සේවකයන්ට මුලපිරීමට අවස්ථාව ලබා දිය යුතුය."
      },
      {
        "word": "accountability",
        "reading": "ඇක්ක්ඔඅන්ට්ඇබ්ඉල්ඉට්යි",
        "meaning": "වගවීම",
        "example": "Feedback strengthens team culture.",
        "translation": "ප්‍රතිචාර කණ්ඩායම් සංස්කෘතිය ශක්තිමත් කරයි."
      },
      {
        "word": "culture",
        "reading": "ක්අල්ට්අර්එ",
        "meaning": "සංස්කෘතිය",
        "example": "The report defines “culture” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “සංස්කෘතිය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "feedback",
        "reading": "ෆ්ඊඩ්බ්ඇක්ක්",
        "meaning": "ප්‍රතිචාර",
        "example": "The authors use “feedback” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ප්‍රතිචාර” යන පදය භාවිත කරති."
      },
      {
        "word": "alignment",
        "reading": "ඇල්ඉග්න්ම්එන්ට්",
        "meaning": "එකඟ පෙළගැස්ම",
        "example": "Understanding “alignment” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “එකඟ පෙළගැස්ම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "initiative",
        "reading": "ඉන්ඉට්ඉඇට්ඉව්එ",
        "meaning": "මුලපිරීම",
        "example": "The conclusion explains how “initiative” applies in this context.",
        "translation": "නිගමනයේදී “මුලපිරීම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "නායකත්වය විස්තර කිරීමේදී බලය පමණක් නොව වගකීම, විශ්වාසය සහ ප්‍රතිචාරද සලකා බලන්න.",
    "examples": [
      {
        "text": "A good leader allocates responsibility clearly.",
        "reading": "ඇ ග්උඩ් ල්එඇඩ්එර් ඇල්ල්ඔක්ඇට්එස් ර්එස්ප්ඔන්ස්ඉබ්ඉල්ඉට්යි ක්ල්එඇර්ල්යි.",
        "meaning": "හොඳ නායකයෙක් වගකීම් පැහැදිලිව බෙදා දෙයි."
      },
      {
        "text": "Trust is built through consistent actions.",
        "reading": "ට්ර්අස්ට් ඉස් බ්අඉල්ට් ත්ර්ඔඅග්හ් ක්ඔන්ස්ඉස්ට්එන්ට් ඇක්ෂන්ස්.",
        "meaning": "අනුකූල ක්‍රියාමාර්ග මඟින් විශ්වාසය ගොඩනැගේ."
      },
      {
        "text": "Employees should be enabled to take initiative.",
        "reading": "එම්ප්ල්ඔයිඊස් ෂ්ඔඅල්ඩ් බ්එ එන්ඇබ්ල්එඩ් ට්ඔ ට්ඇක්එ ඉන්ඉට්ඉඇට්ඉව්එ.",
        "meaning": "සේවකයන්ට මුලපිරීමට අවස්ථාව ලබා දිය යුතුය."
      },
      {
        "text": "Feedback strengthens team culture.",
        "reading": "ෆ්ඊඩ්බ්ඇක්ක් ස්ට්ර්එංත්එන්ස් ට්එඇම් ක්අල්ට්අර්එ.",
        "meaning": "ප්‍රතිචාර කණ්ඩායම් සංස්කෘතිය ශක්තිමත් කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Why does the team rarely suggest changes?",
        "meaning": "කණ්ඩායම වෙනස්කම් යෝජනා කරන්නේ කලාතුරකින් ඇයි?"
      },
      {
        "text": "People are unsure they will be heard.",
        "meaning": "තම අදහස් අසනු ඇතැයි ඔවුන්ට විශ්වාස නැහැ."
      },
      {
        "text": "What would strengthen trust?",
        "meaning": "විශ්වාසය වැඩි කරන්නේ කුමක්ද?"
      },
      {
        "text": "Consistent feedback and clear authority.",
        "meaning": "අඛණ්ඩ ප්‍රතිචාර සහ පැහැදිලි බලතල."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate interpretation.",
      "audio": "A good leader allocates responsibility clearly. Trust is built through consistent actions. Employees should be enabled to take initiative. Feedback strengthens team culture.",
      "reading": "ඇ ග්උඩ් ල්එඇඩ්එර් ඇල්ල්ඔක්ඇට්එස් ර්එස්ප්ඔන්ස්ඉබ්ඉල්ඉට්යි ක්ල්එඇර්ල්යි. ට්ර්අස්ට් ඉස් බ්අඉල්ට් ත්ර්ඔඅග්හ් ක්ඔන්ස්ඉස්ට්එන්ට් ඇක්ෂන්ස්. එම්ප්ල්ඔයිඊස් ෂ්ඔඅල්ඩ් බ්එ එන්ඇබ්ල්එඩ් ට්ඔ ට්ඇක්එ ඉන්ඉට්ඉඇට්ඉව්එ. ෆ්ඊඩ්බ්ඇක්ක් ස්ට්ර්එංත්එන්ස් ට්එඇම් ක්අල්ට්අර්එ.",
      "options": [
        "All information is completely certain.",
        "Ниједан одговор није тачан.",
        "හොඳ නායකයෙක් වගකීම් පැහැදිලිව බෙදා දෙයි. අනුකූල ක්‍රියාමාර්ග මඟින් විශ්වාසය ගොඩනැගේ."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson?",
        "options": [
          "accountability",
          "leadership",
          "alignment"
        ],
        "answer": 1,
        "explanation": "The first item is a key term."
      },
      {
        "prompt": "Choose the relevant specialist expression.",
        "options": [
          "empowerment",
          "initiative",
          "culture"
        ],
        "answer": 2,
        "explanation": "Check the vocabulary list for its meaning."
      },
      {
        "prompt": "What best supports a reliable conclusion?",
        "options": [
          "Clear criteria and verifiable evidence",
          "Omitting limitations",
          "Overgeneralising"
        ],
        "answer": 0,
        "explanation": "Conclusions should be based on evidence."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Present assumptions as facts",
          "State limitations openly",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated clearly."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l36",
    "unit": "C1 · Data privacy and information governance",
    "title": "C1 · 36 · Data privacy and information governance",
    "objective": "Collect only data necessary for a defined purpose, restrict access and set a retention period.",
    "vocabulary": [
      {
        "word": "privacy",
        "reading": "ප්ර්ඉව්ඇක්යි",
        "meaning": "පෞද්ගලිකත්වය",
        "example": "Data access should be restricted by role.",
        "translation": "භූමිකාව අනුව දත්ත ප්‍රවේශය සීමා කළ යුතුය."
      },
      {
        "word": "consent",
        "reading": "ක්ඔන්ස්එන්ට්",
        "meaning": "එකඟතාව",
        "example": "Consent must be informed and voluntary.",
        "translation": "එකඟතාව දැනුවත්ව සහ ස්වේච්ඡාවෙන් ලබා දිය යුතුය."
      },
      {
        "word": "access",
        "reading": "ඇක්ක්එස්ස්",
        "meaning": "ප්‍රවේශය",
        "example": "The policy defines how long data are retained.",
        "translation": "දත්ත කොපමණ කාලයක් තබාගන්නේද යන්න ප්‍රතිපත්තියෙන් නියම කරයි."
      },
      {
        "word": "data retention",
        "reading": "ඩ්ඇට්ඇ ර්එට්එන්ෂන්",
        "meaning": "දත්ත රඳවා තබාගැනීම",
        "example": "Data minimisation reduces unnecessary collection.",
        "translation": "දත්ත අවම කිරීම අනවශ්‍ය තොරතුරු රැස් කිරීම අඩු කරයි."
      },
      {
        "word": "minimisation",
        "reading": "ම්ඉන්ඉම්ඉස්ඇෂන්",
        "meaning": "අවම කිරීම",
        "example": "The report defines “minimisation” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “අවම කිරීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "authorised user",
        "reading": "ඇඅත්ඔර්ඉස්එඩ් අස්එර්",
        "meaning": "අවසර ලත් පරිශීලකයා",
        "example": "The authors use “authorised user” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “අවසර ලත් පරිශීලකයා” යන පදය භාවිත කරති."
      },
      {
        "word": "breach",
        "reading": "බ්ර්එඇච්",
        "meaning": "උල්ලංඝනය",
        "example": "Understanding “breach” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “උල්ලංඝනය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "compliance",
        "reading": "ක්ඔම්ප්ල්ඉඇන්ක්එ",
        "meaning": "අනුකූලතාව",
        "example": "The conclusion explains how “compliance” applies in this context.",
        "translation": "නිගමනයේදී “අනුකූලතාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "අරමුණට අවශ්‍ය දත්ත පමණක් රැස් කිරීම, ප්‍රවේශය සීමා කිරීම සහ ගබඩා කාලය නියම කිරීම වැදගත්ය.",
    "examples": [
      {
        "text": "Data access should be restricted by role.",
        "reading": "ඩ්ඇට්ඇ ඇක්ක්එස්ස් ෂ්ඔඅල්ඩ් බ්එ ර්එස්ට්ර්ඉක්ට්එඩ් බ්යි ර්ඔල්එ.",
        "meaning": "භූමිකාව අනුව දත්ත ප්‍රවේශය සීමා කළ යුතුය."
      },
      {
        "text": "Consent must be informed and voluntary.",
        "reading": "ක්ඔන්ස්එන්ට් ම්අස්ට් බ්එ ඉන්ෆ්ඔර්ම්එඩ් ඇන්ඩ් ව්ඔල්අන්ට්ඇර්යි.",
        "meaning": "එකඟතාව දැනුවත්ව සහ ස්වේච්ඡාවෙන් ලබා දිය යුතුය."
      },
      {
        "text": "The policy defines how long data are retained.",
        "reading": "ත්එ ප්ඔල්ඉක්යි ඩ්එෆ්ඉන්එස් හ්ඔව් ල්ඔං ඩ්ඇට්ඇ ඇර්එ ර්එට්ඇඉන්එඩ්.",
        "meaning": "දත්ත කොපමණ කාලයක් තබාගන්නේද යන්න ප්‍රතිපත්තියෙන් නියම කරයි."
      },
      {
        "text": "Data minimisation reduces unnecessary collection.",
        "reading": "ඩ්ඇට්ඇ ම්ඉන්ඉම්ඉස්ඇෂන් ර්එඩ්අක්එස් අන්න්එක්එස්ස්ඇර්යි ක්ඔල්ල්එක්ෂන්.",
        "meaning": "දත්ත අවම කිරීම අනවශ්‍ය තොරතුරු රැස් කිරීම අඩු කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Who is allowed to access these records?",
        "meaning": "මෙම වාර්තා වෙත ප්‍රවේශ විය හැක්කේ කාටද?"
      },
      {
        "text": "Only people with an authorised role.",
        "meaning": "අනුමත භූමිකාවක් ඇති පුද්ගලයන්ට පමණයි."
      },
      {
        "text": "How long do we retain them?",
        "meaning": "ඒවා කොපමණ කාලයක් තබාගන්නවාද?"
      },
      {
        "text": "Only as long as the policy requires.",
        "meaning": "නීති අනුව අවශ්‍ය කාලය පමණයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate interpretation.",
      "audio": "Data access should be restricted by role. Consent must be informed and voluntary. The policy defines how long data are retained. Data minimisation reduces unnecessary collection.",
      "reading": "ඩ්ඇට්ඇ ඇක්ක්එස්ස් ෂ්ඔඅල්ඩ් බ්එ ර්එස්ට්ර්ඉක්ට්එඩ් බ්යි ර්ඔල්එ. ක්ඔන්ස්එන්ට් ම්අස්ට් බ්එ ඉන්ෆ්ඔර්ම්එඩ් ඇන්ඩ් ව්ඔල්අන්ට්ඇර්යි. ත්එ ප්ඔල්ඉක්යි ඩ්එෆ්ඉන්එස් හ්ඔව් ල්ඔං ඩ්ඇට්ඇ ඇර්එ ර්එට්ඇඉන්එඩ්. ඩ්ඇට්ඇ ම්ඉන්ඉම්ඉස්ඇෂන් ර්එඩ්අක්එස් අන්න්එක්එස්ස්ඇර්යි ක්ඔල්ල්එක්ෂන්.",
      "options": [
        "භූමිකාව අනුව දත්ත ප්‍රවේශය සීමා කළ යුතුය. එකඟතාව දැනුවත්ව සහ ස්වේච්ඡාවෙන් ලබා දිය යුතුය.",
        "All information is completely certain.",
        "Ниједан одговор није тачан."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson?",
        "options": [
          "data retention",
          "privacy",
          "breach"
        ],
        "answer": 1,
        "explanation": "The first item is a key term."
      },
      {
        "prompt": "Choose the relevant specialist expression.",
        "options": [
          "consent",
          "compliance",
          "minimisation"
        ],
        "answer": 2,
        "explanation": "Check the vocabulary list for its meaning."
      },
      {
        "prompt": "What best supports a reliable conclusion?",
        "options": [
          "Clear criteria and verifiable evidence",
          "Omitting limitations",
          "Overgeneralising"
        ],
        "answer": 0,
        "explanation": "Conclusions should be based on evidence."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Present assumptions as facts",
          "State limitations openly",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated clearly."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l37",
    "unit": "C1 · Academic writing and source attribution",
    "title": "C1 · 37 · Academic writing and source attribution",
    "objective": "Cite the source even when paraphrasing others' ideas; a summary must not distort the original meaning.",
    "vocabulary": [
      {
        "word": "paraphrase",
        "reading": "ප්ඇර්ඇෆ්ර්ඇස්එ",
        "meaning": "වෙනත් වචනවලින් දැක්වීම",
        "example": "A paraphrase must preserve the meaning of the original.",
        "translation": "පරාෆ්‍රේස් කිරීමේදී මුල් පාඨයේ අර්ථය රැකිය යුතුය."
      },
      {
        "word": "cite",
        "reading": "ක්ඉට්එ",
        "meaning": "උපුටා දැක්වීම",
        "example": "Every borrowed idea should be attributed to its source.",
        "translation": "ගත් සෑම අදහසක්ම එහි මූලාශ්‍රයට බැර කළ යුතුය."
      },
      {
        "word": "quotation",
        "reading": "අඔට්ඇෂන්",
        "meaning": "උපුටා දැක්වීම",
        "example": "A bibliography allows readers to verify sources.",
        "translation": "ග්‍රන්ථ නාමාවලිය මූලාශ්‍ර පරීක්ෂා කිරීමට ඉඩ දෙයි."
      },
      {
        "word": "source",
        "reading": "ස්ඔඅර්ක්එ",
        "meaning": "මූලාශ්‍රය",
        "example": "An abstract identifies the aim, method and main finding.",
        "translation": "සාරාංශය අරමුණ, ක්‍රමය සහ ප්‍රධාන සොයාගැනීම දක්වයි."
      },
      {
        "word": "attribution",
        "reading": "ඇට්ට්ර්ඉබ්අෂන්",
        "meaning": "මූලාශ්‍රය සඳහන් කිරීම",
        "example": "The report defines “attribution” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “මූලාශ්‍රය සඳහන් කිරීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "bibliography",
        "reading": "බ්ඉබ්ල්ඉඔග්ර්ඇෆ්යි",
        "meaning": "ග්‍රන්ථ නාමාවලිය",
        "example": "The authors use “bibliography” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ග්‍රන්ථ නාමාවලිය” යන පදය භාවිත කරති."
      },
      {
        "word": "plagiarism",
        "reading": "ප්ල්ඇග්ඉඇර්ඉස්ම්",
        "meaning": "අනවසර පිටපත් කිරීම",
        "example": "Understanding “plagiarism” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අනවසර පිටපත් කිරීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "abstract",
        "reading": "ඇබ්ස්ට්ර්ඇක්ට්",
        "meaning": "සාරාංශය",
        "example": "The conclusion explains how “abstract” applies in this context.",
        "translation": "නිගමනයේදී “සාරාංශය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "අන් අයගේ අදහස් පරාෆ්‍රේස් කළත් මූලාශ්‍රය සඳහන් කරන්න; සාරාංශය මුල් අදහස විකෘති නොකළ යුතුය.",
    "examples": [
      {
        "text": "A paraphrase must preserve the meaning of the original.",
        "reading": "ඇ ප්ඇර්ඇෆ්ර්ඇස්එ ම්අස්ට් ප්ර්එස්එර්ව්එ ත්එ ම්එඇන්ඉං ඔෆ් ත්එ ඔර්ඉග්ඉන්ඇල්.",
        "meaning": "පරාෆ්‍රේස් කිරීමේදී මුල් පාඨයේ අර්ථය රැකිය යුතුය."
      },
      {
        "text": "Every borrowed idea should be attributed to its source.",
        "reading": "එව්එර්යි බ්ඔර්ර්ඔව්එඩ් ඉඩ්එඇ ෂ්ඔඅල්ඩ් බ්එ ඇට්ට්ර්ඉබ්අට්එඩ් ට්ඔ ඉට්ස් ස්ඔඅර්ක්එ.",
        "meaning": "ගත් සෑම අදහසක්ම එහි මූලාශ්‍රයට බැර කළ යුතුය."
      },
      {
        "text": "A bibliography allows readers to verify sources.",
        "reading": "ඇ බ්ඉබ්ල්ඉඔග්ර්ඇෆ්යි ඇල්ල්ඔව්ස් ර්එඇඩ්එර්ස් ට්ඔ ව්එර්ඉෆ්යි ස්ඔඅර්ක්එස්.",
        "meaning": "ග්‍රන්ථ නාමාවලිය මූලාශ්‍ර පරීක්ෂා කිරීමට ඉඩ දෙයි."
      },
      {
        "text": "An abstract identifies the aim, method and main finding.",
        "reading": "ඇන් ඇබ්ස්ට්ර්ඇක්ට් ඉඩ්එන්ට්ඉෆ්ඉඑස් ත්එ ඇඉම්, ම්එත්ඔඩ් ඇන්ඩ් ම්ඇඉන් ෆ්ඉන්ඩ්ඉං.",
        "meaning": "සාරාංශය අරමුණ, ක්‍රමය සහ ප්‍රධාන සොයාගැනීම දක්වයි."
      }
    ],
    "dialogue": [
      {
        "text": "Should we quote this definition?",
        "meaning": "මෙම නිර්වචනය උපුටා දැක්විය යුතුද?"
      },
      {
        "text": "Yes, it comes from a specific source.",
        "meaning": "ඔව්, එය නිශ්චිත මූලාශ්‍රයකින් ලබාගෙන තිබෙනවා."
      },
      {
        "text": "What about the rest of the paragraph?",
        "meaning": "ඡේදයේ ඉතිරි කොටස ගැන කුමක් කරමුද?"
      },
      {
        "text": "Paraphrase it and cite the source.",
        "meaning": "එය අපේ වචනවලින් ලියා මූලාශ්‍රය සඳහන් කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate interpretation.",
      "audio": "A paraphrase must preserve the meaning of the original. Every borrowed idea should be attributed to its source. A bibliography allows readers to verify sources. An abstract identifies the aim, method and main finding.",
      "reading": "ඇ ප්ඇර්ඇෆ්ර්ඇස්එ ම්අස්ට් ප්ර්එස්එර්ව්එ ත්එ ම්එඇන්ඉං ඔෆ් ත්එ ඔර්ඉග්ඉන්ඇල්. එව්එර්යි බ්ඔර්ර්ඔව්එඩ් ඉඩ්එඇ ෂ්ඔඅල්ඩ් බ්එ ඇට්ට්ර්ඉබ්අට්එඩ් ට්ඔ ඉට්ස් ස්ඔඅර්ක්එ. ඇ බ්ඉබ්ල්ඉඔග්ර්ඇෆ්යි ඇල්ල්ඔව්ස් ර්එඇඩ්එර්ස් ට්ඔ ව්එර්ඉෆ්යි ස්ඔඅර්ක්එස්. ඇන් ඇබ්ස්ට්ර්ඇක්ට් ඉඩ්එන්ට්ඉෆ්ඉඑස් ත්එ ඇඉම්, ම්එත්ඔඩ් ඇන්ඩ් ම්ඇඉන් ෆ්ඉන්ඩ්ඉං.",
      "options": [
        "All information is completely certain.",
        "පරාෆ්‍රේස් කිරීමේදී මුල් පාඨයේ අර්ථය රැකිය යුතුය. ගත් සෑම අදහසක්ම එහි මූලාශ්‍රයට බැර කළ යුතුය.",
        "Ниједан одговор није тачан."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson?",
        "options": [
          "source",
          "paraphrase",
          "plagiarism"
        ],
        "answer": 1,
        "explanation": "The first item is a key term."
      },
      {
        "prompt": "Choose the relevant specialist expression.",
        "options": [
          "cite",
          "abstract",
          "attribution"
        ],
        "answer": 2,
        "explanation": "Check the vocabulary list for its meaning."
      },
      {
        "prompt": "What best supports a reliable conclusion?",
        "options": [
          "Clear criteria and verifiable evidence",
          "Omitting limitations",
          "Overgeneralising"
        ],
        "answer": 0,
        "explanation": "Conclusions should be based on evidence."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Present assumptions as facts",
          "State limitations openly",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated clearly."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l38",
    "unit": "C1 · Idioms, metaphors and stylistic register",
    "title": "C1 · 38 · Idioms, metaphors and stylistic register",
    "objective": "Interpret idiomatic expressions in context rather than translating them literally.",
    "vocabulary": [
      {
        "word": "idiom",
        "reading": "ඉඩ්ඉඔම්",
        "meaning": "ව්‍යවහාරික යෙදුම",
        "example": "The expression should not be interpreted literally.",
        "translation": "මෙම ප්‍රකාශය වචනාර්ථයෙන් අර්ථකථනය නොකළ යුතුය."
      },
      {
        "word": "metaphor",
        "reading": "ම්එට්ඇෆ්ඔර්",
        "meaning": "උපමාව",
        "example": "A metaphor gives the text another layer of meaning.",
        "translation": "උපමාව පාඨයට අමතර අර්ථ ස්තරයක් එක් කරයි."
      },
      {
        "word": "figurative",
        "reading": "ෆ්ඉග්අර්ඇට්ඉව්එ",
        "meaning": "රූපක අර්ථයෙන් යුතු",
        "example": "A colloquial expression is not always suitable in a report.",
        "translation": "කථන භාෂා යෙදුමක් වාර්තාවකට සැමවිටම සුදුසු නොවේ."
      },
      {
        "word": "literal",
        "reading": "ල්ඉට්එර්ඇල්",
        "meaning": "වචනාර්ථය",
        "example": "Irony depends on context and tone.",
        "translation": "උපහාසය සන්දර්භය සහ ස්වරය මත රඳා පවතී."
      },
      {
        "word": "register",
        "reading": "ර්එග්ඉස්ට්එර්",
        "meaning": "භාෂා ශෛලිය",
        "example": "The report defines “register” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “භාෂා ශෛලිය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "allusion",
        "reading": "ඇල්ල්අස්ඉඔන්",
        "meaning": "සෘජු නොවන සඳහන",
        "example": "The authors use “allusion” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “සෘජු නොවන සඳහන” යන පදය භාවිත කරති."
      },
      {
        "word": "irony",
        "reading": "ඉර්ඔන්යි",
        "meaning": "උපහාසය",
        "example": "Understanding “irony” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “උපහාසය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "colloquial",
        "reading": "ක්ඔල්ල්ඔඅඉඇල්",
        "meaning": "කථන භාෂාවට අයත්",
        "example": "The conclusion explains how “colloquial” applies in this context.",
        "translation": "නිගමනයේදී “කථන භාෂාවට අයත්” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "ව්‍යවහාරික ප්‍රකාශ වචනාර්ථයෙන් පරිවර්තනය නොකර සන්දර්භය අනුව අර්ථය හඳුනාගන්න.",
    "examples": [
      {
        "text": "The expression should not be interpreted literally.",
        "reading": "ත්එ එප්ර්එස්ස්ඉඔන් ෂ්ඔඅල්ඩ් න්ඔට් බ්එ ඉන්ට්එර්ප්ර්එට්එඩ් ල්ඉට්එර්ඇල්ල්යි.",
        "meaning": "මෙම ප්‍රකාශය වචනාර්ථයෙන් අර්ථකථනය නොකළ යුතුය."
      },
      {
        "text": "A metaphor gives the text another layer of meaning.",
        "reading": "ඇ ම්එට්ඇෆ්ඔර් ග්ඉව්එස් ත්එ ට්එට් ඇන්ඔත්එර් ල්ඇයිඑර් ඔෆ් ම්එඇන්ඉං.",
        "meaning": "උපමාව පාඨයට අමතර අර්ථ ස්තරයක් එක් කරයි."
      },
      {
        "text": "A colloquial expression is not always suitable in a report.",
        "reading": "ඇ ක්ඔල්ල්ඔඅඉඇල් එප්ර්එස්ස්ඉඔන් ඉස් න්ඔට් ඇල්ව්ඇයිස් ස්අඉට්ඇබ්ල්එ ඉන් ඇ ර්එප්ඔර්ට්.",
        "meaning": "කථන භාෂා යෙදුමක් වාර්තාවකට සැමවිටම සුදුසු නොවේ."
      },
      {
        "text": "Irony depends on context and tone.",
        "reading": "ඉර්ඔන්යි ඩ්එප්එන්ඩ්ස් ඔන් ක්ඔන්ට්එට් ඇන්ඩ් ට්ඔන්එ.",
        "meaning": "උපහාසය සන්දර්භය සහ ස්වරය මත රඳා පවතී."
      }
    ],
    "dialogue": [
      {
        "text": "Is this idiom suitable for the report?",
        "meaning": "මෙම ව්‍යවහාරය වාර්තාවට සුදුසුද?"
      },
      {
        "text": "No, it is too informal.",
        "meaning": "නැහැ, එය ඉතා අවිධිමත්."
      },
      {
        "text": "How can we convey the same meaning?",
        "meaning": "එම අර්ථය ලබාදෙන්නේ කෙසේද?"
      },
      {
        "text": "With a neutral expression without a metaphor.",
        "meaning": "රූපකයක් නැති මධ්‍යස්ථ ප්‍රකාශයකින්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate interpretation.",
      "audio": "The expression should not be interpreted literally. A metaphor gives the text another layer of meaning. A colloquial expression is not always suitable in a report. Irony depends on context and tone.",
      "reading": "ත්එ එප්ර්එස්ස්ඉඔන් ෂ්ඔඅල්ඩ් න්ඔට් බ්එ ඉන්ට්එර්ප්ර්එට්එඩ් ල්ඉට්එර්ඇල්ල්යි. ඇ ම්එට්ඇෆ්ඔර් ග්ඉව්එස් ත්එ ට්එට් ඇන්ඔත්එර් ල්ඇයිඑර් ඔෆ් ම්එඇන්ඉං. ඇ ක්ඔල්ල්ඔඅඉඇල් එප්ර්එස්ස්ඉඔන් ඉස් න්ඔට් ඇල්ව්ඇයිස් ස්අඉට්ඇබ්ල්එ ඉන් ඇ ර්එප්ඔර්ට්. ඉර්ඔන්යි ඩ්එප්එන්ඩ්ස් ඔන් ක්ඔන්ට්එට් ඇන්ඩ් ට්ඔන්එ.",
      "options": [
        "All information is completely certain.",
        "Ниједан одговор није тачан.",
        "මෙම ප්‍රකාශය වචනාර්ථයෙන් අර්ථකථනය නොකළ යුතුය. උපමාව පාඨයට අමතර අර්ථ ස්තරයක් එක් කරයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson?",
        "options": [
          "literal",
          "idiom",
          "irony"
        ],
        "answer": 1,
        "explanation": "The first item is a key term."
      },
      {
        "prompt": "Choose the relevant specialist expression.",
        "options": [
          "metaphor",
          "colloquial",
          "register"
        ],
        "answer": 2,
        "explanation": "Check the vocabulary list for its meaning."
      },
      {
        "prompt": "What best supports a reliable conclusion?",
        "options": [
          "Clear criteria and verifiable evidence",
          "Omitting limitations",
          "Overgeneralising"
        ],
        "answer": 0,
        "explanation": "Conclusions should be based on evidence."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Present assumptions as facts",
          "State limitations openly",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated clearly."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l39",
    "unit": "C1 · Debate, rebuttal and balanced argument",
    "title": "C1 · 39 · Debate, rebuttal and balanced argument",
    "objective": "Before presenting a rebuttal, summarise the opposing view fairly and assess its evidence and limitations.",
    "vocabulary": [
      {
        "word": "counterargument",
        "reading": "ක්ඔඅන්ට්එර්ඇර්ග්අම්එන්ට්",
        "meaning": "ප්‍රතිතර්කය",
        "example": "Before rebutting, present the counterargument accurately.",
        "translation": "ප්‍රතිතර්කයට පිළිතුරු දීමට පෙර එය නිවැරදිව ඉදිරිපත් කළ යුතුය."
      },
      {
        "word": "rebuttal",
        "reading": "ර්එබ්අට්ට්ඇල්",
        "meaning": "ප්‍රතිතර්ක පිළිතුර",
        "example": "This evidence does not refute the underlying premise.",
        "translation": "මෙම සාක්ෂිය මූලික උපකල්පනය නිෂ්ප්‍රභ නොකරයි."
      },
      {
        "word": "premise",
        "reading": "ප්ර්එම්ඉස්එ",
        "meaning": "පූර්ව උපකල්පනය",
        "example": "The argument is persuasive but overlooks an exception.",
        "translation": "තර්කය ඒත්තු ගන්වන සුළු වුවත් වැදගත් ව්‍යතිරේකයක් නොසලකා හරියි."
      },
      {
        "word": "refute",
        "reading": "ර්එෆ්අට්එ",
        "meaning": "සාක්ෂි මඟින් නිෂ්ප්‍රභ කිරීම",
        "example": "A nuanced response acknowledges the strengths of the opposing view.",
        "translation": "සූක්ෂ්ම පිළිතුරක් විරුද්ධ මතයේ ශක්තිමත් පැතිද පිළිගනී."
      },
      {
        "word": "bias",
        "reading": "බ්ඉඇස්",
        "meaning": "පක්ෂපාතීත්වය",
        "example": "The report defines “bias” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “පක්ෂපාතීත්වය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "relevant",
        "reading": "ර්එල්එව්ඇන්ට්",
        "meaning": "අදාළ",
        "example": "The authors use “relevant” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “අදාළ” යන පදය භාවිත කරති."
      },
      {
        "word": "consistent",
        "reading": "ක්ඔන්ස්ඉස්ට්එන්ට්",
        "meaning": "අනුකූල",
        "example": "Understanding “consistent” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අනුකූල” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "nuanced",
        "reading": "න්අඇන්ක්එඩ්",
        "meaning": "සූක්ෂ්ම වෙනස්කම් සහිත",
        "example": "The conclusion explains how “nuanced” applies in this context.",
        "translation": "නිගමනයේදී “සූක්ෂ්ම වෙනස්කම් සහිත” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "ප්‍රතිතර්කයක් ඉදිරිපත් කිරීමට පෙර විරුද්ධ මතය සාධාරණව සාරාංශ කර එහි සාක්ෂි සහ සීමා පරීක්ෂා කරන්න.",
    "examples": [
      {
        "text": "Before rebutting, present the counterargument accurately.",
        "reading": "බ්එෆ්ඔර්එ ර්එබ්අට්ට්ඉං, ප්ර්එස්එන්ට් ත්එ ක්ඔඅන්ට්එර්ඇර්ග්අම්එන්ට් ඇක්ක්අර්ඇට්එල්යි.",
        "meaning": "ප්‍රතිතර්කයට පිළිතුරු දීමට පෙර එය නිවැරදිව ඉදිරිපත් කළ යුතුය."
      },
      {
        "text": "This evidence does not refute the underlying premise.",
        "reading": "ත්ඉස් එව්ඉඩ්එන්ක්එ ඩ්ඔඑස් න්ඔට් ර්එෆ්අට්එ ත්එ අන්ඩ්එර්ල්යිඉං ප්ර්එම්ඉස්එ.",
        "meaning": "මෙම සාක්ෂිය මූලික උපකල්පනය නිෂ්ප්‍රභ නොකරයි."
      },
      {
        "text": "The argument is persuasive but overlooks an exception.",
        "reading": "ත්එ ඇර්ග්අම්එන්ට් ඉස් ප්එර්ස්අඇස්ඉව්එ බ්අට් ඔව්එර්ල්උක්ස් ඇන් එක්එප්ෂන්.",
        "meaning": "තර්කය ඒත්තු ගන්වන සුළු වුවත් වැදගත් ව්‍යතිරේකයක් නොසලකා හරියි."
      },
      {
        "text": "A nuanced response acknowledges the strengths of the opposing view.",
        "reading": "ඇ න්අඇන්ක්එඩ් ර්එස්ප්ඔන්ස්එ ඇක්ක්න්ඔව්ල්එඩ්ග්එස් ත්එ ස්ට්ර්එංත්ස් ඔෆ් ත්එ ඔප්ප්ඔස්ඉං ව්ඉඑව්.",
        "meaning": "සූක්ෂ්ම පිළිතුරක් විරුද්ධ මතයේ ශක්තිමත් පැතිද පිළිගනී."
      }
    ],
    "dialogue": [
      {
        "text": "What is the strongest counterargument?",
        "meaning": "වඩාත් ශක්තිමත් ප්‍රතිතර්කය කුමක්ද?"
      },
      {
        "text": "Initial costs exceed the estimate.",
        "meaning": "ආරම්භක වියදම් ඇස්තමේන්තුවට වඩා වැඩියි."
      },
      {
        "text": "How should we answer that objection?",
        "meaning": "එම විරෝධයට පිළිතුරු දෙන්නේ කෙසේද?"
      },
      {
        "text": "Compare the cost with the long-term benefit.",
        "meaning": "වියදම දිගුකාලීන ප්‍රතිලාභය සමඟ සසඳන්න."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate interpretation.",
      "audio": "Before rebutting, present the counterargument accurately. This evidence does not refute the underlying premise. The argument is persuasive but overlooks an exception. A nuanced response acknowledges the strengths of the opposing view.",
      "reading": "බ්එෆ්ඔර්එ ර්එබ්අට්ට්ඉං, ප්ර්එස්එන්ට් ත්එ ක්ඔඅන්ට්එර්ඇර්ග්අම්එන්ට් ඇක්ක්අර්ඇට්එල්යි. ත්ඉස් එව්ඉඩ්එන්ක්එ ඩ්ඔඑස් න්ඔට් ර්එෆ්අට්එ ත්එ අන්ඩ්එර්ල්යිඉං ප්ර්එම්ඉස්එ. ත්එ ඇර්ග්අම්එන්ට් ඉස් ප්එර්ස්අඇස්ඉව්එ බ්අට් ඔව්එර්ල්උක්ස් ඇන් එක්එප්ෂන්. ඇ න්අඇන්ක්එඩ් ර්එස්ප්ඔන්ස්එ ඇක්ක්න්ඔව්ල්එඩ්ග්එස් ත්එ ස්ට්ර්එංත්ස් ඔෆ් ත්එ ඔප්ප්ඔස්ඉං ව්ඉඑව්.",
      "options": [
        "ප්‍රතිතර්කයට පිළිතුරු දීමට පෙර එය නිවැරදිව ඉදිරිපත් කළ යුතුය. මෙම සාක්ෂිය මූලික උපකල්පනය නිෂ්ප්‍රභ නොකරයි.",
        "All information is completely certain.",
        "Ниједан одговор није тачан."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson?",
        "options": [
          "refute",
          "counterargument",
          "consistent"
        ],
        "answer": 1,
        "explanation": "The first item is a key term."
      },
      {
        "prompt": "Choose the relevant specialist expression.",
        "options": [
          "rebuttal",
          "nuanced",
          "bias"
        ],
        "answer": 2,
        "explanation": "Check the vocabulary list for its meaning."
      },
      {
        "prompt": "What best supports a reliable conclusion?",
        "options": [
          "Clear criteria and verifiable evidence",
          "Omitting limitations",
          "Overgeneralising"
        ],
        "answer": 0,
        "explanation": "Conclusions should be based on evidence."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Present assumptions as facts",
          "State limitations openly",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated clearly."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l40",
    "unit": "C1 · Integrated professional project",
    "title": "C1 · 40 · Integrated professional project",
    "objective": "Define the problem in a complex task and integrate evidence, options, decisions, risks and implementation steps.",
    "vocabulary": [
      {
        "word": "brief",
        "reading": "බ්ර්ඉඑෆ්",
        "meaning": "කාර්ය සාරාංශය",
        "example": "The brief requires a cost-benefit analysis.",
        "translation": "කාර්ය සාරාංශය පිරිවැය සහ ප්‍රතිලාභ විශ්ලේෂණයක් ඉල්ලා සිටී."
      },
      {
        "word": "deliverable",
        "reading": "ඩ්එල්ඉව්එර්ඇබ්ල්එ",
        "meaning": "භාරදිය යුතු ප්‍රතිඵලය",
        "example": "Each stakeholder should understand their role.",
        "translation": "සෑම අදාළ පාර්ශ්වයක්ම තම භූමිකාව තේරුම් ගත යුතුය."
      },
      {
        "word": "milestone",
        "reading": "ම්ඉල්එස්ට්ඔන්එ",
        "meaning": "ප්‍රධාන අදියර",
        "example": "The recommendation must be linked to measurable objectives.",
        "translation": "නිර්දේශය මැනිය හැකි අරමුණු සමඟ සම්බන්ධ විය යුතුය."
      },
      {
        "word": "stakeholder",
        "reading": "ස්ට්ඇක්එහ්ඔල්ඩ්එර්",
        "meaning": "අදාළ පාර්ශ්වය",
        "example": "The final review checks outcomes and outstanding questions.",
        "translation": "අවසන් සමාලෝචනය ප්‍රතිඵල සහ ඉතිරි ප්‍රශ්න පරීක්ෂා කරයි."
      },
      {
        "word": "allocation",
        "reading": "ඇල්ල්ඔක්ඇෂන්",
        "meaning": "වෙන් කිරීම",
        "example": "The report defines “allocation” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “වෙන් කිරීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "execution",
        "reading": "එඑක්අෂන්",
        "meaning": "ක්‍රියාත්මක කිරීම",
        "example": "The authors use “execution” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ක්‍රියාත්මක කිරීම” යන පදය භාවිත කරති."
      },
      {
        "word": "review",
        "reading": "ර්එව්ඉඑව්",
        "meaning": "සමාලෝචනය",
        "example": "Understanding “review” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “සමාලෝචනය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "recommendation",
        "reading": "ර්එක්ඔම්ම්එන්ඩ්ඇෂන්",
        "meaning": "නිර්දේශය",
        "example": "The conclusion explains how “recommendation” applies in this context.",
        "translation": "නිගමනයේදී “නිර්දේශය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "සංකීර්ණ කාර්යයකදී ගැටලුව නිර්වචනය කර සාක්ෂි, විකල්ප, තීරණ, අවදානම් සහ ක්‍රියාමාර්ග එකට ඉදිරිපත් කරන්න.",
    "examples": [
      {
        "text": "The brief requires a cost-benefit analysis.",
        "reading": "ත්එ බ්ර්ඉඑෆ් ර්එඅඉර්එස් ඇ ක්ඔස්ට්-බ්එන්එෆ්ඉට් ඇන්ඇල්යිස්ඉස්.",
        "meaning": "කාර්ය සාරාංශය පිරිවැය සහ ප්‍රතිලාභ විශ්ලේෂණයක් ඉල්ලා සිටී."
      },
      {
        "text": "Each stakeholder should understand their role.",
        "reading": "එඇච් ස්ට්ඇක්එහ්ඔල්ඩ්එර් ෂ්ඔඅල්ඩ් අන්ඩ්එර්ස්ට්ඇන්ඩ් ත්එඉර් ර්ඔල්එ.",
        "meaning": "සෑම අදාළ පාර්ශ්වයක්ම තම භූමිකාව තේරුම් ගත යුතුය."
      },
      {
        "text": "The recommendation must be linked to measurable objectives.",
        "reading": "ත්එ ර්එක්ඔම්ම්එන්ඩ්ඇෂන් ම්අස්ට් බ්එ ල්ඉන්ක්එඩ් ට්ඔ ම්එඇස්අර්ඇබ්ල්එ ඔබ්ජ්එක්ට්ඉව්එස්.",
        "meaning": "නිර්දේශය මැනිය හැකි අරමුණු සමඟ සම්බන්ධ විය යුතුය."
      },
      {
        "text": "The final review checks outcomes and outstanding questions.",
        "reading": "ත්එ ෆ්ඉන්ඇල් ර්එව්ඉඑව් ච්එක්ක්ස් ඔඅට්ක්ඔම්එස් ඇන්ඩ් ඔඅට්ස්ට්ඇන්ඩ්ඉං අඑස්ෂන්ස්.",
        "meaning": "අවසන් සමාලෝචනය ප්‍රතිඵල සහ ඉතිරි ප්‍රශ්න පරීක්ෂා කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Who leads the final delivery?",
        "meaning": "අවසාන භාරදීම මෙහෙයවන්නේ කවුද?"
      },
      {
        "text": "Each team leads its part of the project.",
        "meaning": "සෑම කණ්ඩායමක්ම ව්‍යාපෘතියේ තම කොටස මෙහෙයවනවා."
      },
      {
        "text": "How do we track progress?",
        "meaning": "ප්‍රගතිය නිරීක්ෂණය කරන්නේ කෙසේද?"
      },
      {
        "text": "We review deadlines and results every week.",
        "meaning": "සෑම සතියකම කාලසීමා සහ ප්‍රතිඵල සමාලෝචනය කරනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate interpretation.",
      "audio": "The brief requires a cost-benefit analysis. Each stakeholder should understand their role. The recommendation must be linked to measurable objectives. The final review checks outcomes and outstanding questions.",
      "reading": "ත්එ බ්ර්ඉඑෆ් ර්එඅඉර්එස් ඇ ක්ඔස්ට්-බ්එන්එෆ්ඉට් ඇන්ඇල්යිස්ඉස්. එඇච් ස්ට්ඇක්එහ්ඔල්ඩ්එර් ෂ්ඔඅල්ඩ් අන්ඩ්එර්ස්ට්ඇන්ඩ් ත්එඉර් ර්ඔල්එ. ත්එ ර්එක්ඔම්ම්එන්ඩ්ඇෂන් ම්අස්ට් බ්එ ල්ඉන්ක්එඩ් ට්ඔ ම්එඇස්අර්ඇබ්ල්එ ඔබ්ජ්එක්ට්ඉව්එස්. ත්එ ෆ්ඉන්ඇල් ර්එව්ඉඑව් ච්එක්ක්ස් ඔඅට්ක්ඔම්එස් ඇන්ඩ් ඔඅට්ස්ට්ඇන්ඩ්ඉං අඑස්ෂන්ස්.",
      "options": [
        "All information is completely certain.",
        "කාර්ය සාරාංශය පිරිවැය සහ ප්‍රතිලාභ විශ්ලේෂණයක් ඉල්ලා සිටී. සෑම අදාළ පාර්ශ්වයක්ම තම භූමිකාව තේරුම් ගත යුතුය.",
        "Ниједан одговор није тачан."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson?",
        "options": [
          "stakeholder",
          "brief",
          "review"
        ],
        "answer": 1,
        "explanation": "The first item is a key term."
      },
      {
        "prompt": "Choose the relevant specialist expression.",
        "options": [
          "deliverable",
          "recommendation",
          "allocation"
        ],
        "answer": 2,
        "explanation": "Check the vocabulary list for its meaning."
      },
      {
        "prompt": "What best supports a reliable conclusion?",
        "options": [
          "Clear criteria and verifiable evidence",
          "Omitting limitations",
          "Overgeneralising"
        ],
        "answer": 0,
        "explanation": "Conclusions should be based on evidence."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Present assumptions as facts",
          "State limitations openly",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated clearly."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l41",
    "unit": "C1 · Strategic foresight and scenario planning",
    "title": "C1 · 41 · Strategic foresight and scenario planning",
    "objective": "Consider several possible future scenarios and explain the risks and preparedness measures.",
    "vocabulary": [
      {
        "word": "foresight",
        "reading": "ෆ්ඔර්එස්ඉග්හ්ට්",
        "meaning": "දුරදක්නා සැලසුම්කරණය",
        "example": "A credible scenario should state its assumptions.",
        "translation": "විශ්වාස කළ හැකි සිදුවීම් ආකෘතියක් එහි උපකල්පන සඳහන් කළ යුතුය."
      },
      {
        "word": "scenario",
        "reading": "ස්ක්එන්ඇර්ඉඔ",
        "meaning": "සිදුවිය හැකි තත්ත්වය",
        "example": "We need a contingency plan if demand falls.",
        "translation": "ඉල්ලුම අඩු වුවහොත් අපට හදිසි සැලැස්මක් අවශ්‍යය."
      },
      {
        "word": "assumption",
        "reading": "ඇස්ස්අම්ප්ෂන්",
        "meaning": "උපකල්පනය",
        "example": "Early indicators can reveal a change in direction.",
        "translation": "මුල් දර්ශක මඟින් දිශාවේ වෙනසක් හඳුනාගත හැකිය."
      },
      {
        "word": "plausible",
        "reading": "ප්ල්ඇඅස්ඉබ්ල්එ",
        "meaning": "විශ්වාස කළ හැකි",
        "example": "Strategic foresight prepares us for several plausible futures.",
        "translation": "උපායමාර්ගික දුරදක්නා බව සිදුවිය හැකි අනාගත කිහිපයකට සූදානම් කරයි."
      },
      {
        "word": "contingency",
        "reading": "ක්ඔන්ට්ඉන්ග්එන්ක්යි",
        "meaning": "හදිසි සැලැස්ම",
        "example": "The report defines “contingency” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “හදිසි සැලැස්ම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "indicator",
        "reading": "ඉන්ඩ්ඉක්ඇට්ඔර්",
        "meaning": "දර්ශකය",
        "example": "The authors use “indicator” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “දර්ශකය” යන පදය භාවිත කරති."
      },
      {
        "word": "resilience",
        "reading": "ර්එස්ඉල්ඉඑන්ක්එ",
        "meaning": "ඔරොත්තු දීමේ හැකියාව",
        "example": "Understanding “resilience” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “ඔරොත්තු දීමේ හැකියාව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "horizon",
        "reading": "හ්ඔර්ඉස්ඔන්",
        "meaning": "කාල පරාසය",
        "example": "The conclusion explains how “horizon” applies in this context.",
        "translation": "නිගමනයේදී “කාල පරාසය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Use qualified claims, precise linking expressions and explicit limitations. Distinguish evidence from interpretation, and choose a level of certainty that the available information can support.",
    "examples": [
      {
        "text": "A credible scenario should state its assumptions.",
        "reading": "ඇ ක්ර්එඩ්ඉබ්ල්එ ස්ක්එන්ඇර්ඉඔ ෂ්ඔඅල්ඩ් ස්ට්ඇට්එ ඉට්ස් ඇස්ස්අම්ප්ට්ඉඔන්ස්.",
        "meaning": "විශ්වාස කළ හැකි සිදුවීම් ආකෘතියක් එහි උපකල්පන සඳහන් කළ යුතුය."
      },
      {
        "text": "We need a contingency plan if demand falls.",
        "reading": "ව්එ න්ඊඩ් ඇ ක්ඔන්ට්ඉන්ග්එන්ක්යි ප්ල්ඇන් ඉෆ් ඩ්එම්ඇන්ඩ් ෆ්ඇල්ල්ස්.",
        "meaning": "ඉල්ලුම අඩු වුවහොත් අපට හදිසි සැලැස්මක් අවශ්‍යය."
      },
      {
        "text": "Early indicators can reveal a change in direction.",
        "reading": "එඇර්ල්යි ඉන්ඩ්ඉක්ඇට්ඔර්ස් ක්ඇන් ර්එව්එඇල් ඇ ච්ඇන්ග්එ ඉන් ඩ්ඉර්එක්ෂන්.",
        "meaning": "මුල් දර්ශක මඟින් දිශාවේ වෙනසක් හඳුනාගත හැකිය."
      },
      {
        "text": "Strategic foresight prepares us for several plausible futures.",
        "reading": "ස්ට්ර්ඇට්එග්ඉක් ෆ්ඔර්එස්ඉග්හ්ට් ප්ර්එප්ඇර්එස් අස් ෆ්ඔර් ස්එව්එර්ඇල් ප්ල්ඇඅස්ඉබ්ල්එ ෆ්අට්අර්එස්.",
        "meaning": "උපායමාර්ගික දුරදක්නා බව සිදුවිය හැකි අනාගත කිහිපයකට සූදානම් කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Which future scenarios should we consider?",
        "reading": "ව්හ්ඉච් ෆ්අට්අර්එ ස්ක්එන්ඇර්ඉඔස් ෂ්ඔඅල්ඩ් ව්එ ක්ඔන්ස්ඉඩ්එර්?",
        "meaning": "අප සලකා බැලිය යුතු අනාගත තත්ත්ව මොනවාද?"
      },
      {
        "text": "At least three, including a difficult one.",
        "reading": "ඇට් ල්එඇස්ට් ත්ර්ඊ, ඉන්ක්ල්අඩ්ඉං ඇ ඩ්ඉෆ්ෆ්ඉක්අල්ට් ඔන්එ.",
        "meaning": "අභියෝගාත්මක එකක්ද ඇතුළුව අවම වශයෙන් තුනක්."
      },
      {
        "text": "What would signal that it is becoming likely?",
        "reading": "ව්හ්ඇට් ව්ඔඅල්ඩ් ස්ඉග්න්ඇල් ත්ඇට් ඉට් ඉස් බ්එක්ඔම්ඉං ල්ඉක්එල්යි?",
        "meaning": "එය සිදුවීමට ඉඩ ඇති බව පෙන්වන්නේ කුමක්ද?"
      },
      {
        "text": "We should monitor costs, demand and regulation.",
        "reading": "ව්එ ෂ්ඔඅල්ඩ් ම්ඔන්ඉට්ඔර් ක්ඔස්ට්ස්, ඩ්එම්ඇන්ඩ් ඇන්ඩ් ර්එග්අල්ඇෂන්.",
        "meaning": "පිරිවැය, ඉල්ලුම සහ නියාමනය නිරීක්ෂණය කළ යුතුය."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate interpretation.",
      "audio": "A credible scenario should state its assumptions. We need a contingency plan if demand falls. Early indicators can reveal a change in direction. Strategic foresight prepares us for several plausible futures.",
      "reading": "ඇ ක්ර්එඩ්ඉබ්ල්එ ස්ක්එන්ඇර්ඉඔ ෂ්ඔඅල්ඩ් ස්ට්ඇට්එ ඉට්ස් ඇස්ස්අම්ප්ට්ඉඔන්ස්. ව්එ න්ඊඩ් ඇ ක්ඔන්ට්ඉන්ග්එන්ක්යි ප්ල්ඇන් ඉෆ් ඩ්එම්ඇන්ඩ් ෆ්ඇල්ල්ස්. එඇර්ල්යි ඉන්ඩ්ඉක්ඇට්ඔර්ස් ක්ඇන් ර්එව්එඇල් ඇ ච්ඇන්ග්එ ඉන් ඩ්ඉර්එක්ෂන්. ස්ට්ර්ඇට්එග්ඉක් ෆ්ඔර්එස්ඉග්හ්ට් ප්ර්එප්ඇර්එස් අස් ෆ්ඔර් ස්එව්එර්ඇල් ප්ල්ඇඅස්ඉබ්ල්එ ෆ්අට්අර්එස්.",
      "options": [
        "All claims are completely certain.",
        "විශ්වාස කළ හැකි සිදුවීම් ආකෘතියක් එහි උපකල්පන සඳහන් කළ යුතුය. ඉල්ලුම අඩු වුවහොත් අපට හදිසි සැලැස්මක් අවශ්‍යය.",
        "No interpretation is possible."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson?",
        "options": [
          "scenario",
          "foresight",
          "assumption"
        ],
        "answer": 1,
        "explanation": "The first term is a key concept in this topic."
      },
      {
        "prompt": "Choose another relevant specialist expression.",
        "options": [
          "plausible",
          "indicator",
          "contingency"
        ],
        "answer": 2,
        "explanation": "Review the vocabulary list for its meaning."
      },
      {
        "prompt": "What best supports a reliable conclusion?",
        "options": [
          "Clear criteria and verifiable evidence",
          "Omitting limitations",
          "Overgeneralising"
        ],
        "answer": 0,
        "explanation": "Conclusions should be based on evidence."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Present assumptions as facts",
          "State limitations openly",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated clearly."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l42",
    "unit": "C1 · Advanced negotiation and diplomatic compromise",
    "title": "C1 · 42 · Advanced negotiation and diplomatic compromise",
    "objective": "Identify competing interests and negotiate a fair compromise with clear conditions.",
    "vocabulary": [
      {
        "word": "concession",
        "reading": "ක්ඔන්ක්එස්ස්ඉඔන්",
        "meaning": "සහනයක් ලබාදීම",
        "example": "A limited concession may unlock the negotiations.",
        "translation": "සීමිත සහනයක් සාකච්ඡා ඉදිරියට ගෙන යා හැකිය."
      },
      {
        "word": "leverage",
        "reading": "ල්එව්එර්ඇග්එ",
        "meaning": "සාකච්ඡා බලය",
        "example": "Both teams have a clear mandate.",
        "translation": "කණ්ඩායම් දෙකටම පැහැදිලි බලතල ඇත."
      },
      {
        "word": "mandate",
        "reading": "ම්ඇන්ඩ්ඇට්එ",
        "meaning": "ලබාදුන් බලතල",
        "example": "The counterproposal addresses our main concern.",
        "translation": "ප්‍රතියෝජනාව අපගේ ප්‍රධාන සැලකිල්ලට පිළිතුරු දෙයි."
      },
      {
        "word": "trade-off",
        "reading": "ට්ර්ඇඩ්එ-ඔෆ්ෆ්",
        "meaning": "එකක් වෙනුවට අනෙකක් තෝරාගැනීම",
        "example": "The agreement becomes binding once both parties sign.",
        "translation": "පාර්ශ්ව දෙකම අත්සන් කළ පසු ගිවිසුම බැඳී පවතී."
      },
      {
        "word": "deadlock",
        "reading": "ඩ්එඇඩ්ල්ඔක්ක්",
        "meaning": "අවහිර තත්ත්වය",
        "example": "The report defines “deadlock” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “අවහිර තත්ත්වය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "counterproposal",
        "reading": "ක්ඔඅන්ට්එර්ප්ර්ඔප්ඔස්ඇල්",
        "meaning": "ප්‍රතියෝජනාව",
        "example": "The authors use “counterproposal” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ප්‍රතියෝජනාව” යන පදය භාවිත කරති."
      },
      {
        "word": "mutual",
        "reading": "ම්අට්අඇල්",
        "meaning": "අන්‍යෝන්‍ය",
        "example": "Understanding “mutual” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අන්‍යෝන්‍ය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "binding",
        "reading": "බ්ඉන්ඩ්ඉං",
        "meaning": "බැඳී පවතින",
        "example": "The conclusion explains how “binding” applies in this context.",
        "translation": "නිගමනයේදී “බැඳී පවතින” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Use qualified claims, precise linking expressions and explicit limitations. Distinguish evidence from interpretation, and choose a level of certainty that the available information can support.",
    "examples": [
      {
        "text": "A limited concession may unlock the negotiations.",
        "reading": "ඇ ල්ඉම්ඉට්එඩ් ක්ඔන්ක්එස්ස්ඉඔන් ම්ඇයි අන්ල්ඔක්ක් ත්එ න්එග්ඔට්ඉඇට්ඉඔන්ස්.",
        "meaning": "සීමිත සහනයක් සාකච්ඡා ඉදිරියට ගෙන යා හැකිය."
      },
      {
        "text": "Both teams have a clear mandate.",
        "reading": "බ්ඔත් ට්එඇම්ස් හ්ඇව්එ ඇ ක්ල්එඇර් ම්ඇන්ඩ්ඇට්එ.",
        "meaning": "කණ්ඩායම් දෙකටම පැහැදිලි බලතල ඇත."
      },
      {
        "text": "The counterproposal addresses our main concern.",
        "reading": "ත්එ ක්ඔඅන්ට්එර්ප්ර්ඔප්ඔස්ඇල් ඇඩ්ඩ්ර්එස්ස්එස් ඔඅර් ම්ඇඉන් ක්ඔන්ක්එර්න්.",
        "meaning": "ප්‍රතියෝජනාව අපගේ ප්‍රධාන සැලකිල්ලට පිළිතුරු දෙයි."
      },
      {
        "text": "The agreement becomes binding once both parties sign.",
        "reading": "ත්එ ඇග්ර්ඊම්එන්ට් බ්එක්ඔම්එස් බ්ඉන්ඩ්ඉං ඔන්ක්එ බ්ඔත් ප්ඇර්ට්ඉඑස් ස්ඉග්න්.",
        "meaning": "පාර්ශ්ව දෙකම අත්සන් කළ පසු ගිවිසුම බැඳී පවතී."
      }
    ],
    "dialogue": [
      {
        "text": "We seem to have reached a deadlock.",
        "reading": "ව්එ ස්ඊම් ට්ඔ හ්ඇව්එ ර්එඇච්එඩ් ඇ ඩ්එඇඩ්ල්ඔක්ක්.",
        "meaning": "අපි සාකච්ඡා අවහිරයකට පැමිණ ඇති බව පෙනේ."
      },
      {
        "text": "Could a phased arrangement help?",
        "reading": "ක්ඔඅල්ඩ් ඇ ෆ්ඇස්එඩ් ඇර්ර්ඇන්ග්එම්එන්ට් හ්එල්ප්?",
        "meaning": "අදියර කිහිපයකින් ක්‍රියාත්මක කරන එකඟතාවක් උපකාරී වේවිද?"
      },
      {
        "text": "That is possible if the review clause is mutual.",
        "reading": "ත්ඇට් ඉස් ප්ඔස්ස්ඉබ්ල්එ ඉෆ් ත්එ ර්එව්ඉඑව් ක්ල්ඇඅස්එ ඉස් ම්අට්අඇල්.",
        "meaning": "සමාලෝචන වගන්තිය අන්‍යෝන්‍ය නම් එය කළ හැකිය."
      },
      {
        "text": "Let us record the revised terms in writing.",
        "reading": "ල්එට් අස් ර්එක්ඔර්ඩ් ත්එ ර්එව්ඉස්එඩ් ට්එර්ම්ස් ඉන් ව්ර්ඉට්ඉං.",
        "meaning": "සංශෝධිත කොන්දේසි ලිඛිතව සටහන් කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate interpretation.",
      "audio": "A limited concession may unlock the negotiations. Both teams have a clear mandate. The counterproposal addresses our main concern. The agreement becomes binding once both parties sign.",
      "reading": "ඇ ල්ඉම්ඉට්එඩ් ක්ඔන්ක්එස්ස්ඉඔන් ම්ඇයි අන්ල්ඔක්ක් ත්එ න්එග්ඔට්ඉඇට්ඉඔන්ස්. බ්ඔත් ට්එඇම්ස් හ්ඇව්එ ඇ ක්ල්එඇර් ම්ඇන්ඩ්ඇට්එ. ත්එ ක්ඔඅන්ට්එර්ප්ර්ඔප්ඔස්ඇල් ඇඩ්ඩ්ර්එස්ස්එස් ඔඅර් ම්ඇඉන් ක්ඔන්ක්එර්න්. ත්එ ඇග්ර්ඊම්එන්ට් බ්එක්ඔම්එස් බ්ඉන්ඩ්ඉං ඔන්ක්එ බ්ඔත් ප්ඇර්ට්ඉඑස් ස්ඉග්න්.",
      "options": [
        "All claims are completely certain.",
        "No interpretation is possible.",
        "සීමිත සහනයක් සාකච්ඡා ඉදිරියට ගෙන යා හැකිය. කණ්ඩායම් දෙකටම පැහැදිලි බලතල ඇත."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson?",
        "options": [
          "leverage",
          "concession",
          "mandate"
        ],
        "answer": 1,
        "explanation": "The first term is a key concept in this topic."
      },
      {
        "prompt": "Choose another relevant specialist expression.",
        "options": [
          "trade-off",
          "counterproposal",
          "deadlock"
        ],
        "answer": 2,
        "explanation": "Review the vocabulary list for its meaning."
      },
      {
        "prompt": "What best supports a reliable conclusion?",
        "options": [
          "Clear criteria and verifiable evidence",
          "Omitting limitations",
          "Overgeneralising"
        ],
        "answer": 0,
        "explanation": "Conclusions should be based on evidence."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Present assumptions as facts",
          "State limitations openly",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated clearly."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l43",
    "unit": "C1 · Corporate governance and board oversight",
    "title": "C1 · 43 · Corporate governance and board oversight",
    "objective": "Explain the distinction between governance duties, oversight and accountability.",
    "vocabulary": [
      {
        "word": "oversight",
        "reading": "ඔව්එර්ස්ඉග්හ්ට්",
        "meaning": "අධීක්ෂණය",
        "example": "The board is responsible for effective oversight.",
        "translation": "අධ්‍යක්ෂ මණ්ඩලය ඵලදායී අධීක්ෂණයට වගකිව යුතුය."
      },
      {
        "word": "fiduciary",
        "reading": "ෆ්ඉඩ්අක්ඉඇර්යි",
        "meaning": "විශ්වාස භාරකාර",
        "example": "Directors must disclose conflicts of interest.",
        "translation": "අධ්‍යක්ෂවරුන් අවශ්‍යතා ගැටුම් හෙළි කළ යුතුය."
      },
      {
        "word": "disclosure",
        "reading": "ඩ්ඉස්ක්ල්ඔස්අර්එ",
        "meaning": "තොරතුරු හෙළිදරව් කිරීම",
        "example": "An audit trail supports transparent decisions.",
        "translation": "විගණන සටහන් මාර්ගය විනිවිද පෙනෙන තීරණවලට සහාය වේ."
      },
      {
        "word": "remuneration",
        "reading": "ර්එම්අන්එර්ඇෂන්",
        "meaning": "පාරිතෝෂිකය",
        "example": "Remuneration should be linked to long-term performance.",
        "translation": "පාරිතෝෂිකය දිගුකාලීන කාර්යසාධනයට සම්බන්ධ කළ යුතුය."
      },
      {
        "word": "independence",
        "reading": "ඉන්ඩ්එප්එන්ඩ්එන්ක්එ",
        "meaning": "ස්වාධීනත්වය",
        "example": "The report defines “independence” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ස්වාධීනත්වය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "audit trail",
        "reading": "ඇඅඩ්ඉට් ට්ර්ඇඉල්",
        "meaning": "විගණන සටහන් මාර්ගය",
        "example": "The authors use “audit trail” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “විගණන සටහන් මාර්ගය” යන පදය භාවිත කරති."
      },
      {
        "word": "accountability",
        "reading": "ඇක්ක්ඔඅන්ට්ඇබ්ඉල්ඉට්යි",
        "meaning": "වගවීම",
        "example": "Understanding “accountability” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “වගවීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "conflict of interest",
        "reading": "ක්ඔන්ෆ්ල්ඉක්ට් ඔෆ් ඉන්ට්එර්එස්ට්",
        "meaning": "අවශ්‍යතා ගැටුම",
        "example": "The conclusion explains how “conflict of interest” applies in this context.",
        "translation": "නිගමනයේදී “අවශ්‍යතා ගැටුම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Use qualified claims, precise linking expressions and explicit limitations. Distinguish evidence from interpretation, and choose a level of certainty that the available information can support.",
    "examples": [
      {
        "text": "The board is responsible for effective oversight.",
        "reading": "ත්එ බ්ඔඇර්ඩ් ඉස් ර්එස්ප්ඔන්ස්ඉබ්ල්එ ෆ්ඔර් එෆ්ෆ්එක්ට්ඉව්එ ඔව්එර්ස්ඉග්හ්ට්.",
        "meaning": "අධ්‍යක්ෂ මණ්ඩලය ඵලදායී අධීක්ෂණයට වගකිව යුතුය."
      },
      {
        "text": "Directors must disclose conflicts of interest.",
        "reading": "ඩ්ඉර්එක්ට්ඔර්ස් ම්අස්ට් ඩ්ඉස්ක්ල්ඔස්එ ක්ඔන්ෆ්ල්ඉක්ට්ස් ඔෆ් ඉන්ට්එර්එස්ට්.",
        "meaning": "අධ්‍යක්ෂවරුන් අවශ්‍යතා ගැටුම් හෙළි කළ යුතුය."
      },
      {
        "text": "An audit trail supports transparent decisions.",
        "reading": "ඇන් ඇඅඩ්ඉට් ට්ර්ඇඉල් ස්අප්ප්ඔර්ට්ස් ට්ර්ඇන්ස්ප්ඇර්එන්ට් ඩ්එක්ඉස්ඉඔන්ස්.",
        "meaning": "විගණන සටහන් මාර්ගය විනිවිද පෙනෙන තීරණවලට සහාය වේ."
      },
      {
        "text": "Remuneration should be linked to long-term performance.",
        "reading": "ර්එම්අන්එර්ඇෂන් ෂ්ඔඅල්ඩ් බ්එ ල්ඉන්ක්එඩ් ට්ඔ ල්ඔන්ග්-ට්එර්ම් ප්එර්ෆ්ඔර්ම්ඇන්ක්එ.",
        "meaning": "පාරිතෝෂිකය දිගුකාලීන කාර්යසාධනයට සම්බන්ධ කළ යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Has the board reviewed the risk register?",
        "reading": "හ්ඇස් ත්එ බ්ඔඇර්ඩ් ර්එව්ඉඑව්එඩ් ත්එ ර්ඉස්ක් ර්එග්ඉස්ට්එර්?",
        "meaning": "අධ්‍යක්ෂ මණ්ඩලය අවදානම් ලේඛනය සමාලෝචනය කළාද?"
      },
      {
        "text": "Yes, and the unresolved items are documented.",
        "reading": "යිඑස්, ඇන්ඩ් ත්එ අන්ර්එස්ඔල්ව්එඩ් ඉට්එම්ස් ඇර්එ ඩ්ඔක්අම්එන්ට්එඩ්.",
        "meaning": "ඔව්, විසඳී නැති කරුණු ලේඛනගත කර ඇත."
      },
      {
        "text": "Were all relevant interests disclosed?",
        "reading": "ව්එර්එ ඇල්ල් ර්එල්එව්ඇන්ට් ඉන්ට්එර්එස්ට්ස් ඩ්ඉස්ක්ල්ඔස්එඩ්?",
        "meaning": "අදාළ සියලු අවශ්‍යතා හෙළි කළාද?"
      },
      {
        "text": "The declarations are included in the meeting record.",
        "reading": "ත්එ ඩ්එක්ල්ඇර්ඇට්ඉඔන්ස් ඇර්එ ඉන්ක්ල්අඩ්එඩ් ඉන් ත්එ ම්ඊට්ඉං ර්එක්ඔර්ඩ්.",
        "meaning": "ප්‍රකාශ රැස්වීම් වාර්තාවට ඇතුළත් කර ඇත."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate interpretation.",
      "audio": "The board is responsible for effective oversight. Directors must disclose conflicts of interest. An audit trail supports transparent decisions. Remuneration should be linked to long-term performance.",
      "reading": "ත්එ බ්ඔඇර්ඩ් ඉස් ර්එස්ප්ඔන්ස්ඉබ්ල්එ ෆ්ඔර් එෆ්ෆ්එක්ට්ඉව්එ ඔව්එර්ස්ඉග්හ්ට්. ඩ්ඉර්එක්ට්ඔර්ස් ම්අස්ට් ඩ්ඉස්ක්ල්ඔස්එ ක්ඔන්ෆ්ල්ඉක්ට්ස් ඔෆ් ඉන්ට්එර්එස්ට්. ඇන් ඇඅඩ්ඉට් ට්ර්ඇඉල් ස්අප්ප්ඔර්ට්ස් ට්ර්ඇන්ස්ප්ඇර්එන්ට් ඩ්එක්ඉස්ඉඔන්ස්. ර්එම්අන්එර්ඇෂන් ෂ්ඔඅල්ඩ් බ්එ ල්ඉන්ක්එඩ් ට්ඔ ල්ඔන්ග්-ට්එර්ම් ප්එර්ෆ්ඔර්ම්ඇන්ක්එ.",
      "options": [
        "අධ්‍යක්ෂ මණ්ඩලය ඵලදායී අධීක්ෂණයට වගකිව යුතුය. අධ්‍යක්ෂවරුන් අවශ්‍යතා ගැටුම් හෙළි කළ යුතුය.",
        "All claims are completely certain.",
        "No interpretation is possible."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson?",
        "options": [
          "fiduciary",
          "oversight",
          "disclosure"
        ],
        "answer": 1,
        "explanation": "The first term is a key concept in this topic."
      },
      {
        "prompt": "Choose another relevant specialist expression.",
        "options": [
          "remuneration",
          "audit trail",
          "independence"
        ],
        "answer": 2,
        "explanation": "Review the vocabulary list for its meaning."
      },
      {
        "prompt": "What best supports a reliable conclusion?",
        "options": [
          "Clear criteria and verifiable evidence",
          "Omitting limitations",
          "Overgeneralising"
        ],
        "answer": 0,
        "explanation": "Conclusions should be based on evidence."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Present assumptions as facts",
          "State limitations openly",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated clearly."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l44",
    "unit": "C1 · Climate adaptation and environmental policy",
    "title": "C1 · 44 · Climate adaptation and environmental policy",
    "objective": "Discuss climate risks, adaptation and policy measures.",
    "vocabulary": [
      {
        "word": "adaptation",
        "reading": "ඇඩ්ඇප්ට්ඇෂන්",
        "meaning": "අනුවර්තනය",
        "example": "Adaptation reduces the impact of unavoidable changes.",
        "translation": "අනුවර්තනය වැළැක්විය නොහැකි වෙනස්කම්වල බලපෑම අඩු කරයි."
      },
      {
        "word": "mitigation",
        "reading": "ම්ඉට්ඉග්ඇෂන්",
        "meaning": "බලපෑම අවම කිරීම",
        "example": "The policy combines mitigation with local resilience.",
        "translation": "ප්‍රතිපත්තිය බලපෑම අවම කිරීම දේශීය ඔරොත්තු දීම සමඟ එක් කරයි."
      },
      {
        "word": "exposure",
        "reading": "එක්ස්ප්ඔස්අර්එ",
        "meaning": "නිරාවරණය",
        "example": "Biodiversity loss can increase ecosystem vulnerability.",
        "translation": "ජෛව විවිධත්වය අහිමි වීම පරිසර පද්ධතියේ අවදානම වැඩි කළ හැකිය."
      },
      {
        "word": "vulnerability",
        "reading": "ව්අල්න්එර්ඇබ්ඉල්ඉට්යි",
        "meaning": "අවදානමට ලක්වීමේ හැකියාව",
        "example": "Emissions must be measured against a clear baseline.",
        "translation": "විමෝචන පැහැදිලි මූලික මට්ටමකට සාපේක්ෂව මැනිය යුතුය."
      },
      {
        "word": "biodiversity",
        "reading": "බ්ඉඔඩ්ඉව්එර්ස්ඉට්යි",
        "meaning": "ජෛව විවිධත්වය",
        "example": "The report defines “biodiversity” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ජෛව විවිධත්වය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "emissions",
        "reading": "එම්ඉස්ස්ඉඔන්ස්",
        "meaning": "විමෝචන",
        "example": "The authors use “emissions” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “විමෝචන” යන පදය භාවිත කරති."
      },
      {
        "word": "stewardship",
        "reading": "ස්ට්එව්ඇර්ඩ්ෂ්ඉප්",
        "meaning": "භාරකාරී කළමනාකරණය",
        "example": "Understanding “stewardship” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “භාරකාරී කළමනාකරණය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "threshold",
        "reading": "ත්ර්එෂ්ඔල්ඩ්",
        "meaning": "සීමා අගය",
        "example": "The conclusion explains how “threshold” applies in this context.",
        "translation": "නිගමනයේදී “සීමා අගය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Use qualified claims, precise linking expressions and explicit limitations. Distinguish evidence from interpretation, and choose a level of certainty that the available information can support.",
    "examples": [
      {
        "text": "Adaptation reduces the impact of unavoidable changes.",
        "reading": "ඇඩ්ඇප්ට්ඇෂන් ර්එඩ්අක්එස් ත්එ ඉම්ප්ඇක්ට් ඔෆ් අන්ඇව්ඔඉඩ්ඇබ්ල්එ ච්ඇන්ග්එස්.",
        "meaning": "අනුවර්තනය වැළැක්විය නොහැකි වෙනස්කම්වල බලපෑම අඩු කරයි."
      },
      {
        "text": "The policy combines mitigation with local resilience.",
        "reading": "ත්එ ප්ඔල්ඉක්යි ක්ඔම්බ්ඉන්එස් ම්ඉට්ඉග්ඇෂන් ව්ඉත් ල්ඔක්ඇල් ර්එස්ඉල්ඉඑන්ක්එ.",
        "meaning": "ප්‍රතිපත්තිය බලපෑම අවම කිරීම දේශීය ඔරොත්තු දීම සමඟ එක් කරයි."
      },
      {
        "text": "Biodiversity loss can increase ecosystem vulnerability.",
        "reading": "බ්ඉඔඩ්ඉව්එර්ස්ඉට්යි ල්ඔස්ස් ක්ඇන් ඉන්ක්ර්එඇස්එ එක්ඔස්යිස්ට්එම් ව්අල්න්එර්ඇබ්ඉල්ඉට්යි.",
        "meaning": "ජෛව විවිධත්වය අහිමි වීම පරිසර පද්ධතියේ අවදානම වැඩි කළ හැකිය."
      },
      {
        "text": "Emissions must be measured against a clear baseline.",
        "reading": "එම්ඉස්ස්ඉඔන්ස් ම්අස්ට් බ්එ ම්එඇස්අර්එඩ් ඇග්ඇඉන්ස්ට් ඇ ක්ල්එඇර් බ්ඇස්එල්ඉන්එ.",
        "meaning": "විමෝචන පැහැදිලි මූලික මට්ටමකට සාපේක්ෂව මැනිය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Which communities face the greatest exposure?",
        "reading": "ව්හ්ඉච් ක්ඔම්ම්අන්ඉට්ඉඑස් ෆ්ඇක්එ ත්එ ග්ර්එඇට්එස්ට් එක්ස්ප්ඔස්අර්එ?",
        "meaning": "වැඩිම නිරාවරණයකට මුහුණ දෙන්නේ කුමන ප්‍රජාවන්ද?"
      },
      {
        "text": "Low-lying areas are particularly vulnerable.",
        "reading": "ල්ඔව්-ල්යිඉං ඇර්එඇස් ඇර්එ ප්ඇර්ට්ඉක්අල්ඇර්ල්යි ව්අල්න්එර්ඇබ්ල්එ.",
        "meaning": "පහත් බිම් ප්‍රදේශ විශේෂයෙන් අවදානමට ලක්විය හැකිය."
      },
      {
        "text": "Can the programme address both adaptation and mitigation?",
        "reading": "ක්ඇන් ත්එ ප්ර්ඔග්ර්ඇම්ම්එ ඇඩ්ඩ්ර්එස්ස් බ්ඔත් ඇඩ්ඇප්ට්ඇෂන් ඇන්ඩ් ම්ඉට්ඉග්ඇෂන්?",
        "meaning": "වැඩසටහනට අනුවර්තනය සහ බලපෑම අවම කිරීම දෙකම ඇතුළත් කළ හැකිද?"
      },
      {
        "text": "Yes, but the targets need measurable indicators.",
        "reading": "යිඑස්, බ්අට් ත්එ ට්ඇර්ග්එට්ස් න්ඊඩ් ම්එඇස්අර්ඇබ්ල්එ ඉන්ඩ්ඉක්ඇට්ඔර්ස්.",
        "meaning": "ඔව්, නමුත් ඉලක්ක මැනිය හැකි දර්ශක අවශ්‍යය."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate interpretation.",
      "audio": "Adaptation reduces the impact of unavoidable changes. The policy combines mitigation with local resilience. Biodiversity loss can increase ecosystem vulnerability. Emissions must be measured against a clear baseline.",
      "reading": "ඇඩ්ඇප්ට්ඇෂන් ර්එඩ්අක්එස් ත්එ ඉම්ප්ඇක්ට් ඔෆ් අන්ඇව්ඔඉඩ්ඇබ්ල්එ ච්ඇන්ග්එස්. ත්එ ප්ඔල්ඉක්යි ක්ඔම්බ්ඉන්එස් ම්ඉට්ඉග්ඇෂන් ව්ඉත් ල්ඔක්ඇල් ර්එස්ඉල්ඉඑන්ක්එ. බ්ඉඔඩ්ඉව්එර්ස්ඉට්යි ල්ඔස්ස් ක්ඇන් ඉන්ක්ර්එඇස්එ එක්ඔස්යිස්ට්එම් ව්අල්න්එර්ඇබ්ඉල්ඉට්යි. එම්ඉස්ස්ඉඔන්ස් ම්අස්ට් බ්එ ම්එඇස්අර්එඩ් ඇග්ඇඉන්ස්ට් ඇ ක්ල්එඇර් බ්ඇස්එල්ඉන්එ.",
      "options": [
        "All claims are completely certain.",
        "අනුවර්තනය වැළැක්විය නොහැකි වෙනස්කම්වල බලපෑම අඩු කරයි. ප්‍රතිපත්තිය බලපෑම අවම කිරීම දේශීය ඔරොත්තු දීම සමඟ එක් කරයි.",
        "No interpretation is possible."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson?",
        "options": [
          "mitigation",
          "adaptation",
          "exposure"
        ],
        "answer": 1,
        "explanation": "The first term is a key concept in this topic."
      },
      {
        "prompt": "Choose another relevant specialist expression.",
        "options": [
          "vulnerability",
          "emissions",
          "biodiversity"
        ],
        "answer": 2,
        "explanation": "Review the vocabulary list for its meaning."
      },
      {
        "prompt": "What best supports a reliable conclusion?",
        "options": [
          "Clear criteria and verifiable evidence",
          "Omitting limitations",
          "Overgeneralising"
        ],
        "answer": 0,
        "explanation": "Conclusions should be based on evidence."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Present assumptions as facts",
          "State limitations openly",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated clearly."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l45",
    "unit": "C1 · Digital transformation and organisational change",
    "title": "C1 · 45 · Digital transformation and organisational change",
    "objective": "Evaluate how technological change affects organisational processes and employees.",
    "vocabulary": [
      {
        "word": "transformation",
        "reading": "ට්ර්ඇන්ස්ෆ්ඔර්ම්ඇෂන්",
        "meaning": "පරිවර්තනය",
        "example": "Interoperability is essential when systems are integrated.",
        "translation": "පද්ධති ඒකාබද්ධ කරන විට අන්තර්ක්‍රියා හැකියාව අත්‍යවශ්‍යය."
      },
      {
        "word": "interoperability",
        "reading": "ඉන්ට්එර්ඔප්එර්ඇබ්ඉල්ඉට්යි",
        "meaning": "පද්ධති අතර අන්තර්ක්‍රියා හැකියාව",
        "example": "A phased rollout can improve adoption.",
        "translation": "අදියර අනුව හඳුන්වාදීම භාවිතය වැඩි කළ හැකිය."
      },
      {
        "word": "legacy",
        "reading": "ල්එග්ඇක්යි",
        "meaning": "පැරණි පද්ධතිය",
        "example": "The legacy platform creates avoidable delays.",
        "translation": "පැරණි වේදිකාව වළක්වාගත හැකි ප්‍රමාද ඇති කරයි."
      },
      {
        "word": "automation",
        "reading": "ඇඅට්ඔම්ඇෂන්",
        "meaning": "ස්වයංක්‍රීයකරණය",
        "example": "Change fatigue should be addressed through clear communication.",
        "translation": "පැහැදිලි සන්නිවේදනයෙන් වෙනස්කම් නිසා ඇති වෙහෙසට පිළියම් යෙදිය යුතුය."
      },
      {
        "word": "adoption",
        "reading": "ඇඩ්ඔප්ෂන්",
        "meaning": "භාවිතයට ගැනීම",
        "example": "The report defines “adoption” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “භාවිතයට ගැනීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "workflow",
        "reading": "ව්ඔර්ක්ෆ්ල්ඔව්",
        "meaning": "වැඩ ප්‍රවාහය",
        "example": "The authors use “workflow” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “වැඩ ප්‍රවාහය” යන පදය භාවිත කරති."
      },
      {
        "word": "scalability",
        "reading": "ස්ක්ඇල්ඇබ්ඉල්ඉට්යි",
        "meaning": "පුළුල් කළ හැකි බව",
        "example": "Understanding “scalability” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “පුළුල් කළ හැකි බව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "change fatigue",
        "reading": "ච්ඇන්ග්එ ෆ්ඇට්ඉග්අඑ",
        "meaning": "වෙනස්කම් නිසා ඇති වෙහෙස",
        "example": "The conclusion explains how “change fatigue” applies in this context.",
        "translation": "නිගමනයේදී “වෙනස්කම් නිසා ඇති වෙහෙස” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Use qualified claims, precise linking expressions and explicit limitations. Distinguish evidence from interpretation, and choose a level of certainty that the available information can support.",
    "examples": [
      {
        "text": "Interoperability is essential when systems are integrated.",
        "reading": "ඉන්ට්එර්ඔප්එර්ඇබ්ඉල්ඉට්යි ඉස් එස්ස්එන්ට්ඉඇල් ව්හ්එන් ස්යිස්ට්එම්ස් ඇර්එ ඉන්ට්එග්ර්ඇට්එඩ්.",
        "meaning": "පද්ධති ඒකාබද්ධ කරන විට අන්තර්ක්‍රියා හැකියාව අත්‍යවශ්‍යය."
      },
      {
        "text": "A phased rollout can improve adoption.",
        "reading": "ඇ ෆ්ඇස්එඩ් ර්ඔල්ල්ඔඅට් ක්ඇන් ඉම්ප්ර්ඔව්එ ඇඩ්ඔප්ෂන්.",
        "meaning": "අදියර අනුව හඳුන්වාදීම භාවිතය වැඩි කළ හැකිය."
      },
      {
        "text": "The legacy platform creates avoidable delays.",
        "reading": "ත්එ ල්එග්ඇක්යි ප්ල්ඇට්ෆ්ඔර්ම් ක්ර්එඇට්එස් ඇව්ඔඉඩ්ඇබ්ල්එ ඩ්එල්ඇයිස්.",
        "meaning": "පැරණි වේදිකාව වළක්වාගත හැකි ප්‍රමාද ඇති කරයි."
      },
      {
        "text": "Change fatigue should be addressed through clear communication.",
        "reading": "ච්ඇන්ග්එ ෆ්ඇට්ඉග්අඑ ෂ්ඔඅල්ඩ් බ්එ ඇඩ්ඩ්ර්එස්ස්එඩ් ත්ර්ඔඅග්හ් ක්ල්එඇර් ක්ඔම්ම්අන්ඉක්ඇෂන්.",
        "meaning": "පැහැදිලි සන්නිවේදනයෙන් වෙනස්කම් නිසා ඇති වෙහෙසට පිළියම් යෙදිය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Why has adoption been slower than expected?",
        "reading": "ව්හ්යි හ්ඇස් ඇඩ්ඔප්ෂන් බ්ඊන් ස්ල්ඔව්එර් ත්ඇන් එක්ස්ප්එක්ට්එඩ්?",
        "meaning": "භාවිතයට ගැනීම අපේක්ෂා කළාට වඩා මන්දගාමී වූයේ ඇයි?"
      },
      {
        "text": "The workflow was not explained clearly.",
        "reading": "ත්එ ව්ඔර්ක්ෆ්ල්ඔව් ව්ඇස් න්ඔට් එක්ස්ප්ල්ඇඉන්එඩ් ක්ල්එඇර්ල්යි.",
        "meaning": "වැඩ ප්‍රවාහය පැහැදිලිව විස්තර කර නොතිබුණි."
      },
      {
        "text": "Should we expand the pilot?",
        "reading": "ෂ්ඔඅල්ඩ් ව්එ එක්ස්ප්ඇන්ඩ් ත්එ ප්ඉල්ඔට්?",
        "meaning": "අත්හදා බැලීම පුළුල් කළ යුතුද?"
      },
      {
        "text": "Only after the support team is ready.",
        "reading": "ඔන්ල්යි ඇෆ්ට්එර් ත්එ ස්අප්ප්ඔර්ට් ට්එඇම් ඉස් ර්එඇඩ්යි.",
        "meaning": "සහාය කණ්ඩායම සූදානම් වූ පසුව පමණි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate interpretation.",
      "audio": "Interoperability is essential when systems are integrated. A phased rollout can improve adoption. The legacy platform creates avoidable delays. Change fatigue should be addressed through clear communication.",
      "reading": "ඉන්ට්එර්ඔප්එර්ඇබ්ඉල්ඉට්යි ඉස් එස්ස්එන්ට්ඉඇල් ව්හ්එන් ස්යිස්ට්එම්ස් ඇර්එ ඉන්ට්එග්ර්ඇට්එඩ්. ඇ ෆ්ඇස්එඩ් ර්ඔල්ල්ඔඅට් ක්ඇන් ඉම්ප්ර්ඔව්එ ඇඩ්ඔප්ෂන්. ත්එ ල්එග්ඇක්යි ප්ල්ඇට්ෆ්ඔර්ම් ක්ර්එඇට්එස් ඇව්ඔඉඩ්ඇබ්ල්එ ඩ්එල්ඇයිස්. ච්ඇන්ග්එ ෆ්ඇට්ඉග්අඑ ෂ්ඔඅල්ඩ් බ්එ ඇඩ්ඩ්ර්එස්ස්එඩ් ත්ර්ඔඅග්හ් ක්ල්එඇර් ක්ඔම්ම්අන්ඉක්ඇෂන්.",
      "options": [
        "All claims are completely certain.",
        "No interpretation is possible.",
        "පද්ධති ඒකාබද්ධ කරන විට අන්තර්ක්‍රියා හැකියාව අත්‍යවශ්‍යය. අදියර අනුව හඳුන්වාදීම භාවිතය වැඩි කළ හැකිය."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson?",
        "options": [
          "interoperability",
          "transformation",
          "legacy"
        ],
        "answer": 1,
        "explanation": "The first term is a key concept in this topic."
      },
      {
        "prompt": "Choose another relevant specialist expression.",
        "options": [
          "automation",
          "workflow",
          "adoption"
        ],
        "answer": 2,
        "explanation": "Review the vocabulary list for its meaning."
      },
      {
        "prompt": "What best supports a reliable conclusion?",
        "options": [
          "Clear criteria and verifiable evidence",
          "Omitting limitations",
          "Overgeneralising"
        ],
        "answer": 0,
        "explanation": "Conclusions should be based on evidence."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Present assumptions as facts",
          "State limitations openly",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated clearly."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l46",
    "unit": "C1 · Advanced research methods and causal inference",
    "title": "C1 · 46 · Advanced research methods and causal inference",
    "objective": "Distinguish correlation from causation and state the limits of research conclusions.",
    "vocabulary": [
      {
        "word": "causality",
        "reading": "ක්ඇඅස්ඇල්ඉට්යි",
        "meaning": "හේතුකාරකත්වය",
        "example": "Correlation alone does not establish causality.",
        "translation": "සහසම්බන්ධතාව පමණක් හේතුකාරකත්වය තහවුරු නොකරයි."
      },
      {
        "word": "correlation",
        "reading": "ක්ඔර්ර්එල්ඇෂන්",
        "meaning": "සහසම්බන්ධතාව",
        "example": "A confounder may explain the observed association.",
        "translation": "නිරීක්ෂිත සම්බන්ධතාවය ව්‍යාකූලකාරක සාධකයක් මඟින් පැහැදිලි කළ හැකිය."
      },
      {
        "word": "confounder",
        "reading": "ක්ඔන්ෆ්ඔඅන්ඩ්එර්",
        "meaning": "ව්‍යාකූලකාරක සාධකය",
        "example": "Longitudinal data can reveal changes over time.",
        "translation": "කාලානුක්‍රමික දත්ත කාලයත් සමඟ වෙනස්කම් පෙන්විය හැකිය."
      },
      {
        "word": "sample bias",
        "reading": "ස්ඇම්ප්ල්එ බ්ඉඇස්",
        "meaning": "නියැදි පක්ෂපාතීත්වය",
        "example": "The findings require independent replication.",
        "translation": "සොයාගැනීම් ස්වාධීනව නැවත පරීක්ෂා කළ යුතුය."
      },
      {
        "word": "longitudinal",
        "reading": "ල්ඔන්ග්ඉට්අඩ්ඉන්ඇල්",
        "meaning": "කාලය පුරා අනුගමනය කරන",
        "example": "The report defines “longitudinal” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “කාලය පුරා අනුගමනය කරන” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "replication",
        "reading": "ර්එප්ල්ඉක්ඇෂන්",
        "meaning": "ප්‍රතිනිර්මාණය",
        "example": "The authors use “replication” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ප්‍රතිනිර්මාණය” යන පදය භාවිත කරති."
      },
      {
        "word": "inference",
        "reading": "ඉන්ෆ්එර්එන්ක්එ",
        "meaning": "නිගමනයකට පැමිණීම",
        "example": "Understanding “inference” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “නිගමනයකට පැමිණීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "robustness",
        "reading": "ර්ඔබ්අස්ට්න්එස්ස්",
        "meaning": "ශක්තිමත් බව",
        "example": "The conclusion explains how “robustness” applies in this context.",
        "translation": "නිගමනයේදී “ශක්තිමත් බව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Use qualified claims, precise linking expressions and explicit limitations. Distinguish evidence from interpretation, and choose a level of certainty that the available information can support.",
    "examples": [
      {
        "text": "Correlation alone does not establish causality.",
        "reading": "ක්ඔර්ර්එල්ඇෂන් ඇල්ඔන්එ ඩ්ඔඑස් න්ඔට් එස්ට්ඇබ්ල්ඉෂ් ක්ඇඅස්ඇල්ඉට්යි.",
        "meaning": "සහසම්බන්ධතාව පමණක් හේතුකාරකත්වය තහවුරු නොකරයි."
      },
      {
        "text": "A confounder may explain the observed association.",
        "reading": "ඇ ක්ඔන්ෆ්ඔඅන්ඩ්එර් ම්ඇයි එක්ස්ප්ල්ඇඉන් ත්එ ඔබ්ස්එර්ව්එඩ් ඇස්ස්ඔක්ඉඇෂන්.",
        "meaning": "නිරීක්ෂිත සම්බන්ධතාවය ව්‍යාකූලකාරක සාධකයක් මඟින් පැහැදිලි කළ හැකිය."
      },
      {
        "text": "Longitudinal data can reveal changes over time.",
        "reading": "ල්ඔන්ග්ඉට්අඩ්ඉන්ඇල් ඩ්ඇට්ඇ ක්ඇන් ර්එව්එඇල් ච්ඇන්ග්එස් ඔව්එර් ට්ඉම්එ.",
        "meaning": "කාලානුක්‍රමික දත්ත කාලයත් සමඟ වෙනස්කම් පෙන්විය හැකිය."
      },
      {
        "text": "The findings require independent replication.",
        "reading": "ත්එ ෆ්ඉන්ඩ්ඉන්ග්ස් ර්එක්අඉර්එ ඉන්ඩ්එප්එන්ඩ්එන්ට් ර්එප්ල්ඉක්ඇෂන්.",
        "meaning": "සොයාගැනීම් ස්වාධීනව නැවත පරීක්ෂා කළ යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Can we claim that the intervention caused the change?",
        "reading": "ක්ඇන් ව්එ ක්ල්ඇඉම් ත්ඇට් ත්එ ඉන්ට්එර්ව්එන්ෂන් ක්ඇඅස්එඩ් ත්එ ච්ඇන්ග්එ?",
        "meaning": "මෙම මැදිහත්වීම වෙනසට හේතු වූ බව කියන්න පුළුවන්ද?"
      },
      {
        "text": "Not without ruling out alternative explanations.",
        "reading": "න්ඔට් ව්ඉත්ඔඅට් ර්අල්ඉං ඔඅට් ඇල්ට්එර්න්ඇට්ඉව්එ එක්ස්ප්ල්ඇන්ඇට්ඉඔන්ස්.",
        "meaning": "විකල්ප පැහැදිලි කිරීම් ඉවත් නොකර එසේ කිව නොහැකිය."
      },
      {
        "text": "What additional evidence would strengthen the inference?",
        "reading": "ව්හ්ඇට් ඇඩ්ඩ්ඉට්ඉඔන්ඇල් එව්ඉඩ්එන්ක්එ ව්ඔඅල්ඩ් ස්ට්ර්එන්ග්ත්එන් ත්එ ඉන්ෆ්එර්එන්ක්එ?",
        "meaning": "නිගමනය ශක්තිමත් කිරීමට තවත් කුමන සාක්ෂි අවශ්‍යද?"
      },
      {
        "text": "A replicated study with a suitable comparison group.",
        "reading": "ඇ ර්එප්ල්ඉක්ඇට්එඩ් ස්ට්අඩ්යි ව්ඉත් ඇ ස්අඉට්ඇබ්ල්එ ක්ඔම්ප්ඇර්ඉස්ඔන් ග්ර්ඔඅප්.",
        "meaning": "සුදුසු සැසඳුම් කණ්ඩායමක් සහිතව නැවත කළ අධ්‍යයනයක්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate interpretation.",
      "audio": "Correlation alone does not establish causality. A confounder may explain the observed association. Longitudinal data can reveal changes over time. The findings require independent replication.",
      "reading": "ක්ඔර්ර්එල්ඇෂන් ඇල්ඔන්එ ඩ්ඔඑස් න්ඔට් එස්ට්ඇබ්ල්ඉෂ් ක්ඇඅස්ඇල්ඉට්යි. ඇ ක්ඔන්ෆ්ඔඅන්ඩ්එර් ම්ඇයි එක්ස්ප්ල්ඇඉන් ත්එ ඔබ්ස්එර්ව්එඩ් ඇස්ස්ඔක්ඉඇෂන්. ල්ඔන්ග්ඉට්අඩ්ඉන්ඇල් ඩ්ඇට්ඇ ක්ඇන් ර්එව්එඇල් ච්ඇන්ග්එස් ඔව්එර් ට්ඉම්එ. ත්එ ෆ්ඉන්ඩ්ඉන්ග්ස් ර්එක්අඉර්එ ඉන්ඩ්එප්එන්ඩ්එන්ට් ර්එප්ල්ඉක්ඇෂන්.",
      "options": [
        "සහසම්බන්ධතාව පමණක් හේතුකාරකත්වය තහවුරු නොකරයි. නිරීක්ෂිත සම්බන්ධතාවය ව්‍යාකූලකාරක සාධකයක් මඟින් පැහැදිලි කළ හැකිය.",
        "All claims are completely certain.",
        "No interpretation is possible."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson?",
        "options": [
          "correlation",
          "causality",
          "confounder"
        ],
        "answer": 1,
        "explanation": "The first term is a key concept in this topic."
      },
      {
        "prompt": "Choose another relevant specialist expression.",
        "options": [
          "sample bias",
          "replication",
          "longitudinal"
        ],
        "answer": 2,
        "explanation": "Review the vocabulary list for its meaning."
      },
      {
        "prompt": "What best supports a reliable conclusion?",
        "options": [
          "Clear criteria and verifiable evidence",
          "Omitting limitations",
          "Overgeneralising"
        ],
        "answer": 0,
        "explanation": "Conclusions should be based on evidence."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Present assumptions as facts",
          "State limitations openly",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated clearly."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l47",
    "unit": "C1 · Literary criticism and interpretive ambiguity",
    "title": "C1 · 47 · Literary criticism and interpretive ambiguity",
    "objective": "Analyse voice, symbolism and multiplicity of meaning in a literary work, supporting interpretations with evidence.",
    "vocabulary": [
      {
        "word": "ambiguity",
        "reading": "ඇම්බ්ඉග්අඉට්යි",
        "meaning": "අර්ථ අපැහැදිලි බව",
        "example": "The unreliable narrator complicates the reader's judgment.",
        "translation": "විශ්වාස කළ නොහැකි කථකයා පාඨකයාගේ විනිශ්චය සංකීර්ණ කරයි."
      },
      {
        "word": "narrator",
        "reading": "න්ඇර්ර්ඇට්ඔර්",
        "meaning": "කථකයා",
        "example": "The recurring motif links otherwise separate episodes.",
        "translation": "නැවත මතුවන රූපකය වෙන වෙනම සිදුවීම් සම්බන්ධ කරයි."
      },
      {
        "word": "motif",
        "reading": "ම්ඔට්ඉෆ්",
        "meaning": "නැවත නැවත මතුවන රූපකය",
        "example": "Irony creates tension between appearance and intention.",
        "translation": "උපහාසය පෙනුම සහ අරමුණ අතර ආතතියක් ඇති කරයි."
      },
      {
        "word": "subtext",
        "reading": "ස්අබ්ට්එක්ස්ට්",
        "meaning": "යටිපෙළ අර්ථය",
        "example": "Several interpretations remain plausible.",
        "translation": "අර්ථකථන කිහිපයක්ම පිළිගත හැකිව පවතී."
      },
      {
        "word": "allusion",
        "reading": "ඇල්ල්අස්ඉඔන්",
        "meaning": "සංස්කෘතික/සාහිත්‍ය සඳහන",
        "example": "The report defines “allusion” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “සංස්කෘතික/සාහිත්‍ය සඳහන” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "irony",
        "reading": "ඉර්ඔන්යි",
        "meaning": "උපහාසය",
        "example": "The authors use “irony” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “උපහාසය” යන පදය භාවිත කරති."
      },
      {
        "word": "perspective",
        "reading": "ප්එර්ස්ප්එක්ට්ඉව්එ",
        "meaning": "දෘෂ්ටිකෝණය",
        "example": "Understanding “perspective” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “දෘෂ්ටිකෝණය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "interpretation",
        "reading": "ඉන්ට්එර්ප්ර්එට්ඇෂන්",
        "meaning": "අර්ථකථනය",
        "example": "The conclusion explains how “interpretation” applies in this context.",
        "translation": "නිගමනයේදී “අර්ථකථනය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Use qualified claims, precise linking expressions and explicit limitations. Distinguish evidence from interpretation, and choose a level of certainty that the available information can support.",
    "examples": [
      {
        "text": "The unreliable narrator complicates the reader's judgment.",
        "reading": "ත්එ අන්ර්එල්ඉඇබ්ල්එ න්ඇර්ර්ඇට්ඔර් ක්ඔම්ප්ල්ඉක්ඇට්එස් ත්එ ර්එඇඩ්එර්'ස් ජ්අඩ්ග්ම්එන්ට්.",
        "meaning": "විශ්වාස කළ නොහැකි කථකයා පාඨකයාගේ විනිශ්චය සංකීර්ණ කරයි."
      },
      {
        "text": "The recurring motif links otherwise separate episodes.",
        "reading": "ත්එ ර්එක්අර්ර්ඉං ම්ඔට්ඉෆ් ල්ඉන්ක්ස් ඔත්එර්ව්ඉස්එ ස්එප්ඇර්ඇට්එ එප්ඉස්ඔඩ්එස්.",
        "meaning": "නැවත මතුවන රූපකය වෙන වෙනම සිදුවීම් සම්බන්ධ කරයි."
      },
      {
        "text": "Irony creates tension between appearance and intention.",
        "reading": "ඉර්ඔන්යි ක්ර්එඇට්එස් ට්එන්ස්ඉඔන් බ්එට්ව්ඊන් ඇප්ප්එඇර්ඇන්ක්එ ඇන්ඩ් ඉන්ට්එන්ෂන්.",
        "meaning": "උපහාසය පෙනුම සහ අරමුණ අතර ආතතියක් ඇති කරයි."
      },
      {
        "text": "Several interpretations remain plausible.",
        "reading": "ස්එව්එර්ඇල් ඉන්ට්එර්ප්ර්එට්ඇට්ඉඔන්ස් ර්එම්ඇඉන් ප්ල්ඇඅස්ඉබ්ල්එ.",
        "meaning": "අර්ථකථන කිහිපයක්ම පිළිගත හැකිව පවතී."
      }
    ],
    "dialogue": [
      {
        "text": "Does the narrator know the full truth?",
        "reading": "ඩ්ඔඑස් ත්එ න්ඇර්ර්ඇට්ඔර් ක්න්ඔව් ත්එ ෆ්අල්ල් ට්ර්අත්?",
        "meaning": "කථකයා සම්පූර්ණ සත්‍යය දන්නවාද?"
      },
      {
        "text": "The text gives reasons to doubt that.",
        "reading": "ත්එ ට්එක්ස්ට් ග්ඉව්එස් ර්එඇස්ඔන්ස් ට්ඔ ඩ්ඔඅබ්ට් ත්ඇට්.",
        "meaning": "එය සැක කිරීමට පාඨය හේතු සපයයි."
      },
      {
        "text": "Could the motif suggest a second meaning?",
        "reading": "ක්ඔඅල්ඩ් ත්එ ම්ඔට්ඉෆ් ස්අග්ග්එස්ට් ඇ ස්එක්ඔන්ඩ් ම්එඇන්ඉං?",
        "meaning": "එම රූපකයෙන් දෙවන අර්ථයක් යෝජනා විය හැකිද?"
      },
      {
        "text": "Yes, especially when it appears at the ending.",
        "reading": "යිඑස්, එස්ප්එක්ඉඇල්ල්යි ව්හ්එන් ඉට් ඇප්ප්එඇර්ස් ඇට් ත්එ එන්ඩ්ඉං.",
        "meaning": "ඔව්, විශේෂයෙන් අවසානයේ එය මතුවන විට."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate interpretation.",
      "audio": "The unreliable narrator complicates the reader's judgment. The recurring motif links otherwise separate episodes. Irony creates tension between appearance and intention. Several interpretations remain plausible.",
      "reading": "ත්එ අන්ර්එල්ඉඇබ්ල්එ න්ඇර්ර්ඇට්ඔර් ක්ඔම්ප්ල්ඉක්ඇට්එස් ත්එ ර්එඇඩ්එර්'ස් ජ්අඩ්ග්ම්එන්ට්. ත්එ ර්එක්අර්ර්ඉං ම්ඔට්ඉෆ් ල්ඉන්ක්ස් ඔත්එර්ව්ඉස්එ ස්එප්ඇර්ඇට්එ එප්ඉස්ඔඩ්එස්. ඉර්ඔන්යි ක්ර්එඇට්එස් ට්එන්ස්ඉඔන් බ්එට්ව්ඊන් ඇප්ප්එඇර්ඇන්ක්එ ඇන්ඩ් ඉන්ට්එන්ෂන්. ස්එව්එර්ඇල් ඉන්ට්එර්ප්ර්එට්ඇට්ඉඔන්ස් ර්එම්ඇඉන් ප්ල්ඇඅස්ඉබ්ල්එ.",
      "options": [
        "All claims are completely certain.",
        "විශ්වාස කළ නොහැකි කථකයා පාඨකයාගේ විනිශ්චය සංකීර්ණ කරයි. නැවත මතුවන රූපකය වෙන වෙනම සිදුවීම් සම්බන්ධ කරයි.",
        "No interpretation is possible."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson?",
        "options": [
          "narrator",
          "ambiguity",
          "motif"
        ],
        "answer": 1,
        "explanation": "The first term is a key concept in this topic."
      },
      {
        "prompt": "Choose another relevant specialist expression.",
        "options": [
          "subtext",
          "irony",
          "allusion"
        ],
        "answer": 2,
        "explanation": "Review the vocabulary list for its meaning."
      },
      {
        "prompt": "What best supports a reliable conclusion?",
        "options": [
          "Clear criteria and verifiable evidence",
          "Omitting limitations",
          "Overgeneralising"
        ],
        "answer": 0,
        "explanation": "Conclusions should be based on evidence."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Present assumptions as facts",
          "State limitations openly",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated clearly."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l48",
    "unit": "C1 · Public communication and crisis messaging",
    "title": "C1 · 48 · Public communication and crisis messaging",
    "objective": "Craft an accurate, sensitive and timely message during a crisis.",
    "vocabulary": [
      {
        "word": "transparency",
        "reading": "ට්ර්ඇන්ස්ප්ඇර්එන්ක්යි",
        "meaning": "විනිවිදභාවය",
        "example": "Timely clarification can prevent rumours from spreading.",
        "translation": "කාලෝචිත පැහැදිලි කිරීම කටකතා පැතිරීම වළක්වයි."
      },
      {
        "word": "reassurance",
        "reading": "ර්එඇස්ස්අර්ඇන්ක්එ",
        "meaning": "සැනසිලිදායක සහතිකය",
        "example": "A spokesperson should distinguish facts from estimates.",
        "translation": "ප්‍රකාශකයා කරුණු සහ ඇස්තමේන්තු වෙන් කළ යුතුය."
      },
      {
        "word": "misinformation",
        "reading": "ම්ඉස්ඉන්ෆ්ඔර්ම්ඇෂන්",
        "meaning": "වැරදි තොරතුරු",
        "example": "Transparency strengthens public credibility.",
        "translation": "විනිවිදභාවය මහජන විශ්වසනීයත්වය ශක්තිමත් කරයි."
      },
      {
        "word": "spokesperson",
        "reading": "ස්ප්ඔක්එස්ප්එර්ස්ඔන්",
        "meaning": "ප්‍රකාශකයා",
        "example": "The message must acknowledge what remains unknown.",
        "translation": "තවමත් නොදන්නා දේ පණිවිඩය පිළිගත යුතුය."
      },
      {
        "word": "timeliness",
        "reading": "ට්ඉම්එල්ඉන්එස්ස්",
        "meaning": "කාලෝචිත බව",
        "example": "The report defines “timeliness” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “කාලෝචිත බව” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "clarification",
        "reading": "ක්ල්ඇර්ඉෆ්ඉක්ඇෂන්",
        "meaning": "පැහැදිලි කිරීම",
        "example": "The authors use “clarification” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “පැහැදිලි කිරීම” යන පදය භාවිත කරති."
      },
      {
        "word": "credibility",
        "reading": "ක්ර්එඩ්ඉබ්ඉල්ඉට්යි",
        "meaning": "විශ්වසනීයත්වය",
        "example": "Understanding “credibility” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “විශ්වසනීයත්වය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "stakeholder",
        "reading": "ස්ට්ඇක්එහ්ඔල්ඩ්එර්",
        "meaning": "අදාළ පාර්ශ්වය",
        "example": "The conclusion explains how “stakeholder” applies in this context.",
        "translation": "නිගමනයේදී “අදාළ පාර්ශ්වය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Use qualified claims, precise linking expressions and explicit limitations. Distinguish evidence from interpretation, and choose a level of certainty that the available information can support.",
    "examples": [
      {
        "text": "Timely clarification can prevent rumours from spreading.",
        "reading": "ට්ඉම්එල්යි ක්ල්ඇර්ඉෆ්ඉක්ඇෂන් ක්ඇන් ප්ර්එව්එන්ට් ර්අම්ඔඅර්ස් ෆ්ර්ඔම් ස්ප්ර්එඇඩ්ඉං.",
        "meaning": "කාලෝචිත පැහැදිලි කිරීම කටකතා පැතිරීම වළක්වයි."
      },
      {
        "text": "A spokesperson should distinguish facts from estimates.",
        "reading": "ඇ ස්ප්ඔක්එස්ප්එර්ස්ඔන් ෂ්ඔඅල්ඩ් ඩ්ඉස්ට්ඉන්ග්අඉෂ් ෆ්ඇක්ට්ස් ෆ්ර්ඔම් එස්ට්ඉම්ඇට්එස්.",
        "meaning": "ප්‍රකාශකයා කරුණු සහ ඇස්තමේන්තු වෙන් කළ යුතුය."
      },
      {
        "text": "Transparency strengthens public credibility.",
        "reading": "ට්ර්ඇන්ස්ප්ඇර්එන්ක්යි ස්ට්ර්එන්ග්ත්එන්ස් ප්අබ්ල්ඉක් ක්ර්එඩ්ඉබ්ඉල්ඉට්යි.",
        "meaning": "විනිවිදභාවය මහජන විශ්වසනීයත්වය ශක්තිමත් කරයි."
      },
      {
        "text": "The message must acknowledge what remains unknown.",
        "reading": "ත්එ ම්එස්ස්ඇග්එ ම්අස්ට් ඇක්ක්න්ඔව්ල්එඩ්ග්එ ව්හ්ඇට් ර්එම්ඇඉන්ස් අන්ක්න්ඔව්න්.",
        "meaning": "තවමත් නොදන්නා දේ පණිවිඩය පිළිගත යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "When will the next update be issued?",
        "reading": "ව්හ්එන් ව්ඉල්ල් ත්එ න්එක්ස්ට් අප්ඩ්ඇට්එ බ්එ ඉස්ස්අඑඩ්?",
        "meaning": "ඊළඟ යාවත්කාලීනය නිකුත් කරන්නේ කවදාද?"
      },
      {
        "text": "As soon as the verified figures are available.",
        "reading": "ඇස් ස්උන් ඇස් ත්එ ව්එර්ඉෆ්ඉඑඩ් ෆ්ඉග්අර්එස් ඇර්එ ඇව්ඇඉල්ඇබ්ල්එ.",
        "meaning": "තහවුරු කළ සංඛ්‍යා ලැබුණු වහාම."
      },
      {
        "text": "Should we comment on the circulating claim?",
        "reading": "ෂ්ඔඅල්ඩ් ව්එ ක්ඔම්ම්එන්ට් ඔන් ත්එ ක්ඉර්ක්අල්ඇට්ඉං ක්ල්ඇඉම්?",
        "meaning": "පැතිරෙන ප්‍රකාශය ගැන අදහස් දැක්විය යුතුද?"
      },
      {
        "text": "We should correct it without repeating unverified details.",
        "reading": "ව්එ ෂ්ඔඅල්ඩ් ක්ඔර්ර්එක්ට් ඉට් ව්ඉත්ඔඅට් ර්එප්එඇට්ඉං අන්ව්එර්ඉෆ්ඉඑඩ් ඩ්එට්ඇඉල්ස්.",
        "meaning": "තහවුරු නොකළ විස්තර නැවත නොකියා එය නිවැරදි කළ යුතුය."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate interpretation.",
      "audio": "Timely clarification can prevent rumours from spreading. A spokesperson should distinguish facts from estimates. Transparency strengthens public credibility. The message must acknowledge what remains unknown.",
      "reading": "ට්ඉම්එල්යි ක්ල්ඇර්ඉෆ්ඉක්ඇෂන් ක්ඇන් ප්ර්එව්එන්ට් ර්අම්ඔඅර්ස් ෆ්ර්ඔම් ස්ප්ර්එඇඩ්ඉං. ඇ ස්ප්ඔක්එස්ප්එර්ස්ඔන් ෂ්ඔඅල්ඩ් ඩ්ඉස්ට්ඉන්ග්අඉෂ් ෆ්ඇක්ට්ස් ෆ්ර්ඔම් එස්ට්ඉම්ඇට්එස්. ට්ර්ඇන්ස්ප්ඇර්එන්ක්යි ස්ට්ර්එන්ග්ත්එන්ස් ප්අබ්ල්ඉක් ක්ර්එඩ්ඉබ්ඉල්ඉට්යි. ත්එ ම්එස්ස්ඇග්එ ම්අස්ට් ඇක්ක්න්ඔව්ල්එඩ්ග්එ ව්හ්ඇට් ර්එම්ඇඉන්ස් අන්ක්න්ඔව්න්.",
      "options": [
        "All claims are completely certain.",
        "No interpretation is possible.",
        "කාලෝචිත පැහැදිලි කිරීම කටකතා පැතිරීම වළක්වයි. ප්‍රකාශකයා කරුණු සහ ඇස්තමේන්තු වෙන් කළ යුතුය."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson?",
        "options": [
          "reassurance",
          "transparency",
          "misinformation"
        ],
        "answer": 1,
        "explanation": "The first term is a key concept in this topic."
      },
      {
        "prompt": "Choose another relevant specialist expression.",
        "options": [
          "spokesperson",
          "clarification",
          "timeliness"
        ],
        "answer": 2,
        "explanation": "Review the vocabulary list for its meaning."
      },
      {
        "prompt": "What best supports a reliable conclusion?",
        "options": [
          "Clear criteria and verifiable evidence",
          "Omitting limitations",
          "Overgeneralising"
        ],
        "answer": 0,
        "explanation": "Conclusions should be based on evidence."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Present assumptions as facts",
          "State limitations openly",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated clearly."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l49",
    "unit": "C1 · Integrated C1 capstone: evidence-led recommendation",
    "title": "C1 · 49 · Integrated C1 capstone: evidence-led recommendation",
    "objective": "Analyse evidence, compare alternatives and present an actionable recommendation.",
    "vocabulary": [
      {
        "word": "executive brief",
        "reading": "එක්ස්එක්අට්ඉව්එ බ්ර්ඉඑෆ්",
        "meaning": "විධායක සාරාංශය",
        "example": "The executive brief summarises the evidence and decision.",
        "translation": "විධායක සාරාංශය සාක්ෂි සහ තීරණය සාරාංශ කරයි."
      },
      {
        "word": "benchmark",
        "reading": "බ්එන්ච්ම්ඇර්ක්",
        "meaning": "සම්මත සැසඳුම",
        "example": "Each option should be assessed for feasibility.",
        "translation": "සෑම විකල්පයක්ම ක්‍රියාත්මක කළ හැකි බව අනුව ඇගයිය යුතුය."
      },
      {
        "word": "feasibility",
        "reading": "ෆ්එඇස්ඉබ්ඉල්ඉට්යි",
        "meaning": "කළ හැකි බව",
        "example": "The recommendation includes an implementation timetable.",
        "translation": "නිර්දේශයට ක්‍රියාත්මක කිරීමේ කාලසටහනක් ඇතුළත් වේ."
      },
      {
        "word": "implication",
        "reading": "ඉම්ප්ල්ඉක්ඇෂන්",
        "meaning": "ප්‍රතිවිපාකය",
        "example": "Monitoring will show whether the expected benefits materialise.",
        "translation": "අපේක්ෂිත ප්‍රතිලාභ සැබෑ වේද යන්න නිරීක්ෂණයෙන් පෙනේ."
      },
      {
        "word": "implementation",
        "reading": "ඉම්ප්ල්එම්එන්ට්ඇෂන්",
        "meaning": "ක්‍රියාත්මක කිරීම",
        "example": "The report defines “implementation” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ක්‍රියාත්මක කිරීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "monitoring",
        "reading": "ම්ඔන්ඉට්ඔර්ඉං",
        "meaning": "නිරීක්ෂණය",
        "example": "The authors use “monitoring” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “නිරීක්ෂණය” යන පදය භාවිත කරති."
      },
      {
        "word": "trade-off",
        "reading": "ට්ර්ඇඩ්එ-ඔෆ්ෆ්",
        "meaning": "හුවමාරු තේරීම",
        "example": "Understanding “trade-off” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “හුවමාරු තේරීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "recommendation",
        "reading": "ර්එක්ඔම්ම්එන්ඩ්ඇෂන්",
        "meaning": "නිර්දේශය",
        "example": "The conclusion explains how “recommendation” applies in this context.",
        "translation": "නිගමනයේදී “නිර්දේශය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "Use qualified claims, precise linking expressions and explicit limitations. Distinguish evidence from interpretation, and choose a level of certainty that the available information can support.",
    "examples": [
      {
        "text": "The executive brief summarises the evidence and decision.",
        "reading": "ත්එ එක්ස්එක්අට්ඉව්එ බ්ර්ඉඑෆ් ස්අම්ම්ඇර්ඉස්එස් ත්එ එව්ඉඩ්එන්ක්එ ඇන්ඩ් ඩ්එක්ඉස්ඉඔන්.",
        "meaning": "විධායක සාරාංශය සාක්ෂි සහ තීරණය සාරාංශ කරයි."
      },
      {
        "text": "Each option should be assessed for feasibility.",
        "reading": "එඇච් ඔප්ෂන් ෂ්ඔඅල්ඩ් බ්එ ඇස්ස්එස්ස්එඩ් ෆ්ඔර් ෆ්එඇස්ඉබ්ඉල්ඉට්යි.",
        "meaning": "සෑම විකල්පයක්ම ක්‍රියාත්මක කළ හැකි බව අනුව ඇගයිය යුතුය."
      },
      {
        "text": "The recommendation includes an implementation timetable.",
        "reading": "ත්එ ර්එක්ඔම්ම්එන්ඩ්ඇෂන් ඉන්ක්ල්අඩ්එස් ඇන් ඉම්ප්ල්එම්එන්ට්ඇෂන් ට්ඉම්එට්ඇබ්ල්එ.",
        "meaning": "නිර්දේශයට ක්‍රියාත්මක කිරීමේ කාලසටහනක් ඇතුළත් වේ."
      },
      {
        "text": "Monitoring will show whether the expected benefits materialise.",
        "reading": "ම්ඔන්ඉට්ඔර්ඉං ව්ඉල්ල් ෂ්ඔව් ව්හ්එත්එර් ත්එ එක්ස්ප්එක්ට්එඩ් බ්එන්එෆ්ඉට්ස් ම්ඇට්එර්ඉඇල්ඉස්එ.",
        "meaning": "අපේක්ෂිත ප්‍රතිලාභ සැබෑ වේද යන්න නිරීක්ෂණයෙන් පෙනේ."
      }
    ],
    "dialogue": [
      {
        "text": "What is the strongest evidence for this option?",
        "reading": "ව්හ්ඇට් ඉස් ත්එ ස්ට්ර්ඔන්ග්එස්ට් එව්ඉඩ්එන්ක්එ ෆ්ඔර් ත්ඉස් ඔප්ෂන්?",
        "meaning": "මෙම විකල්පයට ඇති ශක්තිමත්ම සාක්ෂිය කුමක්ද?"
      },
      {
        "text": "The comparative results and the independent review.",
        "reading": "ත්එ ක්ඔම්ප්ඇර්ඇට්ඉව්එ ර්එස්අල්ට්ස් ඇන්ඩ් ත්එ ඉන්ඩ්එප්එන්ඩ්එන්ට් ර්එව්ඉඑව්.",
        "meaning": "සැසඳුම් ප්‍රතිඵල සහ ස්වාධීන සමාලෝචනයයි."
      },
      {
        "text": "What are the main trade-offs?",
        "reading": "ව්හ්ඇට් ඇර්එ ත්එ ම්ඇඉන් ට්ර්ඇඩ්එ-ඔෆ්ෆ්ස්?",
        "meaning": "ප්‍රධාන හුවමාරු තේරීම් මොනවාද?"
      },
      {
        "text": "Higher initial costs, but lower long-term risk.",
        "reading": "හ්ඉග්හ්එර් ඉන්ඉට්ඉඇල් ක්ඔස්ට්ස්, බ්අට් ල්ඔව්එර් ල්ඔන්ග්-ට්එර්ම් ර්ඉස්ක්.",
        "meaning": "ආරම්භක පිරිවැය වැඩි නමුත් දිගුකාලීන අවදානම අඩුය."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate interpretation.",
      "audio": "The executive brief summarises the evidence and decision. Each option should be assessed for feasibility. The recommendation includes an implementation timetable. Monitoring will show whether the expected benefits materialise.",
      "reading": "ත්එ එක්ස්එක්අට්ඉව්එ බ්ර්ඉඑෆ් ස්අම්ම්ඇර්ඉස්එස් ත්එ එව්ඉඩ්එන්ක්එ ඇන්ඩ් ඩ්එක්ඉස්ඉඔන්. එඇච් ඔප්ෂන් ෂ්ඔඅල්ඩ් බ්එ ඇස්ස්එස්ස්එඩ් ෆ්ඔර් ෆ්එඇස්ඉබ්ඉල්ඉට්යි. ත්එ ර්එක්ඔම්ම්එන්ඩ්ඇෂන් ඉන්ක්ල්අඩ්එස් ඇන් ඉම්ප්ල්එම්එන්ට්ඇෂන් ට්ඉම්එට්ඇබ්ල්එ. ම්ඔන්ඉට්ඔර්ඉං ව්ඉල්ල් ෂ්ඔව් ව්හ්එත්එර් ත්එ එක්ස්ප්එක්ට්එඩ් බ්එන්එෆ්ඉට්ස් ම්ඇට්එර්ඉඇල්ඉස්එ.",
      "options": [
        "විධායක සාරාංශය සාක්ෂි සහ තීරණය සාරාංශ කරයි. සෑම විකල්පයක්ම ක්‍රියාත්මක කළ හැකි බව අනුව ඇගයිය යුතුය.",
        "All claims are completely certain.",
        "No interpretation is possible."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Which term is central to this lesson?",
        "options": [
          "benchmark",
          "executive brief",
          "feasibility"
        ],
        "answer": 1,
        "explanation": "The first term is a key concept in this topic."
      },
      {
        "prompt": "Choose another relevant specialist expression.",
        "options": [
          "implication",
          "monitoring",
          "implementation"
        ],
        "answer": 2,
        "explanation": "Review the vocabulary list for its meaning."
      },
      {
        "prompt": "What best supports a reliable conclusion?",
        "options": [
          "Clear criteria and verifiable evidence",
          "Omitting limitations",
          "Overgeneralising"
        ],
        "answer": 0,
        "explanation": "Conclusions should be based on evidence."
      },
      {
        "prompt": "How should uncertainty be presented?",
        "options": [
          "Present assumptions as facts",
          "State limitations openly",
          "Omit unknown information"
        ],
        "answer": 1,
        "explanation": "Limitations should be stated clearly."
      }
    ]
  }),
  () => ({
    "id": "en-c1-l50",
    "unit": "C1 · Professional integrity and ethical judgement",
    "title": "C1 · 50 · Professional integrity and ethical judgement",
    "objective": "Justify a decision in a complex professional situation by considering ethical principles, accountability and possible consequences.",
    "vocabulary": [
      {
        "word": "integrity",
        "reading": "ඉන්ට්එග්ර්ඉට්යි",
        "meaning": "අඛණ්ඩතාව",
        "example": "Ethical principles should guide professional decisions.",
        "translation": "වෘත්තීය තීරණවලට සදාචාරාත්මක මූලධර්ම මඟපෙන්විය යුතුය."
      },
      {
        "word": "principle",
        "reading": "ප්ර්ඉන්ක්ඉප්ල්එ",
        "meaning": "මූලධර්මය",
        "example": "Integrity requires consistency between words and actions.",
        "translation": "අඛණ්ඩතාව සඳහා වචන සහ ක්‍රියා අතර අනුකූලතාව අවශ්‍යය."
      },
      {
        "word": "dilemma",
        "reading": "ඩ්ඉල්එම්ම්ඇ",
        "meaning": "සදාචාරාත්මක උභතෝකෝටිකය",
        "example": "A difficult choice calls for considering the consequences for everyone involved.",
        "translation": "අසීරු තේරීමක් සියලු දෙනාට ඇති ප්‍රතිවිපාක සලකා බැලීම අවශ්‍ය කරයි."
      },
      {
        "word": "fairness",
        "reading": "ෆ්ඇඉර්න්එස්ස්",
        "meaning": "සාධාරණත්වය",
        "example": "Accountability means being prepared to explain a decision.",
        "translation": "වගවීම යනු තීරණයක් පැහැදිලි කිරීමට සූදානම් වීමයි."
      },
      {
        "word": "consequence",
        "reading": "ක්ඔන්ස්එක්අඑන්ක්එ",
        "meaning": "ප්‍රතිවිපාකය",
        "example": "The report defines “consequence” before analyzing the results.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ප්‍රතිවිපාකය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "accountability",
        "reading": "ඇක්ක්ඔඅන්ට්ඇබ්ඉල්ඉට්යි",
        "meaning": "වගවීම",
        "example": "The authors use “accountability” when explaining their central argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “වගවීම” යන පදය භාවිත කරති."
      },
      {
        "word": "consistency",
        "reading": "ක්ඔන්ස්ඉස්ට්එන්ක්යි",
        "meaning": "අනුකූලතාව",
        "example": "Understanding “consistency” helps readers assess this example.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අනුකූලතාව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "justification",
        "reading": "ජ්අස්ට්ඉෆ්ඉක්ඇෂන්",
        "meaning": "හේතු දැක්වීම",
        "example": "The decision must include a clear justification.",
        "translation": "තීරණයට පැහැදිලි හේතු දැක්වීමක් ඇතුළත් විය යුතුය."
      }
    ],
    "grammarTitle": "Grammar and style",
    "grammar": "When justifying an ethical decision, use conditional structures, cause-and-effect links and precise expressions of certainty. Distinguish personal preference from professional responsibility.",
    "examples": [
      {
        "text": "Ethical principles should guide professional decisions.",
        "reading": "එත්ඉක්ඇල් ප්ර්ඉන්ක්ඉප්ල්එස් ෂ්ඔඅල්ඩ් ග්අඉඩ්එ ප්ර්ඔෆ්එස්ස්ඉඔන්ඇල් ඩ්එක්ඉස්ඉඔන්ස්.",
        "meaning": "වෘත්තීය තීරණවලට සදාචාරාත්මක මූලධර්ම මඟපෙන්විය යුතුය."
      },
      {
        "text": "Integrity requires consistency between words and actions.",
        "reading": "ඉන්ට්එග්ර්ඉට්යි ර්එක්අඉර්එස් ක්ඔන්ස්ඉස්ට්එන්ක්යි බ්එට්ව්එඑන් ව්ඔර්ඩ්ස් ඇන්ඩ් ඇක්ට්ඉඔන්ස්.",
        "meaning": "අඛණ්ඩතාව සඳහා වචන සහ ක්‍රියා අතර අනුකූලතාව අවශ්‍යය."
      },
      {
        "text": "A difficult choice calls for considering the consequences for everyone involved.",
        "reading": "ඇ ඩ්ඉෆ්ෆ්ඉක්අල්ට් ච්ඔඉක්එ ක්ඇල්ල්ස් ෆ්ඔර් ක්ඔන්ස්ඉඩ්එර්ඉන්ග් ත්එ ක්ඔන්ස්එක්අඑන්ක්එස් ෆ්ඔර් එව්එර්යිඔන්එ ඉන්ව්ඔල්ව්එඩ්.",
        "meaning": "අසීරු තේරීමක් සියලු දෙනාට ඇති ප්‍රතිවිපාක සලකා බැලීම අවශ්‍ය කරයි."
      },
      {
        "text": "Accountability means being prepared to explain a decision.",
        "reading": "ඇක්ක්ඔඅන්ට්ඇබ්ඉල්ඉට්යි ම්එඇන්ස් බ්එඉන්ග් ප්ර්එප්ඇර්එඩ් ට්ඔ එක්ස්ප්ල්ඇඉන් ඇ ඩ්එක්ඉස්ඉඔන්.",
        "meaning": "වගවීම යනු තීරණයක් පැහැදිලි කිරීමට සූදානම් වීමයි."
      }
    ],
    "dialogue": [
      {
        "text": "Which principle should guide our response?",
        "reading": "ව්හ්ඉච් ප්ර්ඉන්ක්ඉප්ල්එ ෂ්ඔඅල්ඩ් ග්අඉඩ්එ ඔඅර් ර්එස්ප්ඔන්ස්එ?",
        "meaning": "අපගේ ප්‍රතිචාරයට මඟපෙන්විය යුතු මූලධර්මය කුමක්ද?"
      },
      {
        "text": "We should act fairly and transparently.",
        "reading": "ව්එ ෂ්ඔඅල්ඩ් ඇක්ට් ෆ්ඇඉර්ල්යි ඇන්ඩ් ට්ර්ඇන්ස්ප්ඇර්එන්ට්ල්යි.",
        "meaning": "අප සාධාරණව සහ විනිවිදභාවයෙන් ක්‍රියා කළ යුතුය."
      },
      {
        "text": "What if the interests conflict?",
        "reading": "ව්හ්ඇට් ඉෆ් ත්එ ඉන්ට්එර්එස්ට්ස් ක්ඔන්ෆ්ල්ඉක්ට්?",
        "meaning": "අවශ්‍යතා ගැටුණහොත් කුමක්ද?"
      },
      {
        "text": "Then we must explain the decision and its consequences.",
        "reading": "ත්එන් ව්එ ම්අස්ට් එක්ස්ප්ල්ඇඉන් ත්එ ඩ්එක්ඉස්ඉඔන් ඇන්ඩ් ඉට්ස් ක්ඔන්ස්එක්අඑන්ක්එස්.",
        "meaning": "එවිට තීරණය සහ එහි ප්‍රතිවිපාක පැහැදිලි කළ යුතුය."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the most accurate interpretation.",
      "audio": "Ethical principles should guide professional decisions. Integrity requires consistency between words and actions. A difficult choice calls for considering the consequences for everyone involved. Accountability means being prepared to explain a decision.",
      "reading": "එත්ඉක්ඇල් ප්ර්ඉන්ක්ඉප්ල්එස් ෂ්ඔඅල්ඩ් ග්අඉඩ්එ ප්ර්ඔෆ්එස්ස්ඉඔන්ඇල් ඩ්එක්ඉස්ඉඔන්ස්. ඉන්ට්එග්ර්ඉට්යි ර්එක්අඉර්එස් ක්ඔන්ස්ඉස්ට්එන්ක්යි බ්එට්ව්එඑන් ව්ඔර්ඩ්ස් ඇන්ඩ් ඇක්ට්ඉඔන්ස්. ඇ ඩ්ඉෆ්ෆ්ඉක්අල්ට් ච්ඔඉක්එ ක්ඇල්ල්ස් ෆ්ඔර් ක්ඔන්ස්ඉඩ්එර්ඉන්ග් ත්එ ක්ඔන්ස්එක්අඑන්ක්එස් ෆ්ඔර් එව්එර්යිඔන්එ ඉන්ව්ඔල්ව්එඩ්. ඇක්ක්ඔඅන්ට්ඇබ්ඉල්ඉට්යි ම්එඇන්ස් බ්එඉන්ග් ප්ර්එප්ඇර්එඩ් ට්ඔ එක්ස්ප්ල්ඇඉන් ඇ ඩ්එක්ඉස්ඉඔන්.",
      "options": [
        "Every decision is simple.",
        "වෘත්තීය තීරණවලට සදාචාරාත්මක මූලධර්ම මඟපෙන්විය යුතුය. වගවීම යනු තීරණයක් පැහැදිලි කිරීමට සූදානම් වීමයි.",
        "No explanation is needed."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Which term describes consistency between words and actions?",
        "options": [
          "dilemma",
          "integrity",
          "consequence"
        ],
        "answer": 1,
        "explanation": "Integrity requires consistency."
      },
      {
        "prompt": "Which word describes a difficult choice?",
        "options": [
          "principle",
          "consistency",
          "dilemma"
        ],
        "answer": 2,
        "explanation": "A dilemma involves a difficult choice."
      },
      {
        "prompt": "What should an ethical decision consider?",
        "options": [
          "Consequences for everyone involved",
          "Only personal benefit",
          "Unverified assumptions"
        ],
        "answer": 0,
        "explanation": "Consider the consequences for all parties."
      },
      {
        "prompt": "How should a decision be justified?",
        "options": [
          "Without evidence",
          "Clearly and responsibly",
          "By avoiding questions"
        ],
        "answer": 1,
        "explanation": "Accountability requires a clear justification."
      }
    ]
  })
];
export const LESSON_COUNT = lessonFactories.length;
export function getLesson(index) { if (!Number.isInteger(index) || index < 0 || index >= LESSON_COUNT) return null; return lessonFactories[index](); }
export function forEachLesson(callback) { for (let index=0; index<LESSON_COUNT; index+=1) callback(lessonFactories[index](),index); }
