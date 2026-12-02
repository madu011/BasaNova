// Lazy BasaNova lesson data: lesson objects are created only when getLesson(index) is called.
const lessonFactories = [
  () => ({
    "id": "en-a2-l1",
    "unit": "දෛනික ජීවිතය",
    "title": "A2 · පාඩම 1 · දෛනික වැඩ සහ පුරුදු",
    "objective": "Handle more detailed conversations about everyday life",
    "vocabulary": [
      {
        "word": "wake up",
        "reading": "වේක් අප්",
        "meaning": "මම නැගිටිනවා",
        "example": "What time do you wake up?",
        "exampleReading": "වොට් ටයිම් ඩූ යූ වේක් අප්?",
        "translation": "ඔයා කීයටද නැගිටින්නේ?"
      },
      {
        "word": "breakfast",
        "reading": "බ්‍රෙක්ෆස්ට්",
        "meaning": "උදෑසන ආහාරය",
        "example": "I wake up at seven.",
        "exampleReading": "අයි වේක් අප් ඇට් සෙවන්.",
        "translation": "මම හතට නැගිටිනවා."
      },
      {
        "word": "every day",
        "reading": "එව්රි ඩේ",
        "meaning": "හැමදාම",
        "example": "When do you start work?",
        "exampleReading": "වෙන් ඩූ යූ ස්ටාර්ට් වර්ක්?",
        "translation": "ඔයා වැඩ පටන් ගන්නේ කවදාද?"
      },
      {
        "word": "usually",
        "reading": "යූෂුවලි",
        "meaning": "සාමාන්‍යයෙන්",
        "example": "What time do you wake up?",
        "exampleReading": "වොට් ටයිම් ඩූ යූ වේක් අප්?",
        "translation": "ඔයා කීයටද නැගිටින්නේ?"
      },
      {
        "word": "start",
        "reading": "ස්ටාර්ට්",
        "meaning": "මම පටන් ගන්නවා",
        "example": "When do you start work?",
        "exampleReading": "වෙන් ඩූ යූ ස්ටාර්ට් වර්ක්?",
        "translation": "ඔයා වැඩ පටන් ගන්නේ කවදාද?"
      },
      {
        "word": "finish",
        "reading": "ෆිනිෂ්",
        "meaning": "මම අවසන් කරනවා",
        "example": "When do you start work?",
        "exampleReading": "වෙන් ඩූ යූ ස්ටාර්ට් වර්ක්?",
        "translation": "ඔයා වැඩ පටන් ගන්නේ කවදාද?"
      },
      {
        "word": "in the evening",
        "reading": "ඉන් දි ඊව්නින්",
        "meaning": "සවසට",
        "example": "What time do you wake up?",
        "exampleReading": "වොට් ටයිම් ඩූ යූ වේක් අප්?",
        "translation": "ඔයා කීයටද නැගිටින්නේ?"
      },
      {
        "word": "relax",
        "reading": "රිලැක්ස්",
        "meaning": "මම විවේක ගන්නවා",
        "example": "I wake up at seven.",
        "exampleReading": "අයි වේක් අප් ඇට් සෙවන්.",
        "translation": "මම හතට නැගිටිනවා."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use the present simple for routines: “I wake up at seven.” Add frequency words such as every day, usually and sometimes.",
    "grammarTerms": [
      {
        "text": "What time do you wake up?",
        "reading": "වොට් ටයිම් ඩූ යූ වේක් අප්?",
        "meaning": "ඔයා කීයටද නැගිටින්නේ?"
      }
    ],
    "examples": [
      {
        "text": "What time do you wake up?",
        "reading": "වොට් ටයිම් ඩූ යූ වේක් අප්?",
        "meaning": "ඔයා කීයටද නැගිටින්නේ?"
      },
      {
        "text": "I wake up at seven.",
        "reading": "අයි වේක් අප් ඇට් සෙවන්.",
        "meaning": "මම හතට නැගිටිනවා."
      },
      {
        "text": "When do you start work?",
        "reading": "වෙන් ඩූ යූ ස්ටාර්ට් වර්ක්?",
        "meaning": "ඔයා වැඩ පටන් ගන්නේ කවදාද?"
      }
    ],
    "dialogue": [
      {
        "text": "What time do you wake up?",
        "reading": "වොට් ටයිම් ඩූ යූ වේක් අප්?",
        "meaning": "ඔයා කීයටද නැගිටින්නේ?"
      },
      {
        "text": "I wake up at seven.",
        "reading": "අයි වේක් අප් ඇට් සෙවන්.",
        "meaning": "මම හතට නැගිටිනවා."
      },
      {
        "text": "When do you start work?",
        "reading": "වෙන් ඩූ යූ ස්ටාර්ට් වර්ක්?",
        "meaning": "ඔයා වැඩ පටන් ගන්නේ කවදාද?"
      },
      {
        "text": "I start at eight and finish at four.",
        "reading": "අයි ස්ටාර්ට් ඇට් එයිට් ඇන්ඩ් ෆිනිෂ් ඇට් ෆෝර්.",
        "meaning": "මම අටට පටන්ගෙන හතරට අවසන් කරනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “What time do you wake up?”",
      "audio": "What time do you wake up?",
      "reading": "වොට් ටයිම් ඩූ යූ වේක් අප්?",
      "options": [
        "ඔයා කීයටද නැගිටින්නේ?",
        "නැගිටිනවා",
        "උදෑසන ආහාරය"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose “yesterday”.",
        "options": [
          "yesterday",
          "start",
          "finish"
        ],
        "answer": 0,
        "explanation": "yesterday = ඊයේ"
      },
      {
        "prompt": "Choose “salary”.",
        "options": [
          "salary",
          "finish",
          "in the evening"
        ],
        "answer": 0,
        "explanation": "salary = වැටුප"
      },
      {
        "prompt": "Choose “day off”.",
        "options": [
          "day off",
          "in the evening",
          "relax"
        ],
        "answer": 0,
        "explanation": "day off = නිවාඩු දිනය"
      },
      {
        "prompt": "Choose the correct appointment phrase.",
        "options": [
          "I'd like to book a check-up.",
          "relax",
          "wake up"
        ],
        "answer": 0,
        "explanation": "I'd like to book a check-up. = මට වෛද්‍ය පරීක්ෂාවක් වෙන්කරගන්න ඕනේ."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l2",
    "unit": "නිවස සහ නවාතැන්",
    "title": "A2 · පාඩම 2 · නිවස සහ නවාතැන්",
    "objective": "Handle more detailed conversations about everyday life",
    "vocabulary": [
      {
        "word": "apartment",
        "reading": "අපාර්ට්මන්ට්",
        "meaning": "මහල් නිවාසය",
        "example": "Is the apartment available?",
        "exampleReading": "ඉස් දි අපාර්ට්මන්ට් අවේලබල්?",
        "translation": "මහල් නිවාසය හිස්ද?"
      },
      {
        "word": "room",
        "reading": "රූම්",
        "meaning": "කාමරය",
        "example": "Yes, it has one bedroom and a kitchen.",
        "exampleReading": "යෙස්, ඉට් හැස් වන් බෙඩ්රූම් ඇන්ඩ් අ කිචන්.",
        "translation": "ඔව්, නිදන කාමරයක් සහ මුළුතැන්ගෙයක් තියෙනවා."
      },
      {
        "word": "kitchen",
        "reading": "කිචන්",
        "meaning": "මුළුතැන්ගෙය",
        "example": "Yes, it has one bedroom and a kitchen.",
        "exampleReading": "යෙස්, ඉට් හැස් වන් බෙඩ්රූම් ඇන්ඩ් අ කිචන්.",
        "translation": "ඔව්, නිදන කාමරයක් සහ මුළුතැන්ගෙයක් තියෙනවා."
      },
      {
        "word": "bathroom",
        "reading": "බාත්රූම්",
        "meaning": "නාන කාමරය",
        "example": "Is the apartment available?",
        "exampleReading": "ඉස් දි අපාර්ට්මන්ට් අවේලබල්?",
        "translation": "මහල් නිවාසය හිස්ද?"
      },
      {
        "word": "rent",
        "reading": "රෙන්ට්",
        "meaning": "කුලිය",
        "example": "How much is the rent?",
        "exampleReading": "හව් මච් ඉස් දි රෙන්ට්?",
        "translation": "කුලිය කීයද?"
      },
      {
        "word": "bill",
        "reading": "බිල්",
        "meaning": "බිල",
        "example": "How much is the rent?",
        "exampleReading": "හව් මච් ඉස් දි රෙන්ට්?",
        "translation": "කුලිය කීයද?"
      },
      {
        "word": "furniture",
        "reading": "ෆර්නිචර්",
        "meaning": "ගෘහ භාණ්ඩ",
        "example": "Is the apartment available?",
        "exampleReading": "ඉස් දි අපාර්ට්මන්ට් අවේලබල්?",
        "translation": "මහල් නිවාසය හිස්ද?"
      },
      {
        "word": "rent a place",
        "reading": "රෙන්ට් අ ප්ලේස්",
        "meaning": "කුලියට ගන්න",
        "example": "I want to rent a flat.",
        "exampleReading": "අයි වොන්ට් ටු රෙන්ට් අ ෆ්ලැට්.",
        "translation": "මට මහල් නිවාසයක් කුලියට ගන්න ඕනේ."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use there is/there are to describe a home. Ask “How much is the rent?” and describe rooms with simple adjectives.",
    "grammarTerms": [
      {
        "text": "Is the apartment available?",
        "reading": "ඉස් දි අපාර්ට්මන්ට් අවේලබල්?",
        "meaning": "මහල් නිවාසය හිස්ද?"
      }
    ],
    "examples": [
      {
        "text": "Is the apartment available?",
        "reading": "ඉස් දි අපාර්ට්මන්ට් අවේලබල්?",
        "meaning": "මහල් නිවාසය හිස්ද?"
      },
      {
        "text": "Yes, it has one bedroom and a kitchen.",
        "reading": "යෙස්, ඉට් හැස් වන් බෙඩ්රූම් ඇන්ඩ් අ කිචන්.",
        "meaning": "ඔව්, නිදන කාමරයක් සහ මුළුතැන්ගෙයක් තියෙනවා."
      },
      {
        "text": "How much is the rent?",
        "reading": "හව් මච් ඉස් දි රෙන්ට්?",
        "meaning": "කුලිය කීයද?"
      }
    ],
    "dialogue": [
      {
        "text": "Is the apartment available?",
        "reading": "ඉස් දි අපාර්ට්මන්ට් අවේලබල්?",
        "meaning": "මහල් නිවාසය හිස්ද?"
      },
      {
        "text": "Yes, it has one bedroom and a kitchen.",
        "reading": "යෙස්, ඉට් හැස් වන් බෙඩ්රූම් ඇන්ඩ් අ කිචන්.",
        "meaning": "ඔව්, නිදන කාමරයක් සහ මුළුතැන්ගෙයක් තියෙනවා."
      },
      {
        "text": "How much is the rent?",
        "reading": "හව් මච් ඉස් දි රෙන්ට්?",
        "meaning": "කුලිය කීයද?"
      },
      {
        "text": "The rent is four hundred euros.",
        "reading": "දි රෙන්ට් ඉස් ෆෝර් හන්ඩ්‍රඩ් යුරෝස්.",
        "meaning": "කුලිය යුරෝ හාරසියයක්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “Is the apartment available?”",
      "audio": "Is the apartment available?",
      "reading": "ඉස් දි අපාර්ට්මන්ට් අවේලබල්?",
      "options": [
        "මහල් නිවාසය හිස්ද?",
        "මහල් නිවාසය",
        "කාමරය"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose “yesterday”.",
        "options": [
          "yesterday",
          "rent",
          "bill"
        ],
        "answer": 0,
        "explanation": "yesterday = ඊයේ"
      },
      {
        "prompt": "Choose “salary”.",
        "options": [
          "salary",
          "bill",
          "furniture"
        ],
        "answer": 0,
        "explanation": "salary = වැටුප"
      },
      {
        "prompt": "Choose “day off”.",
        "options": [
          "day off",
          "furniture",
          "rent out"
        ],
        "answer": 0,
        "explanation": "day off = නිවාඩු දිනය"
      },
      {
        "prompt": "Choose the correct appointment phrase.",
        "options": [
          "I'd like to book a check-up.",
          "rent out",
          "apartment"
        ],
        "answer": 0,
        "explanation": "I'd like to book a check-up. = මට වෛද්‍ය පරීක්ෂාවක් වෙන්කරගන්න ඕනේ."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l3",
    "unit": "සෞඛ්‍ය සේවා",
    "title": "A2 · පාඩම 3 · සෞඛ්‍යය සහ වෛද්‍ය හමුවීම්",
    "objective": "Handle more detailed conversations about everyday life",
    "vocabulary": [
      {
        "word": "book an appointment",
        "reading": "බුක් ඇන් අපොයින්ට්මන්ට්",
        "meaning": "වෙන්කරගන්න",
        "example": "I'd like to book a check-up.",
        "exampleReading": "අයිඩ් ලයික් ටු බුක් අ චෙක් අප්.",
        "translation": "මට වෛද්‍ය පරීක්ෂාවක් වෙන්කරගන්න ඕනේ."
      },
      {
        "word": "check-up",
        "reading": "චෙක් අප්",
        "meaning": "වෛද්‍ය පරීක්ෂාව",
        "example": "I'd like to book a check-up.",
        "exampleReading": "අයිඩ් ලයික් ටු බුක් අ චෙක් අප්.",
        "translation": "මට වෛද්‍ය පරීක්ෂාවක් වෙන්කරගන්න ඕනේ."
      },
      {
        "word": "pharmacy",
        "reading": "ෆාමසි",
        "meaning": "ඖෂධහල",
        "example": "Tomorrow at ten.",
        "exampleReading": "ටුමාරෝ ඇට් ටෙන්.",
        "translation": "හෙට දහයට."
      },
      {
        "word": "symptom",
        "reading": "සිම්ප්ටම්",
        "meaning": "රෝග ලක්ෂණය",
        "example": "I'd like to book a check-up.",
        "exampleReading": "අයිඩ් ලයික් ටු බුක් අ චෙක් අප්.",
        "translation": "මට වෛද්‍ය පරීක්ෂාවක් වෙන්කරගන්න ඕනේ."
      },
      {
        "word": "temperature",
        "reading": "ටෙම්පරචර්",
        "meaning": "උණ / උෂ්ණත්වය",
        "example": "When is convenient for you?",
        "exampleReading": "වෙන් ඉස් කන්වීනියන්ට් ෆෝර් යූ?",
        "translation": "ඔබට කවදාද පහසු?"
      },
      {
        "word": "it hurts",
        "reading": "ඉට් හර්ට්ස්",
        "meaning": "මට රිදෙනවා",
        "example": "Tomorrow at ten.",
        "exampleReading": "ටුමාරෝ ඇට් ටෙන්.",
        "translation": "හෙට දහයට."
      },
      {
        "word": "rest",
        "reading": "රෙස්ට්",
        "meaning": "විවේකය",
        "example": "I'd like to book a check-up.",
        "exampleReading": "අයිඩ් ලයික් ටු බුක් අ චෙක් අප්.",
        "translation": "මට වෛද්‍ය පරීක්ෂාවක් වෙන්කරගන්න ඕනේ."
      },
      {
        "word": "health card",
        "reading": "හෙල්ත් කාඩ්",
        "meaning": "සෞඛ්‍ය කාඩ්පත",
        "example": "When is convenient for you?",
        "exampleReading": "වෙන් ඉස් කන්වීනියන්ට් ෆෝර් යූ?",
        "translation": "ඔබට කවදාද පහසු?"
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use “I need to...” for needs and “It hurts here” to describe pain. Use “I have an appointment at...” for scheduled visits.",
    "grammarTerms": [
      {
        "text": "I'd like to book a check-up.",
        "reading": "අයිඩ් ලයික් ටු බුක් අ චෙක් අප්.",
        "meaning": "මට වෛද්‍ය පරීක්ෂාවක් වෙන්කරගන්න ඕනේ."
      }
    ],
    "examples": [
      {
        "text": "I'd like to book a check-up.",
        "reading": "අයිඩ් ලයික් ටු බුක් අ චෙක් අප්.",
        "meaning": "මට වෛද්‍ය පරීක්ෂාවක් වෙන්කරගන්න ඕනේ."
      },
      {
        "text": "When is convenient for you?",
        "reading": "වෙන් ඉස් කන්වීනියන්ට් ෆෝර් යූ?",
        "meaning": "ඔබට කවදාද පහසු?"
      },
      {
        "text": "Tomorrow at ten.",
        "reading": "ටුමාරෝ ඇට් ටෙන්.",
        "meaning": "හෙට දහයට."
      }
    ],
    "dialogue": [
      {
        "text": "I'd like to book a check-up.",
        "reading": "අයිඩ් ලයික් ටු බුක් අ චෙක් අප්.",
        "meaning": "මට වෛද්‍ය පරීක්ෂාවක් වෙන්කරගන්න ඕනේ."
      },
      {
        "text": "When is convenient for you?",
        "reading": "වෙන් ඉස් කන්වීනියන්ට් ෆෝර් යූ?",
        "meaning": "ඔබට කවදාද පහසු?"
      },
      {
        "text": "Tomorrow at ten.",
        "reading": "ටුමාරෝ ඇට් ටෙන්.",
        "meaning": "හෙට දහයට."
      },
      {
        "text": "All right. Please bring your health card.",
        "reading": "ඕල් රයිට්. ප්ලීස් බ්‍රිං යෝර් හෙල්ත් කාඩ්.",
        "meaning": "හරි. සෞඛ්‍ය කාඩ්පත රැගෙන එන්න."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “I'd like to book a check-up.”",
      "audio": "I'd like to book a check-up.",
      "reading": "අයිඩ් ලයික් ටු බුක් අ චෙක් අප්.",
      "options": [
        "මට වෛද්‍ය පරීක්ෂාවක් වෙන්කරගන්න ඕනේ.",
        "වෛද්‍ය හමුවක් වෙන්කරගන්න",
        "වෛද්‍ය පරීක්ෂාව"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose “yesterday”.",
        "options": [
          "yesterday",
          "temperature",
          "it hurts"
        ],
        "answer": 0,
        "explanation": "yesterday = ඊයේ"
      },
      {
        "prompt": "Choose “salary”.",
        "options": [
          "salary",
          "it hurts",
          "rest"
        ],
        "answer": 0,
        "explanation": "salary = වැටුප"
      },
      {
        "prompt": "Choose “day off”.",
        "options": [
          "day off",
          "rest",
          "health card"
        ],
        "answer": 0,
        "explanation": "day off = නිවාඩු දිනය"
      },
      {
        "prompt": "Choose the correct appointment phrase.",
        "options": [
          "I'd like to book a check-up.",
          "health card",
          "book an appointment"
        ],
        "answer": 0,
        "explanation": "I'd like to book a check-up. = මට වෛද්‍ය පරීක්ෂාවක් වෙන්කරගන්න ඕනේ."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l4",
    "unit": "රැකියාව සහ වැඩ මුර",
    "title": "A2 · පාඩම 4 · රැකියාව සහ වැඩ මුර",
    "objective": "Handle more detailed conversations about everyday life",
    "vocabulary": [
      {
        "word": "shift",
        "reading": "ෂිෆ්ට්",
        "meaning": "වැඩ මුරය",
        "example": "Which shift are you working on Friday?",
        "exampleReading": "විච් ෂිෆ්ට් ආර් යූ වර්කින් ඔන් ෆ්‍රයිඩේ?",
        "translation": "ඔයා සිකුරාදා කුමන වැඩ මුරයද කරන්නේ?"
      },
      {
        "word": "schedule",
        "reading": "ස්කෙජූල්",
        "meaning": "කාලසටහන",
        "example": "I'm working the evening shift.",
        "exampleReading": "අයිම් වර්කින් දි ඊව්නින් ෂිෆ්ට්.",
        "translation": "මම සවස වැඩ මුරය කරනවා."
      },
      {
        "word": "colleague",
        "reading": "කොලීග්",
        "meaning": "සහ සේවකයා",
        "example": "Could we swap shifts?",
        "exampleReading": "කුඩ් වී ස්වොප් ෂිෆ්ට්ස්?",
        "translation": "අපිට වැඩ මුර මාරු කරගන්න පුළුවන්ද?"
      },
      {
        "word": "day off",
        "reading": "ඩේ ඕෆ්",
        "meaning": "නිවාඩු දිනය",
        "example": "Which shift are you working on Friday?",
        "exampleReading": "විච් ෂිෆ්ට් ආර් යූ වර්කින් ඔන් ෆ්‍රයිඩේ?",
        "translation": "ඔයා සිකුරාදා කුමන වැඩ මුරයද කරන්නේ?"
      },
      {
        "word": "overtime",
        "reading": "ඕවර්ටයිම්",
        "meaning": "අතිකාල",
        "example": "I'm working the evening shift.",
        "exampleReading": "අයිම් වර්කින් දි ඊව්නින් ෂිෆ්ට්.",
        "translation": "මම සවස වැඩ මුරය කරනවා."
      },
      {
        "word": "salary",
        "reading": "සැලරි",
        "meaning": "වැටුප",
        "example": "Could we swap shifts?",
        "exampleReading": "කුඩ් වී ස්වොප් ෂිෆ්ට්ස්?",
        "translation": "අපිට වැඩ මුර මාරු කරගන්න පුළුවන්ද?"
      },
      {
        "word": "replacement",
        "reading": "රිප්ලේස්මන්ට්",
        "meaning": "මාරුව / ආදේශය",
        "example": "We need a replacement for the evening shift.",
        "exampleReading": "වී නීඩ් අ රිප්ලේස්මන්ට් ෆෝර් දි ඊව්නින් ෂිෆ්ට්.",
        "translation": "සවස වැඩ මුරයට ආදේශකයෙක් අවශ්‍යයි."
      },
      {
        "word": "agree",
        "reading": "අග්‍රී",
        "meaning": "එකඟතාවයකට එන්න",
        "example": "We need to agree on the shift plan.",
        "exampleReading": "වී නීඩ් ටු අග්‍රී ඔන් දි ෂිෆ්ට් ප්ලෑන්.",
        "translation": "අපි වැඩ මුර සැලැස්මට එකඟ විය යුතුයි."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use “I am working the morning shift” and “Could we swap shifts?” Use will/can for simple arrangements and requests.",
    "grammarTerms": [
      {
        "text": "Which shift are you working on Friday?",
        "reading": "විච් ෂිෆ්ට් ආර් යූ වර්කින් ඔන් ෆ්‍රයිඩේ?",
        "meaning": "ඔයා සිකුරාදා කුමන වැඩ මුරයද කරන්නේ?"
      }
    ],
    "examples": [
      {
        "text": "Which shift are you working on Friday?",
        "reading": "විච් ෂිෆ්ට් ආර් යූ වර්කින් ඔන් ෆ්‍රයිඩේ?",
        "meaning": "ඔයා සිකුරාදා කුමන වැඩ මුරයද කරන්නේ?"
      },
      {
        "text": "I'm working the evening shift.",
        "reading": "අයිම් වර්කින් දි ඊව්නින් ෂිෆ්ට්.",
        "meaning": "මම සවස වැඩ මුරය කරනවා."
      },
      {
        "text": "Could we swap shifts?",
        "reading": "කුඩ් වී ස්වොප් ෂිෆ්ට්ස්?",
        "meaning": "අපිට වැඩ මුර මාරු කරගන්න පුළුවන්ද?"
      }
    ],
    "dialogue": [
      {
        "text": "Which shift are you working on Friday?",
        "reading": "විච් ෂිෆ්ට් ආර් යූ වර්කින් ඔන් ෆ්‍රයිඩේ?",
        "meaning": "ඔයා සිකුරාදා කුමන වැඩ මුරයද කරන්නේ?"
      },
      {
        "text": "I'm working the evening shift.",
        "reading": "අයිම් වර්කින් දි ඊව්නින් ෂිෆ්ට්.",
        "meaning": "මම සවස වැඩ මුරය කරනවා."
      },
      {
        "text": "Could we swap shifts?",
        "reading": "කුඩ් වී ස්වොප් ෂිෆ්ට්ස්?",
        "meaning": "අපිට වැඩ මුර මාරු කරගන්න පුළුවන්ද?"
      },
      {
        "text": "Yes, let's arrange it with the manager.",
        "reading": "යෙස්, ලෙට්ස් අරේන්ජ් ඉට් විත් දි මැනේජර්.",
        "meaning": "ඔව්, කළමනාකරු සමඟ ඒක සකස් කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “Which shift are you working on Friday?”",
      "audio": "Which shift are you working on Friday?",
      "reading": "විච් ෂිෆ්ට් ආර් යූ වර්කින් ඔන් ෆ්‍රයිඩේ?",
      "options": [
        "ඔයා සිකුරාදා කුමන වැඩ මුරයද කරන්නේ?",
        "වැඩ මුරය",
        "කාලසටහන"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose “yesterday”.",
        "options": [
          "yesterday",
          "overtime",
          "salary"
        ],
        "answer": 0,
        "explanation": "yesterday = ඊයේ"
      },
      {
        "prompt": "Choose “salary”.",
        "options": [
          "salary",
          "working hours",
          "cover a shift"
        ],
        "answer": 0,
        "explanation": "salary = වැටුප"
      },
      {
        "prompt": "Choose “day off”.",
        "options": [
          "day off",
          "cover a shift",
          "arrange"
        ],
        "answer": 0,
        "explanation": "day off = නිවාඩු දිනය"
      },
      {
        "prompt": "Choose the correct appointment phrase.",
        "options": [
          "I'd like to book a check-up.",
          "arrange",
          "shift"
        ],
        "answer": 0,
        "explanation": "I'd like to book a check-up. = මට වෛද්‍ය පරීක්ෂාවක් වෙන්කරගන්න ඕනේ."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l5",
    "unit": "අතීත කාලය",
    "title": "A2 · පාඩම 5 · අතීත සිදුවීම්",
    "objective": "Handle more detailed conversations about everyday life",
    "vocabulary": [
      {
        "word": "yesterday",
        "reading": "යෙස්ටඩේ",
        "meaning": "ඊයේ",
        "example": "What did you do yesterday?",
        "exampleReading": "වොට් ඩිඩ් යූ ඩූ යෙස්ටඩේ?",
        "translation": "ඔයා ඊයේ මොනවාද කළේ?"
      },
      {
        "word": "last week",
        "reading": "ලාස්ට් වීක්",
        "meaning": "ගිය සතියේ",
        "example": "I worked in the morning and rested later.",
        "exampleReading": "අයි වර්ක්ට් ඉන් දි මෝර්නින් ඇන්ඩ් රෙස්ටඩ් ලේටර්.",
        "translation": "මම උදේ වැඩ කළා, පස්සේ විවේක ගත්තා."
      },
      {
        "word": "worked (masculine)",
        "reading": "වර්ක්ට්",
        "meaning": "මම වැඩ කළා (පුරුෂ)",
        "example": "I worked yesterday.",
        "exampleReading": "අයි වර්ක්ට් යෙස්ටර්ඩේ.",
        "translation": "මම ඊයේ වැඩ කළා (පුරුෂ)."
      },
      {
        "word": "worked (feminine)",
        "reading": "වර්ක්ට්",
        "meaning": "මම වැඩ කළා (ස්ත්‍රී)",
        "example": "I worked yesterday.",
        "exampleReading": "අයි වර්ක්ට් යෙස්ටර්ඩේ.",
        "translation": "මම ඊයේ වැඩ කළා (ස්ත්‍රී)."
      },
      {
        "word": "was (masculine)",
        "reading": "වොස්",
        "meaning": "මම හිටියා (පුරුෂ)",
        "example": "I was at home.",
        "exampleReading": "අයි වොස් ඇට් හෝම්.",
        "translation": "මම ගෙදර හිටියා (පුරුෂ)."
      },
      {
        "word": "was (feminine)",
        "reading": "වොස්",
        "meaning": "මම හිටියා (ස්ත්‍රී)",
        "example": "I was at home.",
        "exampleReading": "අයි වොස් ඇට් හෝම්.",
        "translation": "මම ගෙදර හිටියා (ස්ත්‍රී)."
      },
      {
        "word": "saw",
        "reading": "සෝ",
        "meaning": "මම දැක්කා (පුරුෂ)",
        "example": "What did you do yesterday?",
        "exampleReading": "වොට් ඩිඩ් යූ ඩූ යෙස්ටඩේ?",
        "translation": "ඔයා ඊයේ මොනවාද කළේ?"
      },
      {
        "word": "bought",
        "reading": "බෝට්",
        "meaning": "මම මිලදී ගත්තා (පුරුෂ)",
        "example": "I worked in the morning and rested later.",
        "exampleReading": "අයි වර්ක්ට් ඉන් දි මෝර්නින් ඇන්ඩ් රෙස්ටඩ් ලේටර්.",
        "translation": "මම උදේ වැඩ කළා, පස්සේ විවේක ගත්තා."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use the past simple for finished events: “I worked yesterday.” Regular verbs often take -ed; some common verbs are irregular, such as go/went and buy/bought.",
    "grammarTerms": [
      {
        "text": "What did you do yesterday?",
        "reading": "වොට් ඩිඩ් යූ ඩූ යෙස්ටඩේ?",
        "meaning": "ඔයා ඊයේ මොනවාද කළේ?"
      }
    ],
    "examples": [
      {
        "text": "What did you do yesterday?",
        "reading": "වොට් ඩිඩ් යූ ඩූ යෙස්ටඩේ?",
        "meaning": "ඔයා ඊයේ මොනවාද කළේ?"
      },
      {
        "text": "I worked in the morning and rested later.",
        "reading": "අයි වර්ක්ට් ඉන් දි මෝර්නින් ඇන්ඩ් රෙස්ටඩ් ලේටර්.",
        "meaning": "මම උදේ වැඩ කළා, පස්සේ විවේක ගත්තා."
      },
      {
        "text": "Did you go to the shop?",
        "reading": "ඩිඩ් යූ ගෝ ටු දි ෂොප්?",
        "meaning": "ඔයා කඩයට ගියාද?"
      }
    ],
    "dialogue": [
      {
        "text": "What did you do yesterday?",
        "reading": "වොට් ඩිඩ් යූ ඩූ යෙස්ටඩේ?",
        "meaning": "ඔයා ඊයේ මොනවාද කළේ?"
      },
      {
        "text": "I worked in the morning and rested later.",
        "reading": "අයි වර්ක්ට් ඉන් දි මෝර්නින් ඇන්ඩ් රෙස්ටඩ් ලේටර්.",
        "meaning": "මම උදේ වැඩ කළා, පස්සේ විවේක ගත්තා."
      },
      {
        "text": "Did you go to the shop?",
        "reading": "ඩිඩ් යූ ගෝ ටු දි ෂොප්?",
        "meaning": "ඔයා කඩයට ගියාද?"
      },
      {
        "text": "Yes, I bought bread and milk.",
        "reading": "යෙස්, අයි බෝට් බ්‍රෙඩ් ඇන්ඩ් මිල්ක්.",
        "meaning": "ඔව්, මම පාන් සහ කිරි මිලදී ගත්තා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “What did you do yesterday?”",
      "audio": "What did you do yesterday?",
      "reading": "වොට් ඩිඩ් යූ ඩූ යෙස්ටඩේ?",
      "options": [
        "ඔයා ඊයේ මොනවාද කළේ?",
        "ඊයේ",
        "ගිය සතියේ"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose “yesterday”.",
        "options": [
          "yesterday",
          "was",
          "were"
        ],
        "answer": 0,
        "explanation": "yesterday = ඊයේ"
      },
      {
        "prompt": "Choose “salary”.",
        "options": [
          "salary",
          "were",
          "saw"
        ],
        "answer": 0,
        "explanation": "salary = වැටුප"
      },
      {
        "prompt": "Choose “day off”.",
        "options": [
          "day off",
          "saw",
          "bought"
        ],
        "answer": 0,
        "explanation": "day off = නිවාඩු දිනය"
      },
      {
        "prompt": "Choose the correct appointment phrase.",
        "options": [
          "I'd like to book a check-up.",
          "bought",
          "yesterday"
        ],
        "answer": 0,
        "explanation": "I'd like to book a check-up. = මට වෛද්‍ය පරීක්ෂාවක් වෙන්කරගන්න ඕනේ."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l6",
    "unit": "සැලසුම් සහ ආරාධනා",
    "title": "A2 · Lesson 6 · Plans, invitations and arrangements",
    "objective": "Make plans, invite people and arrange a time to meet",
    "vocabulary": [
      {
        "word": "plan",
        "reading": "ප්ලෑන්",
        "meaning": "සැලැස්ම",
        "example": "What are you planning for the weekend?",
        "exampleReading": "වොට් ආර් යූ ප්ලෑනින් ෆෝර් දි වීකෙන්ඩ්?",
        "translation": "සති අන්තයට මොනවාද සැලසුම් කරන්නේ?"
      },
      {
        "word": "invite",
        "reading": "ඉන්වයිට්",
        "meaning": "ආරාධනා කරන්න",
        "example": "I want to invite my friends to dinner.",
        "exampleReading": "අයි වොන්ට් ටු ඉන්වයිට් මයි ෆ්‍රෙන්ඩ්ස් ටු ඩිනර්.",
        "translation": "මට මිතුරන්ට රාත්‍රී ආහාරයට ආරාධනා කරන්න ඕනේ."
      },
      {
        "word": "arrangement",
        "reading": "අරේන්ජ්මන්ට්",
        "meaning": "එකඟතාව / සැලසුම",
        "example": "Would you like to have coffee tonight?",
        "exampleReading": "වුඩ් යූ ලයික් ටු හැව් කොෆී ටුනයිට්?",
        "translation": "අද සවස කෝපි බොන්න කැමතිද?"
      },
      {
        "word": "available",
        "reading": "අවේලබල්",
        "meaning": "නිදහස් / හිස්",
        "example": "What are you planning for the weekend?",
        "exampleReading": "වොට් ආර් යූ ප්ලෑනින් ෆෝර් දි වීකෙන්ඩ්?",
        "translation": "සති අන්තයට මොනවාද සැලසුම් කරන්නේ?"
      },
      {
        "word": "tonight",
        "reading": "ටුනයිට්",
        "meaning": "අද සවස",
        "example": "Would you like to have coffee tonight?",
        "exampleReading": "වුඩ් යූ ලයික් ටු හැව් කොෆී ටුනයිට්?",
        "translation": "අද සවස කෝපි බොන්න කැමතිද?"
      },
      {
        "word": "maybe",
        "reading": "මේබි",
        "meaning": "සමහරවිට",
        "example": "Would you like to have coffee tonight?",
        "exampleReading": "වුඩ් යූ ලයික් ටු හැව් කොෆී ටුනයිට්?",
        "translation": "අද සවස කෝපි බොන්න කැමතිද?"
      },
      {
        "word": "definitely",
        "reading": "ඩෙෆිනිට්ලි",
        "meaning": "නිසැකවම",
        "example": "What are you planning for the weekend?",
        "exampleReading": "වොට් ආර් යූ ප්ලෑනින් ෆෝර් දි වීකෙන්ඩ්?",
        "translation": "සති අන්තයට මොනවාද සැලසුම් කරන්නේ?"
      },
      {
        "word": "see you",
        "reading": "සී යූ",
        "meaning": "අපි හමුවෙමු",
        "example": "I'm planning to visit the city centre.",
        "exampleReading": "අයිම් ප්ලෑනින් ටු විසිට් දි සිටි සෙන්ටර්.",
        "translation": "මම නගර මධ්‍යයට යන්න සැලසුම් කරනවා."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use “I'm planning to...” for intentions, “Would you like to...?” for invitations, and “What time shall we meet?” to arrange a time.",
    "grammarTerms": [
      {
        "text": "What are you planning for the weekend?",
        "reading": "වොට් ආර් යූ ප්ලෑනින් ෆෝර් දි වීකෙන්ඩ්?",
        "meaning": "සති අන්තයට මොනවාද සැලසුම් කරන්නේ?"
      }
    ],
    "examples": [
      {
        "text": "What are you planning for the weekend?",
        "reading": "වොට් ආර් යූ ප්ලෑනින් ෆෝර් දි වීකෙන්ඩ්?",
        "meaning": "සති අන්තයට මොනවාද සැලසුම් කරන්නේ?"
      },
      {
        "text": "I'm planning to visit the city centre.",
        "reading": "අයිම් ප්ලෑනින් ටු විසිට් දි සිටි සෙන්ටර්.",
        "meaning": "මම නගර මධ්‍යයට යන්න සැලසුම් කරනවා."
      },
      {
        "text": "Would you like to have coffee tonight?",
        "reading": "වුඩ් යූ ලයික් ටු හැව් කොෆී ටුනයිට්?",
        "meaning": "අද සවස කෝපි බොන්න කැමතිද?"
      }
    ],
    "dialogue": [
      {
        "text": "Would you like to have coffee tonight?",
        "reading": "වුඩ් යූ ලයික් ටු හැව් කොෆී ටුනයිට්?",
        "meaning": "අද සවස කෝපි බොන්න කැමතිද?"
      },
      {
        "text": "That sounds great. What time?",
        "reading": "දැට් සවුන්ඩ්ස් ග්‍රේට්. වොට් ටයිම්?",
        "meaning": "ඒක හොඳයි. කීයටද?"
      },
      {
        "text": "At seven, in front of the station.",
        "reading": "ඇට් සෙවන්, ඉන් ෆ්‍රන්ට් ඔෆ් දි ස්ටේෂන්.",
        "meaning": "හතට, ස්ථානය ඉදිරිපිට."
      },
      {
        "text": "Perfect. See you then!",
        "reading": "පර්ෆෙක්ට්. සී යූ දෙන්!",
        "meaning": "හරිම හොඳයි. එහෙනම් හමුවෙමු!"
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “Would you like to have coffee tonight?”",
      "audio": "Would you like to have coffee tonight?",
      "reading": "වුඩ් යූ ලයික් ටු හැව් කොෆී ටුනයිට්?",
      "options": [
        "අද සවස කෝපි බොන්න කැමතිද?",
        "සති අන්තයට මොනවාද සැලසුම් කරන්නේ?",
        "මම නගර මධ්‍යයට යන්න සැලසුම් කරනවා."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose a polite invitation.",
        "options": [
          "Would you like to come with us?",
          "Where is the ticket?",
          "It is raining."
        ],
        "answer": 0,
        "explanation": "Would you like to come with us? = correct answer"
      },
      {
        "prompt": "Choose “tomorrow”.",
        "options": [
          "tomorrow",
          "yesterday",
          "today"
        ],
        "answer": 0,
        "explanation": "tomorrow = හෙට"
      },
      {
        "prompt": "Choose “please”.",
        "options": [
          "please",
          "maybe",
          "definitely"
        ],
        "answer": 0,
        "explanation": "please = කරුණාකර"
      },
      {
        "prompt": "Choose the polite request for help.",
        "options": [
          "Could you help me, please?",
          "How much is it?",
          "See you."
        ],
        "answer": 0,
        "explanation": "Could you help me, please? = කරුණාකර මට උදව් කරන්න පුළුවන්ද?"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l7",
    "unit": "සාප්පු සවාරි",
    "title": "A2 · Lesson 7 · Shopping, comparisons and returns",
    "objective": "Compare products, ask about prices and exchange an item",
    "vocabulary": [
      {
        "word": "price",
        "reading": "ප්‍රයිස්",
        "meaning": "මිල",
        "example": "How much is this jacket?",
        "exampleReading": "හවු මච් ඉස් දිස් ජැකට්?",
        "translation": "මේ ජැකට් එක කීයද?"
      },
      {
        "word": "cheap",
        "reading": "චීප්",
        "meaning": "ලාභ",
        "example": "This one is cheaper than that one.",
        "exampleReading": "දිස් වන් ඉස් චීපර් දැන් දැට් වන්.",
        "translation": "මේක අරකට වඩා ලාභයි."
      },
      {
        "word": "expensive",
        "reading": "ඉක්ස්පෙන්සිව්",
        "meaning": "මිල අධික",
        "example": "Could I exchange it for a different size?",
        "exampleReading": "කුඩ් අයි ඉක්ස්චේන්ජ් ඉට් ෆෝර් අ ඩිෆරන්ට් සයිස්?",
        "translation": "මට මේක වෙනත් ප්‍රමාණයකට මාරු කළ හැකිද?"
      },
      {
        "word": "size",
        "reading": "සයිස්",
        "meaning": "ප්‍රමාණය",
        "example": "Could I exchange it for a different size?",
        "exampleReading": "කුඩ් අයි ඉක්ස්චේන්ජ් ඉට් ෆෝර් අ ඩිෆරන්ට් සයිස්?",
        "translation": "මට මේක වෙනත් ප්‍රමාණයකට මාරු කළ හැකිද?"
      },
      {
        "word": "try on",
        "reading": "ට්‍රයි ඔන්",
        "meaning": "ඇඳලා / අත්හදා බලනවා",
        "example": "This one is cheaper than that one.",
        "exampleReading": "දිස් වන් ඉස් චීපර් දැන් දැට් වන්.",
        "translation": "මේක අරකට වඩා ලාභයි."
      },
      {
        "word": "receipt",
        "reading": "රිසීට්",
        "meaning": "රිසිට්පත / බිල",
        "example": "Could I exchange it for a different size?",
        "exampleReading": "කුඩ් අයි ඉක්ස්චේන්ජ් ඉට් ෆෝර් අ ඩිෆරන්ට් සයිස්?",
        "translation": "මට මේක වෙනත් ප්‍රමාණයකට මාරු කළ හැකිද?"
      },
      {
        "word": "exchange",
        "reading": "ඉක්ස්චේන්ජ්",
        "meaning": "මාරු කරනවා",
        "example": "Could I exchange it for a different size?",
        "exampleReading": "කුඩ් අයි ඉක්ස්චේන්ජ් ඉට් ෆෝර් අ ඩිෆරන්ට් සයිස්?",
        "translation": "මට මේක වෙනත් ප්‍රමාණයකට මාරු කළ හැකිද?"
      },
      {
        "word": "discount",
        "reading": "ඩිස්කවුන්ට්",
        "meaning": "වට්ටම",
        "example": "This one is cheaper than that one.",
        "exampleReading": "දිස් වන් ඉස් චීපර් දැන් දැට් වන්.",
        "translation": "මේක අරකට වඩා ලාභයි."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use comparative adjectives with “-er” or “more”: cheaper than, more expensive than. Ask for an exchange with “Could I exchange this for a different size?”",
    "grammarTerms": [
      {
        "text": "How much is this jacket?",
        "reading": "හවු මච් ඉස් දිස් ජැකට්?",
        "meaning": "මේ ජැකට් එක කීයද?"
      }
    ],
    "examples": [
      {
        "text": "How much is this jacket?",
        "reading": "හවු මච් ඉස් දිස් ජැකට්?",
        "meaning": "මේ ජැකට් එක කීයද?"
      },
      {
        "text": "This one is cheaper than that one.",
        "reading": "දිස් වන් ඉස් චීපර් දැන් දැට් වන්.",
        "meaning": "මේක අරකට වඩා ලාභයි."
      },
      {
        "text": "Could I exchange it for a different size?",
        "reading": "කුඩ් අයි ඉක්ස්චේන්ජ් ඉට් ෆෝර් අ ඩිෆරන්ට් සයිස්?",
        "meaning": "මට මේක වෙනත් ප්‍රමාණයකට මාරු කළ හැකිද?"
      }
    ],
    "dialogue": [
      {
        "text": "Can I try this T-shirt on?",
        "reading": "කැන් අයි ට්‍රයි දිස් ටී ෂර්ට් ඔන්?",
        "meaning": "මට මේ ටී ෂර්ට් එක ඇඳලා බලන්න පුළුවන්ද?"
      },
      {
        "text": "Of course. The fitting room is over there.",
        "reading": "ඔෆ් කෝර්ස්. දි ෆිටින් රූම් ඉස් ඕවර් දෙයාර්.",
        "meaning": "අනිවාර්යයෙන්. ඇඳුම් මාරු කරන කාමරය එතැන."
      },
      {
        "text": "Do you have a larger size?",
        "reading": "ඩූ යූ හැව් අ ලාජර් සයිස්?",
        "meaning": "මීට වඩා ලොකු ප්‍රමාණයක් තියෙනවාද?"
      },
      {
        "text": "Yes, here you are.",
        "reading": "යෙස්, හියර් යූ ආර්.",
        "meaning": "ඔව්, මෙන්න."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “Could I exchange it for a different size?”",
      "audio": "Could I exchange it for a different size?",
      "reading": "කුඩ් අයි ඉක්ස්චේන්ජ් ඉට් ෆෝර් අ ඩිෆරන්ට් සයිස්?",
      "options": [
        "මට මේ ටී ෂර්ට් එක ඇඳලා බලන්න පුළුවන්ද?",
        "මේ ජැකට් එක කීයද?",
        "මේක අරකට වඩා ලාභයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “discount”.",
        "options": [
          "discount",
          "receipt",
          "size"
        ],
        "answer": 0,
        "explanation": "discount = correct answer"
      },
      {
        "prompt": "Choose “tomorrow”.",
        "options": [
          "tomorrow",
          "yesterday",
          "today"
        ],
        "answer": 0,
        "explanation": "tomorrow = හෙට"
      },
      {
        "prompt": "Choose “please”.",
        "options": [
          "please",
          "maybe",
          "definitely"
        ],
        "answer": 0,
        "explanation": "please = කරුණාකර"
      },
      {
        "prompt": "Choose the polite request for help.",
        "options": [
          "Could you help me, please?",
          "How much is it?",
          "See you."
        ],
        "answer": 0,
        "explanation": "Could you help me, please? = කරුණාකර මට උදව් කරන්න පුළුවන්ද?"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l8",
    "unit": "ගමන් සහ නවාතැන්",
    "title": "A2 · Lesson 8 · Travel plans, hotels and tickets",
    "objective": "Discuss transport, travel times and hotel reservations",
    "vocabulary": [
      {
        "word": "journey",
        "reading": "ජර්නි",
        "meaning": "ගමන",
        "example": "I'm travelling to Novi Sad tomorrow.",
        "exampleReading": "අයිම් ට්‍රැවලින් ටු නොවි සාද් ටුමාරෝ.",
        "translation": "මම හෙට නොවි සාද් යනවා."
      },
      {
        "word": "ticket",
        "reading": "ටික්කට්",
        "meaning": "ටිකට්පත",
        "example": "How much is a return ticket?",
        "exampleReading": "හවු මච් ඉස් අ රිටර්න් ටික්කට්?",
        "translation": "ආපසු ටිකට්පත කීයද?"
      },
      {
        "word": "return ticket",
        "reading": "රිටර්න් ටික්කට්",
        "meaning": "ආපසු ටිකට්පත",
        "example": "How much is a return ticket?",
        "exampleReading": "හවු මච් ඉස් අ රිටර්න් ටික්කට්?",
        "translation": "ආපසු ටිකට්පත කීයද?"
      },
      {
        "word": "book",
        "reading": "බුක්",
        "meaning": "වෙන්කරවා ගන්නවා",
        "example": "I've booked a room at the hotel.",
        "exampleReading": "අයිව් බුක්ට් අ රූම් ඇට් දි හෝටෙල්.",
        "translation": "මම හෝටලයේ කාමරයක් වෙන්කරගෙන තියෙනවා."
      },
      {
        "word": "hotel",
        "reading": "හෝටෙල්",
        "meaning": "හෝටලය",
        "example": "I've booked a room at the hotel.",
        "exampleReading": "අයිව් බුක්ට් අ රූම් ඇට් දි හෝටෙල්.",
        "translation": "මම හෝටලයේ කාමරයක් වෙන්කරගෙන තියෙනවා."
      },
      {
        "word": "check-in",
        "reading": "චෙක් ඉන්",
        "meaning": "ලියාපදිංචිය / check-in",
        "example": "I've booked a room at the hotel.",
        "exampleReading": "අයිව් බුක්ට් අ රූම් ඇට් දි හෝටෙල්.",
        "translation": "මම හෝටලයේ කාමරයක් වෙන්කරගෙන තියෙනවා."
      },
      {
        "word": "departure",
        "reading": "ඩිපාර්චර්",
        "meaning": "පිටත්වීම",
        "example": "I'm travelling to Novi Sad tomorrow.",
        "exampleReading": "අයිම් ට්‍රැවලින් ටු නොවි සාද් ටුමාරෝ.",
        "translation": "මම හෙට නොවි සාද් යනවා."
      },
      {
        "word": "arrival",
        "reading": "අරයිවල්",
        "meaning": "පැමිණීම",
        "example": "How much is a return ticket?",
        "exampleReading": "හවු මච් ඉස් අ රිටර්න් ටික්කට්?",
        "translation": "ආපසු ටිකට්පත කීයද?"
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use “I'm travelling to...” for destinations. Ask about schedules with “What time does it leave?” and reservations with “I have a booking under the name...”.",
    "grammarTerms": [
      {
        "text": "I'm travelling to Novi Sad tomorrow.",
        "reading": "අයිම් ට්‍රැවලින් ටු නොවි සාද් ටුමාරෝ.",
        "meaning": "මම හෙට නොවි සාද් යනවා."
      }
    ],
    "examples": [
      {
        "text": "I'm travelling to Novi Sad tomorrow.",
        "reading": "අයිම් ට්‍රැවලින් ටු නොවි සාද් ටුමාරෝ.",
        "meaning": "මම හෙට නොවි සාද් යනවා."
      },
      {
        "text": "How much is a return ticket?",
        "reading": "හවු මච් ඉස් අ රිටර්න් ටික්කට්?",
        "meaning": "ආපසු ටිකට්පත කීයද?"
      },
      {
        "text": "I've booked a room at the hotel.",
        "reading": "අයිව් බුක්ට් අ රූම් ඇට් දි හෝටෙල්.",
        "meaning": "මම හෝටලයේ කාමරයක් වෙන්කරගෙන තියෙනවා."
      }
    ],
    "dialogue": [
      {
        "text": "Do you have a reservation?",
        "reading": "ඩූ යූ හැව් අ රිසර්වේෂන්?",
        "meaning": "ඔබට වෙන්කිරීමක් තිබෙනවාද?"
      },
      {
        "text": "Yes, under the name Perera.",
        "reading": "යෙස්, අන්ඩර් දි නේම් පෙරේරා.",
        "meaning": "ඔව්, පෙරේරා නමින්."
      },
      {
        "text": "Breakfast is included.",
        "reading": "බ්‍රෙක්ෆස්ට් ඉස් ඉන්ක්ලූඩඩ්.",
        "meaning": "උදෑසන ආහාරය ඇතුළත්."
      },
      {
        "text": "What time is check-out?",
        "reading": "වොට් ටයිම් ඉස් චෙක් අවුට්?",
        "meaning": "පිටත්වීමේ වේලාව කීයද?"
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “How much is a return ticket?”",
      "audio": "How much is a return ticket?",
      "reading": "හවු මච් ඉස් අ රිටර්න් ටික්කට්?",
      "options": [
        "ඔබට වෙන්කිරීමක් තිබෙනවාද?",
        "මම හෙට නොවි සාද් යනවා.",
        "ආපසු ටිකට්පත කීයද?"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “departure”.",
        "options": [
          "departure",
          "arrival",
          "hotel"
        ],
        "answer": 0,
        "explanation": "departure = correct answer"
      },
      {
        "prompt": "Choose “tomorrow”.",
        "options": [
          "tomorrow",
          "yesterday",
          "today"
        ],
        "answer": 0,
        "explanation": "tomorrow = හෙට"
      },
      {
        "prompt": "Choose “please”.",
        "options": [
          "please",
          "maybe",
          "definitely"
        ],
        "answer": 0,
        "explanation": "please = කරුණාකර"
      },
      {
        "prompt": "Choose the polite request for help.",
        "options": [
          "Could you help me, please?",
          "How much is it?",
          "See you."
        ],
        "answer": 0,
        "explanation": "Could you help me, please? = කරුණාකර මට උදව් කරන්න පුළුවන්ද?"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l9",
    "unit": "සේවා සහ ගැටලු විසඳීම",
    "title": "A2 · Lesson 9 · Customer service and polite requests",
    "objective": "Explain a problem and ask for help politely",
    "vocabulary": [
      {
        "word": "problem",
        "reading": "ප්‍රොබ්ලම්",
        "meaning": "ගැටලුව",
        "example": "There is a problem with the internet.",
        "exampleReading": "දෙයාර් ඉස් අ ප්‍රොබ්ලම් විත් දි ඉන්ටර්නෙට්.",
        "translation": "අන්තර්ජාලය සම්බන්ධ ගැටලුවක් තියෙනවා."
      },
      {
        "word": "help",
        "reading": "හෙල්ප්",
        "meaning": "උදව්",
        "example": "Could you help me, please?",
        "exampleReading": "කුඩ් යූ හෙල්ප් මී ප්ලීස්?",
        "translation": "කරුණාකර මට උදව් කරන්න පුළුවන්ද?"
      },
      {
        "word": "incorrect",
        "reading": "ඉන්කරෙක්ට්",
        "meaning": "වැරදි ලෙස",
        "example": "The bill is incorrect.",
        "exampleReading": "දි බිල් ඉස් ඉන්කරෙක්ට්.",
        "translation": "බිල වැරදියි."
      },
      {
        "word": "missing",
        "reading": "මිසිං",
        "meaning": "අඩුයි / නැහැ",
        "example": "There is a problem with the internet.",
        "exampleReading": "දෙයාර් ඉස් අ ප්‍රොබ්ලම් විත් දි ඉන්ටර්නෙට්.",
        "translation": "අන්තර්ජාලය සම්බන්ධ ගැටලුවක් තියෙනවා."
      },
      {
        "word": "repair",
        "reading": "රිපෙයාර්",
        "meaning": "අලුත්වැඩියා කරනවා",
        "example": "Could you help me, please?",
        "exampleReading": "කුඩ් යූ හෙල්ප් මී ප්ලීස්?",
        "translation": "කරුණාකර මට උදව් කරන්න පුළුවන්ද?"
      },
      {
        "word": "bill",
        "reading": "බිල්",
        "meaning": "බිල",
        "example": "The bill is incorrect.",
        "exampleReading": "දි බිල් ඉස් ඉන්කරෙක්ට්.",
        "translation": "බිල වැරදියි."
      },
      {
        "word": "please",
        "reading": "ප්ලීස්",
        "meaning": "කරුණාකර",
        "example": "Could you help me, please?",
        "exampleReading": "කුඩ් යූ හෙල්ප් මී ප්ලීස්?",
        "translation": "කරුණාකර මට උදව් කරන්න පුළුවන්ද?"
      },
      {
        "word": "possible",
        "reading": "පොසිබල්",
        "meaning": "හැකි",
        "example": "Could you help me, please?",
        "exampleReading": "කුඩ් යූ හෙල්ප් මී ප්ලීස්?",
        "translation": "කරුණාකර මට උදව් කරන්න පුළුවන්ද?"
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use “Could you...?” for polite requests and “There seems to be a problem with...” to explain an issue. Add “please” to make requests courteous.",
    "grammarTerms": [
      {
        "text": "There is a problem with the internet.",
        "reading": "දෙයාර් ඉස් අ ප්‍රොබ්ලම් විත් දි ඉන්ටර්නෙට්.",
        "meaning": "අන්තර්ජාලය සම්බන්ධ ගැටලුවක් තියෙනවා."
      }
    ],
    "examples": [
      {
        "text": "There is a problem with the internet.",
        "reading": "දෙයාර් ඉස් අ ප්‍රොබ්ලම් විත් දි ඉන්ටර්නෙට්.",
        "meaning": "අන්තර්ජාලය සම්බන්ධ ගැටලුවක් තියෙනවා."
      },
      {
        "text": "Could you help me, please?",
        "reading": "කුඩ් යූ හෙල්ප් මී ප්ලීස්?",
        "meaning": "කරුණාකර මට උදව් කරන්න පුළුවන්ද?"
      },
      {
        "text": "The bill is incorrect.",
        "reading": "දි බිල් ඉස් ඉන්කරෙක්ට්.",
        "meaning": "බිල වැරදියි."
      }
    ],
    "dialogue": [
      {
        "text": "Excuse me, there is a problem.",
        "reading": "ඉක්ස්කියුස් මී, දෙයාර් ඉස් අ ප්‍රොබ්ලම්.",
        "meaning": "සමාවන්න, ගැටලුවක් තියෙනවා."
      },
      {
        "text": "What seems to be wrong?",
        "reading": "වොට් සීම්ස් ටු බී රෝං?",
        "meaning": "මොකක්ද ගැටලුව?"
      },
      {
        "text": "One item is missing.",
        "reading": "වන් අයිටම් ඉස් මිසිං.",
        "meaning": "එක් භාණ්ඩයක් අඩුයි."
      },
      {
        "text": "We'll check it right away.",
        "reading": "වීල් චෙක් ඉට් රයිට් අවේ.",
        "meaning": "අපි දැන්ම පරීක්ෂා කරන්නම්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “Could you help me, please?”",
      "audio": "Could you help me, please?",
      "reading": "කුඩ් යූ හෙල්ප් මී ප්ලීස්?",
      "options": [
        "සමාවන්න, ගැටලුවක් තියෙනවා.",
        "අන්තර්ජාලය සම්බන්ධ ගැටලුවක් තියෙනවා.",
        "කරුණාකර මට උදව් කරන්න පුළුවන්ද?"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the polite way to ask for help.",
        "options": [
          "Could you help me, please?",
          "How much is it?",
          "See you tomorrow."
        ],
        "answer": 0,
        "explanation": "Could you help me, please? = correct answer"
      },
      {
        "prompt": "Choose “tomorrow”.",
        "options": [
          "tomorrow",
          "yesterday",
          "today"
        ],
        "answer": 0,
        "explanation": "tomorrow = හෙට"
      },
      {
        "prompt": "Choose “please”.",
        "options": [
          "please",
          "maybe",
          "definitely"
        ],
        "answer": 0,
        "explanation": "please = කරුණාකර"
      },
      {
        "prompt": "Choose the polite request for help.",
        "options": [
          "Could you help me, please?",
          "How much is it?",
          "See you."
        ],
        "answer": 0,
        "explanation": "Could you help me, please? = කරුණාකර මට උදව් කරන්න පුළුවන්ද?"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l10",
    "unit": "කාලගුණය සහ අනාගතය",
    "title": "A2 · Lesson 10 · Weather, clothes and future plans",
    "objective": "Describe the weather and talk about future intentions",
    "vocabulary": [
      {
        "word": "weather",
        "reading": "වෙදර්",
        "meaning": "කාලගුණය / වේලාව",
        "example": "What's the weather like today?",
        "exampleReading": "වොට්ස් දි වෙදර් ලයික් ටුඩේ?",
        "translation": "අද කාලගුණය කොහොමද?"
      },
      {
        "word": "sunny",
        "reading": "සනි",
        "meaning": "අව්ව සහිත",
        "example": "It's cold and cloudy today.",
        "exampleReading": "ඉට්ස් කෝල්ඩ් ඇන්ඩ් ක්ලවුඩි ටුඩේ.",
        "translation": "අද සීතලයි, වලාකුළු සහිතයි."
      },
      {
        "word": "cloudy",
        "reading": "ක්ලවුඩි",
        "meaning": "වලාකුළු සහිත",
        "example": "It's cold and cloudy today.",
        "exampleReading": "ඉට්ස් කෝල්ඩ් ඇන්ඩ් ක්ලවුඩි ටුඩේ.",
        "translation": "අද සීතලයි, වලාකුළු සහිතයි."
      },
      {
        "word": "rain",
        "reading": "රේන්",
        "meaning": "වැස්ස",
        "example": "What's the weather like today?",
        "exampleReading": "වොට්ස් දි වෙදර් ලයික් ටුඩේ?",
        "translation": "අද කාලගුණය කොහොමද?"
      },
      {
        "word": "cold",
        "reading": "කෝල්ඩ්",
        "meaning": "සීතල",
        "example": "It's cold and cloudy today.",
        "exampleReading": "ඉට්ස් කෝල්ඩ් ඇන්ඩ් ක්ලවුඩි ටුඩේ.",
        "translation": "අද සීතලයි, වලාකුළු සහිතයි."
      },
      {
        "word": "warm",
        "reading": "වෝර්ම්",
        "meaning": "උණුසුම්",
        "example": "I'm going to travel next week.",
        "exampleReading": "අයිම් ගොයිං ටු ට්‍රැවල් නෙක්ස්ට් වීක්.",
        "translation": "ඊළඟ සතියේ මම ගමන් කරන්න යනවා."
      },
      {
        "word": "jacket",
        "reading": "ජැකට්",
        "meaning": "ජැකට් එක",
        "example": "What's the weather like today?",
        "exampleReading": "වොට්ස් දි වෙදර් ලයික් ටුඩේ?",
        "translation": "අද කාලගුණය කොහොමද?"
      },
      {
        "word": "next week",
        "reading": "නෙක්ස්ට් වීක්",
        "meaning": "ඊළඟ සතියේ",
        "example": "I'm going to travel next week.",
        "exampleReading": "අයිම් ගොයිං ටු ට්‍රැවල් නෙක්ස්ට් වීක්.",
        "translation": "ඊළඟ සතියේ මම ගමන් කරන්න යනවා."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use “will” for predictions and “going to” for plans: “It will rain tomorrow”; “I'm going to travel next week.”",
    "grammarTerms": [
      {
        "text": "What's the weather like today?",
        "reading": "වොට්ස් දි වෙදර් ලයික් ටුඩේ?",
        "meaning": "අද කාලගුණය කොහොමද?"
      }
    ],
    "examples": [
      {
        "text": "What's the weather like today?",
        "reading": "වොට්ස් දි වෙදර් ලයික් ටුඩේ?",
        "meaning": "අද කාලගුණය කොහොමද?"
      },
      {
        "text": "It's cold and cloudy today.",
        "reading": "ඉට්ස් කෝල්ඩ් ඇන්ඩ් ක්ලවුඩි ටුඩේ.",
        "meaning": "අද සීතලයි, වලාකුළු සහිතයි."
      },
      {
        "text": "I'm going to travel next week.",
        "reading": "අයිම් ගොයිං ටු ට්‍රැවල් නෙක්ස්ට් වීක්.",
        "meaning": "ඊළඟ සතියේ මම ගමන් කරන්න යනවා."
      }
    ],
    "dialogue": [
      {
        "text": "Will it rain tomorrow?",
        "reading": "විල් ඉට් රේන් ටුමාරෝ?",
        "meaning": "හෙට වැස්ස වැටෙයිද?"
      },
      {
        "text": "No, it will be sunny.",
        "reading": "නෝ, ඉට් විල් බී සනි.",
        "meaning": "නැහැ, අව්ව තියේවි."
      },
      {
        "text": "What are you going to wear?",
        "reading": "වොට් ආර් යූ ගොයිං ටු වෙයාර්?",
        "meaning": "ඔයා මොනවාද අඳින්න යන්නේ?"
      },
      {
        "text": "I'm going to wear a jacket.",
        "reading": "අයිම් ගොයිං ටු වෙයාර් අ ජැකට්.",
        "meaning": "මම ජැකට් එකක් අඳින්න යනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “What's the weather like today?”",
      "audio": "What's the weather like today?",
      "reading": "වොට්ස් දි වෙදර් ලයික් ටුඩේ?",
      "options": [
        "හෙට වැස්ස වැටෙයිද?",
        "අද කාලගුණය කොහොමද?",
        "අද සීතලයි, වලාකුළු සහිතයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “cloudy”.",
        "options": [
          "cloudy",
          "sunny",
          "warm"
        ],
        "answer": 0,
        "explanation": "cloudy = correct answer"
      },
      {
        "prompt": "Choose “tomorrow”.",
        "options": [
          "tomorrow",
          "yesterday",
          "today"
        ],
        "answer": 0,
        "explanation": "tomorrow = හෙට"
      },
      {
        "prompt": "Choose “please”.",
        "options": [
          "please",
          "maybe",
          "definitely"
        ],
        "answer": 0,
        "explanation": "please = කරුණාකර"
      },
      {
        "prompt": "Choose the polite request for help.",
        "options": [
          "Could you help me, please?",
          "How much is it?",
          "See you."
        ],
        "answer": 0,
        "explanation": "Could you help me, please? = කරුණාකර මට උදව් කරන්න පුළුවන්ද?"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l11",
    "unit": "ආහාර සහ අවන්හල්",
    "title": "A2 · Lesson 11 · Food and ordering at a restaurant",
    "objective": "Handle more detailed everyday conversations",
    "vocabulary": [
      {
        "word": "menu",
        "reading": "මෙනියු",
        "meaning": "මෙනුව",
        "example": "Could I see the menu, please?",
        "exampleReading": "කුඩ් අයි සී දි මෙනියු ප්ලීස්?",
        "translation": "කරුණාකර මට මෙනුව බලන්න පුළුවන්ද?"
      },
      {
        "word": "order",
        "reading": "ඕඩර්",
        "meaning": "ඇණවුම් කරනවා",
        "example": "I'd like the chicken salad.",
        "exampleReading": "අයිඩ් ලයික් දි චිකන් සැලඩ්.",
        "translation": "මට කුකුළු මස් සලාදය ඕනේ."
      },
      {
        "word": "dish",
        "reading": "ඩිෂ්",
        "meaning": "කෑම",
        "example": "Could I have it without onions?",
        "exampleReading": "කුඩ් අයි හැව් ඉට් විදවුට් අනියන්ස්?",
        "translation": "මට ඒක ලූනු නැතිව ලබාගන්න පුළුවන්ද?"
      },
      {
        "word": "drink",
        "reading": "ඩ්‍රිංක්",
        "meaning": "පානය",
        "example": "Could I see the menu, please?",
        "exampleReading": "කුඩ් අයි සී දි මෙනියු ප්ලීස්?",
        "translation": "කරුණාකර මට මෙනුව බලන්න පුළුවන්ද?"
      },
      {
        "word": "delicious",
        "reading": "ඩිලිෂස්",
        "meaning": "රසවත්",
        "example": "I'd like the chicken salad.",
        "exampleReading": "අයිඩ් ලයික් දි චිකන් සැලඩ්.",
        "translation": "මට කුකුළු මස් සලාදය ඕනේ."
      },
      {
        "word": "without",
        "reading": "විදවුට්",
        "meaning": "නැතිව",
        "example": "Could I have it without onions?",
        "exampleReading": "කුඩ් අයි හැව් ඉට් විදවුට් අනියන්ස්?",
        "translation": "මට ඒක ලූනු නැතිව ලබාගන්න පුළුවන්ද?"
      },
      {
        "word": "bill",
        "reading": "බිල්",
        "meaning": "බිල",
        "example": "Could I see the menu, please?",
        "exampleReading": "කුඩ් අයි සී දි මෙනියු ප්ලීස්?",
        "translation": "කරුණාකර මට මෙනුව බලන්න පුළුවන්ද?"
      },
      {
        "word": "recommend",
        "reading": "රෙකමෙන්ඩ්",
        "meaning": "නිර්දේශ කරනවා",
        "example": "I'd like the chicken salad.",
        "exampleReading": "අයිඩ් ලයික් දි චිකන් සැලඩ්.",
        "translation": "මට කුකුළු මස් සලාදය ඕනේ."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use “I'd like...” to order politely. Use “without” to explain what you do not want.",
    "grammarTerms": [
      {
        "text": "Could I see the menu, please?",
        "reading": "කුඩ් අයි සී දි මෙනියු ප්ලීස්?",
        "meaning": "කරුණාකර මට මෙනුව බලන්න පුළුවන්ද?"
      }
    ],
    "examples": [
      {
        "text": "Could I see the menu, please?",
        "reading": "කුඩ් අයි සී දි මෙනියු ප්ලීස්?",
        "meaning": "කරුණාකර මට මෙනුව බලන්න පුළුවන්ද?"
      },
      {
        "text": "I'd like the chicken salad.",
        "reading": "අයිඩ් ලයික් දි චිකන් සැලඩ්.",
        "meaning": "මට කුකුළු මස් සලාදය ඕනේ."
      },
      {
        "text": "Could I have it without onions?",
        "reading": "කුඩ් අයි හැව් ඉට් විදවුට් අනියන්ස්?",
        "meaning": "මට ඒක ලූනු නැතිව ලබාගන්න පුළුවන්ද?"
      }
    ],
    "dialogue": [
      {
        "text": "Are you ready to order?",
        "reading": "ආර් යූ රෙඩි ටු ඕඩර්?",
        "meaning": "ඔබ ඇණවුම් කරන්න සූදානම්ද?"
      },
      {
        "text": "The chicken salad and water, please.",
        "reading": "දි චිකන් සැලඩ් ඇන්ඩ් වෝටර් ප්ලීස්.",
        "meaning": "කුකුළු මස් සලාදය සහ වතුර කරුණාකර."
      },
      {
        "text": "Would you like anything else?",
        "reading": "වුඩ් යූ ලයික් එනිතිං එල්ස්?",
        "meaning": "තව මොනවාහරි ඕනෙද?"
      },
      {
        "text": "No, thank you. Could I have the bill?",
        "reading": "නෝ තෑන්ක් යූ. කුඩ් අයි හැව් දි බිල්?",
        "meaning": "නැහැ, ස්තුතියි. බිල ලබාගන්න පුළුවන්ද?"
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “Could I see the menu, please?”",
      "audio": "Could I see the menu, please?",
      "reading": "කුඩ් අයි සී දි මෙනියු ප්ලීස්?",
      "options": [
        "ඔබ ඇණවුම් කරන්න සූදානම්ද?",
        "කරුණාකර මට මෙනුව බලන්න පුළුවන්ද?",
        "මට කුකුළු මස් සලාදය ඕනේ."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct word.",
        "options": [
          "menu",
          "bill",
          "course"
        ],
        "answer": 0,
        "explanation": "menu = ආහාර මෙනුව"
      },
      {
        "prompt": "Choose “tomorrow”.",
        "options": [
          "tomorrow",
          "yesterday",
          "today"
        ],
        "answer": 0,
        "explanation": "හෙට = tomorrow / sutra"
      },
      {
        "prompt": "Choose “please”.",
        "options": [
          "please",
          "maybe",
          "definitely"
        ],
        "answer": 0,
        "explanation": "කරුණාකර = please / molim vas"
      },
      {
        "prompt": "Choose a polite request for help.",
        "options": [
          "Could you help me, please?",
          "How much is it?",
          "See you."
        ],
        "answer": 0,
        "explanation": "කරුණාකර මට උදව් කරන්න පුළුවන්ද?"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l12",
    "unit": "නගරය සහ දිශා",
    "title": "A2 · Lesson 12 · Places in town and asking for directions",
    "objective": "Handle more detailed everyday conversations",
    "vocabulary": [
      {
        "word": "street",
        "reading": "ස්ට්‍රීට්",
        "meaning": "වීදිය",
        "example": "Where is the bus station?",
        "exampleReading": "වෙයාර් ඉස් දි බස් ස්ටේෂන්?",
        "translation": "බස් නැවතුම්පොළ කොහෙද?"
      },
      {
        "word": "crossroads",
        "reading": "ක්‍රොස්රෝඩ්ස්",
        "meaning": "හන්දිය",
        "example": "Go straight to the crossroads.",
        "exampleReading": "ගෝ ස්ට්‍රේට් ටු දි ක්‍රොස්රෝඩ්ස්.",
        "translation": "හන්දිය දක්වා කෙළින් යන්න."
      },
      {
        "word": "turn",
        "reading": "ටර්න්",
        "meaning": "හැරෙනවා",
        "example": "Then turn right.",
        "exampleReading": "දෙන් ටර්න් රයිට්.",
        "translation": "ඊට පස්සේ දකුණට හැරෙන්න."
      },
      {
        "word": "straight",
        "reading": "ස්ට්‍රේට්",
        "meaning": "කෙළින්",
        "example": "Go straight to the crossroads.",
        "exampleReading": "ගෝ ස්ට්‍රේට් ටු දි ක්‍රොස්රෝඩ්ස්.",
        "translation": "හන්දිය දක්වා කෙළින් යන්න."
      },
      {
        "word": "left",
        "reading": "ලෙෆ්ට්",
        "meaning": "වමට",
        "example": "Go straight to the crossroads.",
        "exampleReading": "ගෝ ස්ට්‍රේට් ටු දි ක්‍රොස්රෝඩ්ස්.",
        "translation": "හන්දිය දක්වා කෙළින් යන්න."
      },
      {
        "word": "right",
        "reading": "රයිට්",
        "meaning": "දකුණට",
        "example": "Then turn right.",
        "exampleReading": "දෙන් ටර්න් රයිට්.",
        "translation": "ඊට පස්සේ දකුණට හැරෙන්න."
      },
      {
        "word": "near",
        "reading": "නියර්",
        "meaning": "ළඟ",
        "example": "Where is the bus station?",
        "exampleReading": "වෙයාර් ඉස් දි බස් ස්ටේෂන්?",
        "translation": "බස් නැවතුම්පොළ කොහෙද?"
      },
      {
        "word": "far",
        "reading": "ෆාර්",
        "meaning": "දුර",
        "example": "Go straight to the crossroads.",
        "exampleReading": "ගෝ ස්ට්‍රේට් ටු දි ක්‍රොස්රෝඩ්ස්.",
        "translation": "හන්දිය දක්වා කෙළින් යන්න."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Give directions with “Go straight”, “Turn left” and “Turn right”. Ask with “Where is the...?”",
    "grammarTerms": [
      {
        "text": "Where is the bus station?",
        "reading": "වෙයාර් ඉස් දි බස් ස්ටේෂන්?",
        "meaning": "බස් නැවතුම්පොළ කොහෙද?"
      }
    ],
    "examples": [
      {
        "text": "Where is the bus station?",
        "reading": "වෙයාර් ඉස් දි බස් ස්ටේෂන්?",
        "meaning": "බස් නැවතුම්පොළ කොහෙද?"
      },
      {
        "text": "Go straight to the crossroads.",
        "reading": "ගෝ ස්ට්‍රේට් ටු දි ක්‍රොස්රෝඩ්ස්.",
        "meaning": "හන්දිය දක්වා කෙළින් යන්න."
      },
      {
        "text": "Then turn right.",
        "reading": "දෙන් ටර්න් රයිට්.",
        "meaning": "ඊට පස්සේ දකුණට හැරෙන්න."
      }
    ],
    "dialogue": [
      {
        "text": "Excuse me, where is the post office?",
        "reading": "ඉක්ස්කියුස් මී, වෙයාර් ඉස් දි පෝස්ට් ඔෆිස්?",
        "meaning": "සමාවන්න, තැපැල් කාර්යාලය කොහෙද?"
      },
      {
        "text": "It's nearby. Go straight.",
        "reading": "ඉට්ස් නියර්බයි. ගෝ ස්ට්‍රේට්.",
        "meaning": "ඒක ළඟයි. කෙළින් යන්න."
      },
      {
        "text": "Should I turn left?",
        "reading": "ෂුඩ් අයි ටර්න් ලෙෆ්ට්?",
        "meaning": "මම වමට හැරෙන්නද?"
      },
      {
        "text": "No, turn right at the bank.",
        "reading": "නෝ, ටර්න් රයිට් ඇට් දි බෑන්ක්.",
        "meaning": "නැහැ, බැංකුව ළඟින් දකුණට හැරෙන්න."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “Where is the bus station?”",
      "audio": "Where is the bus station?",
      "reading": "වෙයාර් ඉස් දි බස් ස්ටේෂන්?",
      "options": [
        "සමාවන්න, තැපැල් කාර්යාලය කොහෙද?",
        "බස් නැවතුම්පොළ කොහෙද?",
        "හන්දිය දක්වා කෙළින් යන්න."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct word.",
        "options": [
          "left",
          "bill",
          "course"
        ],
        "answer": 0,
        "explanation": "left = වමට"
      },
      {
        "prompt": "Choose “tomorrow”.",
        "options": [
          "tomorrow",
          "yesterday",
          "today"
        ],
        "answer": 0,
        "explanation": "හෙට = tomorrow / sutra"
      },
      {
        "prompt": "Choose “please”.",
        "options": [
          "please",
          "maybe",
          "definitely"
        ],
        "answer": 0,
        "explanation": "කරුණාකර = please / molim vas"
      },
      {
        "prompt": "Choose a polite request for help.",
        "options": [
          "Could you help me, please?",
          "How much is it?",
          "See you."
        ],
        "answer": 0,
        "explanation": "කරුණාකර මට උදව් කරන්න පුළුවන්ද?"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l13",
    "unit": "අධ්‍යාපනය සහ ඉගෙනීම",
    "title": "A2 · Lesson 13 · Learning, courses and languages",
    "objective": "Handle more detailed everyday conversations",
    "vocabulary": [
      {
        "word": "learn",
        "reading": "ලර්න්",
        "meaning": "ඉගෙන ගන්නවා",
        "example": "How long have you been learning Serbian?",
        "exampleReading": "හවු ලෝං හැව් යූ බීන් ලර්නින් සර්බියන්?",
        "translation": "ඔයා කොච්චර කාලයක් සර්බියානු ඉගෙන ගන්නවාද?"
      },
      {
        "word": "course",
        "reading": "කෝර්ස්",
        "meaning": "පාඨමාලාව",
        "example": "I've been learning it for six months.",
        "exampleReading": "අයිව් බීන් ලර්නින් ඉට් ෆෝර් සික්ස් මන්ත්ස්.",
        "translation": "මම ඒක මාස හයක් තිස්සේ ඉගෙන ගන්නවා."
      },
      {
        "word": "lesson",
        "reading": "ලෙසන්",
        "meaning": "පාඩම",
        "example": "I want to speak more confidently.",
        "exampleReading": "අයි වොන්ට් ටු ස්පීක් මෝර් කොන්ෆිඩන්ට්ලි.",
        "translation": "මට වඩා විශ්වාසයෙන් කතා කරන්න ඕනේ."
      },
      {
        "word": "homework",
        "reading": "හෝම්වර්ක්",
        "meaning": "ගෙදර වැඩ",
        "example": "How long have you been learning Serbian?",
        "exampleReading": "හවු ලෝං හැව් යූ බීන් ලර්නින් සර්බියන්?",
        "translation": "ඔයා කොච්චර කාලයක් සර්බියානු ඉගෙන ගන්නවාද?"
      },
      {
        "word": "exam",
        "reading": "ඉග්සෑම්",
        "meaning": "විභාගය",
        "example": "I've been learning it for six months.",
        "exampleReading": "අයිව් බීන් ලර්නින් ඉට් ෆෝර් සික්ස් මන්ත්ස්.",
        "translation": "මම ඒක මාස හයක් තිස්සේ ඉගෙන ගන්නවා."
      },
      {
        "word": "practise",
        "reading": "ප්‍රැක්ටිස්",
        "meaning": "අභ්‍යාස කරනවා",
        "example": "I want to speak more confidently.",
        "exampleReading": "අයි වොන්ට් ටු ස්පීක් මෝර් කොන්ෆිඩන්ට්ලි.",
        "translation": "මට වඩා විශ්වාසයෙන් කතා කරන්න ඕනේ."
      },
      {
        "word": "knowledge",
        "reading": "නොලිජ්",
        "meaning": "දැනුම",
        "example": "How long have you been learning Serbian?",
        "exampleReading": "හවු ලෝං හැව් යූ බීන් ලර්නින් සර්බියන්?",
        "translation": "ඔයා කොච්චර කාලයක් සර්බියානු ඉගෙන ගන්නවාද?"
      },
      {
        "word": "improve",
        "reading": "ඉම්ප්‍රූව්",
        "meaning": "දියුණු වෙනවා",
        "example": "I've been learning it for six months.",
        "exampleReading": "අයිව් බීන් ලර්නින් ඉට් ෆෝර් සික්ස් මන්ත්ස්.",
        "translation": "මම ඒක මාස හයක් තිස්සේ ඉගෙන ගන්නවා."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use the present perfect to describe experience: “I've studied for two years.” Explain goals with “to” or “so that”.",
    "grammarTerms": [
      {
        "text": "How long have you been learning Serbian?",
        "reading": "හවු ලෝං හැව් යූ බීන් ලර්නින් සර්බියන්?",
        "meaning": "ඔයා කොච්චර කාලයක් සර්බියානු ඉගෙන ගන්නවාද?"
      }
    ],
    "examples": [
      {
        "text": "How long have you been learning Serbian?",
        "reading": "හවු ලෝං හැව් යූ බීන් ලර්නින් සර්බියන්?",
        "meaning": "ඔයා කොච්චර කාලයක් සර්බියානු ඉගෙන ගන්නවාද?"
      },
      {
        "text": "I've been learning it for six months.",
        "reading": "අයිව් බීන් ලර්නින් ඉට් ෆෝර් සික්ස් මන්ත්ස්.",
        "meaning": "මම ඒක මාස හයක් තිස්සේ ඉගෙන ගන්නවා."
      },
      {
        "text": "I want to speak more confidently.",
        "reading": "අයි වොන්ට් ටු ස්පීක් මෝර් කොන්ෆිඩන්ට්ලි.",
        "meaning": "මට වඩා විශ්වාසයෙන් කතා කරන්න ඕනේ."
      }
    ],
    "dialogue": [
      {
        "text": "Are you taking a language course?",
        "reading": "ආර් යූ ටේකින් අ ලැංග්වේජ් කෝර්ස්?",
        "meaning": "ඔයා භාෂා පාඨමාලාවක් කරනවාද?"
      },
      {
        "text": "Yes, I have lessons twice a week.",
        "reading": "යෙස්, අයි හැව් ලෙසන්ස් ට්වයිස් අ වීක්.",
        "meaning": "ඔව්, සතියකට දෙවරක් පාඩම් තියෙනවා."
      },
      {
        "text": "Do you have any homework?",
        "reading": "ඩූ යූ හැව් එනි හෝම්වර්ක්?",
        "meaning": "ඔයාලට ගෙදර වැඩ තියෙනවාද?"
      },
      {
        "text": "Yes, we need to practise the new words.",
        "reading": "යෙස්, වී නීඩ් ටු ප්‍රැක්ටිස් දි නිව් වර්ඩ්ස්.",
        "meaning": "ඔව්, අපි අලුත් වචන අභ්‍යාස කළ යුතුයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “How long have you been learning Serbian?”",
      "audio": "How long have you been learning Serbian?",
      "reading": "හවු ලෝං හැව් යූ බීන් ලර්නින් සර්බියන්?",
      "options": [
        "ඔයා භාෂා පාඨමාලාවක් කරනවාද?",
        "ඔයා කොච්චර කාලයක් සර්බියානු ඉගෙන ගන්නවාද?",
        "මම ඒක මාස හයක් තිස්සේ ඉගෙන ගන්නවා."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct word.",
        "options": [
          "exam",
          "bill",
          "course"
        ],
        "answer": 0,
        "explanation": "exam = විභාගය"
      },
      {
        "prompt": "Choose “tomorrow”.",
        "options": [
          "tomorrow",
          "yesterday",
          "today"
        ],
        "answer": 0,
        "explanation": "හෙට = tomorrow / sutra"
      },
      {
        "prompt": "Choose “please”.",
        "options": [
          "please",
          "maybe",
          "definitely"
        ],
        "answer": 0,
        "explanation": "කරුණාකර = please / molim vas"
      },
      {
        "prompt": "Choose a polite request for help.",
        "options": [
          "Could you help me, please?",
          "How much is it?",
          "See you."
        ],
        "answer": 0,
        "explanation": "කරුණාකර මට උදව් කරන්න පුළුවන්ද?"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l14",
    "unit": "තාක්ෂණය සහ සන්නිවේදනය",
    "title": "A2 · Lesson 14 · Phones, the internet and messages",
    "objective": "Handle more detailed everyday conversations",
    "vocabulary": [
      {
        "word": "phone",
        "reading": "ෆෝන්",
        "meaning": "දුරකථනය",
        "example": "My phone isn't working.",
        "exampleReading": "මයි ෆෝන් ඉසන්ට් වර්කින්.",
        "translation": "මගේ දුරකථනය වැඩ කරන්නේ නැහැ."
      },
      {
        "word": "charger",
        "reading": "චාර්ජර්",
        "meaning": "චාජරය",
        "example": "Do you have a charger?",
        "exampleReading": "ඩූ යූ හැව් අ චාර්ජර්?",
        "translation": "ඔයාලට චාජරයක් තියෙනවාද?"
      },
      {
        "word": "battery",
        "reading": "බැටරි",
        "meaning": "බැටරිය",
        "example": "I can't connect to the internet.",
        "exampleReading": "අයි කෑන්ට් කනෙක්ට් ටු දි ඉන්ටර්නෙට්.",
        "translation": "මට අන්තර්ජාලයට සම්බන්ධ වෙන්න බැහැ."
      },
      {
        "word": "internet",
        "reading": "ඉන්ටර්නෙට්",
        "meaning": "අන්තර්ජාලය",
        "example": "I can't connect to the internet.",
        "exampleReading": "අයි කෑන්ට් කනෙක්ට් ටු දි ඉන්ටර්නෙට්.",
        "translation": "මට අන්තර්ජාලයට සම්බන්ධ වෙන්න බැහැ."
      },
      {
        "word": "message",
        "reading": "මෙසිජ්",
        "meaning": "පණිවිඩය",
        "example": "Do you have a charger?",
        "exampleReading": "ඩූ යූ හැව් අ චාර්ජර්?",
        "translation": "ඔයාලට චාජරයක් තියෙනවාද?"
      },
      {
        "word": "call",
        "reading": "කෝල්",
        "meaning": "ඇමතුම",
        "example": "I can't connect to the internet.",
        "exampleReading": "අයි කෑන්ට් කනෙක්ට් ටු දි ඉන්ටර්නෙට්.",
        "translation": "මට අන්තර්ජාලයට සම්බන්ධ වෙන්න බැහැ."
      },
      {
        "word": "download",
        "reading": "ඩවුන්ලෝඩ්",
        "meaning": "බාගත කරගන්නවා",
        "example": "My phone isn't working.",
        "exampleReading": "මයි ෆෝන් ඉසන්ට් වර්කින්.",
        "translation": "මගේ දුරකථනය වැඩ කරන්නේ නැහැ."
      },
      {
        "word": "connect",
        "reading": "කනෙක්ට්",
        "meaning": "සම්බන්ධ කරනවා",
        "example": "I can't connect to the internet.",
        "exampleReading": "අයි කෑන්ට් කනෙක්ට් ටු දි ඉන්ටර්නෙට්.",
        "translation": "මට අන්තර්ජාලයට සම්බන්ධ වෙන්න බැහැ."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Explain a problem with “It's not working” or “I can't connect to...”. Ask politely with “Could you help me...?”",
    "grammarTerms": [
      {
        "text": "My phone isn't working.",
        "reading": "මයි ෆෝන් ඉසන්ට් වර්කින්.",
        "meaning": "මගේ දුරකථනය වැඩ කරන්නේ නැහැ."
      }
    ],
    "examples": [
      {
        "text": "My phone isn't working.",
        "reading": "මයි ෆෝන් ඉසන්ට් වර්කින්.",
        "meaning": "මගේ දුරකථනය වැඩ කරන්නේ නැහැ."
      },
      {
        "text": "Do you have a charger?",
        "reading": "ඩූ යූ හැව් අ චාර්ජර්?",
        "meaning": "ඔයාලට චාජරයක් තියෙනවාද?"
      },
      {
        "text": "I can't connect to the internet.",
        "reading": "අයි කෑන්ට් කනෙක්ට් ටු දි ඉන්ටර්නෙට්.",
        "meaning": "මට අන්තර්ජාලයට සම්බන්ධ වෙන්න බැහැ."
      }
    ],
    "dialogue": [
      {
        "text": "Can I use your internet?",
        "reading": "කැන් අයි යූස් යෝර් ඉන්ටර්නෙට්?",
        "meaning": "මට ඔබගේ අන්තර්ජාලය භාවිතා කරන්න පුළුවන්ද?"
      },
      {
        "text": "Of course. The network is called Guest.",
        "reading": "ඔෆ් කෝර්ස්. දි නෙට්වර්ක් ඉස් කෝල්ඩ් ගෙස්ට්.",
        "meaning": "අනිවාර්යයෙන්. ජාලයේ නම Guest."
      },
      {
        "text": "What's the password?",
        "reading": "වොට්ස් දි පාස්වර්ඩ්?",
        "meaning": "මුරපදය මොකක්ද?"
      },
      {
        "text": "I'll send you a message.",
        "reading": "අයිල් සෙන්ඩ් යූ අ මෙසිජ්.",
        "meaning": "මම ඔබට පණිවිඩයක් එවන්නම්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “My phone isn't working.”",
      "audio": "My phone isn't working.",
      "reading": "මයි ෆෝන් ඉසන්ට් වර්කින්.",
      "options": [
        "මට ඔබගේ අන්තර්ජාලය භාවිතා කරන්න පුළුවන්ද?",
        "මගේ දුරකථනය වැඩ කරන්නේ නැහැ.",
        "ඔයාලට චාජරයක් තියෙනවාද?"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct word.",
        "options": [
          "charger",
          "bill",
          "course"
        ],
        "answer": 0,
        "explanation": "charger = චාජරය"
      },
      {
        "prompt": "Choose “tomorrow”.",
        "options": [
          "tomorrow",
          "yesterday",
          "today"
        ],
        "answer": 0,
        "explanation": "හෙට = tomorrow / sutra"
      },
      {
        "prompt": "Choose “please”.",
        "options": [
          "please",
          "maybe",
          "definitely"
        ],
        "answer": 0,
        "explanation": "කරුණාකර = please / molim vas"
      },
      {
        "prompt": "Choose a polite request for help.",
        "options": [
          "Could you help me, please?",
          "How much is it?",
          "See you."
        ],
        "answer": 0,
        "explanation": "කරුණාකර මට උදව් කරන්න පුළුවන්ද?"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l15",
    "unit": "මිතුරන් සහ සමාජ ජීවිතය",
    "title": "A2 · Lesson 15 · Friends, free time and social activities",
    "objective": "Handle more detailed everyday conversations",
    "vocabulary": [
      {
        "word": "friend",
        "reading": "ෆ්‍රෙන්ඩ්",
        "meaning": "මිතුරා",
        "example": "Let's go for a walk this evening.",
        "exampleReading": "ලෙට්ස් ගෝ ෆෝර් අ වෝක් දිස් ඊව්නින්.",
        "translation": "අද සවස අපි ඇවිදින්න යමු."
      },
      {
        "word": "socialising",
        "reading": "සෝෂලයිසිං",
        "meaning": "එකට කාලය ගත කිරීම",
        "example": "Socialising with friends is fun.",
        "exampleReading": "සෝෂලයිසිං විත් ෆ්‍රෙන්ඩ්ස් ඉස් ෆන්.",
        "translation": "මිතුරන් සමඟ කාලය ගත කිරීම සතුටක්."
      },
      {
        "word": "walk",
        "reading": "වෝක්",
        "meaning": "ඇවිදීම",
        "example": "Let's go for a walk this evening.",
        "exampleReading": "ලෙට්ස් ගෝ ෆෝර් අ වෝක් දිස් ඊව්නින්.",
        "translation": "අද සවස අපි ඇවිදින්න යමු."
      },
      {
        "word": "theatre",
        "reading": "තියටර්",
        "meaning": "රඟහල",
        "example": "Let's go for a walk this evening.",
        "exampleReading": "ලෙට්ස් ගෝ ෆෝර් අ වෝක් දිස් ඊව්නින්.",
        "translation": "අද සවස අපි ඇවිදින්න යමු."
      },
      {
        "word": "film",
        "reading": "ෆිල්ම්",
        "meaning": "චිත්‍රපටය",
        "example": "Do you enjoy watching films?",
        "exampleReading": "ඩූ යූ එන්ජෝයි වොචින් ෆිල්ම්ස්?",
        "translation": "ඔයා චිත්‍රපට බලන්න කැමතිද?"
      },
      {
        "word": "party",
        "reading": "පාර්ටි",
        "meaning": "සාදය",
        "example": "It was really enjoyable.",
        "exampleReading": "ඉට් වොස් රියලි එන්ජොයබල්.",
        "translation": "ඒක ඇත්තටම විනෝදජනකයි."
      },
      {
        "word": "together",
        "reading": "ටුගෙදර්",
        "meaning": "එකට",
        "example": "Let's go for a walk this evening.",
        "exampleReading": "ලෙට්ස් ගෝ ෆෝර් අ වෝක් දිස් ඊව්නින්.",
        "translation": "අද සවස අපි ඇවිදින්න යමු."
      },
      {
        "word": "next time",
        "reading": "නෙක්ස්ට් ටයිම්",
        "meaning": "ඊළඟ වතාවේ",
        "example": "Do you enjoy watching films?",
        "exampleReading": "ඩූ යූ එන්ජෝයි වොචින් ෆිල්ම්ස්?",
        "translation": "ඔයා චිත්‍රපට බලන්න කැමතිද?"
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Make suggestions with “Let's...” and invitations with “Would you like to...?”. Describe experiences with “It was...”.",
    "grammarTerms": [
      {
        "text": "Let's go for a walk this evening.",
        "reading": "ලෙට්ස් ගෝ ෆෝර් අ වෝක් දිස් ඊව්නින්.",
        "meaning": "අද සවස අපි ඇවිදින්න යමු."
      }
    ],
    "examples": [
      {
        "text": "Let's go for a walk this evening.",
        "reading": "ලෙට්ස් ගෝ ෆෝර් අ වෝක් දිස් ඊව්නින්.",
        "meaning": "අද සවස අපි ඇවිදින්න යමු."
      },
      {
        "text": "Do you enjoy watching films?",
        "reading": "ඩූ යූ එන්ජෝයි වොචින් ෆිල්ම්ස්?",
        "meaning": "ඔයා චිත්‍රපට බලන්න කැමතිද?"
      },
      {
        "text": "It was really enjoyable.",
        "reading": "ඉට් වොස් රියලි එන්ජොයබල්.",
        "meaning": "ඒක ඇත්තටම විනෝදජනකයි."
      }
    ],
    "dialogue": [
      {
        "text": "What are you doing this weekend?",
        "reading": "වොට් ආර් යූ ඩූඉං දිස් වීකෙන්ඩ්?",
        "meaning": "මේ සති අන්තයේ මොනවාද කරන්නේ?"
      },
      {
        "text": "I'm going to the theatre with friends.",
        "reading": "අයිම් ගොයිං ටු දි තියටර් විත් ෆ්‍රෙන්ඩ්ස්.",
        "meaning": "මම මිතුරන් එක්ක රඟහලට යනවා."
      },
      {
        "text": "Can I come with you?",
        "reading": "කැන් අයි කම් විත් යූ?",
        "meaning": "මටත් ඔයාලා එක්ක එන්න පුළුවන්ද?"
      },
      {
        "text": "Of course. See you at eight.",
        "reading": "ඔෆ් කෝර්ස්. සී යූ ඇට් එයිට්.",
        "meaning": "අනිවාර්යයෙන්, අටට හමුවෙමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “Let's go for a walk this evening.”",
      "audio": "Let's go for a walk this evening.",
      "reading": "ලෙට්ස් ගෝ ෆෝර් අ වෝක් දිස් ඊව්නින්.",
      "options": [
        "මේ සති අන්තයේ මොනවාද කරන්නේ?",
        "අද සවස අපි ඇවිදින්න යමු.",
        "ඔයා චිත්‍රපට බලන්න කැමතිද?"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct word.",
        "options": [
          "together",
          "bill",
          "course"
        ],
        "answer": 0,
        "explanation": "together = එකට"
      },
      {
        "prompt": "Choose “tomorrow”.",
        "options": [
          "tomorrow",
          "yesterday",
          "today"
        ],
        "answer": 0,
        "explanation": "හෙට = tomorrow / sutra"
      },
      {
        "prompt": "Choose “please”.",
        "options": [
          "please",
          "maybe",
          "definitely"
        ],
        "answer": 0,
        "explanation": "කරුණාකර = please / molim vas"
      },
      {
        "prompt": "Choose a polite request for help.",
        "options": [
          "Could you help me, please?",
          "How much is it?",
          "See you."
        ],
        "answer": 0,
        "explanation": "කරුණාකර මට උදව් කරන්න පුළුවන්ද?"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l16",
    "unit": "රැකියාව සහ සම්මුඛ පරීක්ෂණ",
    "title": "A2 · Lesson 16 · Job applications and workplace communication",
    "objective": "Talk about more detailed everyday situations",
    "vocabulary": [
      {
        "word": "job",
        "reading": "ජොබ්",
        "meaning": "රැකියාව",
        "example": "I'm looking for a new job.",
        "exampleReading": "අයිම් ලුකින් ෆෝර් අ නිව් ජොබ්.",
        "translation": "මම අලුත් රැකියාවක් සොයනවා."
      },
      {
        "word": "application",
        "reading": "ඇප්ලිකේෂන්",
        "meaning": "අයදුම්පත",
        "example": "I have experience in sales.",
        "exampleReading": "අයි හැව් ඉක්ස්පීරියන්ස් ඉන් සේල්ස්.",
        "translation": "මට විකුණුම් ක්ෂේත්‍රයේ අත්දැකීම් තියෙනවා."
      },
      {
        "word": "experience",
        "reading": "ඉක්ස්පීරියන්ස්",
        "meaning": "අත්දැකීම",
        "example": "I have experience in sales.",
        "exampleReading": "අයි හැව් ඉක්ස්පීරියන්ස් ඉන් සේල්ස්.",
        "translation": "මට විකුණුම් ක්ෂේත්‍රයේ අත්දැකීම් තියෙනවා."
      },
      {
        "word": "skill",
        "reading": "ස්කිල්",
        "meaning": "කුසලතාව",
        "example": "I'm looking for a new job.",
        "exampleReading": "අයිම් ලුකින් ෆෝර් අ නිව් ජොබ්.",
        "translation": "මම අලුත් රැකියාවක් සොයනවා."
      },
      {
        "word": "interview",
        "reading": "ඉන්ටර්වියූ",
        "meaning": "සම්මුඛ සාකච්ඡාව",
        "example": "When is the job interview?",
        "exampleReading": "වෙන් ඉස් දි ජොබ් ඉන්ටර්වියූ?",
        "translation": "රැකියා සම්මුඛ පරීක්ෂණය කවදාද?"
      },
      {
        "word": "colleague",
        "reading": "කොලීග්",
        "meaning": "සහකරු",
        "example": "When is the job interview?",
        "exampleReading": "වෙන් ඉස් දි ජොබ් ඉන්ටර්වියූ?",
        "translation": "රැකියා සම්මුඛ පරීක්ෂණය කවදාද?"
      },
      {
        "word": "salary",
        "reading": "සැලරි",
        "meaning": "වැටුප",
        "example": "I'm looking for a new job.",
        "exampleReading": "අයිම් ලුකින් ෆෝර් අ නිව් ජොබ්.",
        "translation": "මම අලුත් රැකියාවක් සොයනවා."
      },
      {
        "word": "contract",
        "reading": "කොන්ට්‍රැක්ට්",
        "meaning": "ගිවිසුම",
        "example": "I have experience in sales.",
        "exampleReading": "අයි හැව් ඉක්ස්පීරියන්ස් ඉන් සේල්ස්.",
        "translation": "මට විකුණුම් ක්ෂේත්‍රයේ අත්දැකීම් තියෙනවා."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use “I have experience in...” for background, “I can...” for skills and “I'm looking for...” for a job search.",
    "grammarTerms": [
      {
        "text": "I'm looking for a new job.",
        "reading": "අයිම් ලුකින් ෆෝර් අ නිව් ජොබ්.",
        "meaning": "මම අලුත් රැකියාවක් සොයනවා."
      }
    ],
    "examples": [
      {
        "text": "I'm looking for a new job.",
        "reading": "අයිම් ලුකින් ෆෝර් අ නිව් ජොබ්.",
        "meaning": "මම අලුත් රැකියාවක් සොයනවා."
      },
      {
        "text": "I have experience in sales.",
        "reading": "අයි හැව් ඉක්ස්පීරියන්ස් ඉන් සේල්ස්.",
        "meaning": "මට විකුණුම් ක්ෂේත්‍රයේ අත්දැකීම් තියෙනවා."
      },
      {
        "text": "When is the job interview?",
        "reading": "වෙන් ඉස් දි ජොබ් ඉන්ටර්වියූ?",
        "meaning": "රැකියා සම්මුඛ පරීක්ෂණය කවදාද?"
      }
    ],
    "dialogue": [
      {
        "text": "Do you have work experience?",
        "reading": "ඩූ යූ හැව් වර්ක් ඉක්ස්පීරියන්ස්?",
        "meaning": "ඔබට සේවා පළපුරුද්ද තියෙනවාද?"
      },
      {
        "text": "Yes, I have worked in sales.",
        "reading": "යෙස්, අයි හැව් වර්ක්ට් ඉන් සේල්ස්.",
        "meaning": "ඔව්, මම විකුණුම් අංශයේ වැඩ කරලා තියෙනවා."
      },
      {
        "text": "What are your skills?",
        "reading": "වොට් ආර් යෝර් ස්කිල්ස්?",
        "meaning": "ඔබගේ කුසලතා මොනවාද?"
      },
      {
        "text": "I communicate well with people.",
        "reading": "අයි කමියුනිකේට් වෙල් විත් පීපල්.",
        "meaning": "මම මිනිසුන් සමඟ හොඳින් සන්නිවේදනය කරනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “I'm looking for a new job.”",
      "audio": "I'm looking for a new job.",
      "reading": "අයිම් ලුකින් ෆෝර් අ නිව් ජොබ්.",
      "options": [
        "මම අලුත් රැකියාවක් සොයනවා.",
        "මට විකුණුම් ක්ෂේත්‍රයේ අත්දැකීම් තියෙනවා.",
        "රැකියා සම්මුඛ පරීක්ෂණය කවදාද?"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct word.",
        "options": [
          "experience",
          "bill",
          "course"
        ],
        "answer": 0,
        "explanation": "experience = අත්දැකීම"
      },
      {
        "prompt": "Choose “tomorrow”.",
        "options": [
          "tomorrow",
          "yesterday",
          "today"
        ],
        "answer": 0,
        "explanation": "හෙට = tomorrow / sutra"
      },
      {
        "prompt": "Choose “please”.",
        "options": [
          "please",
          "maybe",
          "definitely"
        ],
        "answer": 0,
        "explanation": "කරුණාකර = please / molim vas"
      },
      {
        "prompt": "Choose a sentence that expresses an opinion.",
        "options": [
          "I think...",
          "How much is it?",
          "Where is the station?"
        ],
        "answer": 0,
        "explanation": "I think... = මම හිතන්නේ..."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l17",
    "unit": "මුදල් සහ බැංකු",
    "title": "A2 · Lesson 17 · Banking and managing money",
    "objective": "Talk about more detailed everyday situations",
    "vocabulary": [
      {
        "word": "bank",
        "reading": "බෑන්ක්",
        "meaning": "බැංකුව",
        "example": "Where is the nearest bank?",
        "exampleReading": "වෙයාර් ඉස් දි නියරස්ට් බෑන්ක්?",
        "translation": "ළඟම බැංකුව කොහෙද?"
      },
      {
        "word": "account",
        "reading": "අකවුන්ට්",
        "meaning": "ගිණුම",
        "example": "I'd like to withdraw some money.",
        "exampleReading": "අයිඩ් ලයික් ටු විත්ඩ්‍රෝ සම් මනි.",
        "translation": "මට මුදල් ටිකක් ගන්න ඕනේ."
      },
      {
        "word": "cash",
        "reading": "කෑෂ්",
        "meaning": "මුදල් නෝට්ටු",
        "example": "I'm trying to save money every month.",
        "exampleReading": "අයිම් ට්‍රයිං ටු සේව් මනි එව්රි මන්ත්.",
        "translation": "මම හැම මාසෙම මුදල් ඉතිරි කරන්න උත්සාහ කරනවා."
      },
      {
        "word": "card",
        "reading": "කාඩ්",
        "meaning": "කාඩ්පත",
        "example": "Where is the nearest bank?",
        "exampleReading": "වෙයාර් ඉස් දි නියරස්ට් බෑන්ක්?",
        "translation": "ළඟම බැංකුව කොහෙද?"
      },
      {
        "word": "withdrawal",
        "reading": "විත්ඩ්‍රෝවල්",
        "meaning": "මුදල් ගැනීම",
        "example": "I'd like to withdraw some money.",
        "exampleReading": "අයිඩ් ලයික් ටු විත්ඩ්‍රෝ සම් මනි.",
        "translation": "මට මුදල් ටිකක් ගන්න ඕනේ."
      },
      {
        "word": "deposit",
        "reading": "ඩිපොසිට්",
        "meaning": "තැන්පතුව",
        "example": "I'm trying to save money every month.",
        "exampleReading": "අයිම් ට්‍රයිං ටු සේව් මනි එව්රි මන්ත්.",
        "translation": "මම හැම මාසෙම මුදල් ඉතිරි කරන්න උත්සාහ කරනවා."
      },
      {
        "word": "save",
        "reading": "සේව්",
        "meaning": "ඉතිරි කරනවා",
        "example": "I'm trying to save money every month.",
        "exampleReading": "අයිම් ට්‍රයිං ටු සේව් මනි එව්රි මන්ත්.",
        "translation": "මම හැම මාසෙම මුදල් ඉතිරි කරන්න උත්සාහ කරනවා."
      },
      {
        "word": "expense",
        "reading": "ඉක්ස්පෙන්ස්",
        "meaning": "වියදම",
        "example": "I'd like to withdraw some money.",
        "exampleReading": "අයිඩ් ලයික් ටු විත්ඩ්‍රෝ සම් මනි.",
        "translation": "මට මුදල් ටිකක් ගන්න ඕනේ."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use “I'd like to withdraw...” to ask for cash and “I'm saving for...” to explain a savings goal.",
    "grammarTerms": [
      {
        "text": "Where is the nearest bank?",
        "reading": "වෙයාර් ඉස් දි නියරස්ට් බෑන්ක්?",
        "meaning": "ළඟම බැංකුව කොහෙද?"
      }
    ],
    "examples": [
      {
        "text": "Where is the nearest bank?",
        "reading": "වෙයාර් ඉස් දි නියරස්ට් බෑන්ක්?",
        "meaning": "ළඟම බැංකුව කොහෙද?"
      },
      {
        "text": "I'd like to withdraw some money.",
        "reading": "අයිඩ් ලයික් ටු විත්ඩ්‍රෝ සම් මනි.",
        "meaning": "මට මුදල් ටිකක් ගන්න ඕනේ."
      },
      {
        "text": "I'm trying to save money every month.",
        "reading": "අයිම් ට්‍රයිං ටු සේව් මනි එව්රි මන්ත්.",
        "meaning": "මම හැම මාසෙම මුදල් ඉතිරි කරන්න උත්සාහ කරනවා."
      }
    ],
    "dialogue": [
      {
        "text": "Can I pay by card?",
        "reading": "කැන් අයි පේ බයි කාඩ්?",
        "meaning": "මට කාඩ්පතෙන් ගෙවන්න පුළුවන්ද?"
      },
      {
        "text": "Of course.",
        "reading": "ඔෆ් කෝර්ස්.",
        "meaning": "අනිවාර්යයෙන්."
      },
      {
        "text": "Where can I withdraw cash?",
        "reading": "වෙයාර් කැන් අයි විත්ඩ්‍රෝ කෑෂ්?",
        "meaning": "මට මුදල් ගන්න පුළුවන් කොහෙන්ද?"
      },
      {
        "text": "The ATM is in front of the bank.",
        "reading": "දි ඒ ටී එම් ඉස් ඉන් ෆ්‍රන්ට් ඔෆ් දි බෑන්ක්.",
        "meaning": "ATM එක බැංකුව ඉදිරිපිටයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “Where is the nearest bank?”",
      "audio": "Where is the nearest bank?",
      "reading": "වෙයාර් ඉස් දි නියරස්ට් බෑන්ක්?",
      "options": [
        "ළඟම බැංකුව කොහෙද?",
        "මට මුදල් ටිකක් ගන්න ඕනේ.",
        "මම හැම මාසෙම මුදල් ඉතිරි කරන්න උත්සාහ කරනවා."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct word.",
        "options": [
          "withdrawal",
          "bill",
          "course"
        ],
        "answer": 0,
        "explanation": "withdrawal = මුදල් ගැනීම"
      },
      {
        "prompt": "Choose “tomorrow”.",
        "options": [
          "tomorrow",
          "yesterday",
          "today"
        ],
        "answer": 0,
        "explanation": "හෙට = tomorrow / sutra"
      },
      {
        "prompt": "Choose “please”.",
        "options": [
          "please",
          "maybe",
          "definitely"
        ],
        "answer": 0,
        "explanation": "කරුණාකර = please / molim vas"
      },
      {
        "prompt": "Choose a sentence that expresses an opinion.",
        "options": [
          "I think...",
          "How much is it?",
          "Where is the station?"
        ],
        "answer": 0,
        "explanation": "I think... = මම හිතන්නේ..."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l18",
    "unit": "නිවස සහ ගෘහ කටයුතු",
    "title": "A2 · Lesson 18 · Household chores and repairs",
    "objective": "Talk about more detailed everyday situations",
    "vocabulary": [
      {
        "word": "apartment",
        "reading": "අපාර්ට්මන්ට්",
        "meaning": "නිවස / මහල් නිවාසය",
        "example": "I need to clean the apartment.",
        "exampleReading": "අයි නීඩ් ටු ක්ලීන් දි අපාර්ට්මන්ට්.",
        "translation": "මට නිවස පිරිසිදු කරන්න ඕනේ."
      },
      {
        "word": "kitchen",
        "reading": "කිචන්",
        "meaning": "මුළුතැන්ගෙය",
        "example": "The kitchen tap isn't working.",
        "exampleReading": "දි කිචන් ටැප් ඉසන්ට් වර්කින්.",
        "translation": "මුළුතැන්ගෙයි ටැප් එක වැඩ කරන්නේ නැහැ."
      },
      {
        "word": "cleaning",
        "reading": "ක්ලීනින්",
        "meaning": "පිරිසිදු කිරීම",
        "example": "How much is the electricity bill?",
        "exampleReading": "හවු මච් ඉස් දි ඉලෙක්ට්‍රිසිටි බිල්?",
        "translation": "විදුලි බිල කොච්චරද?"
      },
      {
        "word": "repair",
        "reading": "රිපෙයාර්",
        "meaning": "අලුත්වැඩියාව",
        "example": "The kitchen tap isn't working.",
        "exampleReading": "දි කිචන් ටැප් ඉසන්ට් වර්කින්.",
        "translation": "මුළුතැන්ගෙයි ටැප් එක වැඩ කරන්නේ නැහැ."
      },
      {
        "word": "broken",
        "reading": "බ්‍රෝකන්",
        "meaning": "කැඩුණු",
        "example": "I need to clean the apartment.",
        "exampleReading": "අයි නීඩ් ටු ක්ලීන් දි අපාර්ට්මන්ට්.",
        "translation": "මට නිවස පිරිසිදු කරන්න ඕනේ."
      },
      {
        "word": "tap",
        "reading": "ටැප්",
        "meaning": "ටැප් එක",
        "example": "The kitchen tap isn't working.",
        "exampleReading": "දි කිචන් ටැප් ඉසන්ට් වර්කින්.",
        "translation": "මුළුතැන්ගෙයි ටැප් එක වැඩ කරන්නේ නැහැ."
      },
      {
        "word": "electricity",
        "reading": "ඉලෙක්ට්‍රිසිටි",
        "meaning": "විදුලිය",
        "example": "How much is the electricity bill?",
        "exampleReading": "හවු මච් ඉස් දි ඉලෙක්ට්‍රිසිටි බිල්?",
        "translation": "විදුලි බිල කොච්චරද?"
      },
      {
        "word": "electricity bill",
        "reading": "ඉලෙක්ට්‍රිසිටි බිල්",
        "meaning": "විදුලි බිල",
        "example": "How much is the electricity bill?",
        "exampleReading": "හවු මච් ඉස් දි ඉලෙක්ට්‍රිසිටි බිල්?",
        "translation": "විදුලි බිල කොච්චරද?"
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Describe a fault with “It isn't working” or “It's broken”. Use “I need to...” for a household task.",
    "grammarTerms": [
      {
        "text": "The kitchen tap isn't working.",
        "reading": "දි කිචන් ටැප් ඉසන්ට් වර්කින්.",
        "meaning": "මුළුතැන්ගෙයි ටැප් එක වැඩ කරන්නේ නැහැ."
      }
    ],
    "examples": [
      {
        "text": "The kitchen tap isn't working.",
        "reading": "දි කිචන් ටැප් ඉසන්ට් වර්කින්.",
        "meaning": "මුළුතැන්ගෙයි ටැප් එක වැඩ කරන්නේ නැහැ."
      },
      {
        "text": "I need to clean the apartment.",
        "reading": "අයි නීඩ් ටු ක්ලීන් දි අපාර්ට්මන්ට්.",
        "meaning": "මට නිවස පිරිසිදු කරන්න ඕනේ."
      },
      {
        "text": "How much is the electricity bill?",
        "reading": "හවු මච් ඉස් දි ඉලෙක්ට්‍රිසිටි බිල්?",
        "meaning": "විදුලි බිල කොච්චරද?"
      }
    ],
    "dialogue": [
      {
        "text": "We have a problem with the washing machine.",
        "reading": "වී හැව් අ ප්‍රොබ්ලම් විත් දි වොෂින් මෂීන්.",
        "meaning": "අපේ රෙදි සෝදන යන්ත්‍රයේ ගැටලුවක් තියෙනවා."
      },
      {
        "text": "Is it broken?",
        "reading": "ඉස් ඉට් බ්‍රෝකන්?",
        "meaning": "ඒක කැඩිලාද?"
      },
      {
        "text": "Yes, it won't turn on.",
        "reading": "යෙස්, ඉට් වෝන්ට් ටර්න් ඔන්.",
        "meaning": "ඔව්, ඒක ක්‍රියාත්මක වෙන්නේ නැහැ."
      },
      {
        "text": "I'll call a repair person.",
        "reading": "අයිල් කෝල් අ රිපෙයාර් පර්සන්.",
        "meaning": "මම කාර්මිකයෙකුට කතා කරන්නම්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “The kitchen tap isn't working.”",
      "audio": "The kitchen tap isn't working.",
      "reading": "දි කිචන් ටැප් ඉසන්ට් වර්කින්.",
      "options": [
        "මුළුතැන්ගෙයි ටැප් එක වැඩ කරන්නේ නැහැ.",
        "මට නිවස පිරිසිදු කරන්න ඕනේ.",
        "විදුලි බිල කොච්චරද?"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct word.",
        "options": [
          "repair",
          "bill",
          "course"
        ],
        "answer": 0,
        "explanation": "repair = අලුත්වැඩියාව"
      },
      {
        "prompt": "Choose “tomorrow”.",
        "options": [
          "tomorrow",
          "yesterday",
          "today"
        ],
        "answer": 0,
        "explanation": "හෙට = tomorrow / sutra"
      },
      {
        "prompt": "Choose “please”.",
        "options": [
          "please",
          "maybe",
          "definitely"
        ],
        "answer": 0,
        "explanation": "කරුණාකර = please / molim vas"
      },
      {
        "prompt": "Choose a sentence that expresses an opinion.",
        "options": [
          "I think...",
          "How much is it?",
          "Where is the station?"
        ],
        "answer": 0,
        "explanation": "I think... = මම හිතන්නේ..."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l19",
    "unit": "අත්දැකීම් සහ සංචාර",
    "title": "A2 · Lesson 19 · Past experiences and travel memories",
    "objective": "Talk about more detailed everyday situations",
    "vocabulary": [
      {
        "word": "experience",
        "reading": "ඉක්ස්පීරියන්ස්",
        "meaning": "අත්දැකීම",
        "example": "I visited Belgrade last year.",
        "exampleReading": "අයි විසිටඩ් බෙල්ග්‍රේඩ් ලාස්ට් ඉයර්.",
        "translation": "මම පසුගිය අවුරුද්දේ බෙල්ග්‍රේඩ් සංචාරය කළා."
      },
      {
        "word": "travel",
        "reading": "ට්‍රැවල්",
        "meaning": "ගමන් කරනවා",
        "example": "The trip was unforgettable.",
        "exampleReading": "දි ට්‍රිප් වොස් අන්ෆොර්ගෙටබල්.",
        "translation": "ගමන අමතක නොවන එකක් වුණා."
      },
      {
        "word": "visit",
        "reading": "විසිට්",
        "meaning": "සංචාරය කරනවා",
        "example": "I visited Belgrade last year.",
        "exampleReading": "අයි විසිටඩ් බෙල්ග්‍රේඩ් ලාස්ට් ඉයර්.",
        "translation": "මම පසුගිය අවුරුද්දේ බෙල්ග්‍රේඩ් සංචාරය කළා."
      },
      {
        "word": "museum",
        "reading": "මියුසියම්",
        "meaning": "කෞතුකාගාරය",
        "example": "We visited a museum and a fortress.",
        "exampleReading": "වී විසිටඩ් අ මියුසියම් ඇන්ඩ් අ ෆෝට්‍රස්.",
        "translation": "අපි කෞතුකාගාරයක් සහ බලකොටුවක් නැරඹුවා."
      },
      {
        "word": "beach",
        "reading": "බීච්",
        "meaning": "වෙරළ",
        "example": "The trip was unforgettable.",
        "exampleReading": "දි ට්‍රිප් වොස් අන්ෆොර්ගෙටබල්.",
        "translation": "ගමන අමතක නොවන එකක් වුණා."
      },
      {
        "word": "mountain",
        "reading": "මවුන්ටන්",
        "meaning": "කන්ද",
        "example": "We visited a museum and a fortress.",
        "exampleReading": "වී විසිටඩ් අ මියුසියම් ඇන්ඩ් අ ෆෝට්‍රස්.",
        "translation": "අපි කෞතුකාගාරයක් සහ බලකොටුවක් නැරඹුවා."
      },
      {
        "word": "unforgettable",
        "reading": "අන්ෆොර්ගෙටබල්",
        "meaning": "අමතක නොවන",
        "example": "The trip was unforgettable.",
        "exampleReading": "දි ට්‍රිප් වොස් අන්ෆොර්ගෙටබල්.",
        "translation": "ගමන අමතක නොවන එකක් වුණා."
      },
      {
        "word": "past",
        "reading": "පාස්ට්",
        "meaning": "අතීතය",
        "example": "The trip was unforgettable.",
        "exampleReading": "දි ට්‍රිප් වොස් අන්ෆොර්ගෙටබල්.",
        "translation": "ගමන අමතක නොවන එකක් වුණා."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use the past simple for finished trips: “I visited...” and “We stayed...”. Use “It was...” to describe an experience.",
    "grammarTerms": [
      {
        "text": "I visited Belgrade last year.",
        "reading": "අයි විසිටඩ් බෙල්ග්‍රේඩ් ලාස්ට් ඉයර්.",
        "meaning": "මම පසුගිය අවුරුද්දේ බෙල්ග්‍රේඩ් සංචාරය කළා."
      }
    ],
    "examples": [
      {
        "text": "I visited Belgrade last year.",
        "reading": "අයි විසිටඩ් බෙල්ග්‍රේඩ් ලාස්ට් ඉයර්.",
        "meaning": "මම පසුගිය අවුරුද්දේ බෙල්ග්‍රේඩ් සංචාරය කළා."
      },
      {
        "text": "The trip was unforgettable.",
        "reading": "දි ට්‍රිප් වොස් අන්ෆොර්ගෙටබල්.",
        "meaning": "ගමන අමතක නොවන එකක් වුණා."
      },
      {
        "text": "We visited a museum and a fortress.",
        "reading": "වී විසිටඩ් අ මියුසියම් ඇන්ඩ් අ ෆෝට්‍රස්.",
        "meaning": "අපි කෞතුකාගාරයක් සහ බලකොටුවක් නැරඹුවා."
      }
    ],
    "dialogue": [
      {
        "text": "Where did you go on holiday?",
        "reading": "වෙයාර් ඩිඩ් යූ ගෝ ඔන් හොලිඩේ?",
        "meaning": "ඔයා නිවාඩුවට කොහෙද ගියේ?"
      },
      {
        "text": "I went to the mountains.",
        "reading": "අයි වෙන්ට් ටු දි මවුන්ටන්ස්.",
        "meaning": "මම කඳුකරයට ගියා."
      },
      {
        "text": "Did you enjoy it?",
        "reading": "ඩිඩ් යූ එන්ජෝයි ඉට්?",
        "meaning": "ඔයා ඒකට කැමති වුණාද?"
      },
      {
        "text": "Yes, it was beautiful.",
        "reading": "යෙස්, ඉට් වොස් බියුටිෆුල්.",
        "meaning": "ඔව්, ඒක හරිම ලස්සනයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “I visited Belgrade last year.”",
      "audio": "I visited Belgrade last year.",
      "reading": "අයි විසිටඩ් බෙල්ග්‍රේඩ් ලාස්ට් ඉයර්.",
      "options": [
        "මම පසුගිය අවුරුද්දේ බෙල්ග්‍රේඩ් සංචාරය කළා.",
        "ගමන අමතක නොවන එකක් වුණා.",
        "අපි කෞතුකාගාරයක් සහ බලකොටුවක් නැරඹුවා."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct word.",
        "options": [
          "unforgettable",
          "bill",
          "course"
        ],
        "answer": 0,
        "explanation": "unforgettable = අමතක නොවන"
      },
      {
        "prompt": "Choose “tomorrow”.",
        "options": [
          "tomorrow",
          "yesterday",
          "today"
        ],
        "answer": 0,
        "explanation": "හෙට = tomorrow / sutra"
      },
      {
        "prompt": "Choose “please”.",
        "options": [
          "please",
          "maybe",
          "definitely"
        ],
        "answer": 0,
        "explanation": "කරුණාකර = please / molim vas"
      },
      {
        "prompt": "Choose a sentence that expresses an opinion.",
        "options": [
          "I think...",
          "How much is it?",
          "Where is the station?"
        ],
        "answer": 0,
        "explanation": "I think... = මම හිතන්නේ..."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l20",
    "unit": "අදහස් සහ කැමැත්ත",
    "title": "A2 · Lesson 20 · Expressing opinions and making suggestions",
    "objective": "Talk about more detailed everyday situations",
    "vocabulary": [
      {
        "word": "opinion",
        "reading": "ඔපිනියන්",
        "meaning": "අදහස",
        "example": "I think this film is interesting.",
        "exampleReading": "අයි තින්ක් දිස් ෆිල්ම් ඉස් ඉන්ට්‍රස්ටින්.",
        "translation": "මම හිතන්නේ මේ චිත්‍රපටය රසවත් කියලා."
      },
      {
        "word": "agree",
        "reading": "අග්‍රී",
        "meaning": "මම එකඟයි",
        "example": "I agree with you.",
        "exampleReading": "අයි අග්‍රී විත් යූ.",
        "translation": "මම ඔයා සමඟ එකඟයි."
      },
      {
        "word": "disagree",
        "reading": "ඩිස්අග්‍රී",
        "meaning": "මම එකඟ නැහැ",
        "example": "I'd rather stay at home.",
        "exampleReading": "අයිඩ් රැදර් ස්ටේ ඇට් හෝම්.",
        "translation": "මම ගෙදර ඉන්න වඩා කැමතියි."
      },
      {
        "word": "because",
        "reading": "බිකෝස්",
        "meaning": "මොකද / නිසා",
        "example": "I think this film is interesting.",
        "exampleReading": "අයි තින්ක් දිස් ෆිල්ම් ඉස් ඉන්ට්‍රස්ටින්.",
        "translation": "මම හිතන්නේ මේ චිත්‍රපටය රසවත් කියලා."
      },
      {
        "word": "suggestion",
        "reading": "සජෙස්චන්",
        "meaning": "යෝජනාව",
        "example": "I agree with you.",
        "exampleReading": "අයි අග්‍රී විත් යූ.",
        "translation": "මම ඔයා සමඟ එකඟයි."
      },
      {
        "word": "choice",
        "reading": "චොයිස්",
        "meaning": "තේරීම",
        "example": "I'd rather stay at home.",
        "exampleReading": "අයිඩ් රැදර් ස්ටේ ඇට් හෝම්.",
        "translation": "මම ගෙදර ඉන්න වඩා කැමතියි."
      },
      {
        "word": "important",
        "reading": "ඉම්පෝටන්ට්",
        "meaning": "වැදගත්",
        "example": "I think this film is interesting.",
        "exampleReading": "අයි තින්ක් දිස් ෆිල්ම් ඉස් ඉන්ට්‍රස්ටින්.",
        "translation": "මම හිතන්නේ මේ චිත්‍රපටය රසවත් කියලා."
      },
      {
        "word": "rather",
        "reading": "රැදර්",
        "meaning": "වඩා කැමැත්තෙන්",
        "example": "I'd rather stay at home.",
        "exampleReading": "අයිඩ් රැදර් ස්ටේ ඇට් හෝම්.",
        "translation": "මම ගෙදර ඉන්න වඩා කැමතියි."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Give an opinion with “I think...” and a reason with “because”. Agree with “I agree”; disagree politely with “I see your point, but...”.",
    "grammarTerms": [
      {
        "text": "I think this film is interesting.",
        "reading": "අයි තින්ක් දිස් ෆිල්ම් ඉස් ඉන්ට්‍රස්ටින්.",
        "meaning": "මම හිතන්නේ මේ චිත්‍රපටය රසවත් කියලා."
      }
    ],
    "examples": [
      {
        "text": "I think this film is interesting.",
        "reading": "අයි තින්ක් දිස් ෆිල්ම් ඉස් ඉන්ට්‍රස්ටින්.",
        "meaning": "මම හිතන්නේ මේ චිත්‍රපටය රසවත් කියලා."
      },
      {
        "text": "I agree with you.",
        "reading": "අයි අග්‍රී විත් යූ.",
        "meaning": "මම ඔයා සමඟ එකඟයි."
      },
      {
        "text": "I'd rather stay at home.",
        "reading": "අයිඩ් රැදර් ස්ටේ ඇට් හෝම්.",
        "meaning": "මම ගෙදර ඉන්න වඩා කැමතියි."
      }
    ],
    "dialogue": [
      {
        "text": "What do you think of this suggestion?",
        "reading": "වොට් ඩූ යූ තින්ක් ඔෆ් දිස් සජෙස්චන්?",
        "meaning": "මේ යෝජනාව ගැන ඔයා මොකද හිතන්නේ?"
      },
      {
        "text": "I think it's very good.",
        "reading": "අයි තින්ක් ඉට්ස් වෙරි ගුඩ්.",
        "meaning": "මම හිතන්නේ ඒක ඉතා හොඳයි."
      },
      {
        "text": "Why do you like it?",
        "reading": "වයි ඩූ යූ ලයික් ඉට්?",
        "meaning": "ඔයා ඒකට කැමති ඇයි?"
      },
      {
        "text": "Because it's simple.",
        "reading": "බිකෝස් ඉට්ස් සිම්පල්.",
        "meaning": "මොකද ඒක සරලයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “I think this film is interesting.”",
      "audio": "I think this film is interesting.",
      "reading": "අයි තින්ක් දිස් ෆිල්ම් ඉස් ඉන්ට්‍රස්ටින්.",
      "options": [
        "මම හිතන්නේ මේ චිත්‍රපටය රසවත් කියලා.",
        "මම ඔයා සමඟ එකඟයි.",
        "මම ගෙදර ඉන්න වඩා කැමතියි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct word.",
        "options": [
          "opinion",
          "bill",
          "course"
        ],
        "answer": 0,
        "explanation": "opinion = අදහස"
      },
      {
        "prompt": "Choose “tomorrow”.",
        "options": [
          "tomorrow",
          "yesterday",
          "today"
        ],
        "answer": 0,
        "explanation": "හෙට = tomorrow / sutra"
      },
      {
        "prompt": "Choose “please”.",
        "options": [
          "please",
          "maybe",
          "definitely"
        ],
        "answer": 0,
        "explanation": "කරුණාකර = please / molim vas"
      },
      {
        "prompt": "Choose a sentence that expresses an opinion.",
        "options": [
          "I think...",
          "How much is it?",
          "Where is the station?"
        ],
        "answer": 0,
        "explanation": "I think... = මම හිතන්නේ..."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l21",
    "unit": "Travel and transport",
    "title": "A2 · Lesson 21 · Travel and transport",
    "objective": "Talk about transport options, tickets and journey times",
    "vocabulary": [
      {
        "word": "bus",
        "reading": "බස්",
        "meaning": "බස් රථය",
        "example": "When does the bus leave?",
        "exampleReading": "වෙන් ඩස් දි බස් ලීව්?",
        "translation": "බස් රථය පිටත් වෙන්නේ කීයටද?"
      },
      {
        "word": "train",
        "reading": "ට්‍රේන්",
        "meaning": "දුම්රිය",
        "example": "The train leaves at nine.",
        "exampleReading": "දි ට්‍රේන් ලීව්ස් ඇට් නයින්.",
        "translation": "දුම්රිය නවයට පිටත් වෙනවා."
      },
      {
        "word": "station",
        "reading": "ස්ටේෂන්",
        "meaning": "නැවතුම්පොළ",
        "example": "Where is the bus station?",
        "exampleReading": "වෙයාර් ඉස් දි බස් ස්ටේෂන්?",
        "translation": "බස් නැවතුම්පොළ කොහෙද?"
      },
      {
        "word": "ticket",
        "reading": "ටික්ට්",
        "meaning": "ටිකට්පත",
        "example": "Where can I buy a ticket?",
        "exampleReading": "වෙයාර් කැන් අයි බයි අ ටිකට්?",
        "translation": "මට ටිකට්පතක් මිලදී ගන්න පුළුවන් කොහෙන්ද?"
      },
      {
        "word": "transfer",
        "reading": "ට්‍රාන්ස්ෆර්",
        "meaning": "වාහන මාරු කිරීම",
        "example": "Do I need to change trains?",
        "exampleReading": "ඩූ අයි නීඩ් ටු චේන්ජ් ට්‍රේන්ස්?",
        "translation": "මට වාහනය මාරු කරන්න ඕනෙද?"
      },
      {
        "word": "delay",
        "reading": "ඩිලේ",
        "meaning": "ප්‍රමාදය",
        "example": "The train is delayed by ten minutes.",
        "exampleReading": "දි ට්‍රේන් ඉස් ඩිලේඩ් බයි ටෙන් මිනිට්ස්.",
        "translation": "දුම්රිය විනාඩි දහයකින් ප්‍රමාදයි."
      },
      {
        "word": "departure",
        "reading": "ඩිපාර්චර්",
        "meaning": "පිටත්වීම",
        "example": "The departure time is nine.",
        "exampleReading": "දි ඩිපාර්චර් ටයිම් ඉස් නයින්.",
        "translation": "පිටත්වීමේ වේලාව නවයයි."
      },
      {
        "word": "arrival",
        "reading": "අරයිවල්",
        "meaning": "පැමිණීම",
        "example": "The train arrives at eleven.",
        "exampleReading": "දි ට්‍රේන් අරයිව්ස් ඇට් ඉලෙවන්.",
        "translation": "දුම්රිය එකොළහට පැමිණෙනවා."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Ask “How long does it take?” about duration. Say “I need to change trains” when a transfer is necessary.",
    "grammarTerms": [
      {
        "text": "Which platform does the train leave from?",
        "reading": "විච් ප්ලැට්ෆෝම් ඩස් දි ට්‍රේන් ලීව් ෆ්‍රම්?",
        "meaning": "දුම්රිය පිටත් වෙන්නේ කුමන වේදිකාවෙන්ද?"
      }
    ],
    "examples": [
      {
        "text": "Which platform does the train leave from?",
        "reading": "විච් ප්ලැට්ෆෝම් ඩස් දි ට්‍රේන් ලීව් ෆ්‍රම්?",
        "meaning": "දුම්රිය පිටත් වෙන්නේ කුමන වේදිකාවෙන්ද?"
      },
      {
        "text": "It leaves from platform three.",
        "reading": "ඉට් ලීව්ස් ෆ්‍රම් ප්ලැට්ෆෝම් ත්‍රී.",
        "meaning": "එය තුන්වන වේදිකාවෙන් පිටත් වෙනවා."
      },
      {
        "text": "How long does the journey take?",
        "reading": "හවු ලෝං ඩස් දි ජර්නි ටේක්?",
        "meaning": "ගමනට කොච්චර වෙලාවක් ගත වෙනවාද?"
      }
    ],
    "dialogue": [
      {
        "text": "Excuse me, is this the bus to the centre?",
        "reading": "ඉක්ස්කියුස් මී, ඉස් දිස් දි බස් ටු දි සෙන්ටර්?",
        "meaning": "සමාවෙන්න, මේ නගර මධ්‍යයට යන බස් රථයද?"
      },
      {
        "text": "Yes, but you need the correct ticket.",
        "reading": "යෙස්, බට් යූ නීඩ් දි කරෙක්ට් ටිකට්.",
        "meaning": "ඔව්, නමුත් ඔබට නිවැරදි ටිකට්පත අවශ්‍යයි."
      },
      {
        "text": "Where can I buy one?",
        "reading": "වෙයාර් කැන් අයි බයි වන්?",
        "meaning": "මට ටිකට්පතක් මිලදී ගන්න පුළුවන් කොහෙන්ද?"
      },
      {
        "text": "At the machine next to the entrance.",
        "reading": "ඇට් දි මෂීන් නෙක්ස්ට් ටු දි එන්ට්‍රන්ස්.",
        "meaning": "ඇතුල්වීමේ දොරටුව අසල ඇති යන්ත්‍රයෙන්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “The train leaves at nine.”",
      "audio": "The train leaves at nine.",
      "reading": "දි ට්‍රේන් ලීව්ස් ඇට් නයින්.",
      "options": [
        "දුම්රිය නවයට පිටත් වෙනවා.",
        "දුම්රිය නවයට පැමිණෙනවා.",
        "බස් රථය නවයට පිටත් වෙනවා."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “බස් රථය”.",
        "options": [
          "bus",
          "train",
          "station"
        ],
        "answer": 0,
        "explanation": "bus = බස් රථය"
      },
      {
        "prompt": "Choose the word meaning “ටිකට්පත”.",
        "options": [
          "station",
          "ticket",
          "transfer"
        ],
        "answer": 1,
        "explanation": "ticket = ටිකට්පත"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "Which platform does the train leave from?",
          "It leaves from platform three.",
          "How long does the journey take?"
        ],
        "answer": 0,
        "explanation": "දුම්රිය පිටත් වෙන්නේ කුමන වේදිකාවෙන්ද?"
      },
      {
        "prompt": "Choose the final line of the dialogue.",
        "options": [
          "Excuse me, is this the bus to the centre?",
          "At the machine next to the entrance.",
          "Yes, but you need the correct ticket."
        ],
        "answer": 1,
        "explanation": "ඇතුල්වීමේ දොරටුව අසල ඇති යන්ත්‍රයෙන්."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l22",
    "unit": "Shopping for clothes",
    "title": "A2 · Lesson 22 · Shopping for clothes",
    "objective": "Ask about clothing sizes, fitting rooms, discounts and payment",
    "vocabulary": [
      {
        "word": "clothes",
        "reading": "ක්ලෝදස්",
        "meaning": "ඇඳුම්",
        "example": "I need new clothes.",
        "exampleReading": "අයි නීඩ් නියූ ක්ලෝදස්.",
        "translation": "මට අලුත් ඇඳුම් අවශ්‍යයි."
      },
      {
        "word": "size",
        "reading": "සයිස්",
        "meaning": "ප්‍රමාණය",
        "example": "What size do you need?",
        "exampleReading": "වොට් සයිස් ඩූ යූ නීඩ්?",
        "translation": "ඔබට අවශ්‍ය ප්‍රමාණය කුමක්ද?"
      },
      {
        "word": "try on",
        "reading": "ට්‍රයි ඔන්",
        "meaning": "ඇඳලා බලන්න",
        "example": "Can I try on this jacket?",
        "exampleReading": "කැන් අයි ට්‍රයි ඔන් දිස් ජැකට්?",
        "translation": "මට මේ ජැකට් එක ඇඳලා බලන්න පුළුවන්ද?"
      },
      {
        "word": "discount",
        "reading": "ඩිස්කවුන්ට්",
        "meaning": "වට්ටම",
        "example": "Is there a discount?",
        "exampleReading": "ඉස් දෙයාර් අ ඩිස්කවුන්ට්?",
        "translation": "වට්ටමක් තිබෙනවාද?"
      },
      {
        "word": "bill",
        "reading": "බිල්",
        "meaning": "බිල්පත",
        "example": "Can I have the bill, please?",
        "exampleReading": "කැන් අයි හැව් දි බිල්, ප්ලීස්?",
        "translation": "කරුණාකර බිල්පත දෙන්න පුළුවන්ද?"
      },
      {
        "word": "cash",
        "reading": "කෑෂ්",
        "meaning": "මුදල්",
        "example": "I will pay in cash.",
        "exampleReading": "අයි විල් පේ ඉන් කෑෂ්.",
        "translation": "මම මුදලින් ගෙවන්නම්."
      },
      {
        "word": "card",
        "reading": "කාඩ්",
        "meaning": "කාඩ්පත",
        "example": "Can I pay by card?",
        "exampleReading": "කැන් අයි පේ බයි කාඩ්?",
        "translation": "මට කාඩ්පතෙන් ගෙවන්න පුළුවන්ද?"
      },
      {
        "word": "choice",
        "reading": "චොයිස්",
        "meaning": "තේරීම",
        "example": "There is a good choice of clothes.",
        "exampleReading": "දෙයාර් ඉස් අ ගුඩ් චොයිස් ඔෆ් ක්ලෝදස්.",
        "translation": "ඇඳුම් සඳහා හොඳ තේරීමක් තිබෙනවා."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Ask permission with “Could I try this on?” Ask for another size with “Do you have it in a larger size?”",
    "grammarTerms": [
      {
        "text": "Could I try this jacket on?",
        "reading": "කුඩ් අයි ට්‍රයි දිස් ජැකට් ඔන්?",
        "meaning": "මට මේ ජැකට් එක ඇඳලා බලන්න පුළුවන්ද?"
      }
    ],
    "examples": [
      {
        "text": "Could I try this jacket on?",
        "reading": "කුඩ් අයි ට්‍රයි දිස් ජැකට් ඔන්?",
        "meaning": "මට මේ ජැකට් එක ඇඳලා බලන්න පුළුවන්ද?"
      },
      {
        "text": "Of course. The fitting room is over there.",
        "reading": "ඔෆ් කෝස්. දි ෆිටින් රූම් ඉස් ඕවර් දෙයාර්.",
        "meaning": "අනිවාර්යයෙන්. ඇඳුම් මාරු කරන කාමරය එතනයි."
      },
      {
        "text": "Do you have a smaller size?",
        "reading": "ඩූ යූ හැව් අ ස්මෝලර් සයිස්?",
        "meaning": "ඔබ ළඟ කුඩා ප්‍රමාණයක් තියෙනවාද?"
      }
    ],
    "dialogue": [
      {
        "text": "Can I help you?",
        "reading": "කැන් අයි හෙල්ප් යූ?",
        "meaning": "මට මේ ජැකට් එක ඇඳලා බලන්න පුළුවන්ද?"
      },
      {
        "text": "Yes, I'm looking for comfortable shoes.",
        "reading": "යෙස්, අයිම් ලුකින් ෆෝ කම්ෆටබල් ෂූස්.",
        "meaning": "මට මේ ජැකට් එක ඇඳලා බලන්න පුළුවන්ද?"
      },
      {
        "text": "What size do you need?",
        "reading": "වොට් සයිස් ඩූ යූ නීඩ්?",
        "meaning": "මට මේ ජැකට් එක ඇඳලා බලන්න පුළුවන්ද?"
      },
      {
        "text": "Size forty, please.",
        "reading": "සයිස් ෆෝටි, ප්ලීස්.",
        "meaning": "මට මේ ජැකට් එක ඇඳලා බලන්න පුළුවන්ද?"
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “Could I try this jacket on?”",
      "audio": "Could I try this jacket on?",
      "reading": "කුඩ් අයි ට්‍රයි දිස් ජැකට් ඔන්?",
      "options": [
        "මට මේ ජැකට් එක ඇඳලා බලන්න පුළුවන්ද?",
        "වෙනත් අර්ථයක්",
        "අදාළ නොවන අර්ථයක්"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “ප්‍රමාණය”.",
        "options": [
          "size",
          "fitting room",
          "discount"
        ],
        "answer": 0,
        "explanation": "size = ප්‍රමාණය"
      },
      {
        "prompt": "Choose the word meaning “රිසිට්පත”.",
        "options": [
          "discount",
          "receipt",
          "cash"
        ],
        "answer": 1,
        "explanation": "receipt = රිසිට්පත"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "Could I try this jacket on?",
          "Of course. The fitting room is over there.",
          "Do you have a smaller size?"
        ],
        "answer": 0,
        "explanation": "මට මේ ජැකට් එක ඇඳලා බලන්න පුළුවන්ද?"
      },
      {
        "prompt": "Choose the final line of the dialogue.",
        "options": [
          "Can I help you?",
          "Size forty, please.",
          "Yes, I'm looking for comfortable shoes."
        ],
        "answer": 1,
        "explanation": "මට මේ ජැකට් එක ඇඳලා බලන්න පුළුවන්ද?"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l23",
    "unit": "Weather and seasons",
    "title": "A2 · Lesson 23 · Weather and seasons",
    "objective": "Describe weather conditions and make plans based on the forecast",
    "vocabulary": [
      {
        "word": "weather",
        "reading": "වෙදර්",
        "meaning": "කාලගුණය",
        "example": "What will the weather be like tomorrow?",
        "exampleReading": "වොට් විල් දි වෙදර් බී ලයික් ටුමොරෝ?",
        "translation": "හෙට කාලගුණය කෙබඳු වේවිද?"
      },
      {
        "word": "sunny",
        "reading": "සනි",
        "meaning": "අව්ව සහිත",
        "example": "It will be sunny and warm.",
        "exampleReading": "ඉට් විල් බී සනි ඇන්ඩ් වෝම්.",
        "translation": "අව්ව සහ උණුසුම තියේවි."
      },
      {
        "word": "cloudy",
        "reading": "ක්ලවුඩි",
        "meaning": "වලාකුළු සහිත",
        "example": "If it rains, we'll stay inside.",
        "exampleReading": "ඉෆ් ඉට් රේන්ස්, වීල් ස්ටේ ඉන්සයිඩ්.",
        "translation": "වැස්ස වැටුණොත් අපි ඇතුළේ ඉන්නවා."
      },
      {
        "word": "rain",
        "reading": "රේන්",
        "meaning": "වැස්ස",
        "example": "There will be rain tomorrow.",
        "exampleReading": "දෙයාර් විල් බී රේන් ටුමොරෝ.",
        "translation": "හෙට වැස්ස ඇති වේවි."
      },
      {
        "word": "wind",
        "reading": "වින්ඩ්",
        "meaning": "සුළඟ",
        "example": "The wind is strong today.",
        "exampleReading": "දි වින්ඩ් ඉස් ස්ට්‍රොං ටුඩේ.",
        "translation": "අද සුළඟ තදයි."
      },
      {
        "word": "spring",
        "reading": "ස්ප්‍රිං",
        "meaning": "වසන්තය",
        "example": "If it rains, we'll stay inside.",
        "exampleReading": "ඉෆ් ඉට් රේන්ස්, වීල් ස්ටේ ඉන්සයිඩ්.",
        "translation": "වැස්ස වැටුණොත් අපි ඇතුළේ ඉන්නවා."
      },
      {
        "word": "summer",
        "reading": "සමර්",
        "meaning": "ගිම්හානය",
        "example": "What's the weather going to be like tomorrow?",
        "exampleReading": "වොට්ස් දි වෙදර් ගෝයිං ටු බී ලයික් ටුමොරෝ?",
        "translation": "හෙට කාලගුණය කොහොම වේවිද?"
      },
      {
        "word": "winter",
        "reading": "වින්ටර්",
        "meaning": "ශීත ඍතුව",
        "example": "It will be sunny and warm.",
        "exampleReading": "ඉට් විල් බී සනි ඇන්ඩ් වෝම්.",
        "translation": "අව්ව සහ උණුසුම තියේවි."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use “It will be...” for a forecast and “If it rains...” for a possible condition.",
    "grammarTerms": [
      {
        "text": "What's the weather going to be like tomorrow?",
        "reading": "වොට්ස් දි වෙදර් ගෝයිං ටු බී ලයික් ටුමොරෝ?",
        "meaning": "හෙට කාලගුණය කොහොම වේවිද?"
      }
    ],
    "examples": [
      {
        "text": "What's the weather going to be like tomorrow?",
        "reading": "වොට්ස් දි වෙදර් ගෝයිං ටු බී ලයික් ටුමොරෝ?",
        "meaning": "හෙට කාලගුණය කොහොම වේවිද?"
      },
      {
        "text": "It will be sunny and warm.",
        "reading": "ඉට් විල් බී සනි ඇන්ඩ් වෝම්.",
        "meaning": "අව්ව සහ උණුසුම තියේවි."
      },
      {
        "text": "If it rains, we'll stay inside.",
        "reading": "ඉෆ් ඉට් රේන්ස්, වීල් ස්ටේ ඉන්සයිඩ්.",
        "meaning": "වැස්ස වැටුණොත් අපි ඇතුළේ ඉන්නවා."
      }
    ],
    "dialogue": [
      {
        "text": "Shall we go for a walk?",
        "reading": "ෂැල් වී ගෝ ෆෝ අ වෝක්?",
        "meaning": "අව්ව සහ උණුසුම තියේවි."
      },
      {
        "text": "Let's check the forecast first.",
        "reading": "ලෙට්ස් චෙක් දි ෆෝර්කාස්ට් ෆර්ස්ට්.",
        "meaning": "අව්ව සහ උණුසුම තියේවි."
      },
      {
        "text": "It might be windy this afternoon.",
        "reading": "ඉට් මයිට් බී වින්ඩි දිස් ආෆ්ටර්නූන්.",
        "meaning": "අව්ව සහ උණුසුම තියේවි."
      },
      {
        "text": "Then we should take a jacket.",
        "reading": "දෙන් වී ෂුඩ් ටේක් අ ජැකට්.",
        "meaning": "අව්ව සහ උණුසුම තියේවි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “It will be sunny and warm.”",
      "audio": "It will be sunny and warm.",
      "reading": "ඉට් විල් බී සනි ඇන්ඩ් වෝම්.",
      "options": [
        "අව්ව සහ උණුසුම තියේවි.",
        "වෙනත් අර්ථයක්",
        "අදාළ නොවන අර්ථයක්"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “කාලගුණ අනාවැකිය”.",
        "options": [
          "forecast",
          "sunny",
          "cloudy"
        ],
        "answer": 0,
        "explanation": "forecast = කාලගුණ අනාවැකිය"
      },
      {
        "prompt": "Choose the word meaning “වැසි සහිත”.",
        "options": [
          "cloudy",
          "rainy",
          "windy"
        ],
        "answer": 1,
        "explanation": "rainy = වැසි සහිත"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "What's the weather going to be like tomorrow?",
          "It will be sunny and warm.",
          "If it rains, we'll stay inside."
        ],
        "answer": 0,
        "explanation": "හෙට කාලගුණය කොහොම වේවිද?"
      },
      {
        "prompt": "Choose the final line of the dialogue.",
        "options": [
          "Shall we go for a walk?",
          "Then we should take a jacket.",
          "Let's check the forecast first."
        ],
        "answer": 1,
        "explanation": "අව්ව සහ උණුසුම තියේවි."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l24",
    "unit": "Appointments and arrangements",
    "title": "A2 · Lesson 24 · Appointments and arrangements",
    "objective": "Arrange appointments, check availability and change meeting times",
    "vocabulary": [
      {
        "word": "appointment",
        "reading": "අපොයින්ට්මන්ට්",
        "meaning": "හමුවීම",
        "example": "Could we move the appointment to Monday?",
        "exampleReading": "කුඩ් වී මූව් දි අපොයින්ට්මන්ට් ටු මන්ඩේ?",
        "translation": "අපිට හමුවීම සඳුදාට මාරු කරන්න පුළුවන්ද?"
      },
      {
        "word": "time slot",
        "reading": "ටයිම් ස්ලොට්",
        "meaning": "වෙන් කළ වේලාව",
        "example": "I have a time slot at ten.",
        "exampleReading": "අයි හැව් අ ටයිම් ස්ලොට් ඇට් ටෙන්.",
        "translation": "මට දහයට වෙන් කළ වේලාවක් තිබෙනවා."
      },
      {
        "word": "be late",
        "reading": "බී ලේට්",
        "meaning": "ප්‍රමාද වීම",
        "example": "I may be late today.",
        "exampleReading": "අයි මේ බී ලේට් ටුඩේ.",
        "translation": "මම අද ප්‍රමාද වෙන්න පුළුවන්."
      },
      {
        "word": "cancel",
        "reading": "කැන්සල්",
        "meaning": "අවලංගු කිරීම",
        "example": "Are you available on Friday?",
        "exampleReading": "ආර් යූ අවේලබල් ඔන් ෆ්‍රයිඩේ?",
        "translation": "ඔයාට සිකුරාදා නිදහස්ද?"
      },
      {
        "word": "reschedule",
        "reading": "රීස්කෙජූල්",
        "meaning": "වෙනත් වේලාවකට මාරු කිරීම",
        "example": "Yes, I'm free in the afternoon.",
        "exampleReading": "යෙස්, අයිම් ෆ්‍රී ඉන් දි ආෆ්ටර්නූන්.",
        "translation": "ඔව්, මම හවස නිදහස්."
      },
      {
        "word": "free",
        "reading": "ෆ්‍රී",
        "meaning": "නිදහස්",
        "example": "Are you free tomorrow?",
        "exampleReading": "ආ යූ ෆ්‍රී ටුමොරෝ?",
        "translation": "ඔබ හෙට නිදහස්ද?"
      },
      {
        "word": "agreement",
        "reading": "අග්‍රීමන්ට්",
        "meaning": "එකඟතාව",
        "example": "We reached an agreement.",
        "exampleReading": "වී රීච්ඩ් ඇන් අග්‍රීමන්ට්.",
        "translation": "අපි එකඟතාවයකට පැමිණියා."
      },
      {
        "word": "on time",
        "reading": "ඔන් ටයිම්",
        "meaning": "නියමිත වේලාවට",
        "example": "The train arrived on time.",
        "exampleReading": "දි ට්‍රේන් අරයිව්ඩ් ඔන් ටයිම්.",
        "translation": "දුම්රිය නියමිත වේලාවට පැමිණියා."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Check availability with “Are you available on Friday?” Politely change a time with “Could we reschedule?”",
    "grammarTerms": [
      {
        "text": "Are you available on Friday?",
        "reading": "ආර් යූ අවේලබල් ඔන් ෆ්‍රයිඩේ?",
        "meaning": "ඔයාට සිකුරාදා නිදහස්ද?"
      }
    ],
    "examples": [
      {
        "text": "Are you available on Friday?",
        "reading": "ආර් යූ අවේලබල් ඔන් ෆ්‍රයිඩේ?",
        "meaning": "ඔයාට සිකුරාදා නිදහස්ද?"
      },
      {
        "text": "Yes, I'm free in the afternoon.",
        "reading": "යෙස්, අයිම් ෆ්‍රී ඉන් දි ආෆ්ටර්නූන්.",
        "meaning": "ඔව්, මම හවස නිදහස්."
      },
      {
        "text": "Could we move the appointment to Monday?",
        "reading": "කුඩ් වී මූව් දි අපොයින්ට්මන්ට් ටු මන්ඩේ?",
        "meaning": "අපිට හමුවීම සඳුදාට මාරු කරන්න පුළුවන්ද?"
      }
    ],
    "dialogue": [
      {
        "text": "Your appointment is at ten.",
        "reading": "යෝර් අපොයින්ට්මන්ට් ඉස් ඇට් ටෙන්.",
        "meaning": "ඔයාට සිකුරාදා නිදහස්ද?"
      },
      {
        "text": "I'm sorry, I may be fifteen minutes late.",
        "reading": "අයිම් සොරි, අයි මේ බී ෆිෆ්ටීන් මිනිට්ස් ලේට්.",
        "meaning": "ඔයාට සිකුරාදා නිදහස්ද?"
      },
      {
        "text": "Thank you for letting us know.",
        "reading": "තෑන්ක් යූ ෆෝ ලෙටින් අස් නෝ.",
        "meaning": "ඔයාට සිකුරාදා නිදහස්ද?"
      },
      {
        "text": "We'll start a little later.",
        "reading": "වීල් ස්ටාට් අ ලිට්ල් ලේටර්.",
        "meaning": "ඔයාට සිකුරාදා නිදහස්ද?"
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “Are you available on Friday?”",
      "audio": "Are you available on Friday?",
      "reading": "ආර් යූ අවේලබල් ඔන් ෆ්‍රයිඩේ?",
      "options": [
        "ඔයාට සිකුරාදා නිදහස්ද?",
        "වෙනත් අර්ථයක්",
        "අදාළ නොවන අර්ථයක්"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “හමුවීම”.",
        "options": [
          "appointment",
          "schedule",
          "available"
        ],
        "answer": 0,
        "explanation": "appointment = හමුවීම"
      },
      {
        "prompt": "Choose the word meaning “අවලංගු කරනවා”.",
        "options": [
          "available",
          "cancel",
          "reschedule"
        ],
        "answer": 1,
        "explanation": "cancel = අවලංගු කරනවා"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "Are you available on Friday?",
          "Yes, I'm free in the afternoon.",
          "Could we move the appointment to Monday?"
        ],
        "answer": 0,
        "explanation": "ඔයාට සිකුරාදා නිදහස්ද?"
      },
      {
        "prompt": "Choose the final line of the dialogue.",
        "options": [
          "Your appointment is at ten.",
          "We'll start a little later.",
          "I'm sorry, I may be fifteen minutes late."
        ],
        "answer": 1,
        "explanation": "ඔයාට සිකුරාදා නිදහස්ද?"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l25",
    "unit": "Cooking and recipes",
    "title": "A2 · Lesson 25 · Cooking and recipes",
    "objective": "Describe ingredients, cooking methods and simple recipe instructions",
    "vocabulary": [
      {
        "word": "recipe",
        "reading": "රෙසපි",
        "meaning": "වට්ටෝරුව",
        "example": "What ingredients do we need?",
        "exampleReading": "වොට් ඉන්ග්‍රීඩියන්ට්ස් ඩූ වී නීඩ්?",
        "translation": "අපිට මොන අමුද්‍රව්‍යද අවශ්‍ය?"
      },
      {
        "word": "ingredient",
        "reading": "ඉන්ග්‍රීඩියන්ට්",
        "meaning": "අමුද්‍රව්‍යය",
        "example": "What ingredients do we need?",
        "exampleReading": "වොට් ඉන්ග්‍රීඩියන්ට්ස් ඩූ වී නීඩ්?",
        "translation": "අපිට මොන අමුද්‍රව්‍යද අවශ්‍ය?"
      },
      {
        "word": "chop",
        "reading": "චොප්",
        "meaning": "කුඩා කැබලිවලට කපන්න",
        "example": "How long should we cook it?",
        "exampleReading": "හවු ලෝං ෂුඩ් වී කුක් ඉට්?",
        "translation": "අපි ඒක කොච්චර වෙලාවක් උයන්න ඕනෙද?"
      },
      {
        "word": "boil",
        "reading": "බොයිල්",
        "meaning": "තම්බන්න / උයන්න",
        "example": "What ingredients do we need?",
        "exampleReading": "වොට් ඉන්ග්‍රීඩියන්ට්ස් ඩූ වී නීඩ්?",
        "translation": "අපිට මොන අමුද්‍රව්‍යද අවශ්‍ය?"
      },
      {
        "word": "fry",
        "reading": "ෆ්‍රයි",
        "meaning": "බදිනවා",
        "example": "We need potatoes and carrots.",
        "exampleReading": "වී නීඩ් පොටේටෝස් ඇන්ඩ් කැරට්ස්.",
        "translation": "අපිට අර්තාපල් සහ කැරට් අවශ්‍යයි."
      },
      {
        "word": "add",
        "reading": "ඇඩ්",
        "meaning": "එකතු කරන්න",
        "example": "How long should we cook it?",
        "exampleReading": "හවු ලෝං ෂුඩ් වී කුක් ඉට්?",
        "translation": "අපි ඒක කොච්චර වෙලාවක් උයන්න ඕනෙද?"
      },
      {
        "word": "stir",
        "reading": "ස්ටර්",
        "meaning": "කලවම් කරන්න",
        "example": "What ingredients do we need?",
        "exampleReading": "වොට් ඉන්ග්‍රීඩියන්ට්ස් ඩූ වී නීඩ්?",
        "translation": "අපිට මොන අමුද්‍රව්‍යද අවශ්‍ය?"
      },
      {
        "word": "delicious",
        "reading": "ඩිලිෂස්",
        "meaning": "රසවත්",
        "example": "We need potatoes and carrots.",
        "exampleReading": "වී නීඩ් පොටේටෝස් ඇන්ඩ් කැරට්ස්.",
        "translation": "අපිට අර්තාපල් සහ කැරට් අවශ්‍යයි."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use imperative verbs in recipe instructions: “Add the vegetables”, “Stir slowly” and “Boil for ten minutes”.",
    "grammarTerms": [
      {
        "text": "What ingredients do we need?",
        "reading": "වොට් ඉන්ග්‍රීඩියන්ට්ස් ඩූ වී නීඩ්?",
        "meaning": "අපිට මොන අමුද්‍රව්‍යද අවශ්‍ය?"
      }
    ],
    "examples": [
      {
        "text": "What ingredients do we need?",
        "reading": "වොට් ඉන්ග්‍රීඩියන්ට්ස් ඩූ වී නීඩ්?",
        "meaning": "අපිට මොන අමුද්‍රව්‍යද අවශ්‍ය?"
      },
      {
        "text": "We need potatoes and carrots.",
        "reading": "වී නීඩ් පොටේටෝස් ඇන්ඩ් කැරට්ස්.",
        "meaning": "අපිට අර්තාපල් සහ කැරට් අවශ්‍යයි."
      },
      {
        "text": "How long should we cook it?",
        "reading": "හවු ලෝං ෂුඩ් වී කුක් ඉට්?",
        "meaning": "අපි ඒක කොච්චර වෙලාවක් උයන්න ඕනෙද?"
      }
    ],
    "dialogue": [
      {
        "text": "First, chop the vegetables.",
        "reading": "ෆර්ස්ට්, චොප් දි වෙජිටබල්ස්.",
        "meaning": "අවසානයේ ලුණු ටිකක් එකතු කරන්න."
      },
      {
        "text": "Then add them to the pot.",
        "reading": "දෙන් ඇඩ් දෙම් ටු දි පොට්.",
        "meaning": "අවසානයේ ලුණු ටිකක් එකතු කරන්න."
      },
      {
        "text": "Boil everything for twenty minutes.",
        "reading": "බොයිල් එව්රිතිං ෆෝ ට්වෙන්ටි මිනිට්ස්.",
        "meaning": "අවසානයේ ලුණු ටිකක් එකතු කරන්න."
      },
      {
        "text": "Finally, add a little salt.",
        "reading": "ෆයිනලි, ඇඩ් අ ලිට්ල් සෝල්ට්.",
        "meaning": "අවසානයේ ලුණු ටිකක් එකතු කරන්න."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “Finally, add a little salt.”",
      "audio": "Finally, add a little salt.",
      "reading": "ෆයිනලි, ඇඩ් අ ලිට්ල් සෝල්ට්.",
      "options": [
        "අවසානයේ ලුණු ටිකක් එකතු කරන්න.",
        "වෙනත් අර්ථයක්",
        "අදාළ නොවන අර්ථයක්"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “වට්ටෝරුව”.",
        "options": [
          "recipe",
          "ingredient",
          "chop"
        ],
        "answer": 0,
        "explanation": "recipe = වට්ටෝරුව"
      },
      {
        "prompt": "Choose the word meaning “තම්බනවා”.",
        "options": [
          "chop",
          "boil",
          "fry"
        ],
        "answer": 1,
        "explanation": "boil = තම්බනවා"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "What ingredients do we need?",
          "We need potatoes and carrots.",
          "How long should we cook it?"
        ],
        "answer": 0,
        "explanation": "අපිට මොන අමුද්‍රව්‍යද අවශ්‍ය?"
      },
      {
        "prompt": "Choose the final line of the dialogue.",
        "options": [
          "First, chop the vegetables.",
          "Finally, add a little salt.",
          "Then add them to the pot."
        ],
        "answer": 1,
        "explanation": "අවසානයේ ලුණු ටිකක් එකතු කරන්න."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l26",
    "unit": "පොදු සේවා සහ ලේඛන",
    "title": "A2 · Lesson 26 · Public services and documents",
    "objective": "Ask for help with documents and public services",
    "vocabulary": [
      {
        "word": "document",
        "reading": "ඩොකියුමන්ට්",
        "meaning": "ලේඛනය",
        "example": "Where can I submit this application?",
        "exampleReading": "වෙයාර් කැන් අයි සබ්මිට් දිස් ඇප්ලිකේෂන්?",
        "translation": "මට මේ අයදුම්පත භාරදෙන්න පුළුවන් කොහෙද?"
      },
      {
        "word": "form",
        "reading": "ෆෝම්",
        "meaning": "පෝරමය",
        "example": "Please fill in this form.",
        "exampleReading": "ප්ලීස් ෆිල් ඉන් දිස් ෆෝම්.",
        "translation": "පෝරමය"
      },
      {
        "word": "signature",
        "reading": "සිග්නචර්",
        "meaning": "අත්සන",
        "example": "Please fill in this form.",
        "exampleReading": "ප්ලීස් ෆිල් ඉන් දිස් ෆෝම්.",
        "translation": "පෝරමය"
      },
      {
        "word": "address",
        "reading": "ඇඩ්‍රස්",
        "meaning": "ලිපිනය",
        "example": "Where can I submit this application?",
        "exampleReading": "වෙයාර් කැන් අයි සබ්මිට් දිස් ඇප්ලිකේෂන්?",
        "translation": "මට මේ අයදුම්පත භාරදෙන්න පුළුවන් කොහෙද?"
      },
      {
        "word": "identity card",
        "reading": "අයිඩෙන්ටිටි කාඩ්",
        "meaning": "හැඳුනුම්පත",
        "example": "I need a copy of my identity card.",
        "exampleReading": "අයි නීඩ් අ කොපි ඔෆ් මයි අයිඩෙන්ටිටි කාඩ්.",
        "translation": "ලේඛනය"
      },
      {
        "word": "counter",
        "reading": "කවුන්ටර්",
        "meaning": "සේවා කවුළුව",
        "example": "Please fill in this form.",
        "exampleReading": "ප්ලීස් ෆිල් ඉන් දිස් ෆෝම්.",
        "translation": "පෝරමය"
      },
      {
        "word": "request",
        "reading": "රික්වෙස්ට්",
        "meaning": "ඉල්ලීම",
        "example": "I submitted a request.",
        "exampleReading": "අයි සබ්මිටඩ් අ රික්වෙස්ට්.",
        "translation": "මම ඉල්ලීමක් ඉදිරිපත් කළා."
      },
      {
        "word": "copy",
        "reading": "කොපි",
        "meaning": "පිටපත",
        "example": "I need a copy of my identity card.",
        "exampleReading": "අයි නීඩ් අ කොපි ඔෆ් මයි අයිඩෙන්ටිටි කාඩ්.",
        "translation": "ලේඛනය"
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use “Where can I...?” to ask where a service is available. Use “I need...” to explain what you require.",
    "grammarTerms": [
      {
        "text": "Where can I submit this application?",
        "reading": "වෙයාර් කැන් අයි සබ්මිට් දිස් ඇප්ලිකේෂන්?",
        "meaning": "මට මේ අයදුම්පත භාරදෙන්න පුළුවන් කොහෙද?"
      }
    ],
    "examples": [
      {
        "text": "Where can I submit this application?",
        "reading": "වෙයාර් කැන් අයි සබ්මිට් දිස් ඇප්ලිකේෂන්?",
        "meaning": "මට මේ අයදුම්පත භාරදෙන්න පුළුවන් කොහෙද?"
      },
      {
        "text": "I need a copy of my identity card.",
        "reading": "අයි නීඩ් අ කොපි ඔෆ් මයි අයිඩෙන්ටිටි කාඩ්.",
        "meaning": "ලේඛනය"
      },
      {
        "text": "Please fill in this form.",
        "reading": "ප්ලීස් ෆිල් ඉන් දිස් ෆෝම්.",
        "meaning": "පෝරමය"
      }
    ],
    "dialogue": [
      {
        "text": "Good morning. Where is the document counter?",
        "reading": "ගුඩ් මෝර්නින්. වෙයාර් ඉස් දි ඩොකියුමන්ට් කවුන්ටර්?",
        "meaning": "මට මේ අයදුම්පත භාරදෙන්න පුළුවන් කොහෙද?"
      },
      {
        "text": "It's over there, next to the entrance.",
        "reading": "ඉට්ස් ඕවර් දෙයාර්, නෙක්ස්ට් ටු දි එන්ට්‍රන්ස්.",
        "meaning": "මට මේ අයදුම්පත භාරදෙන්න පුළුවන් කොහෙද?"
      },
      {
        "text": "What do I need to bring?",
        "reading": "වොට් ඩූ අයි නීඩ් ටු බ්‍රිං?",
        "meaning": "මට මේ අයදුම්පත භාරදෙන්න පුළුවන් කොහෙද?"
      },
      {
        "text": "Please bring your identity card and a copy.",
        "reading": "ප්ලීස් බ්‍රිං යෝර් අයිඩෙන්ටිටි කාඩ් ඇන්ඩ් අ කොපි.",
        "meaning": "මට මේ අයදුම්පත භාරදෙන්න පුළුවන් කොහෙද?"
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “Where can I submit this application?”",
      "audio": "Where can I submit this application?",
      "reading": "වෙයාර් කැන් අයි සබ්මිට් දිස් ඇප්ලිකේෂන්?",
      "options": [
        "මට මේ අයදුම්පත භාරදෙන්න පුළුවන් කොහෙද?",
        "වෙනත් අර්ථයක්",
        "අදාළ නොවන අර්ථයක්"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “ලේඛනය”.",
        "options": [
          "document",
          "form",
          "signature"
        ],
        "answer": 0,
        "explanation": "document = ලේඛනය"
      },
      {
        "prompt": "Choose the word meaning “ලිපිනය”.",
        "options": [
          "signature",
          "address",
          "identity card"
        ],
        "answer": 1,
        "explanation": "address = ලිපිනය"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "Where can I submit this application?",
          "I need a copy of my identity card.",
          "Please fill in this form."
        ],
        "answer": 0,
        "explanation": "මට මේ අයදුම්පත භාරදෙන්න පුළුවන් කොහෙද?"
      },
      {
        "prompt": "Choose the final line of the dialogue.",
        "options": [
          "Good morning. Where is the document counter?",
          "Please bring your identity card and a copy.",
          "It's over there, next to the entrance."
        ],
        "answer": 1,
        "explanation": "මට මේ අයදුම්පත භාරදෙන්න පුළුවන් කොහෙද?"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l27",
    "unit": "දුරකථන සහ අන්තර්ජාල සන්නිවේදනය",
    "title": "A2 · Lesson 27 · Phone and internet communication",
    "objective": "Explain common phone and internet problems",
    "vocabulary": [
      {
        "word": "call",
        "reading": "කෝල්",
        "meaning": "දුරකථන ඇමතුම",
        "example": "My phone isn't working properly.",
        "exampleReading": "මයි ෆෝන් ඉසන්ට් වර්කින් ප්‍රොපර්ලි.",
        "translation": "මගේ දුරකථනය හොඳින් ක්‍රියා කරන්නේ නැහැ."
      },
      {
        "word": "message",
        "reading": "මෙසිජ්",
        "meaning": "පණිවිඩය",
        "example": "I don't have enough signal.",
        "exampleReading": "අයි ඩෝන්ට් හැව් ඉනෆ් සිග්නල්.",
        "translation": "ඇමතුම"
      },
      {
        "word": "network",
        "reading": "නෙට්වර්ක්",
        "meaning": "ජාලය",
        "example": "Could you check my data plan?",
        "exampleReading": "කුඩ් යූ චෙක් මයි ඩේටා ප්ලෑන්?",
        "translation": "පණිවිඩය"
      },
      {
        "word": "signal",
        "reading": "සිග්නල්",
        "meaning": "සංඥාව",
        "example": "I don't have enough signal.",
        "exampleReading": "අයි ඩෝන්ට් හැව් ඉනෆ් සිග්නල්.",
        "translation": "ඇමතුම"
      },
      {
        "word": "charger",
        "reading": "චාර්ජර්",
        "meaning": "චාජරය",
        "example": "I don't have enough signal.",
        "exampleReading": "අයි ඩෝන්ට් හැව් ඉනෆ් සිග්නල්.",
        "translation": "ඇමතුම"
      },
      {
        "word": "battery",
        "reading": "බැටරි",
        "meaning": "බැටරිය",
        "example": "Could you check my data plan?",
        "exampleReading": "කුඩ් යූ චෙක් මයි ඩේටා ප්ලෑන්?",
        "translation": "පණිවිඩය"
      },
      {
        "word": "data plan",
        "reading": "ඩේටා ප්ලෑන්",
        "meaning": "අන්තර්ජාල පැකේජය",
        "example": "Could you check my data plan?",
        "exampleReading": "කුඩ් යූ චෙක් මයි ඩේටා ප්ලෑන්?",
        "translation": "පණිවිඩය"
      },
      {
        "word": "password",
        "reading": "පාස්වර්ඩ්",
        "meaning": "මුරපදය",
        "example": "I don't have enough signal.",
        "exampleReading": "අයි ඩෝන්ට් හැව් ඉනෆ් සිග්නල්.",
        "translation": "ඇමතුම"
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use “It isn't working” to report a problem. Ask for help politely with “Could you check...?”",
    "grammarTerms": [
      {
        "text": "My phone isn't working properly.",
        "reading": "මයි ෆෝන් ඉසන්ට් වර්කින් ප්‍රොපර්ලි.",
        "meaning": "මගේ දුරකථනය හොඳින් ක්‍රියා කරන්නේ නැහැ."
      }
    ],
    "examples": [
      {
        "text": "My phone isn't working properly.",
        "reading": "මයි ෆෝන් ඉසන්ට් වර්කින් ප්‍රොපර්ලි.",
        "meaning": "මගේ දුරකථනය හොඳින් ක්‍රියා කරන්නේ නැහැ."
      },
      {
        "text": "I don't have enough signal.",
        "reading": "අයි ඩෝන්ට් හැව් ඉනෆ් සිග්නල්.",
        "meaning": "ඇමතුම"
      },
      {
        "text": "Could you check my data plan?",
        "reading": "කුඩ් යූ චෙක් මයි ඩේටා ප්ලෑන්?",
        "meaning": "පණිවිඩය"
      }
    ],
    "dialogue": [
      {
        "text": "I can't send a message.",
        "reading": "අයි කාන්ට් සෙන්ඩ් අ මෙසිජ්.",
        "meaning": "මගේ දුරකථනය හොඳින් ක්‍රියා කරන්නේ නැහැ."
      },
      {
        "text": "Do you have internet access?",
        "reading": "ඩූ යූ හැව් ඉන්ටර්නෙට් ඇක්සස්?",
        "meaning": "මගේ දුරකථනය හොඳින් ක්‍රියා කරන්නේ නැහැ."
      },
      {
        "text": "Yes, but the signal is weak.",
        "reading": "යෙස්, බට් දි සිග්නල් ඉස් වීක්.",
        "meaning": "මගේ දුරකථනය හොඳින් ක්‍රියා කරන්නේ නැහැ."
      },
      {
        "text": "I'll try again later.",
        "reading": "අයිල් ට්‍රයි අගේන් ලේටර්.",
        "meaning": "මගේ දුරකථනය හොඳින් ක්‍රියා කරන්නේ නැහැ."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “My phone isn't working properly.”",
      "audio": "My phone isn't working properly.",
      "reading": "මයි ෆෝන් ඉසන්ට් වර්කින් ප්‍රොපර්ලි.",
      "options": [
        "මගේ දුරකථනය හොඳින් ක්‍රියා කරන්නේ නැහැ.",
        "වෙනත් අර්ථයක්",
        "අදාළ නොවන අර්ථයක්"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “ඇමතුම”.",
        "options": [
          "call",
          "message",
          "network"
        ],
        "answer": 0,
        "explanation": "call = ඇමතුම"
      },
      {
        "prompt": "Choose the word meaning “සංඥාව”.",
        "options": [
          "network",
          "signal",
          "charger"
        ],
        "answer": 1,
        "explanation": "signal = සංඥාව"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "My phone isn't working properly.",
          "I don't have enough signal.",
          "Could you check my data plan?"
        ],
        "answer": 0,
        "explanation": "මගේ දුරකථනය හොඳින් ක්‍රියා කරන්නේ නැහැ."
      },
      {
        "prompt": "Choose the final line of the dialogue.",
        "options": [
          "I can't send a message.",
          "I'll try again later.",
          "Do you have internet access?"
        ],
        "answer": 1,
        "explanation": "මගේ දුරකථනය හොඳින් ක්‍රියා කරන්නේ නැහැ."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l28",
    "unit": "උත්සව සහ ආරාධනා",
    "title": "A2 · Lesson 28 · Celebrations and invitations",
    "objective": "Invite people and respond to invitations",
    "vocabulary": [
      {
        "word": "celebration",
        "reading": "සෙලිබ්‍රේෂන්",
        "meaning": "උත්සවය",
        "example": "I'd like to invite you to my birthday.",
        "exampleReading": "අයිඩ් ලයික් ටු ඉන්වයිට් යූ ටු මයි බර්ත්ඩේ.",
        "translation": "ආරාධනා කළාට ස්තුතියි!"
      },
      {
        "word": "birthday",
        "reading": "බර්ත්ඩේ",
        "meaning": "උපන්දිනය",
        "example": "I'd like to invite you to my birthday.",
        "exampleReading": "අයිඩ් ලයික් ටු ඉන්වයිට් යූ ටු මයි බර්ත්ඩේ.",
        "translation": "ආරාධනා කළාට ස්තුතියි!"
      },
      {
        "word": "invitation",
        "reading": "ඉන්විටේෂන්",
        "meaning": "ආරාධනා පත්‍රය",
        "example": "Unfortunately, I can't make it that day.",
        "exampleReading": "අන්ෆෝචුනට්ලි, අයි කාන්ට් මේක් ඉට් දැට් ඩේ.",
        "translation": "උපන්දිනය"
      },
      {
        "word": "guest",
        "reading": "ගෙස්ට්",
        "meaning": "අමුත්තා",
        "example": "I'd like to invite you to my birthday.",
        "exampleReading": "අයිඩ් ලයික් ටු ඉන්වයිට් යූ ටු මයි බර්ත්ඩේ.",
        "translation": "ආරාධනා කළාට ස්තුතියි!"
      },
      {
        "word": "present",
        "reading": "ප්‍රෙසන්ට්",
        "meaning": "තෑග්ග",
        "example": "Thanks, I'd love to come.",
        "exampleReading": "තෑන්ක්ස්, අයිඩ් ලව් ටු කම්.",
        "translation": "උත්සවය"
      },
      {
        "word": "celebrate",
        "reading": "සෙලිබ්‍රේට්",
        "meaning": "සමරනවා",
        "example": "Unfortunately, I can't make it that day.",
        "exampleReading": "අන්ෆෝචුනට්ලි, අයි කාන්ට් මේක් ඉට් දැට් ඩේ.",
        "translation": "උපන්දිනය"
      },
      {
        "word": "accept",
        "reading": "ඇක්සෙප්ට්",
        "meaning": "පිළිගන්නවා",
        "example": "I'd like to invite you to my birthday.",
        "exampleReading": "අයිඩ් ලයික් ටු ඉන්වයිට් යූ ටු මයි බර්ත්ඩේ.",
        "translation": "ආරාධනා කළාට ස්තුතියි!"
      },
      {
        "word": "decline",
        "reading": "ඩික്ലයින්",
        "meaning": "ප්‍රතික්ෂේප කරනවා",
        "example": "Thanks, I'd love to come.",
        "exampleReading": "තෑන්ක්ස්, අයිඩ් ලව් ටු කම්.",
        "translation": "උත්සවය"
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Invite someone with “Would you like to come...?” Accept with “I'd love to come” and decline politely with “I'm afraid I can't.”",
    "grammarTerms": [
      {
        "text": "I'd like to invite you to my birthday.",
        "reading": "අයිඩ් ලයික් ටු ඉන්වයිට් යූ ටු මයි බර්ත්ඩේ.",
        "meaning": "ආරාධනා කළාට ස්තුතියි!"
      }
    ],
    "examples": [
      {
        "text": "I'd like to invite you to my birthday.",
        "reading": "අයිඩ් ලයික් ටු ඉන්වයිට් යූ ටු මයි බර්ත්ඩේ.",
        "meaning": "ආරාධනා කළාට ස්තුතියි!"
      },
      {
        "text": "Thanks, I'd love to come.",
        "reading": "තෑන්ක්ස්, අයිඩ් ලව් ටු කම්.",
        "meaning": "උත්සවය"
      },
      {
        "text": "Unfortunately, I can't make it that day.",
        "reading": "අන්ෆෝචුනට්ලි, අයි කාන්ට් මේක් ඉට් දැට් ඩේ.",
        "meaning": "උපන්දිනය"
      }
    ],
    "dialogue": [
      {
        "text": "I'm having a small party on Saturday.",
        "reading": "අයිම් හැවිං අ ස්මෝල් පාටි ඔන් සැටර්ඩේ.",
        "meaning": "ආරාධනා කළාට ස්තුතියි!"
      },
      {
        "text": "Thanks for inviting me!",
        "reading": "තෑන්ක්ස් ෆෝ ඉන්වයිටිං මී!",
        "meaning": "ආරාධනා කළාට ස්තුතියි!"
      },
      {
        "text": "What time does it start?",
        "reading": "වොට් ටයිම් ඩස් ඉට් ස්ටාට්?",
        "meaning": "ආරාධනා කළාට ස්තුතියි!"
      },
      {
        "text": "It starts at six.",
        "reading": "ඉට් ස්ටාට්ස් ඇට් සික්ස්.",
        "meaning": "ආරාධනා කළාට ස්තුතියි!"
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “Thanks, I'd love to come.”",
      "audio": "Thanks, I'd love to come.",
      "reading": "තෑන්ක්ස්, අයිඩ් ලව් ටු කම්.",
      "options": [
        "ආරාධනා කළාට ස්තුතියි!",
        "වෙනත් අර්ථයක්",
        "අදාළ නොවන අර්ථයක්"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “උත්සවය”.",
        "options": [
          "celebration",
          "birthday",
          "invitation"
        ],
        "answer": 0,
        "explanation": "celebration = උත්සවය"
      },
      {
        "prompt": "Choose the word meaning “අමුත්තා”.",
        "options": [
          "invitation",
          "guest",
          "present"
        ],
        "answer": 1,
        "explanation": "guest = අමුත්තා"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "I'd like to invite you to my birthday.",
          "Thanks, I'd love to come.",
          "Unfortunately, I can't make it that day."
        ],
        "answer": 0,
        "explanation": "ආරාධනා කළාට ස්තුතියි!"
      },
      {
        "prompt": "Choose the final line of the dialogue.",
        "options": [
          "I'm having a small party on Saturday.",
          "It starts at six.",
          "Thanks for inviting me!"
        ],
        "answer": 1,
        "explanation": "ආරාධනා කළාට ස්තුතියි!"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l29",
    "unit": "පරිසරය සහ දෛනික පුරුදු",
    "title": "A2 · Lesson 29 · The environment and daily habits",
    "objective": "Talk about recycling and environmentally friendly habits",
    "vocabulary": [
      {
        "word": "environment",
        "reading": "එන්වයරන්මන්ට්",
        "meaning": "පරිසරය",
        "example": "We should recycle paper.",
        "exampleReading": "වී ෂුඩ් රීසයිකල් පේපර්.",
        "translation": "අපි කඩදාසි ප්‍රතිචක්‍රීකරණය කළ යුතුයි."
      },
      {
        "word": "waste",
        "reading": "වේස්ට්",
        "meaning": "අපද්‍රව්‍ය",
        "example": "I don't use plastic bags.",
        "exampleReading": "අයි ඩෝන්ට් යූස් ප්ලාස්ටික් බෑග්ස්.",
        "translation": "පරිසරය"
      },
      {
        "word": "recycling",
        "reading": "රීසයික්ලින්",
        "meaning": "ප්‍රතිචක්‍රීකරණය",
        "example": "It's important to protect nature.",
        "exampleReading": "ඉට්ස් ඉම්පෝටන්ට් ටු ප්‍රොටෙක්ට් නේචර්.",
        "translation": "අපද්‍රව්‍ය"
      },
      {
        "word": "plastic",
        "reading": "ප්ලාස්ටික්",
        "meaning": "ප්ලාස්ටික්",
        "example": "I don't use plastic bags.",
        "exampleReading": "අයි ඩෝන්ට් යූස් ප්ලාස්ටික් බෑග්ස්.",
        "translation": "පරිසරය"
      },
      {
        "word": "paper",
        "reading": "පේපර්",
        "meaning": "කඩදාසි",
        "example": "We should recycle paper.",
        "exampleReading": "වී ෂුඩ් රීසයිකල් පේපර්.",
        "translation": "අපි කඩදාසි ප්‍රතිචක්‍රීකරණය කළ යුතුයි."
      },
      {
        "word": "save",
        "reading": "සේව්",
        "meaning": "ඉතිරි කිරීම",
        "example": "It's important to protect nature.",
        "exampleReading": "ඉට්ස් ඉම්පෝටන්ට් ටු ප්‍රොටෙක්ට් නේචර්.",
        "translation": "අපද්‍රව්‍ය"
      },
      {
        "word": "clean",
        "reading": "ක්ලීන්",
        "meaning": "පිරිසිදු",
        "example": "We should recycle paper.",
        "exampleReading": "වී ෂුඩ් රීසයිකල් පේපර්.",
        "translation": "අපි කඩදාසි ප්‍රතිචක්‍රීකරණය කළ යුතුයි."
      },
      {
        "word": "pollution",
        "reading": "පොලූෂන්",
        "meaning": "දූෂණය",
        "example": "I don't use plastic bags.",
        "exampleReading": "අයි ඩෝන්ට් යූස් ප්ලාස්ටික් බෑග්ස්.",
        "translation": "පරිසරය"
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use “We should...” to make a suggestion. Use “We shouldn't...” for something people should avoid.",
    "grammarTerms": [
      {
        "text": "We should recycle paper.",
        "reading": "වී ෂුඩ් රීසයිකල් පේපර්.",
        "meaning": "අපි කඩදාසි ප්‍රතිචක්‍රීකරණය කළ යුතුයි."
      }
    ],
    "examples": [
      {
        "text": "We should recycle paper.",
        "reading": "වී ෂුඩ් රීසයිකල් පේපර්.",
        "meaning": "අපි කඩදාසි ප්‍රතිචක්‍රීකරණය කළ යුතුයි."
      },
      {
        "text": "I don't use plastic bags.",
        "reading": "අයි ඩෝන්ට් යූස් ප්ලාස්ටික් බෑග්ස්.",
        "meaning": "පරිසරය"
      },
      {
        "text": "It's important to protect nature.",
        "reading": "ඉට්ස් ඉම්පෝටන්ට් ටු ප්‍රොටෙක්ට් නේචර්.",
        "meaning": "අපද්‍රව්‍ය"
      }
    ],
    "dialogue": [
      {
        "text": "We separate paper and plastic.",
        "reading": "වී සෙපරේට් පේපර් ඇන්ඩ් ප්ලාස්ටික්.",
        "meaning": "අපි කඩදාසි ප්‍රතිචක්‍රීකරණය කළ යුතුයි."
      },
      {
        "text": "That's good for the environment.",
        "reading": "දැට්ස් ගුඩ් ෆෝ දි එන්වයරන්මන්ට්.",
        "meaning": "අපි කඩදාසි ප්‍රතිචක්‍රීකරණය කළ යුතුයි."
      },
      {
        "text": "I'm trying to use less plastic.",
        "reading": "අයිම් ට්‍රයිං ටු යූස් ලෙස් ප්ලාස්ටික්.",
        "meaning": "අපි කඩදාසි ප්‍රතිචක්‍රීකරණය කළ යුතුයි."
      },
      {
        "text": "Me too.",
        "reading": "මී ටූ.",
        "meaning": "අපි කඩදාසි ප්‍රතිචක්‍රීකරණය කළ යුතුයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “We should recycle paper.”",
      "audio": "We should recycle paper.",
      "reading": "වී ෂුඩ් රීසයිකල් පේපර්.",
      "options": [
        "අපි කඩදාසි ප්‍රතිචක්‍රීකරණය කළ යුතුයි.",
        "වෙනත් අර්ථයක්",
        "අදාළ නොවන අර්ථයක්"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “පරිසරය”.",
        "options": [
          "environment",
          "waste",
          "recycling"
        ],
        "answer": 0,
        "explanation": "environment = පරිසරය"
      },
      {
        "prompt": "Choose the word meaning “ප්ලාස්ටික්”.",
        "options": [
          "recycling",
          "plastic",
          "paper"
        ],
        "answer": 1,
        "explanation": "plastic = ප්ලාස්ටික්"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "We should recycle paper.",
          "I don't use plastic bags.",
          "It's important to protect nature."
        ],
        "answer": 0,
        "explanation": "අපි කඩදාසි ප්‍රතිචක්‍රීකරණය කළ යුතුයි."
      },
      {
        "prompt": "Choose the final line of the dialogue.",
        "options": [
          "We separate paper and plastic.",
          "Me too.",
          "That's good for the environment."
        ],
        "answer": 1,
        "explanation": "අපි කඩදාසි ප්‍රතිචක්‍රීකරණය කළ යුතුයි."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l30",
    "unit": "විනෝදාංශ සහ නිදහස් කාලය",
    "title": "A2 · Lesson 30 · Hobbies and free time",
    "objective": "Describe hobbies and free-time activities",
    "vocabulary": [
      {
        "word": "hobby",
        "reading": "හොබි",
        "meaning": "විනෝදාංශය",
        "example": "I read books in my free time.",
        "exampleReading": "අයි රීඩ් බුක්ස් ඉන් මයි ෆ්‍රී ටයිම්.",
        "translation": "මගේ නිදහස් කාලයේ මම පොත් කියවනවා."
      },
      {
        "word": "walk",
        "reading": "වෝක්",
        "meaning": "ඇවිදීම",
        "example": "I often go for a walk at weekends.",
        "exampleReading": "අයි ඔෆන් ගෝ ෆෝ අ වෝක් ඇට් වීකෙන්ඩ්ස්.",
        "translation": "ඇවිදීම"
      },
      {
        "word": "membership",
        "reading": "මෙම්බර්ෂිප්",
        "meaning": "සාමාජිකත්වය",
        "example": "I often go for a walk at weekends.",
        "exampleReading": "අයි ඔෆන් ගෝ ෆෝ අ වෝක් ඇට් වීකෙන්ඩ්ස්.",
        "translation": "ඇවිදීම"
      },
      {
        "word": "gym",
        "reading": "ජිම්",
        "meaning": "ව්‍යායාම ශාලාව",
        "example": "I enjoy going to the gym.",
        "exampleReading": "අයි එන්ජෝයි ගෝයිං ටු දි ජිම්.",
        "translation": "විනෝදාංශය"
      },
      {
        "word": "training",
        "reading": "ට්‍රේනින්",
        "meaning": "පුහුණුව",
        "example": "I enjoy going to the gym.",
        "exampleReading": "අයි එන්ජෝයි ගෝයිං ටු දි ජිම්.",
        "translation": "විනෝදාංශය"
      },
      {
        "word": "book",
        "reading": "බුක්",
        "meaning": "පොත",
        "example": "I read books in my free time.",
        "exampleReading": "අයි රීඩ් බුක්ස් ඉන් මයි ෆ්‍රී ටයිම්.",
        "translation": "මගේ නිදහස් කාලයේ මම පොත් කියවනවා."
      },
      {
        "word": "play an instrument",
        "reading": "ප්ලේ ඇන් ඉන්ස්ට්‍රුමන්ට්",
        "meaning": "සංගීත භාණ්ඩයක් වාදනය කිරීම",
        "example": "I read books in my free time.",
        "exampleReading": "අයි රීඩ් බුක්ස් ඉන් මයි ෆ්‍රී ටයිම්.",
        "translation": "මගේ නිදහස් කාලයේ මම පොත් කියවනවා."
      },
      {
        "word": "free time",
        "reading": "ෆ්‍රී ටයිම්",
        "meaning": "නිදහස් කාලය",
        "example": "I read books in my free time.",
        "exampleReading": "අයි රීඩ් බුක්ස් ඉන් මයි ෆ්‍රී ටයිම්.",
        "translation": "මගේ නිදහස් කාලයේ මම පොත් කියවනවා."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use “I enjoy...” or “I like...” to describe interests. Follow these expressions with a noun or an -ing verb.",
    "grammarTerms": [
      {
        "text": "I read books in my free time.",
        "reading": "අයි රීඩ් බුක්ස් ඉන් මයි ෆ්‍රී ටයිම්.",
        "meaning": "මගේ නිදහස් කාලයේ මම පොත් කියවනවා."
      }
    ],
    "examples": [
      {
        "text": "I read books in my free time.",
        "reading": "අයි රීඩ් බුක්ස් ඉන් මයි ෆ්‍රී ටයිම්.",
        "meaning": "මගේ නිදහස් කාලයේ මම පොත් කියවනවා."
      },
      {
        "text": "I enjoy going to the gym.",
        "reading": "අයි එන්ජෝයි ගෝයිං ටු දි ජිම්.",
        "meaning": "විනෝදාංශය"
      },
      {
        "text": "I often go for a walk at weekends.",
        "reading": "අයි ඔෆන් ගෝ ෆෝ අ වෝක් ඇට් වීකෙන්ඩ්ස්.",
        "meaning": "ඇවිදීම"
      }
    ],
    "dialogue": [
      {
        "text": "What do you do in your free time?",
        "reading": "වොට් ඩූ යූ ඩූ ඉන් යෝර් ෆ්‍රී ටයිම්?",
        "meaning": "මගේ නිදහස් කාලයේ මම පොත් කියවනවා."
      },
      {
        "text": "I usually read or listen to music.",
        "reading": "අයි යූෂුවලි රීඩ් ඕර් ලිසන් ටු මියුසික්.",
        "meaning": "මගේ නිදහස් කාලයේ මම පොත් කියවනවා."
      },
      {
        "text": "Are you interested in sports?",
        "reading": "ආර් යූ ඉන්ට්‍රස්ටඩ් ඉන් ස්පෝර්ට්ස්?",
        "meaning": "මගේ නිදහස් කාලයේ මම පොත් කියවනවා."
      },
      {
        "text": "Yes, I train twice a week.",
        "reading": "යෙස්, අයි ට්‍රේන් ට්වයිස් අ වීක්.",
        "meaning": "මගේ නිදහස් කාලයේ මම පොත් කියවනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “I read books in my free time.”",
      "audio": "I read books in my free time.",
      "reading": "අයි රීඩ් බුක්ස් ඉන් මයි ෆ්‍රී ටයිම්.",
      "options": [
        "මගේ නිදහස් කාලයේ මම පොත් කියවනවා.",
        "වෙනත් අර්ථයක්",
        "අදාළ නොවන අර්ථයක්"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “විනෝදාංශය”.",
        "options": [
          "hobby",
          "walk",
          "membership"
        ],
        "answer": 0,
        "explanation": "hobby = විනෝදාංශය"
      },
      {
        "prompt": "Choose the word meaning “ව්‍යායාම ශාලාව”.",
        "options": [
          "membership",
          "gym",
          "training"
        ],
        "answer": 1,
        "explanation": "gym = ව්‍යායාම ශාලාව"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "I read books in my free time.",
          "I enjoy going to the gym.",
          "I often go for a walk at weekends."
        ],
        "answer": 0,
        "explanation": "මගේ නිදහස් කාලයේ මම පොත් කියවනවා."
      },
      {
        "prompt": "Choose the final line of the dialogue.",
        "options": [
          "What do you do in your free time?",
          "Yes, I train twice a week.",
          "I usually read or listen to music."
        ],
        "answer": 1,
        "explanation": "මගේ නිදහස් කාලයේ මම පොත් කියවනවා."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l31",
    "unit": "බැංකු සේවා සහ ගෙවීම්",
    "title": "A2 · Lesson 31 · Banking services and payments",
    "objective": "Discuss bank accounts, cards and payments",
    "vocabulary": [
      {
        "word": "account",
        "reading": "අකවුන්ට්",
        "meaning": "ගිණුම / බිල",
        "example": "I'd like to open an account.",
        "exampleReading": "අයිඩ් ලයික් ටු ඕපන් ඇන් අකවුන්ට්.",
        "translation": "මට ගිණුමක් විවෘත කරන්න ඕනේ."
      },
      {
        "word": "cash machine",
        "reading": "කෑෂ් මෂීන්",
        "meaning": "ATM යන්ත්‍රය",
        "example": "Can I pay by card?",
        "exampleReading": "කැන් අයි පේ බයි කාඩ්?",
        "translation": "මට කාඩ්පතෙන් ගෙවන්න පුළුවන්ද?"
      },
      {
        "word": "card",
        "reading": "කාඩ්",
        "meaning": "කාඩ්පත",
        "example": "Can I pay by card?",
        "exampleReading": "කැන් අයි පේ බයි කාඩ්?",
        "translation": "මට කාඩ්පතෙන් ගෙවන්න පුළුවන්ද?"
      },
      {
        "word": "cash",
        "reading": "කෑෂ්",
        "meaning": "මුදල් නෝට්ටු",
        "example": "I'd like to open an account.",
        "exampleReading": "අයිඩ් ලයික් ටු ඕපන් ඇන් අකවුන්ට්.",
        "translation": "මට ගිණුමක් විවෘත කරන්න ඕනේ."
      },
      {
        "word": "deposit",
        "reading": "ඩිපොසිට්",
        "meaning": "මුදල් තැන්පත් කිරීම",
        "example": "Can I pay by card?",
        "exampleReading": "කැන් අයි පේ බයි කාඩ්?",
        "translation": "මට කාඩ්පතෙන් ගෙවන්න පුළුවන්ද?"
      },
      {
        "word": "withdrawal",
        "reading": "විත්ඩ්‍රෝවල්",
        "meaning": "මුදල් ලබාගැනීම",
        "example": "How much is the fee?",
        "exampleReading": "හව් මච් ඉස් දි ෆී?",
        "translation": "සේවා ගාස්තුව කීයද?"
      },
      {
        "word": "fee",
        "reading": "ෆී",
        "meaning": "සේවා ගාස්තුව",
        "example": "How much is the fee?",
        "exampleReading": "හව් මච් ඉස් දි ෆී?",
        "translation": "සේවා ගාස්තුව කීයද?"
      },
      {
        "word": "balance",
        "reading": "බැලන්ස්",
        "meaning": "ශේෂය",
        "example": "Can I pay by card?",
        "exampleReading": "කැන් අයි පේ බයි කාඩ්?",
        "translation": "මට කාඩ්පතෙන් ගෙවන්න පුළුවන්ද?"
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use “I'd like...” for polite requests and “Could I...?” to ask for permission or help.",
    "grammarTerms": [
      {
        "text": "I'd like to open an account.",
        "reading": "අයිඩ් ලයික් ටු ඕපන් ඇන් අකවුන්ට්.",
        "meaning": "මට ගිණුමක් විවෘත කරන්න ඕනේ."
      }
    ],
    "examples": [
      {
        "text": "I'd like to open an account.",
        "reading": "අයිඩ් ලයික් ටු ඕපන් ඇන් අකවුන්ට්.",
        "meaning": "මට ගිණුමක් විවෘත කරන්න ඕනේ."
      },
      {
        "text": "Can I pay by card?",
        "reading": "කැන් අයි පේ බයි කාඩ්?",
        "meaning": "මට කාඩ්පතෙන් ගෙවන්න පුළුවන්ද?"
      },
      {
        "text": "How much is the fee?",
        "reading": "හව් මච් ඉස් දි ෆී?",
        "meaning": "සේවා ගාස්තුව කීයද?"
      }
    ],
    "dialogue": [
      {
        "text": "Good morning. I'd like to open an account.",
        "reading": "ගුඩ් මෝර්නිං. අයිඩ් ලයික් ටු ඕපන් ඇන් අකවුන්ට්.",
        "meaning": "සුබ උදෑසනක්. මට ගිණුමක් විවෘත කරන්න ඕනේ."
      },
      {
        "text": "Do you have your ID?",
        "reading": "ඩූ යූ හැව් යෝර් අයිඩී?",
        "meaning": "ඔබ ළඟ හැඳුනුම්පත තියෙනවාද?"
      },
      {
        "text": "Yes, here it is.",
        "reading": "යෙස්, හියර් ඉට් ඉස්.",
        "meaning": "ඔව්, මෙන්න."
      },
      {
        "text": "Thank you. Here is the form.",
        "reading": "තෑන්ක් යූ. හියර් ඉස් දි ෆෝර්ම්.",
        "meaning": "ස්තුතියි. මෙන්න පෝරමය."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “I'd like to open an account.”",
      "audio": "I'd like to open an account.",
      "reading": "අයිඩ් ලයික් ටු ඕපන් ඇන් අකවුන්ට්.",
      "options": [
        "මට ගිණුමක් විවෘත කරන්න ඕනේ.",
        "ATM යන්ත්‍රය",
        "කාඩ්පත"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “ගිණුම”.",
        "options": [
          "account",
          "cash machine",
          "card"
        ],
        "answer": 0,
        "explanation": "account = ගිණුම"
      },
      {
        "prompt": "Choose the word meaning “ATM යන්ත්‍රය”.",
        "options": [
          "account",
          "cash machine",
          "card"
        ],
        "answer": 1,
        "explanation": "cash machine = ATM යන්ත්‍රය"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "I'd like to open an account.",
          "Can I pay by card?",
          "How much is the fee?"
        ],
        "answer": 0,
        "explanation": "මට ගිණුමක් විවෘත කරන්න ඕනේ."
      },
      {
        "prompt": "Choose the final line of the dialogue.",
        "options": [
          "Good morning. I'd like to open an account.",
          "Thank you. Here is the form.",
          "Yes, here it is."
        ],
        "answer": 1,
        "explanation": "ස්තුතියි. මෙන්න පෝරමය."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l32",
    "unit": "තැපැල් සේවා සහ පාර්සල්",
    "title": "A2 · Lesson 32 · Postal services and parcels",
    "objective": "Ask about sending and receiving letters and parcels",
    "vocabulary": [
      {
        "word": "post office",
        "reading": "පෝස්ට් ඔෆිස්",
        "meaning": "තැපැල් කාර්යාලය",
        "example": "I'd like to send a parcel.",
        "exampleReading": "අයිඩ් ලයික් ටු සෙන්ඩ් අ පාසල්.",
        "translation": "මට පාර්සලයක් යවන්න ඕනේ."
      },
      {
        "word": "parcel",
        "reading": "පාසල්",
        "meaning": "පාර්සලය",
        "example": "I'd like to send a parcel.",
        "exampleReading": "අයිඩ් ලයික් ටු සෙන්ඩ් අ පාසල්.",
        "translation": "මට පාර්සලයක් යවන්න ඕනේ."
      },
      {
        "word": "letter",
        "reading": "ලෙටර්",
        "meaning": "ලිපිය",
        "example": "This is my address.",
        "exampleReading": "දිස් ඉස් මයි ඇඩ්‍රස්.",
        "translation": "මේ මගේ ලිපිනයයි."
      },
      {
        "word": "address",
        "reading": "ඇඩ්‍රස්",
        "meaning": "ලිපිනය",
        "example": "This is my address.",
        "exampleReading": "දිස් ඉස් මයි ඇඩ්‍රස්.",
        "translation": "මේ මගේ ලිපිනයයි."
      },
      {
        "word": "sender",
        "reading": "සෙන්ඩර්",
        "meaning": "යවන්නා",
        "example": "How long does delivery take?",
        "exampleReading": "හව් ලොං ඩස් ඩිලිවරි ටේක්?",
        "translation": "බෙදාහැරීමට කොපමණ කාලයක් යනවාද?"
      },
      {
        "word": "recipient",
        "reading": "රිසිපියන්ට්",
        "meaning": "ලබන්නා",
        "example": "This is my address.",
        "exampleReading": "දිස් ඉස් මයි ඇඩ්‍රස්.",
        "translation": "මේ මගේ ලිපිනයයි."
      },
      {
        "word": "stamp",
        "reading": "ස්ටැම්ප්",
        "meaning": "මුද්දරය",
        "example": "I'd like to send a parcel.",
        "exampleReading": "අයිඩ් ලයික් ටු සෙන්ඩ් අ පාසල්.",
        "translation": "මට පාර්සලයක් යවන්න ඕනේ."
      },
      {
        "word": "delivery",
        "reading": "ඩිලිවරි",
        "meaning": "බෙදාහැරීම",
        "example": "How long does delivery take?",
        "exampleReading": "හව් ලොං ඩස් ඩිලිවරි ටේක්?",
        "translation": "බෙදාහැරීමට කොපමණ කාලයක් යනවාද?"
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use “How long does it take?” to ask about duration and “I'd like to send...” for a service request.",
    "grammarTerms": [
      {
        "text": "I'd like to send a parcel.",
        "reading": "අයිඩ් ලයික් ටු සෙන්ඩ් අ පාසල්.",
        "meaning": "මට පාර්සලයක් යවන්න ඕනේ."
      }
    ],
    "examples": [
      {
        "text": "I'd like to send a parcel.",
        "reading": "අයිඩ් ලයික් ටු සෙන්ඩ් අ පාසල්.",
        "meaning": "මට පාර්සලයක් යවන්න ඕනේ."
      },
      {
        "text": "How long does delivery take?",
        "reading": "හව් ලොං ඩස් ඩිලිවරි ටේක්?",
        "meaning": "බෙදාහැරීමට කොපමණ කාලයක් යනවාද?"
      },
      {
        "text": "This is my address.",
        "reading": "දිස් ඉස් මයි ඇඩ්‍රස්.",
        "meaning": "මේ මගේ ලිපිනයයි."
      }
    ],
    "dialogue": [
      {
        "text": "Hello. I'd like to send a parcel.",
        "reading": "හෙලෝ. අයිඩ් ලයික් ටු සෙන්ඩ් අ පාසල්.",
        "meaning": "ආයුබෝවන්. මට පාර්සලයක් යවන්න ඕනේ."
      },
      {
        "text": "Where are you sending it?",
        "reading": "වෙයාර් ආර් යූ සෙන්ඩිං ඉට්?",
        "meaning": "ඔබ එය යවන්නේ කොහෙටද?"
      },
      {
        "text": "To Novi Sad.",
        "reading": "ටු නොවි සාද්.",
        "meaning": "නොවි සාද් නගරයට."
      },
      {
        "text": "Delivery takes two days.",
        "reading": "ඩිලිවරි ටේක්ස් ටූ ඩේස්.",
        "meaning": "බෙදාහැරීමට දවස් දෙකක් යනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “I'd like to send a parcel.”",
      "audio": "I'd like to send a parcel.",
      "reading": "අයිඩ් ලයික් ටු සෙන්ඩ් අ පාසල්.",
      "options": [
        "මට පාර්සලයක් යවන්න ඕනේ.",
        "පාර්සලය",
        "ලිපිය"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “තැපැල් කාර්යාලය”.",
        "options": [
          "post office",
          "parcel",
          "letter"
        ],
        "answer": 0,
        "explanation": "post office = තැපැල් කාර්යාලය"
      },
      {
        "prompt": "Choose the word meaning “පාර්සලය”.",
        "options": [
          "post office",
          "parcel",
          "letter"
        ],
        "answer": 1,
        "explanation": "parcel = පාර්සලය"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "I'd like to send a parcel.",
          "How long does delivery take?",
          "This is my address."
        ],
        "answer": 0,
        "explanation": "මට පාර්සලයක් යවන්න ඕනේ."
      },
      {
        "prompt": "Choose the final line of the dialogue.",
        "options": [
          "Hello. I'd like to send a parcel.",
          "Delivery takes two days.",
          "To Novi Sad."
        ],
        "answer": 1,
        "explanation": "බෙදාහැරීමට දවස් දෙකක් යනවා."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l33",
    "unit": "පොදු ප්‍රවාහනයේ ගැටලු",
    "title": "A2 · Lesson 33 · Public transport problems",
    "objective": "Talk about delays, cancellations and alternative routes",
    "vocabulary": [
      {
        "word": "delay",
        "reading": "ඩිලේ",
        "meaning": "ප්‍රමාදය",
        "example": "The bus is twenty minutes late.",
        "exampleReading": "දි බස් ඉස් ට්වෙන්ටි මිනිට්ස් ලේට්.",
        "translation": "බස් රථය විනාඩි විස්සක් ප්‍රමාදයි."
      },
      {
        "word": "cancelled",
        "reading": "කැන්සල්ඩ්",
        "meaning": "අවලංගු කළා",
        "example": "The train has been cancelled.",
        "exampleReading": "දි ට්‍රේන් හැස් බීන් කැන්සල්ඩ්.",
        "translation": "දුම්රිය අවලංගු කරලා."
      },
      {
        "word": "departure",
        "reading": "ඩිපාර්චර්",
        "meaning": "පිටත්වීම",
        "example": "When is the next departure?",
        "exampleReading": "වෙන් ඉස් දි නෙක්ස්ට් ඩිපාර්චර්?",
        "translation": "ඊළඟ පිටත්වීම කවදාද?"
      },
      {
        "word": "arrival",
        "reading": "අරයිවල්",
        "meaning": "පැමිණීම",
        "example": "The bus is twenty minutes late.",
        "exampleReading": "දි බස් ඉස් ට්වෙන්ටි මිනිට්ස් ලේට්.",
        "translation": "බස් රථය විනාඩි විස්සක් ප්‍රමාදයි."
      },
      {
        "word": "platform",
        "reading": "ප්ලැට්ෆෝම්",
        "meaning": "වේදිකාව",
        "example": "The train has been cancelled.",
        "exampleReading": "දි ට්‍රේන් හැස් බීන් කැන්සල්ඩ්.",
        "translation": "දුම්රිය අවලංගු කරලා."
      },
      {
        "word": "transfer",
        "reading": "ට්‍රාන්ස්ෆර්",
        "meaning": "වාහන මාරු කිරීම",
        "example": "When is the next departure?",
        "exampleReading": "වෙන් ඉස් දි නෙක්ස්ට් ඩිපාර්චර්?",
        "translation": "ඊළඟ පිටත්වීම කවදාද?"
      },
      {
        "word": "traffic",
        "reading": "ට්‍රැෆික්",
        "meaning": "තදබදය",
        "example": "The bus is twenty minutes late.",
        "exampleReading": "දි බස් ඉස් ට්වෙන්ටි මිනිට්ස් ලේට්.",
        "translation": "බස් රථය විනාඩි විස්සක් ප්‍රමාදයි."
      },
      {
        "word": "replacement",
        "reading": "රිප්ලේස්මන්ට්",
        "meaning": "විකල්පය / ආදේශය",
        "example": "The train has been cancelled.",
        "exampleReading": "දි ට්‍රේන් හැස් බීන් කැන්සල්ඩ්.",
        "translation": "දුම්රිය අවලංගු කරලා."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use the present continuous or simple present for current service updates; use “because of” to explain a reason.",
    "grammarTerms": [
      {
        "text": "The bus is twenty minutes late.",
        "reading": "දි බස් ඉස් ට්වෙන්ටි මිනිට්ස් ලේට්.",
        "meaning": "බස් රථය විනාඩි විස්සක් ප්‍රමාදයි."
      }
    ],
    "examples": [
      {
        "text": "The bus is twenty minutes late.",
        "reading": "දි බස් ඉස් ට්වෙන්ටි මිනිට්ස් ලේට්.",
        "meaning": "බස් රථය විනාඩි විස්සක් ප්‍රමාදයි."
      },
      {
        "text": "The train has been cancelled.",
        "reading": "දි ට්‍රේන් හැස් බීන් කැන්සල්ඩ්.",
        "meaning": "දුම්රිය අවලංගු කරලා."
      },
      {
        "text": "When is the next departure?",
        "reading": "වෙන් ඉස් දි නෙක්ස්ට් ඩිපාර්චර්?",
        "meaning": "ඊළඟ පිටත්වීම කවදාද?"
      }
    ],
    "dialogue": [
      {
        "text": "Excuse me, is the bus delayed?",
        "reading": "එක්ස්කියුස් මී, ඉස් දි බස් ඩිලේඩ්?",
        "meaning": "සමාවන්න, බස් රථය ප්‍රමාදද?"
      },
      {
        "text": "Yes, it's twenty minutes late.",
        "reading": "යෙස්, ඉට්ස් ට්වෙන්ටි මිනිට්ස් ලේට්.",
        "meaning": "ඔව්, විනාඩි විස්සක් ප්‍රමාදයි."
      },
      {
        "text": "Is there another bus?",
        "reading": "ඉස් දෙයාර් අනදර් බස්?",
        "meaning": "වෙනත් බස් රථයක් තියෙනවාද?"
      },
      {
        "text": "Yes, it leaves from platform three.",
        "reading": "යෙස්, ඉට් ලීව්ස් ෆ්‍රම් ප්ලැට්ෆෝම් ත්‍රී.",
        "meaning": "ඔව්, තුන්වන වේදිකාවෙන් පිටත් වෙනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “The bus is twenty minutes late.”",
      "audio": "The bus is twenty minutes late.",
      "reading": "දි බස් ඉස් ට්වෙන්ටි මිනිට්ස් ලේට්.",
      "options": [
        "බස් රථය විනාඩි විස්සක් ප්‍රමාදයි.",
        "අවලංගු කළා",
        "පිටත්වීම"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “ප්‍රමාදය”.",
        "options": [
          "delay",
          "cancelled",
          "departure"
        ],
        "answer": 0,
        "explanation": "delay = ප්‍රමාදය"
      },
      {
        "prompt": "Choose the word meaning “අවලංගු කළා”.",
        "options": [
          "delay",
          "cancelled",
          "departure"
        ],
        "answer": 1,
        "explanation": "cancelled = අවලංගු කළා"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "The bus is twenty minutes late.",
          "The train has been cancelled.",
          "When is the next departure?"
        ],
        "answer": 0,
        "explanation": "බස් රථය විනාඩි විස්සක් ප්‍රමාදයි."
      },
      {
        "prompt": "Choose the final line of the dialogue.",
        "options": [
          "Excuse me, is the bus delayed?",
          "Yes, it leaves from platform three.",
          "Is there another bus?"
        ],
        "answer": 1,
        "explanation": "ඔව්, තුන්වන වේදිකාවෙන් පිටත් වෙනවා."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l34",
    "unit": "රැකියා සම්මුඛ පරීක්ෂණය",
    "title": "A2 · Lesson 34 · Job interviews",
    "objective": "Describe experience and skills in a job interview",
    "vocabulary": [
      {
        "word": "experience",
        "reading": "ඉක්ස්පීරියන්ස්",
        "meaning": "පළපුරුද්ද",
        "example": "I have three years of experience.",
        "exampleReading": "අයි හැව් ත්‍රී යියර්ස් ඔෆ් ඉක්ස්පීරියන්ස්.",
        "translation": "මට අවුරුදු තුනක පළපුරුද්ද තියෙනවා."
      },
      {
        "word": "skill",
        "reading": "ස්කිල්",
        "meaning": "කුසලතාව",
        "example": "I work well in a team.",
        "exampleReading": "අයි වර්ක් වෙල් ඉන් අ ටීම්.",
        "translation": "මම කණ්ඩායමක හොඳින් වැඩ කරනවා."
      },
      {
        "word": "application",
        "reading": "ඇප්ලිකේෂන්",
        "meaning": "අයදුම්පත",
        "example": "I can start immediately.",
        "exampleReading": "අයි කැන් ස්ටාට් ඉමීඩියට්ලි.",
        "translation": "මට වහාම වැඩ පටන් ගන්න පුළුවන්."
      },
      {
        "word": "interview",
        "reading": "ඉන්ටර්වියු",
        "meaning": "සම්මුඛ පරීක්ෂණය",
        "example": "I have three years of experience.",
        "exampleReading": "අයි හැව් ත්‍රී යියර්ස් ඔෆ් ඉක්ස්පීරියන්ස්.",
        "translation": "මට අවුරුදු තුනක පළපුරුද්ද තියෙනවා."
      },
      {
        "word": "employer",
        "reading": "එම්ප්ලොයර්",
        "meaning": "සේවායෝජකයා",
        "example": "I work well in a team.",
        "exampleReading": "අයි වර්ක් වෙල් ඉන් අ ටීම්.",
        "translation": "මම කණ්ඩායමක හොඳින් වැඩ කරනවා."
      },
      {
        "word": "employment",
        "reading": "එම්ප්ලොයිමන්ට්",
        "meaning": "රැකියාව",
        "example": "I can start immediately.",
        "exampleReading": "අයි කැන් ස්ටාට් ඉමීඩියට්ලි.",
        "translation": "මට වහාම වැඩ පටන් ගන්න පුළුවන්."
      },
      {
        "word": "responsibility",
        "reading": "රිස්පොන්සිබිලිටි",
        "meaning": "වගකීම",
        "example": "I have three years of experience.",
        "exampleReading": "අයි හැව් ත්‍රී යියර්ස් ඔෆ් ඉක්ස්පීරියන්ස්.",
        "translation": "මට අවුරුදු තුනක පළපුරුද්ද තියෙනවා."
      },
      {
        "word": "reference",
        "reading": "රෙෆරන්ස්",
        "meaning": "නිර්දේශය",
        "example": "I work well in a team.",
        "exampleReading": "අයි වර්ක් වෙල් ඉන් අ ටීම්.",
        "translation": "මම කණ්ඩායමක හොඳින් වැඩ කරනවා."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use the past simple to describe previous experience and “I can...” to explain skills.",
    "grammarTerms": [
      {
        "text": "I have three years of experience.",
        "reading": "අයි හැව් ත්‍රී යියර්ස් ඔෆ් ඉක්ස්පීරියන්ස්.",
        "meaning": "මට අවුරුදු තුනක පළපුරුද්ද තියෙනවා."
      }
    ],
    "examples": [
      {
        "text": "I have three years of experience.",
        "reading": "අයි හැව් ත්‍රී යියර්ස් ඔෆ් ඉක්ස්පීරියන්ස්.",
        "meaning": "මට අවුරුදු තුනක පළපුරුද්ද තියෙනවා."
      },
      {
        "text": "I work well in a team.",
        "reading": "අයි වර්ක් වෙල් ඉන් අ ටීම්.",
        "meaning": "මම කණ්ඩායමක හොඳින් වැඩ කරනවා."
      },
      {
        "text": "I can start immediately.",
        "reading": "අයි කැන් ස්ටාට් ඉමීඩියට්ලි.",
        "meaning": "මට වහාම වැඩ පටන් ගන්න පුළුවන්."
      }
    ],
    "dialogue": [
      {
        "text": "Tell me about your experience.",
        "reading": "ටෙල් මී අබවුට් යෝර් ඉක්ස්පීරියන්ස්.",
        "meaning": "ඔබේ පළපුරුද්ද ගැන කියන්න."
      },
      {
        "text": "I have experience in sales.",
        "reading": "අයි හැව් ඉක්ස්පීරියන්ස් ඉන් සේල්ස්.",
        "meaning": "මට විකුණුම් අංශයේ පළපුරුද්ද තියෙනවා."
      },
      {
        "text": "What are your skills?",
        "reading": "වොට් ආර් යෝර් ස්කිල්ස්?",
        "meaning": "ඔබේ කුසලතා මොනවාද?"
      },
      {
        "text": "I'm communicative and responsible.",
        "reading": "අයිම් කමියුනිකටිව් ඇන්ඩ් රිස්පොන්සිබල්.",
        "meaning": "මම හොඳින් සන්නිවේදනය කරන, වගකීම් සහිත කෙනෙක්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “I have three years of experience.”",
      "audio": "I have three years of experience.",
      "reading": "අයි හැව් ත්‍රී යියර්ස් ඔෆ් ඉක්ස්පීරියන්ස්.",
      "options": [
        "මට අවුරුදු තුනක පළපුරුද්ද තියෙනවා.",
        "කුසලතාව",
        "අයදුම්පත"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “පළපුරුද්ද”.",
        "options": [
          "experience",
          "skill",
          "application"
        ],
        "answer": 0,
        "explanation": "experience = පළපුරුද්ද"
      },
      {
        "prompt": "Choose the word meaning “කුසලතාව”.",
        "options": [
          "experience",
          "skill",
          "application"
        ],
        "answer": 1,
        "explanation": "skill = කුසලතාව"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "I have three years of experience.",
          "I work well in a team.",
          "I can start immediately."
        ],
        "answer": 0,
        "explanation": "මට අවුරුදු තුනක පළපුරුද්ද තියෙනවා."
      },
      {
        "prompt": "Choose the final line of the dialogue.",
        "options": [
          "Tell me about your experience.",
          "I'm communicative and responsible.",
          "What are your skills?"
        ],
        "answer": 1,
        "explanation": "මම හොඳින් සන්නිවේදනය කරන, වගකීම් සහිත කෙනෙක්."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l35",
    "unit": "නගරය සහ ප්‍රදේශය විස්තර කිරීම",
    "title": "A2 · Lesson 35 · Describing a town and neighbourhood",
    "objective": "Describe local facilities and the atmosphere of a neighbourhood",
    "vocabulary": [
      {
        "word": "neighbourhood",
        "reading": "නේබර්හුඩ්",
        "meaning": "අසල්වැසි ප්‍රදේශය",
        "example": "My neighbourhood is very quiet.",
        "exampleReading": "මයි නේබර්හුඩ් ඉස් වෙරි ක්වයට්.",
        "translation": "මගේ ප්‍රදේශය ඉතා නිස්කලංකයි."
      },
      {
        "word": "city centre",
        "reading": "සිටි සෙන්ටර්",
        "meaning": "නගර මධ්‍යය",
        "example": "There is a large park nearby.",
        "exampleReading": "දෙයාර් ඉස් අ ලාජ් පාක් නියර්බයි.",
        "translation": "ළඟ විශාල උද්‍යානයක් තියෙනවා."
      },
      {
        "word": "park",
        "reading": "පාක්",
        "meaning": "උද්‍යානය",
        "example": "There is a large park nearby.",
        "exampleReading": "දෙයාර් ඉස් අ ලාජ් පාක් නියර්බයි.",
        "translation": "ළඟ විශාල උද්‍යානයක් තියෙනවා."
      },
      {
        "word": "shop",
        "reading": "ෂොප්",
        "meaning": "සාප්පුව",
        "example": "My neighbourhood is very quiet.",
        "exampleReading": "මයි නේබර්හුඩ් ඉස් වෙරි ක්වයට්.",
        "translation": "මගේ ප්‍රදේශය ඉතා නිස්කලංකයි."
      },
      {
        "word": "school",
        "reading": "ස්කූල්",
        "meaning": "පාසල",
        "example": "There is a large park nearby.",
        "exampleReading": "දෙයාර් ඉස් අ ලාජ් පාක් නියර්බයි.",
        "translation": "ළඟ විශාල උද්‍යානයක් තියෙනවා."
      },
      {
        "word": "hospital",
        "reading": "හොස්පිටල්",
        "meaning": "රෝහල",
        "example": "The centre is close to my flat.",
        "exampleReading": "දි සෙන්ටර් ඉස් ක්ලෝස් ටු මයි ෆ්ලැට්.",
        "translation": "නගර මධ්‍යය මගේ නිවසට ළඟයි."
      },
      {
        "word": "quiet",
        "reading": "ක්වයට්",
        "meaning": "නිස්කලංක",
        "example": "My neighbourhood is very quiet.",
        "exampleReading": "මයි නේබර්හුඩ් ඉස් වෙරි ක්වයට්.",
        "translation": "මගේ ප්‍රදේශය ඉතා නිස්කලංකයි."
      },
      {
        "word": "traffic-heavy",
        "reading": "ට්‍රැෆික් හෙවි",
        "meaning": "වාහන තදබදය සහිත",
        "example": "This road is traffic-heavy in the morning.",
        "exampleReading": "දිස් රෝඩ් ඉස් ට්‍රැෆික් හෙවි ඉන් දි මෝර්නින්.",
        "translation": "මේ මාර්ගයේ උදෑසන වාහන තදබදය වැඩියි."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use comparative adjectives such as “bigger than” and “quieter than”. Use “there is/there are” to describe local facilities.",
    "grammarTerms": [
      {
        "text": "My neighbourhood is very quiet.",
        "reading": "මයි නේබර්හුඩ් ඉස් වෙරි ක්වයට්.",
        "meaning": "මගේ ප්‍රදේශය ඉතා නිස්කලංකයි."
      }
    ],
    "examples": [
      {
        "text": "My neighbourhood is very quiet.",
        "reading": "මයි නේබර්හුඩ් ඉස් වෙරි ක්වයට්.",
        "meaning": "මගේ ප්‍රදේශය ඉතා නිස්කලංකයි."
      },
      {
        "text": "There is a large park nearby.",
        "reading": "දෙයාර් ඉස් අ ලාජ් පාක් නියර්බයි.",
        "meaning": "ළඟ විශාල උද්‍යානයක් තියෙනවා."
      },
      {
        "text": "The centre is close to my flat.",
        "reading": "දි සෙන්ටර් ඉස් ක්ලෝස් ටු මයි ෆ්ලැට්.",
        "meaning": "නගර මධ්‍යය මගේ නිවසට ළඟයි."
      }
    ],
    "dialogue": [
      {
        "text": "How do you like this neighbourhood?",
        "reading": "හව් ඩූ යූ ලයික් දිස් නේබර්හුඩ්?",
        "meaning": "ඔයාට මේ ප්‍රදේශය කොහොමද?"
      },
      {
        "text": "I like it because it's quiet.",
        "reading": "අයි ලයික් ඉට් බිකෝස් ඉට්ස් ක්වයට්.",
        "meaning": "නිස්කලංක නිසා මම කැමතියි."
      },
      {
        "text": "Is there a shop nearby?",
        "reading": "ඉස් දෙයාර් අ ෂොප් නියර්බයි?",
        "meaning": "ළඟ සාප්පුවක් තියෙනවාද?"
      },
      {
        "text": "Yes, right next to the park.",
        "reading": "යෙස්, රයිට් නෙක්ස්ට් ටු දි පාක්.",
        "meaning": "ඔව්, උද්‍යානය අසලම තියෙනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “My neighbourhood is very quiet.”",
      "audio": "My neighbourhood is very quiet.",
      "reading": "මයි නේබර්හුඩ් ඉස් වෙරි ක්වයට්.",
      "options": [
        "මගේ ප්‍රදේශය ඉතා නිස්කලංකයි.",
        "නගර මධ්‍යය",
        "උද්‍යානය"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “අසල්වැසි ප්‍රදේශය”.",
        "options": [
          "neighbourhood",
          "city centre",
          "park"
        ],
        "answer": 0,
        "explanation": "neighbourhood = අසල්වැසි ප්‍රදේශය"
      },
      {
        "prompt": "Choose the word meaning “නගර මධ්‍යය”.",
        "options": [
          "neighbourhood",
          "city centre",
          "park"
        ],
        "answer": 1,
        "explanation": "city centre = නගර මධ්‍යය"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "My neighbourhood is very quiet.",
          "There is a large park nearby.",
          "The centre is close to my flat."
        ],
        "answer": 0,
        "explanation": "මගේ ප්‍රදේශය ඉතා නිස්කලංකයි."
      },
      {
        "prompt": "Choose the final line of the dialogue.",
        "options": [
          "How do you like this neighbourhood?",
          "Yes, right next to the park.",
          "Is there a shop nearby?"
        ],
        "answer": 1,
        "explanation": "ඔව්, උද්‍යානය අසලම තියෙනවා."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l36",
    "unit": "ගමන් සැලසුම් කිරීම",
    "title": "A2 · Lesson 36 · Planning a trip and booking accommodation",
    "objective": "ගමනක් සැලසුම් කර ප්‍රවාහනය සහ නවාතැන් ගැන විමසීම",
    "vocabulary": [
      {
        "word": "journey",
        "reading": "ජර්නි",
        "meaning": "ගමන",
        "example": "I am planning a trip next week.",
        "translation": "මම ලබන සතියේ ගමනක් සැලසුම් කරනවා.",
        "exampleReading": "අයි ඇම් ප්ලෑනින් අ ට්‍රිප් නෙක්ස්ට් වීක්."
      },
      {
        "word": "reservation",
        "reading": "රෙසර්වේෂන්",
        "meaning": "වෙන්කිරීම",
        "example": "I would like to book a room.",
        "translation": "මම කාමරයක් වෙන්කරගන්න කැමතියි.",
        "exampleReading": "අයි වුඩ් ලයික් ටු බුක් අ රූම්."
      },
      {
        "word": "accommodation",
        "reading": "අකමඩේෂන්",
        "meaning": "නවාතැන්",
        "example": "What time is the departure?",
        "translation": "පිටත්වීම කීයටද?",
        "exampleReading": "වොට් ටයිම් ඉස් දි ඩිපාර්චර්?"
      },
      {
        "word": "overnight stay",
        "reading": "ඕවර්නයිට් ස්ටේ",
        "meaning": "රාත්‍රී නවාතැන",
        "example": "I am planning a trip next week.",
        "translation": "මම ලබන සතියේ ගමනක් සැලසුම් කරනවා.",
        "exampleReading": "අයි ඇම් ප්ලෑනින් අ ට්‍රිප් නෙක්ස්ට් වීක්."
      },
      {
        "word": "departure",
        "reading": "ඩිපාර්චර්",
        "meaning": "පිටත්වීම",
        "example": "What time is the departure?",
        "translation": "පිටත්වීම කීයටද?",
        "exampleReading": "වොට් ටයිම් ඉස් දි ඩිපාර්චර්?"
      },
      {
        "word": "arrival",
        "reading": "අරයිවල්",
        "meaning": "පැමිණීම",
        "example": "What time is the departure?",
        "translation": "පිටත්වීම කීයටද?",
        "exampleReading": "වොට් ටයිම් ඉස් දි ඩිපාර්චර්?"
      },
      {
        "word": "luggage",
        "reading": "ලගිජ්",
        "meaning": "ගමන් මලු",
        "example": "I am planning a trip next week.",
        "translation": "මම ලබන සතියේ ගමනක් සැලසුම් කරනවා.",
        "exampleReading": "අයි ඇම් ප්ලෑනින් අ ට්‍රිප් නෙක්ස්ට් වීක්."
      },
      {
        "word": "available place",
        "reading": "අවේලබල් ප්ලේස්",
        "meaning": "හිස් ස්ථානය",
        "example": "I would like to book a room.",
        "translation": "මම කාමරයක් වෙන්කරගන්න කැමතියි.",
        "exampleReading": "අයි වුඩ් ලයික් ටු බුක් අ රූම්."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use “going to” for plans and “could you...” for polite requests.",
    "grammarTerms": [
      {
        "text": "I am planning a trip next week.",
        "reading": "අයි ඇම් ප්ලෑනින් අ ට්‍රිප් නෙක්ස්ට් වීක්.",
        "meaning": "මම ලබන සතියේ ගමනක් සැලසුම් කරනවා."
      }
    ],
    "examples": [
      {
        "text": "I am planning a trip next week.",
        "reading": "අයි ඇම් ප්ලෑනින් අ ට්‍රිප් නෙක්ස්ට් වීක්.",
        "meaning": "මම ලබන සතියේ ගමනක් සැලසුම් කරනවා."
      },
      {
        "text": "I would like to book a room.",
        "reading": "අයි වුඩ් ලයික් ටු බුක් අ රූම්.",
        "meaning": "මම කාමරයක් වෙන්කරගන්න කැමතියි."
      },
      {
        "text": "What time is the departure?",
        "reading": "වොට් ටයිම් ඉස් දි ඩිපාර්චර්?",
        "meaning": "පිටත්වීම කීයටද?"
      }
    ],
    "dialogue": [
      {
        "text": "I am planning a trip next week.",
        "reading": "අයි ඇම් ප්ලෑනින් අ ට්‍රිප් නෙක්ස්ට් වීක්.",
        "meaning": "මම ලබන සතියේ ගමනක් සැලසුම් කරනවා."
      },
      {
        "text": "I would like to book a room.",
        "reading": "අයි වුඩ් ලයික් ටු බුක් අ රූම්.",
        "meaning": "මම කාමරයක් වෙන්කරගන්න කැමතියි."
      },
      {
        "text": "What time is the departure?",
        "reading": "වොට් ටයිම් ඉස් දි ඩිපාර්චර්?",
        "meaning": "පිටත්වීම කීයටද?"
      },
      {
        "text": "I am planning a trip next week.",
        "reading": "අයි ඇම් ප්ලෑනින් අ ට්‍රිප් නෙක්ස්ට් වීක්.",
        "meaning": "මම ලබන සතියේ ගමනක් සැලසුම් කරනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “I am planning a trip next week.”",
      "audio": "I am planning a trip next week.",
      "reading": "අයි ඇම් ප්ලෑනින් අ ට්‍රිප් නෙක්ස්ට් වීක්.",
      "options": [
        "මම ලබන සතියේ ගමනක් සැලසුම් කරනවා.",
        "මම කාමරයක් වෙන්කරගන්න කැමතියි.",
        "පිටත්වීම කීයටද?"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “ගමන”.",
        "options": [
          "journey",
          "reservation",
          "accommodation"
        ],
        "answer": 0,
        "explanation": "journey = ගමන"
      },
      {
        "prompt": "Choose the word meaning “වෙන්කිරීම”.",
        "options": [
          "journey",
          "reservation",
          "accommodation"
        ],
        "answer": 1,
        "explanation": "reservation = වෙන්කිරීම"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "I am planning a trip next week.",
          "I would like to book a room.",
          "What time is the departure?"
        ],
        "answer": 0,
        "explanation": "මම ලබන සතියේ ගමනක් සැලසුම් කරනවා."
      },
      {
        "prompt": "Choose the final line of the dialogue.",
        "options": [
          "I am planning a trip next week.",
          "What time is the departure?",
          "I would like to book a room."
        ],
        "answer": 1,
        "explanation": "පිටත්වීම කීයටද?"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l37",
    "unit": "පාරිභෝගික පැමිණිලි සහ විසඳුම්",
    "title": "A2 · Lesson 37 · Making a complaint and asking for a solution",
    "objective": "ගැටලුවක් පැහැදිලි කර ආචාරශීලීව විසඳුමක් ඉල්ලීම",
    "vocabulary": [
      {
        "word": "problem",
        "reading": "ප්‍රොබ්ලම්",
        "meaning": "ගැටලුව",
        "example": "I have a problem with this product.",
        "translation": "මට මේ භාණ්ඩය සම්බන්ධ ගැටලුවක් තියෙනවා.",
        "exampleReading": "අයි හැව් අ ප්‍රොබ්ලම් විත් දිස් ප්‍රොඩක්ට්."
      },
      {
        "word": "damaged",
        "reading": "ඩෑමිජ්ඩ්",
        "meaning": "හානි වූ",
        "example": "The product has been damaged.",
        "translation": "භාණ්ඩයට හානි වෙලා.",
        "exampleReading": "දි ප්‍රොඩක්ට් හැස් බීන් ඩෑමිජ්ඩ්."
      },
      {
        "word": "incorrect",
        "reading": "ඉන්කරෙක්ට්",
        "meaning": "වැරදි",
        "example": "Could you replace it, please?",
        "translation": "කරුණාකර එය මාරු කරලා දෙන්න පුළුවන්ද?",
        "exampleReading": "කුඩ් යූ රිප්ලේස් ඉට් ප්ලීස්?"
      },
      {
        "word": "receipt",
        "reading": "රිසීට්",
        "meaning": "බිල",
        "example": "I have a problem with this product.",
        "translation": "මට මේ භාණ්ඩය සම්බන්ධ ගැටලුවක් තියෙනවා.",
        "exampleReading": "අයි හැව් අ ප්‍රොබ්ලම් විත් දිස් ප්‍රොඩක්ට්."
      },
      {
        "word": "replacement",
        "reading": "රිප්ලේස්මන්ට්",
        "meaning": "මාරු කිරීම",
        "example": "The product has been damaged.",
        "translation": "භාණ්ඩයට හානි වෙලා.",
        "exampleReading": "දි ප්‍රොඩක්ට් හැස් බීන් ඩෑමිජ්ඩ්."
      },
      {
        "word": "refund",
        "reading": "රීෆන්ඩ්",
        "meaning": "මුදල් ආපසු ලබාදීම",
        "example": "Could you replace it, please?",
        "translation": "කරුණාකර එය මාරු කරලා දෙන්න පුළුවන්ද?",
        "exampleReading": "කුඩ් යූ රිප්ලේස් ඉට් ප්ලීස්?"
      },
      {
        "word": "complaint",
        "reading": "කම්ප්ලේන්ට්",
        "meaning": "පැමිණිල්ල",
        "example": "I have a problem with this product.",
        "translation": "මට මේ භාණ්ඩය සම්බන්ධ ගැටලුවක් තියෙනවා.",
        "exampleReading": "අයි හැව් අ ප්‍රොබ්ලම් විත් දිස් ප්‍රොඩක්ට්."
      },
      {
        "word": "solution",
        "reading": "සලුෂන්",
        "meaning": "විසඳුම",
        "example": "The product has been damaged.",
        "translation": "භාණ්ඩයට හානි වෙලා.",
        "exampleReading": "දි ප්‍රොඩක්ට් හැස් බීන් ඩෑමිජ්ඩ්."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use the present perfect to explain what has happened and “Could you...?” to request a solution.",
    "grammarTerms": [
      {
        "text": "I have a problem with this product.",
        "reading": "අයි හැව් අ ප්‍රොබ්ලම් විත් දිස් ප්‍රොඩක්ට්.",
        "meaning": "මට මේ භාණ්ඩය සම්බන්ධ ගැටලුවක් තියෙනවා."
      }
    ],
    "examples": [
      {
        "text": "I have a problem with this product.",
        "reading": "අයි හැව් අ ප්‍රොබ්ලම් විත් දිස් ප්‍රොඩක්ට්.",
        "meaning": "මට මේ භාණ්ඩය සම්බන්ධ ගැටලුවක් තියෙනවා."
      },
      {
        "text": "The product has been damaged.",
        "reading": "දි ප්‍රොඩක්ට් හැස් බීන් ඩෑමිජ්ඩ්.",
        "meaning": "භාණ්ඩයට හානි වෙලා."
      },
      {
        "text": "Could you replace it, please?",
        "reading": "කුඩ් යූ රිප්ලේස් ඉට් ප්ලීස්?",
        "meaning": "කරුණාකර එය මාරු කරලා දෙන්න පුළුවන්ද?"
      }
    ],
    "dialogue": [
      {
        "text": "I have a problem with this product.",
        "reading": "අයි හැව් අ ප්‍රොබ්ලම් විත් දිස් ප්‍රොඩක්ට්.",
        "meaning": "මට මේ භාණ්ඩය සම්බන්ධ ගැටලුවක් තියෙනවා."
      },
      {
        "text": "The product has been damaged.",
        "reading": "දි ප්‍රොඩක්ට් හැස් බීන් ඩෑමිජ්ඩ්.",
        "meaning": "භාණ්ඩයට හානි වෙලා."
      },
      {
        "text": "Could you replace it, please?",
        "reading": "කුඩ් යූ රිප්ලේස් ඉට් ප්ලීස්?",
        "meaning": "කරුණාකර එය මාරු කරලා දෙන්න පුළුවන්ද?"
      },
      {
        "text": "I have a problem with this product.",
        "reading": "අයි හැව් අ ප්‍රොබ්ලම් විත් දිස් ප්‍රොඩක්ට්.",
        "meaning": "මට මේ භාණ්ඩය සම්බන්ධ ගැටලුවක් තියෙනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “I have a problem with this product.”",
      "audio": "I have a problem with this product.",
      "reading": "අයි හැව් අ ප්‍රොබ්ලම් විත් දිස් ප්‍රොඩක්ට්.",
      "options": [
        "මට මේ භාණ්ඩය සම්බන්ධ ගැටලුවක් තියෙනවා.",
        "භාණ්ඩයට හානි වෙලා.",
        "කරුණාකර එය මාරු කරලා දෙන්න පුළුවන්ද?"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “ගැටලුව”.",
        "options": [
          "problem",
          "damaged",
          "incorrect"
        ],
        "answer": 0,
        "explanation": "problem = ගැටලුව"
      },
      {
        "prompt": "Choose the word meaning “හානි වූ”.",
        "options": [
          "problem",
          "damaged",
          "incorrect"
        ],
        "answer": 1,
        "explanation": "damaged = හානි වූ"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "I have a problem with this product.",
          "The product has been damaged.",
          "Could you replace it, please?"
        ],
        "answer": 0,
        "explanation": "මට මේ භාණ්ඩය සම්බන්ධ ගැටලුවක් තියෙනවා."
      },
      {
        "prompt": "Choose the final line of the dialogue.",
        "options": [
          "I have a problem with this product.",
          "Could you replace it, please?",
          "The product has been damaged."
        ],
        "answer": 1,
        "explanation": "කරුණාකර එය මාරු කරලා දෙන්න පුළුවන්ද?"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l38",
    "unit": "ආහාර පිසීම සහ වට්ටෝරු",
    "title": "A2 · Lesson 38 · Cooking and following a recipe",
    "objective": "අමුද්‍රව්‍ය, ප්‍රමාණ සහ ආහාර පිසීමේ පියවර විස්තර කිරීම",
    "vocabulary": [
      {
        "word": "recipe",
        "reading": "රෙසපී",
        "meaning": "වට්ටෝරුව",
        "example": "First, chop the vegetables.",
        "translation": "මුලින්ම එළවළු කපන්න.",
        "exampleReading": "ෆර්ස්ට් චොප් දි වෙජිටබල්ස්."
      },
      {
        "word": "ingredient",
        "reading": "ඉන්ග්‍රීඩියන්ට්",
        "meaning": "අමුද්‍රව්‍යය",
        "example": "Then mix all the ingredients.",
        "translation": "ඊළඟට සියලු අමුද්‍රව්‍ය මිශ්‍ර කරන්න.",
        "exampleReading": "දෙන් මික්ස් ඕල් දි ඉන්ග්‍රීඩියන්ට්ස්."
      },
      {
        "word": "flour",
        "reading": "ෆ්ලවර්",
        "meaning": "පිටි",
        "example": "Cook for ten minutes.",
        "translation": "විනාඩි දහයක් උයන්න.",
        "exampleReading": "කුක් ෆෝර් ටෙන් මිනිට්ස්."
      },
      {
        "word": "oil",
        "reading": "ඔයිල්",
        "meaning": "තෙල්",
        "example": "First, chop the vegetables.",
        "translation": "මුලින්ම එළවළු කපන්න.",
        "exampleReading": "ෆර්ස්ට් චොප් දි වෙජිටබල්ස්."
      },
      {
        "word": "spoon",
        "reading": "ස්පූන්",
        "meaning": "හැන්ද",
        "example": "Then mix all the ingredients.",
        "translation": "ඊළඟට සියලු අමුද්‍රව්‍ය මිශ්‍ර කරන්න.",
        "exampleReading": "දෙන් මික්ස් ඕල් දි ඉන්ග්‍රීඩියන්ට්ස්."
      },
      {
        "word": "chop",
        "reading": "චොප්",
        "meaning": "කපන්න",
        "example": "First, chop the vegetables.",
        "translation": "මුලින්ම එළවළු කපන්න.",
        "exampleReading": "ෆර්ස්ට් චොප් දි වෙජිටබල්ස්."
      },
      {
        "word": "mix",
        "reading": "මික්ස්",
        "meaning": "මිශ්‍ර කරන්න",
        "example": "Then mix all the ingredients.",
        "translation": "ඊළඟට සියලු අමුද්‍රව්‍ය මිශ්‍ර කරන්න.",
        "exampleReading": "දෙන් මික්ස් ඕල් දි ඉන්ග්‍රීඩියන්ට්ස්."
      },
      {
        "word": "cook",
        "reading": "කුක්",
        "meaning": "උයන්න",
        "example": "I cook dinner every evening.",
        "translation": "මම හැම සවසකම රාත්‍රී ආහාරය පිසිනවා.",
        "exampleReading": "අයි කුක් ඩිනර් එව්රි ඊව්නින්."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use sequencing words such as “first”, “then” and “finally”. Use “you need” to describe ingredients.",
    "grammarTerms": [
      {
        "text": "First, chop the vegetables.",
        "reading": "ෆර්ස්ට් චොප් දි වෙජිටබල්ස්.",
        "meaning": "මුලින්ම එළවළු කපන්න."
      }
    ],
    "examples": [
      {
        "text": "First, chop the vegetables.",
        "reading": "ෆර්ස්ට් චොප් දි වෙජිටබල්ස්.",
        "meaning": "මුලින්ම එළවළු කපන්න."
      },
      {
        "text": "Then mix all the ingredients.",
        "reading": "දෙන් මික්ස් ඕල් දි ඉන්ග්‍රීඩියන්ට්ස්.",
        "meaning": "ඊළඟට සියලු අමුද්‍රව්‍ය මිශ්‍ර කරන්න."
      },
      {
        "text": "Cook for ten minutes.",
        "reading": "කුක් ෆෝර් ටෙන් මිනිට්ස්.",
        "meaning": "විනාඩි දහයක් උයන්න."
      }
    ],
    "dialogue": [
      {
        "text": "First, chop the vegetables.",
        "reading": "ෆර්ස්ට් චොප් දි වෙජිටබල්ස්.",
        "meaning": "මුලින්ම එළවළු කපන්න."
      },
      {
        "text": "Then mix all the ingredients.",
        "reading": "දෙන් මික්ස් ඕල් දි ඉන්ග්‍රීඩියන්ට්ස්.",
        "meaning": "ඊළඟට සියලු අමුද්‍රව්‍ය මිශ්‍ර කරන්න."
      },
      {
        "text": "Cook for ten minutes.",
        "reading": "කුක් ෆෝර් ටෙන් මිනිට්ස්.",
        "meaning": "විනාඩි දහයක් උයන්න."
      },
      {
        "text": "First, chop the vegetables.",
        "reading": "ෆර්ස්ට් චොප් දි වෙජිටබල්ස්.",
        "meaning": "මුලින්ම එළවළු කපන්න."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “First, chop the vegetables.”",
      "audio": "First, chop the vegetables.",
      "reading": "ෆර්ස්ට් චොප් දි වෙජිටබල්ස්.",
      "options": [
        "මුලින්ම එළවළු කපන්න.",
        "ඊළඟට සියලු අමුද්‍රව්‍ය මිශ්‍ර කරන්න.",
        "විනාඩි දහයක් උයන්න."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “වට්ටෝරුව”.",
        "options": [
          "recipe",
          "ingredient",
          "flour"
        ],
        "answer": 0,
        "explanation": "recipe = වට්ටෝරුව"
      },
      {
        "prompt": "Choose the word meaning “අමුද්‍රව්‍යය”.",
        "options": [
          "recipe",
          "ingredient",
          "flour"
        ],
        "answer": 1,
        "explanation": "ingredient = අමුද්‍රව්‍යය"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "First, chop the vegetables.",
          "Then mix all the ingredients.",
          "Cook for ten minutes."
        ],
        "answer": 0,
        "explanation": "මුලින්ම එළවළු කපන්න."
      },
      {
        "prompt": "Choose the final line of the dialogue.",
        "options": [
          "First, chop the vegetables.",
          "Cook for ten minutes.",
          "Then mix all the ingredients."
        ],
        "answer": 1,
        "explanation": "විනාඩි දහයක් උයන්න."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l39",
    "unit": "කාලගුණ අනාවැකි සහ සැලසුම්",
    "title": "A2 · Lesson 39 · Planning around the weather forecast",
    "objective": "කාලගුණය ගැන කතා කර ඒ අනුව සැලසුම් වෙනස් කිරීම",
    "vocabulary": [
      {
        "word": "forecast",
        "reading": "ෆෝර්කාස්ට්",
        "meaning": "අනාවැකිය",
        "example": "According to the forecast, it will rain tomorrow.",
        "translation": "අනාවැකිය අනුව හෙට වැසි වැටේවි.",
        "exampleReading": "අකෝර්ඩින් ටු දි ෆෝර්කාස්ට් ඉට් විල් රේන් ටුමාරෝ."
      },
      {
        "word": "shower",
        "reading": "ෂවර්",
        "meaning": "තද වැස්ස",
        "example": "If it is cold, I will take a jacket.",
        "translation": "සීතල වුණොත් මම ජැකට් එකක් ගෙන යනවා.",
        "exampleReading": "ඉෆ් ඉට් ඉස් කෝල්ඩ් අයි විල් ටේක් අ ජැකට්."
      },
      {
        "word": "windy",
        "reading": "වින්ඩි",
        "meaning": "සුළං සහිත",
        "example": "We might postpone the trip.",
        "translation": "සමහරවිට අපි සංචාරය කල් දමාවි.",
        "exampleReading": "වී මයිට් පෝස්ට්පෝන් දි ට්‍රිප්."
      },
      {
        "word": "cloudy",
        "reading": "ක්ලවුඩි",
        "meaning": "වලාකුළු සහිත",
        "example": "According to the forecast, it will rain tomorrow.",
        "translation": "අනාවැකිය අනුව හෙට වැසි වැටේවි.",
        "exampleReading": "අකෝර්ඩින් ටු දි ෆෝර්කාස්ට් ඉට් විල් රේන් ටුමාරෝ."
      },
      {
        "word": "temperature",
        "reading": "ටෙම්පරචර්",
        "meaning": "උෂ්ණත්වය",
        "example": "If it is cold, I will take a jacket.",
        "translation": "සීතල වුණොත් මම ජැකට් එකක් ගෙන යනවා.",
        "exampleReading": "ඉෆ් ඉට් ඉස් කෝල්ඩ් අයි විල් ටේක් අ ජැකට්."
      },
      {
        "word": "take along",
        "reading": "ටේක් අලොං",
        "meaning": "ගෙන යන්න",
        "example": "We might postpone the trip.",
        "translation": "සමහරවිට අපි සංචාරය කල් දමාවි.",
        "exampleReading": "වී මයිට් පෝස්ට්පෝන් දි ට්‍රිප්."
      },
      {
        "word": "cancel",
        "reading": "කැන්සල්",
        "meaning": "අවලංගු කරන්න",
        "example": "According to the forecast, it will rain tomorrow.",
        "translation": "අනාවැකිය අනුව හෙට වැසි වැටේවි.",
        "exampleReading": "අකෝර්ඩින් ටු දි ෆෝර්කාස්ට් ඉට් විල් රේන් ටුමාරෝ."
      },
      {
        "word": "postpone",
        "reading": "පෝස්ට්පෝන්",
        "meaning": "කල් දමන්න",
        "example": "We might postpone the trip.",
        "translation": "සමහරවිට අපි සංචාරය කල් දමාවි.",
        "exampleReading": "වී මයිට් පෝස්ට්පෝන් දි ට්‍රිප්."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use “if it is...” for conditions and “might” for possibilities.",
    "grammarTerms": [
      {
        "text": "According to the forecast, it will rain tomorrow.",
        "reading": "අකෝර්ඩින් ටු දි ෆෝර්කාස්ට් ඉට් විල් රේන් ටුමාරෝ.",
        "meaning": "අනාවැකිය අනුව හෙට වැසි වැටේවි."
      }
    ],
    "examples": [
      {
        "text": "According to the forecast, it will rain tomorrow.",
        "reading": "අකෝර්ඩින් ටු දි ෆෝර්කාස්ට් ඉට් විල් රේන් ටුමාරෝ.",
        "meaning": "අනාවැකිය අනුව හෙට වැසි වැටේවි."
      },
      {
        "text": "If it is cold, I will take a jacket.",
        "reading": "ඉෆ් ඉට් ඉස් කෝල්ඩ් අයි විල් ටේක් අ ජැකට්.",
        "meaning": "සීතල වුණොත් මම ජැකට් එකක් ගෙන යනවා."
      },
      {
        "text": "We might postpone the trip.",
        "reading": "වී මයිට් පෝස්ට්පෝන් දි ට්‍රිප්.",
        "meaning": "සමහරවිට අපි සංචාරය කල් දමාවි."
      }
    ],
    "dialogue": [
      {
        "text": "According to the forecast, it will rain tomorrow.",
        "reading": "අකෝර්ඩින් ටු දි ෆෝර්කාස්ට් ඉට් විල් රේන් ටුමාරෝ.",
        "meaning": "අනාවැකිය අනුව හෙට වැසි වැටේවි."
      },
      {
        "text": "If it is cold, I will take a jacket.",
        "reading": "ඉෆ් ඉට් ඉස් කෝල්ඩ් අයි විල් ටේක් අ ජැකට්.",
        "meaning": "සීතල වුණොත් මම ජැකට් එකක් ගෙන යනවා."
      },
      {
        "text": "We might postpone the trip.",
        "reading": "වී මයිට් පෝස්ට්පෝන් දි ට්‍රිප්.",
        "meaning": "සමහරවිට අපි සංචාරය කල් දමාවි."
      },
      {
        "text": "According to the forecast, it will rain tomorrow.",
        "reading": "අකෝර්ඩින් ටු දි ෆෝර්කාස්ට් ඉට් විල් රේන් ටුමාරෝ.",
        "meaning": "අනාවැකිය අනුව හෙට වැසි වැටේවි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “According to the forecast, it will rain tomorrow.”",
      "audio": "According to the forecast, it will rain tomorrow.",
      "reading": "අකෝර්ඩින් ටු දි ෆෝර්කාස්ට් ඉට් විල් රේන් ටුමාරෝ.",
      "options": [
        "අනාවැකිය අනුව හෙට වැසි වැටේවි.",
        "සීතල වුණොත් මම ජැකට් එකක් ගෙන යනවා.",
        "සමහරවිට අපි සංචාරය කල් දමාවි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “අනාවැකිය”.",
        "options": [
          "forecast",
          "shower",
          "windy"
        ],
        "answer": 0,
        "explanation": "forecast = අනාවැකිය"
      },
      {
        "prompt": "Choose the word meaning “තද වැස්ස”.",
        "options": [
          "forecast",
          "shower",
          "windy"
        ],
        "answer": 1,
        "explanation": "shower = තද වැස්ස"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "According to the forecast, it will rain tomorrow.",
          "If it is cold, I will take a jacket.",
          "We might postpone the trip."
        ],
        "answer": 0,
        "explanation": "අනාවැකිය අනුව හෙට වැසි වැටේවි."
      },
      {
        "prompt": "Choose the final line of the dialogue.",
        "options": [
          "According to the forecast, it will rain tomorrow.",
          "We might postpone the trip.",
          "If it is cold, I will take a jacket."
        ],
        "answer": 1,
        "explanation": "සමහරවිට අපි සංචාරය කල් දමාවි."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l40",
    "unit": "අතීත අත්දැකීම් විස්තර කිරීම",
    "title": "A2 · Lesson 40 · Describing a past experience and event",
    "objective": "අතීත සිදුවීමක් අනුපිළිවෙළින් විස්තර කර අදහස් ප්‍රකාශ කිරීම",
    "vocabulary": [
      {
        "word": "experience",
        "reading": "ඉක්ස්පීරියන්ස්",
        "meaning": "අත්දැකීම",
        "example": "Last week, I visited a friend.",
        "translation": "පසුගිය සතියේ මම මිතුරෙකු හමුවීමට ගියා.",
        "exampleReading": "ලාස්ට් වීක් අයි විසිටඩ් අ ෆ්‍රෙන්ඩ්."
      },
      {
        "word": "event",
        "reading": "ඉවෙන්ට්",
        "meaning": "සිදුවීම",
        "example": "Suddenly, it started to rain.",
        "translation": "හදිසියේ වැස්ස පටන් ගත්තා.",
        "exampleReading": "සඩන්ලි ඉට් ස්ටාර්ටඩ් ටු රේන්."
      },
      {
        "word": "last week",
        "reading": "ලාස්ට් වීක්",
        "meaning": "පසුගිය සතියේ",
        "example": "Last week, I visited a friend.",
        "translation": "පසුගිය සතියේ මම මිතුරෙකු හමුවීමට ගියා.",
        "exampleReading": "ලාස්ට් වීක් අයි විසිටඩ් අ ෆ්‍රෙන්ඩ්."
      },
      {
        "word": "suddenly",
        "reading": "සඩන්ලි",
        "meaning": "හදිසියේ",
        "example": "Suddenly, it started to rain.",
        "translation": "හදිසියේ වැස්ස පටන් ගත්තා.",
        "exampleReading": "සඩන්ලි ඉට් ස්ටාර්ටඩ් ටු රේන්."
      },
      {
        "word": "decide",
        "reading": "ඩිසයිඩ්",
        "meaning": "තීරණය කරන්න",
        "example": "Suddenly, it started to rain.",
        "translation": "හදිසියේ වැස්ස පටන් ගත්තා.",
        "exampleReading": "සඩන්ලි ඉට් ස්ටාර්ටඩ් ටු රේන්."
      },
      {
        "word": "visit",
        "reading": "විසිට්",
        "meaning": "සංචාරය කරන්න",
        "example": "Last week, I visited a friend.",
        "translation": "පසුගිය සතියේ මම මිතුරෙකු හමුවීමට ගියා.",
        "exampleReading": "ලාස්ට් වීක් අයි විසිටඩ් අ ෆ්‍රෙන්ඩ්."
      },
      {
        "word": "forget",
        "reading": "ෆර්ගෙට්",
        "meaning": "අමතක කරන්න",
        "example": "Last week, I visited a friend.",
        "translation": "පසුගිය සතියේ මම මිතුරෙකු හමුවීමට ගියා.",
        "exampleReading": "ලාස්ට් වීක් අයි විසිටඩ් අ ෆ්‍රෙන්ඩ්."
      },
      {
        "word": "remember",
        "reading": "රිමෙම්බර්",
        "meaning": "මතක තබාගන්න",
        "example": "Suddenly, it started to rain.",
        "translation": "හදිසියේ වැස්ස පටන් ගත්තා.",
        "exampleReading": "සඩන්ලි ඉට් ස්ටාර්ටඩ් ටු රේන්."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use the past simple to describe completed events and sequencing words to tell a story.",
    "grammarTerms": [
      {
        "text": "Last week, I visited a friend.",
        "reading": "ලාස්ට් වීක් අයි විසිටඩ් අ ෆ්‍රෙන්ඩ්.",
        "meaning": "පසුගිය සතියේ මම මිතුරෙකු හමුවීමට ගියා."
      }
    ],
    "examples": [
      {
        "text": "Last week, I visited a friend.",
        "reading": "ලාස්ට් වීක් අයි විසිටඩ් අ ෆ්‍රෙන්ඩ්.",
        "meaning": "පසුගිය සතියේ මම මිතුරෙකු හමුවීමට ගියා."
      },
      {
        "text": "Suddenly, it started to rain.",
        "reading": "සඩන්ලි ඉට් ස්ටාර්ටඩ් ටු රේන්.",
        "meaning": "හදිසියේ වැස්ස පටන් ගත්තා."
      },
      {
        "text": "It was very interesting.",
        "reading": "ඉට් වස් වෙරි ඉන්ට්‍රස්ටින්.",
        "meaning": "එය ඉතා රසවත් වුණා."
      }
    ],
    "dialogue": [
      {
        "text": "Last week, I visited a friend.",
        "reading": "ලාස්ට් වීක් අයි විසිටඩ් අ ෆ්‍රෙන්ඩ්.",
        "meaning": "පසුගිය සතියේ මම මිතුරෙකු හමුවීමට ගියා."
      },
      {
        "text": "Suddenly, it started to rain.",
        "reading": "සඩන්ලි ඉට් ස්ටාර්ටඩ් ටු රේන්.",
        "meaning": "හදිසියේ වැස්ස පටන් ගත්තා."
      },
      {
        "text": "It was very interesting.",
        "reading": "ඉට් වස් වෙරි ඉන්ට්‍රස්ටින්.",
        "meaning": "එය ඉතා රසවත් වුණා."
      },
      {
        "text": "Last week, I visited a friend.",
        "reading": "ලාස්ට් වීක් අයි විසිටඩ් අ ෆ්‍රෙන්ඩ්.",
        "meaning": "පසුගිය සතියේ මම මිතුරෙකු හමුවීමට ගියා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “Last week, I visited a friend.”",
      "audio": "Last week, I visited a friend.",
      "reading": "ලාස්ට් වීක් අයි විසිටඩ් අ ෆ්‍රෙන්ඩ්.",
      "options": [
        "පසුගිය සතියේ මම මිතුරෙකු හමුවීමට ගියා.",
        "හදිසියේ වැස්ස පටන් ගත්තා.",
        "එය ඉතා රසවත් වුණා."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the word meaning “අත්දැකීම”.",
        "options": [
          "experience",
          "event",
          "last week"
        ],
        "answer": 0,
        "explanation": "experience = අත්දැකීම"
      },
      {
        "prompt": "Choose the word meaning “සිදුවීම”.",
        "options": [
          "experience",
          "event",
          "last week"
        ],
        "answer": 1,
        "explanation": "event = සිදුවීම"
      },
      {
        "prompt": "Choose the correct sentence.",
        "options": [
          "Last week, I visited a friend.",
          "Suddenly, it started to rain.",
          "It was very interesting."
        ],
        "answer": 0,
        "explanation": "පසුගිය සතියේ මම මිතුරෙකු හමුවීමට ගියා."
      },
      {
        "prompt": "Choose the final line of the dialogue.",
        "options": [
          "Last week, I visited a friend.",
          "It was very interesting.",
          "Suddenly, it started to rain."
        ],
        "answer": 1,
        "explanation": "එය ඉතා රසවත් වුණා."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l41",
    "unit": "ආරාධනා කිරීම සහ සැලසුම් සකස් කිරීම",
    "title": "A2 · Lesson 41 · Invitations and making plans",
    "objective": "මිතුරන්ට ආරාධනා කර වේලාවක් සහ ස්ථානයක් එකඟ කරගැනීම",
    "vocabulary": [
      {
        "word": "invite",
        "reading": "ඉන්වයිට්",
        "meaning": "ආරාධනා කරන්න",
        "example": "Would you like to go to the cinema?",
        "translation": "ඔයා සිනමාහලට යන්න කැමතිද?",
        "exampleReading": "වුඩ් යූ ලයික් ටු ගෝ ටු ද සිනමා?"
      },
      {
        "word": "available",
        "reading": "අවේලබල්",
        "meaning": "නිදහස් / වෙලාව තිබෙන",
        "example": "I’m available on Saturday.",
        "translation": "මට සෙනසුරාදා වෙලාව තිබෙනවා.",
        "exampleReading": "අයිම් අවේලබල් ඔන් සැටර්ඩේ."
      },
      {
        "word": "arrangement",
        "reading": "අරේන්ජ්මන්ට්",
        "meaning": "එකඟතාව",
        "example": "We can meet at six.",
        "translation": "අපි හයට හමුවෙමු.",
        "exampleReading": "වී කැන් මීට් ඇට් සික්ස්."
      },
      {
        "word": "suggest",
        "reading": "සජෙස්ට්",
        "meaning": "යෝජනා කරන්න",
        "example": "That works for me.",
        "translation": "ඒ වේලාව මට ගැළපෙනවා.",
        "exampleReading": "දැට් වර්ක්ස් ෆෝර් මී."
      },
      {
        "word": "suit",
        "reading": "සූට්",
        "meaning": "ගැළපෙන්න",
        "example": "Would you like to go to the cinema?",
        "translation": "ඔයා සිනමාහලට යන්න කැමතිද?",
        "exampleReading": "වුඩ් යූ ලයික් ටු ගෝ ටු ද සිනමා?"
      },
      {
        "word": "Saturday",
        "reading": "සැටර්ඩේ",
        "meaning": "සෙනසුරාදා",
        "example": "I’m available on Saturday.",
        "translation": "මට සෙනසුරාදා වෙලාව තිබෙනවා.",
        "exampleReading": "අයිම් අවේලබල් ඔන් සැටර්ඩේ."
      },
      {
        "word": "later",
        "reading": "ලේටර්",
        "meaning": "පසුව",
        "example": "We can meet at six.",
        "translation": "අපි හයට හමුවෙමු.",
        "exampleReading": "වී කැන් මීට් ඇට් සික්ස්."
      },
      {
        "word": "cancel",
        "reading": "කැන්සල්",
        "meaning": "අවලංගු කරන්න",
        "example": "That works for me.",
        "translation": "ඒ වේලාව මට ගැළපෙනවා.",
        "exampleReading": "දැට් වර්ක්ස් ෆෝර් මී."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use “Would you like to…?” for an invitation and “How about…?” to suggest a time. Accept with “That sounds good” or decline politely with “I’m afraid I can’t.”",
    "grammarTerms": [
      {
        "text": "Would you like to go to the cinema?",
        "reading": "වුඩ් යූ ලයික් ටු ගෝ ටු ද සිනමා?",
        "meaning": "ඔයා සිනමාහලට යන්න කැමතිද?"
      }
    ],
    "examples": [
      {
        "text": "Would you like to go to the cinema?",
        "reading": "වුඩ් යූ ලයික් ටු ගෝ ටු ද සිනමා?",
        "meaning": "ඔයා සිනමාහලට යන්න කැමතිද?"
      },
      {
        "text": "I’m available on Saturday.",
        "reading": "අයිම් අවේලබල් ඔන් සැටර්ඩේ.",
        "meaning": "මට සෙනසුරාදා වෙලාව තිබෙනවා."
      },
      {
        "text": "We can meet at six.",
        "reading": "වී කැන් මීට් ඇට් සික්ස්.",
        "meaning": "අපි හයට හමුවෙමු."
      },
      {
        "text": "That works for me.",
        "reading": "දැට් වර්ක්ස් ෆෝර් මී.",
        "meaning": "ඒ වේලාව මට ගැළපෙනවා."
      }
    ],
    "dialogue": [
      {
        "text": "Are you free this evening?",
        "reading": "ආර් යූ ෆ්‍රී දිස් ඊවිනිං?",
        "meaning": "අද සවස ඔයාට වෙලාව තියෙනවද?"
      },
      {
        "text": "Yes. What do you suggest?",
        "reading": "යෙස්. වොට් ඩූ යූ සජෙස්ට්?",
        "meaning": "ඔව්. ඔයා මොකක්ද යෝජනා කරන්නේ?"
      },
      {
        "text": "We can have dinner at seven.",
        "reading": "වී කැන් හැව් ඩිනර් ඇට් සෙවන්.",
        "meaning": "අපි හතට රාත්‍රී කෑම ගමු."
      },
      {
        "text": "Great, see you!",
        "reading": "ග්‍රේට්, සී යූ!",
        "meaning": "නියමයි, හමුවෙමු!"
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “Would you like to go to the cinema?”",
      "audio": "Would you like to go to the cinema?",
      "reading": "වුඩ් යූ ලයික් ටු ගෝ ටු ද සිනමා?",
      "options": [
        "ඔයා සිනමාහලට යන්න කැමතිද?",
        "මට සෙනසුරාදා වෙලාව තිබෙනවා.",
        "අපි හයට හමුවෙමු."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the meaning of “invite”.",
        "options": [
          "ආරාධනා කරන්න",
          "අවලංගු කරන්න",
          "පසුව"
        ],
        "answer": 0,
        "explanation": "invite = ආරාධනා කරන්න"
      },
      {
        "prompt": "Choose “I’m available on Saturday.”",
        "options": [
          "I’m available on Saturday.",
          "I cancelled on Saturday.",
          "I arrived yesterday."
        ],
        "answer": 0,
        "explanation": "මට සෙනසුරාදා වෙලාව තිබෙනවා."
      },
      {
        "prompt": "Choose a suitable invitation.",
        "options": [
          "Would you like to go to the cinema?",
          "Where is the station?",
          "I lost my ticket."
        ],
        "answer": 0,
        "explanation": "Would you like to…? = ඔයා කැමතිද…?"
      },
      {
        "prompt": "Choose “That works for me.”",
        "options": [
          "That works for me.",
          "I don’t know the address.",
          "I saw you yesterday."
        ],
        "answer": 0,
        "explanation": "ඒ වේලාව මට ගැළපෙනවා."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l42",
    "unit": "රැකියා අත්දැකීම් සහ සම්මුඛ පරීක්ෂණය",
    "title": "A2 · Lesson 42 · Work experience and interviews",
    "objective": "රැකියා අත්දැකීම්, කුසලතා සහ වගකීම් සරලව විස්තර කිරීම",
    "vocabulary": [
      {
        "word": "experience",
        "reading": "ඉක්ස්පීරියන්ස්",
        "meaning": "අත්දැකීම",
        "example": "I have three years of experience in sales.",
        "translation": "විකිණීම් ක්ෂේත්‍රයේ මට අවුරුදු තුනක අත්දැකීම් තිබෙනවා.",
        "exampleReading": "අයි හැව් ත්‍රී යියර්ස් ඔෆ් එක්ස්පීරියන්ස් ඉන් සේල්ස්."
      },
      {
        "word": "employed",
        "reading": "එම්ප්ලොයිඩ්",
        "meaning": "රැකියාවක නිරත",
        "example": "I worked in sales.",
        "translation": "මම විකිණීම් අංශයේ වැඩ කළා.",
        "exampleReading": "අයි වර්ක්ට් ඉන් සේල්ස්."
      },
      {
        "word": "skill",
        "reading": "ස්කිල්",
        "meaning": "කුසලතාව",
        "example": "I was responsible for customers.",
        "translation": "මම පාරිභෝගිකයන් පිළිබඳ වගකිවයුතු වුණා.",
        "exampleReading": "අයි වස් රිස්පොන්සිබල් ෆෝර් කස්ටමර්ස්."
      },
      {
        "word": "responsibility",
        "reading": "රිස්පොන්සිබිලිටි",
        "meaning": "වගකීම",
        "example": "I can work shifts.",
        "translation": "මට වැඩ මුරවල වැඩ කරන්න පුළුවන්.",
        "exampleReading": "අයි කැන් වර්ක් ෂිෆ්ට්ස්."
      },
      {
        "word": "apply",
        "reading": "අප්ලයි",
        "meaning": "අයදුම් කරන්න",
        "example": "I have three years of experience in sales.",
        "translation": "විකිණීම් ක්ෂේත්‍රයේ මට අවුරුදු තුනක අත්දැකීම් තිබෙනවා.",
        "exampleReading": "අයි හැව් ත්‍රී යියර්ස් ඔෆ් එක්ස්පීරියන්ස් ඉන් සේල්ස්."
      },
      {
        "word": "interview",
        "reading": "ඉන්ටර්වියූ",
        "meaning": "සම්මුඛ සාකච්ඡාව",
        "example": "I worked in sales.",
        "translation": "මම විකිණීම් අංශයේ වැඩ කළා.",
        "exampleReading": "අයි වර්ක්ට් ඉන් සේල්ස්."
      },
      {
        "word": "shifts",
        "reading": "ෂිෆ්ට්ස්",
        "meaning": "වැඩ මුර",
        "example": "I can work shifts.",
        "translation": "මට වැඩ මුරවල වැඩ කරන්න පුළුවන්.",
        "exampleReading": "අයි කැන් වර්ක් ෂිෆ්ට්ස්."
      },
      {
        "word": "reference",
        "reading": "රෙෆරන්ස්",
        "meaning": "නිර්දේශය",
        "example": "I can work shifts.",
        "translation": "මට වැඩ මුරවල වැඩ කරන්න පුළුවන්.",
        "exampleReading": "අයි කැන් වර්ක් ෂිෆ්ට්ස්."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use the present perfect to describe experience that is relevant now: “I have worked in…”. Use “I was responsible for…” to explain duties and “I can…” to describe skills.",
    "grammarTerms": [
      {
        "text": "I have three years of experience in sales.",
        "reading": "අයි හැව් ත්‍රී යියර්ස් ඔෆ් එක්ස්පීරියන්ස් ඉන් සේල්ස්.",
        "meaning": "විකිණීම් ක්ෂේත්‍රයේ මට අවුරුදු තුනක අත්දැකීම් තිබෙනවා."
      }
    ],
    "examples": [
      {
        "text": "I have three years of experience in sales.",
        "reading": "අයි හැව් ත්‍රී යියර්ස් ඔෆ් එක්ස්පීරියන්ස් ඉන් සේල්ස්.",
        "meaning": "විකිණීම් ක්ෂේත්‍රයේ මට අවුරුදු තුනක අත්දැකීම් තිබෙනවා."
      },
      {
        "text": "I worked in sales.",
        "reading": "අයි වර්ක්ට් ඉන් සේල්ස්.",
        "meaning": "මම විකිණීම් අංශයේ වැඩ කළා."
      },
      {
        "text": "I was responsible for customers.",
        "reading": "අයි වස් රිස්පොන්සිබල් ෆෝර් කස්ටමර්ස්.",
        "meaning": "මම පාරිභෝගිකයන් පිළිබඳ වගකිවයුතු වුණා."
      },
      {
        "text": "I can work shifts.",
        "reading": "අයි කැන් වර්ක් ෂිෆ්ට්ස්.",
        "meaning": "මට වැඩ මුරවල වැඩ කරන්න පුළුවන්."
      }
    ],
    "dialogue": [
      {
        "text": "What experience do you have?",
        "reading": "වොට් එක්ස්පීරියන්ස් ඩූ යූ හැව්?",
        "meaning": "ඔබට මොන වගේ අත්දැකීම් තිබෙනවාද?"
      },
      {
        "text": "I have experience in sales.",
        "reading": "අයි හැව් එක්ස්පීරියන්ස් ඉන් සේල්ස්.",
        "meaning": "මට විකිණීම් අත්දැකීම් තිබෙනවා."
      },
      {
        "text": "What are your skills?",
        "reading": "වොට් ආර් යුවර් ස්කිල්ස්?",
        "meaning": "ඔබගේ කුසලතා මොනවාද?"
      },
      {
        "text": "I communicate well with people.",
        "reading": "අයි කමියුනිකේට් වෙල් විත් පීපල්.",
        "meaning": "මම මිනිසුන් සමඟ හොඳින් සන්නිවේදනය කරනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “I have three years of experience in sales.”",
      "audio": "I have three years of experience in sales.",
      "reading": "අයි හැව් ත්‍රී යියර්ස් ඔෆ් එක්ස්පීරියන්ස් ඉන් සේල්ස්.",
      "options": [
        "විකිණීම් ක්ෂේත්‍රයේ මට අවුරුදු තුනක අත්දැකීම් තිබෙනවා.",
        "මම විකිණීම් අංශයේ වැඩ කළා.",
        "මම පාරිභෝගිකයන් පිළිබඳ වගකිවයුතු වුණා."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the meaning of “skill”.",
        "options": [
          "කුසලතාව",
          "වැඩ මුරය",
          "නිවාඩුව"
        ],
        "answer": 0,
        "explanation": "skill = කුසලතාව"
      },
      {
        "prompt": "Choose the verb meaning “apply for a job”.",
        "options": [
          "apply",
          "cancel",
          "invite"
        ],
        "answer": 0,
        "explanation": "apply = අයදුම් කරන්න"
      },
      {
        "prompt": "Choose “I have experience in sales.”",
        "options": [
          "I have experience in sales.",
          "I lost my ticket.",
          "I will call tomorrow."
        ],
        "answer": 0,
        "explanation": "මට විකිණීම් අත්දැකීම් තිබෙනවා."
      },
      {
        "prompt": "Choose the word “shifts”.",
        "options": [
          "shifts",
          "lunch",
          "address"
        ],
        "answer": 0,
        "explanation": "shifts = වැඩ මුර"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l43",
    "unit": "ගෘහස්ථ ගැටලු සහ අලුත්වැඩියා",
    "title": "A2 · Lesson 43 · Household problems and repairs",
    "objective": "ගෙදර ඇතිවන සාමාන්‍ය ගැටලුවක් පැහැදිලි කර උදව් ඉල්ලීම",
    "vocabulary": [
      {
        "word": "break down",
        "reading": "බ්‍රේක් ඩවුන්",
        "meaning": "ක්‍රියා විරහිත වන්න",
        "example": "The tap isn’t working.",
        "translation": "කරාමය වැඩ කරන්නේ නැහැ.",
        "exampleReading": "ද ටැප් ඉස්න්ට් වර්කිං."
      },
      {
        "word": "repair",
        "reading": "රිපෙයාර්",
        "meaning": "අලුත්වැඩියාව",
        "example": "Could you send a repair person?",
        "translation": "ඔබට අලුත්වැඩියා කාර්මිකයෙකු එවන්න පුළුවන්ද?",
        "exampleReading": "කුඩ් යූ සෙන්ඩ් අ රිපෙයාර් පර්සන්?"
      },
      {
        "word": "tap",
        "reading": "ටැප්",
        "meaning": "කරාමය",
        "example": "The tap isn’t working.",
        "translation": "කරාමය වැඩ කරන්නේ නැහැ.",
        "exampleReading": "ද ටැප් ඉස්න්ට් වර්කිං."
      },
      {
        "word": "electricity",
        "reading": "ඉලෙක්ට්‍රිසිටි",
        "meaning": "විදුලිය",
        "example": "Could you send a repair person?",
        "translation": "ඔබට අලුත්වැඩියා කාර්මිකයෙකු එවන්න පුළුවන්ද?",
        "exampleReading": "කුඩ් යූ සෙන්ඩ් අ රිපෙයාර් පර්සන්?"
      },
      {
        "word": "leak",
        "reading": "ලීක්",
        "meaning": "කාන්දු වන්න",
        "example": "Water is leaking under the sink.",
        "translation": "සින්ක් එක යටින් වතුර කාන්දු වෙනවා.",
        "exampleReading": "වෝටර් ඉස් ලීකිං අන්ඩර් ද සිංක්."
      },
      {
        "word": "mechanic",
        "reading": "මකැනික්",
        "meaning": "කාර්මිකයා",
        "example": "The mechanic repaired the car.",
        "translation": "කාර්මිකයා මෝටර් රථය අලුත්වැඩියා කළා.",
        "exampleReading": "දි මකැනික් රිපෙයාර්ඩ් දි කාර්."
      },
      {
        "word": "urgent",
        "reading": "අර්ජන්ට්",
        "meaning": "හදිසි",
        "example": "The problem is urgent.",
        "translation": "ගැටලුව හදිසි එකක්.",
        "exampleReading": "ද ප්‍රොබ්ලම් ඉස් අර්ජන්ට්."
      },
      {
        "word": "bill",
        "reading": "බිල්",
        "meaning": "බිල්පත",
        "example": "Could you send a repair person?",
        "translation": "ඔබට අලුත්වැඩියා කාර්මිකයෙකු එවන්න පුළුවන්ද?",
        "exampleReading": "කුඩ් යූ සෙන්ඩ් අ රිපෙයාර් පර්සන්?"
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Describe a problem with “The … isn’t working” or “There is a leak”. Make a polite request with “Could you send someone to repair it?”",
    "grammarTerms": [
      {
        "text": "The tap isn’t working.",
        "reading": "ද ටැප් ඉස්න්ට් වර්කිං.",
        "meaning": "කරාමය වැඩ කරන්නේ නැහැ."
      }
    ],
    "examples": [
      {
        "text": "The tap isn’t working.",
        "reading": "ද ටැප් ඉස්න්ට් වර්කිං.",
        "meaning": "කරාමය වැඩ කරන්නේ නැහැ."
      },
      {
        "text": "Water is leaking under the sink.",
        "reading": "වෝටර් ඉස් ලීකිං අන්ඩර් ද සිංක්.",
        "meaning": "සින්ක් එක යටින් වතුර කාන්දු වෙනවා."
      },
      {
        "text": "The problem is urgent.",
        "reading": "ද ප්‍රොබ්ලම් ඉස් අර්ජන්ට්.",
        "meaning": "ගැටලුව හදිසි එකක්."
      },
      {
        "text": "Could you send a repair person?",
        "reading": "කුඩ් යූ සෙන්ඩ් අ රිපෙයාර් පර්සන්?",
        "meaning": "ඔබට අලුත්වැඩියා කාර්මිකයෙකු එවන්න පුළුවන්ද?"
      }
    ],
    "dialogue": [
      {
        "text": "What has happened?",
        "reading": "වොට් හැස් හැපන්ඩ්?",
        "meaning": "මොකද වුණේ?"
      },
      {
        "text": "The tap isn’t working and water is leaking.",
        "reading": "ද ටැප් ඉස්න්ට් වර්කිං ඇන්ඩ් වෝටර් ඉස් ලීකිං.",
        "meaning": "කරාමය වැඩ කරන්නේ නැහැ, වතුරත් කාන්දු වෙනවා."
      },
      {
        "text": "We’ll send someone today.",
        "reading": "වීල් සෙන්ඩ් සම්වන් ටුඩේ.",
        "meaning": "අපි අද කෙනෙකු එවන්නම්."
      },
      {
        "text": "Thank you, it’s urgent.",
        "reading": "තෑන්ක් යූ, ඉට්ස් අර්ජන්ට්.",
        "meaning": "ස්තුතියි, මේක හදිසි එකක්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “The tap isn’t working.”",
      "audio": "The tap isn’t working.",
      "reading": "ද ටැප් ඉස්න්ට් වර්කිං.",
      "options": [
        "කරාමය වැඩ කරන්නේ නැහැ.",
        "සින්ක් එක යටින් වතුර කාන්දු වෙනවා.",
        "ගැටලුව හදිසි එකක්."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the meaning of “break down”.",
        "options": [
          "ක්‍රියා විරහිත වන්න",
          "පිරිසිදු කරන්න",
          "ආරාධනා කරන්න"
        ],
        "answer": 0,
        "explanation": "break down = ක්‍රියා විරහිත වන්න"
      },
      {
        "prompt": "Choose the word meaning “leak”.",
        "options": [
          "leak",
          "work",
          "invite"
        ],
        "answer": 0,
        "explanation": "leak = කාන්දු වන්න"
      },
      {
        "prompt": "Choose the word meaning “urgent”.",
        "options": [
          "urgent",
          "later",
          "available"
        ],
        "answer": 0,
        "explanation": "urgent = හදිසි"
      },
      {
        "prompt": "Choose a polite repair request.",
        "options": [
          "Could you send a repair person?",
          "Where is the bus?",
          "Would you like coffee?"
        ],
        "answer": 0,
        "explanation": "අලුත්වැඩියා කාර්මිකයෙකු එවන්න පුළුවන්ද?"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l44",
    "unit": "අදහස් ප්‍රකාශ කිරීම සහ විකල්ප සැසඳීම",
    "title": "A2 · Lesson 44 · Opinions and comparisons",
    "objective": "තමන්ගේ අදහස කියා විකල්ප දෙකක් සරලව සැසඳීම",
    "vocabulary": [
      {
        "word": "opinion",
        "reading": "ඔපිනියන්",
        "meaning": "අදහස",
        "example": "I think the bus is cheaper.",
        "translation": "මම හිතන්නේ බස් එක වඩා ලාභයි.",
        "exampleReading": "අයි තිංක් ද බස් ඉස් චීපර්."
      },
      {
        "word": "agree",
        "reading": "අග්‍රී",
        "meaning": "මම එකඟයි",
        "example": "I agree with you.",
        "translation": "මම ඔයා සමඟ එකඟයි.",
        "exampleReading": "අයි අග්‍රී විත් යූ."
      },
      {
        "word": "disagree",
        "reading": "ඩිස්අග්‍රී",
        "meaning": "මම එකඟ නැහැ",
        "example": "The train is faster than the bus.",
        "translation": "දුම්රිය බස් එකට වඩා වේගවත්.",
        "exampleReading": "ද ට්‍රේන් ඉස් ෆාස්ටර් දැන් ද බස්."
      },
      {
        "word": "better",
        "reading": "බෙටර්",
        "meaning": "වඩා හොඳ",
        "example": "But the bus is cheaper.",
        "translation": "නමුත් බස් එක වඩා ලාභයි.",
        "exampleReading": "බට් ද බස් ඉස් චීපර්."
      },
      {
        "word": "cheaper",
        "reading": "චීපර්",
        "meaning": "වඩා ලාභ",
        "example": "I think the bus is cheaper.",
        "translation": "මම හිතන්නේ බස් එක වඩා ලාභයි.",
        "exampleReading": "අයි තිංක් ද බස් ඉස් චීපර්."
      },
      {
        "word": "more expensive",
        "reading": "මෝර් එක්ස්පෙන්සිව්",
        "meaning": "වඩා මිල අධික",
        "example": "I agree with you.",
        "translation": "මම ඔයා සමඟ එකඟයි.",
        "exampleReading": "අයි අග්‍රී විත් යූ."
      },
      {
        "word": "advantage",
        "reading": "ඇඩ්වාන්ටේජ්",
        "meaning": "වාසිය",
        "example": "The train is faster than the bus.",
        "translation": "දුම්රිය බස් එකට වඩා වේගවත්.",
        "exampleReading": "ද ට්‍රේන් ඉස් ෆාස්ටර් දැන් ද බස්."
      },
      {
        "word": "disadvantage",
        "reading": "ඩිස්ඇඩ්වාන්ටේජ්",
        "meaning": "අවාසිය",
        "example": "But the bus is cheaper.",
        "translation": "නමුත් බස් එක වඩා ලාභයි.",
        "exampleReading": "බට් ද බස් ඉස් චීපර්."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Give an opinion with “I think (that)…”. Compare options with comparative adjectives such as “cheaper than”, “better than” and “more convenient than”.",
    "grammarTerms": [
      {
        "text": "I think the bus is cheaper.",
        "reading": "අයි තිංක් ද බස් ඉස් චීපර්.",
        "meaning": "මම හිතන්නේ බස් එක වඩා ලාභයි."
      }
    ],
    "examples": [
      {
        "text": "I think the bus is cheaper.",
        "reading": "අයි තිංක් ද බස් ඉස් චීපර්.",
        "meaning": "මම හිතන්නේ බස් එක වඩා ලාභයි."
      },
      {
        "text": "I agree with you.",
        "reading": "අයි අග්‍රී විත් යූ.",
        "meaning": "මම ඔයා සමඟ එකඟයි."
      },
      {
        "text": "The train is faster than the bus.",
        "reading": "ද ට්‍රේන් ඉස් ෆාස්ටර් දැන් ද බස්.",
        "meaning": "දුම්රිය බස් එකට වඩා වේගවත්."
      },
      {
        "text": "But the bus is cheaper.",
        "reading": "බට් ද බස් ඉස් චීපර්.",
        "meaning": "නමුත් බස් එක වඩා ලාභයි."
      }
    ],
    "dialogue": [
      {
        "text": "What do you think about the train?",
        "reading": "වොට් ඩූ යූ තිංක් අබවුට් ද ට්‍රේන්?",
        "meaning": "දුම්රිය ගැන ඔයා මොකද හිතන්නේ?"
      },
      {
        "text": "I think it is faster.",
        "reading": "අයි තිංක් ඉට් ඉස් ෆාස්ටර්.",
        "meaning": "මම හිතන්නේ එය වේගවත්."
      },
      {
        "text": "I agree, but it is more expensive.",
        "reading": "අයි අග්‍රී, බට් ඉට් ඉස් මෝර් එක්ස්පෙන්සිව්.",
        "meaning": "එකඟයි, නමුත් එය මිල වැඩියි."
      },
      {
        "text": "The bus has a lower price.",
        "reading": "ද බස් හැස් අ ලෝවර් ප්‍රයිස්.",
        "meaning": "බස් එකේ මිල අඩුයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “I think the bus is cheaper.”",
      "audio": "I think the bus is cheaper.",
      "reading": "අයි තිංක් ද බස් ඉස් චීපර්.",
      "options": [
        "මම හිතන්නේ බස් එක වඩා ලාභයි.",
        "මම ඔයා සමඟ එකඟයි.",
        "දුම්රිය බස් එකට වඩා වේගවත්."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the meaning of “opinion”.",
        "options": [
          "අදහස",
          "මිල",
          "වේලාව"
        ],
        "answer": 0,
        "explanation": "opinion = අදහස"
      },
      {
        "prompt": "Choose “I agree”.",
        "options": [
          "agree",
          "disagree",
          "cancel"
        ],
        "answer": 0,
        "explanation": "agree = එකඟ වන්න"
      },
      {
        "prompt": "Choose “cheaper”.",
        "options": [
          "cheaper",
          "more expensive",
          "slower"
        ],
        "answer": 0,
        "explanation": "cheaper = වඩා ලාභ"
      },
      {
        "prompt": "Choose a comparison.",
        "options": [
          "The train is faster than the bus.",
          "Where is the station?",
          "It is raining today."
        ],
        "answer": 0,
        "explanation": "දුම්රිය බස් එකට වඩා වේගවත්."
      }
    ]
  }),
  () => ({
    "id": "en-a2-l45",
    "unit": "නීති, අවසර සහ වගකීම්",
    "title": "A2 · Lesson 45 · Rules, permission and obligations",
    "objective": "අවසර ඉල්ලීම, තහනම් දේ සහ කළ යුතු වගකීම් පැහැදිලි කිරීම",
    "vocabulary": [
      {
        "word": "allowed",
        "reading": "අලවුඩ්",
        "meaning": "අවසර තිබෙන",
        "example": "Smoking is not allowed here.",
        "translation": "මෙහි දුම්පානයට අවසර නැහැ.",
        "exampleReading": "ස්මෝකිං ඉස් නොට් අලවුඩ් හියර්."
      },
      {
        "word": "forbidden",
        "reading": "ෆෝබිඩන්",
        "meaning": "තහනම්",
        "example": "May I come in?",
        "translation": "මට ඇතුළට එන්න අවසරද?",
        "exampleReading": "මේ අයි කම් ඉන්?"
      },
      {
        "word": "must",
        "reading": "මස්ට්",
        "meaning": "අනිවාර්යයෙන් කළ යුතු",
        "example": "You must wear a uniform.",
        "translation": "ඔබ නිල ඇඳුම ඇඳිය යුතුයි.",
        "exampleReading": "යූ මස්ට් වෙයර් අ යුනිෆෝම්."
      },
      {
        "word": "may",
        "reading": "මේ",
        "meaning": "අවසර තිබිය",
        "example": "May I come in?",
        "translation": "මට ඇතුළට එන්න අවසරද?",
        "exampleReading": "මේ අයි කම් ඉන්?"
      },
      {
        "word": "rule",
        "reading": "රූල්",
        "meaning": "නීතිය / රීතිය",
        "example": "You must follow the rules.",
        "translation": "ඔබ නීති අනුගමනය කළ යුතුයි.",
        "exampleReading": "යූ මස්ට් ෆොලෝ ද රූල්ස්."
      },
      {
        "word": "mandatory",
        "reading": "මැන්ඩටරි",
        "meaning": "අනිවාර්ය",
        "example": "May I come in?",
        "translation": "මට ඇතුළට එන්න අවසරද?",
        "exampleReading": "මේ අයි කම් ඉන්?"
      },
      {
        "word": "permission",
        "reading": "පර්මිෂන්",
        "meaning": "අවසරය",
        "example": "Smoking is not allowed here.",
        "translation": "මෙහි දුම්පානයට අවසර නැහැ.",
        "exampleReading": "ස්මෝකිං ඉස් නොට් අලවුඩ් හියර්."
      },
      {
        "word": "follow",
        "reading": "ෆොලෝ",
        "meaning": "අනුගමනය කරන්න",
        "example": "You must follow the rules.",
        "translation": "ඔබ නීති අනුගමනය කළ යුතුයි.",
        "exampleReading": "යූ මස්ට් ෆොලෝ ද රූල්ස්."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use “must” for obligations, “have to” for necessary duties, “may/can” to ask permission, and “mustn’t” for prohibition. “You don’t have to” means something is not necessary, not forbidden.",
    "grammarTerms": [
      {
        "text": "You must wear a uniform.",
        "reading": "යූ මස්ට් වෙයර් අ යුනිෆෝම්.",
        "meaning": "ඔබ නිල ඇඳුම ඇඳිය යුතුයි."
      }
    ],
    "examples": [
      {
        "text": "You must wear a uniform.",
        "reading": "යූ මස්ට් වෙයර් අ යුනිෆෝම්.",
        "meaning": "ඔබ නිල ඇඳුම ඇඳිය යුතුයි."
      },
      {
        "text": "May I come in?",
        "reading": "මේ අයි කම් ඉන්?",
        "meaning": "මට ඇතුළට එන්න අවසරද?"
      },
      {
        "text": "Smoking is not allowed here.",
        "reading": "ස්මෝකිං ඉස් නොට් අලවුඩ් හියර්.",
        "meaning": "මෙහි දුම්පානයට අවසර නැහැ."
      },
      {
        "text": "You must follow the rules.",
        "reading": "යූ මස්ට් ෆොලෝ ද රූල්ස්.",
        "meaning": "ඔබ නීති අනුගමනය කළ යුතුයි."
      }
    ],
    "dialogue": [
      {
        "text": "May I use my phone?",
        "reading": "මේ අයි යූස් මයි ෆෝන්?",
        "meaning": "මට දුරකථනය භාවිතා කරන්න අවසරද?"
      },
      {
        "text": "It is not allowed here.",
        "reading": "ඉට් ඉස් නොට් අලවුඩ් හියර්.",
        "meaning": "මෙහි ඒකට අවසර නැහැ."
      },
      {
        "text": "The phone must be switched off.",
        "reading": "ද ෆෝන් මස්ට් බී ස්විච්ට් ඔෆ්.",
        "meaning": "දුරකථනය ක්‍රියා විරහිත කළ යුතුයි."
      },
      {
        "text": "I understand. I’ll follow the rule.",
        "reading": "අයි අන්ඩර්ස්ටෑන්ඩ්. අයිල් ෆොලෝ ද රූල්.",
        "meaning": "මට තේරුණා. මම නීතිය අනුගමනය කරන්නම්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “You must wear a uniform.”",
      "audio": "You must wear a uniform.",
      "reading": "යූ මස්ට් වෙයර් අ යුනිෆෝම්.",
      "options": [
        "ඔබ නිල ඇඳුම ඇඳිය යුතුයි.",
        "මට ඇතුළට එන්න අවසරද?",
        "මෙහි දුම්පානයට අවසර නැහැ."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the meaning of “forbidden”.",
        "options": [
          "තහනම්",
          "අවසර තිබෙන",
          "අනිවාර්ය"
        ],
        "answer": 0,
        "explanation": "forbidden = තහනම්"
      },
      {
        "prompt": "Choose a permission question.",
        "options": [
          "May I come in?",
          "You must work.",
          "It is more expensive."
        ],
        "answer": 0,
        "explanation": "May I…? = මට අවසරද?"
      },
      {
        "prompt": "Choose “You must follow the rules.”",
        "options": [
          "You must follow the rules.",
          "You may cancel it.",
          "I’m free tomorrow."
        ],
        "answer": 0,
        "explanation": "must = කළ යුතුයි."
      },
      {
        "prompt": "Choose the meaning of “allowed”.",
        "options": [
          "අවසර තිබෙන",
          "තහනම්",
          "මිල අධික"
        ],
        "answer": 0,
        "explanation": "allowed = අවසර තිබෙන"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l46",
    "unit": "ගමන් ප්‍රමාද සහ විකල්ප ප්‍රවාහනය",
    "title": "A2 · Lesson 46 · Travel delays and alternatives",
    "objective": "ගමන් ප්‍රමාදයක් ගැන විමසා වෙනත් ගමන් විකල්පයක් තෝරාගැනීම",
    "vocabulary": [
      {
        "word": "delay",
        "reading": "ඩිලේ",
        "meaning": "ප්‍රමාදය",
        "example": "Is the train delayed?",
        "translation": "දුම්රිය ප්‍රමාදද?",
        "exampleReading": "ඉස් ද ට්‍රේන් ඩිලේඩ්?"
      },
      {
        "word": "departure",
        "reading": "ඩිපාර්චර්",
        "meaning": "පිටත්වීම",
        "example": "The train is twenty minutes late.",
        "translation": "දුම්රිය විනාඩි විස්සක් ප්‍රමාදයි.",
        "exampleReading": "ද ට්‍රේන් ඉස් ට්වෙන්ටි මිනිට්ස් ලේට්."
      },
      {
        "word": "arrival",
        "reading": "අරයිවල්",
        "meaning": "පැමිණීම",
        "example": "Which platform is the next train on?",
        "translation": "ඊළඟ දුම්රිය කුමන වේදිකාවේද?",
        "exampleReading": "විච් ප්ලැට්ෆෝම් ඉස් ද නෙක්ස්ට් ට්‍රේන් ඔන්?"
      },
      {
        "word": "transfer",
        "reading": "ට්‍රාන්ස්ෆර්",
        "meaning": "වාහන මාරුව",
        "example": "We can go by bus.",
        "translation": "අපිට බස් එකෙන් යන්න පුළුවන්.",
        "exampleReading": "වී කැන් ගෝ බයි බස්."
      },
      {
        "word": "cancel",
        "reading": "කැන්සල්",
        "meaning": "අවලංගු කරන්න",
        "example": "Is the train delayed?",
        "translation": "දුම්රිය ප්‍රමාදද?",
        "exampleReading": "ඉස් ද ට්‍රේන් ඩිලේඩ්?"
      },
      {
        "word": "platform",
        "reading": "ප්ලැට්ෆෝම්",
        "meaning": "වේදිකාව",
        "example": "Which platform is the next train on?",
        "translation": "ඊළඟ දුම්රිය කුමන වේදිකාවේද?",
        "exampleReading": "විච් ප්ලැට්ෆෝම් ඉස් ද නෙක්ස්ට් ට්‍රේන් ඔන්?"
      },
      {
        "word": "next",
        "reading": "නෙක්ස්ට්",
        "meaning": "ඊළඟ",
        "example": "Which platform is the next train on?",
        "translation": "ඊළඟ දුම්රිය කුමන වේදිකාවේද?",
        "exampleReading": "විච් ප්ලැට්ෆෝම් ඉස් ද නෙක්ස්ට් ට්‍රේන් ඔන්?"
      },
      {
        "word": "replacement",
        "reading": "රිප්ලේස්මන්ට්",
        "meaning": "විකල්පය / ආදේශය",
        "example": "We need a replacement.",
        "translation": "අපට ආදේශකයක් අවශ්‍යයි.",
        "exampleReading": "වී නීඩ් අ රිප්ලේස්මන්ට්."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Ask about a delay with “Is the … delayed?” Suggest another option with “Is there another…?” Use “The next one leaves at…” to explain a new plan.",
    "grammarTerms": [
      {
        "text": "Is the train delayed?",
        "reading": "ඉස් ද ට්‍රේන් ඩිලේඩ්?",
        "meaning": "දුම්රිය ප්‍රමාදද?"
      }
    ],
    "examples": [
      {
        "text": "Is the train delayed?",
        "reading": "ඉස් ද ට්‍රේන් ඩිලේඩ්?",
        "meaning": "දුම්රිය ප්‍රමාදද?"
      },
      {
        "text": "The train is twenty minutes late.",
        "reading": "ද ට්‍රේන් ඉස් ට්වෙන්ටි මිනිට්ස් ලේට්.",
        "meaning": "දුම්රිය විනාඩි විස්සක් ප්‍රමාදයි."
      },
      {
        "text": "Which platform is the next train on?",
        "reading": "විච් ප්ලැට්ෆෝම් ඉස් ද නෙක්ස්ට් ට්‍රේන් ඔන්?",
        "meaning": "ඊළඟ දුම්රිය කුමන වේදිකාවේද?"
      },
      {
        "text": "We can go by bus.",
        "reading": "වී කැන් ගෝ බයි බස්.",
        "meaning": "අපිට බස් එකෙන් යන්න පුළුවන්."
      }
    ],
    "dialogue": [
      {
        "text": "Excuse me, is the train delayed?",
        "reading": "එක්ස්කියුස් මී, ඉස් ද ට්‍රේන් ඩිලේඩ්?",
        "meaning": "සමාවෙන්න, දුම්රිය ප්‍රමාදද?"
      },
      {
        "text": "Yes, it is twenty minutes late.",
        "reading": "යෙස්, ඉට් ඉස් ට්වෙන්ටි මිනිට්ස් ලේට්.",
        "meaning": "ඔව්, විනාඩි විස්සක් ප්‍රමාදයි."
      },
      {
        "text": "Is there another train?",
        "reading": "ඉස් දැර් ඇනදර් ට්‍රේන්?",
        "meaning": "වෙනත් දුම්රියක් තිබෙනවාද?"
      },
      {
        "text": "Yes, the next one leaves at three.",
        "reading": "යෙස්, ද නෙක්ස්ට් වන් ලීව්ස් ඇට් ත්‍රී.",
        "meaning": "ඔව්, ඊළඟ එක තුනට පිටත් වෙනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “Is the train delayed?”",
      "audio": "Is the train delayed?",
      "reading": "ඉස් ද ට්‍රේන් ඩිලේඩ්?",
      "options": [
        "දුම්රිය ප්‍රමාදද?",
        "දුම්රිය විනාඩි විස්සක් ප්‍රමාදයි.",
        "ඊළඟ දුම්රිය කුමන වේදිකාවේද?"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose “delay”.",
        "options": [
          "ප්‍රමාදය",
          "වේදිකාව",
          "ටිකට්පත"
        ],
        "answer": 0,
        "explanation": "delay = ප්‍රමාදය"
      },
      {
        "prompt": "Choose “departure”.",
        "options": [
          "පිටත්වීම",
          "පැමිණීම",
          "විකල්පය"
        ],
        "answer": 0,
        "explanation": "departure = පිටත්වීම"
      },
      {
        "prompt": "Choose a question about another train.",
        "options": [
          "Is there another train?",
          "Where is the hotel?",
          "How much is the bread?"
        ],
        "answer": 0,
        "explanation": "වෙනත් දුම්රියක් තිබෙනවාද?"
      },
      {
        "prompt": "Choose the meaning of “next”.",
        "options": [
          "ඊළඟ",
          "පෙර",
          "ඉක්මනින්"
        ],
        "answer": 0,
        "explanation": "next = ඊළඟ"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l47",
    "unit": "බැංකු ගෙවීම් සහ ගිණුම් ගැටලු",
    "title": "A2 · Lesson 47 · Banking and payment issues",
    "objective": "ගෙවීමක් හෝ බැංකු ගිණුමක් පිළිබඳ සරල ගැටලුවක් පැහැදිලි කර උදව් ඉල්ලීම",
    "vocabulary": [
      {
        "word": "account",
        "reading": "අකවුන්ට්",
        "meaning": "ගිණුම / බිල්පත",
        "example": "I’m having a problem with my card.",
        "translation": "මට මගේ කාඩ්පත සම්බන්ධ ගැටලුවක් තිබෙනවා.",
        "exampleReading": "අයිම් හැවිං අ ප්‍රොබ්ලම් විත් මයි කාඩ්."
      },
      {
        "word": "card",
        "reading": "කාඩ්",
        "meaning": "කාඩ්පත",
        "example": "I’m having a problem with my card.",
        "translation": "මට මගේ කාඩ්පත සම්බන්ධ ගැටලුවක් තිබෙනවා.",
        "exampleReading": "අයිම් හැවිං අ ප්‍රොබ්ලම් විත් මයි කාඩ්."
      },
      {
        "word": "deposit",
        "reading": "ඩිපොසිට්",
        "meaning": "තැන්පතුව / ගෙවීම",
        "example": "Could you check the balance?",
        "translation": "ඔබට ශේෂය පරීක්ෂා කළ හැකිද?",
        "exampleReading": "කුඩ් යූ චෙක් ද බැලන්ස්?"
      },
      {
        "word": "withdrawal",
        "reading": "විත්ඩ්‍රෝවල්",
        "meaning": "මුදල් ලබාගැනීම",
        "example": "How much is the fee?",
        "translation": "සේවා ගාස්තුව කොපමණද?",
        "exampleReading": "හවු මච් ඉස් ද ෆී?"
      },
      {
        "word": "fee",
        "reading": "ෆී",
        "meaning": "සේවා ගාස්තුව",
        "example": "How much is the fee?",
        "translation": "සේවා ගාස්තුව කොපමණද?",
        "exampleReading": "හවු මච් ඉස් ද ෆී?"
      },
      {
        "word": "balance",
        "reading": "බැලන්ස්",
        "meaning": "ශේෂය",
        "example": "Could you check the balance?",
        "translation": "ඔබට ශේෂය පරීක්ෂා කළ හැකිද?",
        "exampleReading": "කුඩ් යූ චෙක් ද බැලන්ස්?"
      },
      {
        "word": "blocked",
        "reading": "බ්ලොක්ට්",
        "meaning": "අවහිර කළ",
        "example": "Could you check the balance?",
        "translation": "ඔබට ශේෂය පරීක්ෂා කළ හැකිද?",
        "exampleReading": "කුඩ් යූ චෙක් ද බැලන්ස්?"
      },
      {
        "word": "statement",
        "reading": "ස්ටේට්මන්ට්",
        "meaning": "ගිණුම් ප්‍රකාශය",
        "example": "How much is the fee?",
        "translation": "සේවා ගාස්තුව කොපමණද?",
        "exampleReading": "හවු මච් ඉස් ද ෆී?"
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Explain an issue with “I’m having a problem with…”. Describe a failed transaction with “The payment didn’t go through.” Ask for help with “Could you check it, please?”",
    "grammarTerms": [
      {
        "text": "I’m having a problem with my card.",
        "reading": "අයිම් හැවිං අ ප්‍රොබ්ලම් විත් මයි කාඩ්.",
        "meaning": "මට මගේ කාඩ්පත සම්බන්ධ ගැටලුවක් තිබෙනවා."
      }
    ],
    "examples": [
      {
        "text": "I’m having a problem with my card.",
        "reading": "අයිම් හැවිං අ ප්‍රොබ්ලම් විත් මයි කාඩ්.",
        "meaning": "මට මගේ කාඩ්පත සම්බන්ධ ගැටලුවක් තිබෙනවා."
      },
      {
        "text": "The payment didn’t go through.",
        "reading": "ද පේමන්ට් ඩිඩ්න්ට් ගෝ ත්‍රූ.",
        "meaning": "ගෙවීම සාර්ථක වුණේ නැහැ."
      },
      {
        "text": "Could you check the balance?",
        "reading": "කුඩ් යූ චෙක් ද බැලන්ස්?",
        "meaning": "ඔබට ශේෂය පරීක්ෂා කළ හැකිද?"
      },
      {
        "text": "How much is the fee?",
        "reading": "හවු මච් ඉස් ද ෆී?",
        "meaning": "සේවා ගාස්තුව කොපමණද?"
      }
    ],
    "dialogue": [
      {
        "text": "Good morning, I’m having a problem with my card.",
        "reading": "ගුඩ් මෝර්නිං, අයිම් හැවිං අ ප්‍රොබ්ලම් විත් මයි කාඩ්.",
        "meaning": "සුබ උදෑසනක්, මට කාඩ්පත සම්බන්ධ ගැටලුවක් තිබෙනවා."
      },
      {
        "text": "What happened?",
        "reading": "වොට් හැපන්ඩ්?",
        "meaning": "මොකද වුණේ?"
      },
      {
        "text": "The payment didn’t go through.",
        "reading": "ද පේමන්ට් ඩිඩ්න්ට් ගෝ ත්‍රූ.",
        "meaning": "ගෙවීම සාර්ථක වුණේ නැහැ."
      },
      {
        "text": "We’ll check the account.",
        "reading": "වීල් චෙක් ද අකවුන්ට්.",
        "meaning": "අපි ගිණුම පරීක්ෂා කරන්නම්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “I’m having a problem with my card.”",
      "audio": "I’m having a problem with my card.",
      "reading": "අයිම් හැවිං අ ප්‍රොබ්ලම් විත් මයි කාඩ්.",
      "options": [
        "මට මගේ කාඩ්පත සම්බන්ධ ගැටලුවක් තිබෙනවා.",
        "ගෙවීම සාර්ථක වුණේ නැහැ.",
        "ඔබට ශේෂය පරීක්ෂා කළ හැකිද?"
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose “balance”.",
        "options": [
          "ශේෂය",
          "කාඩ්පත",
          "සේවා ගාස්තුව"
        ],
        "answer": 0,
        "explanation": "balance = ශේෂය"
      },
      {
        "prompt": "Choose “deposit/payment”.",
        "options": [
          "තැන්පතුව / ගෙවීම",
          "ගිණුම් ප්‍රකාශය",
          "අවහිර කිරීම"
        ],
        "answer": 0,
        "explanation": "deposit = තැන්පතුව / ගෙවීම"
      },
      {
        "prompt": "Choose the sentence for a failed payment.",
        "options": [
          "The payment didn’t go through.",
          "The card is new.",
          "See you tomorrow."
        ],
        "answer": 0,
        "explanation": "ගෙවීම සාර්ථක වුණේ නැහැ."
      },
      {
        "prompt": "Ask about the fee.",
        "options": [
          "How much is the fee?",
          "Where is the platform?",
          "When does the film start?"
        ],
        "answer": 0,
        "explanation": "සේවා ගාස්තුව කොපමණද?"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l48",
    "unit": "කුලියට නිවසක් සෙවීම සහ නිවස නැරඹීම",
    "title": "A2 · Lesson 48 · Finding and viewing a rental home",
    "objective": "කුලී නිවසක මිල, පහසුකම් සහ නැරඹීමට වේලාවක් ගැන විමසීම",
    "vocabulary": [
      {
        "word": "apartment",
        "reading": "අපාර්ට්මන්ට්",
        "meaning": "මහල් නිවස / නිවස",
        "example": "The apartment is furnished.",
        "translation": "නිවසේ ගෘහ භාණ්ඩ තිබෙනවා.",
        "exampleReading": "දි අපාර්ට්මන්ට් ඉස් ෆර්නිෂ්ට්."
      },
      {
        "word": "rent",
        "reading": "රෙන්ට්",
        "meaning": "කුලිය",
        "example": "How much is the rent per month?",
        "translation": "මාසික කුලිය කොපමණද?",
        "exampleReading": "හවු මච් ඉස් ද රෙන්ට් පර් මන්ත්?"
      },
      {
        "word": "deposit",
        "reading": "ඩිපොසිට්",
        "meaning": "ඇප මුදල",
        "example": "The apartment is furnished.",
        "translation": "නිවසේ ගෘහ භාණ්ඩ තිබෙනවා.",
        "exampleReading": "දි අපාර්ට්මන්ට් ඉස් ෆර්නිෂ්ට්."
      },
      {
        "word": "furnished",
        "reading": "ෆර්නිෂ්ට්",
        "meaning": "ගෘහ භාණ්ඩ සහිත",
        "example": "The apartment is furnished.",
        "translation": "නිවසේ ගෘහ භාණ්ඩ තිබෙනවා.",
        "exampleReading": "දි අපාර්ට්මන්ට් ඉස් ෆර්නිෂ්ට්."
      },
      {
        "word": "floor",
        "reading": "ෆ්ලෝර්",
        "meaning": "මහල",
        "example": "How much is the rent per month?",
        "translation": "මාසික කුලිය කොපමණද?",
        "exampleReading": "හවු මච් ඉස් ද රෙන්ට් පර් මන්ත්?"
      },
      {
        "word": "heating",
        "reading": "හීටිං",
        "meaning": "උණුසුම් කිරීම",
        "example": "Are the bills included?",
        "translation": "බිල්පත් කුලියට ඇතුළත්ද?",
        "exampleReading": "ආර් ද බිල්ස් ඉන්ක්ලූඩඩ්?"
      },
      {
        "word": "bills",
        "reading": "බිල්ස්",
        "meaning": "බිල්පත්",
        "example": "Are the bills included?",
        "translation": "බිල්පත් කුලියට ඇතුළත්ද?",
        "exampleReading": "ආර් ද බිල්ස් ඉන්ක්ලූඩඩ්?"
      },
      {
        "word": "view",
        "reading": "වියූ",
        "meaning": "නැරඹීම",
        "example": "Could I view the apartment tomorrow?",
        "translation": "මට හෙට නිවස බලන්න පුළුවන්ද?",
        "exampleReading": "කුඩ් අයි වියූ දි අපාර්ට්මන්ට් ටුමොරෝ?"
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Ask “How much is the rent?” and “Are the bills included?”. Use “Could I view the apartment?” to arrange a visit.",
    "grammarTerms": [
      {
        "text": "How much is the rent per month?",
        "reading": "හවු මච් ඉස් ද රෙන්ට් පර් මන්ත්?",
        "meaning": "මාසික කුලිය කොපමණද?"
      }
    ],
    "examples": [
      {
        "text": "How much is the rent per month?",
        "reading": "හවු මච් ඉස් ද රෙන්ට් පර් මන්ත්?",
        "meaning": "මාසික කුලිය කොපමණද?"
      },
      {
        "text": "Are the bills included?",
        "reading": "ආර් ද බිල්ස් ඉන්ක්ලූඩඩ්?",
        "meaning": "බිල්පත් කුලියට ඇතුළත්ද?"
      },
      {
        "text": "The apartment is furnished.",
        "reading": "දි අපාර්ට්මන්ට් ඉස් ෆර්නිෂ්ට්.",
        "meaning": "නිවසේ ගෘහ භාණ්ඩ තිබෙනවා."
      },
      {
        "text": "Could I view the apartment tomorrow?",
        "reading": "කුඩ් අයි වියූ දි අපාර්ට්මන්ට් ටුමොරෝ?",
        "meaning": "මට හෙට නිවස බලන්න පුළුවන්ද?"
      }
    ],
    "dialogue": [
      {
        "text": "How much is the rent?",
        "reading": "හවු මච් ඉස් ද රෙන්ට්?",
        "meaning": "කුලිය කොපමණද?"
      },
      {
        "text": "Four hundred euros per month.",
        "reading": "ෆෝර් හන්ඩ්‍රඩ් යුරෝස් පර් මන්ත්.",
        "meaning": "මාසයකට යුරෝ හාරසියයයි."
      },
      {
        "text": "Are the bills included?",
        "reading": "ආර් ද බිල්ස් ඉන්ක්ලූඩඩ්?",
        "meaning": "බිල්පත් ඇතුළත්ද?"
      },
      {
        "text": "No, they are paid separately.",
        "reading": "නෝ, දෙයි ආර් පේඩ් සෙපරට්ලි.",
        "meaning": "නැහැ, ඒවා වෙනම ගෙවන්න ඕනෑ."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “How much is the rent per month?”",
      "audio": "How much is the rent per month?",
      "reading": "හවු මච් ඉස් ද රෙන්ට් පර් මන්ත්?",
      "options": [
        "මාසික කුලිය කොපමණද?",
        "බිල්පත් කුලියට ඇතුළත්ද?",
        "නිවසේ ගෘහ භාණ්ඩ තිබෙනවා."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose “rent”.",
        "options": [
          "කුලිය",
          "ඇප මුදල",
          "මහල"
        ],
        "answer": 0,
        "explanation": "rent = කුලිය"
      },
      {
        "prompt": "Choose “furnished”.",
        "options": [
          "ගෘහ භාණ්ඩ සහිත",
          "හිස්",
          "මිල අධික"
        ],
        "answer": 0,
        "explanation": "furnished = ගෘහ භාණ්ඩ සහිත"
      },
      {
        "prompt": "Ask whether bills are included.",
        "options": [
          "Are the bills included?",
          "Where is the bus?",
          "What time is it?"
        ],
        "answer": 0,
        "explanation": "බිල්පත් ඇතුළත්ද?"
      },
      {
        "prompt": "Ask to view the apartment.",
        "options": [
          "Could I view the apartment tomorrow?",
          "I can’t pay by card.",
          "The train is delayed."
        ],
        "answer": 0,
        "explanation": "මට හෙට නිවස බලන්න පුළුවන්ද?"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l49",
    "unit": "පරිසරය සහ ප්‍රතිචක්‍රීකරණය",
    "title": "A2 · Lesson 49 · Environment and recycling",
    "objective": "පරිසරයට හිතකර පුරුදු සහ අපද්‍රව්‍ය වෙන් කිරීම ගැන කතා කිරීම",
    "vocabulary": [
      {
        "word": "environment",
        "reading": "එන්වයරන්මන්ට්",
        "meaning": "පරිසරය",
        "example": "Less waste means a cleaner environment.",
        "translation": "අපද්‍රව්‍ය අඩු වීමෙන් පරිසරය පිරිසිදු වෙනවා.",
        "exampleReading": "ලෙස්ට් වේස්ට් මීන්ස් අ ක්ලීනර් එන්වයරන්මන්ට්."
      },
      {
        "word": "waste",
        "reading": "වේස්ට්",
        "meaning": "අපද්‍රව්‍ය",
        "example": "Less waste means a cleaner environment.",
        "translation": "අපද්‍රව්‍ය අඩු වීමෙන් පරිසරය පිරිසිදු වෙනවා.",
        "exampleReading": "ලෙස්ට් වේස්ට් මීන්ස් අ ක්ලීනර් එන්වයරන්මන්ට්."
      },
      {
        "word": "recycle",
        "reading": "රීසයිකල්",
        "meaning": "ප්‍රතිචක්‍රීකරණය කරන්න",
        "example": "We should recycle paper and plastic.",
        "translation": "අපි කඩදාසි සහ ප්ලාස්ටික් ප්‍රතිචක්‍රීකරණය කළ යුතුයි.",
        "exampleReading": "වී ෂුඩ් රීසයිකල් පේපර් ඇන්ඩ් ප්ලාස්ටික්."
      },
      {
        "word": "plastic",
        "reading": "ප්ලාස්ටික්",
        "meaning": "ප්ලාස්ටික්",
        "example": "We should recycle paper and plastic.",
        "translation": "අපි කඩදාසි සහ ප්ලාස්ටික් ප්‍රතිචක්‍රීකරණය කළ යුතුයි.",
        "exampleReading": "වී ෂුඩ් රීසයිකල් පේපර් ඇන්ඩ් ප්ලාස්ටික්."
      },
      {
        "word": "paper",
        "reading": "පේපර්",
        "meaning": "කඩදාසි",
        "example": "We should recycle paper and plastic.",
        "translation": "අපි කඩදාසි සහ ප්ලාස්ටික් ප්‍රතිචක්‍රීකරණය කළ යුතුයි.",
        "exampleReading": "වී ෂුඩ් රීසයිකල් පේපර් ඇන්ඩ් ප්ලාස්ටික්."
      },
      {
        "word": "glass",
        "reading": "ග්ලාස්",
        "meaning": "වීදුරු",
        "example": "We put glass in a separate bin.",
        "translation": "වීදුරු වෙනම බඳුනකට දමනවා.",
        "exampleReading": "වී පුට් ග්ලාස් ඉන් අ සෙපරට් බින්."
      },
      {
        "word": "save",
        "reading": "සේව්",
        "meaning": "ඉතිරි කර භාවිතා කරන්න",
        "example": "We should save water.",
        "translation": "අපි ජලය ඉතිරි කළ යුතුයි.",
        "exampleReading": "වී ෂුඩ් සේව් වෝටර්."
      },
      {
        "word": "pollution",
        "reading": "පොලූෂන්",
        "meaning": "දූෂණය",
        "example": "Less waste means a cleaner environment.",
        "translation": "අපද්‍රව්‍ය අඩු වීමෙන් පරිසරය පිරිසිදු වෙනවා.",
        "exampleReading": "ලෙස්ට් වේස්ට් මීන්ස් අ ක්ලීනර් එන්වයරන්මන්ට්."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Use the present simple for habits and facts. Give suggestions with “We should…” or “It is important to…”.",
    "grammarTerms": [
      {
        "text": "We should recycle paper and plastic.",
        "reading": "වී ෂුඩ් රීසයිකල් පේපර් ඇන්ඩ් ප්ලාස්ටික්.",
        "meaning": "අපි කඩදාසි සහ ප්ලාස්ටික් ප්‍රතිචක්‍රීකරණය කළ යුතුයි."
      }
    ],
    "examples": [
      {
        "text": "We should recycle paper and plastic.",
        "reading": "වී ෂුඩ් රීසයිකල් පේපර් ඇන්ඩ් ප්ලාස්ටික්.",
        "meaning": "අපි කඩදාසි සහ ප්ලාස්ටික් ප්‍රතිචක්‍රීකරණය කළ යුතුයි."
      },
      {
        "text": "We put glass in a separate bin.",
        "reading": "වී පුට් ග්ලාස් ඉන් අ සෙපරට් බින්.",
        "meaning": "වීදුරු වෙනම බඳුනකට දමනවා."
      },
      {
        "text": "We should save water.",
        "reading": "වී ෂුඩ් සේව් වෝටර්.",
        "meaning": "අපි ජලය ඉතිරි කළ යුතුයි."
      },
      {
        "text": "Less waste means a cleaner environment.",
        "reading": "ලෙස්ට් වේස්ට් මීන්ස් අ ක්ලීනර් එන්වයරන්මන්ට්.",
        "meaning": "අපද්‍රව්‍ය අඩු වීමෙන් පරිසරය පිරිසිදු වෙනවා."
      }
    ],
    "dialogue": [
      {
        "text": "How can we help the environment?",
        "reading": "හවු කැන් වී හෙල්ප් දි එන්වයරන්මන්ට්?",
        "meaning": "අපිට පරිසරයට උදව් කරන්න පුළුවන් කොහොමද?"
      },
      {
        "text": "We can recycle paper.",
        "reading": "වී කැන් රීසයිකල් පේපර්.",
        "meaning": "අපිට කඩදාසි ප්‍රතිචක්‍රීකරණය කරන්න පුළුවන්."
      },
      {
        "text": "And we should save water.",
        "reading": "ඇන්ඩ් වී ෂුඩ් සේව් වෝටර්.",
        "meaning": "ඒ වගේම ජලය ඉතිරි කළ යුතුයි."
      },
      {
        "text": "I agree. It is important.",
        "reading": "අයි අග්‍රී. ඉට් ඉස් ඉම්පෝටන්ට්.",
        "meaning": "එකඟයි. ඒක වැදගත්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “We should recycle paper and plastic.”",
      "audio": "We should recycle paper and plastic.",
      "reading": "වී ෂුඩ් රීසයිකල් පේපර් ඇන්ඩ් ප්ලාස්ටික්.",
      "options": [
        "අපි කඩදාසි සහ ප්ලාස්ටික් ප්‍රතිචක්‍රීකරණය කළ යුතුයි.",
        "වීදුරු වෙනම බඳුනකට දමනවා.",
        "අපි ජලය ඉතිරි කළ යුතුයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose “waste”.",
        "options": [
          "අපද්‍රව්‍ය",
          "ජලය",
          "වීදුරු"
        ],
        "answer": 0,
        "explanation": "waste = අපද්‍රව්‍ය"
      },
      {
        "prompt": "Choose “glass”.",
        "options": [
          "වීදුරු",
          "කඩදාසි",
          "ප්ලාස්ටික්"
        ],
        "answer": 0,
        "explanation": "glass = වීදුරු"
      },
      {
        "prompt": "Choose a suggestion.",
        "options": [
          "We should save water.",
          "The train is delayed.",
          "The rent is high."
        ],
        "answer": 0,
        "explanation": "අපි ජලය ඉතිරි කළ යුතුයි."
      },
      {
        "prompt": "Choose “pollution”.",
        "options": [
          "දූෂණය",
          "ප්‍රතිචක්‍රීකරණය",
          "පිටත්වීම"
        ],
        "answer": 0,
        "explanation": "pollution = දූෂණය"
      }
    ]
  }),
  () => ({
    "id": "en-a2-l50",
    "unit": "උත්සව සහ සම්ප්‍රදායන්",
    "title": "A2 · Lesson 50 · Celebrations and traditions",
    "objective": "උත්සවයක්, ආරාධනාවක් සහ සාමාන්‍ය සම්ප්‍රදායක් විස්තර කිරීම",
    "vocabulary": [
      {
        "word": "celebration",
        "reading": "සෙලිබ්‍රේෂන්",
        "meaning": "උත්සවය",
        "example": "The whole family gets together for the holiday.",
        "translation": "උත්සව දිනයේ මුළු පවුලම එකතු වෙනවා.",
        "exampleReading": "ද හෝල් ෆැමිලි ගෙට්ස් ටුගෙදර් ෆෝර් ද හොලිඩේ."
      },
      {
        "word": "holiday",
        "reading": "හොලිඩේ",
        "meaning": "නිවාඩු / උත්සව දිනය",
        "example": "The whole family gets together for the holiday.",
        "translation": "උත්සව දිනයේ මුළු පවුලම එකතු වෙනවා.",
        "exampleReading": "ද හෝල් ෆැමිලි ගෙට්ස් ටුගෙදර් ෆෝර් ද හොලිඩේ."
      },
      {
        "word": "tradition",
        "reading": "ට්‍රඩිෂන්",
        "meaning": "සම්ප්‍රදාය",
        "example": "Guests arrive in the afternoon.",
        "translation": "අමුත්තන් සවස පැමිණෙනවා.",
        "exampleReading": "ගෙස්ට්ස් අරයිව් ඉන් දි ආෆ්ටර්නූන්."
      },
      {
        "word": "gift",
        "reading": "ගිෆ්ට්",
        "meaning": "තෑග්ග",
        "example": "We bring a small gift for the host.",
        "translation": "අපි නිවසේ හිමිකරුට කුඩා තෑග්ගක් ගෙන එනවා.",
        "exampleReading": "වී බ්‍රිං අ ස්මෝල් ගිෆ්ට් ෆෝර් ද හෝස්ට්."
      },
      {
        "word": "guest",
        "reading": "ගෙස්ට්",
        "meaning": "අමුත්තා",
        "example": "Guests arrive in the afternoon.",
        "translation": "අමුත්තන් සවස පැමිණෙනවා.",
        "exampleReading": "ගෙස්ට්ස් අරයිව් ඉන් දි ආෆ්ටර්නූන්."
      },
      {
        "word": "celebrate",
        "reading": "සෙලිබ්‍රේට්",
        "meaning": "සමරන්න",
        "example": "We usually prepare special food.",
        "translation": "අපි සාමාන්‍යයෙන් විශේෂ ආහාර සූදානම් කරනවා.",
        "exampleReading": "වී යූෂුවලි ප්‍රිපෙයාර් ස්පෙෂල් ෆූඩ්."
      },
      {
        "word": "invitation",
        "reading": "ඉන්විටේෂන්",
        "meaning": "ආරාධනා පත්‍රය",
        "example": "Guests arrive in the afternoon.",
        "translation": "අමුත්තන් සවස පැමිණෙනවා.",
        "exampleReading": "ගෙස්ට්ස් අරයිව් ඉන් දි ආෆ්ටර්නූන්."
      },
      {
        "word": "family",
        "reading": "ෆැමිලි",
        "meaning": "පවුල",
        "example": "The whole family gets together for the holiday.",
        "translation": "උත්සව දිනයේ මුළු පවුලම එකතු වෙනවා.",
        "exampleReading": "ද හෝල් ෆැමිලි ගෙට්ස් ටුගෙදර් ෆෝර් ද හොලිඩේ."
      }
    ],
    "grammarTitle": "Grammar",
    "grammar": "Describe traditions with the present simple and frequency words such as “usually” and “often”. Use “During the holiday…” to explain what people do.",
    "grammarTerms": [
      {
        "text": "The whole family gets together for the holiday.",
        "reading": "ද හෝල් ෆැමිලි ගෙට්ස් ටුගෙදර් ෆෝර් ද හොලිඩේ.",
        "meaning": "උත්සව දිනයේ මුළු පවුලම එකතු වෙනවා."
      }
    ],
    "examples": [
      {
        "text": "The whole family gets together for the holiday.",
        "reading": "ද හෝල් ෆැමිලි ගෙට්ස් ටුගෙදර් ෆෝර් ද හොලිඩේ.",
        "meaning": "උත්සව දිනයේ මුළු පවුලම එකතු වෙනවා."
      },
      {
        "text": "We usually prepare special food.",
        "reading": "වී යූෂුවලි ප්‍රිපෙයාර් ස්පෙෂල් ෆූඩ්.",
        "meaning": "අපි සාමාන්‍යයෙන් විශේෂ ආහාර සූදානම් කරනවා."
      },
      {
        "text": "Guests arrive in the afternoon.",
        "reading": "ගෙස්ට්ස් අරයිව් ඉන් දි ආෆ්ටර්නූන්.",
        "meaning": "අමුත්තන් සවස පැමිණෙනවා."
      },
      {
        "text": "We bring a small gift for the host.",
        "reading": "වී බ්‍රිං අ ස්මෝල් ගිෆ්ට් ෆෝර් ද හෝස්ට්.",
        "meaning": "අපි නිවසේ හිමිකරුට කුඩා තෑග්ගක් ගෙන එනවා."
      }
    ],
    "dialogue": [
      {
        "text": "How do you celebrate this holiday?",
        "reading": "හවු ඩූ යූ සෙලිබ්‍රේට් දිස් හොලිඩේ?",
        "meaning": "ඔබ මේ උත්සවය සමරන්නේ කොහොමද?"
      },
      {
        "text": "We get together with our family.",
        "reading": "වී ගෙට් ටුගෙදර් විත් අවර් ෆැමිලි.",
        "meaning": "අපි පවුලේ අය සමඟ එකතු වෙනවා."
      },
      {
        "text": "Do you bring gifts?",
        "reading": "ඩූ යූ බ්‍රිං ගිෆ්ට්ස්?",
        "meaning": "ඔබ තෑගි ගෙන එනවාද?"
      },
      {
        "text": "Yes, we usually bring a small gift.",
        "reading": "යෙස්, වී යූෂුවලි බ්‍රිං අ ස්මෝල් ගිෆ්ට්.",
        "meaning": "ඔව්, අපි සාමාන්‍යයෙන් කුඩා තෑග්ගක් ගෙන එනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the meaning: “The whole family gets together for the holiday.”",
      "audio": "The whole family gets together for the holiday.",
      "reading": "ද හෝල් ෆැමිලි ගෙට්ස් ටුගෙදර් ෆෝර් ද හොලිඩේ.",
      "options": [
        "උත්සව දිනයේ මුළු පවුලම එකතු වෙනවා.",
        "අපි සාමාන්‍යයෙන් විශේෂ ආහාර සූදානම් කරනවා.",
        "අමුත්තන් සවස පැමිණෙනවා."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose “tradition”.",
        "options": [
          "සම්ප්‍රදාය",
          "අමුත්තා",
          "තෑග්ග"
        ],
        "answer": 0,
        "explanation": "tradition = සම්ප්‍රදාය"
      },
      {
        "prompt": "Choose “gift”.",
        "options": [
          "තෑග්ග",
          "උත්සවය",
          "පවුල"
        ],
        "answer": 0,
        "explanation": "gift = තෑග්ග"
      },
      {
        "prompt": "Choose “usually”.",
        "options": [
          "usually",
          "never",
          "tomorrow"
        ],
        "answer": 0,
        "explanation": "usually = සාමාන්‍යයෙන්"
      },
      {
        "prompt": "Choose the sentence about a family gathering.",
        "options": [
          "The whole family gets together for the holiday.",
          "The train is twenty minutes late.",
          "The apartment is on the third floor."
        ],
        "answer": 0,
        "explanation": "උත්සව දිනයේ මුළු පවුලම එකතු වෙනවා."
      }
    ]
  })
];
export const LESSON_COUNT = lessonFactories.length;
export function getLesson(index) {
  if (!Number.isInteger(index) || index < 0 || index >= LESSON_COUNT) return null;
  return lessonFactories[index]();
}
export function forEachLesson(callback) {
  for (let index = 0; index < LESSON_COUNT; index += 1) callback(lessonFactories[index](), index);
}
