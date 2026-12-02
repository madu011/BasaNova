// Lazy BasaNova lesson data: lesson objects are created only when getLesson(index) is called.
const lessonFactories = [
  () => ({
    "id": "en-b2-l1",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 1 · Arguments and counterarguments",
    "objective": "Present a position with reasons and respond respectfully to counterarguments.",
    "vocabulary": [
      {
        "word": "argument",
        "reading": "ආර්ගියුමන්ට්",
        "meaning": "තර්කය",
        "example": "I understand that argument; however, evidence is missing.",
        "exampleReading": "අයි අන්ඩර්ස්ටෑන්ඩ් දැට් ආර්ගියුමන්ට්; හවෙවර්, එවිඩන්ස් ඉස් මිසිං.",
        "translation": "ඒ තර්කය මට තේරෙනවා, නමුත් සාධක අඩුයි."
      },
      {
        "word": "evidence",
        "reading": "එවිඩන්ස්",
        "meaning": "සාධකය",
        "example": "I understand that argument; however, evidence is missing.",
        "exampleReading": "අයි අන්ඩර්ස්ටෑන්ඩ් දැට් ආර්ගියුමන්ට්; හවෙවර්, එවිඩන්ස් ඉස් මිසිං.",
        "translation": "ඒ තර්කය මට තේරෙනවා, නමුත් සාධක අඩුයි."
      },
      {
        "word": "objection",
        "reading": "අබ්ජෙක්ෂන්",
        "meaning": "විරෝධතාව",
        "example": "Nevertheless, we should consider the long-term effects.",
        "exampleReading": "නෙවර්දලෙස්, වී ෂුඩ් කන්සිඩර් දි ලෝන්ග් ටර්ම් ඉෆෙක්ට්ස්.",
        "translation": "එසේ වුවත් දිගුකාලීන ප්‍රතිඵල සලකා බැලිය යුතුයි."
      },
      {
        "word": "concession",
        "reading": "කන්සෙෂන්",
        "meaning": "පිළිගැනීම",
        "example": "Ultimately, the decision must be based on facts.",
        "exampleReading": "අල්ටිමට්ලි, දි ඩිසිෂන් මස්ට් බී බේස්ඩ් ඔන් ෆැක්ට්ස්.",
        "translation": "අවසානයේ තීරණය කරුණු මත පදනම් විය යුතුයි."
      },
      {
        "word": "perspective",
        "reading": "පර්ස්පෙක්ටිව්",
        "meaning": "දෘෂ්ටිකෝණය",
        "example": "I believe the proposal is useful, but there are risks.",
        "exampleReading": "අයි බිලීව් දි ප්‍රපෝසල් ඉස් යූස්ෆුල්, බට් දෙයාර් ආ රිස්ක්ස්.",
        "translation": "යෝජනාව ප්‍රයෝජනවත් කියලා මම හිතනවා, නමුත් අවදානම්ත් තියෙනවා."
      },
      {
        "word": "reasonable",
        "reading": "රීසනබල්",
        "meaning": "සාධාරණ",
        "example": "I understand that argument; however, evidence is missing.",
        "exampleReading": "අයි අන්ඩර්ස්ටෑන්ඩ් දැට් ආර්ගියුමන්ට්; හවෙවර්, එවිඩන්ස් ඉස් මිසිං.",
        "translation": "ඒ තර්කය මට තේරෙනවා, නමුත් සාධක අඩුයි."
      },
      {
        "word": "nevertheless",
        "reading": "නෙවර්දලෙස්",
        "meaning": "එසේ වුවත්",
        "example": "Nevertheless, we should consider the long-term effects.",
        "exampleReading": "නෙවර්දලෙස්, වී ෂුඩ් කන්සිඩර් දි ලෝන්ග් ටර්ම් ඉෆෙක්ට්ස්.",
        "translation": "එසේ වුවත් දිගුකාලීන ප්‍රතිඵල සලකා බැලිය යුතුයි."
      },
      {
        "word": "conclusion",
        "reading": "කන්ක්ලූෂන්",
        "meaning": "නිගමනය",
        "example": "Ultimately, the decision must be based on facts.",
        "exampleReading": "අල්ටිමට්ලි, දි ඩිසිෂන් මස්ට් බී බේස්ඩ් ඔන් ෆැක්ට්ස්.",
        "translation": "අවසානයේ තීරණය කරුණු මත පදනම් විය යුතුයි."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use although, nevertheless and despite to concede a point before stating your position.",
    "grammarTerms": [
      {
        "text": "I believe the proposal is useful, but there are risks.",
        "reading": "අයි බිලීව් දි ප්‍රපෝසල් ඉස් යූස්ෆුල්, බට් දෙයාර් ආ රිස්ක්ස්.",
        "meaning": "යෝජනාව ප්‍රයෝජනවත් කියලා මම හිතනවා, නමුත් අවදානම්ත් තියෙනවා."
      }
    ],
    "examples": [
      {
        "text": "I believe the proposal is useful, but there are risks.",
        "reading": "අයි බිලීව් දි ප්‍රපෝසල් ඉස් යූස්ෆුල්, බට් දෙයාර් ආ රිස්ක්ස්.",
        "meaning": "යෝජනාව ප්‍රයෝජනවත් කියලා මම හිතනවා, නමුත් අවදානම්ත් තියෙනවා."
      },
      {
        "text": "I understand that argument; however, evidence is missing.",
        "reading": "අයි අන්ඩර්ස්ටෑන්ඩ් දැට් ආර්ගියුමන්ට්; හවෙවර්, එවිඩන්ස් ඉස් මිසිං.",
        "meaning": "ඒ තර්කය මට තේරෙනවා, නමුත් සාධක අඩුයි."
      },
      {
        "text": "Nevertheless, we should consider the long-term effects.",
        "reading": "නෙවර්දලෙස්, වී ෂුඩ් කන්සිඩර් දි ලෝන්ග් ටර්ම් ඉෆෙක්ට්ස්.",
        "meaning": "එසේ වුවත් දිගුකාලීන ප්‍රතිඵල සලකා බැලිය යුතුයි."
      },
      {
        "text": "Ultimately, the decision must be based on facts.",
        "reading": "අල්ටිමට්ලි, දි ඩිසිෂන් මස්ට් බී බේස්ඩ් ඔන් ෆැක්ට්ස්.",
        "meaning": "අවසානයේ තීරණය කරුණු මත පදනම් විය යුතුයි."
      }
    ],
    "dialogue": [
      {
        "text": "I believe the proposal is useful, but there are risks.",
        "reading": "අයි බිලීව් දි ප්‍රපෝසල් ඉස් යූස්ෆුල්, බට් දෙයාර් ආ රිස්ක්ස්.",
        "meaning": "යෝජනාව ප්‍රයෝජනවත් කියලා මම හිතනවා, නමුත් අවදානම්ත් තියෙනවා."
      },
      {
        "text": "I understand that argument; however, evidence is missing.",
        "reading": "අයි අන්ඩර්ස්ටෑන්ඩ් දැට් ආර්ගියුමන්ට්; හවෙවර්, එවිඩන්ස් ඉස් මිසිං.",
        "meaning": "ඒ තර්කය මට තේරෙනවා, නමුත් සාධක අඩුයි."
      },
      {
        "text": "Nevertheless, we should consider the long-term effects.",
        "reading": "නෙවර්දලෙස්, වී ෂුඩ් කන්සිඩර් දි ලෝන්ග් ටර්ම් ඉෆෙක්ට්ස්.",
        "meaning": "එසේ වුවත් දිගුකාලීන ප්‍රතිඵල සලකා බැලිය යුතුයි."
      },
      {
        "text": "Ultimately, the decision must be based on facts.",
        "reading": "අල්ටිමට්ලි, දි ඩිසිෂන් මස්ට් බී බේස්ඩ් ඔන් ෆැක්ට්ස්.",
        "meaning": "අවසානයේ තීරණය කරුණු මත පදනම් විය යුතුයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "I understand that argument; however, evidence is missing.",
      "reading": "අයි අන්ඩර්ස්ටෑන්ඩ් දැට් ආර්ගියුමන්ට්; හවෙවර්, එවිඩන්ස් ඉස් මිසිං.",
      "options": [
        "ඒ තර්කය මට තේරෙනවා, නමුත් සාධක අඩුයි.",
        "තර්කය හොඳයි, නමුත් එය තහවුරු කිරීමට තවත් සාක්ෂි අවශ්‍යයි.",
        "එසේ වුවත් දිගුකාලීන ප්‍රතිඵල සලකා බැලිය යුතුයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “argument”.",
        "options": [
          "තර්කය",
          "සාධකය",
          "පිළිගැනීම",
          "සාධාරණ"
        ],
        "answer": 0,
        "explanation": "argument = තර්කය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “objection”.",
        "options": [
          "පිළිගැනීම",
          "විරෝධතාව",
          "සාධාරණ",
          "නිගමනය"
        ],
        "answer": 1,
        "explanation": "objection = විරෝධතාව"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “perspective”.",
        "options": [
          "සාධාරණ",
          "නිගමනය",
          "දෘෂ්ටිකෝණය",
          "සාධකය"
        ],
        "answer": 2,
        "explanation": "perspective = දෘෂ්ටිකෝණය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “nevertheless”.",
        "options": [
          "නිගමනය",
          "සාධකය",
          "පිළිගැනීම",
          "එසේ වුවත්"
        ],
        "answer": 3,
        "explanation": "nevertheless = එසේ වුවත්"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l2",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 2 · Negotiations and agreements",
    "objective": "Negotiate options and reach an agreement that works for both sides.",
    "vocabulary": [
      {
        "word": "negotiation",
        "reading": "නිගෝෂියේෂන්",
        "meaning": "සාකච්ඡා",
        "example": "I suggest that we divide the costs equally.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී ඩිවයිඩ් දි කොස්ට්ස් ඊක්වලි.",
        "translation": "වියදම් සමානව බෙදමු කියලා මම යෝජනා කරනවා."
      },
      {
        "word": "agreement",
        "reading": "අග්‍රීමන්ට්",
        "meaning": "ගිවිසුම",
        "example": "If you accept this condition, we can sign the agreement.",
        "exampleReading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කැන් සයින් දි අග්‍රීමන්ට්.",
        "translation": "ඔබ මේ කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි."
      },
      {
        "word": "compromise",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "සම්මුතිය",
        "example": "If you accept this condition, we can sign the agreement.",
        "exampleReading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කැන් සයින් දි අග්‍රීමන්ට්.",
        "translation": "ඔබ මේ කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි."
      },
      {
        "word": "condition",
        "reading": "කන්ඩිෂන්",
        "meaning": "කොන්දේසිය",
        "example": "If you accept this condition, we can sign the agreement.",
        "exampleReading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කැන් සයින් දි අග්‍රීමන්ට්.",
        "translation": "ඔබ මේ කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි."
      },
      {
        "word": "deadline",
        "reading": "ඩෙඩ්ලයින්",
        "meaning": "අවසන් දිනය",
        "example": "Could we extend the deadline by two days?",
        "exampleReading": "කුඩ් වී එක්ස්ටෙන්ඩ් දි ඩෙඩ්ලයින් බයි ටූ ඩේස්?",
        "translation": "අවසන් දිනය දවස් දෙකකින් දිගු කරන්න පුළුවන්ද?"
      },
      {
        "word": "proposal",
        "reading": "ප්‍රපෝසල්",
        "meaning": "යෝජනාව",
        "example": "Could we extend the deadline by two days?",
        "exampleReading": "කුඩ් වී එක්ස්ටෙන්ඩ් දි ඩෙඩ්ලයින් බයි ටූ ඩේස්?",
        "translation": "අවසන් දිනය දවස් දෙකකින් දිගු කරන්න පුළුවන්ද?"
      },
      {
        "word": "budget",
        "reading": "බජට්",
        "meaning": "අයවැය",
        "example": "If you accept this condition, we can sign the agreement.",
        "exampleReading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කැන් සයින් දි අග්‍රීමන්ට්.",
        "translation": "ඔබ මේ කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි."
      },
      {
        "word": "flexible",
        "reading": "ෆ්ලෙක්සිබල්",
        "meaning": "නම්‍යශීලී",
        "example": "I think we have found a solution that suits everyone.",
        "exampleReading": "අයි තින්ක් වී හැව් ෆවුන්ඩ් අ සොලූෂන් දැට් සූට්ස් එව්රිවන්.",
        "translation": "හැමෝටම ගැළපෙන විසඳුමක් අපි හොයාගත්තා කියලා මට හිතෙනවා."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use conditional language such as could, would and might to make proposals tactful.",
    "grammarTerms": [
      {
        "text": "I suggest that we divide the costs equally.",
        "reading": "අයි සජෙස්ට් දැට් වී ඩිවයිඩ් දි කොස්ට්ස් ඊක්වලි.",
        "meaning": "වියදම් සමානව බෙදමු කියලා මම යෝජනා කරනවා."
      }
    ],
    "examples": [
      {
        "text": "I suggest that we divide the costs equally.",
        "reading": "අයි සජෙස්ට් දැට් වී ඩිවයිඩ් දි කොස්ට්ස් ඊක්වලි.",
        "meaning": "වියදම් සමානව බෙදමු කියලා මම යෝජනා කරනවා."
      },
      {
        "text": "Could we extend the deadline by two days?",
        "reading": "කුඩ් වී එක්ස්ටෙන්ඩ් දි ඩෙඩ්ලයින් බයි ටූ ඩේස්?",
        "meaning": "අවසන් දිනය දවස් දෙකකින් දිගු කරන්න පුළුවන්ද?"
      },
      {
        "text": "If you accept this condition, we can sign the agreement.",
        "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කැන් සයින් දි අග්‍රීමන්ට්.",
        "meaning": "ඔබ මේ කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි."
      },
      {
        "text": "I think we have found a solution that suits everyone.",
        "reading": "අයි තින්ක් වී හැව් ෆවුන්ඩ් අ සොලූෂන් දැට් සූට්ස් එව්රිවන්.",
        "meaning": "හැමෝටම ගැළපෙන විසඳුමක් අපි හොයාගත්තා කියලා මට හිතෙනවා."
      }
    ],
    "dialogue": [
      {
        "text": "I suggest that we divide the costs equally.",
        "reading": "අයි සජෙස්ට් දැට් වී ඩිවයිඩ් දි කොස්ට්ස් ඊක්වලි.",
        "meaning": "වියදම් සමානව බෙදමු කියලා මම යෝජනා කරනවා."
      },
      {
        "text": "Could we extend the deadline by two days?",
        "reading": "කුඩ් වී එක්ස්ටෙන්ඩ් දි ඩෙඩ්ලයින් බයි ටූ ඩේස්?",
        "meaning": "අවසන් දිනය දවස් දෙකකින් දිගු කරන්න පුළුවන්ද?"
      },
      {
        "text": "If you accept this condition, we can sign the agreement.",
        "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කැන් සයින් දි අග්‍රීමන්ට්.",
        "meaning": "ඔබ මේ කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි."
      },
      {
        "text": "I think we have found a solution that suits everyone.",
        "reading": "අයි තින්ක් වී හැව් ෆවුන්ඩ් අ සොලූෂන් දැට් සූට්ස් එව්රිවන්.",
        "meaning": "හැමෝටම ගැළපෙන විසඳුමක් අපි හොයාගත්තා කියලා මට හිතෙනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "Could we extend the deadline by two days?",
      "reading": "කුඩ් වී එක්ස්ටෙන්ඩ් දි ඩෙඩ්ලයින් බයි ටූ ඩේස්?",
      "options": [
        "අවසන් දිනය දවස් දෙකකින් දිගු කරන්න පුළුවන්ද?",
        "ඔබ මේ කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි.",
        "හැමෝටම ගැළපෙන විසඳුමක් අපි හොයාගත්තා කියලා මට හිතෙනවා."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “agreement”.",
        "options": [
          "සම්මුතිය",
          "ගිවිසුම",
          "අවසන් දිනය",
          "අයවැය"
        ],
        "answer": 1,
        "explanation": "agreement = ගිවිසුම"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “condition”.",
        "options": [
          "අවසන් දිනය",
          "අයවැය",
          "කොන්දේසිය",
          "සාකච්ඡා"
        ],
        "answer": 2,
        "explanation": "condition = කොන්දේසිය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “proposal”.",
        "options": [
          "අයවැය",
          "සාකච්ඡා",
          "සම්මුතිය",
          "යෝජනාව"
        ],
        "answer": 3,
        "explanation": "proposal = යෝජනාව"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “flexible”.",
        "options": [
          "නම්‍යශීලී",
          "සාකච්ඡා",
          "සම්මුතිය",
          "අවසන් දිනය"
        ],
        "answer": 0,
        "explanation": "flexible = නම්‍යශීලී"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l3",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 3 · Leadership and feedback",
    "objective": "Give constructive feedback and lead a team in a professional setting.",
    "vocabulary": [
      {
        "word": "leadership",
        "reading": "ලීඩර්ෂිප්",
        "meaning": "නායකත්වය",
        "example": "I appreciate your effort, but the report needs to be more precise.",
        "exampleReading": "අයි අප්‍රීෂියේට් යෝර් එෆර්ට්, බට් දි රිපෝර්ට් නීඩ්ස් ටු බී මෝර් ප්‍රිසයිස්.",
        "translation": "ඔබේ උත්සාහය අගය කරනවා, නමුත් වාර්තාව තවත් නිවැරදි විය යුතුයි."
      },
      {
        "word": "feedback",
        "reading": "ෆීඩ්බැක්",
        "meaning": "ප්‍රතිචාර",
        "example": "It is important that everyone understands their responsibility.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් දැට් එව්රිවන් අන්ඩර්ස්ටෑන්ඩ්ස් දෙයාර් රිස්පොන්සිබිලිටි.",
        "translation": "අපි හැමෝම අපේ වගකීම තේරුම් ගැනීම වැදගත්."
      },
      {
        "word": "responsibility",
        "reading": "රිස්පොන්සිබිලිටි",
        "meaning": "වගකීම",
        "example": "It is important that everyone understands their responsibility.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් දැට් එව්රිවන් අන්ඩර්ස්ටෑන්ඩ්ස් දෙයාර් රිස්පොන්සිබිලිටි.",
        "translation": "අපි හැමෝම අපේ වගකීම තේරුම් ගැනීම වැදගත්."
      },
      {
        "word": "initiative",
        "reading": "ඉනිෂියේටිව්",
        "meaning": "මුලපිරීම",
        "example": "A good leader listens to the team and gives clear guidance.",
        "exampleReading": "අ ගුඩ් ලීඩර් ලිසන්ස් ටු දි ටීම් ඇන්ඩ් ගිව්ස් ක්ලියර් ගයිඩන්ස්.",
        "translation": "හොඳ නායකයෙක් කණ්ඩායමට සවන්දී පැහැදිලි මඟපෙන්වීම් ලබාදෙනවා."
      },
      {
        "word": "performance",
        "reading": "පර්ෆෝමන්ස්",
        "meaning": "කාර්ය සාධනය",
        "example": "I appreciate your effort, but the report needs to be more precise.",
        "exampleReading": "අයි අප්‍රීෂියේට් යෝර් එෆර්ට්, බට් දි රිපෝර්ට් නීඩ්ස් ටු බී මෝර් ප්‍රිසයිස්.",
        "translation": "ඔබේ උත්සාහය අගය කරනවා, නමුත් වාර්තාව තවත් නිවැරදි විය යුතුයි."
      },
      {
        "word": "support",
        "reading": "සපෝර්ට්",
        "meaning": "සහාය",
        "example": "It is important that everyone understands their responsibility.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් දැට් එව්රිවන් අන්ඩර්ස්ටෑන්ඩ්ස් දෙයාර් රිස්පොන්සිබිලිටි.",
        "translation": "අපි හැමෝම අපේ වගකීම තේරුම් ගැනීම වැදගත්."
      },
      {
        "word": "improvement",
        "reading": "ඉම්ප්‍රූව්මන්ට්",
        "meaning": "දියුණුව",
        "example": "I suggest short weekly meetings to review progress.",
        "exampleReading": "අයි සජෙස්ට් ෂෝර්ට් වීක්ලි මීටින්ග්ස් ටු රිවියු ප්‍රොග්‍රෙස්.",
        "translation": "ප්‍රගතිය සමාලෝචනයට සතිපතා කෙටි රැස්වීම් යෝජනා කරනවා."
      },
      {
        "word": "teamwork",
        "reading": "ටීම්වර්ක්",
        "meaning": "කණ්ඩායම් වැඩ",
        "example": "A good leader listens to the team and gives clear guidance.",
        "exampleReading": "අ ගුඩ් ලීඩර් ලිසන්ස් ටු දි ටීම් ඇන්ඩ් ගිව්ස් ක්ලියර් ගයිඩන්ස්.",
        "translation": "හොඳ නායකයෙක් කණ්ඩායමට සවන්දී පැහැදිලි මඟපෙන්වීම් ලබාදෙනවා."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use diplomatic language, specific examples and actionable suggestions when giving feedback.",
    "grammarTerms": [
      {
        "text": "I appreciate your effort, but the report needs to be more precise.",
        "reading": "අයි අප්‍රීෂියේට් යෝර් එෆර්ට්, බට් දි රිපෝර්ට් නීඩ්ස් ටු බී මෝර් ප්‍රිසයිස්.",
        "meaning": "ඔබේ උත්සාහය අගය කරනවා, නමුත් වාර්තාව තවත් නිවැරදි විය යුතුයි."
      }
    ],
    "examples": [
      {
        "text": "I appreciate your effort, but the report needs to be more precise.",
        "reading": "අයි අප්‍රීෂියේට් යෝර් එෆර්ට්, බට් දි රිපෝර්ට් නීඩ්ස් ටු බී මෝර් ප්‍රිසයිස්.",
        "meaning": "ඔබේ උත්සාහය අගය කරනවා, නමුත් වාර්තාව තවත් නිවැරදි විය යුතුයි."
      },
      {
        "text": "It is important that everyone understands their responsibility.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් දැට් එව්රිවන් අන්ඩර්ස්ටෑන්ඩ්ස් දෙයාර් රිස්පොන්සිබිලිටි.",
        "meaning": "අපි හැමෝම අපේ වගකීම තේරුම් ගැනීම වැදගත්."
      },
      {
        "text": "I suggest short weekly meetings to review progress.",
        "reading": "අයි සජෙස්ට් ෂෝර්ට් වීක්ලි මීටින්ග්ස් ටු රිවියු ප්‍රොග්‍රෙස්.",
        "meaning": "ප්‍රගතිය සමාලෝචනයට සතිපතා කෙටි රැස්වීම් යෝජනා කරනවා."
      },
      {
        "text": "A good leader listens to the team and gives clear guidance.",
        "reading": "අ ගුඩ් ලීඩර් ලිසන්ස් ටු දි ටීම් ඇන්ඩ් ගිව්ස් ක්ලියර් ගයිඩන්ස්.",
        "meaning": "හොඳ නායකයෙක් කණ්ඩායමට සවන්දී පැහැදිලි මඟපෙන්වීම් ලබාදෙනවා."
      }
    ],
    "dialogue": [
      {
        "text": "I appreciate your effort, but the report needs to be more precise.",
        "reading": "අයි අප්‍රීෂියේට් යෝර් එෆර්ට්, බට් දි රිපෝර්ට් නීඩ්ස් ටු බී මෝර් ප්‍රිසයිස්.",
        "meaning": "ඔබේ උත්සාහය අගය කරනවා, නමුත් වාර්තාව තවත් නිවැරදි විය යුතුයි."
      },
      {
        "text": "It is important that everyone understands their responsibility.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් දැට් එව්රිවන් අන්ඩර්ස්ටෑන්ඩ්ස් දෙයාර් රිස්පොන්සිබිලිටි.",
        "meaning": "අපි හැමෝම අපේ වගකීම තේරුම් ගැනීම වැදගත්."
      },
      {
        "text": "I suggest short weekly meetings to review progress.",
        "reading": "අයි සජෙස්ට් ෂෝර්ට් වීක්ලි මීටින්ග්ස් ටු රිවියු ප්‍රොග්‍රෙස්.",
        "meaning": "ප්‍රගතිය සමාලෝචනයට සතිපතා කෙටි රැස්වීම් යෝජනා කරනවා."
      },
      {
        "text": "A good leader listens to the team and gives clear guidance.",
        "reading": "අ ගුඩ් ලීඩර් ලිසන්ස් ටු දි ටීම් ඇන්ඩ් ගිව්ස් ක්ලියර් ගයිඩන්ස්.",
        "meaning": "හොඳ නායකයෙක් කණ්ඩායමට සවන්දී පැහැදිලි මඟපෙන්වීම් ලබාදෙනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "It is important that everyone understands their responsibility.",
      "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් දැට් එව්රිවන් අන්ඩර්ස්ටෑන්ඩ්ස් දෙයාර් රිස්පොන්සිබිලිටි.",
      "options": [
        "අපි හැමෝම අපේ වගකීම තේරුම් ගැනීම වැදගත්.",
        "හොඳ නායකයෙක් කණ්ඩායමට සවන්දී පැහැදිලි මඟපෙන්වීම් ලබාදෙනවා.",
        "ඔබේ උත්සාහය අගය කරනවා, නමුත් වාර්තාව තවත් නිවැරදි විය යුතුයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “responsibility”.",
        "options": [
          "මුලපිරීම",
          "සහාය",
          "වගකීම",
          "කණ්ඩායම් වැඩ"
        ],
        "answer": 2,
        "explanation": "responsibility = වගකීම"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “performance”.",
        "options": [
          "සහාය",
          "කණ්ඩායම් වැඩ",
          "ප්‍රතිචාර",
          "කාර්ය සාධනය"
        ],
        "answer": 3,
        "explanation": "performance = කාර්ය සාධනය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “improvement”.",
        "options": [
          "දියුණුව",
          "කණ්ඩායම් වැඩ",
          "ප්‍රතිචාර",
          "මුලපිරීම"
        ],
        "answer": 0,
        "explanation": "improvement = දියුණුව"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “leadership”.",
        "options": [
          "ප්‍රතිචාර",
          "නායකත්වය",
          "මුලපිරීම",
          "සහාය"
        ],
        "answer": 1,
        "explanation": "leadership = නායකත්වය"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l4",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 4 · Urban development and social change",
    "objective": "Compare the benefits, costs and social effects of urban development.",
    "vocabulary": [
      {
        "word": "urbanization",
        "reading": "අර්බනයිසේෂන්",
        "meaning": "නාගරීකරණය",
        "example": "The city is expanding quickly, so infrastructure investment is necessary.",
        "exampleReading": "දි සිටි ඉස් එක්ස්පෑන්ඩිං ක්වික්ලි, සෝ ඉන්ෆ්‍රාස්ට්‍රක්චර් ඉන්වෙස්ට්මන්ට් ඉස් නෙසෙසරි.",
        "translation": "නගරය ඉක්මනින් පැතිරෙන නිසා යටිතල පහසුකම්වල ආයෝජනය අවශ්‍යයි."
      },
      {
        "word": "infrastructure",
        "reading": "ඉන්ෆ්‍රාස්ට්‍රක්චර්",
        "meaning": "යටිතල පහසුකම්",
        "example": "The city is expanding quickly, so infrastructure investment is necessary.",
        "exampleReading": "දි සිටි ඉස් එක්ස්පෑන්ඩිං ක්වික්ලි, සෝ ඉන්ෆ්‍රාස්ට්‍රක්චර් ඉන්වෙස්ට්මන්ට් ඉස් නෙසෙසරි.",
        "translation": "නගරය ඉක්මනින් පැතිරෙන නිසා යටිතල පහසුකම්වල ආයෝජනය අවශ්‍යයි."
      },
      {
        "word": "housing",
        "reading": "හවුසිං",
        "meaning": "නිවාස",
        "example": "Population growth increases demand for housing.",
        "exampleReading": "පොපියුලේෂන් ග්‍රෝත් ඉන්ක්‍රීසස් ඩිමාන්ඩ් ෆෝර් හවුසිං.",
        "translation": "ජනගහනය වැඩිවීම නිවාස ඉල්ලුම වැඩි කරනවා."
      },
      {
        "word": "inequality",
        "reading": "ඉනීක්වොලිටි",
        "meaning": "අසමානතාව",
        "example": "Better public transport can reduce traffic congestion.",
        "exampleReading": "බෙටර් පබ්ලික් ට්‍රාන්ස්පෝර්ට් කැන් රිඩියුස් ට්‍රැෆික් කන්ජෙස්චන්.",
        "translation": "හොඳ පොදු ප්‍රවාහනයෙන් රථවාහන තදබදය අඩු කළ හැකියි."
      },
      {
        "word": "population",
        "reading": "පොපියුලේෂන්",
        "meaning": "ජනගහනය",
        "example": "Population growth increases demand for housing.",
        "exampleReading": "පොපියුලේෂන් ග්‍රෝත් ඉන්ක්‍රීසස් ඩිමාන්ඩ් ෆෝර් හවුසිං.",
        "translation": "ජනගහනය වැඩිවීම නිවාස ඉල්ලුම වැඩි කරනවා."
      },
      {
        "word": "investment",
        "reading": "ඉන්වෙස්ට්මන්ට්",
        "meaning": "ආයෝජනය",
        "example": "The city is expanding quickly, so infrastructure investment is necessary.",
        "exampleReading": "දි සිටි ඉස් එක්ස්පෑන්ඩිං ක්වික්ලි, සෝ ඉන්ෆ්‍රාස්ට්‍රක්චර් ඉන්වෙස්ට්මන්ට් ඉස් නෙසෙසරි.",
        "translation": "නගරය ඉක්මනින් පැතිරෙන නිසා යටිතල පහසුකම්වල ආයෝජනය අවශ්‍යයි."
      },
      {
        "word": "accessibility",
        "reading": "ඇක්සෙසිබිලිටි",
        "meaning": "ප්‍රවේශ පහසුව",
        "example": "However, development does not benefit all citizens equally.",
        "exampleReading": "හවෙවර්, ඩිවෙලප්මන්ට් ඩස් නොට් බෙනිෆිට් ඕල් සිටිසන්ස් ඊක්වලි.",
        "translation": "කෙසේ වෙතත් සංවර්ධනය සියලු පුරවැසියන්ට සමානව ප්‍රයෝජනවත් නැහැ."
      },
      {
        "word": "consequence",
        "reading": "කොන්සිකුවෙන්ස්",
        "meaning": "ප්‍රතිඵලය",
        "example": "Better public transport can reduce traffic congestion.",
        "exampleReading": "බෙටර් පබ්ලික් ට්‍රාන්ස්පෝර්ට් කැන් රිඩියුස් ට්‍රැෆික් කන්ජෙස්චන්.",
        "translation": "හොඳ පොදු ප්‍රවාහනයෙන් රථවාහන තදබදය අඩු කළ හැකියි."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use cause-and-effect structures and contrast to explain social trends.",
    "grammarTerms": [
      {
        "text": "The city is expanding quickly, so infrastructure investment is necessary.",
        "reading": "දි සිටි ඉස් එක්ස්පෑන්ඩිං ක්වික්ලි, සෝ ඉන්ෆ්‍රාස්ට්‍රක්චර් ඉන්වෙස්ට්මන්ට් ඉස් නෙසෙසරි.",
        "meaning": "නගරය ඉක්මනින් පැතිරෙන නිසා යටිතල පහසුකම්වල ආයෝජනය අවශ්‍යයි."
      }
    ],
    "examples": [
      {
        "text": "The city is expanding quickly, so infrastructure investment is necessary.",
        "reading": "දි සිටි ඉස් එක්ස්පෑන්ඩිං ක්වික්ලි, සෝ ඉන්ෆ්‍රාස්ට්‍රක්චර් ඉන්වෙස්ට්මන්ට් ඉස් නෙසෙසරි.",
        "meaning": "නගරය ඉක්මනින් පැතිරෙන නිසා යටිතල පහසුකම්වල ආයෝජනය අවශ්‍යයි."
      },
      {
        "text": "Population growth increases demand for housing.",
        "reading": "පොපියුලේෂන් ග්‍රෝත් ඉන්ක්‍රීසස් ඩිමාන්ඩ් ෆෝර් හවුසිං.",
        "meaning": "ජනගහනය වැඩිවීම නිවාස ඉල්ලුම වැඩි කරනවා."
      },
      {
        "text": "However, development does not benefit all citizens equally.",
        "reading": "හවෙවර්, ඩිවෙලප්මන්ට් ඩස් නොට් බෙනිෆිට් ඕල් සිටිසන්ස් ඊක්වලි.",
        "meaning": "කෙසේ වෙතත් සංවර්ධනය සියලු පුරවැසියන්ට සමානව ප්‍රයෝජනවත් නැහැ."
      },
      {
        "text": "Better public transport can reduce traffic congestion.",
        "reading": "බෙටර් පබ්ලික් ට්‍රාන්ස්පෝර්ට් කැන් රිඩියුස් ට්‍රැෆික් කන්ජෙස්චන්.",
        "meaning": "හොඳ පොදු ප්‍රවාහනයෙන් රථවාහන තදබදය අඩු කළ හැකියි."
      }
    ],
    "dialogue": [
      {
        "text": "The city is expanding quickly, so infrastructure investment is necessary.",
        "reading": "දි සිටි ඉස් එක්ස්පෑන්ඩිං ක්වික්ලි, සෝ ඉන්ෆ්‍රාස්ට්‍රක්චර් ඉන්වෙස්ට්මන්ට් ඉස් නෙසෙසරි.",
        "meaning": "නගරය ඉක්මනින් පැතිරෙන නිසා යටිතල පහසුකම්වල ආයෝජනය අවශ්‍යයි."
      },
      {
        "text": "Population growth increases demand for housing.",
        "reading": "පොපියුලේෂන් ග්‍රෝත් ඉන්ක්‍රීසස් ඩිමාන්ඩ් ෆෝර් හවුසිං.",
        "meaning": "ජනගහනය වැඩිවීම නිවාස ඉල්ලුම වැඩි කරනවා."
      },
      {
        "text": "However, development does not benefit all citizens equally.",
        "reading": "හවෙවර්, ඩිවෙලප්මන්ට් ඩස් නොට් බෙනිෆිට් ඕල් සිටිසන්ස් ඊක්වලි.",
        "meaning": "කෙසේ වෙතත් සංවර්ධනය සියලු පුරවැසියන්ට සමානව ප්‍රයෝජනවත් නැහැ."
      },
      {
        "text": "Better public transport can reduce traffic congestion.",
        "reading": "බෙටර් පබ්ලික් ට්‍රාන්ස්පෝර්ට් කැන් රිඩියුස් ට්‍රැෆික් කන්ජෙස්චන්.",
        "meaning": "හොඳ පොදු ප්‍රවාහනයෙන් රථවාහන තදබදය අඩු කළ හැකියි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "Population growth increases demand for housing.",
      "reading": "පොපියුලේෂන් ග්‍රෝත් ඉන්ක්‍රීසස් ඩිමාන්ඩ් ෆෝර් හවුසිං.",
      "options": [
        "ජනගහනය වැඩිවීම නිවාස ඉල්ලුම වැඩි කරනවා.",
        "නගරයේ ජනගහනය අඩුවීම නිවාස ඉල්ලුම අඩු කරනවා.",
        "නගරය ඉක්මනින් පැතිරෙන නිසා යටිතල පහසුකම්වල ආයෝජනය අවශ්‍යයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “inequality”.",
        "options": [
          "ජනගහනය",
          "ප්‍රවේශ පහසුව",
          "නාගරීකරණය",
          "අසමානතාව"
        ],
        "answer": 3,
        "explanation": "inequality = අසමානතාව"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “investment”.",
        "options": [
          "ආයෝජනය",
          "ප්‍රවේශ පහසුව",
          "නාගරීකරණය",
          "නිවාස"
        ],
        "answer": 0,
        "explanation": "investment = ආයෝජනය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “consequence”.",
        "options": [
          "නාගරීකරණය",
          "ප්‍රතිඵලය",
          "නිවාස",
          "ජනගහනය"
        ],
        "answer": 1,
        "explanation": "consequence = ප්‍රතිඵලය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “infrastructure”.",
        "options": [
          "නිවාස",
          "ජනගහනය",
          "යටිතල පහසුකම්",
          "ප්‍රවේශ පහසුව"
        ],
        "answer": 2,
        "explanation": "infrastructure = යටිතල පහසුකම්"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l5",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 5 · Hypothetical situations and conditions",
    "objective": "Discuss hypothetical situations and how past outcomes might have been different.",
    "vocabulary": [
      {
        "word": "hypothesis",
        "reading": "හයිපොතිසිස්",
        "meaning": "කල්පිතය",
        "example": "If I had more time, I would complete an additional course.",
        "exampleReading": "ඉෆ් අයි හැඩ් මෝර් ටයිම්, අයි වුඩ් කම්ප්ලීට් ඇන් අදිනල් කෝර්ස්.",
        "translation": "මට වැඩි කාලයක් තිබුණා නම් අමතර පාඨමාලාවක් අවසන් කරනවා."
      },
      {
        "word": "condition",
        "reading": "කන්ඩිෂන්",
        "meaning": "කොන්දේසිය",
        "example": "If we had left earlier, we would have arrived on time.",
        "exampleReading": "ඉෆ් වී හැඩ් ලෙෆ්ට් අර්ලියර්, වී වුඩ් හැව් අරයිව්ඩ් ඔන් ටයිම්.",
        "translation": "අපි කලින් පිටත් වුණා නම් වෙලාවට ළඟා වෙනවා."
      },
      {
        "word": "outcome",
        "reading": "අවුට්කම්",
        "meaning": "ප්‍රතිඵලය",
        "example": "Otherwise, we might lose an important opportunity.",
        "exampleReading": "අදර්වයිස්, වී මයිට් ලූස් ඇන් ඉම්පෝර්ටන්ට් ඔපර්චූනිටි.",
        "translation": "එසේ නොවුණොත් වැදගත් අවස්ථාවක් අහිමි විය හැකියි."
      },
      {
        "word": "possibility",
        "reading": "පොසිබිලිටි",
        "meaning": "හැකියාව",
        "example": "There are several alternatives worth considering.",
        "exampleReading": "දෙයාර් ආ සෙවරල් ඕල්ටර්නටිව්ස් වර්ත් කන්සිඩරින්.",
        "translation": "සලකා බැලිය යුතු විකල්ප කිහිපයක් තිබෙනවා."
      },
      {
        "word": "otherwise",
        "reading": "අදර්වයිස්",
        "meaning": "එසේ නොවුණොත්",
        "example": "Otherwise, we might lose an important opportunity.",
        "exampleReading": "අදර්වයිස්, වී මයිට් ලූස් ඇන් ඉම්පෝර්ටන්ට් ඔපර්චූනිටි.",
        "translation": "එසේ නොවුණොත් වැදගත් අවස්ථාවක් අහිමි විය හැකියි."
      },
      {
        "word": "to prevent",
        "reading": "ටු ප්‍රිවෙන්ට්",
        "meaning": "වළක්වන්න",
        "example": "If we had left earlier, we would have arrived on time.",
        "exampleReading": "ඉෆ් වී හැඩ් ලෙෆ්ට් අර්ලියර්, වී වුඩ් හැව් අරයිව්ඩ් ඔන් ටයිම්.",
        "translation": "අපි කලින් පිටත් වුණා නම් වෙලාවට ළඟා වෙනවා."
      },
      {
        "word": "to regret",
        "reading": "ටු රිග්‍රෙට්",
        "meaning": "කනගාටු වන්න",
        "example": "Otherwise, we might lose an important opportunity.",
        "exampleReading": "අදර්වයිස්, වී මයිට් ලූස් ඇන් ඉම්පෝර්ටන්ට් ඔපර්චූනිටි.",
        "translation": "එසේ නොවුණොත් වැදගත් අවස්ථාවක් අහිමි විය හැකියි."
      },
      {
        "word": "alternative",
        "reading": "ඇල්ටර්නටිව්",
        "meaning": "විකල්පය",
        "example": "There are several alternatives worth considering.",
        "exampleReading": "දෙයාර් ආ සෙවරල් ඕල්ටර්නටිව්ස් වර්ත් කන්සිඩරින්.",
        "translation": "සලකා බැලිය යුතු විකල්ප කිහිපයක් තිබෙනවා."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use second and third conditionals to explore imagined and unreal past outcomes.",
    "grammarTerms": [
      {
        "text": "If I had more time, I would complete an additional course.",
        "reading": "ඉෆ් අයි හැඩ් මෝර් ටයිම්, අයි වුඩ් කම්ප්ලීට් ඇන් අදිනල් කෝර්ස්.",
        "meaning": "මට වැඩි කාලයක් තිබුණා නම් අමතර පාඨමාලාවක් අවසන් කරනවා."
      }
    ],
    "examples": [
      {
        "text": "If I had more time, I would complete an additional course.",
        "reading": "ඉෆ් අයි හැඩ් මෝර් ටයිම්, අයි වුඩ් කම්ප්ලීට් ඇන් අදිනල් කෝර්ස්.",
        "meaning": "මට වැඩි කාලයක් තිබුණා නම් අමතර පාඨමාලාවක් අවසන් කරනවා."
      },
      {
        "text": "If we had left earlier, we would have arrived on time.",
        "reading": "ඉෆ් වී හැඩ් ලෙෆ්ට් අර්ලියර්, වී වුඩ් හැව් අරයිව්ඩ් ඔන් ටයිම්.",
        "meaning": "අපි කලින් පිටත් වුණා නම් වෙලාවට ළඟා වෙනවා."
      },
      {
        "text": "Otherwise, we might lose an important opportunity.",
        "reading": "අදර්වයිස්, වී මයිට් ලූස් ඇන් ඉම්පෝර්ටන්ට් ඔපර්චූනිටි.",
        "meaning": "එසේ නොවුණොත් වැදගත් අවස්ථාවක් අහිමි විය හැකියි."
      },
      {
        "text": "There are several alternatives worth considering.",
        "reading": "දෙයාර් ආ සෙවරල් ඕල්ටර්නටිව්ස් වර්ත් කන්සිඩරින්.",
        "meaning": "සලකා බැලිය යුතු විකල්ප කිහිපයක් තිබෙනවා."
      }
    ],
    "dialogue": [
      {
        "text": "If I had more time, I would complete an additional course.",
        "reading": "ඉෆ් අයි හැඩ් මෝර් ටයිම්, අයි වුඩ් කම්ප්ලීට් ඇන් අදිනල් කෝර්ස්.",
        "meaning": "මට වැඩි කාලයක් තිබුණා නම් අමතර පාඨමාලාවක් අවසන් කරනවා."
      },
      {
        "text": "If we had left earlier, we would have arrived on time.",
        "reading": "ඉෆ් වී හැඩ් ලෙෆ්ට් අර්ලියර්, වී වුඩ් හැව් අරයිව්ඩ් ඔන් ටයිම්.",
        "meaning": "අපි කලින් පිටත් වුණා නම් වෙලාවට ළඟා වෙනවා."
      },
      {
        "text": "Otherwise, we might lose an important opportunity.",
        "reading": "අදර්වයිස්, වී මයිට් ලූස් ඇන් ඉම්පෝර්ටන්ට් ඔපර්චූනිටි.",
        "meaning": "එසේ නොවුණොත් වැදගත් අවස්ථාවක් අහිමි විය හැකියි."
      },
      {
        "text": "There are several alternatives worth considering.",
        "reading": "දෙයාර් ආ සෙවරල් ඕල්ටර්නටිව්ස් වර්ත් කන්සිඩරින්.",
        "meaning": "සලකා බැලිය යුතු විකල්ප කිහිපයක් තිබෙනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "If we had left earlier, we would have arrived on time.",
      "reading": "ඉෆ් වී හැඩ් ලෙෆ්ට් අර්ලියර්, වී වුඩ් හැව් අරයිව්ඩ් ඔන් ටයිම්.",
      "options": [
        "අපි කලින් පිටත් වුණා නම් වෙලාවට ළඟා වෙනවා.",
        "අපි ප්‍රමාද වී පිටත් වූ නිසා නියමිත වේලාවට ළඟා වුණේ නැහැ.",
        "එසේ නොවුණොත් වැදගත් අවස්ථාවක් අහිමි විය හැකියි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “otherwise”.",
        "options": [
          "එසේ නොවුණොත්",
          "වළක්වන්න",
          "විකල්පය",
          "කොන්දේසිය"
        ],
        "answer": 0,
        "explanation": "otherwise = එසේ නොවුණොත්"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “to regret”.",
        "options": [
          "විකල්පය",
          "කනගාටු වන්න",
          "කොන්දේසිය",
          "හැකියාව"
        ],
        "answer": 1,
        "explanation": "to regret = කනගාටු වන්න"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “hypothesis”.",
        "options": [
          "කොන්දේසිය",
          "හැකියාව",
          "කල්පිතය",
          "වළක්වන්න"
        ],
        "answer": 2,
        "explanation": "hypothesis = කල්පිතය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “outcome”.",
        "options": [
          "හැකියාව",
          "වළක්වන්න",
          "විකල්පය",
          "ප්‍රතිඵලය"
        ],
        "answer": 3,
        "explanation": "outcome = ප්‍රතිඵලය"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l6",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 6 · Formal processes and passive structures",
    "objective": "Describe formal procedures and responsibilities clearly.",
    "vocabulary": [
      {
        "word": "procedure",
        "reading": "ප්‍රොසීජර්",
        "meaning": "ක්‍රියාපටිපාටිය",
        "example": "The application is submitted electronically.",
        "exampleReading": "දි ඇප්ලිකේෂන් ඉස් සබ්මිටඩ් ඉලෙක්ට්‍රොනිකලි.",
        "translation": "අයදුම්පත අන්තර්ජාලයෙන් ඉදිරිපත් කරනු ලැබේ."
      },
      {
        "word": "application",
        "reading": "ඇප්ලිකේෂන්",
        "meaning": "අයදුම්පත",
        "example": "The application is submitted electronically.",
        "exampleReading": "දි ඇප්ලිකේෂන් ඉස් සබ්මිටඩ් ඉලෙක්ට්‍රොනිකලි.",
        "translation": "අයදුම්පත අන්තර්ජාලයෙන් ඉදිරිපත් කරනු ලැබේ."
      },
      {
        "word": "approval",
        "reading": "අප්‍රූවල්",
        "meaning": "අනුමැතිය",
        "example": "The documents are checked before approval.",
        "exampleReading": "දි ඩොකියුමන්ට්ස් ආ චෙක්ට් බිෆෝර් අප්‍රූවල්.",
        "translation": "අනුමැතියට පෙර ලේඛන පරීක්ෂා කරනු ලැබේ."
      },
      {
        "word": "requirement",
        "reading": "රික්වයර්මන්ට්",
        "meaning": "අවශ්‍යතාව",
        "example": "The user receives a notification about the decision.",
        "exampleReading": "දි යූසර් රිසීව්ස් අ නොටිෆිකේෂන් අබවුට් දි ඩිසිෂන්.",
        "translation": "තීරණය ගැන පරිශීලකයාට දැනුම්දීමක් ලැබේ."
      },
      {
        "word": "document",
        "reading": "ඩොකියුමන්ට්",
        "meaning": "ලේඛනය",
        "example": "The documents are checked before approval.",
        "exampleReading": "දි ඩොකියුමන්ට්ස් ආ චෙක්ට් බිෆෝර් අප්‍රූවල්.",
        "translation": "අනුමැතියට පෙර ලේඛන පරීක්ෂා කරනු ලැබේ."
      },
      {
        "word": "to submit",
        "reading": "ටු සබ්මිට්",
        "meaning": "ඉදිරිපත් කරන්න",
        "example": "The documents are checked before approval.",
        "exampleReading": "දි ඩොකියුමන්ට්ස් ආ චෙක්ට් බිෆෝර් අප්‍රූවල්.",
        "translation": "අනුමැතියට පෙර ලේඛන පරීක්ෂා කරනු ලැබේ."
      },
      {
        "word": "to verify",
        "reading": "ටු වෙරිෆයි",
        "meaning": "තහවුරු කරන්න",
        "example": "After verification, the request is forwarded to the relevant department.",
        "exampleReading": "ආෆ්ටර් වෙරිෆිකේෂන්, දි රික්වෙස්ට් ඉස් ෆෝවර්ඩඩ් ටු දි රෙලවන්ට් ඩිපාර්ට්මන්ට්.",
        "translation": "පරීක්ෂාවෙන් පසු අයදුම්පත අදාළ අංශයට යොමු කරනු ලැබේ."
      },
      {
        "word": "processing",
        "reading": "ප්‍රොසෙසින්",
        "meaning": "සැකසීම",
        "example": "The user receives a notification about the decision.",
        "exampleReading": "දි යූසර් රිසීව්ස් අ නොටිෆිකේෂන් අබවුට් දි ඩිසිෂන්.",
        "translation": "තීරණය ගැන පරිශීලකයාට දැනුම්දීමක් ලැබේ."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use passive voice when the action or process matters more than the person performing it.",
    "grammarTerms": [
      {
        "text": "The application is submitted electronically.",
        "reading": "දි ඇප්ලිකේෂන් ඉස් සබ්මිටඩ් ඉලෙක්ට්‍රොනිකලි.",
        "meaning": "අයදුම්පත අන්තර්ජාලයෙන් ඉදිරිපත් කරනු ලැබේ."
      }
    ],
    "examples": [
      {
        "text": "The application is submitted electronically.",
        "reading": "දි ඇප්ලිකේෂන් ඉස් සබ්මිටඩ් ඉලෙක්ට්‍රොනිකලි.",
        "meaning": "අයදුම්පත අන්තර්ජාලයෙන් ඉදිරිපත් කරනු ලැබේ."
      },
      {
        "text": "The documents are checked before approval.",
        "reading": "දි ඩොකියුමන්ට්ස් ආ චෙක්ට් බිෆෝර් අප්‍රූවල්.",
        "meaning": "අනුමැතියට පෙර ලේඛන පරීක්ෂා කරනු ලැබේ."
      },
      {
        "text": "After verification, the request is forwarded to the relevant department.",
        "reading": "ආෆ්ටර් වෙරිෆිකේෂන්, දි රික්වෙස්ට් ඉස් ෆෝවර්ඩඩ් ටු දි රෙලවන්ට් ඩිපාර්ට්මන්ට්.",
        "meaning": "පරීක්ෂාවෙන් පසු අයදුම්පත අදාළ අංශයට යොමු කරනු ලැබේ."
      },
      {
        "text": "The user receives a notification about the decision.",
        "reading": "දි යූසර් රිසීව්ස් අ නොටිෆිකේෂන් අබවුට් දි ඩිසිෂන්.",
        "meaning": "තීරණය ගැන පරිශීලකයාට දැනුම්දීමක් ලැබේ."
      }
    ],
    "dialogue": [
      {
        "text": "The application is submitted electronically.",
        "reading": "දි ඇප්ලිකේෂන් ඉස් සබ්මිටඩ් ඉලෙක්ට්‍රොනිකලි.",
        "meaning": "අයදුම්පත අන්තර්ජාලයෙන් ඉදිරිපත් කරනු ලැබේ."
      },
      {
        "text": "The documents are checked before approval.",
        "reading": "දි ඩොකියුමන්ට්ස් ආ චෙක්ට් බිෆෝර් අප්‍රූවල්.",
        "meaning": "අනුමැතියට පෙර ලේඛන පරීක්ෂා කරනු ලැබේ."
      },
      {
        "text": "After verification, the request is forwarded to the relevant department.",
        "reading": "ආෆ්ටර් වෙරිෆිකේෂන්, දි රික්වෙස්ට් ඉස් ෆෝවර්ඩඩ් ටු දි රෙලවන්ට් ඩිපාර්ට්මන්ට්.",
        "meaning": "පරීක්ෂාවෙන් පසු අයදුම්පත අදාළ අංශයට යොමු කරනු ලැබේ."
      },
      {
        "text": "The user receives a notification about the decision.",
        "reading": "දි යූසර් රිසීව්ස් අ නොටිෆිකේෂන් අබවුට් දි ඩිසිෂන්.",
        "meaning": "තීරණය ගැන පරිශීලකයාට දැනුම්දීමක් ලැබේ."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "The documents are checked before approval.",
      "reading": "දි ඩොකියුමන්ට්ස් ආ චෙක්ට් බිෆෝර් අප්‍රූවල්.",
      "options": [
        "අනුමැතියට පෙර ලේඛන පරීක්ෂා කරනු ලැබේ.",
        "පරීක්ෂාවෙන් පසු අයදුම්පත අදාළ අංශයට යොමු කරනු ලැබේ.",
        "තීරණය ගැන පරිශීලකයාට දැනුම්දීමක් ලැබේ."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “to submit”.",
        "options": [
          "තහවුරු කරන්න",
          "ඉදිරිපත් කරන්න",
          "ක්‍රියාපටිපාටිය",
          "අනුමැතිය"
        ],
        "answer": 1,
        "explanation": "to submit = ඉදිරිපත් කරන්න"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “processing”.",
        "options": [
          "ක්‍රියාපටිපාටිය",
          "අනුමැතිය",
          "සැකසීම",
          "ලේඛනය"
        ],
        "answer": 2,
        "explanation": "processing = සැකසීම"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “application”.",
        "options": [
          "අනුමැතිය",
          "ලේඛනය",
          "තහවුරු කරන්න",
          "අයදුම්පත"
        ],
        "answer": 3,
        "explanation": "application = අයදුම්පත"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “requirement”.",
        "options": [
          "අවශ්‍යතාව",
          "ලේඛනය",
          "තහවුරු කරන්න",
          "ක්‍රියාපටිපාටිය"
        ],
        "answer": 0,
        "explanation": "requirement = අවශ්‍යතාව"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l7",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 7 · Presentations and persuasion",
    "objective": "Present a proposal using a clear structure and supporting evidence.",
    "vocabulary": [
      {
        "word": "presentation",
        "reading": "ප්‍රෙසෙන්ටේෂන්",
        "meaning": "ඉදිරිපත් කිරීම",
        "example": "Allow me to present the main results.",
        "exampleReading": "අලවු මී ටු ප්‍රෙසෙන්ට් දි මේන් රිසල්ට්ස්.",
        "translation": "ප්‍රධාන ප්‍රතිඵල ඉදිරිපත් කිරීමට මට අවසර දෙන්න."
      },
      {
        "word": "audience",
        "reading": "ඔඩියන්ස්",
        "meaning": "ශ්‍රාවක පිරිස",
        "example": "First, I will explain the objective, then the benefits.",
        "exampleReading": "ෆර්ස්ට්, අයි විල් එක්ස්ප්ලේන් දි අබ්ජෙක්ටිව්, දැන් දි බෙනිෆිට්ස්.",
        "translation": "පළමුව අරමුණත් පසුව වාසිත් පැහැදිලි කරනවා."
      },
      {
        "word": "objective",
        "reading": "අබ්ජෙක්ටිව්",
        "meaning": "අරමුණ",
        "example": "First, I will explain the objective, then the benefits.",
        "exampleReading": "ෆර්ස්ට්, අයි විල් එක්ස්ප්ලේන් දි අබ්ජෙක්ටිව්, දැන් දි බෙනිෆිට්ස්.",
        "translation": "පළමුව අරමුණත් පසුව වාසිත් පැහැදිලි කරනවා."
      },
      {
        "word": "key point",
        "reading": "කී පොයින්ට්",
        "meaning": "ප්‍රධාන කරුණ",
        "example": "Finally, I will answer your questions.",
        "exampleReading": "ෆයිනලි, අයි විල් ආන්සර් යෝර් ක්වෙස්චන්ස්.",
        "translation": "අවසානයේ ඔබේ ප්‍රශ්නවලට පිළිතුරු දෙන්නම්."
      },
      {
        "word": "illustration",
        "reading": "ඉලස්ට්‍රේෂන්",
        "meaning": "උදාහරණය",
        "example": "Allow me to present the main results.",
        "exampleReading": "අලවු මී ටු ප්‍රෙසෙන්ට් දි මේන් රිසල්ට්ස්.",
        "translation": "ප්‍රධාන ප්‍රතිඵල ඉදිරිපත් කිරීමට මට අවසර දෙන්න."
      },
      {
        "word": "to emphasize",
        "reading": "ටු එම්ෆසයිස්",
        "meaning": "අවධාරණය කරන්න",
        "example": "First, I will explain the objective, then the benefits.",
        "exampleReading": "ෆර්ස්ට්, අයි විල් එක්ස්ප්ලේන් දි අබ්ජෙක්ටිව්, දැන් දි බෙනිෆිට්ස්.",
        "translation": "පළමුව අරමුණත් පසුව වාසිත් පැහැදිලි කරනවා."
      },
      {
        "word": "persuasive",
        "reading": "පර්ස්වේසිව්",
        "meaning": "ඒත්තු ගන්වන",
        "example": "This example clearly demonstrates the difference.",
        "exampleReading": "දිස් ඉග්සෑම්ප්ල් ක්ලියර්ලි ඩෙමන්ස්ට්‍රේට්ස් දි ඩිෆරන්ස්.",
        "translation": "මේ උදාහරණය වෙනස පැහැදිලිව පෙන්වනවා."
      },
      {
        "word": "summary",
        "reading": "සමරි",
        "meaning": "සාරාංශය",
        "example": "Finally, I will answer your questions.",
        "exampleReading": "ෆයිනලි, අයි විල් ආන්සර් යෝර් ක්වෙස්චන්ස්.",
        "translation": "අවසානයේ ඔබේ ප්‍රශ්නවලට පිළිතුරු දෙන්නම්."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Structure a presentation with signposting, evidence, examples and a clear conclusion.",
    "grammarTerms": [
      {
        "text": "Allow me to present the main results.",
        "reading": "අලවු මී ටු ප්‍රෙසෙන්ට් දි මේන් රිසල්ට්ස්.",
        "meaning": "ප්‍රධාන ප්‍රතිඵල ඉදිරිපත් කිරීමට මට අවසර දෙන්න."
      }
    ],
    "examples": [
      {
        "text": "Allow me to present the main results.",
        "reading": "අලවු මී ටු ප්‍රෙසෙන්ට් දි මේන් රිසල්ට්ස්.",
        "meaning": "ප්‍රධාන ප්‍රතිඵල ඉදිරිපත් කිරීමට මට අවසර දෙන්න."
      },
      {
        "text": "First, I will explain the objective, then the benefits.",
        "reading": "ෆර්ස්ට්, අයි විල් එක්ස්ප්ලේන් දි අබ්ජෙක්ටිව්, දැන් දි බෙනිෆිට්ස්.",
        "meaning": "පළමුව අරමුණත් පසුව වාසිත් පැහැදිලි කරනවා."
      },
      {
        "text": "This example clearly demonstrates the difference.",
        "reading": "දිස් ඉග්සෑම්ප්ල් ක්ලියර්ලි ඩෙමන්ස්ට්‍රේට්ස් දි ඩිෆරන්ස්.",
        "meaning": "මේ උදාහරණය වෙනස පැහැදිලිව පෙන්වනවා."
      },
      {
        "text": "Finally, I will answer your questions.",
        "reading": "ෆයිනලි, අයි විල් ආන්සර් යෝර් ක්වෙස්චන්ස්.",
        "meaning": "අවසානයේ ඔබේ ප්‍රශ්නවලට පිළිතුරු දෙන්නම්."
      }
    ],
    "dialogue": [
      {
        "text": "Allow me to present the main results.",
        "reading": "අලවු මී ටු ප්‍රෙසෙන්ට් දි මේන් රිසල්ට්ස්.",
        "meaning": "ප්‍රධාන ප්‍රතිඵල ඉදිරිපත් කිරීමට මට අවසර දෙන්න."
      },
      {
        "text": "First, I will explain the objective, then the benefits.",
        "reading": "ෆර්ස්ට්, අයි විල් එක්ස්ප්ලේන් දි අබ්ජෙක්ටිව්, දැන් දි බෙනිෆිට්ස්.",
        "meaning": "පළමුව අරමුණත් පසුව වාසිත් පැහැදිලි කරනවා."
      },
      {
        "text": "This example clearly demonstrates the difference.",
        "reading": "දිස් ඉග්සෑම්ප්ල් ක්ලියර්ලි ඩෙමන්ස්ට්‍රේට්ස් දි ඩිෆරන්ස්.",
        "meaning": "මේ උදාහරණය වෙනස පැහැදිලිව පෙන්වනවා."
      },
      {
        "text": "Finally, I will answer your questions.",
        "reading": "ෆයිනලි, අයි විල් ආන්සර් යෝර් ක්වෙස්චන්ස්.",
        "meaning": "අවසානයේ ඔබේ ප්‍රශ්නවලට පිළිතුරු දෙන්නම්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "First, I will explain the objective, then the benefits.",
      "reading": "ෆර්ස්ට්, අයි විල් එක්ස්ප්ලේන් දි අබ්ජෙක්ටිව්, දැන් දි බෙනිෆිට්ස්.",
      "options": [
        "පළමුව අරමුණත් පසුව වාසිත් පැහැදිලි කරනවා.",
        "අවසානයේ ඔබේ ප්‍රශ්නවලට පිළිතුරු දෙන්නම්.",
        "ප්‍රධාන ප්‍රතිඵල ඉදිරිපත් කිරීමට මට අවසර දෙන්න."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “persuasive”.",
        "options": [
          "සාරාංශය",
          "ශ්‍රාවක පිරිස",
          "ඒත්තු ගන්වන",
          "ප්‍රධාන කරුණ"
        ],
        "answer": 2,
        "explanation": "persuasive = ඒත්තු ගන්වන"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “presentation”.",
        "options": [
          "ශ්‍රාවක පිරිස",
          "ප්‍රධාන කරුණ",
          "අවධාරණය කරන්න",
          "ඉදිරිපත් කිරීම"
        ],
        "answer": 3,
        "explanation": "presentation = ඉදිරිපත් කිරීම"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “objective”.",
        "options": [
          "අරමුණ",
          "ප්‍රධාන කරුණ",
          "අවධාරණය කරන්න",
          "සාරාංශය"
        ],
        "answer": 0,
        "explanation": "objective = අරමුණ"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “illustration”.",
        "options": [
          "අවධාරණය කරන්න",
          "උදාහරණය",
          "සාරාංශය",
          "ශ්‍රාවක පිරිස"
        ],
        "answer": 1,
        "explanation": "illustration = උදාහරණය"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l8",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 8 · Reports and data analysis",
    "objective": "Describe a data report and distinguish findings from limitations.",
    "vocabulary": [
      {
        "word": "data",
        "reading": "ඩේටා",
        "meaning": "දත්ත",
        "example": "The data shows that sales increased by ten percent.",
        "exampleReading": "දි ඩේටා ෂෝස් දැට් සේල්ස් ඉන්ක්‍රීස්ඩ් බයි ටෙන් පර්සෙන්ට්.",
        "translation": "විකුණුම් සියයට දහයකින් වැඩිවූ බව දත්ත පෙන්වනවා."
      },
      {
        "word": "sample",
        "reading": "සැම්පල්",
        "meaning": "නියැදිය",
        "example": "The sample is small, so the results should be interpreted carefully.",
        "exampleReading": "දි සැම්පල් ඉස් ස්මෝල්, සෝ දි රිසල්ට්ස් ෂුඩ් බී ඉන්ටර්ප්‍රිටඩ් කෙයර්ෆුලි.",
        "translation": "නියැදිය කුඩා නිසා ප්‍රතිඵල ප්‍රවේශමෙන් අර්ථකථනය කළ යුතුයි."
      },
      {
        "word": "survey",
        "reading": "සර්වේ",
        "meaning": "සමීක්ෂණය",
        "example": "This trend may indicate a change in habits.",
        "exampleReading": "දිස් ට්‍රෙන්ඩ් මේ ඉන්ඩිකේට් අ චේන්ජ් ඉන් හැබිට්ස්.",
        "translation": "මේ ප්‍රවණතාව පුරුදු වෙනස්වීමක් පෙන්විය හැකියි."
      },
      {
        "word": "percentage",
        "reading": "පර්සෙන්ටේජ්",
        "meaning": "ප්‍රතිශතය",
        "example": "The report identifies several important limitations.",
        "exampleReading": "දි රිපෝර්ට් අයිඩෙන්ටිෆයිස් සෙවරල් ඉම්පෝර්ටන්ට් ලිමිටේෂන්ස්.",
        "translation": "වාර්තාව වැදගත් සීමාවන් කිහිපයක් හඳුනාගන්නවා."
      },
      {
        "word": "trend",
        "reading": "ට්‍රෙන්ඩ්",
        "meaning": "ප්‍රවණතාව",
        "example": "This trend may indicate a change in habits.",
        "exampleReading": "දිස් ට්‍රෙන්ඩ් මේ ඉන්ඩිකේට් අ චේන්ජ් ඉන් හැබිට්ස්.",
        "translation": "මේ ප්‍රවණතාව පුරුදු වෙනස්වීමක් පෙන්විය හැකියි."
      },
      {
        "word": "finding",
        "reading": "ෆයින්ඩිං",
        "meaning": "සොයාගැනීම",
        "example": "The sample is small, so the results should be interpreted carefully.",
        "exampleReading": "දි සැම්පල් ඉස් ස්මෝල්, සෝ දි රිසල්ට්ස් ෂුඩ් බී ඉන්ටර්ප්‍රිටඩ් කෙයර්ෆුලි.",
        "translation": "නියැදිය කුඩා නිසා ප්‍රතිඵල ප්‍රවේශමෙන් අර්ථකථනය කළ යුතුයි."
      },
      {
        "word": "limitation",
        "reading": "ලිමිටේෂන්",
        "meaning": "සීමාව",
        "example": "The report identifies several important limitations.",
        "exampleReading": "දි රිපෝර්ට් අයිඩෙන්ටිෆයිස් සෙවරල් ඉම්පෝර්ටන්ට් ලිමිටේෂන්ස්.",
        "translation": "වාර්තාව වැදගත් සීමාවන් කිහිපයක් හඳුනාගන්නවා."
      },
      {
        "word": "to indicate",
        "reading": "ටු ඉන්ඩිකේට්",
        "meaning": "පෙන්වා දෙන්න",
        "example": "The report identifies several important limitations.",
        "exampleReading": "දි රිපෝර්ට් අයිඩෙන්ටිෆයිස් සෙවරල් ඉම්පෝර්ටන්ට් ලිමිටේෂන්ස්.",
        "translation": "වාර්තාව වැදගත් සීමාවන් කිහිපයක් හඳුනාගන්නවා."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use reporting verbs, comparisons and cautious language such as suggests, appears and may indicate.",
    "grammarTerms": [
      {
        "text": "The data shows that sales increased by ten percent.",
        "reading": "දි ඩේටා ෂෝස් දැට් සේල්ස් ඉන්ක්‍රීස්ඩ් බයි ටෙන් පර්සෙන්ට්.",
        "meaning": "විකුණුම් සියයට දහයකින් වැඩිවූ බව දත්ත පෙන්වනවා."
      }
    ],
    "examples": [
      {
        "text": "The data shows that sales increased by ten percent.",
        "reading": "දි ඩේටා ෂෝස් දැට් සේල්ස් ඉන්ක්‍රීස්ඩ් බයි ටෙන් පර්සෙන්ට්.",
        "meaning": "විකුණුම් සියයට දහයකින් වැඩිවූ බව දත්ත පෙන්වනවා."
      },
      {
        "text": "The sample is small, so the results should be interpreted carefully.",
        "reading": "දි සැම්පල් ඉස් ස්මෝල්, සෝ දි රිසල්ට්ස් ෂුඩ් බී ඉන්ටර්ප්‍රිටඩ් කෙයර්ෆුලි.",
        "meaning": "නියැදිය කුඩා නිසා ප්‍රතිඵල ප්‍රවේශමෙන් අර්ථකථනය කළ යුතුයි."
      },
      {
        "text": "This trend may indicate a change in habits.",
        "reading": "දිස් ට්‍රෙන්ඩ් මේ ඉන්ඩිකේට් අ චේන්ජ් ඉන් හැබිට්ස්.",
        "meaning": "මේ ප්‍රවණතාව පුරුදු වෙනස්වීමක් පෙන්විය හැකියි."
      },
      {
        "text": "The report identifies several important limitations.",
        "reading": "දි රිපෝර්ට් අයිඩෙන්ටිෆයිස් සෙවරල් ඉම්පෝර්ටන්ට් ලිමිටේෂන්ස්.",
        "meaning": "වාර්තාව වැදගත් සීමාවන් කිහිපයක් හඳුනාගන්නවා."
      }
    ],
    "dialogue": [
      {
        "text": "The data shows that sales increased by ten percent.",
        "reading": "දි ඩේටා ෂෝස් දැට් සේල්ස් ඉන්ක්‍රීස්ඩ් බයි ටෙන් පර්සෙන්ට්.",
        "meaning": "විකුණුම් සියයට දහයකින් වැඩිවූ බව දත්ත පෙන්වනවා."
      },
      {
        "text": "The sample is small, so the results should be interpreted carefully.",
        "reading": "දි සැම්පල් ඉස් ස්මෝල්, සෝ දි රිසල්ට්ස් ෂුඩ් බී ඉන්ටර්ප්‍රිටඩ් කෙයර්ෆුලි.",
        "meaning": "නියැදිය කුඩා නිසා ප්‍රතිඵල ප්‍රවේශමෙන් අර්ථකථනය කළ යුතුයි."
      },
      {
        "text": "This trend may indicate a change in habits.",
        "reading": "දිස් ට්‍රෙන්ඩ් මේ ඉන්ඩිකේට් අ චේන්ජ් ඉන් හැබිට්ස්.",
        "meaning": "මේ ප්‍රවණතාව පුරුදු වෙනස්වීමක් පෙන්විය හැකියි."
      },
      {
        "text": "The report identifies several important limitations.",
        "reading": "දි රිපෝර්ට් අයිඩෙන්ටිෆයිස් සෙවරල් ඉම්පෝර්ටන්ට් ලිමිටේෂන්ස්.",
        "meaning": "වාර්තාව වැදගත් සීමාවන් කිහිපයක් හඳුනාගන්නවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "The sample is small, so the results should be interpreted carefully.",
      "reading": "දි සැම්පල් ඉස් ස්මෝල්, සෝ දි රිසල්ට්ස් ෂුඩ් බී ඉන්ටර්ප්‍රිටඩ් කෙයර්ෆුලි.",
      "options": [
        "නියැදිය කුඩා නිසා ප්‍රතිඵල ප්‍රවේශමෙන් අර්ථකථනය කළ යුතුයි.",
        "විශාල නියැදියක් භාවිත කළ නිසා ප්‍රතිඵල ඉතා නිවැරදි බව තහවුරු වෙනවා.",
        "විකුණුම් සියයට දහයකින් වැඩිවූ බව දත්ත පෙන්වනවා."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “to indicate”.",
        "options": [
          "දත්ත",
          "සමීක්ෂණය",
          "ප්‍රවණතාව",
          "පෙන්වා දෙන්න"
        ],
        "answer": 3,
        "explanation": "to indicate = පෙන්වා දෙන්න"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “sample”.",
        "options": [
          "නියැදිය",
          "සමීක්ෂණය",
          "ප්‍රවණතාව",
          "සීමාව"
        ],
        "answer": 0,
        "explanation": "sample = නියැදිය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “percentage”.",
        "options": [
          "ප්‍රවණතාව",
          "ප්‍රතිශතය",
          "සීමාව",
          "දත්ත"
        ],
        "answer": 1,
        "explanation": "percentage = ප්‍රතිශතය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “finding”.",
        "options": [
          "සීමාව",
          "දත්ත",
          "සොයාගැනීම",
          "සමීක්ෂණය"
        ],
        "answer": 2,
        "explanation": "finding = සොයාගැනීම"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l9",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 9 · Media and cultural interpretation",
    "objective": "Identify viewpoint, tone and cultural context in media messages.",
    "vocabulary": [
      {
        "word": "headline",
        "reading": "හෙඩ්ලයින්",
        "meaning": "ශීර්ෂ පාඨය",
        "example": "The headline attracts attention but does not explain the whole story.",
        "exampleReading": "දි හෙඩ්ලයින් ඇට්‍රැක්ට්ස් අටෙන්ෂන් බට් ඩස් නොට් එක්ස්ප්ලේන් දි හෝල් ස්ටෝරි.",
        "translation": "ශීර්ෂ පාඨය අවධානය ගන්නවා, නමුත් මුළු කතාව පැහැදිලි කරන්නේ නැහැ."
      },
      {
        "word": "bias",
        "reading": "බයස්",
        "meaning": "පක්ෂපාතීත්වය",
        "example": "It is important to check the source and context of information.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු චෙක් දි සෝර්ස් ඇන්ඩ් කොන්ටෙක්ස්ට් ඔෆ් ඉන්ෆොමේෂන්.",
        "translation": "තොරතුරේ මූලාශ්‍රය සහ සන්දර්භය පරීක්ෂා කිරීම වැදගත්."
      },
      {
        "word": "source",
        "reading": "සෝර්ස්",
        "meaning": "මූලාශ්‍රය",
        "example": "It is important to check the source and context of information.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු චෙක් දි සෝර්ස් ඇන්ඩ් කොන්ටෙක්ස්ට් ඔෆ් ඉන්ෆොමේෂන්.",
        "translation": "තොරතුරේ මූලාශ්‍රය සහ සන්දර්භය පරීක්ෂා කිරීම වැදගත්."
      },
      {
        "word": "context",
        "reading": "කොන්ටෙක්ස්ට්",
        "meaning": "සන්දර්භය",
        "example": "It is important to check the source and context of information.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු චෙක් දි සෝර්ස් ඇන්ඩ් කොන්ටෙක්ස්ට් ඔෆ් ඉන්ෆොමේෂන්.",
        "translation": "තොරතුරේ මූලාශ්‍රය සහ සන්දර්භය පරීක්ෂා කිරීම වැදගත්."
      },
      {
        "word": "tone",
        "reading": "ටෝන්",
        "meaning": "ස්වරය",
        "example": "The author uses an ironic tone to criticize the decision.",
        "exampleReading": "දි ඔතර් යූසස් ඇන් අයිරොනික් ටෝන් ටු ක්‍රිටිසයිස් දි ඩිසිෂන්.",
        "translation": "තීරණය විවේචනය කිරීමට කතුවරයා උපහාසාත්මක ස්වරයක් භාවිත කරනවා."
      },
      {
        "word": "interpretation",
        "reading": "ඉන්ටර්ප්‍රිටේෂන්",
        "meaning": "අර්ථකථනය",
        "example": "It is important to check the source and context of information.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු චෙක් දි සෝර්ස් ඇන්ඩ් කොන්ටෙක්ස්ට් ඔෆ් ඉන්ෆොමේෂන්.",
        "translation": "තොරතුරේ මූලාශ්‍රය සහ සන්දර්භය පරීක්ෂා කිරීම වැදගත්."
      },
      {
        "word": "stereotype",
        "reading": "ස්ටීරියොටයිප්",
        "meaning": "ඒකාකෘතිය",
        "example": "The author uses an ironic tone to criticize the decision.",
        "exampleReading": "දි ඔතර් යූසස් ඇන් අයිරොනික් ටෝන් ටු ක්‍රිටිසයිස් දි ඩිසිෂන්.",
        "translation": "තීරණය විවේචනය කිරීමට කතුවරයා උපහාසාත්මක ස්වරයක් භාවිත කරනවා."
      },
      {
        "word": "reliable",
        "reading": "රිලයබල්",
        "meaning": "විශ්වාසදායක",
        "example": "One example does not represent an entire group.",
        "exampleReading": "වන් ඉග්සෑම්ප්ල් ඩස් නොට් රෙප්‍රසෙන්ට් ඇන් එන්ටයර් ග්‍රූප්.",
        "translation": "එක උදාහරණයක් මුළු කණ්ඩායම නියෝජනය කරන්නේ නැහැ."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Distinguish fact, opinion, framing, tone and implied meaning in media.",
    "grammarTerms": [
      {
        "text": "The headline attracts attention but does not explain the whole story.",
        "reading": "දි හෙඩ්ලයින් ඇට්‍රැක්ට්ස් අටෙන්ෂන් බට් ඩස් නොට් එක්ස්ප්ලේන් දි හෝල් ස්ටෝරි.",
        "meaning": "ශීර්ෂ පාඨය අවධානය ගන්නවා, නමුත් මුළු කතාව පැහැදිලි කරන්නේ නැහැ."
      }
    ],
    "examples": [
      {
        "text": "The headline attracts attention but does not explain the whole story.",
        "reading": "දි හෙඩ්ලයින් ඇට්‍රැක්ට්ස් අටෙන්ෂන් බට් ඩස් නොට් එක්ස්ප්ලේන් දි හෝල් ස්ටෝරි.",
        "meaning": "ශීර්ෂ පාඨය අවධානය ගන්නවා, නමුත් මුළු කතාව පැහැදිලි කරන්නේ නැහැ."
      },
      {
        "text": "It is important to check the source and context of information.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු චෙක් දි සෝර්ස් ඇන්ඩ් කොන්ටෙක්ස්ට් ඔෆ් ඉන්ෆොමේෂන්.",
        "meaning": "තොරතුරේ මූලාශ්‍රය සහ සන්දර්භය පරීක්ෂා කිරීම වැදගත්."
      },
      {
        "text": "The author uses an ironic tone to criticize the decision.",
        "reading": "දි ඔතර් යූසස් ඇන් අයිරොනික් ටෝන් ටු ක්‍රිටිසයිස් දි ඩිසිෂන්.",
        "meaning": "තීරණය විවේචනය කිරීමට කතුවරයා උපහාසාත්මක ස්වරයක් භාවිත කරනවා."
      },
      {
        "text": "One example does not represent an entire group.",
        "reading": "වන් ඉග්සෑම්ප්ල් ඩස් නොට් රෙප්‍රසෙන්ට් ඇන් එන්ටයර් ග්‍රූප්.",
        "meaning": "එක උදාහරණයක් මුළු කණ්ඩායම නියෝජනය කරන්නේ නැහැ."
      }
    ],
    "dialogue": [
      {
        "text": "The headline attracts attention but does not explain the whole story.",
        "reading": "දි හෙඩ්ලයින් ඇට්‍රැක්ට්ස් අටෙන්ෂන් බට් ඩස් නොට් එක්ස්ප්ලේන් දි හෝල් ස්ටෝරි.",
        "meaning": "ශීර්ෂ පාඨය අවධානය ගන්නවා, නමුත් මුළු කතාව පැහැදිලි කරන්නේ නැහැ."
      },
      {
        "text": "It is important to check the source and context of information.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු චෙක් දි සෝර්ස් ඇන්ඩ් කොන්ටෙක්ස්ට් ඔෆ් ඉන්ෆොමේෂන්.",
        "meaning": "තොරතුරේ මූලාශ්‍රය සහ සන්දර්භය පරීක්ෂා කිරීම වැදගත්."
      },
      {
        "text": "The author uses an ironic tone to criticize the decision.",
        "reading": "දි ඔතර් යූසස් ඇන් අයිරොනික් ටෝන් ටු ක්‍රිටිසයිස් දි ඩිසිෂන්.",
        "meaning": "තීරණය විවේචනය කිරීමට කතුවරයා උපහාසාත්මක ස්වරයක් භාවිත කරනවා."
      },
      {
        "text": "One example does not represent an entire group.",
        "reading": "වන් ඉග්සෑම්ප්ල් ඩස් නොට් රෙප්‍රසෙන්ට් ඇන් එන්ටයර් ග්‍රූප්.",
        "meaning": "එක උදාහරණයක් මුළු කණ්ඩායම නියෝජනය කරන්නේ නැහැ."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "It is important to check the source and context of information.",
      "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු චෙක් දි සෝර්ස් ඇන්ඩ් කොන්ටෙක්ස්ට් ඔෆ් ඉන්ෆොමේෂන්.",
      "options": [
        "තොරතුරේ මූලාශ්‍රය සහ සන්දර්භය පරීක්ෂා කිරීම වැදගත්.",
        "කතුවරයාගේ නම පමණක් දැනගැනීමෙන් තොරතුරේ නිවැරදිභාවය තහවුරු වෙනවා.",
        "තීරණය විවේචනය කිරීමට කතුවරයා උපහාසාත්මක ස්වරයක් භාවිත කරනවා."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “headline”.",
        "options": [
          "ශීර්ෂ පාඨය",
          "පක්ෂපාතීත්වය",
          "සන්දර්භය",
          "අර්ථකථනය"
        ],
        "answer": 0,
        "explanation": "headline = ශීර්ෂ පාඨය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “source”.",
        "options": [
          "සන්දර්භය",
          "මූලාශ්‍රය",
          "අර්ථකථනය",
          "විශ්වාසදායක"
        ],
        "answer": 1,
        "explanation": "source = මූලාශ්‍රය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “tone”.",
        "options": [
          "අර්ථකථනය",
          "විශ්වාසදායක",
          "ස්වරය",
          "පක්ෂපාතීත්වය"
        ],
        "answer": 2,
        "explanation": "tone = ස්වරය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “stereotype”.",
        "options": [
          "විශ්වාසදායක",
          "පක්ෂපාතීත්වය",
          "සන්දර්භය",
          "ඒකාකෘතිය"
        ],
        "answer": 3,
        "explanation": "stereotype = ඒකාකෘතිය"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l10",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 10 · Conflict mediation and resolution",
    "objective": "Identify both sides’ needs and propose a fair resolution to a conflict.",
    "vocabulary": [
      {
        "word": "conflict",
        "reading": "කොන්ෆ්ලික්ට්",
        "meaning": "ගැටුම",
        "example": "Let us listen to both sides first.",
        "exampleReading": "ලෙට් අස් ලිසන් ටු බෝත් සයිඩ්ස් ෆර්ස්ට්.",
        "translation": "පළමුව දෙපාර්ශ්වයටම සවන් දෙමු."
      },
      {
        "word": "mediation",
        "reading": "මීඩියේෂන්",
        "meaning": "මැදිහත්වීම",
        "example": "Could you explain what concerns you most?",
        "exampleReading": "කුඩ් යූ එක්ස්ප්ලේන් වොට් කන්සර්න්ස් යූ මෝස්ට්?",
        "translation": "ඔබට වැඩියෙන්ම කනස්සල්ලක් ඇති කරන්නේ කුමක්දැයි පැහැදිලි කළ හැකිද?"
      },
      {
        "word": "misunderstanding",
        "reading": "මිස්අන්ඩර්ස්ටෑන්ඩිං",
        "meaning": "වැරදි අවබෝධය",
        "example": "It seems that there has been a misunderstanding.",
        "exampleReading": "ඉට් සීම්ස් දැට් දෙයාර් හැස් බීන් අ මිස්අන්ඩර්ස්ටෑන්ඩිං.",
        "translation": "වැරදි අවබෝධයක් ඇතිවුණා වගේ මට පේනවා."
      },
      {
        "word": "concern",
        "reading": "කන්සර්න්",
        "meaning": "කනස්සල්ල",
        "example": "Could you explain what concerns you most?",
        "exampleReading": "කුඩ් යූ එක්ස්ප්ලේන් වොට් කන්සර්න්ස් යූ මෝස්ට්?",
        "translation": "ඔබට වැඩියෙන්ම කනස්සල්ලක් ඇති කරන්නේ කුමක්දැයි පැහැදිලි කළ හැකිද?"
      },
      {
        "word": "to clarify",
        "reading": "ටු ක්ලැරිෆයි",
        "meaning": "පැහැදිලි කරන්න",
        "example": "Let us listen to both sides first.",
        "exampleReading": "ලෙට් අස් ලිසන් ටු බෝත් සයිඩ්ස් ෆර්ස්ට්.",
        "translation": "පළමුව දෙපාර්ශ්වයටම සවන් දෙමු."
      },
      {
        "word": "fairness",
        "reading": "ෆෙයාර්නස්",
        "meaning": "සාධාරණත්වය",
        "example": "Could you explain what concerns you most?",
        "exampleReading": "කුඩ් යූ එක්ස්ප්ලේන් වොට් කන්සර්න්ස් යූ මෝස්ට්?",
        "translation": "ඔබට වැඩියෙන්ම කනස්සල්ලක් ඇති කරන්නේ කුමක්දැයි පැහැදිලි කළ හැකිද?"
      },
      {
        "word": "solution",
        "reading": "සොලූෂන්",
        "meaning": "විසඳුම",
        "example": "We can agree on a solution acceptable to both sides.",
        "exampleReading": "වී කැන් අග්‍රී ඔන් අ සොලූෂන් ඇක්සෙප්ටබල් ටු බෝත් සයිඩ්ස්.",
        "translation": "දෙපාර්ශ්වයටම පිළිගත හැකි විසඳුමකට එකඟ වෙන්න පුළුවන්."
      },
      {
        "word": "mutual",
        "reading": "මියුචුවල්",
        "meaning": "අන්‍යෝන්‍ය",
        "example": "We can agree on a solution acceptable to both sides.",
        "exampleReading": "වී කැන් අග්‍රී ඔන් අ සොලූෂන් ඇක්සෙප්ටබල් ටු බෝත් සයිඩ්ස්.",
        "translation": "දෙපාර්ශ්වයටම පිළිගත හැකි විසඳුමකට එකඟ වෙන්න පුළුවන්."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use neutral language, paraphrasing and solution-focused proposals to mediate disagreement.",
    "grammarTerms": [
      {
        "text": "Let us listen to both sides first.",
        "reading": "ලෙට් අස් ලිසන් ටු බෝත් සයිඩ්ස් ෆර්ස්ට්.",
        "meaning": "පළමුව දෙපාර්ශ්වයටම සවන් දෙමු."
      }
    ],
    "examples": [
      {
        "text": "Let us listen to both sides first.",
        "reading": "ලෙට් අස් ලිසන් ටු බෝත් සයිඩ්ස් ෆර්ස්ට්.",
        "meaning": "පළමුව දෙපාර්ශ්වයටම සවන් දෙමු."
      },
      {
        "text": "Could you explain what concerns you most?",
        "reading": "කුඩ් යූ එක්ස්ප්ලේන් වොට් කන්සර්න්ස් යූ මෝස්ට්?",
        "meaning": "ඔබට වැඩියෙන්ම කනස්සල්ලක් ඇති කරන්නේ කුමක්දැයි පැහැදිලි කළ හැකිද?"
      },
      {
        "text": "It seems that there has been a misunderstanding.",
        "reading": "ඉට් සීම්ස් දැට් දෙයාර් හැස් බීන් අ මිස්අන්ඩර්ස්ටෑන්ඩිං.",
        "meaning": "වැරදි අවබෝධයක් ඇතිවුණා වගේ මට පේනවා."
      },
      {
        "text": "We can agree on a solution acceptable to both sides.",
        "reading": "වී කැන් අග්‍රී ඔන් අ සොලූෂන් ඇක්සෙප්ටබල් ටු බෝත් සයිඩ්ස්.",
        "meaning": "දෙපාර්ශ්වයටම පිළිගත හැකි විසඳුමකට එකඟ වෙන්න පුළුවන්."
      }
    ],
    "dialogue": [
      {
        "text": "Let us listen to both sides first.",
        "reading": "ලෙට් අස් ලිසන් ටු බෝත් සයිඩ්ස් ෆර්ස්ට්.",
        "meaning": "පළමුව දෙපාර්ශ්වයටම සවන් දෙමු."
      },
      {
        "text": "Could you explain what concerns you most?",
        "reading": "කුඩ් යූ එක්ස්ප්ලේන් වොට් කන්සර්න්ස් යූ මෝස්ට්?",
        "meaning": "ඔබට වැඩියෙන්ම කනස්සල්ලක් ඇති කරන්නේ කුමක්දැයි පැහැදිලි කළ හැකිද?"
      },
      {
        "text": "It seems that there has been a misunderstanding.",
        "reading": "ඉට් සීම්ස් දැට් දෙයාර් හැස් බීන් අ මිස්අන්ඩර්ස්ටෑන්ඩිං.",
        "meaning": "වැරදි අවබෝධයක් ඇතිවුණා වගේ මට පේනවා."
      },
      {
        "text": "We can agree on a solution acceptable to both sides.",
        "reading": "වී කැන් අග්‍රී ඔන් අ සොලූෂන් ඇක්සෙප්ටබල් ටු බෝත් සයිඩ්ස්.",
        "meaning": "දෙපාර්ශ්වයටම පිළිගත හැකි විසඳුමකට එකඟ වෙන්න පුළුවන්."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "Could you explain what concerns you most?",
      "reading": "කුඩ් යූ එක්ස්ප්ලේන් වොට් කන්සර්න්ස් යූ මෝස්ට්?",
      "options": [
        "ඔබට වැඩියෙන්ම කනස්සල්ලක් ඇති කරන්නේ කුමක්දැයි පැහැදිලි කළ හැකිද?",
        "වැරදි අවබෝධයක් ඇතිවුණා වගේ මට පේනවා.",
        "දෙපාර්ශ්වයටම පිළිගත හැකි විසඳුමකට එකඟ වෙන්න පුළුවන්."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “mediation”.",
        "options": [
          "වැරදි අවබෝධය",
          "මැදිහත්වීම",
          "පැහැදිලි කරන්න",
          "විසඳුම"
        ],
        "answer": 1,
        "explanation": "mediation = මැදිහත්වීම"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “concern”.",
        "options": [
          "පැහැදිලි කරන්න",
          "විසඳුම",
          "කනස්සල්ල",
          "ගැටුම"
        ],
        "answer": 2,
        "explanation": "concern = කනස්සල්ල"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “fairness”.",
        "options": [
          "විසඳුම",
          "ගැටුම",
          "වැරදි අවබෝධය",
          "සාධාරණත්වය"
        ],
        "answer": 3,
        "explanation": "fairness = සාධාරණත්වය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “mutual”.",
        "options": [
          "අන්‍යෝන්‍ය",
          "ගැටුම",
          "වැරදි අවබෝධය",
          "පැහැදිලි කරන්න"
        ],
        "answer": 0,
        "explanation": "mutual = අන්‍යෝන්‍ය"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l11",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 11 · Project risks and decision-making",
    "objective": "Evaluate project risks and justify a decision between alternatives.",
    "vocabulary": [
      {
        "word": "risk",
        "reading": "රිස්ක්",
        "meaning": "අවදානම",
        "example": "We should assess possible risks before making a decision.",
        "exampleReading": "වී ෂුඩ් අසෙස් පොසිබල් රිස්ක්ස් බිෆෝර් මේකින් අ ඩිසිෂන්.",
        "translation": "තීරණයට පෙර ඇතිවිය හැකි අවදානම් ඇගයිය යුතුයි."
      },
      {
        "word": "assessment",
        "reading": "අසෙස්මන්ට්",
        "meaning": "ඇගයීම",
        "example": "This option is feasible within the budget.",
        "exampleReading": "දිස් ඔප්ෂන් ඉස් ෆීසිබල් විදින් දි බජට්.",
        "translation": "මේ විකල්පය අයවැය තුළ කළ හැකියි."
      },
      {
        "word": "priority",
        "reading": "ප්‍රයෝරිටි",
        "meaning": "ප්‍රමුඛතාව",
        "example": "The greatest risk is a delivery delay.",
        "exampleReading": "දි ග්‍රේටස්ට් රිස්ක් ඉස් අ ඩිලිවරි ඩිලේ.",
        "translation": "විශාලතම අවදානම භාරදීම ප්‍රමාද වීමයි."
      },
      {
        "word": "resource",
        "reading": "රිසෝර්ස්",
        "meaning": "සම්පත",
        "example": "Therefore, I recommend a contingency plan.",
        "exampleReading": "දෙයාර්ෆෝර්, අයි රෙකමෙන්ඩ් අ කන්ටින්ජන්සි ප්ලෑන්.",
        "translation": "ඒ නිසා විකල්ප සැලැස්මක් යෝජනා කරනවා."
      },
      {
        "word": "feasible",
        "reading": "ෆීසිබල්",
        "meaning": "කළ හැකි",
        "example": "This option is feasible within the budget.",
        "exampleReading": "දිස් ඔප්ෂන් ඉස් ෆීසිබල් විදින් දි බජට්.",
        "translation": "මේ විකල්පය අයවැය තුළ කළ හැකියි."
      },
      {
        "word": "impact",
        "reading": "ඉම්පැක්ට්",
        "meaning": "බලපෑම",
        "example": "This option is feasible within the budget.",
        "exampleReading": "දිස් ඔප්ෂන් ඉස් ෆීසිබල් විදින් දි බජට්.",
        "translation": "මේ විකල්පය අයවැය තුළ කළ හැකියි."
      },
      {
        "word": "contingency",
        "reading": "කන්ටින්ජන්සි",
        "meaning": "හදිසි විකල්ප සැලැස්ම",
        "example": "Therefore, I recommend a contingency plan.",
        "exampleReading": "දෙයාර්ෆෝර්, අයි රෙකමෙන්ඩ් අ කන්ටින්ජන්සි ප්ලෑන්.",
        "translation": "ඒ නිසා විකල්ප සැලැස්මක් යෝජනා කරනවා."
      },
      {
        "word": "decision",
        "reading": "ඩිසිෂන්",
        "meaning": "තීරණය",
        "example": "We should assess possible risks before making a decision.",
        "exampleReading": "වී ෂුඩ් අසෙස් පොසිබල් රිස්ක්ස් බිෆෝර් මේකින් අ ඩිසිෂන්.",
        "translation": "තීරණයට පෙර ඇතිවිය හැකි අවදානම් ඇගයිය යුතුයි."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use modal verbs and risk language to qualify recommendations rather than making absolute claims.",
    "grammarTerms": [
      {
        "text": "We should assess possible risks before making a decision.",
        "reading": "වී ෂුඩ් අසෙස් පොසිබල් රිස්ක්ස් බිෆෝර් මේකින් අ ඩිසිෂන්.",
        "meaning": "තීරණයට පෙර ඇතිවිය හැකි අවදානම් ඇගයිය යුතුයි."
      }
    ],
    "examples": [
      {
        "text": "We should assess possible risks before making a decision.",
        "reading": "වී ෂුඩ් අසෙස් පොසිබල් රිස්ක්ස් බිෆෝර් මේකින් අ ඩිසිෂන්.",
        "meaning": "තීරණයට පෙර ඇතිවිය හැකි අවදානම් ඇගයිය යුතුයි."
      },
      {
        "text": "This option is feasible within the budget.",
        "reading": "දිස් ඔප්ෂන් ඉස් ෆීසිබල් විදින් දි බජට්.",
        "meaning": "මේ විකල්පය අයවැය තුළ කළ හැකියි."
      },
      {
        "text": "The greatest risk is a delivery delay.",
        "reading": "දි ග්‍රේටස්ට් රිස්ක් ඉස් අ ඩිලිවරි ඩිලේ.",
        "meaning": "විශාලතම අවදානම භාරදීම ප්‍රමාද වීමයි."
      },
      {
        "text": "Therefore, I recommend a contingency plan.",
        "reading": "දෙයාර්ෆෝර්, අයි රෙකමෙන්ඩ් අ කන්ටින්ජන්සි ප්ලෑන්.",
        "meaning": "ඒ නිසා විකල්ප සැලැස්මක් යෝජනා කරනවා."
      }
    ],
    "dialogue": [
      {
        "text": "We should assess possible risks before making a decision.",
        "reading": "වී ෂුඩ් අසෙස් පොසිබල් රිස්ක්ස් බිෆෝර් මේකින් අ ඩිසිෂන්.",
        "meaning": "තීරණයට පෙර ඇතිවිය හැකි අවදානම් ඇගයිය යුතුයි."
      },
      {
        "text": "This option is feasible within the budget.",
        "reading": "දිස් ඔප්ෂන් ඉස් ෆීසිබල් විදින් දි බජට්.",
        "meaning": "මේ විකල්පය අයවැය තුළ කළ හැකියි."
      },
      {
        "text": "The greatest risk is a delivery delay.",
        "reading": "දි ග්‍රේටස්ට් රිස්ක් ඉස් අ ඩිලිවරි ඩිලේ.",
        "meaning": "විශාලතම අවදානම භාරදීම ප්‍රමාද වීමයි."
      },
      {
        "text": "Therefore, I recommend a contingency plan.",
        "reading": "දෙයාර්ෆෝර්, අයි රෙකමෙන්ඩ් අ කන්ටින්ජන්සි ප්ලෑන්.",
        "meaning": "ඒ නිසා විකල්ප සැලැස්මක් යෝජනා කරනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "This option is feasible within the budget.",
      "reading": "දිස් ඔප්ෂන් ඉස් ෆීසිබල් විදින් දි බජට්.",
      "options": [
        "මේ විකල්පය අයවැය තුළ කළ හැකියි.",
        "ඒ නිසා විකල්ප සැලැස්මක් යෝජනා කරනවා.",
        "තීරණයට පෙර ඇතිවිය හැකි අවදානම් ඇගයිය යුතුයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “priority”.",
        "options": [
          "සම්පත",
          "බලපෑම",
          "ප්‍රමුඛතාව",
          "තීරණය"
        ],
        "answer": 2,
        "explanation": "priority = ප්‍රමුඛතාව"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “feasible”.",
        "options": [
          "බලපෑම",
          "තීරණය",
          "ඇගයීම",
          "කළ හැකි"
        ],
        "answer": 3,
        "explanation": "feasible = කළ හැකි"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “contingency”.",
        "options": [
          "හදිසි විකල්ප සැලැස්ම",
          "තීරණය",
          "ඇගයීම",
          "සම්පත"
        ],
        "answer": 0,
        "explanation": "contingency = හදිසි විකල්ප සැලැස්ම"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “risk”.",
        "options": [
          "ඇගයීම",
          "අවදානම",
          "සම්පත",
          "බලපෑම"
        ],
        "answer": 1,
        "explanation": "risk = අවදානම"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l12",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 12 · Professional networking and relationships",
    "objective": "Build professional relationships and exchange opportunities and experience.",
    "vocabulary": [
      {
        "word": "network",
        "reading": "නෙට්වර්ක්",
        "meaning": "ජාලය",
        "example": "It is a pleasure to meet you at this event.",
        "exampleReading": "ඉට් ඉස් අ ප්ලෙෂර් ටු මීට් යූ ඇට් දිස් ඉවෙන්ට්.",
        "translation": "මේ උත්සවයේදී ඔබ හමුවීම සතුටක්."
      },
      {
        "word": "contact",
        "reading": "කොන්ටැක්ට්",
        "meaning": "සම්බන්ධතාව",
        "example": "I work in sales and have experience dealing with clients.",
        "exampleReading": "අයි වර්ක් ඉන් සේල්ස් ඇන්ඩ් හැව් එක්ස්පීරියන්ස් ඩීලින් විත් ක්ලයන්ට්ස්.",
        "translation": "මම විකුණුම් කටයුතු කරන අතර පාරිභෝගිකයන් සමඟ වැඩ කිරීමේ අත්දැකීම් තියෙනවා."
      },
      {
        "word": "acquaintance",
        "reading": "අක්වේන්ටන්ස්",
        "meaning": "හඳුනාගැනීම",
        "example": "We can stay in touch and explore collaboration.",
        "exampleReading": "වී කැන් ස්ටේ ඉන් ටච් ඇන්ඩ් එක්ස්ප්ලෝර් කොලැබරේෂන්.",
        "translation": "අපට සම්බන්ධතා පවත්වාගෙන සහයෝගීතාව සලකා බලන්න පුළුවන්."
      },
      {
        "word": "experience",
        "reading": "එක්ස්පීරියන්ස්",
        "meaning": "අත්දැකීම",
        "example": "I work in sales and have experience dealing with clients.",
        "exampleReading": "අයි වර්ක් ඉන් සේල්ස් ඇන්ඩ් හැව් එක්ස්පීරියන්ස් ඩීලින් විත් ක්ලයන්ට්ස්.",
        "translation": "මම විකුණුම් කටයුතු කරන අතර පාරිභෝගිකයන් සමඟ වැඩ කිරීමේ අත්දැකීම් තියෙනවා."
      },
      {
        "word": "recommendation",
        "reading": "රෙකමෙන්ඩේෂන්",
        "meaning": "නිර්දේශය",
        "example": "Thank you for the useful conversation and recommendation.",
        "exampleReading": "තෑන්ක් යූ ෆෝ දි යූස්ෆුල් කන්වර්සේෂන් ඇන්ඩ් රෙකමෙන්ඩේෂන්.",
        "translation": "ප්‍රයෝජනවත් කතාබහට සහ නිර්දේශයට ස්තුතියි."
      },
      {
        "word": "collaboration",
        "reading": "කොලැබරේෂන්",
        "meaning": "සහයෝගීතාව",
        "example": "We can stay in touch and explore collaboration.",
        "exampleReading": "වී කැන් ස්ටේ ඉන් ටච් ඇන්ඩ් එක්ස්ප්ලෝර් කොලැබරේෂන්.",
        "translation": "අපට සම්බන්ධතා පවත්වාගෙන සහයෝගීතාව සලකා බලන්න පුළුවන්."
      },
      {
        "word": "event",
        "reading": "ඉවෙන්ට්",
        "meaning": "උත්සවය",
        "example": "It is a pleasure to meet you at this event.",
        "exampleReading": "ඉට් ඉස් අ ප්ලෙෂර් ටු මීට් යූ ඇට් දිස් ඉවෙන්ට්.",
        "translation": "මේ උත්සවයේදී ඔබ හමුවීම සතුටක්."
      },
      {
        "word": "introduce",
        "reading": "ඉන්ට්‍රඩියුස්",
        "meaning": "හඳුන්වාදීම",
        "example": "Thank you for the useful conversation and recommendation.",
        "exampleReading": "තෑන්ක් යූ ෆෝ දි යූස්ෆුල් කන්වර්සේෂන් ඇන්ඩ් රෙකමෙන්ඩේෂන්.",
        "translation": "ප්‍රයෝජනවත් කතාබහට සහ නිර්දේශයට ස්තුතියි."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use polite introductions, follow-up questions and present perfect forms to describe professional experience.",
    "grammarTerms": [
      {
        "text": "It is a pleasure to meet you at this event.",
        "reading": "ඉට් ඉස් අ ප්ලෙෂර් ටු මීට් යූ ඇට් දිස් ඉවෙන්ට්.",
        "meaning": "මේ උත්සවයේදී ඔබ හමුවීම සතුටක්."
      }
    ],
    "examples": [
      {
        "text": "It is a pleasure to meet you at this event.",
        "reading": "ඉට් ඉස් අ ප්ලෙෂර් ටු මීට් යූ ඇට් දිස් ඉවෙන්ට්.",
        "meaning": "මේ උත්සවයේදී ඔබ හමුවීම සතුටක්."
      },
      {
        "text": "I work in sales and have experience dealing with clients.",
        "reading": "අයි වර්ක් ඉන් සේල්ස් ඇන්ඩ් හැව් එක්ස්පීරියන්ස් ඩීලින් විත් ක්ලයන්ට්ස්.",
        "meaning": "මම විකුණුම් කටයුතු කරන අතර පාරිභෝගිකයන් සමඟ වැඩ කිරීමේ අත්දැකීම් තියෙනවා."
      },
      {
        "text": "We can stay in touch and explore collaboration.",
        "reading": "වී කැන් ස්ටේ ඉන් ටච් ඇන්ඩ් එක්ස්ප්ලෝර් කොලැබරේෂන්.",
        "meaning": "අපට සම්බන්ධතා පවත්වාගෙන සහයෝගීතාව සලකා බලන්න පුළුවන්."
      },
      {
        "text": "Thank you for the useful conversation and recommendation.",
        "reading": "තෑන්ක් යූ ෆෝ දි යූස්ෆුල් කන්වර්සේෂන් ඇන්ඩ් රෙකමෙන්ඩේෂන්.",
        "meaning": "ප්‍රයෝජනවත් කතාබහට සහ නිර්දේශයට ස්තුතියි."
      }
    ],
    "dialogue": [
      {
        "text": "It is a pleasure to meet you at this event.",
        "reading": "ඉට් ඉස් අ ප්ලෙෂර් ටු මීට් යූ ඇට් දිස් ඉවෙන්ට්.",
        "meaning": "මේ උත්සවයේදී ඔබ හමුවීම සතුටක්."
      },
      {
        "text": "I work in sales and have experience dealing with clients.",
        "reading": "අයි වර්ක් ඉන් සේල්ස් ඇන්ඩ් හැව් එක්ස්පීරියන්ස් ඩීලින් විත් ක්ලයන්ට්ස්.",
        "meaning": "මම විකුණුම් කටයුතු කරන අතර පාරිභෝගිකයන් සමඟ වැඩ කිරීමේ අත්දැකීම් තියෙනවා."
      },
      {
        "text": "We can stay in touch and explore collaboration.",
        "reading": "වී කැන් ස්ටේ ඉන් ටච් ඇන්ඩ් එක්ස්ප්ලෝර් කොලැබරේෂන්.",
        "meaning": "අපට සම්බන්ධතා පවත්වාගෙන සහයෝගීතාව සලකා බලන්න පුළුවන්."
      },
      {
        "text": "Thank you for the useful conversation and recommendation.",
        "reading": "තෑන්ක් යූ ෆෝ දි යූස්ෆුල් කන්වර්සේෂන් ඇන්ඩ් රෙකමෙන්ඩේෂන්.",
        "meaning": "ප්‍රයෝජනවත් කතාබහට සහ නිර්දේශයට ස්තුතියි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "I work in sales and have experience dealing with clients.",
      "reading": "අයි වර්ක් ඉන් සේල්ස් ඇන්ඩ් හැව් එක්ස්පීරියන්ස් ඩීලින් විත් ක්ලයන්ට්ස්.",
      "options": [
        "මම විකුණුම් කටයුතු කරන අතර පාරිභෝගිකයන් සමඟ වැඩ කිරීමේ අත්දැකීම් තියෙනවා.",
        "මේ උත්සවයේදී ඔබ හමුවීම සතුටක්.",
        "අපට සම්බන්ධතා පවත්වාගෙන සහයෝගීතාව සලකා බලන්න පුළුවන්."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “network”.",
        "options": [
          "ජාලය",
          "සම්බන්ධතාව",
          "අත්දැකීම",
          "සහයෝගීතාව"
        ],
        "answer": 0,
        "explanation": "network = ජාලය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “acquaintance”.",
        "options": [
          "අත්දැකීම",
          "හඳුනාගැනීම",
          "සහයෝගීතාව",
          "හඳුන්වාදීම"
        ],
        "answer": 1,
        "explanation": "acquaintance = හඳුනාගැනීම"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “recommendation”.",
        "options": [
          "සහයෝගීතාව",
          "හඳුන්වාදීම",
          "නිර්දේශය",
          "සම්බන්ධතාව"
        ],
        "answer": 2,
        "explanation": "recommendation = නිර්දේශය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “event”.",
        "options": [
          "හඳුන්වාදීම",
          "සම්බන්ධතාව",
          "අත්දැකීම",
          "උත්සවය"
        ],
        "answer": 3,
        "explanation": "event = උත්සවය"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l13",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 13 · Workplace diversity and inclusion",
    "objective": "Discuss respectful collaboration among people with different backgrounds.",
    "vocabulary": [
      {
        "word": "diversity",
        "reading": "ඩයිවර්සිටි",
        "meaning": "විවිධත්වය",
        "example": "Everyone should have equal opportunities to progress.",
        "exampleReading": "එව්රිවන් ෂුඩ් හැව් ඊක්වල් ඔපර්චූනිටීස් ටු ප්‍රොග්‍රෙස්.",
        "translation": "ඉදිරියට යාමට සෑම කෙනෙකුටම සමාන අවස්ථා තිබිය යුතුයි."
      },
      {
        "word": "inclusion",
        "reading": "ඉන්ක්ලූෂන්",
        "meaning": "ඇතුළත් කිරීම",
        "example": "Respect for different opinions strengthens a team.",
        "exampleReading": "රිස්පෙක්ට් ෆෝ ඩිෆරන්ට් ඔපීනියන්ස් ස්ට්‍රෙන්ග්දන්ස් අ ටීම්.",
        "translation": "විවිධ අදහස්වලට ගෞරව කිරීම කණ්ඩායම ශක්තිමත් කරනවා."
      },
      {
        "word": "respect",
        "reading": "රිස්පෙක්ට්",
        "meaning": "ගෞරවය",
        "example": "Respect for different opinions strengthens a team.",
        "exampleReading": "රිස්පෙක්ට් ෆෝ ඩිෆරන්ට් ඔපීනියන්ස් ස්ට්‍රෙන්ග්දන්ස් අ ටීම්.",
        "translation": "විවිධ අදහස්වලට ගෞරව කිරීම කණ්ඩායම ශක්තිමත් කරනවා."
      },
      {
        "word": "equality",
        "reading": "ඊක්වොලිටි",
        "meaning": "සමානාත්මතාව",
        "example": "A good team supports every member without prejudice.",
        "exampleReading": "අ ගුඩ් ටීම් සපෝර්ට්ස් එව්රි මෙම්බර් විදවුට් ප්‍රෙජුඩිස්.",
        "translation": "හොඳ කණ්ඩායමක් පූර්ව විනිශ්චයකින් තොරව හැම සාමාජිකයෙකුටම සහාය දෙනවා."
      },
      {
        "word": "belonging",
        "reading": "බිලෝන්ගිං",
        "meaning": "අයත්භාවය",
        "example": "Everyone should have equal opportunities to progress.",
        "exampleReading": "එව්රිවන් ෂුඩ් හැව් ඊක්වල් ඔපර්චූනිටීස් ටු ප්‍රොග්‍රෙස්.",
        "translation": "ඉදිරියට යාමට සෑම කෙනෙකුටම සමාන අවස්ථා තිබිය යුතුයි."
      },
      {
        "word": "prejudice",
        "reading": "ප්‍රෙජුඩිස්",
        "meaning": "පූර්ව විනිශ්චය",
        "example": "A good team supports every member without prejudice.",
        "exampleReading": "අ ගුඩ් ටීම් සපෝර්ට්ස් එව්රි මෙම්බර් විදවුට් ප්‍රෙජුඩිස්.",
        "translation": "හොඳ කණ්ඩායමක් පූර්ව විනිශ්චයකින් තොරව හැම සාමාජිකයෙකුටම සහාය දෙනවා."
      },
      {
        "word": "accessibility",
        "reading": "ඇක්සෙසිබිලිටි",
        "meaning": "ප්‍රවේශ පහසුව",
        "example": "We should remove barriers that make access difficult.",
        "exampleReading": "වී ෂුඩ් රිමූව් බැරියර්ස් දැට් මේක් ඇක්සෙස් ඩිෆිකල්ට්.",
        "translation": "ප්‍රවේශය අපහසු කරන බාධා ඉවත් කළ යුතුයි."
      },
      {
        "word": "support",
        "reading": "සපෝර්ට්",
        "meaning": "සහාය දීම",
        "example": "A good team supports every member without prejudice.",
        "exampleReading": "අ ගුඩ් ටීම් සපෝර්ට්ස් එව්රි මෙම්බර් විදවුට් ප්‍රෙජුඩිස්.",
        "translation": "හොඳ කණ්ඩායමක් පූර්ව විනිශ්චයකින් තොරව හැම සාමාජිකයෙකුටම සහාය දෙනවා."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use relative clauses and inclusive language to discuss fairness and belonging.",
    "grammarTerms": [
      {
        "text": "Everyone should have equal opportunities to progress.",
        "reading": "එව්රිවන් ෂුඩ් හැව් ඊක්වල් ඔපර්චූනිටීස් ටු ප්‍රොග්‍රෙස්.",
        "meaning": "ඉදිරියට යාමට සෑම කෙනෙකුටම සමාන අවස්ථා තිබිය යුතුයි."
      }
    ],
    "examples": [
      {
        "text": "Everyone should have equal opportunities to progress.",
        "reading": "එව්රිවන් ෂුඩ් හැව් ඊක්වල් ඔපර්චූනිටීස් ටු ප්‍රොග්‍රෙස්.",
        "meaning": "ඉදිරියට යාමට සෑම කෙනෙකුටම සමාන අවස්ථා තිබිය යුතුයි."
      },
      {
        "text": "Respect for different opinions strengthens a team.",
        "reading": "රිස්පෙක්ට් ෆෝ ඩිෆරන්ට් ඔපීනියන්ස් ස්ට්‍රෙන්ග්දන්ස් අ ටීම්.",
        "meaning": "විවිධ අදහස්වලට ගෞරව කිරීම කණ්ඩායම ශක්තිමත් කරනවා."
      },
      {
        "text": "We should remove barriers that make access difficult.",
        "reading": "වී ෂුඩ් රිමූව් බැරියර්ස් දැට් මේක් ඇක්සෙස් ඩිෆිකල්ට්.",
        "meaning": "ප්‍රවේශය අපහසු කරන බාධා ඉවත් කළ යුතුයි."
      },
      {
        "text": "A good team supports every member without prejudice.",
        "reading": "අ ගුඩ් ටීම් සපෝර්ට්ස් එව්රි මෙම්බර් විදවුට් ප්‍රෙජුඩිස්.",
        "meaning": "හොඳ කණ්ඩායමක් පූර්ව විනිශ්චයකින් තොරව හැම සාමාජිකයෙකුටම සහාය දෙනවා."
      }
    ],
    "dialogue": [
      {
        "text": "Everyone should have equal opportunities to progress.",
        "reading": "එව්රිවන් ෂුඩ් හැව් ඊක්වල් ඔපර්චූනිටීස් ටු ප්‍රොග්‍රෙස්.",
        "meaning": "ඉදිරියට යාමට සෑම කෙනෙකුටම සමාන අවස්ථා තිබිය යුතුයි."
      },
      {
        "text": "Respect for different opinions strengthens a team.",
        "reading": "රිස්පෙක්ට් ෆෝ ඩිෆරන්ට් ඔපීනියන්ස් ස්ට්‍රෙන්ග්දන්ස් අ ටීම්.",
        "meaning": "විවිධ අදහස්වලට ගෞරව කිරීම කණ්ඩායම ශක්තිමත් කරනවා."
      },
      {
        "text": "We should remove barriers that make access difficult.",
        "reading": "වී ෂුඩ් රිමූව් බැරියර්ස් දැට් මේක් ඇක්සෙස් ඩිෆිකල්ට්.",
        "meaning": "ප්‍රවේශය අපහසු කරන බාධා ඉවත් කළ යුතුයි."
      },
      {
        "text": "A good team supports every member without prejudice.",
        "reading": "අ ගුඩ් ටීම් සපෝර්ට්ස් එව්රි මෙම්බර් විදවුට් ප්‍රෙජුඩිස්.",
        "meaning": "හොඳ කණ්ඩායමක් පූර්ව විනිශ්චයකින් තොරව හැම සාමාජිකයෙකුටම සහාය දෙනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "Respect for different opinions strengthens a team.",
      "reading": "රිස්පෙක්ට් ෆෝ ඩිෆරන්ට් ඔපීනියන්ස් ස්ට්‍රෙන්ග්දන්ස් අ ටීම්.",
      "options": [
        "විවිධ අදහස්වලට ගෞරව කිරීම කණ්ඩායම ශක්තිමත් කරනවා.",
        "ඉදිරියට යාමට සෑම කෙනෙකුටම සමාන අවස්ථා තිබිය යුතුයි.",
        "ප්‍රවේශය අපහසු කරන බාධා ඉවත් කළ යුතුයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “inclusion”.",
        "options": [
          "ගෞරවය",
          "ඇතුළත් කිරීම",
          "අයත්භාවය",
          "ප්‍රවේශ පහසුව"
        ],
        "answer": 1,
        "explanation": "inclusion = ඇතුළත් කිරීම"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “equality”.",
        "options": [
          "අයත්භාවය",
          "ප්‍රවේශ පහසුව",
          "සමානාත්මතාව",
          "විවිධත්වය"
        ],
        "answer": 2,
        "explanation": "equality = සමානාත්මතාව"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “prejudice”.",
        "options": [
          "ප්‍රවේශ පහසුව",
          "විවිධත්වය",
          "ගෞරවය",
          "පූර්ව විනිශ්චය"
        ],
        "answer": 3,
        "explanation": "prejudice = පූර්ව විනිශ්චය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “support”.",
        "options": [
          "සහාය දීම",
          "විවිධත්වය",
          "ගෞරවය",
          "අයත්භාවය"
        ],
        "answer": 0,
        "explanation": "support = සහාය දීම"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l14",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 14 · Technological innovation and ethics",
    "objective": "Evaluate the benefits of technology alongside privacy and ethical limits.",
    "vocabulary": [
      {
        "word": "innovation",
        "reading": "ඉනොවේෂන්",
        "meaning": "නවෝත්පාදනය",
        "example": "An algorithm can speed up work, but it must be transparent.",
        "exampleReading": "ඇන් ඇල්ගොරිතම් කැන් ස්පීඩ් අප් වර්ක්, බට් ඉට් මස්ට් බී ට්‍රාන්ස්පැරන්ට්.",
        "translation": "ඇල්ගොරිතමයකින් වැඩ වේගවත් කළ හැකි නමුත් එය විනිවිදභාවයෙන් යුතු විය යුතුයි."
      },
      {
        "word": "privacy",
        "reading": "ප්‍රයිවසි",
        "meaning": "පෞද්ගලිකත්වය",
        "example": "Personal data must not be used without permission.",
        "exampleReading": "පර්සනල් ඩේටා මස්ට් නොට් බී යූස්ඩ් විදවුට් පර්මිෂන්.",
        "translation": "අවසරයකින් තොරව පුද්ගලික දත්ත භාවිත නොකළ යුතුයි."
      },
      {
        "word": "algorithm",
        "reading": "ඇල්ගොරිතම්",
        "meaning": "ඇල්ගොරිතමය",
        "example": "An algorithm can speed up work, but it must be transparent.",
        "exampleReading": "ඇන් ඇල්ගොරිතම් කැන් ස්පීඩ් අප් වර්ක්, බට් ඉට් මස්ට් බී ට්‍රාන්ස්පැරන්ට්.",
        "translation": "ඇල්ගොරිතමයකින් වැඩ වේගවත් කළ හැකි නමුත් එය විනිවිදභාවයෙන් යුතු විය යුතුයි."
      },
      {
        "word": "data",
        "reading": "ඩේටා",
        "meaning": "දත්ත",
        "example": "Personal data must not be used without permission.",
        "exampleReading": "පර්සනල් ඩේටා මස්ට් නොට් බී යූස්ඩ් විදවුට් පර්මිෂන්.",
        "translation": "අවසරයකින් තොරව පුද්ගලික දත්ත භාවිත නොකළ යුතුයි."
      },
      {
        "word": "bias",
        "reading": "බයස්",
        "meaning": "පක්ෂපාතීත්වය",
        "example": "An algorithm can speed up work, but it must be transparent.",
        "exampleReading": "ඇන් ඇල්ගොරිතම් කැන් ස්පීඩ් අප් වර්ක්, බට් ඉට් මස්ට් බී ට්‍රාන්ස්පැරන්ට්.",
        "translation": "ඇල්ගොරිතමයකින් වැඩ වේගවත් කළ හැකි නමුත් එය විනිවිදභාවයෙන් යුතු විය යුතුයි."
      },
      {
        "word": "security",
        "reading": "සික්‍යුරිටි",
        "meaning": "ආරක්ෂාව",
        "example": "Personal data must not be used without permission.",
        "exampleReading": "පර්සනල් ඩේටා මස්ට් නොට් බී යූස්ඩ් විදවුට් පර්මිෂන්.",
        "translation": "අවසරයකින් තොරව පුද්ගලික දත්ත භාවිත නොකළ යුතුයි."
      },
      {
        "word": "accountability",
        "reading": "අකවුන්ටබිලිටි",
        "meaning": "වගකීම",
        "example": "We need to check whether the system makes mistakes.",
        "exampleReading": "වී නීඩ් ටු චෙක් වෙදර් දි සිස්ටම් මේක්ස් මිස්ටේක්ස්.",
        "translation": "පද්ධතිය වැරදි කරනවාදැයි පරීක්ෂා කළ යුතුයි."
      },
      {
        "word": "regulation",
        "reading": "රෙගියුලේෂන්",
        "meaning": "නියාමනය",
        "example": "Users must know how their data is stored.",
        "exampleReading": "යූසර්ස් මස්ට් නෝ හවු දෙයාර් ඩේටා ඉස් ස්ටෝර්ඩ්.",
        "translation": "තම දත්ත සුරක්ෂිත කරන්නේ කෙසේදැයි පරිශීලකයන් දැනගත යුතුයි."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use concession, obligation and cautious modal language when evaluating technology.",
    "grammarTerms": [
      {
        "text": "An algorithm can speed up work, but it must be transparent.",
        "reading": "ඇන් ඇල්ගොරිතම් කැන් ස්පීඩ් අප් වර්ක්, බට් ඉට් මස්ට් බී ට්‍රාන්ස්පැරන්ට්.",
        "meaning": "ඇල්ගොරිතමයකින් වැඩ වේගවත් කළ හැකි නමුත් එය විනිවිදභාවයෙන් යුතු විය යුතුයි."
      }
    ],
    "examples": [
      {
        "text": "An algorithm can speed up work, but it must be transparent.",
        "reading": "ඇන් ඇල්ගොරිතම් කැන් ස්පීඩ් අප් වර්ක්, බට් ඉට් මස්ට් බී ට්‍රාන්ස්පැරන්ට්.",
        "meaning": "ඇල්ගොරිතමයකින් වැඩ වේගවත් කළ හැකි නමුත් එය විනිවිදභාවයෙන් යුතු විය යුතුයි."
      },
      {
        "text": "Personal data must not be used without permission.",
        "reading": "පර්සනල් ඩේටා මස්ට් නොට් බී යූස්ඩ් විදවුට් පර්මිෂන්.",
        "meaning": "අවසරයකින් තොරව පුද්ගලික දත්ත භාවිත නොකළ යුතුයි."
      },
      {
        "text": "We need to check whether the system makes mistakes.",
        "reading": "වී නීඩ් ටු චෙක් වෙදර් දි සිස්ටම් මේක්ස් මිස්ටේක්ස්.",
        "meaning": "පද්ධතිය වැරදි කරනවාදැයි පරීක්ෂා කළ යුතුයි."
      },
      {
        "text": "Users must know how their data is stored.",
        "reading": "යූසර්ස් මස්ට් නෝ හවු දෙයාර් ඩේටා ඉස් ස්ටෝර්ඩ්.",
        "meaning": "තම දත්ත සුරක්ෂිත කරන්නේ කෙසේදැයි පරිශීලකයන් දැනගත යුතුයි."
      }
    ],
    "dialogue": [
      {
        "text": "An algorithm can speed up work, but it must be transparent.",
        "reading": "ඇන් ඇල්ගොරිතම් කැන් ස්පීඩ් අප් වර්ක්, බට් ඉට් මස්ට් බී ට්‍රාන්ස්පැරන්ට්.",
        "meaning": "ඇල්ගොරිතමයකින් වැඩ වේගවත් කළ හැකි නමුත් එය විනිවිදභාවයෙන් යුතු විය යුතුයි."
      },
      {
        "text": "Personal data must not be used without permission.",
        "reading": "පර්සනල් ඩේටා මස්ට් නොට් බී යූස්ඩ් විදවුට් පර්මිෂන්.",
        "meaning": "අවසරයකින් තොරව පුද්ගලික දත්ත භාවිත නොකළ යුතුයි."
      },
      {
        "text": "We need to check whether the system makes mistakes.",
        "reading": "වී නීඩ් ටු චෙක් වෙදර් දි සිස්ටම් මේක්ස් මිස්ටේක්ස්.",
        "meaning": "පද්ධතිය වැරදි කරනවාදැයි පරීක්ෂා කළ යුතුයි."
      },
      {
        "text": "Users must know how their data is stored.",
        "reading": "යූසර්ස් මස්ට් නෝ හවු දෙයාර් ඩේටා ඉස් ස්ටෝර්ඩ්.",
        "meaning": "තම දත්ත සුරක්ෂිත කරන්නේ කෙසේදැයි පරිශීලකයන් දැනගත යුතුයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "Personal data must not be used without permission.",
      "reading": "පර්සනල් ඩේටා මස්ට් නොට් බී යූස්ඩ් විදවුට් පර්මිෂන්.",
      "options": [
        "අවසරයකින් තොරව පුද්ගලික දත්ත භාවිත නොකළ යුතුයි.",
        "ඇල්ගොරිතමයකින් වැඩ වේගවත් කළ හැකි නමුත් එය විනිවිදභාවයෙන් යුතු විය යුතුයි.",
        "පද්ධතිය වැරදි කරනවාදැයි පරීක්ෂා කළ යුතුයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “algorithm”.",
        "options": [
          "දත්ත",
          "ආරක්ෂාව",
          "ඇල්ගොරිතමය",
          "නියාමනය"
        ],
        "answer": 2,
        "explanation": "algorithm = ඇල්ගොරිතමය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “bias”.",
        "options": [
          "ආරක්ෂාව",
          "නියාමනය",
          "පෞද්ගලිකත්වය",
          "පක්ෂපාතීත්වය"
        ],
        "answer": 3,
        "explanation": "bias = පක්ෂපාතීත්වය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “accountability”.",
        "options": [
          "වගකීම",
          "නියාමනය",
          "පෞද්ගලිකත්වය",
          "දත්ත"
        ],
        "answer": 0,
        "explanation": "accountability = වගකීම"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “innovation”.",
        "options": [
          "පෞද්ගලිකත්වය",
          "නවෝත්පාදනය",
          "දත්ත",
          "ආරක්ෂාව"
        ],
        "answer": 1,
        "explanation": "innovation = නවෝත්පාදනය"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l15",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 15 · Environmental policy and sustainability",
    "objective": "Discuss environmental policy and individual responsibility with reasoned arguments.",
    "vocabulary": [
      {
        "word": "sustainability",
        "reading": "සස්ටේනබිලිටි",
        "meaning": "තිරසාරත්වය",
        "example": "The city should invest in renewable energy sources.",
        "exampleReading": "දි සිටි ෂුඩ් ඉන්වෙස්ට් ඉන් රිනියුවබල් එනර්ජි සෝර්සස්.",
        "translation": "නගරය පුනර්ජනනීය බලශක්ති මූලාශ්‍රවල ආයෝජනය කළ යුතුයි."
      },
      {
        "word": "emission",
        "reading": "ඉමිෂන්",
        "meaning": "විමෝචනය",
        "example": "Reducing waste requires changes in daily habits.",
        "exampleReading": "රිඩියුසිං වේස්ට් රික්වයර්ස් චේන්ජස් ඉන් ඩේලි හැබිට්ස්.",
        "translation": "අපද්‍රව්‍ය අඩු කිරීමට දෛනික පුරුදු වෙනස් කළ යුතුයි."
      },
      {
        "word": "renewable",
        "reading": "රිනියුවබල්",
        "meaning": "නැවත භාවිත කළ හැකි",
        "example": "The city should invest in renewable energy sources.",
        "exampleReading": "දි සිටි ෂුඩ් ඉන්වෙස්ට් ඉන් රිනියුවබල් එනර්ජි සෝර්සස්.",
        "translation": "නගරය පුනර්ජනනීය බලශක්ති මූලාශ්‍රවල ආයෝජනය කළ යුතුයි."
      },
      {
        "word": "waste",
        "reading": "වේස්ට්",
        "meaning": "අපද්‍රව්‍ය",
        "example": "Reducing waste requires changes in daily habits.",
        "exampleReading": "රිඩියුසිං වේස්ට් රික්වයර්ස් චේන්ජස් ඉන් ඩේලි හැබිට්ස්.",
        "translation": "අපද්‍රව්‍ය අඩු කිරීමට දෛනික පුරුදු වෙනස් කළ යුතුයි."
      },
      {
        "word": "resource",
        "reading": "රිසෝර්ස්",
        "meaning": "සම්පත",
        "example": "The city should invest in renewable energy sources.",
        "exampleReading": "දි සිටි ෂුඩ් ඉන්වෙස්ට් ඉන් රිනියුවබල් එනර්ජි සෝර්සස්.",
        "translation": "නගරය පුනර්ජනනීය බලශක්ති මූලාශ්‍රවල ආයෝජනය කළ යුතුයි."
      },
      {
        "word": "pollution",
        "reading": "පොලූෂන්",
        "meaning": "දූෂණය",
        "example": "These measures can significantly reduce pollution.",
        "exampleReading": "දීස් මෙෂර්ස් කැන් සිග්නිෆිකන්ට්ලි රිඩියුස් පොලූෂන්.",
        "translation": "මෙම පියවරවලින් දූෂණය සැලකිය යුතු ලෙස අඩු කළ හැකියි."
      },
      {
        "word": "measure",
        "reading": "මෙෂර්",
        "meaning": "පියවර",
        "example": "These measures can significantly reduce pollution.",
        "exampleReading": "දීස් මෙෂර්ස් කැන් සිග්නිෆිකන්ට්ලි රිඩියුස් පොලූෂන්.",
        "translation": "මෙම පියවරවලින් දූෂණය සැලකිය යුතු ලෙස අඩු කළ හැකියි."
      },
      {
        "word": "encourage",
        "reading": "එන්කරේජ්",
        "meaning": "ප්‍රවර්ධනය කිරීම",
        "example": "Everyone can contribute to more responsible consumption.",
        "exampleReading": "එව්රිවන් කැන් කන්ට්‍රිබියුට් ටු මෝර් රිස්පොන්සිබල් කන්සම්ප්ෂන්.",
        "translation": "වගකීම් සහිත පරිභෝජනයට හැමෝටම දායක විය හැකියි."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use purpose clauses and cause-and-effect language to discuss sustainable policy.",
    "grammarTerms": [
      {
        "text": "The city should invest in renewable energy sources.",
        "reading": "දි සිටි ෂුඩ් ඉන්වෙස්ට් ඉන් රිනියුවබල් එනර්ජි සෝර්සස්.",
        "meaning": "නගරය පුනර්ජනනීය බලශක්ති මූලාශ්‍රවල ආයෝජනය කළ යුතුයි."
      }
    ],
    "examples": [
      {
        "text": "The city should invest in renewable energy sources.",
        "reading": "දි සිටි ෂුඩ් ඉන්වෙස්ට් ඉන් රිනියුවබල් එනර්ජි සෝර්සස්.",
        "meaning": "නගරය පුනර්ජනනීය බලශක්ති මූලාශ්‍රවල ආයෝජනය කළ යුතුයි."
      },
      {
        "text": "Reducing waste requires changes in daily habits.",
        "reading": "රිඩියුසිං වේස්ට් රික්වයර්ස් චේන්ජස් ඉන් ඩේලි හැබිට්ස්.",
        "meaning": "අපද්‍රව්‍ය අඩු කිරීමට දෛනික පුරුදු වෙනස් කළ යුතුයි."
      },
      {
        "text": "These measures can significantly reduce pollution.",
        "reading": "දීස් මෙෂර්ස් කැන් සිග්නිෆිකන්ට්ලි රිඩියුස් පොලූෂන්.",
        "meaning": "මෙම පියවරවලින් දූෂණය සැලකිය යුතු ලෙස අඩු කළ හැකියි."
      },
      {
        "text": "Everyone can contribute to more responsible consumption.",
        "reading": "එව්රිවන් කැන් කන්ට්‍රිබියුට් ටු මෝර් රිස්පොන්සිබල් කන්සම්ප්ෂන්.",
        "meaning": "වගකීම් සහිත පරිභෝජනයට හැමෝටම දායක විය හැකියි."
      }
    ],
    "dialogue": [
      {
        "text": "The city should invest in renewable energy sources.",
        "reading": "දි සිටි ෂුඩ් ඉන්වෙස්ට් ඉන් රිනියුවබල් එනර්ජි සෝර්සස්.",
        "meaning": "නගරය පුනර්ජනනීය බලශක්ති මූලාශ්‍රවල ආයෝජනය කළ යුතුයි."
      },
      {
        "text": "Reducing waste requires changes in daily habits.",
        "reading": "රිඩියුසිං වේස්ට් රික්වයර්ස් චේන්ජස් ඉන් ඩේලි හැබිට්ස්.",
        "meaning": "අපද්‍රව්‍ය අඩු කිරීමට දෛනික පුරුදු වෙනස් කළ යුතුයි."
      },
      {
        "text": "These measures can significantly reduce pollution.",
        "reading": "දීස් මෙෂර්ස් කැන් සිග්නිෆිකන්ට්ලි රිඩියුස් පොලූෂන්.",
        "meaning": "මෙම පියවරවලින් දූෂණය සැලකිය යුතු ලෙස අඩු කළ හැකියි."
      },
      {
        "text": "Everyone can contribute to more responsible consumption.",
        "reading": "එව්රිවන් කැන් කන්ට්‍රිබියුට් ටු මෝර් රිස්පොන්සිබල් කන්සම්ප්ෂන්.",
        "meaning": "වගකීම් සහිත පරිභෝජනයට හැමෝටම දායක විය හැකියි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "Reducing waste requires changes in daily habits.",
      "reading": "රිඩියුසිං වේස්ට් රික්වයර්ස් චේන්ජස් ඉන් ඩේලි හැබිට්ස්.",
      "options": [
        "අපද්‍රව්‍ය අඩු කිරීමට දෛනික පුරුදු වෙනස් කළ යුතුයි.",
        "නගරය පුනර්ජනනීය බලශක්ති මූලාශ්‍රවල ආයෝජනය කළ යුතුයි.",
        "මෙම පියවරවලින් දූෂණය සැලකිය යුතු ලෙස අඩු කළ හැකියි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “waste”.",
        "options": [
          "සම්පත",
          "පියවර",
          "තිරසාරත්වය",
          "අපද්‍රව්‍ය"
        ],
        "answer": 3,
        "explanation": "waste = අපද්‍රව්‍ය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “pollution”.",
        "options": [
          "දූෂණය",
          "පියවර",
          "තිරසාරත්වය",
          "නැවත භාවිත කළ හැකි"
        ],
        "answer": 0,
        "explanation": "pollution = දූෂණය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “encourage”.",
        "options": [
          "තිරසාරත්වය",
          "ප්‍රවර්ධනය කිරීම",
          "නැවත භාවිත කළ හැකි",
          "සම්පත"
        ],
        "answer": 1,
        "explanation": "encourage = ප්‍රවර්ධනය කිරීම"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “emission”.",
        "options": [
          "නැවත භාවිත කළ හැකි",
          "සම්පත",
          "විමෝචනය",
          "පියවර"
        ],
        "answer": 2,
        "explanation": "emission = විමෝචනය"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l16",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 16 · Economic trends and cost of living",
    "objective": "Explain economic changes and how they affect household budgets.",
    "vocabulary": [
      {
        "word": "inflation",
        "reading": "ඉන්ෆ්ලේෂන්",
        "meaning": "උද්ධමනය",
        "example": "Because of inflation, household purchasing power is falling.",
        "exampleReading": "බිකෝස් ඔෆ් ඉන්ෆ්ලේෂන්, හවුස්හෝල්ඩ් පර්චසිං පවර් ඉස් ෆෝලිං.",
        "translation": "උද්ධමනය නිසා පවුල්වල මිලදී ගැනීමේ හැකියාව අඩු වෙනවා."
      },
      {
        "word": "income",
        "reading": "ඉන්කම්",
        "meaning": "ආදායම",
        "example": "Because of inflation, household purchasing power is falling.",
        "exampleReading": "බිකෝස් ඔෆ් ඉන්ෆ්ලේෂන්, හවුස්හෝල්ඩ් පර්චසිං පවර් ඉස් ෆෝලිං.",
        "translation": "උද්ධමනය නිසා පවුල්වල මිලදී ගැනීමේ හැකියාව අඩු වෙනවා."
      },
      {
        "word": "expense",
        "reading": "එක්ස්පෙන්ස්",
        "meaning": "වියදම",
        "example": "It is important to plan expenses and save regularly.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු ප්ලෑන් එක්ස්පෙන්සස් ඇන්ඩ් සේව් රෙගියුලර්ලි.",
        "translation": "වියදම් සැලසුම් කර නිතිපතා ඉතිරි කිරීම වැදගත්."
      },
      {
        "word": "purchasing power",
        "reading": "පර්චසිං පවර්",
        "meaning": "මිලදී ගැනීමේ හැකියාව",
        "example": "Because of inflation, household purchasing power is falling.",
        "exampleReading": "බිකෝස් ඔෆ් ඉන්ෆ්ලේෂන්, හවුස්හෝල්ඩ් පර්චසිං පවර් ඉස් ෆෝලිං.",
        "translation": "උද්ධමනය නිසා පවුල්වල මිලදී ගැනීමේ හැකියාව අඩු වෙනවා."
      },
      {
        "word": "savings",
        "reading": "සේවිංස්",
        "meaning": "ඉතිරිකිරීම",
        "example": "Prices are rising faster than average wages.",
        "exampleReading": "ප්‍රයිසස් ආ රයිසිං ෆාස්ටර් දැන් ඇවරේජ් වේජස්.",
        "translation": "සාමාන්‍ය වැටුප්වලට වඩා මිල වේගයෙන් වැඩි වෙනවා."
      },
      {
        "word": "interest",
        "reading": "ඉන්ටරස්ට්",
        "meaning": "පොලිය",
        "example": "Because of inflation, household purchasing power is falling.",
        "exampleReading": "බිකෝස් ඔෆ් ඉන්ෆ්ලේෂන්, හවුස්හෝල්ඩ් පර්චසිං පවර් ඉස් ෆෝලිං.",
        "translation": "උද්ධමනය නිසා පවුල්වල මිලදී ගැනීමේ හැකියාව අඩු වෙනවා."
      },
      {
        "word": "rent",
        "reading": "රෙන්ට්",
        "meaning": "කුලිය",
        "example": "It is important to plan expenses and save regularly.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු ප්ලෑන් එක්ස්පෙන්සස් ඇන්ඩ් සේව් රෙගියුලර්ලි.",
        "translation": "වියදම් සැලසුම් කර නිතිපතා ඉතිරි කිරීම වැදගත්."
      },
      {
        "word": "affordable",
        "reading": "අෆෝර්ඩබල්",
        "meaning": "දරාගත හැකි",
        "example": "Housing is becoming less affordable.",
        "exampleReading": "හවුසිං ඉස් බිකමින් ලෙස් අෆෝර්ඩබල්.",
        "translation": "නිවාස වියදම් දරාගැනීම තව තවත් අපහසු වෙනවා."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use comparative structures and hedging to discuss inflation, income and affordability.",
    "grammarTerms": [
      {
        "text": "Prices are rising faster than average wages.",
        "reading": "ප්‍රයිසස් ආ රයිසිං ෆාස්ටර් දැන් ඇවරේජ් වේජස්.",
        "meaning": "සාමාන්‍ය වැටුප්වලට වඩා මිල වේගයෙන් වැඩි වෙනවා."
      }
    ],
    "examples": [
      {
        "text": "Prices are rising faster than average wages.",
        "reading": "ප්‍රයිසස් ආ රයිසිං ෆාස්ටර් දැන් ඇවරේජ් වේජස්.",
        "meaning": "සාමාන්‍ය වැටුප්වලට වඩා මිල වේගයෙන් වැඩි වෙනවා."
      },
      {
        "text": "Because of inflation, household purchasing power is falling.",
        "reading": "බිකෝස් ඔෆ් ඉන්ෆ්ලේෂන්, හවුස්හෝල්ඩ් පර්චසිං පවර් ඉස් ෆෝලිං.",
        "meaning": "උද්ධමනය නිසා පවුල්වල මිලදී ගැනීමේ හැකියාව අඩු වෙනවා."
      },
      {
        "text": "It is important to plan expenses and save regularly.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු ප්ලෑන් එක්ස්පෙන්සස් ඇන්ඩ් සේව් රෙගියුලර්ලි.",
        "meaning": "වියදම් සැලසුම් කර නිතිපතා ඉතිරි කිරීම වැදගත්."
      },
      {
        "text": "Housing is becoming less affordable.",
        "reading": "හවුසිං ඉස් බිකමින් ලෙස් අෆෝර්ඩබල්.",
        "meaning": "නිවාස වියදම් දරාගැනීම තව තවත් අපහසු වෙනවා."
      }
    ],
    "dialogue": [
      {
        "text": "Prices are rising faster than average wages.",
        "reading": "ප්‍රයිසස් ආ රයිසිං ෆාස්ටර් දැන් ඇවරේජ් වේජස්.",
        "meaning": "සාමාන්‍ය වැටුප්වලට වඩා මිල වේගයෙන් වැඩි වෙනවා."
      },
      {
        "text": "Because of inflation, household purchasing power is falling.",
        "reading": "බිකෝස් ඔෆ් ඉන්ෆ්ලේෂන්, හවුස්හෝල්ඩ් පර්චසිං පවර් ඉස් ෆෝලිං.",
        "meaning": "උද්ධමනය නිසා පවුල්වල මිලදී ගැනීමේ හැකියාව අඩු වෙනවා."
      },
      {
        "text": "It is important to plan expenses and save regularly.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු ප්ලෑන් එක්ස්පෙන්සස් ඇන්ඩ් සේව් රෙගියුලර්ලි.",
        "meaning": "වියදම් සැලසුම් කර නිතිපතා ඉතිරි කිරීම වැදගත්."
      },
      {
        "text": "Housing is becoming less affordable.",
        "reading": "හවුසිං ඉස් බිකමින් ලෙස් අෆෝර්ඩබල්.",
        "meaning": "නිවාස වියදම් දරාගැනීම තව තවත් අපහසු වෙනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "Because of inflation, household purchasing power is falling.",
      "reading": "බිකෝස් ඔෆ් ඉන්ෆ්ලේෂන්, හවුස්හෝල්ඩ් පර්චසිං පවර් ඉස් ෆෝලිං.",
      "options": [
        "උද්ධමනය නිසා පවුල්වල මිලදී ගැනීමේ හැකියාව අඩු වෙනවා.",
        "සාමාන්‍ය වැටුප්වලට වඩා මිල වේගයෙන් වැඩි වෙනවා.",
        "වියදම් සැලසුම් කර නිතිපතා ඉතිරි කිරීම වැදගත්."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “savings”.",
        "options": [
          "ඉතිරිකිරීම",
          "පොලිය",
          "දරාගත හැකි",
          "ආදායම"
        ],
        "answer": 0,
        "explanation": "savings = ඉතිරිකිරීම"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “rent”.",
        "options": [
          "දරාගත හැකි",
          "කුලිය",
          "ආදායම",
          "මිලදී ගැනීමේ හැකියාව"
        ],
        "answer": 1,
        "explanation": "rent = කුලිය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “inflation”.",
        "options": [
          "ආදායම",
          "මිලදී ගැනීමේ හැකියාව",
          "උද්ධමනය",
          "පොලිය"
        ],
        "answer": 2,
        "explanation": "inflation = උද්ධමනය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “expense”.",
        "options": [
          "මිලදී ගැනීමේ හැකියාව",
          "පොලිය",
          "දරාගත හැකි",
          "වියදම"
        ],
        "answer": 3,
        "explanation": "expense = වියදම"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l17",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 17 · Academic research and sources",
    "objective": "Evaluate source reliability and summarize research findings.",
    "vocabulary": [
      {
        "word": "research",
        "reading": "රිසර්ච්",
        "meaning": "පර්යේෂණය",
        "example": "However, the research method has certain limitations.",
        "exampleReading": "හවෙවර්, දි රිසර්ච් මෙතඩ් හැස් සර්ටන් ලිමිටේෂන්ස්.",
        "translation": "එසේ වුවත් පර්යේෂණ ක්‍රමයට යම් සීමා තිබෙනවා."
      },
      {
        "word": "source",
        "reading": "සෝර්ස්",
        "meaning": "මූලාශ්‍රය",
        "example": "According to the authors, the sample is sufficiently representative.",
        "exampleReading": "අකෝර්ඩිං ටු දි ඔතර්ස්, දි සැම්පල් ඉස් සෆිෂන්ට්ලි රෙප්‍රසෙන්ටටිව්.",
        "translation": "කතුවරුන්ට අනුව නියැදිය ප්‍රමාණවත් ලෙස නියෝජිතයි."
      },
      {
        "word": "method",
        "reading": "මෙතඩ්",
        "meaning": "ක්‍රමය",
        "example": "However, the research method has certain limitations.",
        "exampleReading": "හවෙවර්, දි රිසර්ච් මෙතඩ් හැස් සර්ටන් ලිමිටේෂන්ස්.",
        "translation": "එසේ වුවත් පර්යේෂණ ක්‍රමයට යම් සීමා තිබෙනවා."
      },
      {
        "word": "sample",
        "reading": "සැම්පල්",
        "meaning": "නියැදිය",
        "example": "According to the authors, the sample is sufficiently representative.",
        "exampleReading": "අකෝර්ඩිං ටු දි ඔතර්ස්, දි සැම්පල් ඉස් සෆිෂන්ට්ලි රෙප්‍රසෙන්ටටිව්.",
        "translation": "කතුවරුන්ට අනුව නියැදිය ප්‍රමාණවත් ලෙස නියෝජිතයි."
      },
      {
        "word": "finding",
        "reading": "ෆයින්ඩිං",
        "meaning": "සොයාගැනීම",
        "example": "The study included three hundred participants.",
        "exampleReading": "දි ස්ටඩි ඉන්ක්ලූඩඩ් ත්‍රී හන්ඩ්‍රඩ් පාර්ටිසිපන්ට්ස්.",
        "translation": "පර්යේෂණයට සහභාගිවූවන් තුන්සියයක් ඇතුළත් වුණා."
      },
      {
        "word": "reliability",
        "reading": "රිලයබිලිටි",
        "meaning": "විශ්වසනීයත්වය",
        "example": "According to the authors, the sample is sufficiently representative.",
        "exampleReading": "අකෝර්ඩිං ටු දි ඔතර්ස්, දි සැම්පල් ඉස් සෆිෂන්ට්ලි රෙප්‍රසෙන්ටටිව්.",
        "translation": "කතුවරුන්ට අනුව නියැදිය ප්‍රමාණවත් ලෙස නියෝජිතයි."
      },
      {
        "word": "conclusion",
        "reading": "කන්ක්ලූෂන්",
        "meaning": "නිගමනය",
        "example": "A conclusion should be based on verifiable data.",
        "exampleReading": "අ කන්ක්ලූෂන් ෂුඩ් බී බේස්ඩ් ඔන් වෙරිෆයිඅබල් ඩේටා.",
        "translation": "නිගමනය තහවුරු කළ හැකි දත්ත මත පදනම් විය යුතුයි."
      },
      {
        "word": "cite",
        "reading": "සයිට්",
        "meaning": "උපුටා දැක්වීම",
        "example": "A conclusion should be based on verifiable data.",
        "exampleReading": "අ කන්ක්ලූෂන් ෂුඩ් බී බේස්ඩ් ඔන් වෙරිෆයිඅබල් ඩේටා.",
        "translation": "නිගමනය තහවුරු කළ හැකි දත්ත මත පදනම් විය යුතුයි."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use reporting verbs, citations in speech and cautious claims to summarize research.",
    "grammarTerms": [
      {
        "text": "The study included three hundred participants.",
        "reading": "දි ස්ටඩි ඉන්ක්ලූඩඩ් ත්‍රී හන්ඩ්‍රඩ් පාර්ටිසිපන්ට්ස්.",
        "meaning": "පර්යේෂණයට සහභාගිවූවන් තුන්සියයක් ඇතුළත් වුණා."
      }
    ],
    "examples": [
      {
        "text": "The study included three hundred participants.",
        "reading": "දි ස්ටඩි ඉන්ක්ලූඩඩ් ත්‍රී හන්ඩ්‍රඩ් පාර්ටිසිපන්ට්ස්.",
        "meaning": "පර්යේෂණයට සහභාගිවූවන් තුන්සියයක් ඇතුළත් වුණා."
      },
      {
        "text": "According to the authors, the sample is sufficiently representative.",
        "reading": "අකෝර්ඩිං ටු දි ඔතර්ස්, දි සැම්පල් ඉස් සෆිෂන්ට්ලි රෙප්‍රසෙන්ටටිව්.",
        "meaning": "කතුවරුන්ට අනුව නියැදිය ප්‍රමාණවත් ලෙස නියෝජිතයි."
      },
      {
        "text": "However, the research method has certain limitations.",
        "reading": "හවෙවර්, දි රිසර්ච් මෙතඩ් හැස් සර්ටන් ලිමිටේෂන්ස්.",
        "meaning": "එසේ වුවත් පර්යේෂණ ක්‍රමයට යම් සීමා තිබෙනවා."
      },
      {
        "text": "A conclusion should be based on verifiable data.",
        "reading": "අ කන්ක්ලූෂන් ෂුඩ් බී බේස්ඩ් ඔන් වෙරිෆයිඅබල් ඩේටා.",
        "meaning": "නිගමනය තහවුරු කළ හැකි දත්ත මත පදනම් විය යුතුයි."
      }
    ],
    "dialogue": [
      {
        "text": "The study included three hundred participants.",
        "reading": "දි ස්ටඩි ඉන්ක්ලූඩඩ් ත්‍රී හන්ඩ්‍රඩ් පාර්ටිසිපන්ට්ස්.",
        "meaning": "පර්යේෂණයට සහභාගිවූවන් තුන්සියයක් ඇතුළත් වුණා."
      },
      {
        "text": "According to the authors, the sample is sufficiently representative.",
        "reading": "අකෝර්ඩිං ටු දි ඔතර්ස්, දි සැම්පල් ඉස් සෆිෂන්ට්ලි රෙප්‍රසෙන්ටටිව්.",
        "meaning": "කතුවරුන්ට අනුව නියැදිය ප්‍රමාණවත් ලෙස නියෝජිතයි."
      },
      {
        "text": "However, the research method has certain limitations.",
        "reading": "හවෙවර්, දි රිසර්ච් මෙතඩ් හැස් සර්ටන් ලිමිටේෂන්ස්.",
        "meaning": "එසේ වුවත් පර්යේෂණ ක්‍රමයට යම් සීමා තිබෙනවා."
      },
      {
        "text": "A conclusion should be based on verifiable data.",
        "reading": "අ කන්ක්ලූෂන් ෂුඩ් බී බේස්ඩ් ඔන් වෙරිෆයිඅබල් ඩේටා.",
        "meaning": "නිගමනය තහවුරු කළ හැකි දත්ත මත පදනම් විය යුතුයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "According to the authors, the sample is sufficiently representative.",
      "reading": "අකෝර්ඩිං ටු දි ඔතර්ස්, දි සැම්පල් ඉස් සෆිෂන්ට්ලි රෙප්‍රසෙන්ටටිව්.",
      "options": [
        "කතුවරුන්ට අනුව නියැදිය ප්‍රමාණවත් ලෙස නියෝජිතයි.",
        "පර්යේෂණයට සහභාගිවූවන් තුන්සියයක් ඇතුළත් වුණා.",
        "එසේ වුවත් පර්යේෂණ ක්‍රමයට යම් සීමා තිබෙනවා."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “reliability”.",
        "options": [
          "නිගමනය",
          "විශ්වසනීයත්වය",
          "පර්යේෂණය",
          "ක්‍රමය"
        ],
        "answer": 1,
        "explanation": "reliability = විශ්වසනීයත්වය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “cite”.",
        "options": [
          "පර්යේෂණය",
          "ක්‍රමය",
          "උපුටා දැක්වීම",
          "සොයාගැනීම"
        ],
        "answer": 2,
        "explanation": "cite = උපුටා දැක්වීම"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “source”.",
        "options": [
          "ක්‍රමය",
          "සොයාගැනීම",
          "නිගමනය",
          "මූලාශ්‍රය"
        ],
        "answer": 3,
        "explanation": "source = මූලාශ්‍රය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “sample”.",
        "options": [
          "නියැදිය",
          "සොයාගැනීම",
          "නිගමනය",
          "පර්යේෂණය"
        ],
        "answer": 0,
        "explanation": "sample = නියැදිය"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l18",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 18 · Legal rights and civic responsibilities",
    "objective": "Discuss basic legal information and distinguish rights from responsibilities.",
    "vocabulary": [
      {
        "word": "right",
        "reading": "රයිට්",
        "meaning": "අයිතිය",
        "example": "Everyone has the right to clear information about a procedure.",
        "exampleReading": "එව්රිවන් හැස් දි රයිට් ටු ක්ලියර් ඉන්ෆොමේෂන් අබවුට් අ ප්‍රොසීජර්.",
        "translation": "ක්‍රියාපටිපාටිය ගැන පැහැදිලි තොරතුරු දැනගැනීමට හැමෝටම අයිතියක් තිබෙනවා."
      },
      {
        "word": "obligation",
        "reading": "ඔබ්ලිගේෂන්",
        "meaning": "වගකීම",
        "example": "Citizens’ responsibilities are defined by law.",
        "exampleReading": "සිටිසන්ස් රිස්පොන්සිබිලිටීස් ආ ඩිෆයින්ඩ් බයි ලෝ.",
        "translation": "පුරවැසියන්ගේ වගකීම් නීතියෙන් තීරණය කර තිබෙනවා."
      },
      {
        "word": "regulation",
        "reading": "රෙගියුලේෂන්",
        "meaning": "නියමය",
        "example": "Before submitting an appeal, check the deadline and authority.",
        "exampleReading": "බිෆෝර් සබ්මිටිං ඇන් අපීල්, චෙක් දි ඩෙඩ්ලයින් ඇන්ඩ් අතෝරිටි.",
        "translation": "අභියාචනයක් ඉදිරිපත් කිරීමට පෙර කාලසීමාව සහ බලධාරියා පරීක්ෂා කරන්න."
      },
      {
        "word": "law",
        "reading": "ලෝ",
        "meaning": "නීතිය",
        "example": "Citizens’ responsibilities are defined by law.",
        "exampleReading": "සිටිසන්ස් රිස්පොන්සිබිලිටීස් ආ ඩිෆයින්ඩ් බයි ලෝ.",
        "translation": "පුරවැසියන්ගේ වගකීම් නීතියෙන් තීරණය කර තිබෙනවා."
      },
      {
        "word": "consent",
        "reading": "කන්සෙන්ට්",
        "meaning": "එකඟතාව",
        "example": "Everyone has the right to clear information about a procedure.",
        "exampleReading": "එව්රිවන් හැස් දි රයිට් ටු ක්ලියර් ඉන්ෆොමේෂන් අබවුට් අ ප්‍රොසීජර්.",
        "translation": "ක්‍රියාපටිපාටිය ගැන පැහැදිලි තොරතුරු දැනගැනීමට හැමෝටම අයිතියක් තිබෙනවා."
      },
      {
        "word": "appeal",
        "reading": "අපීල්",
        "meaning": "අභියාචනය",
        "example": "Before submitting an appeal, check the deadline and authority.",
        "exampleReading": "බිෆෝර් සබ්මිටිං ඇන් අපීල්, චෙක් දි ඩෙඩ්ලයින් ඇන්ඩ් අතෝරිටි.",
        "translation": "අභියාචනයක් ඉදිරිපත් කිරීමට පෙර කාලසීමාව සහ බලධාරියා පරීක්ෂා කරන්න."
      },
      {
        "word": "authority",
        "reading": "අතෝරිටි",
        "meaning": "බලධාරීත්වය",
        "example": "Before submitting an appeal, check the deadline and authority.",
        "exampleReading": "බිෆෝර් සබ්මිටිං ඇන් අපීල්, චෙක් දි ඩෙඩ්ලයින් ඇන්ඩ් අතෝරිටි.",
        "translation": "අභියාචනයක් ඉදිරිපත් කිරීමට පෙර කාලසීමාව සහ බලධාරියා පරීක්ෂා කරන්න."
      },
      {
        "word": "procedure",
        "reading": "ප්‍රොසීජර්",
        "meaning": "ක්‍රියාපටිපාටිය",
        "example": "Everyone has the right to clear information about a procedure.",
        "exampleReading": "එව්රිවන් හැස් දි රයිට් ටු ක්ලියර් ඉන්ෆොමේෂන් අබවුට් අ ප්‍රොසීජර්.",
        "translation": "ක්‍රියාපටිපාටිය ගැන පැහැදිලි තොරතුරු දැනගැනීමට හැමෝටම අයිතියක් තිබෙනවා."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use obligation, permission and entitlement language accurately; distinguish general information from legal advice.",
    "grammarTerms": [
      {
        "text": "Everyone has the right to clear information about a procedure.",
        "reading": "එව්රිවන් හැස් දි රයිට් ටු ක්ලියර් ඉන්ෆොමේෂන් අබවුට් අ ප්‍රොසීජර්.",
        "meaning": "ක්‍රියාපටිපාටිය ගැන පැහැදිලි තොරතුරු දැනගැනීමට හැමෝටම අයිතියක් තිබෙනවා."
      }
    ],
    "examples": [
      {
        "text": "Everyone has the right to clear information about a procedure.",
        "reading": "එව්රිවන් හැස් දි රයිට් ටු ක්ලියර් ඉන්ෆොමේෂන් අබවුට් අ ප්‍රොසීජර්.",
        "meaning": "ක්‍රියාපටිපාටිය ගැන පැහැදිලි තොරතුරු දැනගැනීමට හැමෝටම අයිතියක් තිබෙනවා."
      },
      {
        "text": "Citizens’ responsibilities are defined by law.",
        "reading": "සිටිසන්ස් රිස්පොන්සිබිලිටීස් ආ ඩිෆයින්ඩ් බයි ලෝ.",
        "meaning": "පුරවැසියන්ගේ වගකීම් නීතියෙන් තීරණය කර තිබෙනවා."
      },
      {
        "text": "Before submitting an appeal, check the deadline and authority.",
        "reading": "බිෆෝර් සබ්මිටිං ඇන් අපීල්, චෙක් දි ඩෙඩ්ලයින් ඇන්ඩ් අතෝරිටි.",
        "meaning": "අභියාචනයක් ඉදිරිපත් කිරීමට පෙර කාලසීමාව සහ බලධාරියා පරීක්ෂා කරන්න."
      },
      {
        "text": "For a specific case, seek qualified legal advice.",
        "reading": "ෆෝර් අ ස්පෙසිෆික් කේස්, සීක් ක්වොලිෆයිඩ් ලීගල් ඇඩ්වයිස්.",
        "meaning": "විශේෂිත සිද්ධියකට වෘත්තීය නීති උපදෙස් ලබාගන්න."
      }
    ],
    "dialogue": [
      {
        "text": "Everyone has the right to clear information about a procedure.",
        "reading": "එව්රිවන් හැස් දි රයිට් ටු ක්ලියර් ඉන්ෆොමේෂන් අබවුට් අ ප්‍රොසීජර්.",
        "meaning": "ක්‍රියාපටිපාටිය ගැන පැහැදිලි තොරතුරු දැනගැනීමට හැමෝටම අයිතියක් තිබෙනවා."
      },
      {
        "text": "Citizens’ responsibilities are defined by law.",
        "reading": "සිටිසන්ස් රිස්පොන්සිබිලිටීස් ආ ඩිෆයින්ඩ් බයි ලෝ.",
        "meaning": "පුරවැසියන්ගේ වගකීම් නීතියෙන් තීරණය කර තිබෙනවා."
      },
      {
        "text": "Before submitting an appeal, check the deadline and authority.",
        "reading": "බිෆෝර් සබ්මිටිං ඇන් අපීල්, චෙක් දි ඩෙඩ්ලයින් ඇන්ඩ් අතෝරිටි.",
        "meaning": "අභියාචනයක් ඉදිරිපත් කිරීමට පෙර කාලසීමාව සහ බලධාරියා පරීක්ෂා කරන්න."
      },
      {
        "text": "For a specific case, seek qualified legal advice.",
        "reading": "ෆෝර් අ ස්පෙසිෆික් කේස්, සීක් ක්වොලිෆයිඩ් ලීගල් ඇඩ්වයිස්.",
        "meaning": "විශේෂිත සිද්ධියකට වෘත්තීය නීති උපදෙස් ලබාගන්න."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "Citizens’ responsibilities are defined by law.",
      "reading": "සිටිසන්ස් රිස්පොන්සිබිලිටීස් ආ ඩිෆයින්ඩ් බයි ලෝ.",
      "options": [
        "පුරවැසියන්ගේ වගකීම් නීතියෙන් තීරණය කර තිබෙනවා.",
        "ක්‍රියාපටිපාටිය ගැන පැහැදිලි තොරතුරු දැනගැනීමට හැමෝටම අයිතියක් තිබෙනවා.",
        "අභියාචනයක් ඉදිරිපත් කිරීමට පෙර කාලසීමාව සහ බලධාරියා පරීක්ෂා කරන්න."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “authority”.",
        "options": [
          "ක්‍රියාපටිපාටිය",
          "වගකීම",
          "බලධාරීත්වය",
          "නීතිය"
        ],
        "answer": 2,
        "explanation": "authority = බලධාරීත්වය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “right”.",
        "options": [
          "වගකීම",
          "නීතිය",
          "අභියාචනය",
          "අයිතිය"
        ],
        "answer": 3,
        "explanation": "right = අයිතිය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “regulation”.",
        "options": [
          "නියමය",
          "නීතිය",
          "අභියාචනය",
          "ක්‍රියාපටිපාටිය"
        ],
        "answer": 0,
        "explanation": "regulation = නියමය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “consent”.",
        "options": [
          "අභියාචනය",
          "එකඟතාව",
          "ක්‍රියාපටිපාටිය",
          "වගකීම"
        ],
        "answer": 1,
        "explanation": "consent = එකඟතාව"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l19",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 19 · Healthcare systems and public health",
    "objective": "Discuss healthcare services, prevention and public-health information.",
    "vocabulary": [
      {
        "word": "healthcare",
        "reading": "හෙල්ත්කෙයාර්",
        "meaning": "සෞඛ්‍ය සේවාව",
        "example": "Healthcare facilities should be accessible to everyone.",
        "exampleReading": "හෙල්ත්කෙයාර් ෆසිලිටීස් ෂුඩ් බී ඇක්සෙසිබල් ටු එව්රිවන්.",
        "translation": "සෞඛ්‍ය ආයතන හැමෝටම ප්‍රවේශ විය හැකි විය යුතුයි."
      },
      {
        "word": "prevention",
        "reading": "ප්‍රිවෙන්ෂන්",
        "meaning": "වැළැක්වීම",
        "example": "Healthcare facilities should be accessible to everyone.",
        "exampleReading": "හෙල්ත්කෙයාර් ෆසිලිටීස් ෂුඩ් බී ඇක්සෙසිබල් ටු එව්රිවන්.",
        "translation": "සෞඛ්‍ය ආයතන හැමෝටම ප්‍රවේශ විය හැකි විය යුතුයි."
      },
      {
        "word": "check-up",
        "reading": "චෙක්-අප්",
        "meaning": "පරීක්ෂාව",
        "example": "Preventive check-ups help detect problems early.",
        "exampleReading": "ප්‍රිවෙන්ටිව් චෙක්-අප්ස් හෙල්ප් ඩිටෙක්ට් ප්‍රොබ්ලම්ස් අර්ලි.",
        "translation": "වැළැක්වීමේ පරීක්ෂණ ගැටලු කලින් හඳුනාගැනීමට උපකාරී වෙනවා."
      },
      {
        "word": "availability",
        "reading": "අවේලබිලිටි",
        "meaning": "ලබාගත හැකි බව",
        "example": "Healthcare workers explain available treatment options.",
        "exampleReading": "හෙල්ත්කෙයාර් වර්කර්ස් එක්ස්ප්ලේන් අවේලබල් ට්‍රීට්මන්ට් ඔප්ෂන්ස්.",
        "translation": "සෞඛ්‍ය සේවකයන් ප්‍රතිකාර විකල්ප පැහැදිලි කරනවා."
      },
      {
        "word": "patient",
        "reading": "පේෂන්ට්",
        "meaning": "රෝගියා",
        "example": "Preventive check-ups help detect problems early.",
        "exampleReading": "ප්‍රිවෙන්ටිව් චෙක්-අප්ස් හෙල්ප් ඩිටෙක්ට් ප්‍රොබ්ලම්ස් අර්ලි.",
        "translation": "වැළැක්වීමේ පරීක්ෂණ ගැටලු කලින් හඳුනාගැනීමට උපකාරී වෙනවා."
      },
      {
        "word": "facility",
        "reading": "ෆසිලිටි",
        "meaning": "ආයතනය",
        "example": "Healthcare facilities should be accessible to everyone.",
        "exampleReading": "හෙල්ත්කෙයාර් ෆසිලිටීස් ෂුඩ් බී ඇක්සෙසිබල් ටු එව්රිවන්.",
        "translation": "සෞඛ්‍ය ආයතන හැමෝටම ප්‍රවේශ විය හැකි විය යුතුයි."
      },
      {
        "word": "health worker",
        "reading": "හෙල්ත් වර්කර්",
        "meaning": "සෞඛ්‍ය සේවකයා",
        "example": "Reliable information makes decision-making easier.",
        "exampleReading": "රිලයබල් ඉන්ෆොමේෂන් මේක්ස් ඩිසිෂන් මේකිං ඊසියර්.",
        "translation": "විශ්වාසදායක තොරතුරු තීරණ ගැනීම පහසු කරනවා."
      },
      {
        "word": "inform",
        "reading": "ඉන්ෆෝර්ම්",
        "meaning": "දැනුවත් කිරීම",
        "example": "Reliable information makes decision-making easier.",
        "exampleReading": "රිලයබල් ඉන්ෆොමේෂන් මේක්ස් ඩිසිෂන් මේකිං ඊසියර්.",
        "translation": "විශ්වාසදායක තොරතුරු තීරණ ගැනීම පහසු කරනවා."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use neutral informational language for services, prevention and public-health communication.",
    "grammarTerms": [
      {
        "text": "Preventive check-ups help detect problems early.",
        "reading": "ප්‍රිවෙන්ටිව් චෙක්-අප්ස් හෙල්ප් ඩිටෙක්ට් ප්‍රොබ්ලම්ස් අර්ලි.",
        "meaning": "වැළැක්වීමේ පරීක්ෂණ ගැටලු කලින් හඳුනාගැනීමට උපකාරී වෙනවා."
      }
    ],
    "examples": [
      {
        "text": "Preventive check-ups help detect problems early.",
        "reading": "ප්‍රිවෙන්ටිව් චෙක්-අප්ස් හෙල්ප් ඩිටෙක්ට් ප්‍රොබ්ලම්ස් අර්ලි.",
        "meaning": "වැළැක්වීමේ පරීක්ෂණ ගැටලු කලින් හඳුනාගැනීමට උපකාරී වෙනවා."
      },
      {
        "text": "Healthcare facilities should be accessible to everyone.",
        "reading": "හෙල්ත්කෙයාර් ෆසිලිටීස් ෂුඩ් බී ඇක්සෙසිබල් ටු එව්රිවන්.",
        "meaning": "සෞඛ්‍ය ආයතන හැමෝටම ප්‍රවේශ විය හැකි විය යුතුයි."
      },
      {
        "text": "Reliable information makes decision-making easier.",
        "reading": "රිලයබල් ඉන්ෆොමේෂන් මේක්ස් ඩිසිෂන් මේකිං ඊසියර්.",
        "meaning": "විශ්වාසදායක තොරතුරු තීරණ ගැනීම පහසු කරනවා."
      },
      {
        "text": "Healthcare workers explain available treatment options.",
        "reading": "හෙල්ත්කෙයාර් වර්කර්ස් එක්ස්ප්ලේන් අවේලබල් ට්‍රීට්මන්ට් ඔප්ෂන්ස්.",
        "meaning": "සෞඛ්‍ය සේවකයන් ප්‍රතිකාර විකල්ප පැහැදිලි කරනවා."
      }
    ],
    "dialogue": [
      {
        "text": "Preventive check-ups help detect problems early.",
        "reading": "ප්‍රිවෙන්ටිව් චෙක්-අප්ස් හෙල්ප් ඩිටෙක්ට් ප්‍රොබ්ලම්ස් අර්ලි.",
        "meaning": "වැළැක්වීමේ පරීක්ෂණ ගැටලු කලින් හඳුනාගැනීමට උපකාරී වෙනවා."
      },
      {
        "text": "Healthcare facilities should be accessible to everyone.",
        "reading": "හෙල්ත්කෙයාර් ෆසිලිටීස් ෂුඩ් බී ඇක්සෙසිබල් ටු එව්රිවන්.",
        "meaning": "සෞඛ්‍ය ආයතන හැමෝටම ප්‍රවේශ විය හැකි විය යුතුයි."
      },
      {
        "text": "Reliable information makes decision-making easier.",
        "reading": "රිලයබල් ඉන්ෆොමේෂන් මේක්ස් ඩිසිෂන් මේකිං ඊසියර්.",
        "meaning": "විශ්වාසදායක තොරතුරු තීරණ ගැනීම පහසු කරනවා."
      },
      {
        "text": "Healthcare workers explain available treatment options.",
        "reading": "හෙල්ත්කෙයාර් වර්කර්ස් එක්ස්ප්ලේන් අවේලබල් ට්‍රීට්මන්ට් ඔප්ෂන්ස්.",
        "meaning": "සෞඛ්‍ය සේවකයන් ප්‍රතිකාර විකල්ප පැහැදිලි කරනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "Healthcare facilities should be accessible to everyone.",
      "reading": "හෙල්ත්කෙයාර් ෆසිලිටීස් ෂුඩ් බී ඇක්සෙසිබල් ටු එව්රිවන්.",
      "options": [
        "සෞඛ්‍ය ආයතන හැමෝටම ප්‍රවේශ විය හැකි විය යුතුයි.",
        "වැළැක්වීමේ පරීක්ෂණ ගැටලු කලින් හඳුනාගැනීමට උපකාරී වෙනවා.",
        "විශ්වාසදායක තොරතුරු තීරණ ගැනීම පහසු කරනවා."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “inform”.",
        "options": [
          "සෞඛ්‍ය සේවාව",
          "පරීක්ෂාව",
          "රෝගියා",
          "දැනුවත් කිරීම"
        ],
        "answer": 3,
        "explanation": "inform = දැනුවත් කිරීම"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “prevention”.",
        "options": [
          "වැළැක්වීම",
          "පරීක්ෂාව",
          "රෝගියා",
          "සෞඛ්‍ය සේවකයා"
        ],
        "answer": 0,
        "explanation": "prevention = වැළැක්වීම"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “availability”.",
        "options": [
          "රෝගියා",
          "ලබාගත හැකි බව",
          "සෞඛ්‍ය සේවකයා",
          "සෞඛ්‍ය සේවාව"
        ],
        "answer": 1,
        "explanation": "availability = ලබාගත හැකි බව"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “facility”.",
        "options": [
          "සෞඛ්‍ය සේවකයා",
          "සෞඛ්‍ය සේවාව",
          "ආයතනය",
          "පරීක්ෂාව"
        ],
        "answer": 2,
        "explanation": "facility = ආයතනය"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l20",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 20 · Cultural heritage and tourism",
    "objective": "Discuss heritage preservation and responsible tourism.",
    "vocabulary": [
      {
        "word": "heritage",
        "reading": "හෙරිටේජ්",
        "meaning": "උරුමය",
        "example": "Cultural heritage should be preserved for future generations.",
        "exampleReading": "කල්චරල් හෙරිටේජ් ෂුඩ් බී ප්‍රිසර්ව්ඩ් ෆෝ ෆියුචර් ජෙනරේෂන්ස්.",
        "translation": "අනාගත පරම්පරාවන් වෙනුවෙන් සංස්කෘතික උරුමය රැකගත යුතුයි."
      },
      {
        "word": "cultural heritage",
        "reading": "කල්චරල් හෙරිටේජ්",
        "meaning": "සංස්කෘතික උරුමය",
        "example": "Local crafts create jobs and preserve traditions.",
        "exampleReading": "ලෝකල් ක්‍රාෆ්ට්ස් ක්‍රියේට් ජොබ්ස් ඇන්ඩ් ප්‍රිසර්ව් ට්‍රඩිෂන්ස්.",
        "translation": "දේශීය හස්ත කර්මාන්ත රැකියා ඇති කර සම්ප්‍රදාය රකිනවා."
      },
      {
        "word": "preservation",
        "reading": "ප්‍රෙසර්වේෂන්",
        "meaning": "සංරක්ෂණය",
        "example": "Too many visitors can damage monuments.",
        "exampleReading": "ටූ මෙනි විසිටර්ස් කැන් ඩැමේජ් මොන්යුමන්ට්ස්.",
        "translation": "අධික අමුත්තන් පිරිසක් ස්මාරකවලට හානි කළ හැකියි."
      },
      {
        "word": "visitor",
        "reading": "විසිටර්",
        "meaning": "අමුත්තා",
        "example": "Too many visitors can damage monuments.",
        "exampleReading": "ටූ මෙනි විසිටර්ස් කැන් ඩැමේජ් මොන්යුමන්ට්ස්.",
        "translation": "අධික අමුත්තන් පිරිසක් ස්මාරකවලට හානි කළ හැකියි."
      },
      {
        "word": "local",
        "reading": "ලෝකල්",
        "meaning": "දේශීය",
        "example": "Local crafts create jobs and preserve traditions.",
        "exampleReading": "ලෝකල් ක්‍රාෆ්ට්ස් ක්‍රියේට් ජොබ්ස් ඇන්ඩ් ප්‍රිසර්ව් ට්‍රඩිෂන්ස්.",
        "translation": "දේශීය හස්ත කර්මාන්ත රැකියා ඇති කර සම්ප්‍රදාය රකිනවා."
      },
      {
        "word": "craft",
        "reading": "ක්‍රාෆ්ට්",
        "meaning": "හස්ත කර්මාන්තය",
        "example": "Local crafts create jobs and preserve traditions.",
        "exampleReading": "ලෝකල් ක්‍රාෆ්ට්ස් ක්‍රියේට් ජොබ්ස් ඇන්ඩ් ප්‍රිසර්ව් ට්‍රඩිෂන්ස්.",
        "translation": "දේශීය හස්ත කර්මාන්ත රැකියා ඇති කර සම්ප්‍රදාය රකිනවා."
      },
      {
        "word": "monument",
        "reading": "මොන්යුමන්ට්",
        "meaning": "ස්මාරකය",
        "example": "Too many visitors can damage monuments.",
        "exampleReading": "ටූ මෙනි විසිටර්ස් කැන් ඩැමේජ් මොන්යුමන්ට්ස්.",
        "translation": "අධික අමුත්තන් පිරිසක් ස්මාරකවලට හානි කළ හැකියි."
      },
      {
        "word": "responsible",
        "reading": "රිස්පොන්සිබල්",
        "meaning": "වගකීම් සහිත",
        "example": "Responsible tourism respects the local community.",
        "exampleReading": "රිස්පොන්සිබල් ටුවරිසම් රිස්පෙක්ට්ස් දි ලෝකල් කමියුනිටි.",
        "translation": "වගකීම් සහිත සංචාරක ව්‍යාපාරය දේශීය ප්‍රජාවට ගරු කරනවා."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use conditionals and evaluative language to balance tourism benefits with preservation.",
    "grammarTerms": [
      {
        "text": "Cultural heritage should be preserved for future generations.",
        "reading": "කල්චරල් හෙරිටේජ් ෂුඩ් බී ප්‍රිසර්ව්ඩ් ෆෝ ෆියුචර් ජෙනරේෂන්ස්.",
        "meaning": "අනාගත පරම්පරාවන් වෙනුවෙන් සංස්කෘතික උරුමය රැකගත යුතුයි."
      }
    ],
    "examples": [
      {
        "text": "Cultural heritage should be preserved for future generations.",
        "reading": "කල්චරල් හෙරිටේජ් ෂුඩ් බී ප්‍රිසර්ව්ඩ් ෆෝ ෆියුචර් ජෙනරේෂන්ස්.",
        "meaning": "අනාගත පරම්පරාවන් වෙනුවෙන් සංස්කෘතික උරුමය රැකගත යුතුයි."
      },
      {
        "text": "Local crafts create jobs and preserve traditions.",
        "reading": "ලෝකල් ක්‍රාෆ්ට්ස් ක්‍රියේට් ජොබ්ස් ඇන්ඩ් ප්‍රිසර්ව් ට්‍රඩිෂන්ස්.",
        "meaning": "දේශීය හස්ත කර්මාන්ත රැකියා ඇති කර සම්ප්‍රදාය රකිනවා."
      },
      {
        "text": "Too many visitors can damage monuments.",
        "reading": "ටූ මෙනි විසිටර්ස් කැන් ඩැමේජ් මොන්යුමන්ට්ස්.",
        "meaning": "අධික අමුත්තන් පිරිසක් ස්මාරකවලට හානි කළ හැකියි."
      },
      {
        "text": "Responsible tourism respects the local community.",
        "reading": "රිස්පොන්සිබල් ටුවරිසම් රිස්පෙක්ට්ස් දි ලෝකල් කමියුනිටි.",
        "meaning": "වගකීම් සහිත සංචාරක ව්‍යාපාරය දේශීය ප්‍රජාවට ගරු කරනවා."
      }
    ],
    "dialogue": [
      {
        "text": "Cultural heritage should be preserved for future generations.",
        "reading": "කල්චරල් හෙරිටේජ් ෂුඩ් බී ප්‍රිසර්ව්ඩ් ෆෝ ෆියුචර් ජෙනරේෂන්ස්.",
        "meaning": "අනාගත පරම්පරාවන් වෙනුවෙන් සංස්කෘතික උරුමය රැකගත යුතුයි."
      },
      {
        "text": "Local crafts create jobs and preserve traditions.",
        "reading": "ලෝකල් ක්‍රාෆ්ට්ස් ක්‍රියේට් ජොබ්ස් ඇන්ඩ් ප්‍රිසර්ව් ට්‍රඩිෂන්ස්.",
        "meaning": "දේශීය හස්ත කර්මාන්ත රැකියා ඇති කර සම්ප්‍රදාය රකිනවා."
      },
      {
        "text": "Too many visitors can damage monuments.",
        "reading": "ටූ මෙනි විසිටර්ස් කැන් ඩැමේජ් මොන්යුමන්ට්ස්.",
        "meaning": "අධික අමුත්තන් පිරිසක් ස්මාරකවලට හානි කළ හැකියි."
      },
      {
        "text": "Responsible tourism respects the local community.",
        "reading": "රිස්පොන්සිබල් ටුවරිසම් රිස්පෙක්ට්ස් දි ලෝකල් කමියුනිටි.",
        "meaning": "වගකීම් සහිත සංචාරක ව්‍යාපාරය දේශීය ප්‍රජාවට ගරු කරනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "Local crafts create jobs and preserve traditions.",
      "reading": "ලෝකල් ක්‍රාෆ්ට්ස් ක්‍රියේට් ජොබ්ස් ඇන්ඩ් ප්‍රිසර්ව් ට්‍රඩිෂන්ස්.",
      "options": [
        "දේශීය හස්ත කර්මාන්ත රැකියා ඇති කර සම්ප්‍රදාය රකිනවා.",
        "අනාගත පරම්පරාවන් වෙනුවෙන් සංස්කෘතික උරුමය රැකගත යුතුයි.",
        "අධික අමුත්තන් පිරිසක් ස්මාරකවලට හානි කළ හැකියි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “heritage”.",
        "options": [
          "උරුමය",
          "සම්ප්‍රදාය",
          "අමුත්තා",
          "හස්ත කර්මාන්තය"
        ],
        "answer": 0,
        "explanation": "heritage = උරුමය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “preservation”.",
        "options": [
          "අමුත්තා",
          "සංරක්ෂණය",
          "හස්ත කර්මාන්තය",
          "වගකීම් සහිත"
        ],
        "answer": 1,
        "explanation": "preservation = සංරක්ෂණය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “local”.",
        "options": [
          "හස්ත කර්මාන්තය",
          "වගකීම් සහිත",
          "දේශීය",
          "සම්ප්‍රදාය"
        ],
        "answer": 2,
        "explanation": "local = දේශීය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “monument”.",
        "options": [
          "වගකීම් සහිත",
          "සම්ප්‍රදාය",
          "අමුත්තා",
          "ස්මාරකය"
        ],
        "answer": 3,
        "explanation": "monument = ස්මාරකය"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l21",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 21 · Workplace stress and work-life balance",
    "objective": "Discuss workload, rest and healthy working practices.",
    "vocabulary": [
      {
        "word": "workload",
        "reading": "වර්ක්ලෝඩ්",
        "meaning": "වැඩබර",
        "example": "It is important to assess workload realistically.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු අසෙස් වර්ක්ලෝඩ් රියලිස්ටිකලි.",
        "translation": "වැඩබර යථාර්ථවාදීව ඇගයීම වැදගත්."
      },
      {
        "word": "balance",
        "reading": "බැලන්ස්",
        "meaning": "සමතුලිතතාව",
        "example": "A flexible schedule makes it easier to balance responsibilities.",
        "exampleReading": "අ ෆ්ලෙක්සිබල් ස්කෙජුල් මේක්ස් ඉට් ඊසියර් ටු බැලන්ස් රිස්පොන්සිබිලිටීස්.",
        "translation": "නම්‍යශීලී කාලසටහන වගකීම් සමතුලිත කිරීම පහසු කරනවා."
      },
      {
        "word": "rest",
        "reading": "රෙස්ට්",
        "meaning": "විවේකය",
        "example": "Employees should agree on priorities clearly.",
        "exampleReading": "එම්ප්ලොයීස් ෂුඩ් අග්‍රී ඔන් ප්‍රයෝරිටීස් ක්ලියර්ලි.",
        "translation": "සේවකයන් ප්‍රමුඛතා පැහැදිලිව එකඟ කරගත යුතුයි."
      },
      {
        "word": "deadline",
        "reading": "ඩෙඩ්ලයින්",
        "meaning": "කාලසීමාව",
        "example": "A flexible schedule makes it easier to balance responsibilities.",
        "exampleReading": "අ ෆ්ලෙක්සිබල් ස්කෙජුල් මේක්ස් ඉට් ඊසියර් ටු බැලන්ස් රිස්පොන්සිබිලිටීස්.",
        "translation": "නම්‍යශීලී කාලසටහන වගකීම් සමතුලිත කිරීම පහසු කරනවා."
      },
      {
        "word": "priority",
        "reading": "ප්‍රයෝරිටි",
        "meaning": "ප්‍රමුඛතාව",
        "example": "It is important to assess workload realistically.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු අසෙස් වර්ක්ලෝඩ් රියලිස්ටිකලි.",
        "translation": "වැඩබර යථාර්ථවාදීව ඇගයීම වැදගත්."
      },
      {
        "word": "flexibility",
        "reading": "ෆ්ලෙක්සිබිලිටි",
        "meaning": "නම්‍යශීලීභාවය",
        "example": "Regular breaks can improve concentration.",
        "exampleReading": "රෙගියුලර් බ්‍රේක්ස් කැන් ඉම්ප්‍රූව් කොන්සන්ට්‍රේෂන්.",
        "translation": "නිතිපතා විවේක ගැනීම අවධානය වැඩි කළ හැකියි."
      },
      {
        "word": "exhaustion",
        "reading": "එග්සෝෂන්",
        "meaning": "අධික වෙහෙස",
        "example": "Employees should agree on priorities clearly.",
        "exampleReading": "එම්ප්ලොයීස් ෂුඩ් අග්‍රී ඔන් ප්‍රයෝරිටීස් ක්ලියර්ලි.",
        "translation": "සේවකයන් ප්‍රමුඛතා පැහැදිලිව එකඟ කරගත යුතුයි."
      },
      {
        "word": "support",
        "reading": "සපෝර්ට්",
        "meaning": "සහාය",
        "example": "A flexible schedule makes it easier to balance responsibilities.",
        "exampleReading": "අ ෆ්ලෙක්සිබල් ස්කෙජුල් මේක්ස් ඉට් ඊසියර් ටු බැලන්ස් රිස්පොන්සිබිලිටීස්.",
        "translation": "නම්‍යශීලී කාලසටහන වගකීම් සමතුලිත කිරීම පහසු කරනවා."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use cause-and-effect phrases and recommendations to discuss workload and boundaries.",
    "grammarTerms": [
      {
        "text": "It is important to assess workload realistically.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු අසෙස් වර්ක්ලෝඩ් රියලිස්ටිකලි.",
        "meaning": "වැඩබර යථාර්ථවාදීව ඇගයීම වැදගත්."
      }
    ],
    "examples": [
      {
        "text": "It is important to assess workload realistically.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු අසෙස් වර්ක්ලෝඩ් රියලිස්ටිකලි.",
        "meaning": "වැඩබර යථාර්ථවාදීව ඇගයීම වැදගත්."
      },
      {
        "text": "Regular breaks can improve concentration.",
        "reading": "රෙගියුලර් බ්‍රේක්ස් කැන් ඉම්ප්‍රූව් කොන්සන්ට්‍රේෂන්.",
        "meaning": "නිතිපතා විවේක ගැනීම අවධානය වැඩි කළ හැකියි."
      },
      {
        "text": "Employees should agree on priorities clearly.",
        "reading": "එම්ප්ලොයීස් ෂුඩ් අග්‍රී ඔන් ප්‍රයෝරිටීස් ක්ලියර්ලි.",
        "meaning": "සේවකයන් ප්‍රමුඛතා පැහැදිලිව එකඟ කරගත යුතුයි."
      },
      {
        "text": "A flexible schedule makes it easier to balance responsibilities.",
        "reading": "අ ෆ්ලෙක්සිබල් ස්කෙජුල් මේක්ස් ඉට් ඊසියර් ටු බැලන්ස් රිස්පොන්සිබිලිටීස්.",
        "meaning": "නම්‍යශීලී කාලසටහන වගකීම් සමතුලිත කිරීම පහසු කරනවා."
      }
    ],
    "dialogue": [
      {
        "text": "It is important to assess workload realistically.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු අසෙස් වර්ක්ලෝඩ් රියලිස්ටිකලි.",
        "meaning": "වැඩබර යථාර්ථවාදීව ඇගයීම වැදගත්."
      },
      {
        "text": "Regular breaks can improve concentration.",
        "reading": "රෙගියුලර් බ්‍රේක්ස් කැන් ඉම්ප්‍රූව් කොන්සන්ට්‍රේෂන්.",
        "meaning": "නිතිපතා විවේක ගැනීම අවධානය වැඩි කළ හැකියි."
      },
      {
        "text": "Employees should agree on priorities clearly.",
        "reading": "එම්ප්ලොයීස් ෂුඩ් අග්‍රී ඔන් ප්‍රයෝරිටීස් ක්ලියර්ලි.",
        "meaning": "සේවකයන් ප්‍රමුඛතා පැහැදිලිව එකඟ කරගත යුතුයි."
      },
      {
        "text": "A flexible schedule makes it easier to balance responsibilities.",
        "reading": "අ ෆ්ලෙක්සිබල් ස්කෙජුල් මේක්ස් ඉට් ඊසියර් ටු බැලන්ස් රිස්පොන්සිබිලිටීස්.",
        "meaning": "නම්‍යශීලී කාලසටහන වගකීම් සමතුලිත කිරීම පහසු කරනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "Regular breaks can improve concentration.",
      "reading": "රෙගියුලර් බ්‍රේක්ස් කැන් ඉම්ප්‍රූව් කොන්සන්ට්‍රේෂන්.",
      "options": [
        "නිතිපතා විවේක ගැනීම අවධානය වැඩි කළ හැකියි.",
        "වැඩබර යථාර්ථවාදීව ඇගයීම වැදගත්.",
        "සේවකයන් ප්‍රමුඛතා පැහැදිලිව එකඟ කරගත යුතුයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “balance”.",
        "options": [
          "විවේකය",
          "සමතුලිතතාව",
          "ප්‍රමුඛතාව",
          "අධික වෙහෙස"
        ],
        "answer": 1,
        "explanation": "balance = සමතුලිතතාව"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “deadline”.",
        "options": [
          "ප්‍රමුඛතාව",
          "අධික වෙහෙස",
          "කාලසීමාව",
          "වැඩබර"
        ],
        "answer": 2,
        "explanation": "deadline = කාලසීමාව"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “flexibility”.",
        "options": [
          "අධික වෙහෙස",
          "වැඩබර",
          "විවේකය",
          "නම්‍යශීලීභාවය"
        ],
        "answer": 3,
        "explanation": "flexibility = නම්‍යශීලීභාවය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “support”.",
        "options": [
          "සහාය",
          "වැඩබර",
          "විවේකය",
          "ප්‍රමුඛතාව"
        ],
        "answer": 0,
        "explanation": "support = සහාය"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l22",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 22 · Global trade and supply chains",
    "objective": "Explain how international supply chains and trade disruptions affect businesses.",
    "vocabulary": [
      {
        "word": "supply",
        "reading": "සප්ලයි",
        "meaning": "සැපයුම",
        "example": "A delivery delay affects the entire supply chain.",
        "exampleReading": "අ ඩිලිවරි ඩිලේ අෆෙක්ට්ස් දි එන්ටයර් සප්ලයි චේන්.",
        "translation": "භාරදීමේ ප්‍රමාදය මුළු සැපයුම් දාමයටම බලපානවා."
      },
      {
        "word": "chain",
        "reading": "චේන්",
        "meaning": "දාමය",
        "example": "A delivery delay affects the entire supply chain.",
        "exampleReading": "අ ඩිලිවරි ඩිලේ අෆෙක්ට්ස් දි එන්ටයර් සප්ලයි චේන්.",
        "translation": "භාරදීමේ ප්‍රමාදය මුළු සැපයුම් දාමයටම බලපානවා."
      },
      {
        "word": "delivery",
        "reading": "ඩිලිවරි",
        "meaning": "භාරදීම",
        "example": "A delivery delay affects the entire supply chain.",
        "exampleReading": "අ ඩිලිවරි ඩිලේ අෆෙක්ට්ස් දි එන්ටයර් සප්ලයි චේන්.",
        "translation": "භාරදීමේ ප්‍රමාදය මුළු සැපයුම් දාමයටම බලපානවා."
      },
      {
        "word": "supplier",
        "reading": "සප්ලයර්",
        "meaning": "සැපයුම්කරු",
        "example": "The supplier announced a change in transport prices.",
        "exampleReading": "දි සප්ලයර් අනවුන්ස්ඩ් අ චේන්ජ් ඉන් ට්‍රාන්ස්පෝර්ට් ප්‍රයිසස්.",
        "translation": "සැපයුම්කරු ප්‍රවාහන මිල වෙනස් කරන බව දැනුම් දුන්නා."
      },
      {
        "word": "inventory",
        "reading": "ඉන්වෙන්ටරි",
        "meaning": "තොගය",
        "example": "A business should maintain appropriate inventory levels.",
        "exampleReading": "අ බිස්නස් ෂුඩ් මේන්ටේන් අප්‍රොප්‍රියේට් ඉන්වෙන්ටරි ලෙවල්ස්.",
        "translation": "ව්‍යාපාරය සුදුසු තොග පවත්වාගත යුතුයි."
      },
      {
        "word": "delay",
        "reading": "ඩිලේ",
        "meaning": "ප්‍රමාදය",
        "example": "A delivery delay affects the entire supply chain.",
        "exampleReading": "අ ඩිලිවරි ඩිලේ අෆෙක්ට්ස් දි එන්ටයර් සප්ලයි චේන්.",
        "translation": "භාරදීමේ ප්‍රමාදය මුළු සැපයුම් දාමයටම බලපානවා."
      },
      {
        "word": "customs",
        "reading": "කස්ටම්ස්",
        "meaning": "රේගුව",
        "example": "The supplier announced a change in transport prices.",
        "exampleReading": "දි සප්ලයර් අනවුන්ස්ඩ් අ චේන්ජ් ඉන් ට්‍රාන්ස්පෝර්ට් ප්‍රයිසස්.",
        "translation": "සැපයුම්කරු ප්‍රවාහන මිල වෙනස් කරන බව දැනුම් දුන්නා."
      },
      {
        "word": "disruption",
        "reading": "ඩිස්රප්ෂන්",
        "meaning": "බාධාව",
        "example": "Diversifying suppliers can reduce risk.",
        "exampleReading": "ඩයිවර්සිෆයිං සප්ලයර්ස් කැන් රිඩියුස් රිස්ක්.",
        "translation": "සැපයුම්කරුවන් විවිධ කිරීම අවදානම අඩු කළ හැකියි."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use passive forms, conditionals and cause-and-effect language to describe logistics.",
    "grammarTerms": [
      {
        "text": "A delivery delay affects the entire supply chain.",
        "reading": "අ ඩිලිවරි ඩිලේ අෆෙක්ට්ස් දි එන්ටයර් සප්ලයි චේන්.",
        "meaning": "භාරදීමේ ප්‍රමාදය මුළු සැපයුම් දාමයටම බලපානවා."
      }
    ],
    "examples": [
      {
        "text": "A delivery delay affects the entire supply chain.",
        "reading": "අ ඩිලිවරි ඩිලේ අෆෙක්ට්ස් දි එන්ටයර් සප්ලයි චේන්.",
        "meaning": "භාරදීමේ ප්‍රමාදය මුළු සැපයුම් දාමයටම බලපානවා."
      },
      {
        "text": "A business should maintain appropriate inventory levels.",
        "reading": "අ බිස්නස් ෂුඩ් මේන්ටේන් අප්‍රොප්‍රියේට් ඉන්වෙන්ටරි ලෙවල්ස්.",
        "meaning": "ව්‍යාපාරය සුදුසු තොග පවත්වාගත යුතුයි."
      },
      {
        "text": "The supplier announced a change in transport prices.",
        "reading": "දි සප්ලයර් අනවුන්ස්ඩ් අ චේන්ජ් ඉන් ට්‍රාන්ස්පෝර්ට් ප්‍රයිසස්.",
        "meaning": "සැපයුම්කරු ප්‍රවාහන මිල වෙනස් කරන බව දැනුම් දුන්නා."
      },
      {
        "text": "Diversifying suppliers can reduce risk.",
        "reading": "ඩයිවර්සිෆයිං සප්ලයර්ස් කැන් රිඩියුස් රිස්ක්.",
        "meaning": "සැපයුම්කරුවන් විවිධ කිරීම අවදානම අඩු කළ හැකියි."
      }
    ],
    "dialogue": [
      {
        "text": "A delivery delay affects the entire supply chain.",
        "reading": "අ ඩිලිවරි ඩිලේ අෆෙක්ට්ස් දි එන්ටයර් සප්ලයි චේන්.",
        "meaning": "භාරදීමේ ප්‍රමාදය මුළු සැපයුම් දාමයටම බලපානවා."
      },
      {
        "text": "A business should maintain appropriate inventory levels.",
        "reading": "අ බිස්නස් ෂුඩ් මේන්ටේන් අප්‍රොප්‍රියේට් ඉන්වෙන්ටරි ලෙවල්ස්.",
        "meaning": "ව්‍යාපාරය සුදුසු තොග පවත්වාගත යුතුයි."
      },
      {
        "text": "The supplier announced a change in transport prices.",
        "reading": "දි සප්ලයර් අනවුන්ස්ඩ් අ චේන්ජ් ඉන් ට්‍රාන්ස්පෝර්ට් ප්‍රයිසස්.",
        "meaning": "සැපයුම්කරු ප්‍රවාහන මිල වෙනස් කරන බව දැනුම් දුන්නා."
      },
      {
        "text": "Diversifying suppliers can reduce risk.",
        "reading": "ඩයිවර්සිෆයිං සප්ලයර්ස් කැන් රිඩියුස් රිස්ක්.",
        "meaning": "සැපයුම්කරුවන් විවිධ කිරීම අවදානම අඩු කළ හැකියි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "A business should maintain appropriate inventory levels.",
      "reading": "අ බිස්නස් ෂුඩ් මේන්ටේන් අප්‍රොප්‍රියේට් ඉන්වෙන්ටරි ලෙවල්ස්.",
      "options": [
        "ව්‍යාපාරය සුදුසු තොග පවත්වාගත යුතුයි.",
        "භාරදීමේ ප්‍රමාදය මුළු සැපයුම් දාමයටම බලපානවා.",
        "සැපයුම්කරු ප්‍රවාහන මිල වෙනස් කරන බව දැනුම් දුන්නා."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “delivery”.",
        "options": [
          "සැපයුම්කරු",
          "ප්‍රමාදය",
          "භාරදීම",
          "බාධාව"
        ],
        "answer": 2,
        "explanation": "delivery = භාරදීම"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “inventory”.",
        "options": [
          "ප්‍රමාදය",
          "බාධාව",
          "දාමය",
          "තොගය"
        ],
        "answer": 3,
        "explanation": "inventory = තොගය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “customs”.",
        "options": [
          "රේගුව",
          "බාධාව",
          "දාමය",
          "සැපයුම්කරු"
        ],
        "answer": 0,
        "explanation": "customs = රේගුව"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “supply”.",
        "options": [
          "දාමය",
          "සැපයුම",
          "සැපයුම්කරු",
          "ප්‍රමාදය"
        ],
        "answer": 1,
        "explanation": "supply = සැපයුම"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l23",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 23 · Discursive writing and editing",
    "objective": "Plan and edit a discursive essay using evidence and cohesive devices.",
    "vocabulary": [
      {
        "word": "introduction",
        "reading": "ඉන්ට්‍රඩක්ෂන්",
        "meaning": "හැඳින්වීම",
        "example": "The introduction should clearly present the topic and main position.",
        "exampleReading": "දි ඉන්ට්‍රඩක්ෂන් ෂුඩ් ක්ලියර්ලි ප්‍රෙසෙන්ට් දි ටොපික් ඇන්ඩ් මේන් පොසිෂන්.",
        "translation": "හැඳින්වීම මාතෘකාව සහ ප්‍රධාන අදහස පැහැදිලිව ඉදිරිපත් කළ යුතුයි."
      },
      {
        "word": "development",
        "reading": "ඩිවෙලප්මන්ට්",
        "meaning": "විස්තරාත්මක කොටස",
        "example": "Each paragraph should develop one key idea.",
        "exampleReading": "ඊච් පැරග්‍රාෆ් ෂුඩ් ඩිවෙලප් වන් කී අයිඩියා.",
        "translation": "සෑම ඡේදයක්ම එක් ප්‍රධාන අදහසක් වර්ධනය කළ යුතුයි."
      },
      {
        "word": "paragraph",
        "reading": "පැරග්‍රාෆ්",
        "meaning": "ඡේදය",
        "example": "Each paragraph should develop one key idea.",
        "exampleReading": "ඊච් පැරග්‍රාෆ් ෂුඩ් ඩිවෙලප් වන් කී අයිඩියා.",
        "translation": "සෑම ඡේදයක්ම එක් ප්‍රධාන අදහසක් වර්ධනය කළ යුතුයි."
      },
      {
        "word": "cohesion",
        "reading": "කෝහීෂන්",
        "meaning": "සම්බන්ධතාව",
        "example": "Finally, check style, grammar and sources.",
        "exampleReading": "ෆයිනලි, චෙක් ස්ටයිල්, ග්‍රැමර් ඇන්ඩ් සෝර්සස්.",
        "translation": "අවසානයේ ශෛලිය, ව්‍යාකරණය සහ මූලාශ්‍ර පරීක්ෂා කරන්න."
      },
      {
        "word": "argumentation",
        "reading": "ආර්ගියුමන්ටේෂන්",
        "meaning": "තර්ක ඉදිරිපත් කිරීම",
        "example": "The introduction should clearly present the topic and main position.",
        "exampleReading": "දි ඉන්ට්‍රඩක්ෂන් ෂුඩ් ක්ලියර්ලි ප්‍රෙසෙන්ට් දි ටොපික් ඇන්ඩ් මේන් පොසිෂන්.",
        "translation": "හැඳින්වීම මාතෘකාව සහ ප්‍රධාන අදහස පැහැදිලිව ඉදිරිපත් කළ යුතුයි."
      },
      {
        "word": "draft",
        "reading": "ඩ්‍රාෆ්ට්",
        "meaning": "කෙටුම්පත",
        "example": "Each paragraph should develop one key idea.",
        "exampleReading": "ඊච් පැරග්‍රාෆ් ෂුඩ් ඩිවෙලප් වන් කී අයිඩියා.",
        "translation": "සෑම ඡේදයක්ම එක් ප්‍රධාන අදහසක් වර්ධනය කළ යුතුයි."
      },
      {
        "word": "revision",
        "reading": "රිවිෂන්",
        "meaning": "නිවැරදි කිරීම",
        "example": "Connecting sentences makes a text easier to follow.",
        "exampleReading": "කනෙක්ටිං සෙන්ටන්සස් මේක්ස් අ ටෙක්ස්ට් ඊසියර් ටු ෆොලෝ.",
        "translation": "වාක්‍ය සම්බන්ධ කිරීමෙන් ලිපිය අනුගමනය පහසු වෙනවා."
      },
      {
        "word": "style",
        "reading": "ස්ටයිල්",
        "meaning": "ශෛලිය",
        "example": "Finally, check style, grammar and sources.",
        "exampleReading": "ෆයිනලි, චෙක් ස්ටයිල්, ග්‍රැමර් ඇන්ඩ් සෝර්සස්.",
        "translation": "අවසානයේ ශෛලිය, ව්‍යාකරණය සහ මූලාශ්‍ර පරීක්ෂා කරන්න."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use cohesive devices, paragraph unity, hedging and editing for clarity and register.",
    "grammarTerms": [
      {
        "text": "The introduction should clearly present the topic and main position.",
        "reading": "දි ඉන්ට්‍රඩක්ෂන් ෂුඩ් ක්ලියර්ලි ප්‍රෙසෙන්ට් දි ටොපික් ඇන්ඩ් මේන් පොසිෂන්.",
        "meaning": "හැඳින්වීම මාතෘකාව සහ ප්‍රධාන අදහස පැහැදිලිව ඉදිරිපත් කළ යුතුයි."
      }
    ],
    "examples": [
      {
        "text": "The introduction should clearly present the topic and main position.",
        "reading": "දි ඉන්ට්‍රඩක්ෂන් ෂුඩ් ක්ලියර්ලි ප්‍රෙසෙන්ට් දි ටොපික් ඇන්ඩ් මේන් පොසිෂන්.",
        "meaning": "හැඳින්වීම මාතෘකාව සහ ප්‍රධාන අදහස පැහැදිලිව ඉදිරිපත් කළ යුතුයි."
      },
      {
        "text": "Each paragraph should develop one key idea.",
        "reading": "ඊච් පැරග්‍රාෆ් ෂුඩ් ඩිවෙලප් වන් කී අයිඩියා.",
        "meaning": "සෑම ඡේදයක්ම එක් ප්‍රධාන අදහසක් වර්ධනය කළ යුතුයි."
      },
      {
        "text": "Connecting sentences makes a text easier to follow.",
        "reading": "කනෙක්ටිං සෙන්ටන්සස් මේක්ස් අ ටෙක්ස්ට් ඊසියර් ටු ෆොලෝ.",
        "meaning": "වාක්‍ය සම්බන්ධ කිරීමෙන් ලිපිය අනුගමනය පහසු වෙනවා."
      },
      {
        "text": "Finally, check style, grammar and sources.",
        "reading": "ෆයිනලි, චෙක් ස්ටයිල්, ග්‍රැමර් ඇන්ඩ් සෝර්සස්.",
        "meaning": "අවසානයේ ශෛලිය, ව්‍යාකරණය සහ මූලාශ්‍ර පරීක්ෂා කරන්න."
      }
    ],
    "dialogue": [
      {
        "text": "The introduction should clearly present the topic and main position.",
        "reading": "දි ඉන්ට්‍රඩක්ෂන් ෂුඩ් ක්ලියර්ලි ප්‍රෙසෙන්ට් දි ටොපික් ඇන්ඩ් මේන් පොසිෂන්.",
        "meaning": "හැඳින්වීම මාතෘකාව සහ ප්‍රධාන අදහස පැහැදිලිව ඉදිරිපත් කළ යුතුයි."
      },
      {
        "text": "Each paragraph should develop one key idea.",
        "reading": "ඊච් පැරග්‍රාෆ් ෂුඩ් ඩිවෙලප් වන් කී අයිඩියා.",
        "meaning": "සෑම ඡේදයක්ම එක් ප්‍රධාන අදහසක් වර්ධනය කළ යුතුයි."
      },
      {
        "text": "Connecting sentences makes a text easier to follow.",
        "reading": "කනෙක්ටිං සෙන්ටන්සස් මේක්ස් අ ටෙක්ස්ට් ඊසියර් ටු ෆොලෝ.",
        "meaning": "වාක්‍ය සම්බන්ධ කිරීමෙන් ලිපිය අනුගමනය පහසු වෙනවා."
      },
      {
        "text": "Finally, check style, grammar and sources.",
        "reading": "ෆයිනලි, චෙක් ස්ටයිල්, ග්‍රැමර් ඇන්ඩ් සෝර්සස්.",
        "meaning": "අවසානයේ ශෛලිය, ව්‍යාකරණය සහ මූලාශ්‍ර පරීක්ෂා කරන්න."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "Each paragraph should develop one key idea.",
      "reading": "ඊච් පැරග්‍රාෆ් ෂුඩ් ඩිවෙලප් වන් කී අයිඩියා.",
      "options": [
        "සෑම ඡේදයක්ම එක් ප්‍රධාන අදහසක් වර්ධනය කළ යුතුයි.",
        "හැඳින්වීම මාතෘකාව සහ ප්‍රධාන අදහස පැහැදිලිව ඉදිරිපත් කළ යුතුයි.",
        "වාක්‍ය සම්බන්ධ කිරීමෙන් ලිපිය අනුගමනය පහසු වෙනවා."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “cohesion”.",
        "options": [
          "තර්ක ඉදිරිපත් කිරීම",
          "නිවැරදි කිරීම",
          "හැඳින්වීම",
          "සම්බන්ධතාව"
        ],
        "answer": 3,
        "explanation": "cohesion = සම්බන්ධතාව"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “draft”.",
        "options": [
          "කෙටුම්පත",
          "නිවැරදි කිරීම",
          "හැඳින්වීම",
          "ඡේදය"
        ],
        "answer": 0,
        "explanation": "draft = කෙටුම්පත"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “style”.",
        "options": [
          "හැඳින්වීම",
          "ශෛලිය",
          "ඡේදය",
          "තර්ක ඉදිරිපත් කිරීම"
        ],
        "answer": 1,
        "explanation": "style = ශෛලිය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “development”.",
        "options": [
          "ඡේදය",
          "තර්ක ඉදිරිපත් කිරීම",
          "විස්තරාත්මක කොටස",
          "නිවැරදි කිරීම"
        ],
        "answer": 2,
        "explanation": "development = විස්තරාත්මක කොටස"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l24",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 24 · Future of work and automation",
    "objective": "Discuss how automation may affect jobs, skills and training.",
    "vocabulary": [
      {
        "word": "automation",
        "reading": "ඔටොමේෂන්",
        "meaning": "ස්වයංක්‍රීයකරණය",
        "example": "Some tasks will be automated in the coming years.",
        "exampleReading": "සම් ටාස්ක්ස් විල් බී ඔටොමේටඩ් ඉන් දි කමින් යියර්ස්.",
        "translation": "ඉදිරි වසරවල සමහර කාර්යයන් ස්වයංක්‍රීය කෙරේවි."
      },
      {
        "word": "skill",
        "reading": "ස්කිල්",
        "meaning": "කුසලතාව",
        "example": "Employees will need to develop new skills.",
        "exampleReading": "එම්ප්ලොයීස් විල් නීඩ් ටු ඩිවෙලප් නියු ස්කිල්ස්.",
        "translation": "සේවකයන්ට නව කුසලතා වර්ධනය කිරීමට සිදුවේවි."
      },
      {
        "word": "reskilling",
        "reading": "රීස්කිලිං",
        "meaning": "නැවත පුහුණුව",
        "example": "Human judgment remains important in complex situations.",
        "exampleReading": "හියුමන් ජජ්මන්ට් රිමේන්ස් ඉම්පෝර්ටන්ට් ඉන් කම්ප්ලෙක්ස් සිචුවේෂන්ස්.",
        "translation": "සංකීර්ණ අවස්ථාවලදී මිනිස් විනිශ්චය තවමත් වැදගත්."
      },
      {
        "word": "workplace",
        "reading": "වර්ක්ප්ලේස්",
        "meaning": "රැකියා ස්ථානය",
        "example": "Success will depend on a willingness to learn.",
        "exampleReading": "සක්සෙස් විල් ඩිපෙන්ඩ් ඔන් අ විලිංනස් ටු ලර්න්.",
        "translation": "සාර්ථකත්වය ඉගෙනීමට ඇති සූදානම මත රඳා පවතීවි."
      },
      {
        "word": "adaptation",
        "reading": "ඇඩැප්ටේෂන්",
        "meaning": "අනුගත වීම",
        "example": "Some tasks will be automated in the coming years.",
        "exampleReading": "සම් ටාස්ක්ස් විල් බී ඔටොමේටඩ් ඉන් දි කමින් යියර්ස්.",
        "translation": "ඉදිරි වසරවල සමහර කාර්යයන් ස්වයංක්‍රීය කෙරේවි."
      },
      {
        "word": "productivity",
        "reading": "ප්‍රොඩක්ටිවිටි",
        "meaning": "ඵලදායිතාව",
        "example": "Employees will need to develop new skills.",
        "exampleReading": "එම්ප්ලොයීස් විල් නීඩ් ටු ඩිවෙලප් නියු ස්කිල්ස්.",
        "translation": "සේවකයන්ට නව කුසලතා වර්ධනය කිරීමට සිදුවේවි."
      },
      {
        "word": "judgment",
        "reading": "ජජ්මන්ට්",
        "meaning": "තීරණ විනිශ්චය",
        "example": "Human judgment remains important in complex situations.",
        "exampleReading": "හියුමන් ජජ්මන්ට් රිමේන්ස් ඉම්පෝර්ටන්ට් ඉන් කම්ප්ලෙක්ස් සිචුවේෂන්ස්.",
        "translation": "සංකීර්ණ අවස්ථාවලදී මිනිස් විනිශ්චය තවමත් වැදගත්."
      },
      {
        "word": "change",
        "reading": "චේන්ජ්",
        "meaning": "වෙනස",
        "example": "Success will depend on a willingness to learn.",
        "exampleReading": "සක්සෙස් විල් ඩිපෙන්ඩ් ඔන් අ විලිංනස් ටු ලර්න්.",
        "translation": "සාර්ථකත්වය ඉගෙනීමට ඇති සූදානම මත රඳා පවතීවි."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use future forms and probability language to discuss uncertain changes in employment.",
    "grammarTerms": [
      {
        "text": "Some tasks will be automated in the coming years.",
        "reading": "සම් ටාස්ක්ස් විල් බී ඔටොමේටඩ් ඉන් දි කමින් යියර්ස්.",
        "meaning": "ඉදිරි වසරවල සමහර කාර්යයන් ස්වයංක්‍රීය කෙරේවි."
      }
    ],
    "examples": [
      {
        "text": "Some tasks will be automated in the coming years.",
        "reading": "සම් ටාස්ක්ස් විල් බී ඔටොමේටඩ් ඉන් දි කමින් යියර්ස්.",
        "meaning": "ඉදිරි වසරවල සමහර කාර්යයන් ස්වයංක්‍රීය කෙරේවි."
      },
      {
        "text": "Employees will need to develop new skills.",
        "reading": "එම්ප්ලොයීස් විල් නීඩ් ටු ඩිවෙලප් නියු ස්කිල්ස්.",
        "meaning": "සේවකයන්ට නව කුසලතා වර්ධනය කිරීමට සිදුවේවි."
      },
      {
        "text": "Human judgment remains important in complex situations.",
        "reading": "හියුමන් ජජ්මන්ට් රිමේන්ස් ඉම්පෝර්ටන්ට් ඉන් කම්ප්ලෙක්ස් සිචුවේෂන්ස්.",
        "meaning": "සංකීර්ණ අවස්ථාවලදී මිනිස් විනිශ්චය තවමත් වැදගත්."
      },
      {
        "text": "Success will depend on a willingness to learn.",
        "reading": "සක්සෙස් විල් ඩිපෙන්ඩ් ඔන් අ විලිංනස් ටු ලර්න්.",
        "meaning": "සාර්ථකත්වය ඉගෙනීමට ඇති සූදානම මත රඳා පවතීවි."
      }
    ],
    "dialogue": [
      {
        "text": "Some tasks will be automated in the coming years.",
        "reading": "සම් ටාස්ක්ස් විල් බී ඔටොමේටඩ් ඉන් දි කමින් යියර්ස්.",
        "meaning": "ඉදිරි වසරවල සමහර කාර්යයන් ස්වයංක්‍රීය කෙරේවි."
      },
      {
        "text": "Employees will need to develop new skills.",
        "reading": "එම්ප්ලොයීස් විල් නීඩ් ටු ඩිවෙලප් නියු ස්කිල්ස්.",
        "meaning": "සේවකයන්ට නව කුසලතා වර්ධනය කිරීමට සිදුවේවි."
      },
      {
        "text": "Human judgment remains important in complex situations.",
        "reading": "හියුමන් ජජ්මන්ට් රිමේන්ස් ඉම්පෝර්ටන්ට් ඉන් කම්ප්ලෙක්ස් සිචුවේෂන්ස්.",
        "meaning": "සංකීර්ණ අවස්ථාවලදී මිනිස් විනිශ්චය තවමත් වැදගත්."
      },
      {
        "text": "Success will depend on a willingness to learn.",
        "reading": "සක්සෙස් විල් ඩිපෙන්ඩ් ඔන් අ විලිංනස් ටු ලර්න්.",
        "meaning": "සාර්ථකත්වය ඉගෙනීමට ඇති සූදානම මත රඳා පවතීවි."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "Employees will need to develop new skills.",
      "reading": "එම්ප්ලොයීස් විල් නීඩ් ටු ඩිවෙලප් නියු ස්කිල්ස්.",
      "options": [
        "සේවකයන්ට නව කුසලතා වර්ධනය කිරීමට සිදුවේවි.",
        "ඉදිරි වසරවල සමහර කාර්යයන් ස්වයංක්‍රීය කෙරේවි.",
        "සංකීර්ණ අවස්ථාවලදී මිනිස් විනිශ්චය තවමත් වැදගත්."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “adaptation”.",
        "options": [
          "අනුගත වීම",
          "ඵලදායිතාව",
          "වෙනස",
          "කුසලතාව"
        ],
        "answer": 0,
        "explanation": "adaptation = අනුගත වීම"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “judgment”.",
        "options": [
          "වෙනස",
          "තීරණ විනිශ්චය",
          "කුසලතාව",
          "රැකියා ස්ථානය"
        ],
        "answer": 1,
        "explanation": "judgment = තීරණ විනිශ්චය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “automation”.",
        "options": [
          "කුසලතාව",
          "රැකියා ස්ථානය",
          "ස්වයංක්‍රීයකරණය",
          "ඵලදායිතාව"
        ],
        "answer": 2,
        "explanation": "automation = ස්වයංක්‍රීයකරණය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “reskilling”.",
        "options": [
          "රැකියා ස්ථානය",
          "ඵලදායිතාව",
          "වෙනස",
          "නැවත පුහුණුව"
        ],
        "answer": 3,
        "explanation": "reskilling = නැවත පුහුණුව"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l25",
    "unit": "Upper independent use",
    "title": "B2 · Lesson 25 · Scientific uncertainty and risk communication",
    "objective": "Communicate scientific findings, limitations and uncertainty responsibly.",
    "vocabulary": [
      {
        "word": "uncertainty",
        "reading": "අන්සර්ටන්ටි",
        "meaning": "අවිනිශ්චිතතාව",
        "example": "The results suggest an association but do not prove a cause.",
        "exampleReading": "දි රිසල්ට්ස් සජෙස්ට් ඇන් අසෝසියේෂන් බට් ඩූ නොට් ප්‍රූව් අ කෝස්.",
        "translation": "ප්‍රතිඵල සම්බන්ධතාවක් පෙන්වන නමුත් හේතුව තහවුරු කරන්නේ නැහැ."
      },
      {
        "word": "probability",
        "reading": "ප්‍රොබබිලිටි",
        "meaning": "සම්භාවිතාව",
        "example": "Probability is not the same as certainty.",
        "exampleReading": "ප්‍රොබබිලිටි ඉස් නොට් දි සේම් ඇස් සර්ටන්ටි.",
        "translation": "සම්භාවිතාව කියන්නේ නිශ්චිතභාවයම නොවේ."
      },
      {
        "word": "causation",
        "reading": "කෝසේෂන්",
        "meaning": "හේතුකාරකත්වය",
        "example": "Probability is not the same as certainty.",
        "exampleReading": "ප්‍රොබබිලිටි ඉස් නොට් දි සේම් ඇස් සර්ටන්ටි.",
        "translation": "සම්භාවිතාව කියන්නේ නිශ්චිතභාවයම නොවේ."
      },
      {
        "word": "association",
        "reading": "අසෝසියේෂන්",
        "meaning": "සම්බන්ධතාව",
        "example": "The results suggest an association but do not prove a cause.",
        "exampleReading": "දි රිසල්ට්ස් සජෙස්ට් ඇන් අසෝසියේෂන් බට් ඩූ නොට් ප්‍රූව් අ කෝස්.",
        "translation": "ප්‍රතිඵල සම්බන්ධතාවක් පෙන්වන නමුත් හේතුව තහවුරු කරන්නේ නැහැ."
      },
      {
        "word": "evidence",
        "reading": "එවිඩන්ස්",
        "meaning": "සාධකය",
        "example": "The results suggest an association but do not prove a cause.",
        "exampleReading": "දි රිසල්ට්ස් සජෙස්ට් ඇන් අසෝසියේෂන් බට් ඩූ නොට් ප්‍රූව් අ කෝස්.",
        "translation": "ප්‍රතිඵල සම්බන්ධතාවක් පෙන්වන නමුත් හේතුව තහවුරු කරන්නේ නැහැ."
      },
      {
        "word": "limitation",
        "reading": "ලිමිටේෂන්",
        "meaning": "සීමාව",
        "example": "State the limitations of the available data clearly.",
        "exampleReading": "ස්ටේට් දි ලිමිටේෂන්ස් ඔෆ් දි අවේලබල් ඩේටා ක්ලියර්ලි.",
        "translation": "ලබාගත හැකි දත්තවල සීමා පැහැදිලිව සඳහන් කරන්න."
      },
      {
        "word": "assessment",
        "reading": "අසෙස්මන්ට්",
        "meaning": "ඇගයීම",
        "example": "Probability is not the same as certainty.",
        "exampleReading": "ප්‍රොබබිලිටි ඉස් නොට් දි සේම් ඇස් සර්ටන්ටි.",
        "translation": "සම්භාවිතාව කියන්නේ නිශ්චිතභාවයම නොවේ."
      },
      {
        "word": "warning",
        "reading": "වෝර්නිං",
        "meaning": "අවවාදය",
        "example": "State the limitations of the available data clearly.",
        "exampleReading": "ස්ටේට් දි ලිමිටේෂන්ස් ඔෆ් දි අවේලබල් ඩේටා ක්ලියර්ලි.",
        "translation": "ලබාගත හැකි දත්තවල සීමා පැහැදිලිව සඳහන් කරන්න."
      }
    ],
    "grammarTitle": "Advanced grammar",
    "grammar": "Use cautious claims, probability adverbs and distinctions between correlation and causation.",
    "grammarTerms": [
      {
        "text": "The results suggest an association but do not prove a cause.",
        "reading": "දි රිසල්ට්ස් සජෙස්ට් ඇන් අසෝසියේෂන් බට් ඩූ නොට් ප්‍රූව් අ කෝස්.",
        "meaning": "ප්‍රතිඵල සම්බන්ධතාවක් පෙන්වන නමුත් හේතුව තහවුරු කරන්නේ නැහැ."
      }
    ],
    "examples": [
      {
        "text": "The results suggest an association but do not prove a cause.",
        "reading": "දි රිසල්ට්ස් සජෙස්ට් ඇන් අසෝසියේෂන් බට් ඩූ නොට් ප්‍රූව් අ කෝස්.",
        "meaning": "ප්‍රතිඵල සම්බන්ධතාවක් පෙන්වන නමුත් හේතුව තහවුරු කරන්නේ නැහැ."
      },
      {
        "text": "Further research is needed to confirm the conclusion.",
        "reading": "ෆර්දර් රිසර්ච් ඉස් නීඩඩ් ටු කන්ෆර්ම් දි කන්ක්ලූෂන්.",
        "meaning": "නිගමනය තහවුරු කිරීමට තවත් පර්යේෂණ අවශ්‍යයි."
      },
      {
        "text": "Probability is not the same as certainty.",
        "reading": "ප්‍රොබබිලිටි ඉස් නොට් දි සේම් ඇස් සර්ටන්ටි.",
        "meaning": "සම්භාවිතාව කියන්නේ නිශ්චිතභාවයම නොවේ."
      },
      {
        "text": "State the limitations of the available data clearly.",
        "reading": "ස්ටේට් දි ලිමිටේෂන්ස් ඔෆ් දි අවේලබල් ඩේටා ක්ලියර්ලි.",
        "meaning": "ලබාගත හැකි දත්තවල සීමා පැහැදිලිව සඳහන් කරන්න."
      }
    ],
    "dialogue": [
      {
        "text": "The results suggest an association but do not prove a cause.",
        "reading": "දි රිසල්ට්ස් සජෙස්ට් ඇන් අසෝසියේෂන් බට් ඩූ නොට් ප්‍රූව් අ කෝස්.",
        "meaning": "ප්‍රතිඵල සම්බන්ධතාවක් පෙන්වන නමුත් හේතුව තහවුරු කරන්නේ නැහැ."
      },
      {
        "text": "Further research is needed to confirm the conclusion.",
        "reading": "ෆර්දර් රිසර්ච් ඉස් නීඩඩ් ටු කන්ෆර්ම් දි කන්ක්ලූෂන්.",
        "meaning": "නිගමනය තහවුරු කිරීමට තවත් පර්යේෂණ අවශ්‍යයි."
      },
      {
        "text": "Probability is not the same as certainty.",
        "reading": "ප්‍රොබබිලිටි ඉස් නොට් දි සේම් ඇස් සර්ටන්ටි.",
        "meaning": "සම්භාවිතාව කියන්නේ නිශ්චිතභාවයම නොවේ."
      },
      {
        "text": "State the limitations of the available data clearly.",
        "reading": "ස්ටේට් දි ලිමිටේෂන්ස් ඔෆ් දි අවේලබල් ඩේටා ක්ලියර්ලි.",
        "meaning": "ලබාගත හැකි දත්තවල සීමා පැහැදිලිව සඳහන් කරන්න."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct meaning.",
      "audio": "Further research is needed to confirm the conclusion.",
      "reading": "ෆර්දර් රිසර්ච් ඉස් නීඩඩ් ටු කන්ෆර්ම් දි කන්ක්ලූෂන්.",
      "options": [
        "නිගමනය තහවුරු කිරීමට තවත් පර්යේෂණ අවශ්‍යයි.",
        "ප්‍රතිඵල සම්බන්ධතාවක් පෙන්වන නමුත් හේතුව තහවුරු කරන්නේ නැහැ.",
        "සම්භාවිතාව කියන්නේ නිශ්චිතභාවයම නොවේ."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Choose the correct Sinhala meaning of “limitation”.",
        "options": [
          "ඇගයීම",
          "සීමාව",
          "අවිනිශ්චිතතාව",
          "හේතුකාරකත්වය"
        ],
        "answer": 1,
        "explanation": "limitation = සීමාව"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “warning”.",
        "options": [
          "අවිනිශ්චිතතාව",
          "හේතුකාරකත්වය",
          "අවවාදය",
          "සාධකය"
        ],
        "answer": 2,
        "explanation": "warning = අවවාදය"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “probability”.",
        "options": [
          "හේතුකාරකත්වය",
          "සාධකය",
          "ඇගයීම",
          "සම්භාවිතාව"
        ],
        "answer": 3,
        "explanation": "probability = සම්භාවිතාව"
      },
      {
        "prompt": "Choose the correct Sinhala meaning of “association”.",
        "options": [
          "සම්බන්ධතාව",
          "සාධකය",
          "ඇගයීම",
          "අවිනිශ්චිතතාව"
        ],
        "answer": 0,
        "explanation": "association = සම්බන්ධතාව"
      }
    ]
  }),
  () => ({
    "id": "en-b2-l26",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 26 · ගිවිසුම් සාකච්ඡා කිරීම",
    "objective": "ගිවිසුම් කොන්දේසි සාකච්ඡා කර සාධාරණ එකඟතාවකට පැමිණෙන්න.",
    "vocabulary": [
      {
        "word": "contract",
        "reading": "කොන්ට්‍රැක්ට්",
        "meaning": "ගිවිසුම",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "ගිවිසුම් සාකච්ඡා කිරීම පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "clause",
        "reading": "ක්ලෝස්",
        "meaning": "වගන්තිය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "ගිවිසුම් සාකච්ඡා කිරීම පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "deadline",
        "reading": "ඩෙඩ්ලයින්",
        "meaning": "අවසාන දිනය",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "ගිවිසුම් සාකච්ඡා කිරීම පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "negotiate",
        "reading": "නිගෝෂියේට්",
        "meaning": "සාකච්ඡා කිරීම",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "ගිවිසුම් සාකච්ඡා කිරීම පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "proposal",
        "reading": "ප්‍රපෝසල්",
        "meaning": "යෝජනාව",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "ගිවිසුම් සාකච්ඡා කිරීම පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "compromise",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "සම්මුතිය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "ගිවිසුම් සාකච්ඡා කිරීම පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "liable",
        "reading": "ලයබල්",
        "meaning": "වගකිව යුතු",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "ගිවිසුම් සාකච්ඡා කිරීම පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "renewal",
        "reading": "රිනිවල්",
        "meaning": "අලුත් කිරීම",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "ගිවිසුම් සාකච්ඡා කිරීම පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "grammarTitle": "Conditional and diplomatic requests",
    "grammar": "Conditional and diplomatic requests: If you accept this condition, we can sign the contract. මෙම රටාව නිවැරදි සන්දර්භයක භාවිතා කරමින් අදහස් වඩාත් නිවැරදිව හා ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "If you accept this condition, we can sign the contract.",
        "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
        "meaning": "ගිවිසුම් සාකච්ඡා කිරීම"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "ගිවිසුම් සාකච්ඡා කිරීම පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "ගිවිසුම් සාකච්ඡා කිරීම පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "The decision should be clear, consistent and well explained.",
        "reading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "meaning": "ගිවිසුම් සාකච්ඡා කිරීම පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "If the circumstances change, we will adjust our plan.",
        "reading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "meaning": "ගිවිසුම් සාකච්ඡා කිරීම පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "dialogue": [
      {
        "text": "How would you assess the current situation?",
        "reading": "හවු වුඩ් යූ අසෙස් දි කරන්ට් සිචුවේෂන්?",
        "meaning": "ගිවිසුම් සාකච්ඡා කිරීම පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I would first check the available information.",
        "reading": "අයි වුඩ් ෆර්ස්ට් චෙක් දි අවේලබල් ඉන්ෆොමේෂන්.",
        "meaning": "ගිවිසුම් සාකච්ඡා කිරීම පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I agree, but we should also consider the costs.",
        "reading": "අයි අග්‍රී, බට් වී ෂුඩ් ඕල්සෝ කන්සිඩර් දි කොස්ට්ස්.",
        "meaning": "ගිවිසුම් සාකච්ඡා කිරීම පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "Then we can suggest a balanced solution.",
        "reading": "දෙන් වී කෑන් සජෙස්ට් අ බැලන්ස්ඩ් සොලූෂන්.",
        "meaning": "ගිවිසුම් සාකච්ඡා කිරීම පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "listeningPractice": {
      "prompt": "හඬ අසා නිවැරදි සිංහල අර්ථය තෝරන්න.",
      "audio": "If you accept this condition, we can sign the contract.",
      "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
      "options": [
        "මෙම කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි.",
        "අපි හෙට ගමනක් යනවා.",
        "කාලගුණය අද ඉතා හොඳයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "ගිවිසුම් සාකච්ඡා කිරීම: Choose the correct sentence.",
        "options": [
          "If you accept this condition, we can sign the contract.",
          "අපි හෙට ගමනක් යනවා.",
          "කාලගුණය අද ඉතා හොඳයි."
        ],
        "answer": 0,
        "explanation": "මෙය ගිවිසුම් සාකච්ඡා කිරීම සන්දර්භයට ගැළපෙන නිවැරදි වාක්‍යයයි."
      },
      {
        "prompt": "Which expression introduces a careful suggestion?",
        "options": [
          "I suggest that we compare the options.",
          "The weather is sunny.",
          "I forgot my keys."
        ],
        "answer": 0,
        "explanation": "“I suggest that…” යෝජනාවක් ආචාරශීලීව ඉදිරිපත් කරයි."
      },
      {
        "prompt": "සංවාදයකදී හොඳම ප්‍රතිචාරය කුමක්ද?",
        "options": [
          "කරුණු පරීක්ෂා කර විකල්ප සසඳමු.",
          "මට කිසිවක් අසන්න අවශ්‍ය නැහැ.",
          "අපි සාකච්ඡාව නවත්වමු."
        ],
        "answer": 0,
        "explanation": "කරුණු සහ විකල්ප සලකා බැලීම B2 මට්ටමේ සාකච්ඡා කුසලතාවකි."
      },
      {
        "prompt": "Choose the best way to express a conditional outcome.",
        "options": [
          "If the circumstances change, we will adjust our plan.",
          "Yesterday is a colour.",
          "Because quickly table."
        ],
        "answer": 0,
        "explanation": "If-clause එකෙන් කොන්දේසිය සහ එහි ප්‍රතිඵලය සම්බන්ධ කරයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l27",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 27 · අධ්‍යාපනය සහ ජීවිත කාලීන ඉගෙනීම",
    "objective": "ඉගෙනුම් ක්‍රම, සුදුසුකම් සහ වෘත්තීය සංවර්ධනය සංසන්දනය කරන්න.",
    "vocabulary": [
      {
        "word": "qualification",
        "reading": "කොන්ට්‍රැක්ට්",
        "meaning": "සුදුසුකම",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "අධ්‍යාපනය සහ ජීවිත කාලීන ඉගෙනීම පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "scholarship",
        "reading": "ක්ලෝස්",
        "meaning": "ශිෂ්‍යත්වය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "අධ්‍යාපනය සහ ජීවිත කාලීන ඉගෙනීම පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "curriculum",
        "reading": "ඩෙඩ්ලයින්",
        "meaning": "විෂය නිර්දේශය",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "අධ්‍යාපනය සහ ජීවිත කාලීන ඉගෙනීම පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "assessment",
        "reading": "නිගෝෂියේට්",
        "meaning": "ඇගයීම",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "අධ්‍යාපනය සහ ජීවිත කාලීන ඉගෙනීම පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "enrolment",
        "reading": "ප්‍රපෝසල්",
        "meaning": "ලියාපදිංචිය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "අධ්‍යාපනය සහ ජීවිත කාලීන ඉගෙනීම පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "research",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "පර්යේෂණය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "අධ්‍යාපනය සහ ජීවිත කාලීන ඉගෙනීම පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "apprenticeship",
        "reading": "ලයබල්",
        "meaning": "පුහුණුව",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "අධ්‍යාපනය සහ ජීවිත කාලීන ඉගෙනීම පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "expertise",
        "reading": "රිනිවල්",
        "meaning": "විශේෂ දැනුම",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "අධ්‍යාපනය සහ ජීවිත කාලීන ඉගෙනීම පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "grammarTitle": "Relative clauses",
    "grammar": "Relative clauses: The course that I completed helped me change careers. මෙම රටාව නිවැරදි සන්දර්භයක භාවිතා කරමින් අදහස් වඩාත් නිවැරදිව හා ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "The course that I completed helped me change careers.",
        "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
        "meaning": "අධ්‍යාපනය සහ ජීවිත කාලීන ඉගෙනීම"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "අධ්‍යාපනය සහ ජීවිත කාලීන ඉගෙනීම පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "අධ්‍යාපනය සහ ජීවිත කාලීන ඉගෙනීම පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "The decision should be clear, consistent and well explained.",
        "reading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "meaning": "අධ්‍යාපනය සහ ජීවිත කාලීන ඉගෙනීම පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "If the circumstances change, we will adjust our plan.",
        "reading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "meaning": "අධ්‍යාපනය සහ ජීවිත කාලීන ඉගෙනීම පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "dialogue": [
      {
        "text": "How would you assess the current situation?",
        "reading": "හවු වුඩ් යූ අසෙස් දි කරන්ට් සිචුවේෂන්?",
        "meaning": "අධ්‍යාපනය සහ ජීවිත කාලීන ඉගෙනීම පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I would first check the available information.",
        "reading": "අයි වුඩ් ෆර්ස්ට් චෙක් දි අවේලබල් ඉන්ෆොමේෂන්.",
        "meaning": "අධ්‍යාපනය සහ ජීවිත කාලීන ඉගෙනීම පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I agree, but we should also consider the costs.",
        "reading": "අයි අග්‍රී, බට් වී ෂුඩ් ඕල්සෝ කන්සිඩර් දි කොස්ට්ස්.",
        "meaning": "අධ්‍යාපනය සහ ජීවිත කාලීන ඉගෙනීම පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "Then we can suggest a balanced solution.",
        "reading": "දෙන් වී කෑන් සජෙස්ට් අ බැලන්ස්ඩ් සොලූෂන්.",
        "meaning": "අධ්‍යාපනය සහ ජීවිත කාලීන ඉගෙනීම පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "listeningPractice": {
      "prompt": "හඬ අසා නිවැරදි සිංහල අර්ථය තෝරන්න.",
      "audio": "The course that I completed helped me change careers.",
      "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
      "options": [
        "මෙම කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි.",
        "අපි හෙට ගමනක් යනවා.",
        "කාලගුණය අද ඉතා හොඳයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "අධ්‍යාපනය සහ ජීවිත කාලීන ඉගෙනීම: Choose the correct sentence.",
        "options": [
          "The course that I completed helped me change careers.",
          "අපි හෙට ගමනක් යනවා.",
          "කාලගුණය අද ඉතා හොඳයි."
        ],
        "answer": 0,
        "explanation": "මෙය අධ්‍යාපනය සහ ජීවිත කාලීන ඉගෙනීම සන්දර්භයට ගැළපෙන නිවැරදි වාක්‍යයයි."
      },
      {
        "prompt": "Which expression introduces a careful suggestion?",
        "options": [
          "I suggest that we compare the options.",
          "The weather is sunny.",
          "I forgot my keys."
        ],
        "answer": 0,
        "explanation": "“I suggest that…” යෝජනාවක් ආචාරශීලීව ඉදිරිපත් කරයි."
      },
      {
        "prompt": "සංවාදයකදී හොඳම ප්‍රතිචාරය කුමක්ද?",
        "options": [
          "කරුණු පරීක්ෂා කර විකල්ප සසඳමු.",
          "මට කිසිවක් අසන්න අවශ්‍ය නැහැ.",
          "අපි සාකච්ඡාව නවත්වමු."
        ],
        "answer": 0,
        "explanation": "කරුණු සහ විකල්ප සලකා බැලීම B2 මට්ටමේ සාකච්ඡා කුසලතාවකි."
      },
      {
        "prompt": "Choose the best way to express a conditional outcome.",
        "options": [
          "If the circumstances change, we will adjust our plan.",
          "Yesterday is a colour.",
          "Because quickly table."
        ],
        "answer": 0,
        "explanation": "If-clause එකෙන් කොන්දේසිය සහ එහි ප්‍රතිඵලය සම්බන්ධ කරයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l28",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 28 · නගර සැලසුම් සහ නිවාස",
    "objective": "නිවාස, ප්‍රවාහනය සහ පොදු අවකාශ පිළිබඳ යෝජනා ඉදිරිපත් කරන්න.",
    "vocabulary": [
      {
        "word": "zoning",
        "reading": "කොන්ට්‍රැක්ට්",
        "meaning": "කලාප වෙන් කිරීම",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "නගර සැලසුම් සහ නිවාස පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "residential",
        "reading": "ක්ලෝස්",
        "meaning": "නේවාසික",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "නගර සැලසුම් සහ නිවාස පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "infrastructure",
        "reading": "ඩෙඩ්ලයින්",
        "meaning": "යටිතල පහසුකම්",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "නගර සැලසුම් සහ නිවාස පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "commute",
        "reading": "නිගෝෂියේට්",
        "meaning": "රැකියාවට ගමන් කිරීම",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "නගර සැලසුම් සහ නිවාස පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "density",
        "reading": "ප්‍රපෝසල්",
        "meaning": "ඝනත්වය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "නගර සැලසුම් සහ නිවාස පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "affordable",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "දරාගත හැකි මිල",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "නගර සැලසුම් සහ නිවාස පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "renovation",
        "reading": "ලයබල්",
        "meaning": "ප්‍රතිසංස්කරණය",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "නගර සැලසුම් සහ නිවාස පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "public space",
        "reading": "රිනිවල්",
        "meaning": "පොදු අවකාශය",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "නගර සැලසුම් සහ නිවාස පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "grammarTitle": "Passive voice for planning and policy",
    "grammar": "Passive voice for planning and policy: The new residential area will be connected to the city centre. මෙම රටාව නිවැරදි සන්දර්භයක භාවිතා කරමින් අදහස් වඩාත් නිවැරදිව හා ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "The new residential area will be connected to the city centre.",
        "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
        "meaning": "නගර සැලසුම් සහ නිවාස"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "නගර සැලසුම් සහ නිවාස පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "නගර සැලසුම් සහ නිවාස පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "The decision should be clear, consistent and well explained.",
        "reading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "meaning": "නගර සැලසුම් සහ නිවාස පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "If the circumstances change, we will adjust our plan.",
        "reading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "meaning": "නගර සැලසුම් සහ නිවාස පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "dialogue": [
      {
        "text": "How would you assess the current situation?",
        "reading": "හවු වුඩ් යූ අසෙස් දි කරන්ට් සිචුවේෂන්?",
        "meaning": "නගර සැලසුම් සහ නිවාස පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I would first check the available information.",
        "reading": "අයි වුඩ් ෆර්ස්ට් චෙක් දි අවේලබල් ඉන්ෆොමේෂන්.",
        "meaning": "නගර සැලසුම් සහ නිවාස පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I agree, but we should also consider the costs.",
        "reading": "අයි අග්‍රී, බට් වී ෂුඩ් ඕල්සෝ කන්සිඩර් දි කොස්ට්ස්.",
        "meaning": "නගර සැලසුම් සහ නිවාස පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "Then we can suggest a balanced solution.",
        "reading": "දෙන් වී කෑන් සජෙස්ට් අ බැලන්ස්ඩ් සොලූෂන්.",
        "meaning": "නගර සැලසුම් සහ නිවාස පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "listeningPractice": {
      "prompt": "හඬ අසා නිවැරදි සිංහල අර්ථය තෝරන්න.",
      "audio": "The new residential area will be connected to the city centre.",
      "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
      "options": [
        "මෙම කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි.",
        "අපි හෙට ගමනක් යනවා.",
        "කාලගුණය අද ඉතා හොඳයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "නගර සැලසුම් සහ නිවාස: Choose the correct sentence.",
        "options": [
          "The new residential area will be connected to the city centre.",
          "අපි හෙට ගමනක් යනවා.",
          "කාලගුණය අද ඉතා හොඳයි."
        ],
        "answer": 0,
        "explanation": "මෙය නගර සැලසුම් සහ නිවාස සන්දර්භයට ගැළපෙන නිවැරදි වාක්‍යයයි."
      },
      {
        "prompt": "Which expression introduces a careful suggestion?",
        "options": [
          "I suggest that we compare the options.",
          "The weather is sunny.",
          "I forgot my keys."
        ],
        "answer": 0,
        "explanation": "“I suggest that…” යෝජනාවක් ආචාරශීලීව ඉදිරිපත් කරයි."
      },
      {
        "prompt": "සංවාදයකදී හොඳම ප්‍රතිචාරය කුමක්ද?",
        "options": [
          "කරුණු පරීක්ෂා කර විකල්ප සසඳමු.",
          "මට කිසිවක් අසන්න අවශ්‍ය නැහැ.",
          "අපි සාකච්ඡාව නවත්වමු."
        ],
        "answer": 0,
        "explanation": "කරුණු සහ විකල්ප සලකා බැලීම B2 මට්ටමේ සාකච්ඡා කුසලතාවකි."
      },
      {
        "prompt": "Choose the best way to express a conditional outcome.",
        "options": [
          "If the circumstances change, we will adjust our plan.",
          "Yesterday is a colour.",
          "Because quickly table."
        ],
        "answer": 0,
        "explanation": "If-clause එකෙන් කොන්දේසිය සහ එහි ප්‍රතිඵලය සම්බන්ධ කරයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l29",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 29 · සේවා ස්ථාන ගැටුම් සහ මැදිහත්වීම",
    "objective": "ගැටුමක දෙපාර්ශ්වය අසා විසඳුමක් යෝජනා කරන්න.",
    "vocabulary": [
      {
        "word": "mediation",
        "reading": "කොන්ට්‍රැක්ට්",
        "meaning": "මැදිහත්වීම",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "සේවා ස්ථාන ගැටුම් සහ මැදිහත්වීම පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "misunderstanding",
        "reading": "ක්ලෝස්",
        "meaning": "වැරදි අවබෝධය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "සේවා ස්ථාන ගැටුම් සහ මැදිහත්වීම පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "grievance",
        "reading": "ඩෙඩ්ලයින්",
        "meaning": "පැමිණිල්ල",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "සේවා ස්ථාන ගැටුම් සහ මැදිහත්වීම පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "impartial",
        "reading": "නිගෝෂියේට්",
        "meaning": "පක්ෂපාතී නොවන",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "සේවා ස්ථාන ගැටුම් සහ මැදිහත්වීම පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "resolve",
        "reading": "ප්‍රපෝසල්",
        "meaning": "විසඳීම",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "සේවා ස්ථාන ගැටුම් සහ මැදිහත්වීම පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "tension",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "ආතතිය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "සේවා ස්ථාන ගැටුම් සහ මැදිහත්වීම පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "feedback",
        "reading": "ලයබල්",
        "meaning": "ප්‍රතිචාරය",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "සේවා ස්ථාන ගැටුම් සහ මැදිහත්වීම පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "agreement",
        "reading": "රිනිවල්",
        "meaning": "එකඟතාව",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "සේවා ස්ථාන ගැටුම් සහ මැදිහත්වීම පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "grammarTitle": "Reported speech",
    "grammar": "Reported speech: She said that the deadline had been unclear and that she needed support. මෙම රටාව නිවැරදි සන්දර්භයක භාවිතා කරමින් අදහස් වඩාත් නිවැරදිව හා ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "She said that the deadline had been unclear and that she needed support.",
        "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
        "meaning": "සේවා ස්ථාන ගැටුම් සහ මැදිහත්වීම"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "සේවා ස්ථාන ගැටුම් සහ මැදිහත්වීම පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "සේවා ස්ථාන ගැටුම් සහ මැදිහත්වීම පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "The decision should be clear, consistent and well explained.",
        "reading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "meaning": "සේවා ස්ථාන ගැටුම් සහ මැදිහත්වීම පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "If the circumstances change, we will adjust our plan.",
        "reading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "meaning": "සේවා ස්ථාන ගැටුම් සහ මැදිහත්වීම පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "dialogue": [
      {
        "text": "How would you assess the current situation?",
        "reading": "හවු වුඩ් යූ අසෙස් දි කරන්ට් සිචුවේෂන්?",
        "meaning": "සේවා ස්ථාන ගැටුම් සහ මැදිහත්වීම පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I would first check the available information.",
        "reading": "අයි වුඩ් ෆර්ස්ට් චෙක් දි අවේලබල් ඉන්ෆොමේෂන්.",
        "meaning": "සේවා ස්ථාන ගැටුම් සහ මැදිහත්වීම පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I agree, but we should also consider the costs.",
        "reading": "අයි අග්‍රී, බට් වී ෂුඩ් ඕල්සෝ කන්සිඩර් දි කොස්ට්ස්.",
        "meaning": "සේවා ස්ථාන ගැටුම් සහ මැදිහත්වීම පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "Then we can suggest a balanced solution.",
        "reading": "දෙන් වී කෑන් සජෙස්ට් අ බැලන්ස්ඩ් සොලූෂන්.",
        "meaning": "සේවා ස්ථාන ගැටුම් සහ මැදිහත්වීම පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "listeningPractice": {
      "prompt": "හඬ අසා නිවැරදි සිංහල අර්ථය තෝරන්න.",
      "audio": "She said that the deadline had been unclear and that she needed support.",
      "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
      "options": [
        "මෙම කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි.",
        "අපි හෙට ගමනක් යනවා.",
        "කාලගුණය අද ඉතා හොඳයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "සේවා ස්ථාන ගැටුම් සහ මැදිහත්වීම: Choose the correct sentence.",
        "options": [
          "She said that the deadline had been unclear and that she needed support.",
          "අපි හෙට ගමනක් යනවා.",
          "කාලගුණය අද ඉතා හොඳයි."
        ],
        "answer": 0,
        "explanation": "මෙය සේවා ස්ථාන ගැටුම් සහ මැදිහත්වීම සන්දර්භයට ගැළපෙන නිවැරදි වාක්‍යයයි."
      },
      {
        "prompt": "Which expression introduces a careful suggestion?",
        "options": [
          "I suggest that we compare the options.",
          "The weather is sunny.",
          "I forgot my keys."
        ],
        "answer": 0,
        "explanation": "“I suggest that…” යෝජනාවක් ආචාරශීලීව ඉදිරිපත් කරයි."
      },
      {
        "prompt": "සංවාදයකදී හොඳම ප්‍රතිචාරය කුමක්ද?",
        "options": [
          "කරුණු පරීක්ෂා කර විකල්ප සසඳමු.",
          "මට කිසිවක් අසන්න අවශ්‍ය නැහැ.",
          "අපි සාකච්ඡාව නවත්වමු."
        ],
        "answer": 0,
        "explanation": "කරුණු සහ විකල්ප සලකා බැලීම B2 මට්ටමේ සාකච්ඡා කුසලතාවකි."
      },
      {
        "prompt": "Choose the best way to express a conditional outcome.",
        "options": [
          "If the circumstances change, we will adjust our plan.",
          "Yesterday is a colour.",
          "Because quickly table."
        ],
        "answer": 0,
        "explanation": "If-clause එකෙන් කොන්දේසිය සහ එහි ප්‍රතිඵලය සම්බන්ධ කරයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l30",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 30 · පාරිභෝගික අයිතිවාසිකම් සහ පැමිණිලි",
    "objective": "භාණ්ඩයක ගැටලුවක් පැහැදිලි කර සාධාරණ විසඳුමක් ඉල්ලන්න.",
    "vocabulary": [
      {
        "word": "warranty",
        "reading": "කොන්ට්‍රැක්ට්",
        "meaning": "වගකීම් සහතිකය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "පාරිභෝගික අයිතිවාසිකම් සහ පැමිණිලි පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "refund",
        "reading": "ක්ලෝස්",
        "meaning": "මුදල් ආපසු ගෙවීම",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "පාරිභෝගික අයිතිවාසිකම් සහ පැමිණිලි පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "replacement",
        "reading": "ඩෙඩ්ලයින්",
        "meaning": "වෙනත් භාණ්ඩයක් ලබාදීම",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "පාරිභෝගික අයිතිවාසිකම් සහ පැමිණිලි පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "defect",
        "reading": "නිගෝෂියේට්",
        "meaning": "දෝෂය",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "පාරිභෝගික අයිතිවාසිකම් සහ පැමිණිලි පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "receipt",
        "reading": "ප්‍රපෝසල්",
        "meaning": "රිසිට්පත",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "පාරිභෝගික අයිතිවාසිකම් සහ පැමිණිලි පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "consumer",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "පාරිභෝගිකයා",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "පාරිභෝගික අයිතිවාසිකම් සහ පැමිණිලි පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "complaint",
        "reading": "ලයබල්",
        "meaning": "පැමිණිල්ල",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "පාරිභෝගික අයිතිවාසිකම් සහ පැමිණිලි පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "entitlement",
        "reading": "රිනිවල්",
        "meaning": "හිමිකම",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "පාරිභෝගික අයිතිවාසිකම් සහ පැමිණිලි පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "grammarTitle": "Polite formal requests and subjunctive-style expressions",
    "grammar": "Polite formal requests and subjunctive-style expressions: I would like to file a complaint about a faulty product. මෙම රටාව නිවැරදි සන්දර්භයක භාවිතා කරමින් අදහස් වඩාත් නිවැරදිව හා ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "I would like to file a complaint about a faulty product.",
        "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
        "meaning": "පාරිභෝගික අයිතිවාසිකම් සහ පැමිණිලි"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "පාරිභෝගික අයිතිවාසිකම් සහ පැමිණිලි පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "පාරිභෝගික අයිතිවාසිකම් සහ පැමිණිලි පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "The decision should be clear, consistent and well explained.",
        "reading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "meaning": "පාරිභෝගික අයිතිවාසිකම් සහ පැමිණිලි පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "If the circumstances change, we will adjust our plan.",
        "reading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "meaning": "පාරිභෝගික අයිතිවාසිකම් සහ පැමිණිලි පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "dialogue": [
      {
        "text": "How would you assess the current situation?",
        "reading": "හවු වුඩ් යූ අසෙස් දි කරන්ට් සිචුවේෂන්?",
        "meaning": "පාරිභෝගික අයිතිවාසිකම් සහ පැමිණිලි පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I would first check the available information.",
        "reading": "අයි වුඩ් ෆර්ස්ට් චෙක් දි අවේලබල් ඉන්ෆොමේෂන්.",
        "meaning": "පාරිභෝගික අයිතිවාසිකම් සහ පැමිණිලි පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I agree, but we should also consider the costs.",
        "reading": "අයි අග්‍රී, බට් වී ෂුඩ් ඕල්සෝ කන්සිඩර් දි කොස්ට්ස්.",
        "meaning": "පාරිභෝගික අයිතිවාසිකම් සහ පැමිණිලි පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "Then we can suggest a balanced solution.",
        "reading": "දෙන් වී කෑන් සජෙස්ට් අ බැලන්ස්ඩ් සොලූෂන්.",
        "meaning": "පාරිභෝගික අයිතිවාසිකම් සහ පැමිණිලි පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "listeningPractice": {
      "prompt": "හඬ අසා නිවැරදි සිංහල අර්ථය තෝරන්න.",
      "audio": "I would like to file a complaint about a faulty product.",
      "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
      "options": [
        "මෙම කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි.",
        "අපි හෙට ගමනක් යනවා.",
        "කාලගුණය අද ඉතා හොඳයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "පාරිභෝගික අයිතිවාසිකම් සහ පැමිණිලි: Choose the correct sentence.",
        "options": [
          "I would like to file a complaint about a faulty product.",
          "අපි හෙට ගමනක් යනවා.",
          "කාලගුණය අද ඉතා හොඳයි."
        ],
        "answer": 0,
        "explanation": "මෙය පාරිභෝගික අයිතිවාසිකම් සහ පැමිණිලි සන්දර්භයට ගැළපෙන නිවැරදි වාක්‍යයයි."
      },
      {
        "prompt": "Which expression introduces a careful suggestion?",
        "options": [
          "I suggest that we compare the options.",
          "The weather is sunny.",
          "I forgot my keys."
        ],
        "answer": 0,
        "explanation": "“I suggest that…” යෝජනාවක් ආචාරශීලීව ඉදිරිපත් කරයි."
      },
      {
        "prompt": "සංවාදයකදී හොඳම ප්‍රතිචාරය කුමක්ද?",
        "options": [
          "කරුණු පරීක්ෂා කර විකල්ප සසඳමු.",
          "මට කිසිවක් අසන්න අවශ්‍ය නැහැ.",
          "අපි සාකච්ඡාව නවත්වමු."
        ],
        "answer": 0,
        "explanation": "කරුණු සහ විකල්ප සලකා බැලීම B2 මට්ටමේ සාකච්ඡා කුසලතාවකි."
      },
      {
        "prompt": "Choose the best way to express a conditional outcome.",
        "options": [
          "If the circumstances change, we will adjust our plan.",
          "Yesterday is a colour.",
          "Because quickly table."
        ],
        "answer": 0,
        "explanation": "If-clause එකෙන් කොන්දේසිය සහ එහි ප්‍රතිඵලය සම්බන්ධ කරයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l31",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 31 · බලශක්ති පරිවර්තනය සහ තිරසාරභාවය",
    "objective": "පුනර්ජනනීය බලශක්තියේ වාසි සහ සීමා සාධක සමඟ විස්තර කරන්න.",
    "vocabulary": [
      {
        "word": "renewable",
        "reading": "කොන්ට්‍රැක්ට්",
        "meaning": "පුනර්ජනනීය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "බලශක්ති පරිවර්තනය සහ තිරසාරභාවය පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "emissions",
        "reading": "ක්ලෝස්",
        "meaning": "විමෝචන",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "බලශක්ති පරිවර්තනය සහ තිරසාරභාවය පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "efficiency",
        "reading": "ඩෙඩ්ලයින්",
        "meaning": "කාර්යක්ෂමතාව",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "බලශක්ති පරිවර්තනය සහ තිරසාරභාවය පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "grid",
        "reading": "නිගෝෂියේට්",
        "meaning": "විදුලි ජාලය",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "බලශක්ති පරිවර්තනය සහ තිරසාරභාවය පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "storage",
        "reading": "ප්‍රපෝසල්",
        "meaning": "ගබඩා කිරීම",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "බලශක්ති පරිවර්තනය සහ තිරසාරභාවය පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "transition",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "පරිවර්තනය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "බලශක්ති පරිවර්තනය සහ තිරසාරභාවය පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "subsidy",
        "reading": "ලයබල්",
        "meaning": "සහනාධාරය",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "බලශක්ති පරිවර්තනය සහ තිරසාරභාවය පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "sustainable",
        "reading": "රිනිවල්",
        "meaning": "තිරසාර",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "බලශක්ති පරිවර්තනය සහ තිරසාරභාවය පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "grammarTitle": "Cause, consequence and concession linkers",
    "grammar": "Cause, consequence and concession linkers: Although the initial investment is high, long-term costs may be lower. මෙම රටාව නිවැරදි සන්දර්භයක භාවිතා කරමින් අදහස් වඩාත් නිවැරදිව හා ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "Although the initial investment is high, long-term costs may be lower.",
        "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
        "meaning": "බලශක්ති පරිවර්තනය සහ තිරසාරභාවය"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "බලශක්ති පරිවර්තනය සහ තිරසාරභාවය පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "බලශක්ති පරිවර්තනය සහ තිරසාරභාවය පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "The decision should be clear, consistent and well explained.",
        "reading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "meaning": "බලශක්ති පරිවර්තනය සහ තිරසාරභාවය පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "If the circumstances change, we will adjust our plan.",
        "reading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "meaning": "බලශක්ති පරිවර්තනය සහ තිරසාරභාවය පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "dialogue": [
      {
        "text": "How would you assess the current situation?",
        "reading": "හවු වුඩ් යූ අසෙස් දි කරන්ට් සිචුවේෂන්?",
        "meaning": "බලශක්ති පරිවර්තනය සහ තිරසාරභාවය පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I would first check the available information.",
        "reading": "අයි වුඩ් ෆර්ස්ට් චෙක් දි අවේලබල් ඉන්ෆොමේෂන්.",
        "meaning": "බලශක්ති පරිවර්තනය සහ තිරසාරභාවය පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I agree, but we should also consider the costs.",
        "reading": "අයි අග්‍රී, බට් වී ෂුඩ් ඕල්සෝ කන්සිඩර් දි කොස්ට්ස්.",
        "meaning": "බලශක්ති පරිවර්තනය සහ තිරසාරභාවය පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "Then we can suggest a balanced solution.",
        "reading": "දෙන් වී කෑන් සජෙස්ට් අ බැලන්ස්ඩ් සොලූෂන්.",
        "meaning": "බලශක්ති පරිවර්තනය සහ තිරසාරභාවය පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "listeningPractice": {
      "prompt": "හඬ අසා නිවැරදි සිංහල අර්ථය තෝරන්න.",
      "audio": "Although the initial investment is high, long-term costs may be lower.",
      "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
      "options": [
        "මෙම කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි.",
        "අපි හෙට ගමනක් යනවා.",
        "කාලගුණය අද ඉතා හොඳයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "බලශක්ති පරිවර්තනය සහ තිරසාරභාවය: Choose the correct sentence.",
        "options": [
          "Although the initial investment is high, long-term costs may be lower.",
          "අපි හෙට ගමනක් යනවා.",
          "කාලගුණය අද ඉතා හොඳයි."
        ],
        "answer": 0,
        "explanation": "මෙය බලශක්ති පරිවර්තනය සහ තිරසාරභාවය සන්දර්භයට ගැළපෙන නිවැරදි වාක්‍යයයි."
      },
      {
        "prompt": "Which expression introduces a careful suggestion?",
        "options": [
          "I suggest that we compare the options.",
          "The weather is sunny.",
          "I forgot my keys."
        ],
        "answer": 0,
        "explanation": "“I suggest that…” යෝජනාවක් ආචාරශීලීව ඉදිරිපත් කරයි."
      },
      {
        "prompt": "සංවාදයකදී හොඳම ප්‍රතිචාරය කුමක්ද?",
        "options": [
          "කරුණු පරීක්ෂා කර විකල්ප සසඳමු.",
          "මට කිසිවක් අසන්න අවශ්‍ය නැහැ.",
          "අපි සාකච්ඡාව නවත්වමු."
        ],
        "answer": 0,
        "explanation": "කරුණු සහ විකල්ප සලකා බැලීම B2 මට්ටමේ සාකච්ඡා කුසලතාවකි."
      },
      {
        "prompt": "Choose the best way to express a conditional outcome.",
        "options": [
          "If the circumstances change, we will adjust our plan.",
          "Yesterday is a colour.",
          "Because quickly table."
        ],
        "answer": 0,
        "explanation": "If-clause එකෙන් කොන්දේසිය සහ එහි ප්‍රතිඵලය සම්බන්ධ කරයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l32",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 32 · පර්යේෂණ ක්‍රම සහ දත්ත ගුණාත්මකභාවය",
    "objective": "දත්තවල විශ්වසනීයත්වය, නියැදි සහ පර්යේෂණ සීමා ඇගයීමට ලක් කරන්න.",
    "vocabulary": [
      {
        "word": "sample",
        "reading": "කොන්ට්‍රැක්ට්",
        "meaning": "නියැදිය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "පර්යේෂණ ක්‍රම සහ දත්ත ගුණාත්මකභාවය පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "bias",
        "reading": "ක්ලෝස්",
        "meaning": "පක්ෂපාතීත්වය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "පර්යේෂණ ක්‍රම සහ දත්ත ගුණාත්මකභාවය පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "reliability",
        "reading": "ඩෙඩ්ලයින්",
        "meaning": "විශ්වසනීයත්වය",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "පර්යේෂණ ක්‍රම සහ දත්ත ගුණාත්මකභාවය පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "validity",
        "reading": "නිගෝෂියේට්",
        "meaning": "වලංගුභාවය",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "පර්යේෂණ ක්‍රම සහ දත්ත ගුණාත්මකභාවය පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "correlation",
        "reading": "ප්‍රපෝසල්",
        "meaning": "සහසම්බන්ධතාව",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "පර්යේෂණ ක්‍රම සහ දත්ත ගුණාත්මකභාවය පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "causation",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "හේතුකාරකත්වය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "පර්යේෂණ ක්‍රම සහ දත්ත ගුණාත්මකභාවය පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "methodology",
        "reading": "ලයබල්",
        "meaning": "ක්‍රමවේදය",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "පර්යේෂණ ක්‍රම සහ දත්ත ගුණාත්මකභාවය පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "limitation",
        "reading": "රිනිවල්",
        "meaning": "සීමාව",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "පර්යේෂණ ක්‍රම සහ දත්ත ගුණාත්මකභාවය පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "grammarTitle": "Hedging and cautious claims",
    "grammar": "Hedging and cautious claims: The results suggest a possible link, but they do not prove causation. මෙම රටාව නිවැරදි සන්දර්භයක භාවිතා කරමින් අදහස් වඩාත් නිවැරදිව හා ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "The results suggest a possible link, but they do not prove causation.",
        "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
        "meaning": "පර්යේෂණ ක්‍රම සහ දත්ත ගුණාත්මකභාවය"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "පර්යේෂණ ක්‍රම සහ දත්ත ගුණාත්මකභාවය පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "පර්යේෂණ ක්‍රම සහ දත්ත ගුණාත්මකභාවය පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "The decision should be clear, consistent and well explained.",
        "reading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "meaning": "පර්යේෂණ ක්‍රම සහ දත්ත ගුණාත්මකභාවය පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "If the circumstances change, we will adjust our plan.",
        "reading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "meaning": "පර්යේෂණ ක්‍රම සහ දත්ත ගුණාත්මකභාවය පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "dialogue": [
      {
        "text": "How would you assess the current situation?",
        "reading": "හවු වුඩ් යූ අසෙස් දි කරන්ට් සිචුවේෂන්?",
        "meaning": "පර්යේෂණ ක්‍රම සහ දත්ත ගුණාත්මකභාවය පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I would first check the available information.",
        "reading": "අයි වුඩ් ෆර්ස්ට් චෙක් දි අවේලබල් ඉන්ෆොමේෂන්.",
        "meaning": "පර්යේෂණ ක්‍රම සහ දත්ත ගුණාත්මකභාවය පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I agree, but we should also consider the costs.",
        "reading": "අයි අග්‍රී, බට් වී ෂුඩ් ඕල්සෝ කන්සිඩර් දි කොස්ට්ස්.",
        "meaning": "පර්යේෂණ ක්‍රම සහ දත්ත ගුණාත්මකභාවය පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "Then we can suggest a balanced solution.",
        "reading": "දෙන් වී කෑන් සජෙස්ට් අ බැලන්ස්ඩ් සොලූෂන්.",
        "meaning": "පර්යේෂණ ක්‍රම සහ දත්ත ගුණාත්මකභාවය පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "listeningPractice": {
      "prompt": "හඬ අසා නිවැරදි සිංහල අර්ථය තෝරන්න.",
      "audio": "The results suggest a possible link, but they do not prove causation.",
      "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
      "options": [
        "මෙම කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි.",
        "අපි හෙට ගමනක් යනවා.",
        "කාලගුණය අද ඉතා හොඳයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "පර්යේෂණ ක්‍රම සහ දත්ත ගුණාත්මකභාවය: Choose the correct sentence.",
        "options": [
          "The results suggest a possible link, but they do not prove causation.",
          "අපි හෙට ගමනක් යනවා.",
          "කාලගුණය අද ඉතා හොඳයි."
        ],
        "answer": 0,
        "explanation": "මෙය පර්යේෂණ ක්‍රම සහ දත්ත ගුණාත්මකභාවය සන්දර්භයට ගැළපෙන නිවැරදි වාක්‍යයයි."
      },
      {
        "prompt": "Which expression introduces a careful suggestion?",
        "options": [
          "I suggest that we compare the options.",
          "The weather is sunny.",
          "I forgot my keys."
        ],
        "answer": 0,
        "explanation": "“I suggest that…” යෝජනාවක් ආචාරශීලීව ඉදිරිපත් කරයි."
      },
      {
        "prompt": "සංවාදයකදී හොඳම ප්‍රතිචාරය කුමක්ද?",
        "options": [
          "කරුණු පරීක්ෂා කර විකල්ප සසඳමු.",
          "මට කිසිවක් අසන්න අවශ්‍ය නැහැ.",
          "අපි සාකච්ඡාව නවත්වමු."
        ],
        "answer": 0,
        "explanation": "කරුණු සහ විකල්ප සලකා බැලීම B2 මට්ටමේ සාකච්ඡා කුසලතාවකි."
      },
      {
        "prompt": "Choose the best way to express a conditional outcome.",
        "options": [
          "If the circumstances change, we will adjust our plan.",
          "Yesterday is a colour.",
          "Because quickly table."
        ],
        "answer": 0,
        "explanation": "If-clause එකෙන් කොන්දේසිය සහ එහි ප්‍රතිඵලය සම්බන්ධ කරයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l33",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 33 · ප්‍රසිද්ධ කථනය සහ ප්‍රේක්ෂක සම්බන්ධතාව",
    "objective": "කථාවක් සංවිධානය කර ප්‍රේක්ෂක ප්‍රශ්නවලට පැහැදිලිව පිළිතුරු දෙන්න.",
    "vocabulary": [
      {
        "word": "opening",
        "reading": "කොන්ට්‍රැක්ට්",
        "meaning": "ආරම්භය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "ප්‍රසිද්ධ කථනය සහ ප්‍රේක්ෂක සම්බන්ධතාව පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "audience",
        "reading": "ක්ලෝස්",
        "meaning": "ප්‍රේක්ෂක පිරිස",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "ප්‍රසිද්ධ කථනය සහ ප්‍රේක්ෂක සම්බන්ධතාව පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "emphasis",
        "reading": "ඩෙඩ්ලයින්",
        "meaning": "අවධාරණය",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "ප්‍රසිද්ධ කථනය සහ ප්‍රේක්ෂක සම්බන්ධතාව පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "transition",
        "reading": "නිගෝෂියේට්",
        "meaning": "මාරුව",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "ප්‍රසිද්ධ කථනය සහ ප්‍රේක්ෂක සම්බන්ධතාව පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "clarify",
        "reading": "ප්‍රපෝසල්",
        "meaning": "පැහැදිලි කිරීම",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "ප්‍රසිද්ධ කථනය සහ ප්‍රේක්ෂක සම්බන්ධතාව පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "summarise",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "සාරාංශ කිරීම",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "ප්‍රසිද්ධ කථනය සහ ප්‍රේක්ෂක සම්බන්ධතාව පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "engagement",
        "reading": "එන්ගේජ්මන්ට්",
        "meaning": "සහභාගීත්වය / ඇතුළත්කම",
        "example": "Audience engagement makes a presentation more effective.",
        "exampleReading": "ඔඩියන්ස් එන්ගේජ්මන්ට් මේක්ස් අ ප්‍රෙසන්ටේෂන් මෝර් ඉෆෙක්ටිව්.",
        "translation": "ප්‍රේක්ෂක සහභාගීත්වය ඉදිරිපත් කිරීමක් වඩාත් ඵලදායී කරයි."
      },
      {
        "word": "visual aid",
        "reading": "රිනිවල්",
        "meaning": "දෘශ්‍ය ආධාරකය",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "ප්‍රසිද්ධ කථනය සහ ප්‍රේක්ෂක සම්බන්ධතාව පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "grammarTitle": "Signposting expressions",
    "grammar": "Signposting expressions: First, I will introduce the problem; then I will explain the possible options. මෙම රටාව නිවැරදි සන්දර්භයක භාවිතා කරමින් අදහස් වඩාත් නිවැරදිව හා ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "First, I will introduce the problem; then I will explain the possible options.",
        "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
        "meaning": "ප්‍රසිද්ධ කථනය සහ ප්‍රේක්ෂක සම්බන්ධතාව"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "ප්‍රසිද්ධ කථනය සහ ප්‍රේක්ෂක සම්බන්ධතාව පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "ප්‍රසිද්ධ කථනය සහ ප්‍රේක්ෂක සම්බන්ධතාව පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "The decision should be clear, consistent and well explained.",
        "reading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "meaning": "ප්‍රසිද්ධ කථනය සහ ප්‍රේක්ෂක සම්බන්ධතාව පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "If the circumstances change, we will adjust our plan.",
        "reading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "meaning": "ප්‍රසිද්ධ කථනය සහ ප්‍රේක්ෂක සම්බන්ධතාව පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "dialogue": [
      {
        "text": "How would you assess the current situation?",
        "reading": "හවු වුඩ් යූ අසෙස් දි කරන්ට් සිචුවේෂන්?",
        "meaning": "ප්‍රසිද්ධ කථනය සහ ප්‍රේක්ෂක සම්බන්ධතාව පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I would first check the available information.",
        "reading": "අයි වුඩ් ෆර්ස්ට් චෙක් දි අවේලබල් ඉන්ෆොමේෂන්.",
        "meaning": "ප්‍රසිද්ධ කථනය සහ ප්‍රේක්ෂක සම්බන්ධතාව පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I agree, but we should also consider the costs.",
        "reading": "අයි අග්‍රී, බට් වී ෂුඩ් ඕල්සෝ කන්සිඩර් දි කොස්ට්ස්.",
        "meaning": "ප්‍රසිද්ධ කථනය සහ ප්‍රේක්ෂක සම්බන්ධතාව පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "Then we can suggest a balanced solution.",
        "reading": "දෙන් වී කෑන් සජෙස්ට් අ බැලන්ස්ඩ් සොලූෂන්.",
        "meaning": "ප්‍රසිද්ධ කථනය සහ ප්‍රේක්ෂක සම්බන්ධතාව පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "listeningPractice": {
      "prompt": "හඬ අසා නිවැරදි සිංහල අර්ථය තෝරන්න.",
      "audio": "First, I will introduce the problem; then I will explain the possible options.",
      "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
      "options": [
        "මෙම කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි.",
        "අපි හෙට ගමනක් යනවා.",
        "කාලගුණය අද ඉතා හොඳයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "ප්‍රසිද්ධ කථනය සහ ප්‍රේක්ෂක සම්බන්ධතාව: Choose the correct sentence.",
        "options": [
          "First, I will introduce the problem; then I will explain the possible options.",
          "අපි හෙට ගමනක් යනවා.",
          "කාලගුණය අද ඉතා හොඳයි."
        ],
        "answer": 0,
        "explanation": "මෙය ප්‍රසිද්ධ කථනය සහ ප්‍රේක්ෂක සම්බන්ධතාව සන්දර්භයට ගැළපෙන නිවැරදි වාක්‍යයයි."
      },
      {
        "prompt": "Which expression introduces a careful suggestion?",
        "options": [
          "I suggest that we compare the options.",
          "The weather is sunny.",
          "I forgot my keys."
        ],
        "answer": 0,
        "explanation": "“I suggest that…” යෝජනාවක් ආචාරශීලීව ඉදිරිපත් කරයි."
      },
      {
        "prompt": "සංවාදයකදී හොඳම ප්‍රතිචාරය කුමක්ද?",
        "options": [
          "කරුණු පරීක්ෂා කර විකල්ප සසඳමු.",
          "මට කිසිවක් අසන්න අවශ්‍ය නැහැ.",
          "අපි සාකච්ඡාව නවත්වමු."
        ],
        "answer": 0,
        "explanation": "කරුණු සහ විකල්ප සලකා බැලීම B2 මට්ටමේ සාකච්ඡා කුසලතාවකි."
      },
      {
        "prompt": "Choose the best way to express a conditional outcome.",
        "options": [
          "If the circumstances change, we will adjust our plan.",
          "Yesterday is a colour.",
          "Because quickly table."
        ],
        "answer": 0,
        "explanation": "If-clause එකෙන් කොන්දේසිය සහ එහි ප්‍රතිඵලය සම්බන්ධ කරයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l34",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 34 · සංස්කෘතික අනන්‍යතාව සහ සංක්‍රමණය",
    "objective": "සංස්කෘතික අනන්‍යතාව, ඒකාබද්ධ වීම සහ බහුභාෂාභාවය ගැන සාකච්ඡා කරන්න.",
    "vocabulary": [
      {
        "word": "identity",
        "reading": "කොන්ට්‍රැක්ට්",
        "meaning": "අනන්‍යතාව",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "සංස්කෘතික අනන්‍යතාව සහ සංක්‍රමණය පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "heritage",
        "reading": "ක්ලෝස්",
        "meaning": "උරුමය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "සංස්කෘතික අනන්‍යතාව සහ සංක්‍රමණය පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "integration",
        "reading": "ඩෙඩ්ලයින්",
        "meaning": "ඒකාබද්ධ වීම",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "සංස්කෘතික අනන්‍යතාව සහ සංක්‍රමණය පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "migration",
        "reading": "නිගෝෂියේට්",
        "meaning": "සංක්‍රමණය",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "සංස්කෘතික අනන්‍යතාව සහ සංක්‍රමණය පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "belonging",
        "reading": "ප්‍රපෝසල්",
        "meaning": "අයත්භාවය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "සංස්කෘතික අනන්‍යතාව සහ සංක්‍රමණය පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "diversity",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "විවිධත්වය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "සංස්කෘතික අනන්‍යතාව සහ සංක්‍රමණය පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "custom",
        "reading": "ලයබල්",
        "meaning": "සම්ප්‍රදාය",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "සංස්කෘතික අනන්‍යතාව සහ සංක්‍රමණය පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "adaptation",
        "reading": "ඇඩැප්ටේෂන්",
        "meaning": "අනුගත වීම",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "තත්ත්වයන් වෙනස් වුවහොත්, අපි අපගේ සැලැස්මට අනුවර්තනය වන්නෙමු."
      }
    ],
    "grammarTitle": "Contrastive clauses and nuanced comparisons",
    "grammar": "Contrastive clauses and nuanced comparisons: While some adapt quickly, others need more time. මෙම රටාව නිවැරදි සන්දර්භයක භාවිතා කරමින් අදහස් වඩාත් නිවැරදිව හා ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "While some adapt quickly, others need more time.",
        "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
        "meaning": "සංස්කෘතික අනන්‍යතාව සහ සංක්‍රමණය"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "සංස්කෘතික අනන්‍යතාව සහ සංක්‍රමණය පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "සංස්කෘතික අනන්‍යතාව සහ සංක්‍රමණය පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "The decision should be clear, consistent and well explained.",
        "reading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "meaning": "සංස්කෘතික අනන්‍යතාව සහ සංක්‍රමණය පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "If the circumstances change, we will adjust our plan.",
        "reading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "meaning": "සංස්කෘතික අනන්‍යතාව සහ සංක්‍රමණය පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "dialogue": [
      {
        "text": "How would you assess the current situation?",
        "reading": "හවු වුඩ් යූ අසෙස් දි කරන්ට් සිචුවේෂන්?",
        "meaning": "සංස්කෘතික අනන්‍යතාව සහ සංක්‍රමණය පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I would first check the available information.",
        "reading": "අයි වුඩ් ෆර්ස්ට් චෙක් දි අවේලබල් ඉන්ෆොමේෂන්.",
        "meaning": "සංස්කෘතික අනන්‍යතාව සහ සංක්‍රමණය පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I agree, but we should also consider the costs.",
        "reading": "අයි අග්‍රී, බට් වී ෂුඩ් ඕල්සෝ කන්සිඩර් දි කොස්ට්ස්.",
        "meaning": "සංස්කෘතික අනන්‍යතාව සහ සංක්‍රමණය පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "Then we can suggest a balanced solution.",
        "reading": "දෙන් වී කෑන් සජෙස්ට් අ බැලන්ස්ඩ් සොලූෂන්.",
        "meaning": "සංස්කෘතික අනන්‍යතාව සහ සංක්‍රමණය පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "listeningPractice": {
      "prompt": "හඬ අසා නිවැරදි සිංහල අර්ථය තෝරන්න.",
      "audio": "While some adapt quickly, others need more time.",
      "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
      "options": [
        "මෙම කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි.",
        "අපි හෙට ගමනක් යනවා.",
        "කාලගුණය අද ඉතා හොඳයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "සංස්කෘතික අනන්‍යතාව සහ සංක්‍රමණය: Choose the correct sentence.",
        "options": [
          "While some adapt quickly, others need more time.",
          "අපි හෙට ගමනක් යනවා.",
          "කාලගුණය අද ඉතා හොඳයි."
        ],
        "answer": 0,
        "explanation": "මෙය සංස්කෘතික අනන්‍යතාව සහ සංක්‍රමණය සන්දර්භයට ගැළපෙන නිවැරදි වාක්‍යයයි."
      },
      {
        "prompt": "Which expression introduces a careful suggestion?",
        "options": [
          "I suggest that we compare the options.",
          "The weather is sunny.",
          "I forgot my keys."
        ],
        "answer": 0,
        "explanation": "“I suggest that…” යෝජනාවක් ආචාරශීලීව ඉදිරිපත් කරයි."
      },
      {
        "prompt": "සංවාදයකදී හොඳම ප්‍රතිචාරය කුමක්ද?",
        "options": [
          "කරුණු පරීක්ෂා කර විකල්ප සසඳමු.",
          "මට කිසිවක් අසන්න අවශ්‍ය නැහැ.",
          "අපි සාකච්ඡාව නවත්වමු."
        ],
        "answer": 0,
        "explanation": "කරුණු සහ විකල්ප සලකා බැලීම B2 මට්ටමේ සාකච්ඡා කුසලතාවකි."
      },
      {
        "prompt": "Choose the best way to express a conditional outcome.",
        "options": [
          "If the circumstances change, we will adjust our plan.",
          "Yesterday is a colour.",
          "Because quickly table."
        ],
        "answer": 0,
        "explanation": "If-clause එකෙන් කොන්දේසිය සහ එහි ප්‍රතිඵලය සම්බන්ධ කරයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l35",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 35 · ඩිජිටල් පෞද්ගලිකත්වය සහ දත්ත ආරක්ෂාව",
    "objective": "දත්ත එකතු කිරීමේ අවදානම් සහ ආරක්ෂිත භාවිත ක්‍රම පැහැදිලි කරන්න.",
    "vocabulary": [
      {
        "word": "privacy",
        "reading": "කොන්ට්‍රැක්ට්",
        "meaning": "පෞද්ගලිකත්වය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "ඩිජිටල් පෞද්ගලිකත්වය සහ දත්ත ආරක්ෂාව පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "consent",
        "reading": "ක්ලෝස්",
        "meaning": "අනුමැතිය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "ඩිජිටල් පෞද්ගලිකත්වය සහ දත්ත ආරක්ෂාව පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "encryption",
        "reading": "ඩෙඩ්ලයින්",
        "meaning": "කේතනය",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "ඩිජිටල් පෞද්ගලිකත්වය සහ දත්ත ආරක්ෂාව පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "breach",
        "reading": "නිගෝෂියේට්",
        "meaning": "දත්ත කඩවීම",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "ඩිජිටල් පෞද්ගලිකත්වය සහ දත්ත ආරක්ෂාව පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "permission",
        "reading": "ප්‍රපෝසල්",
        "meaning": "අවසරය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "ඩිජිටල් පෞද්ගලිකත්වය සහ දත්ත ආරක්ෂාව පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "tracking",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "අනුගමනය කිරීම",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "ඩිජිටල් පෞද්ගලිකත්වය සහ දත්ත ආරක්ෂාව පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "retention",
        "reading": "ලයබල්",
        "meaning": "රඳවා තබාගැනීම",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "ඩිජිටල් පෞද්ගලිකත්වය සහ දත්ත ආරක්ෂාව පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "disclosure",
        "reading": "රිනිවල්",
        "meaning": "හෙළිදරව් කිරීම",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "ඩිජිටල් පෞද්ගලිකත්වය සහ දත්ත ආරක්ෂාව පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "grammarTitle": "Modal verbs for obligation and possibility",
    "grammar": "Modal verbs for obligation and possibility: Users should check which data an application collects. මෙම රටාව නිවැරදි සන්දර්භයක භාවිතා කරමින් අදහස් වඩාත් නිවැරදිව හා ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "Users should check which data an application collects.",
        "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
        "meaning": "ඩිජිටල් පෞද්ගලිකත්වය සහ දත්ත ආරක්ෂාව"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "ඩිජිටල් පෞද්ගලිකත්වය සහ දත්ත ආරක්ෂාව පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "ඩිජිටල් පෞද්ගලිකත්වය සහ දත්ත ආරක්ෂාව පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "The decision should be clear, consistent and well explained.",
        "reading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "meaning": "ඩිජිටල් පෞද්ගලිකත්වය සහ දත්ත ආරක්ෂාව පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "If the circumstances change, we will adjust our plan.",
        "reading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "meaning": "ඩිජිටල් පෞද්ගලිකත්වය සහ දත්ත ආරක්ෂාව පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "dialogue": [
      {
        "text": "How would you assess the current situation?",
        "reading": "හවු වුඩ් යූ අසෙස් දි කරන්ට් සිචුවේෂන්?",
        "meaning": "ඩිජිටල් පෞද්ගලිකත්වය සහ දත්ත ආරක්ෂාව පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I would first check the available information.",
        "reading": "අයි වුඩ් ෆර්ස්ට් චෙක් දි අවේලබල් ඉන්ෆොමේෂන්.",
        "meaning": "ඩිජිටල් පෞද්ගලිකත්වය සහ දත්ත ආරක්ෂාව පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I agree, but we should also consider the costs.",
        "reading": "අයි අග්‍රී, බට් වී ෂුඩ් ඕල්සෝ කන්සිඩර් දි කොස්ට්ස්.",
        "meaning": "ඩිජිටල් පෞද්ගලිකත්වය සහ දත්ත ආරක්ෂාව පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "Then we can suggest a balanced solution.",
        "reading": "දෙන් වී කෑන් සජෙස්ට් අ බැලන්ස්ඩ් සොලූෂන්.",
        "meaning": "ඩිජිටල් පෞද්ගලිකත්වය සහ දත්ත ආරක්ෂාව පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "listeningPractice": {
      "prompt": "හඬ අසා නිවැරදි සිංහල අර්ථය තෝරන්න.",
      "audio": "Users should check which data an application collects.",
      "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
      "options": [
        "මෙම කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි.",
        "අපි හෙට ගමනක් යනවා.",
        "කාලගුණය අද ඉතා හොඳයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "ඩිජිටල් පෞද්ගලිකත්වය සහ දත්ත ආරක්ෂාව: Choose the correct sentence.",
        "options": [
          "Users should check which data an application collects.",
          "අපි හෙට ගමනක් යනවා.",
          "කාලගුණය අද ඉතා හොඳයි."
        ],
        "answer": 0,
        "explanation": "මෙය ඩිජිටල් පෞද්ගලිකත්වය සහ දත්ත ආරක්ෂාව සන්දර්භයට ගැළපෙන නිවැරදි වාක්‍යයයි."
      },
      {
        "prompt": "Which expression introduces a careful suggestion?",
        "options": [
          "I suggest that we compare the options.",
          "The weather is sunny.",
          "I forgot my keys."
        ],
        "answer": 0,
        "explanation": "“I suggest that…” යෝජනාවක් ආචාරශීලීව ඉදිරිපත් කරයි."
      },
      {
        "prompt": "සංවාදයකදී හොඳම ප්‍රතිචාරය කුමක්ද?",
        "options": [
          "කරුණු පරීක්ෂා කර විකල්ප සසඳමු.",
          "මට කිසිවක් අසන්න අවශ්‍ය නැහැ.",
          "අපි සාකච්ඡාව නවත්වමු."
        ],
        "answer": 0,
        "explanation": "කරුණු සහ විකල්ප සලකා බැලීම B2 මට්ටමේ සාකච්ඡා කුසලතාවකි."
      },
      {
        "prompt": "Choose the best way to express a conditional outcome.",
        "options": [
          "If the circumstances change, we will adjust our plan.",
          "Yesterday is a colour.",
          "Because quickly table."
        ],
        "answer": 0,
        "explanation": "If-clause එකෙන් කොන්දේසිය සහ එහි ප්‍රතිඵලය සම්බන්ධ කරයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l36",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 36 · සෞඛ්‍ය තීරණ සහ රෝගී සන්නිවේදනය",
    "objective": "සෞඛ්‍ය තොරතුරු විමසා විකල්ප තේරුම් ගෙන ප්‍රශ්න අසන්න.",
    "vocabulary": [
      {
        "word": "diagnosis",
        "reading": "කොන්ට්‍රැක්ට්",
        "meaning": "රෝග විනිශ්චය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "සෞඛ්‍ය තීරණ සහ රෝගී සන්නිවේදනය පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "treatment",
        "reading": "ක්ලෝස්",
        "meaning": "ප්‍රතිකාරය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "සෞඛ්‍ය තීරණ සහ රෝගී සන්නිවේදනය පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "side effect",
        "reading": "ඩෙඩ්ලයින්",
        "meaning": "අතුරු ආබාධය",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "සෞඛ්‍ය තීරණ සහ රෝගී සන්නිවේදනය පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "appointment",
        "reading": "නිගෝෂියේට්",
        "meaning": "වෛද්‍ය හමුව",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "සෞඛ්‍ය තීරණ සහ රෝගී සන්නිවේදනය පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "consent",
        "reading": "ප්‍රපෝසල්",
        "meaning": "එකඟතාව",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "සෞඛ්‍ය තීරණ සහ රෝගී සන්නිවේදනය පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "symptom",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "රෝග ලක්ෂණය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "සෞඛ්‍ය තීරණ සහ රෝගී සන්නිවේදනය පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "referral",
        "reading": "ලයබල්",
        "meaning": "යොමු කිරීම",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "සෞඛ්‍ය තීරණ සහ රෝගී සන්නිවේදනය පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "recovery",
        "reading": "රිනිවල්",
        "meaning": "සුවය ලැබීම",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "සෞඛ්‍ය තීරණ සහ රෝගී සන්නිවේදනය පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "grammarTitle": "Indirect questions",
    "grammar": "Indirect questions: Could you explain what the benefits and risks of this treatment are? මෙම රටාව නිවැරදි සන්දර්භයක භාවිතා කරමින් අදහස් වඩාත් නිවැරදිව හා ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "Could you explain what the benefits and risks of this treatment are?",
        "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
        "meaning": "සෞඛ්‍ය තීරණ සහ රෝගී සන්නිවේදනය"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "සෞඛ්‍ය තීරණ සහ රෝගී සන්නිවේදනය පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "සෞඛ්‍ය තීරණ සහ රෝගී සන්නිවේදනය පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "The decision should be clear, consistent and well explained.",
        "reading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "meaning": "සෞඛ්‍ය තීරණ සහ රෝගී සන්නිවේදනය පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "If the circumstances change, we will adjust our plan.",
        "reading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "meaning": "සෞඛ්‍ය තීරණ සහ රෝගී සන්නිවේදනය පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "dialogue": [
      {
        "text": "How would you assess the current situation?",
        "reading": "හවු වුඩ් යූ අසෙස් දි කරන්ට් සිචුවේෂන්?",
        "meaning": "සෞඛ්‍ය තීරණ සහ රෝගී සන්නිවේදනය පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I would first check the available information.",
        "reading": "අයි වුඩ් ෆර්ස්ට් චෙක් දි අවේලබල් ඉන්ෆොමේෂන්.",
        "meaning": "සෞඛ්‍ය තීරණ සහ රෝගී සන්නිවේදනය පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I agree, but we should also consider the costs.",
        "reading": "අයි අග්‍රී, බට් වී ෂුඩ් ඕල්සෝ කන්සිඩර් දි කොස්ට්ස්.",
        "meaning": "සෞඛ්‍ය තීරණ සහ රෝගී සන්නිවේදනය පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "Then we can suggest a balanced solution.",
        "reading": "දෙන් වී කෑන් සජෙස්ට් අ බැලන්ස්ඩ් සොලූෂන්.",
        "meaning": "සෞඛ්‍ය තීරණ සහ රෝගී සන්නිවේදනය පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "listeningPractice": {
      "prompt": "හඬ අසා නිවැරදි සිංහල අර්ථය තෝරන්න.",
      "audio": "Could you explain what the benefits and risks of this treatment are?",
      "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
      "options": [
        "මෙම කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි.",
        "අපි හෙට ගමනක් යනවා.",
        "කාලගුණය අද ඉතා හොඳයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "සෞඛ්‍ය තීරණ සහ රෝගී සන්නිවේදනය: Choose the correct sentence.",
        "options": [
          "Could you explain what the benefits and risks of this treatment are?",
          "අපි හෙට ගමනක් යනවා.",
          "කාලගුණය අද ඉතා හොඳයි."
        ],
        "answer": 0,
        "explanation": "මෙය සෞඛ්‍ය තීරණ සහ රෝගී සන්නිවේදනය සන්දර්භයට ගැළපෙන නිවැරදි වාක්‍යයයි."
      },
      {
        "prompt": "Which expression introduces a careful suggestion?",
        "options": [
          "I suggest that we compare the options.",
          "The weather is sunny.",
          "I forgot my keys."
        ],
        "answer": 0,
        "explanation": "“I suggest that…” යෝජනාවක් ආචාරශීලීව ඉදිරිපත් කරයි."
      },
      {
        "prompt": "සංවාදයකදී හොඳම ප්‍රතිචාරය කුමක්ද?",
        "options": [
          "කරුණු පරීක්ෂා කර විකල්ප සසඳමු.",
          "මට කිසිවක් අසන්න අවශ්‍ය නැහැ.",
          "අපි සාකච්ඡාව නවත්වමු."
        ],
        "answer": 0,
        "explanation": "කරුණු සහ විකල්ප සලකා බැලීම B2 මට්ටමේ සාකච්ඡා කුසලතාවකි."
      },
      {
        "prompt": "Choose the best way to express a conditional outcome.",
        "options": [
          "If the circumstances change, we will adjust our plan.",
          "Yesterday is a colour.",
          "Because quickly table."
        ],
        "answer": 0,
        "explanation": "If-clause එකෙන් කොන්දේසිය සහ එහි ප්‍රතිඵලය සම්බන්ධ කරයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l37",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 37 · මූල්‍ය සැලසුම් සහ ආයෝජන අවදානම",
    "objective": "අයවැය, ඉතිරිකිරීම් සහ අවදානම් මට්ටම් සංසන්දනය කරන්න.",
    "vocabulary": [
      {
        "word": "budget",
        "reading": "කොන්ට්‍රැක්ට්",
        "meaning": "අයවැය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "මූල්‍ය සැලසුම් සහ ආයෝජන අවදානම පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "savings",
        "reading": "ක්ලෝස්",
        "meaning": "ඉතිරිකිරීම්",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "මූල්‍ය සැලසුම් සහ ආයෝජන අවදානම පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "investment",
        "reading": "ඩෙඩ්ලයින්",
        "meaning": "ආයෝජනය",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "මූල්‍ය සැලසුම් සහ ආයෝජන අවදානම පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "interest rate",
        "reading": "නිගෝෂියේට්",
        "meaning": "පොලී අනුපාතය",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "මූල්‍ය සැලසුම් සහ ආයෝජන අවදානම පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "return",
        "reading": "ප්‍රපෝසල්",
        "meaning": "ප්‍රතිලාභය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "මූල්‍ය සැලසුම් සහ ආයෝජන අවදානම පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "risk",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "අවදානම",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "මූල්‍ය සැලසුම් සහ ආයෝජන අවදානම පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "debt",
        "reading": "ලයබල්",
        "meaning": "ණය",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "මූල්‍ය සැලසුම් සහ ආයෝජන අවදානම පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "forecast",
        "reading": "රිනිවල්",
        "meaning": "පුරෝකථනය",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "මූල්‍ය සැලසුම් සහ ආයෝජන අවදානම පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "grammarTitle": "Conditionals for financial scenarios",
    "grammar": "Conditionals for financial scenarios: If we diversify our investments, we can reduce individual risk. මෙම රටාව නිවැරදි සන්දර්භයක භාවිතා කරමින් අදහස් වඩාත් නිවැරදිව හා ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "If we diversify our investments, we can reduce individual risk.",
        "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
        "meaning": "මූල්‍ය සැලසුම් සහ ආයෝජන අවදානම"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "මූල්‍ය සැලසුම් සහ ආයෝජන අවදානම පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "මූල්‍ය සැලසුම් සහ ආයෝජන අවදානම පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "The decision should be clear, consistent and well explained.",
        "reading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "meaning": "මූල්‍ය සැලසුම් සහ ආයෝජන අවදානම පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "If the circumstances change, we will adjust our plan.",
        "reading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "meaning": "මූල්‍ය සැලසුම් සහ ආයෝජන අවදානම පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "dialogue": [
      {
        "text": "How would you assess the current situation?",
        "reading": "හවු වුඩ් යූ අසෙස් දි කරන්ට් සිචුවේෂන්?",
        "meaning": "මූල්‍ය සැලසුම් සහ ආයෝජන අවදානම පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I would first check the available information.",
        "reading": "අයි වුඩ් ෆර්ස්ට් චෙක් දි අවේලබල් ඉන්ෆොමේෂන්.",
        "meaning": "මූල්‍ය සැලසුම් සහ ආයෝජන අවදානම පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I agree, but we should also consider the costs.",
        "reading": "අයි අග්‍රී, බට් වී ෂුඩ් ඕල්සෝ කන්සිඩර් දි කොස්ට්ස්.",
        "meaning": "මූල්‍ය සැලසුම් සහ ආයෝජන අවදානම පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "Then we can suggest a balanced solution.",
        "reading": "දෙන් වී කෑන් සජෙස්ට් අ බැලන්ස්ඩ් සොලූෂන්.",
        "meaning": "මූල්‍ය සැලසුම් සහ ආයෝජන අවදානම පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "listeningPractice": {
      "prompt": "හඬ අසා නිවැරදි සිංහල අර්ථය තෝරන්න.",
      "audio": "If we diversify our investments, we can reduce individual risk.",
      "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
      "options": [
        "මෙම කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි.",
        "අපි හෙට ගමනක් යනවා.",
        "කාලගුණය අද ඉතා හොඳයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "මූල්‍ය සැලසුම් සහ ආයෝජන අවදානම: Choose the correct sentence.",
        "options": [
          "If we diversify our investments, we can reduce individual risk.",
          "අපි හෙට ගමනක් යනවා.",
          "කාලගුණය අද ඉතා හොඳයි."
        ],
        "answer": 0,
        "explanation": "මෙය මූල්‍ය සැලසුම් සහ ආයෝජන අවදානම සන්දර්භයට ගැළපෙන නිවැරදි වාක්‍යයයි."
      },
      {
        "prompt": "Which expression introduces a careful suggestion?",
        "options": [
          "I suggest that we compare the options.",
          "The weather is sunny.",
          "I forgot my keys."
        ],
        "answer": 0,
        "explanation": "“I suggest that…” යෝජනාවක් ආචාරශීලීව ඉදිරිපත් කරයි."
      },
      {
        "prompt": "සංවාදයකදී හොඳම ප්‍රතිචාරය කුමක්ද?",
        "options": [
          "කරුණු පරීක්ෂා කර විකල්ප සසඳමු.",
          "මට කිසිවක් අසන්න අවශ්‍ය නැහැ.",
          "අපි සාකච්ඡාව නවත්වමු."
        ],
        "answer": 0,
        "explanation": "කරුණු සහ විකල්ප සලකා බැලීම B2 මට්ටමේ සාකච්ඡා කුසලතාවකි."
      },
      {
        "prompt": "Choose the best way to express a conditional outcome.",
        "options": [
          "If the circumstances change, we will adjust our plan.",
          "Yesterday is a colour.",
          "Because quickly table."
        ],
        "answer": 0,
        "explanation": "If-clause එකෙන් කොන්දේසිය සහ එහි ප්‍රතිඵලය සම්බන්ධ කරයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l38",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 38 · මාධ්‍යවේදය සහ මූලාශ්‍ර ඇගයීම",
    "objective": "ප්‍රවෘත්ති මූලාශ්‍රවල විශ්වසනීයත්වය සහ පක්ෂපාතීත්වය පරීක්ෂා කරන්න.",
    "vocabulary": [
      {
        "word": "source",
        "reading": "කොන්ට්‍රැක්ට්",
        "meaning": "මූලාශ්‍රය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "මාධ්‍යවේදය සහ මූලාශ්‍ර ඇගයීම පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "headline",
        "reading": "ක්ලෝස්",
        "meaning": "සිරස්තලය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "මාධ්‍යවේදය සහ මූලාශ්‍ර ඇගයීම පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "editorial",
        "reading": "ඩෙඩ්ලයින්",
        "meaning": "කතුවැකිය",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "මාධ්‍යවේදය සහ මූලාශ්‍ර ඇගයීම පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "verification",
        "reading": "නිගෝෂියේට්",
        "meaning": "තහවුරු කිරීම",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "මාධ්‍යවේදය සහ මූලාශ්‍ර ඇගයීම පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "misinformation",
        "reading": "ප්‍රපෝසල්",
        "meaning": "වැරදි තොරතුරු",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "මාධ්‍යවේදය සහ මූලාශ්‍ර ඇගයීම පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "coverage",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "වාර්තාකරණය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "මාධ්‍යවේදය සහ මූලාශ්‍ර ඇගයීම පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "quotation",
        "reading": "ලයබල්",
        "meaning": "උපුටා දැක්වීම",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "මාධ්‍යවේදය සහ මූලාශ්‍ර ඇගයීම පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "bias",
        "reading": "රිනිවල්",
        "meaning": "පක්ෂපාතීත්වය",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "මාධ්‍යවේදය සහ මූලාශ්‍ර ඇගයීම පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "grammarTitle": "Attribution and reported claims",
    "grammar": "Attribution and reported claims: According to the report, the data were checked against several independent sources. මෙම රටාව නිවැරදි සන්දර්භයක භාවිතා කරමින් අදහස් වඩාත් නිවැරදිව හා ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "According to the report, the data were checked against several independent sources.",
        "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
        "meaning": "මාධ්‍යවේදය සහ මූලාශ්‍ර ඇගයීම"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "මාධ්‍යවේදය සහ මූලාශ්‍ර ඇගයීම පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "මාධ්‍යවේදය සහ මූලාශ්‍ර ඇගයීම පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "The decision should be clear, consistent and well explained.",
        "reading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "meaning": "මාධ්‍යවේදය සහ මූලාශ්‍ර ඇගයීම පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "If the circumstances change, we will adjust our plan.",
        "reading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "meaning": "මාධ්‍යවේදය සහ මූලාශ්‍ර ඇගයීම පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "dialogue": [
      {
        "text": "How would you assess the current situation?",
        "reading": "හවු වුඩ් යූ අසෙස් දි කරන්ට් සිචුවේෂන්?",
        "meaning": "මාධ්‍යවේදය සහ මූලාශ්‍ර ඇගයීම පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I would first check the available information.",
        "reading": "අයි වුඩ් ෆර්ස්ට් චෙක් දි අවේලබල් ඉන්ෆොමේෂන්.",
        "meaning": "මාධ්‍යවේදය සහ මූලාශ්‍ර ඇගයීම පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I agree, but we should also consider the costs.",
        "reading": "අයි අග්‍රී, බට් වී ෂුඩ් ඕල්සෝ කන්සිඩර් දි කොස්ට්ස්.",
        "meaning": "මාධ්‍යවේදය සහ මූලාශ්‍ර ඇගයීම පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "Then we can suggest a balanced solution.",
        "reading": "දෙන් වී කෑන් සජෙස්ට් අ බැලන්ස්ඩ් සොලූෂන්.",
        "meaning": "මාධ්‍යවේදය සහ මූලාශ්‍ර ඇගයීම පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "listeningPractice": {
      "prompt": "හඬ අසා නිවැරදි සිංහල අර්ථය තෝරන්න.",
      "audio": "According to the report, the data were checked against several independent sources.",
      "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
      "options": [
        "මෙම කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි.",
        "අපි හෙට ගමනක් යනවා.",
        "කාලගුණය අද ඉතා හොඳයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "මාධ්‍යවේදය සහ මූලාශ්‍ර ඇගයීම: Choose the correct sentence.",
        "options": [
          "According to the report, the data were checked against several independent sources.",
          "අපි හෙට ගමනක් යනවා.",
          "කාලගුණය අද ඉතා හොඳයි."
        ],
        "answer": 0,
        "explanation": "මෙය මාධ්‍යවේදය සහ මූලාශ්‍ර ඇගයීම සන්දර්භයට ගැළපෙන නිවැරදි වාක්‍යයයි."
      },
      {
        "prompt": "Which expression introduces a careful suggestion?",
        "options": [
          "I suggest that we compare the options.",
          "The weather is sunny.",
          "I forgot my keys."
        ],
        "answer": 0,
        "explanation": "“I suggest that…” යෝජනාවක් ආචාරශීලීව ඉදිරිපත් කරයි."
      },
      {
        "prompt": "සංවාදයකදී හොඳම ප්‍රතිචාරය කුමක්ද?",
        "options": [
          "කරුණු පරීක්ෂා කර විකල්ප සසඳමු.",
          "මට කිසිවක් අසන්න අවශ්‍ය නැහැ.",
          "අපි සාකච්ඡාව නවත්වමු."
        ],
        "answer": 0,
        "explanation": "කරුණු සහ විකල්ප සලකා බැලීම B2 මට්ටමේ සාකච්ඡා කුසලතාවකි."
      },
      {
        "prompt": "Choose the best way to express a conditional outcome.",
        "options": [
          "If the circumstances change, we will adjust our plan.",
          "Yesterday is a colour.",
          "Because quickly table."
        ],
        "answer": 0,
        "explanation": "If-clause එකෙන් කොන්දේසිය සහ එහි ප්‍රතිඵලය සම්බන්ධ කරයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l39",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 39 · ව්‍යාපෘති අවසන් කිරීම සහ කාර්යසාධන සමාලෝචනය",
    "objective": "ව්‍යාපෘතියක ප්‍රතිඵල, ප්‍රමාද සහ ඉදිරි වැඩ සැලැස්ම සමාලෝචනය කරන්න.",
    "vocabulary": [
      {
        "word": "milestone",
        "reading": "කොන්ට්‍රැක්ට්",
        "meaning": "ප්‍රධාන අදියර",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "ව්‍යාපෘති අවසන් කිරීම සහ කාර්යසාධන සමාලෝචනය පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "deliverable",
        "reading": "ක්ලෝස්",
        "meaning": "භාරදිය යුතු ප්‍රතිඵලය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "ව්‍යාපෘති අවසන් කිරීම සහ කාර්යසාධන සමාලෝචනය පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "performance",
        "reading": "ඩෙඩ්ලයින්",
        "meaning": "කාර්යසාධනය",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "ව්‍යාපෘති අවසන් කිරීම සහ කාර්යසාධන සමාලෝචනය පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "delay",
        "reading": "නිගෝෂියේට්",
        "meaning": "ප්‍රමාදය",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "ව්‍යාපෘති අවසන් කිරීම සහ කාර්යසාධන සමාලෝචනය පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "review",
        "reading": "ප්‍රපෝසල්",
        "meaning": "සමාලෝචනය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "ව්‍යාපෘති අවසන් කිරීම සහ කාර්යසාධන සමාලෝචනය පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "outcome",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "ප්‍රතිඵලය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "ව්‍යාපෘති අවසන් කිරීම සහ කාර්යසාධන සමාලෝචනය පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "resource",
        "reading": "ලයබල්",
        "meaning": "සම්පත",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "ව්‍යාපෘති අවසන් කිරීම සහ කාර්යසාධන සමාලෝචනය පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "priority",
        "reading": "රිනිවල්",
        "meaning": "ප්‍රමුඛතාව",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "ව්‍යාපෘති අවසන් කිරීම සහ කාර්යසාධන සමාලෝචනය පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "grammarTitle": "Present perfect and outcome reporting",
    "grammar": "Present perfect and outcome reporting: The team has completed the main tasks, but the testing deadline has been moved. මෙම රටාව නිවැරදි සන්දර්භයක භාවිතා කරමින් අදහස් වඩාත් නිවැරදිව හා ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "The team has completed the main tasks, but the testing deadline has been moved.",
        "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
        "meaning": "ව්‍යාපෘති අවසන් කිරීම සහ කාර්යසාධන සමාලෝචනය"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "ව්‍යාපෘති අවසන් කිරීම සහ කාර්යසාධන සමාලෝචනය පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "ව්‍යාපෘති අවසන් කිරීම සහ කාර්යසාධන සමාලෝචනය පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "The decision should be clear, consistent and well explained.",
        "reading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "meaning": "ව්‍යාපෘති අවසන් කිරීම සහ කාර්යසාධන සමාලෝචනය පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "If the circumstances change, we will adjust our plan.",
        "reading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "meaning": "ව්‍යාපෘති අවසන් කිරීම සහ කාර්යසාධන සමාලෝචනය පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "dialogue": [
      {
        "text": "How would you assess the current situation?",
        "reading": "හවු වුඩ් යූ අසෙස් දි කරන්ට් සිචුවේෂන්?",
        "meaning": "ව්‍යාපෘති අවසන් කිරීම සහ කාර්යසාධන සමාලෝචනය පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I would first check the available information.",
        "reading": "අයි වුඩ් ෆර්ස්ට් චෙක් දි අවේලබල් ඉන්ෆොමේෂන්.",
        "meaning": "ව්‍යාපෘති අවසන් කිරීම සහ කාර්යසාධන සමාලෝචනය පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I agree, but we should also consider the costs.",
        "reading": "අයි අග්‍රී, බට් වී ෂුඩ් ඕල්සෝ කන්සිඩර් දි කොස්ට්ස්.",
        "meaning": "ව්‍යාපෘති අවසන් කිරීම සහ කාර්යසාධන සමාලෝචනය පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "Then we can suggest a balanced solution.",
        "reading": "දෙන් වී කෑන් සජෙස්ට් අ බැලන්ස්ඩ් සොලූෂන්.",
        "meaning": "ව්‍යාපෘති අවසන් කිරීම සහ කාර්යසාධන සමාලෝචනය පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "listeningPractice": {
      "prompt": "හඬ අසා නිවැරදි සිංහල අර්ථය තෝරන්න.",
      "audio": "The team has completed the main tasks, but the testing deadline has been moved.",
      "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
      "options": [
        "මෙම කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි.",
        "අපි හෙට ගමනක් යනවා.",
        "කාලගුණය අද ඉතා හොඳයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "ව්‍යාපෘති අවසන් කිරීම සහ කාර්යසාධන සමාලෝචනය: Choose the correct sentence.",
        "options": [
          "The team has completed the main tasks, but the testing deadline has been moved.",
          "අපි හෙට ගමනක් යනවා.",
          "කාලගුණය අද ඉතා හොඳයි."
        ],
        "answer": 0,
        "explanation": "මෙය ව්‍යාපෘති අවසන් කිරීම සහ කාර්යසාධන සමාලෝචනය සන්දර්භයට ගැළපෙන නිවැරදි වාක්‍යයයි."
      },
      {
        "prompt": "Which expression introduces a careful suggestion?",
        "options": [
          "I suggest that we compare the options.",
          "The weather is sunny.",
          "I forgot my keys."
        ],
        "answer": 0,
        "explanation": "“I suggest that…” යෝජනාවක් ආචාරශීලීව ඉදිරිපත් කරයි."
      },
      {
        "prompt": "සංවාදයකදී හොඳම ප්‍රතිචාරය කුමක්ද?",
        "options": [
          "කරුණු පරීක්ෂා කර විකල්ප සසඳමු.",
          "මට කිසිවක් අසන්න අවශ්‍ය නැහැ.",
          "අපි සාකච්ඡාව නවත්වමු."
        ],
        "answer": 0,
        "explanation": "කරුණු සහ විකල්ප සලකා බැලීම B2 මට්ටමේ සාකච්ඡා කුසලතාවකි."
      },
      {
        "prompt": "Choose the best way to express a conditional outcome.",
        "options": [
          "If the circumstances change, we will adjust our plan.",
          "Yesterday is a colour.",
          "Because quickly table."
        ],
        "answer": 0,
        "explanation": "If-clause එකෙන් කොන්දේසිය සහ එහි ප්‍රතිඵලය සම්බන්ධ කරයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l40",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 40 · විද්‍යාව සහ තාක්ෂණයේ සදාචාරාත්මක තේරීම්",
    "objective": "නව තාක්ෂණයක ප්‍රතිලාභ, අවදානම් සහ සදාචාර සීමා තක්සේරු කරන්න.",
    "vocabulary": [
      {
        "word": "ethics",
        "reading": "කොන්ට්‍රැක්ට්",
        "meaning": "සදාචාරය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "විද්‍යාව සහ තාක්ෂණයේ සදාචාරාත්මක තේරීම් පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "accountability",
        "reading": "ක්ලෝස්",
        "meaning": "වගවීම",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "විද්‍යාව සහ තාක්ෂණයේ සදාචාරාත්මක තේරීම් පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "transparency",
        "reading": "ඩෙඩ්ලයින්",
        "meaning": "විනිවිදභාවය",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "විද්‍යාව සහ තාක්ෂණයේ සදාචාරාත්මක තේරීම් පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "algorithm",
        "reading": "නිගෝෂියේට්",
        "meaning": "ඇල්ගොරිතමය",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "විද්‍යාව සහ තාක්ෂණයේ සදාචාරාත්මක තේරීම් පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "consent",
        "reading": "ප්‍රපෝසල්",
        "meaning": "අනුමැතිය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "විද්‍යාව සහ තාක්ෂණයේ සදාචාරාත්මක තේරීම් පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "impact",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "බලපෑම",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "විද්‍යාව සහ තාක්ෂණයේ සදාචාරාත්මක තේරීම් පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "oversight",
        "reading": "ලයබල්",
        "meaning": "අධීක්ෂණය",
        "example": "The decision should be clear, consistent and well explained.",
        "exampleReading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "translation": "විද්‍යාව සහ තාක්ෂණයේ සදාචාරාත්මක තේරීම් පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "word": "safeguard",
        "reading": "රිනිවල්",
        "meaning": "ආරක්ෂක පියවර",
        "example": "If the circumstances change, we will adjust our plan.",
        "exampleReading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "translation": "විද්‍යාව සහ තාක්ෂණයේ සදාචාරාත්මක තේරීම් පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "grammarTitle": "Evaluative language and qualified conclusions",
    "grammar": "Evaluative language and qualified conclusions: The technology may bring benefits, provided that it is used responsibly. මෙම රටාව නිවැරදි සන්දර්භයක භාවිතා කරමින් අදහස් වඩාත් නිවැරදිව හා ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "The technology may bring benefits, provided that it is used responsibly.",
        "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
        "meaning": "විද්‍යාව සහ තාක්ෂණයේ සදාචාරාත්මක තේරීම්"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "විද්‍යාව සහ තාක්ෂණයේ සදාචාරාත්මක තේරීම් පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "විද්‍යාව සහ තාක්ෂණයේ සදාචාරාත්මක තේරීම් පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "The decision should be clear, consistent and well explained.",
        "reading": "දි ඩිසිෂන් ෂුඩ් බී ක්ලියර්, කන්සිස්ටන්ට් ඇන්ඩ් වෙල් එක්ස්ප්ලේන්ඩ්.",
        "meaning": "විද්‍යාව සහ තාක්ෂණයේ සදාචාරාත්මක තේරීම් පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "If the circumstances change, we will adjust our plan.",
        "reading": "ඉෆ් දි සර්කම්ස්ටැන්සිස් චේන්ජ්, වී විල් අජස්ට් අවර් ප්ලෑන්.",
        "meaning": "විද්‍යාව සහ තාක්ෂණයේ සදාචාරාත්මක තේරීම් පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "dialogue": [
      {
        "text": "How would you assess the current situation?",
        "reading": "හවු වුඩ් යූ අසෙස් දි කරන්ට් සිචුවේෂන්?",
        "meaning": "විද්‍යාව සහ තාක්ෂණයේ සදාචාරාත්මක තේරීම් පිළිබඳ 1 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I would first check the available information.",
        "reading": "අයි වුඩ් ෆර්ස්ට් චෙක් දි අවේලබල් ඉන්ෆොමේෂන්.",
        "meaning": "විද්‍යාව සහ තාක්ෂණයේ සදාචාරාත්මක තේරීම් පිළිබඳ 2 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "I agree, but we should also consider the costs.",
        "reading": "අයි අග්‍රී, බට් වී ෂුඩ් ඕල්සෝ කන්සිඩර් දි කොස්ට්ස්.",
        "meaning": "විද්‍යාව සහ තාක්ෂණයේ සදාචාරාත්මක තේරීම් පිළිබඳ 3 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      },
      {
        "text": "Then we can suggest a balanced solution.",
        "reading": "දෙන් වී කෑන් සජෙස්ට් අ බැලන්ස්ඩ් සොලූෂන්.",
        "meaning": "විද්‍යාව සහ තාක්ෂණයේ සදාචාරාත්මක තේරීම් පිළිබඳ 4 වන උදාහරණය: කරුණු සලකා බලා සාධාරණ තීරණයක් ගනිමු."
      }
    ],
    "listeningPractice": {
      "prompt": "හඬ අසා නිවැරදි සිංහල අර්ථය තෝරන්න.",
      "audio": "The technology may bring benefits, provided that it is used responsibly.",
      "reading": "ඉෆ් යූ ඇක්සෙප්ට් දිස් කන්ඩිෂන්, වී කෑන් සයින් දි කන්ට්‍රැක්ට්.",
      "options": [
        "මෙම කොන්දේසිය පිළිගත්තොත් අපට ගිවිසුම අත්සන් කළ හැකියි.",
        "අපි හෙට ගමනක් යනවා.",
        "කාලගුණය අද ඉතා හොඳයි."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "විද්‍යාව සහ තාක්ෂණයේ සදාචාරාත්මක තේරීම්: Choose the correct sentence.",
        "options": [
          "The technology may bring benefits, provided that it is used responsibly.",
          "අපි හෙට ගමනක් යනවා.",
          "කාලගුණය අද ඉතා හොඳයි."
        ],
        "answer": 0,
        "explanation": "මෙය විද්‍යාව සහ තාක්ෂණයේ සදාචාරාත්මක තේරීම් සන්දර්භයට ගැළපෙන නිවැරදි වාක්‍යයයි."
      },
      {
        "prompt": "Which expression introduces a careful suggestion?",
        "options": [
          "I suggest that we compare the options.",
          "The weather is sunny.",
          "I forgot my keys."
        ],
        "answer": 0,
        "explanation": "“I suggest that…” යෝජනාවක් ආචාරශීලීව ඉදිරිපත් කරයි."
      },
      {
        "prompt": "සංවාදයකදී හොඳම ප්‍රතිචාරය කුමක්ද?",
        "options": [
          "කරුණු පරීක්ෂා කර විකල්ප සසඳමු.",
          "මට කිසිවක් අසන්න අවශ්‍ය නැහැ.",
          "අපි සාකච්ඡාව නවත්වමු."
        ],
        "answer": 0,
        "explanation": "කරුණු සහ විකල්ප සලකා බැලීම B2 මට්ටමේ සාකච්ඡා කුසලතාවකි."
      },
      {
        "prompt": "Choose the best way to express a conditional outcome.",
        "options": [
          "If the circumstances change, we will adjust our plan.",
          "Yesterday is a colour.",
          "Because quickly table."
        ],
        "answer": 0,
        "explanation": "If-clause එකෙන් කොන්දේසිය සහ එහි ප්‍රතිඵලය සම්බන්ධ කරයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l41",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 41 · ජාත්‍යන්තර සහයෝගීතාව සහ රාජ්‍යතාන්ත්‍රිකභාවය",
    "objective": "ජාත්‍යන්තර සාකච්ඡාවලදී ස්ථාවරයන් පැහැදිලි කර සම්මුතියක් ගොඩනඟන්න.",
    "vocabulary": [
      {
        "word": "cooperation",
        "reading": "කොඔපරේෂන්",
        "meaning": "සහයෝගීතාව",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "ජාත්‍යන්තර සහයෝගීතාව සහ රාජ්‍යතාන්ත්‍රිකභාවය: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "agreement",
        "reading": "අග්‍රීමන්ට්",
        "meaning": "ගිවිසුම",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "ජාත්‍යන්තර සහයෝගීතාව සහ රාජ්‍යතාන්ත්‍රිකභාවය: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "negotiation",
        "reading": "නෙගෝෂියේෂන්",
        "meaning": "සාකච්ඡා",
        "example": "Although challenges remain, we can find a practical approach.",
        "exampleReading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "translation": "ජාත්‍යන්තර සහයෝගීතාව සහ රාජ්‍යතාන්ත්‍රිකභාවය: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "delegation",
        "reading": "ඩෙලිගේෂන්",
        "meaning": "නියෝජිත පිරිස",
        "example": "A careful decision should be based on the available evidence.",
        "exampleReading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "translation": "ජාත්‍යන්තර සහයෝගීතාව සහ රාජ්‍යතාන්ත්‍රිකභාවය: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "interest",
        "reading": "ඉන්ටරෙස්ට්",
        "meaning": "අභිලාෂය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "ජාත්‍යන්තර සහයෝගීතාව සහ රාජ්‍යතාන්ත්‍රිකභාවය: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "position",
        "reading": "ස්ටෑන්ස්",
        "meaning": "ස්ථාවරය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "ජාත්‍යන්තර සහයෝගීතාව සහ රාජ්‍යතාන්ත්‍රිකභාවය: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "alliance",
        "reading": "අලයනස්",
        "meaning": "සන්ධානය",
        "example": "Although challenges remain, we can find a practical approach.",
        "exampleReading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "translation": "ජාත්‍යන්තර සහයෝගීතාව සහ රාජ්‍යතාන්ත්‍රිකභාවය: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "compromise",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "සම්මුතිය",
        "example": "A careful decision should be based on the available evidence.",
        "exampleReading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "translation": "ජාත්‍යන්තර සහයෝගීතාව සහ රාජ්‍යතාන්ත්‍රිකභාවය: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      }
    ],
    "grammarTitle": "Diplomatic language and cautious proposals",
    "grammar": "Diplomatic language and cautious proposals: We propose a shared framework that respects the interests of all parties. මෙම රටාව සන්දර්භයට ගැළපෙන ලෙස භාවිතා කරමින් අදහස් පැහැදිලිව, නිවැරදිව සහ ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "We propose a shared framework that respects the interests of all parties.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "ජාත්‍යන්තර සහයෝගීතාව සහ රාජ්‍යතාන්ත්‍රිකභාවය"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "ජාත්‍යන්තර සහයෝගීතාව සහ රාජ්‍යතාන්ත්‍රිකභාවය: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "ජාත්‍යන්තර සහයෝගීතාව සහ රාජ්‍යතාන්ත්‍රිකභාවය: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "Although challenges remain, we can find a practical approach.",
        "reading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "meaning": "ජාත්‍යන්තර සහයෝගීතාව සහ රාජ්‍යතාන්ත්‍රිකභාවය: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "A careful decision should be based on the available evidence.",
        "reading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "meaning": "ජාත්‍යන්තර සහයෝගීතාව සහ රාජ්‍යතාන්ත්‍රිකභාවය: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "How would you describe the main challenge?",
        "reading": "හවු වුඩ් යූ ඩිස්ක්‍රයිබ් දි මේන් චැලෙන්ජ්?",
        "meaning": "ජාත්‍යන්තර සහයෝගීතාව සහ රාජ්‍යතාන්ත්‍රිකභාවය පිළිබඳ සංවාදයේ 1 වන ප්‍රතිචාරය."
      },
      {
        "text": "I would suggest checking the facts first.",
        "reading": "අයි වුඩ් සජෙස්ට් චෙකින් දි ෆැක්ට්ස් ෆර්ස්ට්.",
        "meaning": "ජාත්‍යන්තර සහයෝගීතාව සහ රාජ්‍යතාන්ත්‍රිකභාවය පිළිබඳ සංවාදයේ 2 වන ප්‍රතිචාරය."
      },
      {
        "text": "That makes sense, but we should consider the consequences too.",
        "reading": "දැට් මේක්ස් සෙන්ස්, බට් වී ෂුඩ් කන්සිඩර් දි කොන්සික්වෙන්සිස් ටූ.",
        "meaning": "ජාත්‍යන්තර සහයෝගීතාව සහ රාජ්‍යතාන්ත්‍රිකභාවය පිළිබඳ සංවාදයේ 3 වන ප්‍රතිචාරය."
      },
      {
        "text": "I agree. Let us decide on the next steps.",
        "reading": "අයි අග්‍රී. ලෙට් අස් ඩිසයිඩ් ඔන් දි නෙක්ස්ට් ස්ටෙප්ස්.",
        "meaning": "ජාත්‍යන්තර සහයෝගීතාව සහ රාජ්‍යතාන්ත්‍රිකභාවය පිළිබඳ සංවාදයේ 4 වන ප්‍රතිචාරය."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct Sinhala meaning.",
      "audio": "We propose a shared framework that respects the interests of all parties.",
      "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
      "options": [
        "ජාත්‍යන්තර සහයෝගීතාව සහ රාජ්‍යතාන්ත්‍රිකභාවය සම්බන්ධයෙන් සියලු පාර්ශ්වවල අවශ්‍යතා සලකන පොදු රාමුවක් යෝජනා කරමු.",
        "The weather is pleasant today.",
        "I bought bread at the shop."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "ජාත්‍යන්තර සහයෝගීතාව සහ රාජ්‍යතාන්ත්‍රිකභාවය: නිවැරදි ප්‍රකාශය තෝරන්න.",
        "options": [
          "We propose a shared framework that respects the interests of all parties.",
          "The weather is pleasant today.",
          "I bought bread at the shop."
        ],
        "answer": 0,
        "explanation": "මෙම වාක්‍යය ජාත්‍යන්තර සහයෝගීතාව සහ රාජ්‍යතාන්ත්‍රිකභාවය මාතෘකාවට ගැළපේ."
      },
      {
        "prompt": "Which phrase introduces a careful recommendation?",
        "options": [
          "I would suggest that we review the evidence.",
          "The blue quickly window.",
          "Yesterday at seven because."
        ],
        "answer": 0,
        "explanation": "“I would suggest…” යනු ආචාරශීලී නිර්දේශයක් ඉදිරිපත් කරන රටාවකි."
      },
      {
        "prompt": "සංකීර්ණ සාකච්ඡාවකදී වඩාත් සුදුසු ක්‍රියාව කුමක්ද?",
        "options": [
          "සාධක පරීක්ෂා කර විකල්ප සසඳා බැලීම.",
          "අනෙක් අදහස් නොසලකා හැරීම.",
          "සාකච්ඡාවට අදාළ නොවන කරුණු පැවසීම."
        ],
        "answer": 0,
        "explanation": "B2 මට්ටමේදී සාධක මත පදනම්ව විකල්ප ඇගයීම වැදගත්ය."
      },
      {
        "prompt": "Choose the best sentence for a balanced conclusion.",
        "options": [
          "On the basis of the evidence, this option seems most reasonable.",
          "I never read anything.",
          "Because table quickly."
        ],
        "answer": 0,
        "explanation": "මෙම වාක්‍යය සාධක මත පදනම් වූ සමබර නිගමනයක් දක්වයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l42",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 42 · අර්බුද සන්නිවේදනය සහ ඔරොත්තු දීමේ හැකියාව",
    "objective": "අර්බුදයකදී පැහැදිලි තොරතුරු ලබාදී අවිනිශ්චිතතාව නිවැරදිව දක්වන්න.",
    "vocabulary": [
      {
        "word": "cooperation",
        "reading": "කොඔපරේෂන්",
        "meaning": "අර්බුදය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "අර්බුද සන්නිවේදනය සහ ඔරොත්තු දීමේ හැකියාව: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "agreement",
        "reading": "අග්‍රීමන්ට්",
        "meaning": "ප්‍රකෘතිමත් වීම",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "අර්බුද සන්නිවේදනය සහ ඔරොත්තු දීමේ හැකියාව: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "negotiation",
        "reading": "නෙගෝෂියේෂන්",
        "meaning": "ඔරොත්තු දීමේ හැකියාව",
        "example": "Although challenges remain, we can find a practical approach.",
        "exampleReading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "translation": "අර්බුද සන්නිවේදනය සහ ඔරොත්තු දීමේ හැකියාව: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "delegation",
        "reading": "ඩෙලිගේෂන්",
        "meaning": "අනතුරු ඇඟවීම",
        "example": "A careful decision should be based on the available evidence.",
        "exampleReading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "translation": "අර්බුද සන්නිවේදනය සහ ඔරොත්තු දීමේ හැකියාව: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "interest",
        "reading": "ඉන්ටරෙස්ට්",
        "meaning": "සැලැස්ම",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "අර්බුද සන්නිවේදනය සහ ඔරොත්තු දීමේ හැකියාව: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "position",
        "reading": "ස්ටෑන්ස්",
        "meaning": "බාධාව",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "අර්බුද සන්නිවේදනය සහ ඔරොත්තු දීමේ හැකියාව: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "alliance",
        "reading": "අලයනස්",
        "meaning": "ඇගයීම",
        "example": "Although challenges remain, we can find a practical approach.",
        "exampleReading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "translation": "අර්බුද සන්නිවේදනය සහ ඔරොත්තු දීමේ හැකියාව: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "compromise",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "දැනුම්දීම",
        "example": "A careful decision should be based on the available evidence.",
        "exampleReading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "translation": "අර්බුද සන්නිවේදනය සහ ඔරොත්තු දීමේ හැකියාව: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      }
    ],
    "grammarTitle": "Clear sequencing and conditional updates",
    "grammar": "Clear sequencing and conditional updates: As soon as we receive verified information, we will inform all employees. මෙම රටාව සන්දර්භයට ගැළපෙන ලෙස භාවිතා කරමින් අදහස් පැහැදිලිව, නිවැරදිව සහ ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "As soon as we receive verified information, we will inform all employees.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "අර්බුද සන්නිවේදනය සහ ඔරොත්තු දීමේ හැකියාව"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "අර්බුද සන්නිවේදනය සහ ඔරොත්තු දීමේ හැකියාව: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "අර්බුද සන්නිවේදනය සහ ඔරොත්තු දීමේ හැකියාව: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "Although challenges remain, we can find a practical approach.",
        "reading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "meaning": "අර්බුද සන්නිවේදනය සහ ඔරොත්තු දීමේ හැකියාව: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "A careful decision should be based on the available evidence.",
        "reading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "meaning": "අර්බුද සන්නිවේදනය සහ ඔරොත්තු දීමේ හැකියාව: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "How would you describe the main challenge?",
        "reading": "හවු වුඩ් යූ ඩිස්ක්‍රයිබ් දි මේන් චැලෙන්ජ්?",
        "meaning": "අර්බුද සන්නිවේදනය සහ ඔරොත්තු දීමේ හැකියාව පිළිබඳ සංවාදයේ 1 වන ප්‍රතිචාරය."
      },
      {
        "text": "I would suggest checking the facts first.",
        "reading": "අයි වුඩ් සජෙස්ට් චෙකින් දි ෆැක්ට්ස් ෆර්ස්ට්.",
        "meaning": "අර්බුද සන්නිවේදනය සහ ඔරොත්තු දීමේ හැකියාව පිළිබඳ සංවාදයේ 2 වන ප්‍රතිචාරය."
      },
      {
        "text": "That makes sense, but we should consider the consequences too.",
        "reading": "දැට් මේක්ස් සෙන්ස්, බට් වී ෂුඩ් කන්සිඩර් දි කොන්සික්වෙන්සිස් ටූ.",
        "meaning": "අර්බුද සන්නිවේදනය සහ ඔරොත්තු දීමේ හැකියාව පිළිබඳ සංවාදයේ 3 වන ප්‍රතිචාරය."
      },
      {
        "text": "I agree. Let us decide on the next steps.",
        "reading": "අයි අග්‍රී. ලෙට් අස් ඩිසයිඩ් ඔන් දි නෙක්ස්ට් ස්ටෙප්ස්.",
        "meaning": "අර්බුද සන්නිවේදනය සහ ඔරොත්තු දීමේ හැකියාව පිළිබඳ සංවාදයේ 4 වන ප්‍රතිචාරය."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct Sinhala meaning.",
      "audio": "As soon as we receive verified information, we will inform all employees.",
      "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
      "options": [
        "අර්බුද සන්නිවේදනය සහ ඔරොත්තු දීමේ හැකියාව සම්බන්ධයෙන් සියලු පාර්ශ්වවල අවශ්‍යතා සලකන පොදු රාමුවක් යෝජනා කරමු.",
        "The weather is pleasant today.",
        "I bought bread at the shop."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "අර්බුද සන්නිවේදනය සහ ඔරොත්තු දීමේ හැකියාව: නිවැරදි ප්‍රකාශය තෝරන්න.",
        "options": [
          "As soon as we receive verified information, we will inform all employees.",
          "The weather is pleasant today.",
          "I bought bread at the shop."
        ],
        "answer": 0,
        "explanation": "මෙම වාක්‍යය අර්බුද සන්නිවේදනය සහ ඔරොත්තු දීමේ හැකියාව මාතෘකාවට ගැළපේ."
      },
      {
        "prompt": "Which phrase introduces a careful recommendation?",
        "options": [
          "I would suggest that we review the evidence.",
          "The blue quickly window.",
          "Yesterday at seven because."
        ],
        "answer": 0,
        "explanation": "“I would suggest…” යනු ආචාරශීලී නිර්දේශයක් ඉදිරිපත් කරන රටාවකි."
      },
      {
        "prompt": "සංකීර්ණ සාකච්ඡාවකදී වඩාත් සුදුසු ක්‍රියාව කුමක්ද?",
        "options": [
          "සාධක පරීක්ෂා කර විකල්ප සසඳා බැලීම.",
          "අනෙක් අදහස් නොසලකා හැරීම.",
          "සාකච්ඡාවට අදාළ නොවන කරුණු පැවසීම."
        ],
        "answer": 0,
        "explanation": "B2 මට්ටමේදී සාධක මත පදනම්ව විකල්ප ඇගයීම වැදගත්ය."
      },
      {
        "prompt": "Choose the best sentence for a balanced conclusion.",
        "options": [
          "On the basis of the evidence, this option seems most reasonable.",
          "I never read anything.",
          "Because table quickly."
        ],
        "answer": 0,
        "explanation": "මෙම වාක්‍යය සාධක මත පදනම් වූ සමබර නිගමනයක් දක්වයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l43",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 43 · උසස් සාකච්ඡා උපායමාර්ග",
    "objective": "විකල්ප සසඳා අන්‍යෝන්‍ය ප්‍රතිලාභ සහිත එකඟතාවක් සකස් කරන්න.",
    "vocabulary": [
      {
        "word": "cooperation",
        "reading": "කොඔපරේෂන්",
        "meaning": "සහනයක් දීම",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "උසස් සාකච්ඡා උපායමාර්ග: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "agreement",
        "reading": "අග්‍රීමන්ට්",
        "meaning": "සාකච්ඡා ස්ථාවරය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "උසස් සාකච්ඡා උපායමාර්ග: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "negotiation",
        "reading": "නෙගෝෂියේෂන්",
        "meaning": "කොන්දේසිය",
        "example": "Although challenges remain, we can find a practical approach.",
        "exampleReading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "translation": "උසස් සාකච්ඡා උපායමාර්ග: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "delegation",
        "reading": "ඩෙලිගේෂන්",
        "meaning": "ඉල්ලුම / යෝජනාව",
        "example": "A careful decision should be based on the available evidence.",
        "exampleReading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "translation": "උසස් සාකච්ඡා උපායමාර්ග: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "interest",
        "reading": "ඉන්ටරෙස්ට්",
        "meaning": "ප්‍රති යෝජනාව",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "උසස් සාකච්ඡා උපායමාර්ග: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "position",
        "reading": "ස්ටෑන්ස්",
        "meaning": "දෙපාර්ශ්වයටම",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "උසස් සාකච්ඡා උපායමාර්ග: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "alliance",
        "reading": "අලයනස්",
        "meaning": "නම්‍යශීලීභාවය",
        "example": "Although challenges remain, we can find a practical approach.",
        "exampleReading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "translation": "උසස් සාකච්ඡා උපායමාර්ග: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "compromise",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "ප්‍රතිඵලය",
        "example": "A careful decision should be based on the available evidence.",
        "exampleReading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "translation": "උසස් සාකච්ඡා උපායමාර්ග: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      }
    ],
    "grammarTitle": "Concessive clauses and bargaining language",
    "grammar": "Concessive clauses and bargaining language: If we make a concession in this area, we expect flexibility in another. මෙම රටාව සන්දර්භයට ගැළපෙන ලෙස භාවිතා කරමින් අදහස් පැහැදිලිව, නිවැරදිව සහ ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "If we make a concession in this area, we expect flexibility in another.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "උසස් සාකච්ඡා උපායමාර්ග"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "උසස් සාකච්ඡා උපායමාර්ග: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "උසස් සාකච්ඡා උපායමාර්ග: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "Although challenges remain, we can find a practical approach.",
        "reading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "meaning": "උසස් සාකච්ඡා උපායමාර්ග: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "A careful decision should be based on the available evidence.",
        "reading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "meaning": "උසස් සාකච්ඡා උපායමාර්ග: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "How would you describe the main challenge?",
        "reading": "හවු වුඩ් යූ ඩිස්ක්‍රයිබ් දි මේන් චැලෙන්ජ්?",
        "meaning": "උසස් සාකච්ඡා උපායමාර්ග පිළිබඳ සංවාදයේ 1 වන ප්‍රතිචාරය."
      },
      {
        "text": "I would suggest checking the facts first.",
        "reading": "අයි වුඩ් සජෙස්ට් චෙකින් දි ෆැක්ට්ස් ෆර්ස්ට්.",
        "meaning": "උසස් සාකච්ඡා උපායමාර්ග පිළිබඳ සංවාදයේ 2 වන ප්‍රතිචාරය."
      },
      {
        "text": "That makes sense, but we should consider the consequences too.",
        "reading": "දැට් මේක්ස් සෙන්ස්, බට් වී ෂුඩ් කන්සිඩර් දි කොන්සික්වෙන්සිස් ටූ.",
        "meaning": "උසස් සාකච්ඡා උපායමාර්ග පිළිබඳ සංවාදයේ 3 වන ප්‍රතිචාරය."
      },
      {
        "text": "I agree. Let us decide on the next steps.",
        "reading": "අයි අග්‍රී. ලෙට් අස් ඩිසයිඩ් ඔන් දි නෙක්ස්ට් ස්ටෙප්ස්.",
        "meaning": "උසස් සාකච්ඡා උපායමාර්ග පිළිබඳ සංවාදයේ 4 වන ප්‍රතිචාරය."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct Sinhala meaning.",
      "audio": "If we make a concession in this area, we expect flexibility in another.",
      "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
      "options": [
        "උසස් සාකච්ඡා උපායමාර්ග සම්බන්ධයෙන් සියලු පාර්ශ්වවල අවශ්‍යතා සලකන පොදු රාමුවක් යෝජනා කරමු.",
        "The weather is pleasant today.",
        "I bought bread at the shop."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "උසස් සාකච්ඡා උපායමාර්ග: නිවැරදි ප්‍රකාශය තෝරන්න.",
        "options": [
          "If we make a concession in this area, we expect flexibility in another.",
          "The weather is pleasant today.",
          "I bought bread at the shop."
        ],
        "answer": 0,
        "explanation": "මෙම වාක්‍යය උසස් සාකච්ඡා උපායමාර්ග මාතෘකාවට ගැළපේ."
      },
      {
        "prompt": "Which phrase introduces a careful recommendation?",
        "options": [
          "I would suggest that we review the evidence.",
          "The blue quickly window.",
          "Yesterday at seven because."
        ],
        "answer": 0,
        "explanation": "“I would suggest…” යනු ආචාරශීලී නිර්දේශයක් ඉදිරිපත් කරන රටාවකි."
      },
      {
        "prompt": "සංකීර්ණ සාකච්ඡාවකදී වඩාත් සුදුසු ක්‍රියාව කුමක්ද?",
        "options": [
          "සාධක පරීක්ෂා කර විකල්ප සසඳා බැලීම.",
          "අනෙක් අදහස් නොසලකා හැරීම.",
          "සාකච්ඡාවට අදාළ නොවන කරුණු පැවසීම."
        ],
        "answer": 0,
        "explanation": "B2 මට්ටමේදී සාධක මත පදනම්ව විකල්ප ඇගයීම වැදගත්ය."
      },
      {
        "prompt": "Choose the best sentence for a balanced conclusion.",
        "options": [
          "On the basis of the evidence, this option seems most reasonable.",
          "I never read anything.",
          "Because table quickly."
        ],
        "answer": 0,
        "explanation": "මෙම වාක්‍යය සාධක මත පදනම් වූ සමබර නිගමනයක් දක්වයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l44",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 44 · සාහිත්‍යය සහ විවේචනාත්මක අර්ථකථනය",
    "objective": "කෘතියක තේමාව, කථන දෘෂ්ටිකෝණය සහ සංකේත විග්‍රහ කරන්න.",
    "vocabulary": [
      {
        "word": "cooperation",
        "reading": "කොඔපරේෂන්",
        "meaning": "සාහිත්‍යය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "සාහිත්‍යය සහ විවේචනාත්මක අර්ථකථනය: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "agreement",
        "reading": "අග්‍රීමන්ට්",
        "meaning": "මූලික තේමාව",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "සාහිත්‍යය සහ විවේචනාත්මක අර්ථකථනය: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "negotiation",
        "reading": "නෙගෝෂියේෂන්",
        "meaning": "සංකේතය",
        "example": "Although challenges remain, we can find a practical approach.",
        "exampleReading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "translation": "සාහිත්‍යය සහ විවේචනාත්මක අර්ථකථනය: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "delegation",
        "reading": "ඩෙලිගේෂන්",
        "meaning": "කථකයා",
        "example": "A careful decision should be based on the available evidence.",
        "exampleReading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "translation": "සාහිත්‍යය සහ විවේචනාත්මක අර්ථකථනය: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "interest",
        "reading": "ඉන්ටරෙස්ට්",
        "meaning": "අර්ථකථනය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "සාහිත්‍යය සහ විවේචනාත්මක අර්ථකථනය: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "position",
        "reading": "ස්ටෑන්ස්",
        "meaning": "රූපකය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "සාහිත්‍යය සහ විවේචනාත්මක අර්ථකථනය: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "alliance",
        "reading": "අලයනස්",
        "meaning": "සන්දර්භය",
        "example": "Although challenges remain, we can find a practical approach.",
        "exampleReading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "translation": "සාහිත්‍යය සහ විවේචනාත්මක අර්ථකථනය: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "compromise",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "දෘෂ්ටිකෝණය",
        "example": "A careful decision should be based on the available evidence.",
        "exampleReading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "translation": "සාහිත්‍යය සහ විවේචනාත්මක අර්ථකථනය: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      }
    ],
    "grammarTitle": "Interpretive and evidential language",
    "grammar": "Interpretive and evidential language: This motif can be interpreted as a symbol of social change. මෙම රටාව සන්දර්භයට ගැළපෙන ලෙස භාවිතා කරමින් අදහස් පැහැදිලිව, නිවැරදිව සහ ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "This motif can be interpreted as a symbol of social change.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "සාහිත්‍යය සහ විවේචනාත්මක අර්ථකථනය"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "සාහිත්‍යය සහ විවේචනාත්මක අර්ථකථනය: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "සාහිත්‍යය සහ විවේචනාත්මක අර්ථකථනය: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "Although challenges remain, we can find a practical approach.",
        "reading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "meaning": "සාහිත්‍යය සහ විවේචනාත්මක අර්ථකථනය: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "A careful decision should be based on the available evidence.",
        "reading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "meaning": "සාහිත්‍යය සහ විවේචනාත්මක අර්ථකථනය: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "How would you describe the main challenge?",
        "reading": "හවු වුඩ් යූ ඩිස්ක්‍රයිබ් දි මේන් චැලෙන්ජ්?",
        "meaning": "සාහිත්‍යය සහ විවේචනාත්මක අර්ථකථනය පිළිබඳ සංවාදයේ 1 වන ප්‍රතිචාරය."
      },
      {
        "text": "I would suggest checking the facts first.",
        "reading": "අයි වුඩ් සජෙස්ට් චෙකින් දි ෆැක්ට්ස් ෆර්ස්ට්.",
        "meaning": "සාහිත්‍යය සහ විවේචනාත්මක අර්ථකථනය පිළිබඳ සංවාදයේ 2 වන ප්‍රතිචාරය."
      },
      {
        "text": "That makes sense, but we should consider the consequences too.",
        "reading": "දැට් මේක්ස් සෙන්ස්, බට් වී ෂුඩ් කන්සිඩර් දි කොන්සික්වෙන්සිස් ටූ.",
        "meaning": "සාහිත්‍යය සහ විවේචනාත්මක අර්ථකථනය පිළිබඳ සංවාදයේ 3 වන ප්‍රතිචාරය."
      },
      {
        "text": "I agree. Let us decide on the next steps.",
        "reading": "අයි අග්‍රී. ලෙට් අස් ඩිසයිඩ් ඔන් දි නෙක්ස්ට් ස්ටෙප්ස්.",
        "meaning": "සාහිත්‍යය සහ විවේචනාත්මක අර්ථකථනය පිළිබඳ සංවාදයේ 4 වන ප්‍රතිචාරය."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct Sinhala meaning.",
      "audio": "This motif can be interpreted as a symbol of social change.",
      "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
      "options": [
        "සාහිත්‍යය සහ විවේචනාත්මක අර්ථකථනය සම්බන්ධයෙන් සියලු පාර්ශ්වවල අවශ්‍යතා සලකන පොදු රාමුවක් යෝජනා කරමු.",
        "The weather is pleasant today.",
        "I bought bread at the shop."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "සාහිත්‍යය සහ විවේචනාත්මක අර්ථකථනය: නිවැරදි ප්‍රකාශය තෝරන්න.",
        "options": [
          "This motif can be interpreted as a symbol of social change.",
          "The weather is pleasant today.",
          "I bought bread at the shop."
        ],
        "answer": 0,
        "explanation": "මෙම වාක්‍යය සාහිත්‍යය සහ විවේචනාත්මක අර්ථකථනය මාතෘකාවට ගැළපේ."
      },
      {
        "prompt": "Which phrase introduces a careful recommendation?",
        "options": [
          "I would suggest that we review the evidence.",
          "The blue quickly window.",
          "Yesterday at seven because."
        ],
        "answer": 0,
        "explanation": "“I would suggest…” යනු ආචාරශීලී නිර්දේශයක් ඉදිරිපත් කරන රටාවකි."
      },
      {
        "prompt": "සංකීර්ණ සාකච්ඡාවකදී වඩාත් සුදුසු ක්‍රියාව කුමක්ද?",
        "options": [
          "සාධක පරීක්ෂා කර විකල්ප සසඳා බැලීම.",
          "අනෙක් අදහස් නොසලකා හැරීම.",
          "සාකච්ඡාවට අදාළ නොවන කරුණු පැවසීම."
        ],
        "answer": 0,
        "explanation": "B2 මට්ටමේදී සාධක මත පදනම්ව විකල්ප ඇගයීම වැදගත්ය."
      },
      {
        "prompt": "Choose the best sentence for a balanced conclusion.",
        "options": [
          "On the basis of the evidence, this option seems most reasonable.",
          "I never read anything.",
          "Because table quickly."
        ],
        "answer": 0,
        "explanation": "මෙම වාක්‍යය සාධක මත පදනම් වූ සමබර නිගමනයක් දක්වයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l45",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 45 · වෘත්තීය ලිපි හුවමාරුව සහ වාර්තා",
    "objective": "විධිමත් ලිපි, විධායක සාරාංශ සහ වාර්තා පැහැදිලිව සකස් කරන්න.",
    "vocabulary": [
      {
        "word": "cooperation",
        "reading": "කොඔපරේෂන්",
        "meaning": "ඇමුණුම",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "වෘත්තීය ලිපි හුවමාරුව සහ වාර්තා: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "agreement",
        "reading": "අග්‍රීමන්ට්",
        "meaning": "සාරාංශය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "වෘත්තීය ලිපි හුවමාරුව සහ වාර්තා: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "negotiation",
        "reading": "නෙගෝෂියේෂන්",
        "meaning": "සොයාගැනීම",
        "example": "Although challenges remain, we can find a practical approach.",
        "exampleReading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "translation": "වෘත්තීය ලිපි හුවමාරුව සහ වාර්තා: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "delegation",
        "reading": "ඩෙලිගේෂන්",
        "meaning": "නිර්දේශය",
        "example": "A careful decision should be based on the available evidence.",
        "exampleReading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "translation": "වෘත්තීය ලිපි හුවමාරුව සහ වාර්තා: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "interest",
        "reading": "ඉන්ටරෙස්ට්",
        "meaning": "අතිරේකය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "වෘත්තීය ලිපි හුවමාරුව සහ වාර්තා: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "position",
        "reading": "ස්ටෑන්ස්",
        "meaning": "කාලසීමාව",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "වෘත්තීය ලිපි හුවමාරුව සහ වාර්තා: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "alliance",
        "reading": "අලයනස්",
        "meaning": "වාර්තා සටහන",
        "example": "Although challenges remain, we can find a practical approach.",
        "exampleReading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "translation": "වෘත්තීය ලිපි හුවමාරුව සහ වාර්තා: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "compromise",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "ඉල්ලීම",
        "example": "A careful decision should be based on the available evidence.",
        "exampleReading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "translation": "වෘත්තීය ලිපි හුවමාරුව සහ වාර්තා: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      }
    ],
    "grammarTitle": "Formal register and concise reporting",
    "grammar": "Formal register and concise reporting: Please find attached a summary of the findings and the recommended next steps. මෙම රටාව සන්දර්භයට ගැළපෙන ලෙස භාවිතා කරමින් අදහස් පැහැදිලිව, නිවැරදිව සහ ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "Please find attached a summary of the findings and the recommended next steps.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "වෘත්තීය ලිපි හුවමාරුව සහ වාර්තා"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "වෘත්තීය ලිපි හුවමාරුව සහ වාර්තා: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "වෘත්තීය ලිපි හුවමාරුව සහ වාර්තා: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "Although challenges remain, we can find a practical approach.",
        "reading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "meaning": "වෘත්තීය ලිපි හුවමාරුව සහ වාර්තා: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "A careful decision should be based on the available evidence.",
        "reading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "meaning": "වෘත්තීය ලිපි හුවමාරුව සහ වාර්තා: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "How would you describe the main challenge?",
        "reading": "හවු වුඩ් යූ ඩිස්ක්‍රයිබ් දි මේන් චැලෙන්ජ්?",
        "meaning": "වෘත්තීය ලිපි හුවමාරුව සහ වාර්තා පිළිබඳ සංවාදයේ 1 වන ප්‍රතිචාරය."
      },
      {
        "text": "I would suggest checking the facts first.",
        "reading": "අයි වුඩ් සජෙස්ට් චෙකින් දි ෆැක්ට්ස් ෆර්ස්ට්.",
        "meaning": "වෘත්තීය ලිපි හුවමාරුව සහ වාර්තා පිළිබඳ සංවාදයේ 2 වන ප්‍රතිචාරය."
      },
      {
        "text": "That makes sense, but we should consider the consequences too.",
        "reading": "දැට් මේක්ස් සෙන්ස්, බට් වී ෂුඩ් කන්සිඩර් දි කොන්සික්වෙන්සිස් ටූ.",
        "meaning": "වෘත්තීය ලිපි හුවමාරුව සහ වාර්තා පිළිබඳ සංවාදයේ 3 වන ප්‍රතිචාරය."
      },
      {
        "text": "I agree. Let us decide on the next steps.",
        "reading": "අයි අග්‍රී. ලෙට් අස් ඩිසයිඩ් ඔන් දි නෙක්ස්ට් ස්ටෙප්ස්.",
        "meaning": "වෘත්තීය ලිපි හුවමාරුව සහ වාර්තා පිළිබඳ සංවාදයේ 4 වන ප්‍රතිචාරය."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct Sinhala meaning.",
      "audio": "Please find attached a summary of the findings and the recommended next steps.",
      "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
      "options": [
        "වෘත්තීය ලිපි හුවමාරුව සහ වාර්තා සම්බන්ධයෙන් සියලු පාර්ශ්වවල අවශ්‍යතා සලකන පොදු රාමුවක් යෝජනා කරමු.",
        "The weather is pleasant today.",
        "I bought bread at the shop."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "වෘත්තීය ලිපි හුවමාරුව සහ වාර්තා: නිවැරදි ප්‍රකාශය තෝරන්න.",
        "options": [
          "Please find attached a summary of the findings and the recommended next steps.",
          "The weather is pleasant today.",
          "I bought bread at the shop."
        ],
        "answer": 0,
        "explanation": "මෙම වාක්‍යය වෘත්තීය ලිපි හුවමාරුව සහ වාර්තා මාතෘකාවට ගැළපේ."
      },
      {
        "prompt": "Which phrase introduces a careful recommendation?",
        "options": [
          "I would suggest that we review the evidence.",
          "The blue quickly window.",
          "Yesterday at seven because."
        ],
        "answer": 0,
        "explanation": "“I would suggest…” යනු ආචාරශීලී නිර්දේශයක් ඉදිරිපත් කරන රටාවකි."
      },
      {
        "prompt": "සංකීර්ණ සාකච්ඡාවකදී වඩාත් සුදුසු ක්‍රියාව කුමක්ද?",
        "options": [
          "සාධක පරීක්ෂා කර විකල්ප සසඳා බැලීම.",
          "අනෙක් අදහස් නොසලකා හැරීම.",
          "සාකච්ඡාවට අදාළ නොවන කරුණු පැවසීම."
        ],
        "answer": 0,
        "explanation": "B2 මට්ටමේදී සාධක මත පදනම්ව විකල්ප ඇගයීම වැදගත්ය."
      },
      {
        "prompt": "Choose the best sentence for a balanced conclusion.",
        "options": [
          "On the basis of the evidence, this option seems most reasonable.",
          "I never read anything.",
          "Because table quickly."
        ],
        "answer": 0,
        "explanation": "මෙම වාක්‍යය සාධක මත පදනම් වූ සමබර නිගමනයක් දක්වයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l46",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 46 · සමාජ අසමානතාව සහ ඇතුළත්කම",
    "objective": "සමාජ ප්‍රතිපත්ති සහ අවස්ථා සමානත්වය පිළිබඳ තර්කානුකූලව සාකච්ඡා කරන්න.",
    "vocabulary": [
      {
        "word": "cooperation",
        "reading": "කොඔපරේෂන්",
        "meaning": "අසමානතාව",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "සමාජ අසමානතාව සහ ඇතුළත්කම: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "inclusion",
        "reading": "ඉන්ක්ලූෂන්",
        "meaning": "සහභාගීත්වය / ඇතුළත්කම",
        "example": "Inclusion helps every member feel valued.",
        "exampleReading": "ඉන්ක්ලූෂන් හෙල්ප්ස් එව්රි මෙම්බර් ෆීල් වැලියුඩ්.",
        "translation": "ඇතුළත්කම සෑම සාමාජිකයෙකුටම තමන් වටිනා බව දැනීමට උපකාරී වේ."
      },
      {
        "word": "negotiation",
        "reading": "නෙගෝෂියේෂන්",
        "meaning": "ප්‍රවේශය",
        "example": "Although challenges remain, we can find a practical approach.",
        "exampleReading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "translation": "සමාජ අසමානතාව සහ ඇතුළත්කම: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "delegation",
        "reading": "ඩෙලිගේෂන්",
        "meaning": "සමානාත්මතාව",
        "example": "A careful decision should be based on the available evidence.",
        "exampleReading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "translation": "සමාජ අසමානතාව සහ ඇතුළත්කම: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "interest",
        "reading": "ඉන්ටරෙස්ට්",
        "meaning": "දරිද්‍රතාව",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "සමාජ අසමානතාව සහ ඇතුළත්කම: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "position",
        "reading": "ස්ටෑන්ස්",
        "meaning": "සහාය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "සමාජ අසමානතාව සහ ඇතුළත්කම: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "alliance",
        "reading": "අලයනස්",
        "meaning": "වෙනස්කොට සැලකීම",
        "example": "Although challenges remain, we can find a practical approach.",
        "exampleReading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "translation": "සමාජ අසමානතාව සහ ඇතුළත්කම: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "compromise",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "අවස්ථාව",
        "example": "A careful decision should be based on the available evidence.",
        "exampleReading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "translation": "සමාජ අසමානතාව සහ ඇතුළත්කම: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      }
    ],
    "grammarTitle": "Comparative structures and balanced claims",
    "grammar": "Comparative structures and balanced claims: Access to education should be equally available to all groups. මෙම රටාව සන්දර්භයට ගැළපෙන ලෙස භාවිතා කරමින් අදහස් පැහැදිලිව, නිවැරදිව සහ ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "Access to education should be equally available to all groups.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "සමාජ අසමානතාව සහ ඇතුළත්කම"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "සමාජ අසමානතාව සහ ඇතුළත්කම: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "සමාජ අසමානතාව සහ ඇතුළත්කම: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "Although challenges remain, we can find a practical approach.",
        "reading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "meaning": "සමාජ අසමානතාව සහ ඇතුළත්කම: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "A careful decision should be based on the available evidence.",
        "reading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "meaning": "සමාජ අසමානතාව සහ ඇතුළත්කම: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "How would you describe the main challenge?",
        "reading": "හවු වුඩ් යූ ඩිස්ක්‍රයිබ් දි මේන් චැලෙන්ජ්?",
        "meaning": "සමාජ අසමානතාව සහ ඇතුළත්කම පිළිබඳ සංවාදයේ 1 වන ප්‍රතිචාරය."
      },
      {
        "text": "I would suggest checking the facts first.",
        "reading": "අයි වුඩ් සජෙස්ට් චෙකින් දි ෆැක්ට්ස් ෆර්ස්ට්.",
        "meaning": "සමාජ අසමානතාව සහ ඇතුළත්කම පිළිබඳ සංවාදයේ 2 වන ප්‍රතිචාරය."
      },
      {
        "text": "That makes sense, but we should consider the consequences too.",
        "reading": "දැට් මේක්ස් සෙන්ස්, බට් වී ෂුඩ් කන්සිඩර් දි කොන්සික්වෙන්සිස් ටූ.",
        "meaning": "සමාජ අසමානතාව සහ ඇතුළත්කම පිළිබඳ සංවාදයේ 3 වන ප්‍රතිචාරය."
      },
      {
        "text": "I agree. Let us decide on the next steps.",
        "reading": "අයි අග්‍රී. ලෙට් අස් ඩිසයිඩ් ඔන් දි නෙක්ස්ට් ස්ටෙප්ස්.",
        "meaning": "සමාජ අසමානතාව සහ ඇතුළත්කම පිළිබඳ සංවාදයේ 4 වන ප්‍රතිචාරය."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct Sinhala meaning.",
      "audio": "Access to education should be equally available to all groups.",
      "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
      "options": [
        "සමාජ අසමානතාව සහ ඇතුළත්කම සම්බන්ධයෙන් සියලු පාර්ශ්වවල අවශ්‍යතා සලකන පොදු රාමුවක් යෝජනා කරමු.",
        "The weather is pleasant today.",
        "I bought bread at the shop."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "සමාජ අසමානතාව සහ ඇතුළත්කම: නිවැරදි ප්‍රකාශය තෝරන්න.",
        "options": [
          "Access to education should be equally available to all groups.",
          "The weather is pleasant today.",
          "I bought bread at the shop."
        ],
        "answer": 0,
        "explanation": "මෙම වාක්‍යය සමාජ අසමානතාව සහ ඇතුළත්කම මාතෘකාවට ගැළපේ."
      },
      {
        "prompt": "Which phrase introduces a careful recommendation?",
        "options": [
          "I would suggest that we review the evidence.",
          "The blue quickly window.",
          "Yesterday at seven because."
        ],
        "answer": 0,
        "explanation": "“I would suggest…” යනු ආචාරශීලී නිර්දේශයක් ඉදිරිපත් කරන රටාවකි."
      },
      {
        "prompt": "සංකීර්ණ සාකච්ඡාවකදී වඩාත් සුදුසු ක්‍රියාව කුමක්ද?",
        "options": [
          "සාධක පරීක්ෂා කර විකල්ප සසඳා බැලීම.",
          "අනෙක් අදහස් නොසලකා හැරීම.",
          "සාකච්ඡාවට අදාළ නොවන කරුණු පැවසීම."
        ],
        "answer": 0,
        "explanation": "B2 මට්ටමේදී සාධක මත පදනම්ව විකල්ප ඇගයීම වැදගත්ය."
      },
      {
        "prompt": "Choose the best sentence for a balanced conclusion.",
        "options": [
          "On the basis of the evidence, this option seems most reasonable.",
          "I never read anything.",
          "Because table quickly."
        ],
        "answer": 0,
        "explanation": "මෙම වාක්‍යය සාධක මත පදනම් වූ සමබර නිගමනයක් දක්වයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l47",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 47 · සංචාරක සංවර්ධනය සහ ප්‍රාදේශීය ප්‍රජාව",
    "objective": "සංචාරක කර්මාන්තයේ ආර්ථික වාසි සහ ප්‍රාදේශීය බලපෑම් සසඳන්න.",
    "vocabulary": [
      {
        "word": "cooperation",
        "reading": "කොඔපරේෂන්",
        "meaning": "සංචාරක කර්මාන්තය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "සංචාරක සංවර්ධනය සහ ප්‍රාදේශීය ප්‍රජාව: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "agreement",
        "reading": "අග්‍රීමන්ට්",
        "meaning": "උරුමය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "සංචාරක සංවර්ධනය සහ ප්‍රාදේශීය ප්‍රජාව: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "negotiation",
        "reading": "නෙගෝෂියේෂන්",
        "meaning": "අමුත්තා",
        "example": "Although challenges remain, we can find a practical approach.",
        "exampleReading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "translation": "සංචාරක සංවර්ධනය සහ ප්‍රාදේශීය ප්‍රජාව: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "delegation",
        "reading": "ඩෙලිගේෂන්",
        "meaning": "කාලසීමාව",
        "example": "A careful decision should be based on the available evidence.",
        "exampleReading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "translation": "සංචාරක සංවර්ධනය සහ ප්‍රාදේශීය ප්‍රජාව: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "interest",
        "reading": "ඉන්ටරෙස්ට්",
        "meaning": "ආදායම",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "සංචාරක සංවර්ධනය සහ ප්‍රාදේශීය ප්‍රජාව: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "position",
        "reading": "ස්ටෑන්ස්",
        "meaning": "ප්‍රජාව",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "සංචාරක සංවර්ධනය සහ ප්‍රාදේශීය ප්‍රජාව: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "alliance",
        "reading": "අලයනස්",
        "meaning": "සංරක්ෂණය",
        "example": "Although challenges remain, we can find a practical approach.",
        "exampleReading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "translation": "සංචාරක සංවර්ධනය සහ ප්‍රාදේශීය ප්‍රජාව: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "compromise",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "තිරසාරභාවය",
        "example": "A careful decision should be based on the available evidence.",
        "exampleReading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "translation": "සංචාරක සංවර්ධනය සහ ප්‍රාදේශීය ප්‍රජාව: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      }
    ],
    "grammarTitle": "Balancing benefits and drawbacks",
    "grammar": "Balancing benefits and drawbacks: Tourism generates income, but it must preserve local culture and nature. මෙම රටාව සන්දර්භයට ගැළපෙන ලෙස භාවිතා කරමින් අදහස් පැහැදිලිව, නිවැරදිව සහ ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "Tourism generates income, but it must preserve local culture and nature.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "සංචාරක සංවර්ධනය සහ ප්‍රාදේශීය ප්‍රජාව"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "සංචාරක සංවර්ධනය සහ ප්‍රාදේශීය ප්‍රජාව: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "සංචාරක සංවර්ධනය සහ ප්‍රාදේශීය ප්‍රජාව: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "Although challenges remain, we can find a practical approach.",
        "reading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "meaning": "සංචාරක සංවර්ධනය සහ ප්‍රාදේශීය ප්‍රජාව: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "A careful decision should be based on the available evidence.",
        "reading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "meaning": "සංචාරක සංවර්ධනය සහ ප්‍රාදේශීය ප්‍රජාව: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "How would you describe the main challenge?",
        "reading": "හවු වුඩ් යූ ඩිස්ක්‍රයිබ් දි මේන් චැලෙන්ජ්?",
        "meaning": "සංචාරක සංවර්ධනය සහ ප්‍රාදේශීය ප්‍රජාව පිළිබඳ සංවාදයේ 1 වන ප්‍රතිචාරය."
      },
      {
        "text": "I would suggest checking the facts first.",
        "reading": "අයි වුඩ් සජෙස්ට් චෙකින් දි ෆැක්ට්ස් ෆර්ස්ට්.",
        "meaning": "සංචාරක සංවර්ධනය සහ ප්‍රාදේශීය ප්‍රජාව පිළිබඳ සංවාදයේ 2 වන ප්‍රතිචාරය."
      },
      {
        "text": "That makes sense, but we should consider the consequences too.",
        "reading": "දැට් මේක්ස් සෙන්ස්, බට් වී ෂුඩ් කන්සිඩර් දි කොන්සික්වෙන්සිස් ටූ.",
        "meaning": "සංචාරක සංවර්ධනය සහ ප්‍රාදේශීය ප්‍රජාව පිළිබඳ සංවාදයේ 3 වන ප්‍රතිචාරය."
      },
      {
        "text": "I agree. Let us decide on the next steps.",
        "reading": "අයි අග්‍රී. ලෙට් අස් ඩිසයිඩ් ඔන් දි නෙක්ස්ට් ස්ටෙප්ස්.",
        "meaning": "සංචාරක සංවර්ධනය සහ ප්‍රාදේශීය ප්‍රජාව පිළිබඳ සංවාදයේ 4 වන ප්‍රතිචාරය."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct Sinhala meaning.",
      "audio": "Tourism generates income, but it must preserve local culture and nature.",
      "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
      "options": [
        "සංචාරක සංවර්ධනය සහ ප්‍රාදේශීය ප්‍රජාව සම්බන්ධයෙන් සියලු පාර්ශ්වවල අවශ්‍යතා සලකන පොදු රාමුවක් යෝජනා කරමු.",
        "The weather is pleasant today.",
        "I bought bread at the shop."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "සංචාරක සංවර්ධනය සහ ප්‍රාදේශීය ප්‍රජාව: නිවැරදි ප්‍රකාශය තෝරන්න.",
        "options": [
          "Tourism generates income, but it must preserve local culture and nature.",
          "The weather is pleasant today.",
          "I bought bread at the shop."
        ],
        "answer": 0,
        "explanation": "මෙම වාක්‍යය සංචාරක සංවර්ධනය සහ ප්‍රාදේශීය ප්‍රජාව මාතෘකාවට ගැළපේ."
      },
      {
        "prompt": "Which phrase introduces a careful recommendation?",
        "options": [
          "I would suggest that we review the evidence.",
          "The blue quickly window.",
          "Yesterday at seven because."
        ],
        "answer": 0,
        "explanation": "“I would suggest…” යනු ආචාරශීලී නිර්දේශයක් ඉදිරිපත් කරන රටාවකි."
      },
      {
        "prompt": "සංකීර්ණ සාකච්ඡාවකදී වඩාත් සුදුසු ක්‍රියාව කුමක්ද?",
        "options": [
          "සාධක පරීක්ෂා කර විකල්ප සසඳා බැලීම.",
          "අනෙක් අදහස් නොසලකා හැරීම.",
          "සාකච්ඡාවට අදාළ නොවන කරුණු පැවසීම."
        ],
        "answer": 0,
        "explanation": "B2 මට්ටමේදී සාධක මත පදනම්ව විකල්ප ඇගයීම වැදගත්ය."
      },
      {
        "prompt": "Choose the best sentence for a balanced conclusion.",
        "options": [
          "On the basis of the evidence, this option seems most reasonable.",
          "I never read anything.",
          "Because table quickly."
        ],
        "answer": 0,
        "explanation": "මෙම වාක්‍යය සාධක මත පදනම් වූ සමබර නිගමනයක් දක්වයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l48",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 48 · නවෝත්පාදනය සහ ව්‍යවසායකත්වය",
    "objective": "ව්‍යාපාර අදහසක්, වෙළඳපොළ අවශ්‍යතාව සහ අවදානම ඉදිරිපත් කරන්න.",
    "vocabulary": [
      {
        "word": "cooperation",
        "reading": "කොඔපරේෂන්",
        "meaning": "ව්‍යවසායකත්වය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "නවෝත්පාදනය සහ ව්‍යවසායකත්වය: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "innovation",
        "reading": "ඉනොවේෂන්",
        "meaning": "නවෝත්පාදනය",
        "example": "This innovation can reduce energy use.",
        "exampleReading": "දිස් ඉනොවේෂන් කැන් රිඩියූස් එනර්ජි යූස්.",
        "translation": "මෙම නවෝත්පාදනය බලශක්ති පරිභෝජනය අඩු කළ හැකියි."
      },
      {
        "word": "negotiation",
        "reading": "නෙගෝෂියේෂන්",
        "meaning": "ආයෝජනය",
        "example": "Although challenges remain, we can find a practical approach.",
        "exampleReading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "translation": "නවෝත්පාදනය සහ ව්‍යවසායකත්වය: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "delegation",
        "reading": "ඩෙලිගේෂන්",
        "meaning": "වෙළඳපොළ",
        "example": "A careful decision should be based on the available evidence.",
        "exampleReading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "translation": "නවෝත්පාදනය සහ ව්‍යවසායකත්වය: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "interest",
        "reading": "ඉන්ටරෙස්ට්",
        "meaning": "ආරම්භ කිරීම",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "නවෝත්පාදනය සහ ව්‍යවසායකත්වය: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "position",
        "reading": "ස්ටෑන්ස්",
        "meaning": "තරඟය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "නවෝත්පාදනය සහ ව්‍යවසායකත්වය: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "alliance",
        "reading": "අලයනස්",
        "meaning": "ව්‍යාපාර ආකෘතිය",
        "example": "Although challenges remain, we can find a practical approach.",
        "exampleReading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "translation": "නවෝත්පාදනය සහ ව්‍යවසායකත්වය: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "compromise",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "වර්ධනය",
        "example": "A careful decision should be based on the available evidence.",
        "exampleReading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "translation": "නවෝත්පාදනය සහ ව්‍යවසායකත්වය: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      }
    ],
    "grammarTitle": "Future forms and projected outcomes",
    "grammar": "Future forms and projected outcomes: If the pilot project succeeds, we will expand the service into new markets. මෙම රටාව සන්දර්භයට ගැළපෙන ලෙස භාවිතා කරමින් අදහස් පැහැදිලිව, නිවැරදිව සහ ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "If the pilot project succeeds, we will expand the service into new markets.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "නවෝත්පාදනය සහ ව්‍යවසායකත්වය"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "නවෝත්පාදනය සහ ව්‍යවසායකත්වය: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "නවෝත්පාදනය සහ ව්‍යවසායකත්වය: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "Although challenges remain, we can find a practical approach.",
        "reading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "meaning": "නවෝත්පාදනය සහ ව්‍යවසායකත්වය: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "A careful decision should be based on the available evidence.",
        "reading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "meaning": "නවෝත්පාදනය සහ ව්‍යවසායකත්වය: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "How would you describe the main challenge?",
        "reading": "හවු වුඩ් යූ ඩිස්ක්‍රයිබ් දි මේන් චැලෙන්ජ්?",
        "meaning": "නවෝත්පාදනය සහ ව්‍යවසායකත්වය පිළිබඳ සංවාදයේ 1 වන ප්‍රතිචාරය."
      },
      {
        "text": "I would suggest checking the facts first.",
        "reading": "අයි වුඩ් සජෙස්ට් චෙකින් දි ෆැක්ට්ස් ෆර්ස්ට්.",
        "meaning": "නවෝත්පාදනය සහ ව්‍යවසායකත්වය පිළිබඳ සංවාදයේ 2 වන ප්‍රතිචාරය."
      },
      {
        "text": "That makes sense, but we should consider the consequences too.",
        "reading": "දැට් මේක්ස් සෙන්ස්, බට් වී ෂුඩ් කන්සිඩර් දි කොන්සික්වෙන්සිස් ටූ.",
        "meaning": "නවෝත්පාදනය සහ ව්‍යවසායකත්වය පිළිබඳ සංවාදයේ 3 වන ප්‍රතිචාරය."
      },
      {
        "text": "I agree. Let us decide on the next steps.",
        "reading": "අයි අග්‍රී. ලෙට් අස් ඩිසයිඩ් ඔන් දි නෙක්ස්ට් ස්ටෙප්ස්.",
        "meaning": "නවෝත්පාදනය සහ ව්‍යවසායකත්වය පිළිබඳ සංවාදයේ 4 වන ප්‍රතිචාරය."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct Sinhala meaning.",
      "audio": "If the pilot project succeeds, we will expand the service into new markets.",
      "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
      "options": [
        "නවෝත්පාදනය සහ ව්‍යවසායකත්වය සම්බන්ධයෙන් සියලු පාර්ශ්වවල අවශ්‍යතා සලකන පොදු රාමුවක් යෝජනා කරමු.",
        "The weather is pleasant today.",
        "I bought bread at the shop."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "නවෝත්පාදනය සහ ව්‍යවසායකත්වය: නිවැරදි ප්‍රකාශය තෝරන්න.",
        "options": [
          "If the pilot project succeeds, we will expand the service into new markets.",
          "The weather is pleasant today.",
          "I bought bread at the shop."
        ],
        "answer": 0,
        "explanation": "මෙම වාක්‍යය නවෝත්පාදනය සහ ව්‍යවසායකත්වය මාතෘකාවට ගැළපේ."
      },
      {
        "prompt": "Which phrase introduces a careful recommendation?",
        "options": [
          "I would suggest that we review the evidence.",
          "The blue quickly window.",
          "Yesterday at seven because."
        ],
        "answer": 0,
        "explanation": "“I would suggest…” යනු ආචාරශීලී නිර්දේශයක් ඉදිරිපත් කරන රටාවකි."
      },
      {
        "prompt": "සංකීර්ණ සාකච්ඡාවකදී වඩාත් සුදුසු ක්‍රියාව කුමක්ද?",
        "options": [
          "සාධක පරීක්ෂා කර විකල්ප සසඳා බැලීම.",
          "අනෙක් අදහස් නොසලකා හැරීම.",
          "සාකච්ඡාවට අදාළ නොවන කරුණු පැවසීම."
        ],
        "answer": 0,
        "explanation": "B2 මට්ටමේදී සාධක මත පදනම්ව විකල්ප ඇගයීම වැදගත්ය."
      },
      {
        "prompt": "Choose the best sentence for a balanced conclusion.",
        "options": [
          "On the basis of the evidence, this option seems most reasonable.",
          "I never read anything.",
          "Because table quickly."
        ],
        "answer": 0,
        "explanation": "මෙම වාක්‍යය සාධක මත පදනම් වූ සමබර නිගමනයක් දක්වයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l49",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 49 · භාෂා සූක්ෂ්මතා සහ ව්‍යවහාරික ප්‍රකාශ",
    "objective": "සන්දර්භය අනුව වචන තෝරාගෙන සෘජු සහ වක්‍ර අර්ථ හඳුනාගන්න.",
    "vocabulary": [
      {
        "word": "cooperation",
        "reading": "කොඔපරේෂන්",
        "meaning": "සූක්ෂ්ම වෙනස",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "භාෂා සූක්ෂ්මතා සහ ව්‍යවහාරික ප්‍රකාශ: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "agreement",
        "reading": "අග්‍රීමන්ට්",
        "meaning": "ප්‍රකාශය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "භාෂා සූක්ෂ්මතා සහ ව්‍යවහාරික ප්‍රකාශ: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "negotiation",
        "reading": "නෙගෝෂියේෂන්",
        "meaning": "වචනාර්ථයෙන්",
        "example": "Although challenges remain, we can find a practical approach.",
        "exampleReading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "translation": "භාෂා සූක්ෂ්මතා සහ ව්‍යවහාරික ප්‍රකාශ: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "delegation",
        "reading": "ඩෙලිගේෂන්",
        "meaning": "ව්‍යංගාර්ථයෙන්",
        "example": "A careful decision should be based on the available evidence.",
        "exampleReading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "translation": "භාෂා සූක්ෂ්මතා සහ ව්‍යවහාරික ප්‍රකාශ: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "interest",
        "reading": "ඉන්ටරෙස්ට්",
        "meaning": "භාෂා ශෛලිය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "භාෂා සූක්ෂ්මතා සහ ව්‍යවහාරික ප්‍රකාශ: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "position",
        "reading": "ස්ටෑන්ස්",
        "meaning": "ඉඟිය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "භාෂා සූක්ෂ්මතා සහ ව්‍යවහාරික ප්‍රකාශ: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "alliance",
        "reading": "අලයනස්",
        "meaning": "ද්විඅර්ථවත්",
        "example": "Although challenges remain, we can find a practical approach.",
        "exampleReading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "translation": "භාෂා සූක්ෂ්මතා සහ ව්‍යවහාරික ප්‍රකාශ: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "compromise",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "සන්දර්භය",
        "example": "A careful decision should be based on the available evidence.",
        "exampleReading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "translation": "භාෂා සූක්ෂ්මතා සහ ව්‍යවහාරික ප්‍රකාශ: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      }
    ],
    "grammarTitle": "Idioms, register and implied meaning",
    "grammar": "Idioms, register and implied meaning: An expression may have a different meaning depending on the context. මෙම රටාව සන්දර්භයට ගැළපෙන ලෙස භාවිතා කරමින් අදහස් පැහැදිලිව, නිවැරදිව සහ ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "An expression may have a different meaning depending on the context.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "භාෂා සූක්ෂ්මතා සහ ව්‍යවහාරික ප්‍රකාශ"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "භාෂා සූක්ෂ්මතා සහ ව්‍යවහාරික ප්‍රකාශ: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "භාෂා සූක්ෂ්මතා සහ ව්‍යවහාරික ප්‍රකාශ: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "Although challenges remain, we can find a practical approach.",
        "reading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "meaning": "භාෂා සූක්ෂ්මතා සහ ව්‍යවහාරික ප්‍රකාශ: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "A careful decision should be based on the available evidence.",
        "reading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "meaning": "භාෂා සූක්ෂ්මතා සහ ව්‍යවහාරික ප්‍රකාශ: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "How would you describe the main challenge?",
        "reading": "හවු වුඩ් යූ ඩිස්ක්‍රයිබ් දි මේන් චැලෙන්ජ්?",
        "meaning": "භාෂා සූක්ෂ්මතා සහ ව්‍යවහාරික ප්‍රකාශ පිළිබඳ සංවාදයේ 1 වන ප්‍රතිචාරය."
      },
      {
        "text": "I would suggest checking the facts first.",
        "reading": "අයි වුඩ් සජෙස්ට් චෙකින් දි ෆැක්ට්ස් ෆර්ස්ට්.",
        "meaning": "භාෂා සූක්ෂ්මතා සහ ව්‍යවහාරික ප්‍රකාශ පිළිබඳ සංවාදයේ 2 වන ප්‍රතිචාරය."
      },
      {
        "text": "That makes sense, but we should consider the consequences too.",
        "reading": "දැට් මේක්ස් සෙන්ස්, බට් වී ෂුඩ් කන්සිඩර් දි කොන්සික්වෙන්සිස් ටූ.",
        "meaning": "භාෂා සූක්ෂ්මතා සහ ව්‍යවහාරික ප්‍රකාශ පිළිබඳ සංවාදයේ 3 වන ප්‍රතිචාරය."
      },
      {
        "text": "I agree. Let us decide on the next steps.",
        "reading": "අයි අග්‍රී. ලෙට් අස් ඩිසයිඩ් ඔන් දි නෙක්ස්ට් ස්ටෙප්ස්.",
        "meaning": "භාෂා සූක්ෂ්මතා සහ ව්‍යවහාරික ප්‍රකාශ පිළිබඳ සංවාදයේ 4 වන ප්‍රතිචාරය."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct Sinhala meaning.",
      "audio": "An expression may have a different meaning depending on the context.",
      "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
      "options": [
        "භාෂා සූක්ෂ්මතා සහ ව්‍යවහාරික ප්‍රකාශ සම්බන්ධයෙන් සියලු පාර්ශ්වවල අවශ්‍යතා සලකන පොදු රාමුවක් යෝජනා කරමු.",
        "The weather is pleasant today.",
        "I bought bread at the shop."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "භාෂා සූක්ෂ්මතා සහ ව්‍යවහාරික ප්‍රකාශ: නිවැරදි ප්‍රකාශය තෝරන්න.",
        "options": [
          "An expression may have a different meaning depending on the context.",
          "The weather is pleasant today.",
          "I bought bread at the shop."
        ],
        "answer": 0,
        "explanation": "මෙම වාක්‍යය භාෂා සූක්ෂ්මතා සහ ව්‍යවහාරික ප්‍රකාශ මාතෘකාවට ගැළපේ."
      },
      {
        "prompt": "Which phrase introduces a careful recommendation?",
        "options": [
          "I would suggest that we review the evidence.",
          "The blue quickly window.",
          "Yesterday at seven because."
        ],
        "answer": 0,
        "explanation": "“I would suggest…” යනු ආචාරශීලී නිර්දේශයක් ඉදිරිපත් කරන රටාවකි."
      },
      {
        "prompt": "සංකීර්ණ සාකච්ඡාවකදී වඩාත් සුදුසු ක්‍රියාව කුමක්ද?",
        "options": [
          "සාධක පරීක්ෂා කර විකල්ප සසඳා බැලීම.",
          "අනෙක් අදහස් නොසලකා හැරීම.",
          "සාකච්ඡාවට අදාළ නොවන කරුණු පැවසීම."
        ],
        "answer": 0,
        "explanation": "B2 මට්ටමේදී සාධක මත පදනම්ව විකල්ප ඇගයීම වැදගත්ය."
      },
      {
        "prompt": "Choose the best sentence for a balanced conclusion.",
        "options": [
          "On the basis of the evidence, this option seems most reasonable.",
          "I never read anything.",
          "Because table quickly."
        ],
        "answer": 0,
        "explanation": "මෙම වාක්‍යය සාධක මත පදනම් වූ සමබර නිගමනයක් දක්වයි."
      }
    ]
  }),
  () => ({
    "id": "en-b2-l50",
    "unit": "ඉහළ ස්වාධීන භාවිතය",
    "title": "B2 · Lesson 50 · B2 සන්නිවේදන කුසලතා ඒකාබද්ධ කිරීම සහ සමාලෝචනය",
    "objective": "සංකීර්ණ මාතෘකාවක් පිළිබඳ කථනය, ලිවීම, කියවීම සහ ශ්‍රවණය ඒකාබද්ධ කරන්න.",
    "vocabulary": [
      {
        "word": "cooperation",
        "reading": "කොඔපරේෂන්",
        "meaning": "නිගමනය",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "B2 සන්නිවේදන කුසලතා ඒකාබද්ධ කිරීම සහ සමාලෝචනය: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "agreement",
        "reading": "අග්‍රීමන්ට්",
        "meaning": "සාධකය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "B2 සන්නිවේදන කුසලතා ඒකාබද්ධ කිරීම සහ සමාලෝචනය: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "negotiation",
        "reading": "නෙගෝෂියේෂන්",
        "meaning": "තර්කය",
        "example": "Although challenges remain, we can find a practical approach.",
        "exampleReading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "translation": "B2 සන්නිවේදන කුසලතා ඒකාබද්ධ කිරීම සහ සමාලෝචනය: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "delegation",
        "reading": "ඩෙලිගේෂන්",
        "meaning": "සාරාංශ කිරීම",
        "example": "A careful decision should be based on the available evidence.",
        "exampleReading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "translation": "B2 සන්නිවේදන කුසලතා ඒකාබද්ධ කිරීම සහ සමාලෝචනය: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "interest",
        "reading": "ඉන්ටරෙස්ට්",
        "meaning": "ඇගයීම",
        "example": "It is important to consider all the relevant facts.",
        "exampleReading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "translation": "B2 සන්නිවේදන කුසලතා ඒකාබද්ධ කිරීම සහ සමාලෝචනය: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "position",
        "reading": "ස්ටෑන්ස්",
        "meaning": "මතය",
        "example": "I suggest that we compare several possible solutions.",
        "exampleReading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "translation": "B2 සන්නිවේදන කුසලතා ඒකාබද්ධ කිරීම සහ සමාලෝචනය: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "alliance",
        "reading": "අලයනස්",
        "meaning": "සම්බන්ධතාව",
        "example": "Although challenges remain, we can find a practical approach.",
        "exampleReading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "translation": "B2 සන්නිවේදන කුසලතා ඒකාබද්ධ කිරීම සහ සමාලෝචනය: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "word": "compromise",
        "reading": "කොම්ප්‍රමයිස්",
        "meaning": "නිරවද්‍යතාව",
        "example": "A careful decision should be based on the available evidence.",
        "exampleReading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "translation": "B2 සන්නිවේදන කුසලතා ඒකාබද්ධ කිරීම සහ සමාලෝචනය: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      }
    ],
    "grammarTitle": "Combining argument, evidence, concession and conclusion",
    "grammar": "Combining argument, evidence, concession and conclusion: On the basis of the available evidence, I conclude that this is the most balanced solution. මෙම රටාව සන්දර්භයට ගැළපෙන ලෙස භාවිතා කරමින් අදහස් පැහැදිලිව, නිවැරදිව සහ ආචාරශීලීව ඉදිරිපත් කරන්න.",
    "grammarTerms": [
      {
        "text": "On the basis of the available evidence, I conclude that this is the most balanced solution.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "B2 සන්නිවේදන කුසලතා ඒකාබද්ධ කිරීම සහ සමාලෝචනය"
      }
    ],
    "examples": [
      {
        "text": "It is important to consider all the relevant facts.",
        "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
        "meaning": "B2 සන්නිවේදන කුසලතා ඒකාබද්ධ කිරීම සහ සමාලෝචනය: 1 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "I suggest that we compare several possible solutions.",
        "reading": "අයි සජෙස්ට් දැට් වී කම්පෙයාර් සෙවෙරල් පොසිබල් සොලූෂන්ස්.",
        "meaning": "B2 සන්නිවේදන කුසලතා ඒකාබද්ධ කිරීම සහ සමාලෝචනය: 2 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "Although challenges remain, we can find a practical approach.",
        "reading": "ඕල්දෝ චැලෙන්ජිස් රිමේන්, වී කෑන් ෆයින්ඩ් අ ප්‍රැක්ටිකල් ඇප්‍රෝච්.",
        "meaning": "B2 සන්නිවේදන කුසලතා ඒකාබද්ධ කිරීම සහ සමාලෝචනය: 3 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      },
      {
        "text": "A careful decision should be based on the available evidence.",
        "reading": "අ කෙයාර්ෆුල් ඩිසිෂන් ෂුඩ් බී බේස්ඩ් ඔන් දි අවේලබල් එවිඩන්ස්.",
        "meaning": "B2 සන්නිවේදන කුසලතා ඒකාබද්ධ කිරීම සහ සමාලෝචනය: 4 වන උදාහරණයෙන් අදහස පැහැදිලි කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "How would you describe the main challenge?",
        "reading": "හවු වුඩ් යූ ඩිස්ක්‍රයිබ් දි මේන් චැලෙන්ජ්?",
        "meaning": "B2 සන්නිවේදන කුසලතා ඒකාබද්ධ කිරීම සහ සමාලෝචනය පිළිබඳ සංවාදයේ 1 වන ප්‍රතිචාරය."
      },
      {
        "text": "I would suggest checking the facts first.",
        "reading": "අයි වුඩ් සජෙස්ට් චෙකින් දි ෆැක්ට්ස් ෆර්ස්ට්.",
        "meaning": "B2 සන්නිවේදන කුසලතා ඒකාබද්ධ කිරීම සහ සමාලෝචනය පිළිබඳ සංවාදයේ 2 වන ප්‍රතිචාරය."
      },
      {
        "text": "That makes sense, but we should consider the consequences too.",
        "reading": "දැට් මේක්ස් සෙන්ස්, බට් වී ෂුඩ් කන්සිඩර් දි කොන්සික්වෙන්සිස් ටූ.",
        "meaning": "B2 සන්නිවේදන කුසලතා ඒකාබද්ධ කිරීම සහ සමාලෝචනය පිළිබඳ සංවාදයේ 3 වන ප්‍රතිචාරය."
      },
      {
        "text": "I agree. Let us decide on the next steps.",
        "reading": "අයි අග්‍රී. ලෙට් අස් ඩිසයිඩ් ඔන් දි නෙක්ස්ට් ස්ටෙප්ස්.",
        "meaning": "B2 සන්නිවේදන කුසලතා ඒකාබද්ධ කිරීම සහ සමාලෝචනය පිළිබඳ සංවාදයේ 4 වන ප්‍රතිචාරය."
      }
    ],
    "listeningPractice": {
      "prompt": "Listen and choose the correct Sinhala meaning.",
      "audio": "On the basis of the available evidence, I conclude that this is the most balanced solution.",
      "reading": "ඉට් ඉස් ඉම්පෝර්ටන්ට් ටු කන්සිඩර් ඕල් දි රෙලවන්ට් ෆැක්ට්ස්.",
      "options": [
        "B2 සන්නිවේදන කුසලතා ඒකාබද්ධ කිරීම සහ සමාලෝචනය සම්බන්ධයෙන් සියලු පාර්ශ්වවල අවශ්‍යතා සලකන පොදු රාමුවක් යෝජනා කරමු.",
        "The weather is pleasant today.",
        "I bought bread at the shop."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "B2 සන්නිවේදන කුසලතා ඒකාබද්ධ කිරීම සහ සමාලෝචනය: නිවැරදි ප්‍රකාශය තෝරන්න.",
        "options": [
          "On the basis of the available evidence, I conclude that this is the most balanced solution.",
          "The weather is pleasant today.",
          "I bought bread at the shop."
        ],
        "answer": 0,
        "explanation": "මෙම වාක්‍යය B2 සන්නිවේදන කුසලතා ඒකාබද්ධ කිරීම සහ සමාලෝචනය මාතෘකාවට ගැළපේ."
      },
      {
        "prompt": "Which phrase introduces a careful recommendation?",
        "options": [
          "I would suggest that we review the evidence.",
          "The blue quickly window.",
          "Yesterday at seven because."
        ],
        "answer": 0,
        "explanation": "“I would suggest…” යනු ආචාරශීලී නිර්දේශයක් ඉදිරිපත් කරන රටාවකි."
      },
      {
        "prompt": "සංකීර්ණ සාකච්ඡාවකදී වඩාත් සුදුසු ක්‍රියාව කුමක්ද?",
        "options": [
          "සාධක පරීක්ෂා කර විකල්ප සසඳා බැලීම.",
          "අනෙක් අදහස් නොසලකා හැරීම.",
          "සාකච්ඡාවට අදාළ නොවන කරුණු පැවසීම."
        ],
        "answer": 0,
        "explanation": "B2 මට්ටමේදී සාධක මත පදනම්ව විකල්ප ඇගයීම වැදගත්ය."
      },
      {
        "prompt": "Choose the best sentence for a balanced conclusion.",
        "options": [
          "On the basis of the evidence, this option seems most reasonable.",
          "I never read anything.",
          "Because table quickly."
        ],
        "answer": 0,
        "explanation": "මෙම වාක්‍යය සාධක මත පදනම් වූ සමබර නිගමනයක් දක්වයි."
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
