// Lazy BasaNova Serbian C1 lesson data. One lesson object is created on demand.
const lessonFactories = [
  () => ({
    "id": "sr-c1-l1",
    "unit": "C1 · Suptilne nijanse i registar",
    "title": "C1 · 1 · Suptilne nijanse i registar",
    "objective": "Izabrati prirodan i prikladan izraz u formalnom i neformalnom razgovoru.",
    "vocabulary": [
      {
        "word": "nijansa",
        "reading": "න්‍යියාන්සා",
        "meaning": "සූක්ෂ්ම වෙනස",
        "example": "Važna je nijansa u značenju.",
        "translation": "අර්ථයේ සූක්ෂ්ම වෙනස වැදගත්ය."
      },
      {
        "word": "registar",
        "reading": "රෙජිස්තාර්",
        "meaning": "භාෂා භාවිත මට්ටම",
        "example": "Ovaj registar je previše neformalan.",
        "translation": "මෙම භාවිත මට්ටම අතිශය අවිධිමත්ය."
      },
      {
        "word": "prikladan",
        "reading": "ප්‍රික්ලාද්නො",
        "meaning": "සුදුසු",
        "example": "To je prikladan izraz za formalnu situaciju.",
        "translation": "එය විධිමත් අවස්ථාවකට සුදුසු ප්‍රකාශයකි."
      },
      {
        "word": "uzdržan",
        "reading": "උස්ද්‍රෂානො",
        "meaning": "සංයමයෙන් යුතු",
        "example": "Njegov odgovor bio je uzdržan.",
        "translation": "ඔහුගේ පිළිතුර සංයමයෙන් යුතු විය."
      },
      {
        "word": "dvosmisleno",
        "reading": "ද්වොස්මිස්ලෙනො",
        "meaning": "අර්ථ දෙකක් ඇති",
        "example": "Rečenica zvuči dvosmisleno.",
        "translation": "වාක්‍යය අර්ථ දෙකක් ඇති ලෙස ඇසේ."
      },
      {
        "word": "precizan",
        "reading": "ප්‍රෙත්සිස්නො",
        "meaning": "නිශ්චිත",
        "example": "Rok mora biti precizan.",
        "translation": "කාලසීමාව නිශ්චිත විය යුතුය."
      },
      {
        "word": "naglasak",
        "reading": "නාග්ලසාක්",
        "meaning": "අවධාරණය",
        "example": "Stavite naglasak na rezultat.",
        "translation": "ප්‍රතිඵලය අවධාරණය කරන්න."
      },
      {
        "word": "formulacija",
        "reading": "ෆොර්මුලාත්සියා",
        "meaning": "වචන ගැළපීම",
        "example": "Predložite jasniju formulaciju.",
        "translation": "වඩා පැහැදිලි වචන ගැළපීමක් යෝජනා කරන්න."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U formalnom kontekstu koristite precizne i neutralne izraze. U neformalnom razgovoru mogu biti prirodniji kraći i neposredniji oblici.",
    "examples": [
      {
        "sr": "U ovom kontekstu, izraz nije sasvim prikladan.",
        "reading": "උ වොවොම් කොන්තෙක්ස්තු, ඉස්රාස් නියේ සාස්විම් ප්‍රික්ලාදාන්.",
        "si": "මෙම සන්දර්භයේදී එම ප්‍රකාශය සම්පූර්ණයෙන් සුදුසු නැත."
      },
      {
        "sr": "Želeo bih da preciziram svoju tvrdnju.",
        "reading": "ෂෙලෙඔ බිහ් දා ප්‍රෙත්සිරිසාම් ස්වොයු ත්ව්ර්ද්න්‍යු.",
        "si": "මගේ ප්‍රකාශය වඩා නිවැරදි කිරීමට කැමතියි."
      },
      {
        "sr": "Možda bi neutralnija formulacija bila bolja.",
        "reading": "මොෂ්දා බි නෙඋත්‍රාල්නියා ෆොර්මුලාත්සියා බිලා බොල්යා.",
        "si": "සමහරවිට වඩා මධ්‍යස්ථ වචන යෙදීම හොඳ වේවි."
      },
      {
        "sr": "Naglasak treba da bude na činjenicama.",
        "reading": "නාග්ලසාක් ත්‍රෙබා දා බුදෙ නා චිනියෙනිත්සාමා.",
        "si": "අවධාරණය කරුණු මත තිබිය යුතුය."
      }
    ],
    "dialogue": [
      {
        "sr": "Da li je ova rečenica dovoljno formalna?",
        "reading": "දා ලි යේ ඔවා රෙචෙනිත්සා දොවොල්ය්නො ෆොර්මාල්නා?",
        "si": "මෙම වාක්‍යය ප්‍රමාණවත් තරම් විධිමත්ද?"
      },
      {
        "sr": "U ovom izveštaju jeste, ali u razgovoru zvuči kruto.",
        "reading": "උ ඔවොම් ඉස්වෙෂ්තායු යෙස්තෙ, අලි උ රාස්ගොවොරු ස්වුචි ක්‍රූතො.",
        "si": "මෙම වාර්තාවට ගැළපේ, නමුත් කතාබහේදී දැඩි ලෙස ඇසේ."
      },
      {
        "sr": "Kako biste ga preformulisali?",
        "reading": "කාකො බිස්තෙ ගා ප්‍රෙෆොර්මුලිසාලි?",
        "si": "ඔබ එය නැවත වචනගත කරන්නේ කෙසේද?"
      },
      {
        "sr": "Predložio bih neutralniji izraz.",
        "reading": "ප්‍රෙද්ලොෂියො බිහ් නෙඋත්‍රාල්නියි ඉස්රාස්.",
        "si": "මම වඩා මධ්‍යස්ථ ප්‍රකාශයක් යෝජනා කරමි."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno značenje: Izraz nije sasvim prikladan.",
      "audio": "Izraz nije sasvim prikladan.",
      "reading": "ඉස්රාස් නියේ සාස්විම් ප්‍රික්ලාදාන්.",
      "options": [
        "මෙම ප්‍රකාශය සම්පූර්ණයෙන් සුදුසු නැත.",
        "ප්‍රකාශය සම්පූර්ණයෙන් සුදුසු නැත.",
        "Nijedan odgovor nije tačan."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "„සූක්ෂ්ම වෙනස“ සඳහා නිවැරදි වචනය?",
        "options": [
          "registar",
          "nijansa",
          "naglasak"
        ],
        "answer": 1,
        "explanation": "nijansa — ispravan odgovor"
      },
      {
        "prompt": "විධිමත් වාර්තාවකට වඩා සුදුසු වන්නේ?",
        "options": [
          "sleng",
          "dvosmislen izraz",
          "precizna formulacija"
        ],
        "answer": 2,
        "explanation": "precizna formulacija — ispravan odgovor"
      },
      {
        "prompt": "„සංයමයෙන්“ යන්න?",
        "options": [
          "uzdržano",
          "glasno",
          "nejasno"
        ],
        "answer": 0,
        "explanation": "uzdržano — ispravan odgovor"
      },
      {
        "prompt": "වාක්‍යයක් අර්ථ දෙකක් ඇති නම්?",
        "options": [
          "precizno",
          "dvosmisleno",
          "prikladno"
        ],
        "answer": 1,
        "explanation": "dvosmisleno — ispravan odgovor"
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l2",
    "unit": "C1 · Sažeti izveštaji i rezimei",
    "title": "C1 · 2 · Sažeti izveštaji i rezimei",
    "objective": "Složene informacije sažeti bez gubitka ključnih činjenica.",
    "vocabulary": [
      {
        "word": "sažetak",
        "reading": "සාෂෙතාක්",
        "meaning": "සාරාංශය",
        "example": "Sažetak obuhvata glavne nalaze.",
        "translation": "සාරාංශය ප්‍රධාන සොයාගැනීම් ඇතුළත් කරයි."
      },
      {
        "word": "nalaz",
        "reading": "නාලාස්",
        "meaning": "සොයාගැනීම",
        "example": "Najvažniji nalaz je potvrđen.",
        "translation": "වැදගත්ම සොයාගැනීම තහවුරු විය."
      },
      {
        "word": "obim",
        "reading": "ඔබිම්",
        "meaning": "පරාසය",
        "example": "Izveštaj ima ograničen obim.",
        "translation": "වාර්තාවට සීමිත පරාසයක් ඇත."
      },
      {
        "word": "ključan",
        "reading": "ක්ලුචාන්",
        "meaning": "තීරණාත්මක",
        "example": "Ovo je ključan zaključak.",
        "translation": "මෙය තීරණාත්මක නිගමනයකි."
      },
      {
        "word": "izdvojiti",
        "reading": "ඉස්ද්වොයිති",
        "meaning": "ඉස්මතු කිරීම",
        "example": "Izdvojite tri glavne tačke.",
        "translation": "ප්‍රධාන කරුණු තුන ඉස්මතු කරන්න."
      },
      {
        "word": "potkrepljenje",
        "reading": "පොත්ක්‍රෙප්ල්යෙනි",
        "meaning": "සාක්ෂිමය සහාය",
        "example": "Tvrdnja zahteva potkrepljenje.",
        "translation": "ප්‍රකාශයට සාක්ෂිමය සහාය අවශ්‍යය."
      },
      {
        "word": "zaključak",
        "reading": "සාක්ලුචාක්",
        "meaning": "නිගමනය",
        "example": "Zaključak sledi iz podataka.",
        "translation": "නිගමනය දත්තවලින් ලැබේ."
      },
      {
        "word": "pregled",
        "reading": "ප්‍රෙග්ලෙද්",
        "meaning": "සමාලෝචනය",
        "example": "Pripremite kratak pregled.",
        "translation": "කෙටි සමාලෝචනයක් සකස් කරන්න."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Rezime organizujte oko cilja, ključnih nalaza i zaključka. Izostavite sporedne detalje, ali ne menjajte značenje izvora.",
    "examples": [
      {
        "sr": "Ukratko, rezultati potvrđuju početnu pretpostavku.",
        "reading": "උක්‍රාත්කො, රෙසුල්තාති පොත්ව්ර්ජුයු පොචෙත්නු ප්‍රෙත්පොස්තාව්කු.",
        "si": "කෙටියෙන්, ප්‍රතිඵල ආරම්භක උපකල්පනය තහවුරු කරයි."
      },
      {
        "sr": "Tri nalaza zaslužuju posebnu pažnju.",
        "reading": "ත්‍රි නාලාසා සාස්ලුෂුයු පොසෙබ්නු පාෂ්න්‍යු.",
        "si": "සොයාගැනීම් තුනක් විශේෂ අවධානයට ලක්විය යුතුය."
      },
      {
        "sr": "Zaključak je zasnovan na dostupnim podacima.",
        "reading": "සාක්ලුචාක් යේ සාස්නොවාන් නා දොස්තුප්නිම් පොදත්සිමා.",
        "si": "නිගමනය පවතින දත්ත මත පදනම් වේ."
      },
      {
        "sr": "Detaljnija analiza nalazi se u prilogu.",
        "reading": "දෙතාල්නියා අනාලිසා නාලාසි සේ උ ප්‍රිලොගු.",
        "si": "වඩාත් සවිස්තර විශ්ලේෂණය ඇමුණුමේ ඇත."
      }
    ],
    "dialogue": [
      {
        "sr": "Možete li ukratko predstaviti izveštaj?",
        "reading": "මොෂෙතෙ ලි උක්‍රාත්කො ප්‍රෙද්ස්තාවිති ඉස්වෙෂ්තායි?",
        "si": "වාර්තාව කෙටියෙන් ඉදිරිපත් කළ හැකිද?"
      },
      {
        "sr": "Glavni nalaz je da se troškovi smanjuju.",
        "reading": "ග්ලාව්නි නාලාස් යේ දා සේ ත්‍රොෂ්කොවි ස්මන්‍යුයු.",
        "si": "ප්‍රධාන සොයාගැනීම වන්නේ වියදම් අඩුවීමයි."
      },
      {
        "sr": "Na čemu se zasniva taj zaključak?",
        "reading": "නා චෙමු සේ සාස්නිවා තායි සාක්ලුචාක්?",
        "si": "එම නිගමනය පදනම් වන්නේ කුමක් මතද?"
      },
      {
        "sr": "Na podacima iz poslednja tri kvartala.",
        "reading": "නා පොදත්සිමා ඉස් පොස්ලෙද්න්‍යා ත්‍රි ක්වාර්තාලා.",
        "si": "අවසන් කාර්තු තුනේ දත්ත මතයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno značenje: Glavni nalaz je potvrđen.",
      "audio": "Glavni nalaz je potvrđen.",
      "reading": "ග්ලාව්නි නාලාස් යේ පොත්ව්ර්ජෙන්.",
      "options": [
        "ප්‍රධාන සොයාගැනීම තවමත් තහවුරු කර නැත.",
        "Nijedan odgovor nije tačan.",
        "ප්‍රධාන සොයාගැනීම තහවුරු විය."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "„සාරාංශය“ යන්න?",
        "options": [
          "obim",
          "sažetak",
          "prilog"
        ],
        "answer": 1,
        "explanation": "sažetak — ispravan odgovor"
      },
      {
        "prompt": "ප්‍රධාන කරුණු තෝරා දැක්වීම?",
        "options": [
          "izostaviti",
          "proširiti",
          "izdvojiti"
        ],
        "answer": 2,
        "explanation": "izdvojiti — ispravan odgovor"
      },
      {
        "prompt": "නිගමනයට සාක්ෂි අවශ්‍ය නම්?",
        "options": [
          "potkrepljenje",
          "pauza",
          "ukras"
        ],
        "answer": 0,
        "explanation": "potkrepljenje — ispravan odgovor"
      },
      {
        "prompt": "සාරාංශයක අරමුණ?",
        "options": [
          "svi sporedni detalji",
          "ključne informacije",
          "lična nagađanja"
        ],
        "answer": 1,
        "explanation": "ključne informacije — ispravan odgovor"
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l3",
    "unit": "C1 · Akademski seminari i argumentacija",
    "title": "C1 · 3 · Akademski seminari i argumentacija",
    "objective": "Učestvovati u akademskoj raspravi, kvalifikovati tvrdnje i tražiti dokaze.",
    "vocabulary": [
      {
        "word": "hipoteza",
        "reading": "හිපොතෙසා",
        "meaning": "උපකල්පනය",
        "example": "Hipoteza se proverava istraživanjem.",
        "translation": "උපකල්පනය පර්යේෂණයෙන් පරීක්ෂා කරයි."
      },
      {
        "word": "metodologija",
        "reading": "මෙතොදොලොගියා",
        "meaning": "ක්‍රමවේදය",
        "example": "Metodologija mora biti jasna.",
        "translation": "ක්‍රමවේදය පැහැදිලි විය යුතුය."
      },
      {
        "word": "uzorak",
        "reading": "උසොරාක්",
        "meaning": "නියැදිය",
        "example": "Uzorak je relativno mali.",
        "translation": "නියැදිය සාපේක්ෂව කුඩාය."
      },
      {
        "word": "ograničenje",
        "reading": "ඔග්‍රානීචෙන්‍යෙ",
        "meaning": "සීමාව",
        "example": "Studija ima nekoliko ograničenja.",
        "translation": "අධ්‍යයනයට සීමා කිහිපයක් ඇත."
      },
      {
        "word": "korelacija",
        "reading": "කොරෙලාත්සියා",
        "meaning": "සහසම්බන්ධතාව",
        "example": "Korelacija ne dokazuje uzročnost.",
        "translation": "සහසම්බන්ධතාව හේතුකාරකත්වය සනාථ නොකරයි."
      },
      {
        "word": "uzročnost",
        "reading": "උස්‍රොච්නොස්ත්",
        "meaning": "හේතුකාරකත්වය",
        "example": "Uzročnost zahteva dodatne dokaze.",
        "translation": "හේතුකාරකත්වයට අමතර සාක්ෂි අවශ්‍යය."
      },
      {
        "word": "pretpostavka",
        "reading": "ප්‍රෙත්පොස්තාව්කා",
        "meaning": "පූර්ව උපකල්පනය",
        "example": "Ta pretpostavka nije potvrđena.",
        "translation": "එම පූර්ව උපකල්පනය තහවුරු වී නැත."
      },
      {
        "word": "doprinos",
        "reading": "දොප්‍රිනොස්",
        "meaning": "දායකත්වය",
        "example": "Rad daje značajan doprinos.",
        "translation": "කාර්යය සැලකිය යුතු දායකත්වයක් සපයයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U akademskom govoru razlikujte dokaz, pretpostavku i tumačenje. Koristite ograde kao „moguće je“, „izgleda da“ i „na osnovu uzorka“ kada dokazi nisu konačni.",
    "examples": [
      {
        "sr": "Ovi podaci ukazuju na moguću povezanost.",
        "reading": "ඔවි පොදත්සි උකාසුයු නා මොගුචු පොවෙසානොස්ත්.",
        "si": "මෙම දත්ත හැකි සම්බන්ධතාවක් පෙන්වයි."
      },
      {
        "sr": "Ipak, uzročnost još nije dokazana.",
        "reading": "ඉපාක්, උස්‍රොච්නොස්ත් යොෂ් නියේ දොකාසානා.",
        "si": "කෙසේවෙතත් හේතුකාරකත්වය තවම සනාථ වී නැත."
      },
      {
        "sr": "Metodologija ima određena ograničenja.",
        "reading": "මෙතොදොලොගියා ඉමා ඔද්‍රෙජෙනා ඔග්‍රානීචෙන්‍යා.",
        "si": "ක්‍රමවේදයට යම් සීමා තිබේ."
      },
      {
        "sr": "Rezultate treba tumačiti oprezno.",
        "reading": "රෙසුල්තාතෙ ත්‍රෙබා තුමාචිති ඔප්‍රෙස්නො.",
        "si": "ප්‍රතිඵල ප්‍රවේශමෙන් අර්ථ දැක්විය යුතුය."
      }
    ],
    "dialogue": [
      {
        "sr": "Šta je glavna hipoteza istraživanja?",
        "reading": "ෂ්තා යේ ග්ලාව්නා හිපොතෙසා ඉස්ත්‍රාෂිවාන්‍යා?",
        "si": "පර්යේෂණයේ ප්‍රධාන උපකල්පනය කුමක්ද?"
      },
      {
        "sr": "Pretpostavljamo da radno okruženje utiče na motivaciju.",
        "reading": "ප්‍රෙත්පොස්තාව්යමො දා රාද්නො ඔක්රුෂෙන්‍යෙ උතිචෙ නා මොතිවාත්සියු.",
        "si": "වැඩ පරිසරය අභිප්‍රේරණයට බලපාන බව අපි උපකල්පනය කරමු."
      },
      {
        "sr": "Da li uzorak podržava taj zaključak?",
        "reading": "දා ලි උසොරාක් පොද්ර්ෂාවා තායි සාක්ලුචාක්?",
        "si": "නියැදිය එම නිගමනයට සහාය දක්වනවාද?"
      },
      {
        "sr": "Delimično, ali potrebna su dodatna istraživanja.",
        "reading": "දෙලිමිච්නො, අලි පොත්‍රෙබ්නා සු දොදාත්නා ඉස්ත්‍රාෂිවාන්‍යා.",
        "si": "අර්ධ වශයෙන්, නමුත් තවත් පර්යේෂණ අවශ්‍යයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno značenje: Korelacija ne dokazuje uzročnost.",
      "audio": "Korelacija ne dokazuje uzročnost.",
      "reading": "කොරෙලාත්සියා නෙ දොකාසුයෙ උස්‍රොච්නොස්ත්.",
      "options": [
        "සහසම්බන්ධතාව හේතුකාරකත්වය සනාථ නොකරයි.",
        "සහසම්බන්ධතාව හේතුකාරකත්වය සනාථ කරයි.",
        "Nijedan odgovor nije tačan."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "„උපකල්පනය“?",
        "options": [
          "zaključak",
          "hipoteza",
          "uzorak"
        ],
        "answer": 1,
        "explanation": "hipoteza — ispravan odgovor"
      },
      {
        "prompt": "සහසම්බන්ධතාව සනාථ නොකරන්නේ?",
        "options": [
          "metodologija",
          "doprinos",
          "uzročnost"
        ],
        "answer": 2,
        "explanation": "uzročnost — ispravan odgovor"
      },
      {
        "prompt": "ප්‍රතිඵල විග්‍රහ කළ යුත්තේ?",
        "options": [
          "oprezno",
          "nasumično",
          "bez dokaza"
        ],
        "answer": 0,
        "explanation": "oprezno — ispravan odgovor"
      },
      {
        "prompt": "පර්යේෂණ ක්‍රමය?",
        "options": [
          "korelacija",
          "metodologija",
          "ograničenje"
        ],
        "answer": 1,
        "explanation": "metodologija — ispravan odgovor"
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l4",
    "unit": "C1 · Metafore i ustaljeni izrazi",
    "title": "C1 · 4 · Metafore i ustaljeni izrazi",
    "objective": "Prepoznati preneseno značenje i upotrebiti idiome prirodno.",
    "vocabulary": [
      {
        "word": "metafora",
        "reading": "මෙතාෆොරා",
        "meaning": "උපමාරූපකය",
        "example": "Ta metafora pojačava poruku.",
        "translation": "එම උපමාරූපකය පණිවිඩය ශක්තිමත් කරයි."
      },
      {
        "word": "idiom",
        "reading": "ඉදියොම්",
        "meaning": "ව්‍යවහාර ප්‍රකාශය",
        "example": "Idiom se ne prevodi doslovno.",
        "translation": "ව්‍යවහාරය වචනාර්ථයෙන් පරිවර්තනය නොකරයි."
      },
      {
        "word": "doslovan",
        "reading": "දොස්ලොව්නො",
        "meaning": "වචනාර්ථමය",
        "example": "Doslovan prevod ne prenosi uvek nameru.",
        "translation": "වචනාර්ථමය පරිවර්තනය සෑමවිටම අරමුණ ගෙන නොයයි."
      },
      {
        "word": "aluzija",
        "reading": "අලුසියා",
        "meaning": "සංकेतමය ඉඟිය",
        "example": "Aluzija je suptilna.",
        "translation": "සංकेतමය ඉඟිය සියුම්ය."
      },
      {
        "word": "konotacija",
        "reading": "කොනොතාත්සියා",
        "meaning": "අනුසම්බන්ධ අර්ථය",
        "example": "Reč ima negativnu konotaciju.",
        "translation": "වචනයට ඍණාත්මක අනුසම්බන්ධයක් ඇත."
      },
      {
        "word": "ironija",
        "reading": "ඉරොනියා",
        "meaning": "උපහාසය",
        "example": "Ironija zavisi od konteksta.",
        "translation": "උපහාසය සන්දර්භය මත රඳා පවතී."
      },
      {
        "word": "slikovit",
        "reading": "ස්ලිකොවිතො",
        "meaning": "චිත්‍රාත්මක",
        "example": "Opis je slikovit, ali ostaje jasan.",
        "translation": "විස්තරය චිත්‍රාත්මක වුවත් පැහැදිලිව පවතී."
      },
      {
        "word": "preneti",
        "reading": "ප්‍රෙනෙති",
        "meaning": "සන්නිවේදනය කිරීම",
        "example": "Izraz može preneti snažnu emociju.",
        "translation": "ප්‍රකාශයකට ප්‍රබල හැඟීමක් සන්නිවේදනය කළ හැක."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Značenje idioma često nije zbir značenja pojedinačnih reči. Proverite kontekst, ton i kulturnu prikladnost pre upotrebe.",
    "examples": [
      {
        "sr": "To je samo vrh ledenog brega.",
        "reading": "තො යේ සාමො ව්ර්හ් ලෙදෙනොග් බ්‍රෙගා.",
        "si": "එය විශාල ගැටලුවක කුඩා කොටසක් පමණි."
      },
      {
        "sr": "Nemojte to shvatiti doslovno.",
        "reading": "නෙමොයිතෙ තො ෂ්වතිති දොස්ලොව්නො.",
        "si": "එය වචනාර්ථයෙන් නොගන්න."
      },
      {
        "sr": "Njegova primedba nosi dozu ironije.",
        "reading": "න්‍යෙගොවා ප්‍රිමෙද්බා නොසි දොසු ඉරොනියේ.",
        "si": "ඔහුගේ අදහසෙහි උපහාසයක් ඇත."
      },
      {
        "sr": "Metafora čini tekst živopisnijim.",
        "reading": "මෙතාෆොරා චිනි තෙක්ස්ත් ෂිවොපිස්නියිම්.",
        "si": "උපමාරූපකය පාඨය වඩා ජීවමාන කරයි."
      }
    ],
    "dialogue": [
      {
        "sr": "Šta znači izraz „vrh ledenog brega“?",
        "reading": "ෂ්තා ස්නාචි ඉස්රාස් ව්ර්හ් ලෙදෙනොග් බ්‍රෙගා?",
        "si": "එම ප්‍රකාශයේ තේරුම කුමක්ද?"
      },
      {
        "sr": "To je mali deo mnogo većeg problema.",
        "reading": "තො යේ මාලි දෙඔ ම්නොගො වෙචෙග් ප්‍රොබ්ලෙමා.",
        "si": "එය ඊට වඩා විශාල ගැටලුවක කුඩා කොටසකි."
      },
      {
        "sr": "Dakle, nije reč o doslovnom značenju?",
        "reading": "දාක්ලෙ, නියේ රෙච් ඔ දොස්ලොව්නොම් ස්නාචෙන්‍යු?",
        "si": "එසේ නම් වචනාර්ථය නොවේද?"
      },
      {
        "sr": "Tako je; kontekst otkriva preneseno značenje.",
        "reading": "තාකො යේ; කොන්තෙක්ස්ත් ඔත්ක්‍රිවා ප්‍රෙනෙසෙනො ස්නාචෙන්‍යෙ.",
        "si": "හරි; සන්දර්භය රූපක අර්ථය හෙළි කරයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno značenje: Nemojte izraz shvatiti doslovno.",
      "audio": "Nemojte izraz shvatiti doslovno.",
      "reading": "නෙමොයිතෙ ඉස්රාස් ෂ්වතිති දොස්ලොව්නො.",
      "options": [
        "ප්‍රකාශය වචනාර්ථයෙන්ම ගන්න.",
        "ප්‍රකාශය වචනාර්ථයෙන් නොගන්න.",
        "Nijedan odgovor nije tačan."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "වචනාර්ථයෙන් නොවන ප්‍රකාශය?",
        "options": [
          "broj",
          "idiom",
          "datum"
        ],
        "answer": 1,
        "explanation": "idiom — ispravan odgovor"
      },
      {
        "prompt": "„vrh ledenog brega“ අදහස?",
        "options": [
          "සම්පූර්ණ ගැටලුව",
          "අයිස් කන්දක්",
          "කුඩා කොටසක් පමණයි"
        ],
        "answer": 2,
        "explanation": "කුඩා කොටසක් පමණයි — ispravan odgovor"
      },
      {
        "prompt": "අනුසම්බන්ධ අර්ථය?",
        "options": [
          "konotacija",
          "metafora",
          "doslovno"
        ],
        "answer": 0,
        "explanation": "konotacija — ispravan odgovor"
      },
      {
        "prompt": "උපහාසය?",
        "options": [
          "metodologija",
          "ironija",
          "sažetak"
        ],
        "answer": 1,
        "explanation": "ironija — ispravan odgovor"
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l5",
    "unit": "C1 · Duga slušanja i zaključivanje",
    "title": "C1 · 5 · Duga slušanja i zaključivanje",
    "objective": "Iz dužeg iskaza izdvojiti stav, ton, pretpostavke i implicitne zaključke.",
    "vocabulary": [
      {
        "word": "implikacija",
        "reading": "ඉම්ප්ලිකාත්සියා",
        "meaning": "අඟවන අදහස",
        "example": "Implikacija nije izrečena direktno.",
        "translation": "අඟවන අදහස සෘජුව කියා නැත."
      },
      {
        "word": "ton",
        "reading": "තොන්",
        "meaning": "කථන ස්වරය",
        "example": "Ton govornika je skeptičan.",
        "translation": "කථකයාගේ ස්වරය සැක සහිතය."
      },
      {
        "word": "stav",
        "reading": "ස්තාව්",
        "meaning": "ස්ථාවරය",
        "example": "Autor iznosi jasan stav.",
        "translation": "කර්තෘ පැහැදිලි ස්ථාවරයක් ඉදිරිපත් කරයි."
      },
      {
        "word": "pretpostavka",
        "reading": "ප්‍රෙත්පොස්තාව්කා",
        "meaning": "පූර්ව උපකල්පනය",
        "example": "Skrivena pretpostavka utiče na zaključak.",
        "translation": "සැඟවුණු උපකල්පනය නිගමනයට බලපායි."
      },
      {
        "word": "nagovestiti",
        "reading": "නාගොවෙස්තිති",
        "meaning": "ඉඟි කිරීම",
        "example": "Govornik nagoveštava promenu.",
        "translation": "කථකයා වෙනසක් ගැන ඉඟි කරයි."
      },
      {
        "word": "proturečnost",
        "reading": "ප්‍රොතුර්ෙච්නොස්ත්",
        "meaning": "පරස්පරතාව",
        "example": "U tekstu postoji protivrečnost.",
        "translation": "පාඨයේ පරස්පරතාවක් ඇත."
      },
      {
        "word": "zaključiti",
        "reading": "සාක්ලුචිති",
        "meaning": "නිගමනය කිරීම",
        "example": "Možemo zaključiti da je plan odložen.",
        "translation": "සැලැස්ම කල් දැමූ බව නිගමනය කළ හැක."
      },
      {
        "word": "uverljiv",
        "reading": "උවෙර්ල්යීව්",
        "meaning": "ඒත්තුගන්වන",
        "example": "Argument nije sasvim uverljiv.",
        "translation": "තර්කය සම්පූර්ණයෙන් ඒත්තුගන්වන්නේ නැත."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Pri slušanju razlikujte ono što je rečeno od onoga što se podrazumeva. Obratite pažnju na pauze, naglasak, ograde i promene tona.",
    "examples": [
      {
        "sr": "Govornik nije izneo direktan prigovor, ali je izrazio sumnju.",
        "reading": "ගොවොර්නික් නියේ ඉස්නෙඔ දිරෙක්තාන් ප්‍රිගොවොර්, අලි යේ ඉස්රාසියො සුම්න්‍යු.",
        "si": "කථකයා සෘජු විරෝධයක් නොදැක්වූ නමුත් සැකය පළ කළේය."
      },
      {
        "sr": "Iz tona možemo zaključiti da nije uveren.",
        "reading": "ඉස් තොනා මොෂෙමො සාක්ලුචිති දා නියේ උවෙරෙන්.",
        "si": "ස්වරයෙන් ඔහු ඒත්තු ගොස් නැති බව නිගමනය කළ හැක."
      },
      {
        "sr": "Ova tvrdnja počiva na neproverenoj pretpostavci.",
        "reading": "ඔවා ත්ව්ර්ද්න්‍යා පොචිවා නා නෙප්‍රොවෙරෙනොයි ප්‍රෙත්පොස්තාව්ත්සි.",
        "si": "මෙම ප්‍රකාශය පරීක්ෂා නොකළ උපකල්පනයක් මත පදනම් වේ."
      },
      {
        "sr": "Zaključak je moguć, ali ne i neizbežan.",
        "reading": "සාක්ලුචාක් යේ මොගුච්, අලි නෙ ඉ නෙඉස්බෙෂාන්.",
        "si": "එම නිගමනය හැකි නමුත් අනිවාර්ය නොවේ."
      }
    ],
    "dialogue": [
      {
        "sr": "Da li je govornik odbacio predlog?",
        "reading": "දා ලි යේ ගොවොර්නික් ඔද්බාත්සියො ප්‍රෙද්ලොග්?",
        "si": "කථකයා යෝජනාව ප්‍රතික්ෂේප කළාද?"
      },
      {
        "sr": "Nije direktno, ali je izrazio ozbiljnu sumnju.",
        "reading": "නියේ දිරෙක්ත්නො, අලි යේ ඉස්රාසියො ඔස්බිල්ය්නු සුම්න්‍යු.",
        "si": "සෘජුව නොවේ, නමුත් බරපතළ සැකයක් පළ කළේය."
      },
      {
        "sr": "Šta možemo zaključiti iz njegovog tona?",
        "reading": "ෂ්තා මොෂෙමො සාක්ලුචිති ඉස් න්‍යෙගොවොග් තොනා?",
        "si": "ඔහුගේ ස්වරයෙන් කුමක් නිගමනය කළ හැකිද?"
      },
      {
        "sr": "Verovatno još nije spreman da podrži plan.",
        "reading": "වෙරොවත්නො යොෂ් නියේ ස්ප්‍රෙමාන් දා පොද්ර්ෂි ප්ලාන්.",
        "si": "සැලැස්මට සහාය දීමට ඔහු තවම සූදානම් නැති බව පෙනේ."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno značenje: Iz tona možemo zaključiti da nije uveren.",
      "audio": "Iz tona možemo zaključiti da nije uveren.",
      "reading": "ඉස් තොනා මොෂෙමො සාක්ලුචිති දා නියේ උවෙරෙන්.",
      "options": [
        "කථකයා තවමත් ඒත්තු ගොස් නැති බවයි.",
        "Nijedan odgovor nije tačan.",
        "ස්වරයෙන් ඔහු ඒත්තු ගොස් නැති බව නිගමනය කළ හැක."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "සෘජුව නොකියා අඟවන දෙය?",
        "options": [
          "naslov",
          "implikacija",
          "pauza"
        ],
        "answer": 1,
        "explanation": "implikacija — ispravan odgovor"
      },
      {
        "prompt": "කථකයාගේ හඬේ හැඟීම?",
        "options": [
          "uzorak",
          "sažetak",
          "ton"
        ],
        "answer": 2,
        "explanation": "ton — ispravan odgovor"
      },
      {
        "prompt": "සැඟවුණු පූර්ව අදහස?",
        "options": [
          "pretpostavka",
          "zaključak",
          "metafora"
        ],
        "answer": 0,
        "explanation": "pretpostavka — ispravan odgovor"
      },
      {
        "prompt": "කියූ දෙය හා අඟවන දෙය වෙනස්ද?",
        "options": [
          "නැහැ",
          "ඔව්",
          "හැමවිටම එකමයි"
        ],
        "answer": 1,
        "explanation": "da — ispravan odgovor"
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l6",
    "unit": "C1 · Prezentacije i zahtevna pitanja",
    "title": "C1 · 6 · Prezentacije i zahtevna pitanja",
    "objective": "Izlagati složenu temu i odgovarati na kritička pitanja bez gubitka jasnoće.",
    "vocabulary": [
      {
        "word": "izlaganje",
        "reading": "ඉස්ලාගාන්‍යෙ",
        "meaning": "ඉදිරිපත් කිරීම",
        "example": "Izlaganje traje dvadeset minuta.",
        "translation": "ඉදිරිපත් කිරීම විනාඩි විස්සක් පවතී."
      },
      {
        "word": "publika",
        "reading": "පුබ්ලිකා",
        "meaning": "ප්‍රේක්ෂක පිරිස",
        "example": "Publika je postavila zahtevna pitanja.",
        "translation": "ප්‍රේක්ෂකයන් අභියෝගාත්මක ප්‍රශ්න ඇසූහ."
      },
      {
        "word": "teza",
        "reading": "තෙසා",
        "meaning": "මූලික තර්කය",
        "example": "Teza mora biti jasno predstavljena.",
        "translation": "මූලික තර්කය පැහැදිලිව ඉදිරිපත් කළ යුතුය."
      },
      {
        "word": "dopuna",
        "reading": "දොපුනා",
        "meaning": "අතිරේක පැහැදිලි කිරීම",
        "example": "Dopuna pojašnjava prethodni odgovor.",
        "translation": "අතිරේකය පෙර පිළිතුර පැහැදිලි කරයි."
      },
      {
        "word": "osvrnuti se",
        "reading": "ඔස්ව්ර්නුති සේ",
        "meaning": "අදහස් දැක්වීම",
        "example": "Osvrnuću se na taj komentar.",
        "translation": "එම අදහස ගැන මම අදහස් දක්වන්නම්."
      },
      {
        "word": "rezerva",
        "reading": "රෙසෙර්වා",
        "meaning": "සැකයක් / සීමාවක්",
        "example": "Razumem vašu rezervu.",
        "translation": "ඔබගේ සැකය මට වැටහේ."
      },
      {
        "word": "preformulisati",
        "reading": "ප්‍රෙෆොර්මුලිසාති",
        "meaning": "නැවත වචනගත කිරීම",
        "example": "Mogu da preformulišem odgovor.",
        "translation": "පිළිතුර නැවත වචනගත කළ හැක."
      },
      {
        "word": "sažet",
        "reading": "සාෂෙතො",
        "meaning": "කෙටි හා පැහැදිලි",
        "example": "Odgovor treba da bude sažet.",
        "translation": "පිළිතුර කෙටි හා පැහැදිලි විය යුතුය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Počnite glavnom tezom, zatim navedite dokaz i primer. Na teško pitanje odgovorite strukturisano: priznajte ograničenje, razjasnite pojam i obrazložite stav.",
    "examples": [
      {
        "sr": "Najpre ću predstaviti glavnu tezu.",
        "reading": "නායිප්‍රෙ චු ප්‍රෙද්ස්තාවිති ග්ලාව්නු තෙසු.",
        "si": "පළමුව ප්‍රධාන තර්කය ඉදිරිපත් කරමි."
      },
      {
        "sr": "Dopustite mi da pojasnim jednu pretpostavku.",
        "reading": "දොපුස්තිතෙ මි දා පොයාස්නිම් යෙද්නු ප්‍රෙත්පොස්තාව්කු.",
        "si": "එක් උපකල්පනයක් පැහැදිලි කිරීමට ඉඩ දෙන්න."
      },
      {
        "sr": "To je opravdana rezerva; podaci su još ograničeni.",
        "reading": "තො යේ ඔප්‍රාව්දානා රෙසෙර්වා; පොදත්සි සු යොෂ් ඔග්‍රානීචෙනි.",
        "si": "එය සාධාරණ සැකයකි; දත්ත තවම සීමිතය."
      },
      {
        "sr": "Ukratko, predlog ostaje održiv.",
        "reading": "උක්‍රාත්කො, ප්‍රෙද්ලොග් ඔස්තායේ ඔද්ර්ෂිව්.",
        "si": "කෙටියෙන්, යෝජනාව තවම ක්‍රියාත්මක කළ හැකිය."
      }
    ],
    "dialogue": [
      {
        "sr": "Kako biste odgovorili na kritiku metodologije?",
        "reading": "කාකො බිස්තෙ ඔද්ගොවොරිලි නා ක්‍රිතිකු මෙතොදොලොගියේ?",
        "si": "ක්‍රමවේදය පිළිබඳ විවේචනයකට පිළිතුරු දෙන්නේ කෙසේද?"
      },
      {
        "sr": "Najpre bih priznao ograničenje uzorka.",
        "reading": "නායිප්‍රෙ බිහ් ප්‍රිස්නාඔ ඔග්‍රානීචෙන්‍යෙ උසොර්කා.",
        "si": "පළමුව නියැදියේ සීමාව පිළිගනිමි."
      },
      {
        "sr": "Da li to menja vašu glavnu tezu?",
        "reading": "දා ලි තො මෙන්‍යා වාෂු ග්ලාව්නු තෙසු?",
        "si": "එය ඔබගේ ප්‍රධාන තර්කය වෙනස් කරනවාද?"
      },
      {
        "sr": "Ne u potpunosti, ali zahteva preciznije tumačenje.",
        "reading": "නෙ උ පොත්පුනොස්ති, අලි සාහ්තෙවා ප්‍රෙත්සිස්නියේ තුමාචෙන්‍යෙ.",
        "si": "සම්පූර්ණයෙන් නොවේ, නමුත් වඩා නිවැරදි අර්ථකථනයක් අවශ්‍යය."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno značenje: To je opravdana rezerva; podaci su još ograničeni.",
      "audio": "To je opravdana rezerva; podaci su još ograničeni.",
      "reading": "තො යේ ඔප්‍රාව්දානා රෙසෙර්වා; පොදත්සි සු යොෂ් ඔග්‍රානීචෙනි.",
      "options": [
        "එය සාධාරණ සැකයකි; දත්ත තවම සීමිතය.",
        "දත්ත තවම සීමිත බැවින් එය සාධාරණ සැකයකි.",
        "Nijedan odgovor nije tačan."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "ප්‍රධාන තර්කය?",
        "options": [
          "publika",
          "teza",
          "dopuna"
        ],
        "answer": 1,
        "explanation": "teza — ispravan odgovor"
      },
      {
        "prompt": "කෙටියෙන්?",
        "options": [
          "dvosmisleno",
          "uzdržano",
          "sažeto"
        ],
        "answer": 2,
        "explanation": "sažeto — ispravan odgovor"
      },
      {
        "prompt": "පෙර පිළිතුර පැහැදිලි කරන අතිරේකය?",
        "options": [
          "dopuna",
          "rezerva",
          "ton"
        ],
        "answer": 0,
        "explanation": "dopuna — ispravan odgovor"
      },
      {
        "prompt": "විවේචනයකට හොඳ ප්‍රතිචාරය?",
        "options": [
          "මාතෘකාව මාරු කිරීම",
          "පිළිගෙන සාක්ෂි සමඟ පැහැදිලි කිරීම",
          "ප්‍රශ්නය නොසලකා හැරීම"
        ],
        "answer": 1,
        "explanation": "පිළිගෙන සාක්ෂි සමඟ පැහැදිලි කිරීම — ispravan odgovor"
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l7",
    "unit": "C1 · Uređivanje i stilska doslednost",
    "title": "C1 · 7 · Uređivanje i stilska doslednost",
    "objective": "Uočiti stilske, logičke i gramatičke nedoslednosti i poboljšati tekst.",
    "vocabulary": [
      {
        "word": "doslednost",
        "reading": "දොස්ලෙද්නොස්ත්",
        "meaning": "අනුකූලතාව",
        "example": "Proverite terminološku doslednost.",
        "translation": "පාරිභාෂික අනුකූලතාව පරීක්ෂා කරන්න."
      },
      {
        "word": "redaktura",
        "reading": "රෙදාක්තුරා",
        "meaning": "සංස්කරණය",
        "example": "Redaktura poboljšava jasnoću.",
        "translation": "සංස්කරණය පැහැදිලි බව වැඩි කරයි."
      },
      {
        "word": "koherentnost",
        "reading": "කොහෙරෙන්ත්නොස්ත්",
        "meaning": "අදහස් සම්බන්ධතාව",
        "example": "Tekstu nedostaje koherentnost.",
        "translation": "පාඨයට අදහස් සම්බන්ධතාව අඩුය."
      },
      {
        "word": "suvišan",
        "reading": "සුවිෂාන්",
        "meaning": "අනවශ්‍ය",
        "example": "Izbacite suvišan detalj.",
        "translation": "අනවශ්‍ය විස්තරය ඉවත් කරන්න."
      },
      {
        "word": "dvosmislica",
        "reading": "ද්වොස්මිස්ලිත්සා",
        "meaning": "අර්ථ අපැහැදිලි බව",
        "example": "Uklonite svaku dvosmislicu iz teksta.",
        "translation": "පාඨයෙන් සෑම අර්ථ අපැහැදිලි බවක්ම ඉවත් කරන්න."
      },
      {
        "word": "struktura",
        "reading": "ස්ත්‍රුක්තුරා",
        "meaning": "ව්‍යුහය",
        "example": "Struktura teksta je jasna.",
        "translation": "පාඨයේ ව්‍යුහය පැහැදිලිය."
      },
      {
        "word": "prelaz",
        "reading": "ප්‍රෙලාස්",
        "meaning": "සංක්‍රාන්තිය",
        "example": "Potreban je bolji prelaz.",
        "translation": "වඩා හොඳ සංක්‍රාන්තියක් අවශ්‍යය."
      },
      {
        "word": "lektorisati",
        "reading": "ලෙක්තොරිසාති",
        "meaning": "භාෂා නිවැරදි කිරීම",
        "example": "Tekst treba lektorisati.",
        "translation": "පාඨය භාෂාමය ලෙස නිවැරදි කළ යුතුය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Dobar tekst ima doslednu terminologiju, logičan redosled i jasne prelaze. Uklonite ponavljanja i proverite da svaka tvrdnja ima jasnu vezu sa temom.",
    "examples": [
      {
        "sr": "Drugi pasus ponavlja već navedenu informaciju.",
        "reading": "ද්‍රුගි පාසුස් පොනව්ල්යා වෙච් නාවෙදෙනු ඉන්ෆොර්මාත්සියු.",
        "si": "දෙවන ඡේදය දැනටමත් සඳහන් කළ තොරතුර නැවත කියයි."
      },
      {
        "sr": "Ovaj prelaz čini argument koherentnijim.",
        "reading": "ඔවායි ප්‍රෙලාස් චිනි ආර්ගුමෙන්ත් කොහෙරෙන්ත්නියිම්.",
        "si": "මෙම සංක්‍රාන්තිය තර්කය වඩා සම්බන්ධ කරයි."
      },
      {
        "sr": "Terminologija mora ostati dosledna.",
        "reading": "තෙර්මින්ොලොගියා මොරා ඔස්තාති දොස්ලෙද්නා.",
        "si": "පාරිභාෂික භාවිතය අනුකූලව පැවතිය යුතුය."
      },
      {
        "sr": "Uklonio sam suvišne detalje.",
        "reading": "උක්ලොනියො සාම් සුවිෂ්නෙ දෙතාල්යෙ.",
        "si": "මම අනවශ්‍ය විස්තර ඉවත් කළෙමි."
      }
    ],
    "dialogue": [
      {
        "sr": "Možeš li da pregledaš završnu verziju?",
        "reading": "මොෂෙෂ් ලි දා ප්‍රෙග්ලෙදාෂ් සාව්ර්ෂ්නු වෙර්සියු?",
        "si": "අවසන් පිටපත සමාලෝචනය කළ හැකිද?"
      },
      {
        "sr": "Naravno. Prvo ću proveriti strukturu.",
        "reading": "නාරාව්නො. ප්‍ර්වො චු ප්‍රොවෙරිති ස්ත්‍රුක්තුරු.",
        "si": "අනිවාර්යයෙන්. පළමුව ව්‍යුහය පරීක්ෂා කරමි."
      },
      {
        "sr": "Obrati pažnju na ponavljanja i prelaze.",
        "reading": "ඔබ්‍රාති පාෂ්න්‍යු නා පොනව්ල්යාන්‍යා ඉ ප්‍රෙලාසෙ.",
        "si": "පුනරාවර්තන සහ සංක්‍රාන්ති ගැන අවධානය දෙන්න."
      },
      {
        "sr": "U redu, zatim ću uraditi lekturu.",
        "reading": "උ රෙදු, සාතිම් චු උරාදිති ලෙක්තුරු.",
        "si": "හරි, ඉන්පසු භාෂා නිවැරදි කිරීම කරමි."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno značenje: Terminologija mora ostati dosledna.",
      "audio": "Terminologija mora ostati dosledna.",
      "reading": "තෙර්මින්ොලොගියා මොරා ඔස්තාති දොස්ලෙද්නා.",
      "options": [
        "පාරිභාෂික වචන අඛණ්ඩව එකම අර්ථයෙන් භාවිත කළ යුතුය.",
        "පාරිභාෂික භාවිතය අනුකූලව පැවතිය යුතුය.",
        "Nijedan odgovor nije tačan."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "අනුකූලතාව?",
        "options": [
          "dvosmislica",
          "doslednost",
          "suvišak"
        ],
        "answer": 1,
        "explanation": "doslednost — ispravan odgovor"
      },
      {
        "prompt": "අදහස් සම්බන්ධතාව?",
        "options": [
          "ton",
          "uzorak",
          "koherentnost"
        ],
        "answer": 2,
        "explanation": "koherentnost — ispravan odgovor"
      },
      {
        "prompt": "අනවශ්‍ය?",
        "options": [
          "suvišan",
          "ključan",
          "precizan"
        ],
        "answer": 0,
        "explanation": "suvišan — ispravan odgovor"
      },
      {
        "prompt": "අවසන් භාෂා සංස්කරණය?",
        "options": [
          "prezentacija",
          "lektura",
          "hipoteza"
        ],
        "answer": 1,
        "explanation": "lektura — ispravan odgovor"
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l8",
    "unit": "C1 · Politike i analiza posledica",
    "title": "C1 · 8 · Politike i analiza posledica",
    "objective": "Proceniti predlog politike, interesne strane, rizike i neželjene posledice.",
    "vocabulary": [
      {
        "word": "mera",
        "reading": "මෙරා",
        "meaning": "ප්‍රතිපත්ති පියවර",
        "example": "Predložena mera je skupa.",
        "translation": "යෝජිත පියවර මිල අධිකය."
      },
      {
        "word": "zainteresovana strana",
        "reading": "සායින්ටෙරෙසොවානා ස්ත්‍රානා",
        "meaning": "පාර්ශ්වකරුවා",
        "example": "Svaka strana ima drugačiji interes.",
        "translation": "එක් එක් පාර්ශ්වයට වෙනස් අවශ්‍යතා ඇත."
      },
      {
        "word": "posledica",
        "reading": "පොස්ලෙදිත්සා",
        "meaning": "ප්‍රතිවිපාකය",
        "example": "Moguće su neželjene posledice.",
        "translation": "අනපේක්ෂිත ප්‍රතිවිපාක ඇති විය හැක."
      },
      {
        "word": "izvodljivost",
        "reading": "ඉස්වොද්ල්යීවොස්ත්",
        "meaning": "ක්‍රියාත්මක කළ හැකියාව",
        "example": "Izvodljivost treba proveriti.",
        "translation": "ක්‍රියාත්මක කළ හැකියාව පරීක්ෂා කළ යුතුය."
      },
      {
        "word": "trošak",
        "reading": "ත්‍රොෂාක්",
        "meaning": "වියදම",
        "example": "Troškovi su veći od procene.",
        "translation": "වියදම් ඇස්තමේන්තුවට වඩා වැඩිය."
      },
      {
        "word": "korist",
        "reading": "කොරිස්ත්",
        "meaning": "ප්‍රතිලාභය",
        "example": "Dugoročna korist je značajna.",
        "translation": "දිගුකාලීන ප්‍රතිලාභය සැලකිය යුතුය."
      },
      {
        "word": "ublažiti",
        "reading": "උබ්ලාෂිති",
        "meaning": "අඩු කිරීම",
        "example": "Plan može ublažiti rizik.",
        "translation": "සැලැස්ම අවදානම අඩු කළ හැක."
      },
      {
        "word": "procena uticaja",
        "reading": "ප්‍රොත්සෙනා උතිත්සායා",
        "meaning": "බලපෑම් ඇගයීම",
        "example": "Potrebna je procena uticaja.",
        "translation": "බලපෑම් ඇගයීමක් අවශ්‍යය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Pri analizi politike odvojite cilj od instrumenta. Uporedite kratkoročne i dugoročne efekte, interese različitih strana i moguće neželjene posledice.",
    "examples": [
      {
        "sr": "Predlog je izvodljiv, ali zahteva dodatna sredstva.",
        "reading": "ප්‍රෙද්ලොග් යේ ඉස්වොද්ල්යීව්, අලි සාහ්තෙවා දොදාත්නා ස්‍රෙද්ස්ත්වා.",
        "si": "යෝජනාව ක්‍රියාත්මක කළ හැකි නමුත් අමතර සම්පත් අවශ්‍යය."
      },
      {
        "sr": "Dugoročna korist mogla bi nadmašiti početni trošak.",
        "reading": "දුගොරොච්නා කොරිස්ත් මොග්ලා බි නාද්මාෂිති පොචෙත්නි ත්‍රොෂාක්.",
        "si": "දිගුකාලීන ප්‍රතිලාභය ආරම්භක වියදම ඉක්මවා යා හැක."
      },
      {
        "sr": "Potrebno je ublažiti rizik za ranjive grupe.",
        "reading": "පොත්‍රෙබ්නො යේ උබ්ලාෂිති රිසික් සා රාන්‍යිවෙ ග්‍රුපෙ.",
        "si": "අවදානමට ලක්විය හැකි කණ්ඩායම් සඳහා අවදානම අඩු කළ යුතුය."
      },
      {
        "sr": "Procena uticaja još nije završena.",
        "reading": "ප්‍රොත්සෙනා උතිත්සායා යොෂ් නියේ සාව්ර්ෂෙනා.",
        "si": "බලපෑම් ඇගයීම තවම අවසන් නැත."
      }
    ],
    "dialogue": [
      {
        "sr": "Koje su glavne koristi ove mere?",
        "reading": "කොයේ සු ග්ලාව්නෙ කොරිස්ති ඔවෙ මෙරෙ?",
        "si": "මෙම පියවරේ ප්‍රධාන ප්‍රතිලාභ මොනවාද?"
      },
      {
        "sr": "Smanjuje troškove na duži rok.",
        "reading": "ස්මාන්‍යුයෙ ත්‍රොෂ්කොවෙ නා දුෂි රොක්.",
        "si": "දිගුකාලීනව වියදම් අඩු කරයි."
      },
      {
        "sr": "A koje su moguće neželjene posledice?",
        "reading": "ආ කොයේ සු මොගුචෙ නෙෂෙල්යෙනෙ පොස්ලෙදිත්සේ?",
        "si": "අනපේක්ෂිත ප්‍රතිවිපාක මොනවාද?"
      },
      {
        "sr": "Neke grupe bi mogle imati ograničen pristup.",
        "reading": "නෙකෙ ග්‍රුපෙ බි මොග්ලෙ ඉමාති ඔග්‍රානීචෙන් ප්‍රිස්තුප්.",
        "si": "සමහර කණ්ඩායම්වලට සීමිත ප්‍රවේශයක් ලැබිය හැක."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno značenje: Predlog je izvodljiv, ali zahteva dodatna sredstva.",
      "audio": "Predlog je izvodljiv, ali zahteva dodatna sredstva.",
      "reading": "ප්‍රෙද්ලොග් යේ ඉස්වොද්ල්යීව්, අලි සාහ්තෙවා දොදාත්නා ස්‍රෙද්ස්ත්වා.",
      "options": [
        "යෝජනාව කළ හැකි නමුත් අමතර සම්පත් අවශ්‍යයි.",
        "Nijedan odgovor nije tačan.",
        "යෝජනාව ක්‍රියාත්මක කළ හැකි නමුත් අමතර සම්පත් අවශ්‍යය."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "ක්‍රියාත්මක කළ හැකියාව?",
        "options": [
          "posledica",
          "izvodljivost",
          "trošak"
        ],
        "answer": 1,
        "explanation": "izvodljivost — ispravan odgovor"
      },
      {
        "prompt": "ප්‍රතිවිපාකය?",
        "options": [
          "mera",
          "korist",
          "posledica"
        ],
        "answer": 2,
        "explanation": "posledica — ispravan odgovor"
      },
      {
        "prompt": "අවදානම අඩු කිරීම?",
        "options": [
          "ublažiti",
          "povećati",
          "zanemariti"
        ],
        "answer": 0,
        "explanation": "ublažiti — ispravan odgovor"
      },
      {
        "prompt": "ප්‍රතිපත්ති ඇගයීමේදී?",
        "options": [
          "එකම පාර්ශ්වය බැලීම",
          "විවිධ පාර්ශ්ව හා බලපෑම් සලකා බැලීම",
          "සාක්ෂි නොසලකා හැරීම"
        ],
        "answer": 1,
        "explanation": "විවිධ පාර්ශ්ව හා බලපෑම් සලකා බැලීම — ispravan odgovor"
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l9",
    "unit": "C1 · Složena profesionalna prepiska",
    "title": "C1 · 9 · Složena profesionalna prepiska",
    "objective": "Sastaviti diplomatične poruke, odgovore i obrazložene zahteve.",
    "vocabulary": [
      {
        "word": "prepiska",
        "reading": "ප්‍රෙපිස්කා",
        "meaning": "ලිපි හුවමාරුව",
        "example": "Prepiska je ostala profesionalna.",
        "translation": "ලිපි හුවමාරුව වෘත්තීය මට්ටමේ පැවතුණි."
      },
      {
        "word": "diplomatičan",
        "reading": "දිප්ලොමාතිචාන්",
        "meaning": "රාජ්‍යතාන්ත්‍රික / මෘදු",
        "example": "Odgovor treba da bude diplomatičan.",
        "translation": "පිළිතුර රාජ්‍යතාන්ත්‍රික විය යුතුය."
      },
      {
        "word": "obrazložiti",
        "reading": "ඔබ්‍රාස්ලොෂිති",
        "meaning": "හේතු දක්වා පැහැදිලි කිරීම",
        "example": "Molim vas da obrazložite odluku.",
        "translation": "තීරණය හේතු සහිතව පැහැදිලි කරන්න."
      },
      {
        "word": "rok",
        "reading": "රොක්",
        "meaning": "කාලසීමාව",
        "example": "Rok ističe u petak.",
        "translation": "කාලසීමාව සිකුරාදා අවසන් වේ."
      },
      {
        "word": "zahtev",
        "reading": "සාහ්තෙව්",
        "meaning": "ඉල්ලීම",
        "example": "Zahtev je razmotren.",
        "translation": "ඉල්ලීම සලකා බැලීය."
      },
      {
        "word": "prilog",
        "reading": "ප්‍රිලොග්",
        "meaning": "ඇමුණුම",
        "example": "Dokument je u prilogu.",
        "translation": "ලේඛනය ඇමුණුමේ ඇත."
      },
      {
        "word": "odložiti",
        "reading": "ඔද්ලොෂිති",
        "meaning": "කල් දැමීම",
        "example": "Sastanak moramo odložiti.",
        "translation": "රැස්වීම කල් දැමිය යුතුය."
      },
      {
        "word": "potvrda",
        "reading": "පොත්ව්ර්දා",
        "meaning": "තහවුරු කිරීම",
        "example": "Čekamo vašu potvrdu.",
        "translation": "ඔබගේ තහවුරු කිරීම බලාපොරොත්තු වෙමු."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U profesionalnoj prepisci navedite svrhu, relevantne činjenice i jasan sledeći korak. Neslaganje izrazite učtivo i ponudite rešenje.",
    "examples": [
      {
        "sr": "Zahvaljujem na detaljnom obrazloženju.",
        "reading": "සාහ්වාල්යුයෙම් නා දෙතාල්ය්නොම් ඔබ්‍රාස්ලොෂෙන්‍යු.",
        "si": "සවිස්තර පැහැදිලි කිරීම සඳහා ස්තුතියි."
      },
      {
        "sr": "Ljubazno vas molim da potvrdite prijem dokumenta.",
        "reading": "ල්යුබාස්නො වාස් මොලිම් දා පොත්ව්ර්දිටෙ ප්‍රියෙම් දොකුමෙන්තා.",
        "si": "ලේඛනය ලැබුණු බව කරුණාකර තහවුරු කරන්න."
      },
      {
        "sr": "Predlažem da rok produžimo do petka.",
        "reading": "ප්‍රෙද්ලාෂෙම් දා රොක් ප්‍රොදුෂිමො දො පෙත්කා.",
        "si": "කාලසීමාව සිකුරාදා දක්වා දිගු කරමු යැයි යෝජනා කරමි."
      },
      {
        "sr": "U prilogu dostavljam revidiranu verziju.",
        "reading": "උ ප්‍රිලොගු දොස්තාව්ල්යාම් රෙවිදිරානු වෙර්සියු.",
        "si": "සංශෝධිත පිටපත ඇමුණුමෙන් එවමි."
      }
    ],
    "dialogue": [
      {
        "sr": "Da li ste dobili naš zahtev?",
        "reading": "දා ලි ස්තෙ දොබිලි නාෂ් සාහ්තෙව්?",
        "si": "අපගේ ඉල්ලීම ලැබුණාද?"
      },
      {
        "sr": "Jesmo, razmotrićemo ga do četvrtka.",
        "reading": "යෙස්මො, රාස්මොත්‍රිචෙමො ගා දො චෙත්ව්ර්ත්කා.",
        "si": "ඔව්, බ්‍රහස්පතින්දා වන විට සලකා බලමු."
      },
      {
        "sr": "Bilo bi korisno da dobijemo obrazloženje.",
        "reading": "බිලො බි කොරිස්නො දා දොබියෙමො ඔබ්‍රාස්ලොෂෙන්‍යෙ.",
        "si": "හේතු පැහැදිලි කිරීමක් ලැබුණොත් ප්‍රයෝජනවත් වේ."
      },
      {
        "sr": "Naravno, poslaćemo ga uz revidirani dokument.",
        "reading": "නාරාව්නො, පොස්ලාචෙමො ගා උස් රෙවිදිරානි දොකුමෙන්ත්.",
        "si": "අනිවාර්යයෙන්, සංශෝධිත ලේඛනය සමඟ එවන්නම්."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno značenje: U prilogu dostavljam revidiranu verziju.",
      "audio": "U prilogu dostavljam revidiranu verziju.",
      "reading": "උ ප්‍රිලොගු දොස්තාව්ල්යාම් රෙවිදිරානු වෙර්සියු.",
      "options": [
        "සංශෝධිත පිටපත ඇමුණුමෙන් එවමි.",
        "සංශෝධිත පිටපත වෙනම තැපෑලකින් එවමි.",
        "Nijedan odgovor nije tačan."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "ලිපි හුවමාරුව?",
        "options": [
          "prilog",
          "prepiska",
          "rok"
        ],
        "answer": 1,
        "explanation": "prepiska — ispravan odgovor"
      },
      {
        "prompt": "හේතු සහිතව පැහැදිලි කරන්න?",
        "options": [
          "odložiti",
          "potvrditi",
          "obrazložiti"
        ],
        "answer": 2,
        "explanation": "obrazložiti — ispravan odgovor"
      },
      {
        "prompt": "කාලසීමාව?",
        "options": [
          "rok",
          "zahtev",
          "potvrda"
        ],
        "answer": 0,
        "explanation": "rok — ispravan odgovor"
      },
      {
        "prompt": "මෘදු/රාජ්‍යතාන්ත්‍රික පිළිතුර?",
        "options": [
          "dvosmislen",
          "diplomatičan",
          "nepristojan"
        ],
        "answer": 1,
        "explanation": "diplomatičan — ispravan odgovor"
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l10",
    "unit": "C1 · Integrisana C1 komunikacija",
    "title": "C1 · 10 · Integrisana C1 komunikacija",
    "objective": "Povezati slušanje, govor, čitanje i pisanje u zahtevnom profesionalnom zadatku.",
    "vocabulary": [
      {
        "word": "integrisati",
        "reading": "ඉන්ටෙග්‍රිසාති",
        "meaning": "ඒකාබද්ධ කිරීම",
        "example": "Integrisati različite izvore.",
        "translation": "විවිධ මූලාශ්‍ර ඒකාබද්ධ කරන්න."
      },
      {
        "word": "sinteza",
        "reading": "සින්තෙසා",
        "meaning": "සංශ්ලේෂණය",
        "example": "Sinteza povezuje glavne ideje.",
        "translation": "සංශ්ලේෂණය ප්‍රධාන අදහස් සම්බන්ධ කරයි."
      },
      {
        "word": "argumentovan",
        "reading": "ආර්ගුමෙන්තොවාන්",
        "meaning": "තර්කානුකූලව සහාය ලැබූ",
        "example": "Dajte argumentovan odgovor.",
        "translation": "තර්කානුකූල පිළිතුරක් දෙන්න."
      },
      {
        "word": "nijansiran",
        "reading": "න්‍යිආන්සිරාන්",
        "meaning": "සූක්ෂ්ම වෙනස්කම් සහිත",
        "example": "Ponudite nijansiran zaključak.",
        "translation": "සූක්ෂ්ම නිගමනයක් ඉදිරිපත් කරන්න."
      },
      {
        "word": "dosledno",
        "reading": "දොස්ලෙද්නො",
        "meaning": "අනුකූලව",
        "example": "Komunicirajte dosledno.",
        "translation": "අනුකූලව සන්නිවේදනය කරන්න."
      },
      {
        "word": "uverljivo",
        "reading": "උවෙර්ල්යීව්ො",
        "meaning": "ඒත්තුගන්වන ලෙස",
        "example": "Predstavite rezultate uverljivo.",
        "translation": "ප්‍රතිඵල ඒත්තුගන්වන ලෙස ඉදිරිපත් කරන්න."
      },
      {
        "word": "samostalno",
        "reading": "සාමොස්තාල්නො",
        "meaning": "ස්වාධීනව",
        "example": "Radite samostalno.",
        "translation": "ස්වාධීනව වැඩ කරන්න."
      },
      {
        "word": "sveobuhvatan",
        "reading": "ස්වෙඔබුහ්වාතාන්",
        "meaning": "සමස්තය ආවරණය කරන",
        "example": "Napravite sveobuhvatan pregled.",
        "translation": "සමස්ත සමාලෝචනයක් සකස් කරන්න."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Na C1 nivou povežite izvore, procenite pouzdanost i prilagodite registar publici. Zaključak treba da bude nijansiran, jasan i potkrepljen dokazima.",
    "examples": [
      {
        "sr": "Sinteza izvora otkriva nekoliko zajedničkih obrazaca.",
        "reading": "සින්තෙසා ඉස්වොරා ඔත්ක්‍රිවා නෙකොලිකො සායෙද්නිච්කිහ් ඔබ්‍රාසාත්සා.",
        "si": "මූලාශ්‍ර සංශ්ලේෂණයෙන් පොදු රටා කිහිපයක් හෙළි වේ."
      },
      {
        "sr": "Zaključak je nijansiran, ali jasno potkrepljen.",
        "reading": "සාක්ලුචාක් යේ න්‍යිආන්සිරාන්, අලි යාස්නො පොත්ක්‍රෙප්ල්යેન.",
        "si": "නිගමනය සියුම් නමුත් පැහැදිලි සාක්ෂි සහිතය."
      },
      {
        "sr": "Odgovor prilagodite stručnoj publici.",
        "reading": "ඔද්ගොවොර් ප්‍රිලාගොදිටෙ ස්ත්‍රුච්නොයි පුබ්ලිත්සි.",
        "si": "පිළිතුර විශේෂඥ ප්‍රේක්ෂකයන්ට ගැළපෙන්න සකස් කරන්න."
      },
      {
        "sr": "Sve veštine treba povezati u celinu.",
        "reading": "ස්වෙ වෙෂ්තිනෙ ත්‍රෙබා පොවෙසාති උ ත්සෙලිනු.",
        "si": "සියලු කුසලතා එක සමස්තයකට සම්බන්ධ කළ යුතුය."
      }
    ],
    "dialogue": [
      {
        "sr": "Kako ćete povezati nalaze iz tri izvora?",
        "reading": "කාකො චෙතෙ පොවෙසාති නාලාසෙ ඉස් ත්‍රි ඉස්වොරා?",
        "si": "මූලාශ්‍ර තුනේ සොයාගැනීම් සම්බන්ධ කරන්නේ කෙසේද?"
      },
      {
        "sr": "Uporediću ih i izdvojiti zajedničke obrasce.",
        "reading": "උපොරෙදිචු ඉහ් ඉ ඉස්ද්වොයිති සායෙද්නිච්කෙ ඔබ්‍රාස්ත්සේ.",
        "si": "ඒවා සසඳා පොදු රටා වෙන්කර දක්වමි."
      },
      {
        "sr": "Kako ćete predstaviti ograničenja?",
        "reading": "කාකො චෙතෙ ප්‍රෙද්ස්තාවිති ඔග්‍රානීචෙන්‍යා?",
        "si": "සීමා ඉදිරිපත් කරන්නේ කෙසේද?"
      },
      {
        "sr": "Jasno ću ih navesti i objasniti njihov uticaj.",
        "reading": "යාස්නො චු ඉහ් නාවෙස්ති ඉ ඔබ්යස්නිති න්‍යිහොව් උතිත්සායි.",
        "si": "ඒවා පැහැදිලිව සඳහන් කර බලපෑම විස්තර කරමි."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno značenje: Zaključak je nijansiran, ali jasno potkrepljen.",
      "audio": "Zaključak je nijansiran, ali jasno potkrepljen.",
      "reading": "සාක්ලුචාක් යේ න්‍යිආන්සිරාන්, අලි යාස්නො පොත්ක්‍රෙප්ල්යෙන්.",
      "options": [
        "නිගමනයට සූක්ෂ්ම අර්ථයක් තිබුණත් එය සාක්ෂි සහිතය.",
        "නිගමනය සියුම් නමුත් පැහැදිලි සාක්ෂි සහිතය.",
        "Nijedan odgovor nije tačan."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "සංශ්ලේෂණය?",
        "options": [
          "izolacija",
          "sinteza",
          "pauza"
        ],
        "answer": 1,
        "explanation": "sinteza — ispravan odgovor"
      },
      {
        "prompt": "සූක්ෂ්ම වෙනස්කම් සහිත?",
        "options": [
          "doslovan",
          "površan",
          "nijansiran"
        ],
        "answer": 2,
        "explanation": "nijansiran — ispravan odgovor"
      },
      {
        "prompt": "ඒත්තුගන්වන ලෙස?",
        "options": [
          "uverljivo",
          "nasumično",
          "nejasno"
        ],
        "answer": 0,
        "explanation": "uverljivo — ispravan odgovor"
      },
      {
        "prompt": "C1 සන්නිවේදනයේ වැදගත් දේ?",
        "options": [
          "වචන කටපාඩම් කිරීම පමණක්",
          "සාක්ෂි සහිත, ගැළපෙන හා සූක්ෂ්ම භාෂාව",
          "සන්දර්භය නොසලකා හැරීම"
        ],
        "answer": 1,
        "explanation": "සාක්ෂි සහිත, ගැළපෙන හා සූක්ෂ්ම භාෂාව — ispravan odgovor"
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l11",
    "unit": "C1 · Pregovori i postizanje saglasnosti",
    "title": "C1 · 11 · Pregovori i postizanje saglasnosti",
    "objective": "Pregovarati o prioritetima, praviti ustupke i postići uravnotežen dogovor.",
    "vocabulary": [
      {
        "word": "ustupak",
        "reading": "උස්තුපාක්",
        "meaning": "සහනයක් ලබාදීම",
        "example": "Ograničen ustupak može pomoći da se postigne dogovor.",
        "translation": "සීමිත සහනයක් ලබාදීම එකඟතාවකට පැමිණීමට උපකාරී විය හැක."
      },
      {
        "word": "kompromis",
        "reading": "කොම්ප්‍රොමිස්",
        "meaning": "සම්මුතිය",
        "example": "Spremni smo na ograničen ustupak.",
        "translation": "සීමිත සහනයක් ලබා දීමට අපි සූදානම්ය."
      },
      {
        "word": "pregovaranje",
        "reading": "ප්‍රෙගොවාරාන්‍යෙ",
        "meaning": "සාකච්ඡා කිරීම",
        "example": "Pregovaranje zahteva jasno razumevanje prioriteta obe strane.",
        "translation": "සාකච්ඡා කිරීම සඳහා දෙපාර්ශ්වයේ ප්‍රමුඛතා පැහැදිලිව තේරුම් ගැනීම අවශ්‍යය."
      },
      {
        "word": "uzajaman",
        "reading": "උසායාමාන්",
        "meaning": "අන්‍යෝන්‍ය",
        "example": "Predlog deluje izvodljivo za obe strane.",
        "translation": "යෝජනාව දෙපාර්ශ්වයටම ක්‍රියාත්මක කළ හැකි බව පෙනේ."
      },
      {
        "word": "prioritet",
        "reading": "ප්‍රියොරිතෙත්",
        "meaning": "ප්‍රමුඛතාව",
        "example": "U izveštaju se pojam „prioritet“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ප්‍රමුඛතාව” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "odnos koristi i troškova",
        "reading": "උස්තුපාන්‍යෙ",
        "meaning": "වාසි හා අවාසි අතර තේරීම",
        "example": "Svaki predlog uključuje odnos koristi i troškova.",
        "translation": "සෑම යෝජනාවකම වාසි හා අවාසි අතර තේරීමක් ඇත."
      },
      {
        "word": "saglasnost",
        "reading": "සාග්ලාස්නොස්ත්",
        "meaning": "එකඟතාව",
        "example": "Razumevanje pojma „saglasnost“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “එකඟතාව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "izvodljiv",
        "reading": "ඉස්වොද්ල්යීව්",
        "meaning": "ක්‍රියාත්මක කළ හැකි",
        "example": "U zaključku se jasno navodi kako se „izvodljiv“ primenjuje.",
        "translation": "නිගමනයේදී “ක්‍රියාත්මක කළ හැකි” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U pregovorima razlikujte stavove od interesa. Jasno navedite uslove, pravite srazmerne ustupke i sumirajte dogovorene tačke.",
    "examples": [
      {
        "sr": "Razuman kompromis mora uzeti u obzir prioritete obe strane.",
        "reading": "රාසුමාන් කොම්ප්‍රොමිස් මොරා උසෙති උ ඔබ්සීර් ප්‍රියොරිතෙතෙ ඔබෙ ස්ත්‍රානෙ.",
        "si": "සාධාරණ සම්මුතිය දෙපාර්ශ්වයේ ප්‍රමුඛතා සලකා බැලිය යුතුය."
      },
      {
        "sr": "Spremni smo na ograničen ustupak.",
        "reading": "ස්ප්‍රෙම්නි ස්මො නා ඔග්‍රානීචෙන් උස්තුපාක්.",
        "si": "සීමිත සහනයක් ලබා දීමට අපි සූදානම්ය."
      },
      {
        "sr": "Možemo li da se dogovorimo o postepenom pristupu?",
        "reading": "මොෂෙමො ලි දා සේ දොගොවොරිමො ඔ පොස්තෙපෙනොම් ප්‍රිස්තුපු?",
        "si": "අදියරෙන් අදියර ක්‍රමයකට එකඟ විය හැකිද?"
      },
      {
        "sr": "Predlog deluje izvodljivo za obe strane.",
        "reading": "ප්‍රෙද්ලොග් දෙලුයේ ඉස්වොද්ල්යීවො සා ඔබෙ ස්ත්‍රානෙ.",
        "si": "යෝජනාව දෙපාර්ශ්වයටම ක්‍රියාත්මක කළ හැකි බව පෙනේ."
      }
    ],
    "dialogue": [
      {
        "sr": "Šta bi ovaj dogovor učinilo prihvatljivim?",
        "reading": "ෂ්තා බි ඔවායි දොගොවොර් උචිනිලො ප්‍රිහ්වාත්ල්යීවිම්?",
        "si": "මෙම එකඟතාව පිළිගත හැකි වන්නේ කුමකින්ද?"
      },
      {
        "sr": "Jasniji rok i podela odgovornosti.",
        "reading": "යාස්නියි රොක් ඉ පොදෙලා ඔද්ගොවොර්නොස්ති.",
        "si": "පැහැදිලි කාලසීමාවක් සහ වගකීම් බෙදාහැරීම."
      },
      {
        "sr": "Možemo razmotriti postepeni kompromis.",
        "reading": "මොෂෙමො රාස්මොත්‍රිති පොස්තෙපෙනි කොම්ප්‍රොමිස්.",
        "si": "අදියරගත සම්මුතියක් සලකා බැලිය හැක."
      },
      {
        "sr": "Onda zabeležimo tačke oko kojih smo saglasni.",
        "reading": "ඔන්දා සාබෙලෙෂිමො තාච්කෙ ඔකො කොයිහ් ස්මො සාග්ලාස්නි.",
        "si": "එසේ නම් එකඟ වූ කරුණු සටහන් කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno značenje.",
      "audio": "The parties reached consensus after adjusting the deadline.",
      "reading": "දි පාර්ටීස් රීච්ඩ් කන්සෙන්සස් ආෆ්ටර් අජස්ටිං දි ඩෙඩ්ලයින්.",
      "options": [
        "The parties agreed on a deadline.",
        "කාලසීමාව සංශෝධනය කිරීමෙන් පසු පාර්ශ්ව එකඟතාවකට පැමිණියහ.",
        "Nijedan odgovor nije tačan."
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
        "explanation": "compromise — ispravan odgovor"
      },
      {
        "prompt": "A small amount given up to reach agreement?",
        "options": [
          "priority",
          "delay",
          "concession"
        ],
        "answer": 2,
        "explanation": "concession — ispravan odgovor"
      },
      {
        "prompt": "Agreement shared by a group?",
        "options": [
          "consensus",
          "conflict",
          "estimate"
        ],
        "answer": 0,
        "explanation": "consensus — ispravan odgovor"
      },
      {
        "prompt": "A realistic proposal is?",
        "options": [
          "ambiguous",
          "feasible",
          "unrelated"
        ],
        "answer": 1,
        "explanation": "feasible — ispravan odgovor"
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l12",
    "unit": "C1 · Procena rizika i neizvesnost",
    "title": "C1 · 12 · Procena rizika i neizvesnost",
    "objective": "Proceniti verovatnoću, uticaj i neizvesnost bez preuveličavanja predviđanja.",
    "vocabulary": [
      {
        "word": "verovatnoća",
        "reading": "වෙරොවත්නොචා",
        "meaning": "සිදුවීමේ හැකියාව",
        "example": "Verovatnoća je mala, ali je mogući uticaj značajan.",
        "translation": "සිදුවීමේ හැකියාව අඩු නමුත් ඇති විය හැකි බලපෑම සැලකිය යුතුය."
      },
      {
        "word": "ozbiljnost",
        "reading": "ඔස්බිල්ය්නොස්ත්",
        "meaning": "බරපතළකම",
        "example": "Treba definisati jasan prag za eskalaciju.",
        "translation": "පියවර ඉහළ නැංවීමේ පැහැදිලි සීමාවක් තීරණය කළ යුතුය."
      },
      {
        "word": "izloženost",
        "reading": "ඉස්ලොෂෙනොස්ත්",
        "meaning": "නිරාවරණය",
        "example": "Rezervni plan bi smanjio izloženost.",
        "translation": "විකල්ප සැලැස්මක් නිරාවරණය අඩු කරනු ඇත."
      },
      {
        "word": "ublažavanje",
        "reading": "උබ්ලාෂාවාන්‍යෙ",
        "meaning": "අවදානම අඩු කිරීම",
        "example": "Procena sadrži znatan stepen neizvesnosti.",
        "translation": "ඇස්තමේන්තුවේ සැලකිය යුතු අනිශ්චිතතාවක් ඇත."
      },
      {
        "word": "rezervni plan",
        "reading": "රෙසෙර්ව්නි ප්ලාන්",
        "meaning": "හදිසි විකල්ප සැලැස්ම",
        "example": "Rezervni plan određuje postupak ako se rizik ostvari.",
        "translation": "අවදානම සැබෑ වුවහොත් ගත යුතු පියවර හදිසි විකල්ප සැලැස්මෙන් දක්වයි."
      },
      {
        "word": "neizvesnost",
        "reading": "නෙඉස්වෙස්නොස්ත්",
        "meaning": "අනිශ්චිතතාව",
        "example": "Autori koriste izraz „neizvesnost“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “අනිශ්චිතතාව” යන පදය භාවිත කරති."
      },
      {
        "word": "prag",
        "reading": "ප්‍රාග්",
        "meaning": "සීමා අගය",
        "example": "Razumevanje pojma „prag“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “සීමා අගය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "otpornost",
        "reading": "ඔත්පොර්නොස්ත්",
        "meaning": "ඔරොත්තු දීමේ හැකියාව",
        "example": "U zaključku se jasno navodi kako se „otpornost“ primenjuje.",
        "translation": "නිගමනයේදී “ඔරොත්තු දීමේ හැකියාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Razdvojte verovatnoću od uticaja. Navedite pretpostavke, stepen pouzdanosti i moguće scenarije; ažurirajte procenu kada se pojave novi දොක්azi.",
    "examples": [
      {
        "sr": "Verovatnoća je mala, ali je mogući uticaj značajan.",
        "reading": "වෙරොවත්නොචා යේ මාලා, අලි යේ මොගුචි උතිත්සායි ස්නාචායාන්.",
        "si": "සිදුවීමේ හැකියාව අඩු නමුත් ඇති විය හැකි බලපෑම සැලකිය යුතුය."
      },
      {
        "sr": "Treba definisati jasan prag za eskalaciju.",
        "reading": "ත්‍රෙබා දෙෆිනිසාති යාසාන් ප්‍රාග් සා එස්කලාත්සියු.",
        "si": "පියවර ඉහළ නැංවීමේ පැහැදිලි සීමාවක් තීරණය කළ යුතුය."
      },
      {
        "sr": "Rezervni plan bi smanjio izloženost.",
        "reading": "රෙසෙර්ව්නි ප්ලාන් බි ස්මාන්‍යියො ඉස්ලොෂෙනොස්ත්.",
        "si": "විකල්ප සැලැස්මක් නිරාවරණය අඩු කරනු ඇත."
      },
      {
        "sr": "Procena sadrži znatan stepen neizvesnosti.",
        "reading": "ප්‍රොත්සෙනා සාද්ර්ෂි ස්නාතාන් ස්තෙපෙන් නෙඉස්වෙස්නොස්ති.",
        "si": "ඇස්තමේන්තුවේ සැලකිය යුතු අනිශ්චිතතාවක් ඇත."
      }
    ],
    "dialogue": [
      {
        "sr": "Koliko smo sigurni u ovu procenu?",
        "reading": "කොලිකො ස්මො සිගුර්නි උ ඔවු ප්‍රොත්සෙනු?",
        "si": "මෙම ඇස්තමේන්තුව ගැන අපට කොපමණ විශ්වාසයක් තිබේද?"
      },
      {
        "sr": "Umereno; neki podaci još nedostaju.",
        "reading": "උමෙරෙනො; නෙකි පොදත්සි යොෂ් නෙදොස්තායු.",
        "si": "මධ්‍යස්ථයි; දත්ත කිහිපයක් තවම අඩුයි."
      },
      {
        "sr": "Šta bi pokrenulo rezervni plan?",
        "reading": "ෂ්තා බි පොක්‍රෙනුලො රෙසෙර්ව්නි ප්ලාන්?",
        "si": "විකල්ප සැලැස්ම ක්‍රියාත්මක කරන්නේ කුමක් සිදු වුවහොත්ද?"
      },
      {
        "sr": "Trajan rast iznad dogovorenog praga.",
        "reading": "ත්‍රායාන් රාස්ත් ඉස්නාද් දොගොවොරෙනොග් ප්‍රාගා.",
        "si": "එකඟ වූ සීමාවට ඉහළින් අඛණ්ඩ වැඩිවීමක්."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno značenje.",
      "audio": "The probability is uncertain, so the team prepared an alternative plan.",
      "reading": "දි ප්‍රොබබිලිටි ඉස් අන්සර්ටන්, සෝ දි ටීම් ප්‍රිපෙයර්ඩ් ඇන් අල්ටර්නටිව් ප්ලෑන්.",
      "options": [
        "The team ignored the uncertainty.",
        "Nijedan odgovor nije tačan.",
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
        "explanation": "likelihood — ispravan odgovor"
      },
      {
        "prompt": "A backup arrangement?",
        "options": [
          "exposure",
          "estimate",
          "contingency"
        ],
        "answer": 2,
        "explanation": "contingency — ispravan odgovor"
      },
      {
        "prompt": "A boundary value?",
        "options": [
          "threshold",
          "resilience",
          "impact"
        ],
        "answer": 0,
        "explanation": "threshold — ispravan odgovor"
      },
      {
        "prompt": "Risk assessment should separate?",
        "options": [
          "facts and spelling",
          "likelihood and impact",
          "titles and names"
        ],
        "answer": 1,
        "explanation": "likelihood and impact — ispravan odgovor"
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l13",
    "unit": "C1 · Tumačenje podataka i statistički oprez",
    "title": "C1 · 13 · Tumačenje podataka i statistički oprez",
    "objective": "Tumačiti trendove, raspodele i poređenja uz prepoznavanje ograničenja podataka.",
    "vocabulary": [
      {
        "word": "raspodela",
        "reading": "රාස්පොදෙලා",
        "meaning": "ව්‍යාප්තිය",
        "example": "Medijana je manje osetljiva na ekstremne vrednosti.",
        "translation": "අන්ත අගයන් මධ්‍යස්ථ අගයට අඩු බලපෑමක් කරයි."
      },
      {
        "word": "medijana",
        "reading": "මෙදියානා",
        "meaning": "මධ්‍යස්ථ අගය",
        "example": "Veličina uzorka ograničava pouzdanost generalizacije.",
        "translation": "නියැදි ප්‍රමාණය සාමාන්‍ය නිගමනවල විශ්වාසය සීමා කරයි."
      },
      {
        "word": "prosek",
        "reading": "ප්‍රොසෙක්",
        "meaning": "සාමාන්‍යය",
        "example": "Trend je vidljiv tokom nekoliko perioda.",
        "translation": "කාල පරිච්ඡේද කිහිපයකම ප්‍රවණතාව පෙනේ."
      },
      {
        "word": "izuzetak",
        "reading": "ඉසුසෙතාක්",
        "meaning": "අසාමාන්‍ය දත්ත අගය",
        "example": "Statistička značajnost ne garantuje praktičnu vrednost.",
        "translation": "සංඛ්‍යානමය වැදගත්කම ප්‍රායෝගික වටිනාකම සහතික නොකරයි."
      },
      {
        "word": "veličina uzorka",
        "reading": "වෙලිචිනා උසොර්කා",
        "meaning": "නියැදි ප්‍රමාණය",
        "example": "U izveštaju se pojam „veličina uzorka“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “නියැදි ප්‍රමාණය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "varijansa",
        "reading": "වාරියාන්සා",
        "meaning": "විචලනය",
        "example": "Autori koriste izraz „varijansa“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “විචලනය” යන පදය භාවිත කරති."
      },
      {
        "word": "trend",
        "reading": "ත්‍රෙන්ද්",
        "meaning": "ප්‍රවණතාව",
        "example": "Razumevanje pojma „trend“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “ප්‍රවණතාව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "značajnost",
        "reading": "ස්නාචාය්නොස්ත්",
        "meaning": "සංඛ්‍යානමය වැදගත්කම",
        "example": "U zaključku se jasno navodi kako se „značajnost“ primenjuje.",
        "translation": "නිගමනයේදී “සංඛ්‍යානමය වැදගත්කම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Najpre opišite šta podaci pokazuju, pa tek onda zašto. Razlikujte prosek od medijane, korelaciju od uzročnosti i statističku značajnost od praktične važnosti.",
    "examples": [
      {
        "sr": "Medijana je manje osetljiva na ekstremne vrednosti.",
        "reading": "මෙදියානා යේ මාන්‍යෙ ඔසෙත්ල්යීවා නා එක්ස්ත්‍රෙම්නෙ වෙද්නොස්ති.",
        "si": "අන්ත අගයන් මධ්‍යස්ථ අගයට අඩු බලපෑමක් කරයි."
      },
      {
        "sr": "Veličina uzorka ograničava pouzdanost generalizacije.",
        "reading": "වෙලිචිනා උසොර්කා ඔග්‍රානීචාවා පොඋස්දානොස්ත් ජෙනෙරාලිසාත්සියේ.",
        "si": "නියැදි ප්‍රමාණය සාමාන්‍ය නිගමනවල විශ්වාසය සීමා කරයි."
      },
      {
        "sr": "Trend je vidljiv tokom nekoliko perioda.",
        "reading": "ත්‍රෙන්ද් යේ විද්ල්යීව් තොකොම් නෙකොලිකො පෙරියොදා.",
        "si": "කාල පරිච්ඡේද කිහිපයකම ප්‍රවණතාව පෙනේ."
      },
      {
        "sr": "Statistička značajnost ne garantuje praktičnu vrednost.",
        "reading": "ස්තතිස්තිච්කා ස්නාචාය්නොස්ත් නෙ ගարանතුයේ ප්‍රාක්තිච්නු වෙද්නොස්ත්.",
        "si": "සංඛ්‍යානමය වැදගත්කම ප්‍රායෝගික වටිනාකම සහතික නොකරයි."
      }
    ],
    "dialogue": [
      {
        "sr": "Zašto ste izabrali medijanu?",
        "reading": "සාෂ්තො ස්තෙ ඉස්අබ්‍රාලි මෙදියානු?",
        "si": "ඔබ මධ්‍යස්ථ අගය තෝරාගත්තේ ඇයි?"
      },
      {
        "sr": "Raspodela sadrži nekoliko ekstremnih vrednosti.",
        "reading": "රාස්පොදෙලා සාද්ර්ෂි නෙකොලිකො එක්ස්ත්‍රෙම්නිහ් වෙද්නොස්ති.",
        "si": "ව්‍යාප්තියේ අන්ත අගයන් කිහිපයක් තිබේ."
      },
      {
        "sr": "Možemo li da generalizujemo rezultat?",
        "reading": "මොෂෙමො ලි දා ජෙනෙරාලිසුයෙමො රෙසුල්තාත්?",
        "si": "ප්‍රතිඵලය සාමාන්‍යකරණය කළ හැකිද?"
      },
      {
        "sr": "Samo oprezno, jer je uzorak ograničen.",
        "reading": "සාමො ඔප්‍රෙස්නො, යෙර් යේ උසොරාක් ඔග්‍රානීචෙන්.",
        "si": "නියැදිය සීමිත නිසා ප්‍රවේශමෙන් පමණයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno značenje.",
      "audio": "The median was reported because several extreme observations distorted the average.",
      "reading": "දි මීඩියන් වොස් රිපෝර්ටඩ් බිකෝස් සෙවරල් එක්ස්ට්‍රීම් ඔබ්සර්වේෂන්ස් ඩිස්ටෝර්ටඩ් දි ඇවරේජ්.",
      "options": [
        "අන්ත නිරීක්ෂණ කිහිපයක් සාමාන්‍යය විකෘති කළ නිසා මධ්‍යස්ථ අගය වාර්තා කරන ලදී.",
        "The average was unaffected.",
        "Nijedan odgovor nije tačan."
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
        "explanation": "median — ispravan odgovor"
      },
      {
        "prompt": "An unusually distant observation?",
        "options": [
          "average",
          "distribution",
          "outlier"
        ],
        "answer": 2,
        "explanation": "outlier — ispravan odgovor"
      },
      {
        "prompt": "How many observations are included?",
        "options": [
          "sample size",
          "significance",
          "period"
        ],
        "answer": 0,
        "explanation": "sample size — ispravan odgovor"
      },
      {
        "prompt": "Statistical significance guarantees?",
        "options": [
          "causation",
          "not necessarily practical importance",
          "a large sample"
        ],
        "answer": 1,
        "explanation": "not necessarily practical importance — ispravan odgovor"
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l14",
    "unit": "C1 · Etičke dileme i profesionalno rasuđivanje",
    "title": "C1 · 14 · Etičke dileme i profesionalno rasuđivanje",
    "objective": "Razmatrati suprotstavljene vrednosti, poverljivost i odgovornost uz uravnoteženo rasuđivanje.",
    "vocabulary": [
      {
        "word": "integritet",
        "reading": "ඉන්ටෙග්‍රිතෙත්",
        "meaning": "අවංකභාවය",
        "example": "Transparentnost mora biti uravnotežena sa poverljivošću.",
        "translation": "විනිවිදභාවය රහස්‍යභාවය සමඟ සමබර කළ යුතුය."
      },
      {
        "word": "odgovornost",
        "reading": "ඔද්ගොවොර්නොස්ත්",
        "meaning": "වගවීම",
        "example": "Odluka zahteva nepristrasno profesionalno rasuđivanje.",
        "translation": "තීරණයට පක්ෂපාතී නොවන වෘත්තීය විනිශ්චයක් අවශ්‍යය."
      },
      {
        "word": "poverljivost",
        "reading": "පොවෙර්ල්යීවොස්ත්",
        "meaning": "රහස්‍යභාවය",
        "example": "Svaki sukob interesa treba prijaviti.",
        "translation": "ඕනෑම हित ගැටුමක් හෙළි කළ යුතුය."
      },
      {
        "word": "saglasnost",
        "reading": "සාග්ලාස්නොස්ත්",
        "meaning": "කැමැත්ත",
        "example": "Odgovornost podrazumeva objašnjenje razloga.",
        "translation": "වගවීමට තීරණයේ හේතු පැහැදිලි කිරීමද ඇතුළත්ය."
      },
      {
        "word": "sukob interesa",
        "reading": "සුකොබ් ඉන්ටෙරෙසා",
        "meaning": "हित ගැටුම",
        "example": "U izveštaju se pojam „sukob interesa“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “हित ගැටුම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "nepristrasan",
        "reading": "නෙප්‍රිස්ත්‍රාසාන්",
        "meaning": "පක්ෂපාතී නොවන",
        "example": "Autori koriste izraz „nepristrasan“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “පක්ෂපාතී නොවන” යන පදය භාවිත කරති."
      },
      {
        "word": "otkrivanje",
        "reading": "ඔත්ක්‍රිවාන්‍යෙ",
        "meaning": "හෙළිදරව් කිරීම",
        "example": "Razumevanje pojma „otkrivanje“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “හෙළිදරව් කිරීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "dilema",
        "reading": "දිලෙමා",
        "meaning": "සදාචාරාත්මක උභතෝකෝටිකය",
        "example": "U zaključku se jasno navodi kako se „dilema“ primenjuje.",
        "translation": "නිගමනයේදී “සදාචාරාත්මක උභතෝකෝටිකය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Identifikujte zainteresovane strane i suprotstavljene vrednosti. Objasnite posledice svake opcije, poštujte poverljivost i učinite obrazloženje odluke jasnim.",
    "examples": [
      {
        "sr": "Transparentnost mora biti uravnotežena sa poverljivošću.",
        "reading": "ත්‍රාන්ස්පාරෙන්ත්නොස්ත් මොරා බිති උරාව්නොතෙෂෙනා සා පොවෙර්ල්යීවොෂ්චු.",
        "si": "විනිවිදභාවය රහස්‍යභාවය සමඟ සමබර කළ යුතුය."
      },
      {
        "sr": "Odluka zahteva nepristrasno profesionalno rasuđivanje.",
        "reading": "ඔද්ලුකා සාහ්තෙවා නෙප්‍රිස්ත්‍රාස්නො ප්‍රොෆෙස්සියොනාල්නො රාසුජිවාන්‍යෙ.",
        "si": "තීරණයට පක්ෂපාතී නොවන වෘත්තීය විනිශ්චයක් අවශ්‍යය."
      },
      {
        "sr": "Svaki sukob interesa treba prijaviti.",
        "reading": "ස්වාකි සුකොබ් ඉන්ටෙරෙසා ත්‍රෙබා ප්‍රියාවිති.",
        "si": "ඕනෑම हित ගැටුමක් හෙළි කළ යුතුය."
      },
      {
        "sr": "Odgovornost podrazumeva objašnjenje razloga.",
        "reading": "ඔද්ගොවොර්නොස්ත් පොද්‍රාසුමෙවා ඔබ්යෂ්න්‍යෙන්‍යෙ රාස්ලොගා.",
        "si": "වගවීමට තීරණයේ හේතු පැහැදිලි කිරීමද ඇතුළත්ය."
      }
    ],
    "dialogue": [
      {
        "sr": "Da li svaki detalj treba da bude javan?",
        "reading": "දා ලි ස්වාකි දෙතාල් ත්‍රෙබා දා බුදෙ යාවාන්?",
        "si": "සෑම විස්තරයක්ම ප්‍රසිද්ධ කළ යුතුද?"
      },
      {
        "sr": "Ne ako bi otkrivanje narušilo opravdanu poverljivost.",
        "reading": "නෙ ආකො බි ඔත්ක්‍රිවාන්‍යෙ නාරුෂිලො ඔප්‍රාව්දානු පොවෙර්ල්යීවොස්ත්.",
        "si": "හෙළිදරව් කිරීම සාධාරණ රහස්‍යභාවය කඩ කරන්නේ නම් නොවේ."
      },
      {
        "sr": "Kako možemo očuvati odgovornost?",
        "reading": "කාකො මොෂෙමො ඔචුවාති ඔද්ගොවොර්නොස්ත්?",
        "si": "අපට වගවීම පවත්වාගත හැක්කේ කෙසේද?"
      },
      {
        "sr": "Tako što ćemo zabeležiti razloge i preispitati odluku.",
        "reading": "තාකො ෂ්තො චෙමො සාබෙලෙෂිති රාස්ලොගෙ ඉ ප්‍රෙඉස්පිතිති ඔද්ලුකු.",
        "si": "හේතු සටහන් කර තීරණය නැවත සලකා බැලීමෙන්."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno značenje.",
      "audio": "The panel documented its reasoning while protecting confidential information.",
      "reading": "දි පැනල් ඩොකියුමෙන්ටඩ් ඉට්ස් රීසනිං වයිල් ප්‍රොටෙක්ටිං කොන්ෆිඩෙන්ෂල් ඉන්ෆොමේෂන්.",
      "options": [
        "The panel published all private records.",
        "රහස්‍ය තොරතුරු ආරක්ෂා කරමින් මණ්ඩලය තීරණයේ හේතු ලේඛනගත කළේය.",
        "Nijedan odgovor nije tačan."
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
        "explanation": "accountability — ispravan odgovor"
      },
      {
        "prompt": "Keeping information private?",
        "options": [
          "disclosure",
          "dilemma",
          "confidentiality"
        ],
        "answer": 2,
        "explanation": "confidentiality — ispravan odgovor"
      },
      {
        "prompt": "A personal interest affecting judgement?",
        "options": [
          "conflict of interest",
          "consensus",
          "integrity"
        ],
        "answer": 0,
        "explanation": "conflict of interest — ispravan odgovor"
      },
      {
        "prompt": "Ethical judgement should consider?",
        "options": [
          "only convenience",
          "values and consequences",
          "rumours"
        ],
        "answer": 1,
        "explanation": "values and consequences — ispravan odgovor"
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l15",
    "unit": "C1 · Međukulturna komunikacija i pragmatika",
    "title": "C1 · 15 · Međukulturna komunikacija i pragmatika",
    "objective": "Prilagoditi komunikaciju kulturnim očekivanjima, kontekstu i implicitnom značenju.",
    "vocabulary": [
      {
        "word": "pragmatika",
        "reading": "ප්‍රාග්මාතිකා",
        "meaning": "භාෂා භාවිත සන්දර්භය",
        "example": "Izraz može imati implicitno značenje.",
        "translation": "එම ප්‍රකාශයට ව්‍යංග අර්ථයක් තිබිය හැක."
      },
      {
        "word": "implicitan",
        "reading": "ඉම්ප්ලිත්සිතාන්",
        "meaning": "අඟවන / ව්‍යංග",
        "example": "Pravila učtivosti razlikuju se u različitim kontekstima.",
        "translation": "ආචාරශීලීත්වයේ සම්මත සන්දර්භ අනුව වෙනස් වේ."
      },
      {
        "word": "konvencija",
        "reading": "කොන්වෙන්ත්සියා",
        "meaning": "සම්මත චාරිත්‍රය",
        "example": "Bolje je razjasniti nego pretpostavljati.",
        "translation": "අනුමාන කරනවාට වඩා පැහැදිලි කරගැනීම හොඳය."
      },
      {
        "word": "učtivost",
        "reading": "උච්තිවොස්ත්",
        "meaning": "ආචාරශීලීත්වය",
        "example": "Druga perspektiva može sprečiti nesporazum.",
        "translation": "වෙනස් දෘෂ්ටිකෝණයක් වැරදි අවබෝධය වළක්වාගත හැක."
      },
      {
        "word": "nesporazum",
        "reading": "නෙස්පොරසුම්",
        "meaning": "වැරදි අවබෝධය",
        "example": "U izveštaju se pojam „nesporazum“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “වැරදි අවබෝධය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "gest",
        "reading": "ගෙස්ත්",
        "meaning": "අංග චලනය",
        "example": "Autori koriste izraz „gest“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “අංග චලනය” යන පදය භාවිත කරති."
      },
      {
        "word": "prilagodljivost",
        "reading": "ප්‍රිලාගොද්ල්යීවොස්ත්",
        "meaning": "අනුවර්තනය වීමේ හැකියාව",
        "example": "Razumevanje pojma „prilagodljivost“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අනුවර්තනය වීමේ හැකියාව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "perspektiva",
        "reading": "පෙර්ස්පෙක්තිවා",
        "meaning": "දෘෂ්ටිකෝණය",
        "example": "U zaključku se jasno navodi kako se „perspektiva“ primenjuje.",
        "translation": "නිගමනයේදී “දෘෂ්ටිකෝණය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Ne tretirajte kulturne obrasce kao univerzalna pravila. Proverite razumevanje, posmatrajte kontekst i postavite učtivo pitanje kada izraz ili gest nije jasan.",
    "examples": [
      {
        "sr": "Izraz može imati implicitno značenje.",
        "reading": "ඉස්රාස් මොෂෙ ඉමාති ඉම්ප්ලිත්සිතනො ස්නාචෙන්‍යෙ.",
        "si": "එම ප්‍රකාශයට ව්‍යංග අර්ථයක් තිබිය හැක."
      },
      {
        "sr": "Pravila učtivosti razlikuju se u različitim kontekstima.",
        "reading": "ප්‍රාවිලා උච්තිවොස්ති රාස්ලිකුයු සේ උ රාස්ලිචිතිම් කොන්තෙක්ස්තිමා.",
        "si": "ආචාරශීලීත්වයේ සම්මත සන්දර්භ අනුව වෙනස් වේ."
      },
      {
        "sr": "Bolje je razjasniti nego pretpostavljati.",
        "reading": "බොල්යෙ යේ රාස්යාස්නිති නෙගො ප්‍රෙත්පොස්තාව්ල්යාති.",
        "si": "අනුමාන කරනවාට වඩා පැහැදිලි කරගැනීම හොඳය."
      },
      {
        "sr": "Druga perspektiva može sprečiti nesporazum.",
        "reading": "ද්‍රුගා පෙර්ස්පෙක්තිවා මොෂෙ ස්ප්‍රෙචිති නෙස්පොරසුම්.",
        "si": "වෙනස් දෘෂ්ටිකෝණයක් වැරදි අවබෝධය වළක්වාගත හැක."
      }
    ],
    "dialogue": [
      {
        "sr": "Nisam siguran da sam razumeo implikaciju.",
        "reading": "නිසාම් සිගුරාන් දා සාම් රාසුමෙඔ ඉම්ප්ලිත්සාත්සියු.",
        "si": "එහි අඟවන අදහස මට හරියට වැටහුණාදැයි විශ්වාස නැහැ."
      },
      {
        "sr": "Mislio sam to kao učtiv predlog, a ne kao zahtev.",
        "reading": "මිස්ලියො සාම් තො කාඔ උච්තිව් ප්‍රෙද්ලොග්, අ නෙ කාඔ සාහ්තෙව්.",
        "si": "එය ඉල්ලීමක් නොව ආචාරශීලී යෝජනාවක් ලෙස අදහස් කළෙමි."
      },
      {
        "sr": "Hvala vam što ste razjasnili kontekst.",
        "reading": "හ්වාලා වාම් ෂ්තො ස්තෙ රාස්යාස්නිලි කොන්තෙක්ස්ත්.",
        "si": "සන්දර්භය පැහැදිලි කළාට ස්තුතියි."
      },
      {
        "sr": "Naravno; cenim vaše pitanje.",
        "reading": "නාරාව්නො; ත්සෙනිම් වාෂෙ පිත්න්‍යෙ.",
        "si": "අනිවාර්යයෙන්; ඔබගේ ප්‍රශ්නය අගය කරමි."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno značenje.",
      "audio": "The speaker used an indirect phrase as a courteous suggestion rather than a firm instruction.",
      "reading": "දි ස්පීකර් යූස්ඩ් ඇන් ඉන්ඩිරෙක්ට් ෆ්‍රේස් ඇස් අ කර්ටියස් සජෙෂන් රදර් දැන් අ ෆර්ම් ඉන්ස්ට්‍රක්ෂන්.",
      "options": [
        "The speaker issued a strict order.",
        "Nijedan odgovor nije tačan.",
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
        "explanation": "implicit — ispravan odgovor"
      },
      {
        "prompt": "A polite social practice?",
        "options": [
          "variance",
          "deadline",
          "convention"
        ],
        "answer": 2,
        "explanation": "convention — ispravan odgovor"
      },
      {
        "prompt": "A movement used to communicate?",
        "options": [
          "gesture",
          "sample",
          "trend"
        ],
        "answer": 0,
        "explanation": "gesture — ispravan odgovor"
      },
      {
        "prompt": "When uncertain about meaning, it is best to?",
        "options": [
          "assume immediately",
          "ask respectfully",
          "ignore context"
        ],
        "answer": 1,
        "explanation": "ask respectfully — ispravan odgovor"
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l16",
    "unit": "C1 · Složena rečenična struktura i kohezija",
    "title": "C1 · 16 · Složena rečenična struktura i kohezija",
    "objective": "Koristiti zavisne konstrukcije, ustupne veznike i kohezivna sredstva za precizno razvijanje argumenata.",
    "vocabulary": [
      {
        "word": "dok",
        "reading": "දොක්",
        "meaning": "එසේ වුවද / අතර",
        "example": "Dok je prvi predlog jeftiniji, drugi je pouzdaniji.",
        "translation": "පළමු යෝජනාව ලාභදායී වුවද දෙවැන්න වඩා විශ්වාසදායකය."
      },
      {
        "word": "ipak",
        "reading": "ඉපාක්",
        "meaning": "එසේ වුවත්",
        "example": "Plan može da se nastavi pod uslovom da se obezbedi finansiranje.",
        "translation": "අරමුදල් තහවුරු කළහොත් සැලැස්ම ඉදිරියට යා හැක."
      },
      {
        "word": "pod uslovom da",
        "reading": "පොද් උස්ලොවොම් දා",
        "meaning": "එම කොන්දේසිය මත",
        "example": "Dokazi su bili nepotpuni; ipak, oprezan zaključak bio je moguć.",
        "translation": "සාක්ෂි අසම්පූර්ණ වුවත් ප්‍රවේශම් නිගමනයක් කළ හැකි විය."
      },
      {
        "word": "shodno tome",
        "reading": "ෂොද්නො තොමෙ",
        "meaning": "එහි ප්‍රතිඵලයක් ලෙස",
        "example": "Postupak je pojednostavljen, čime su smanjena kašnjenja.",
        "translation": "ක්‍රියාවලිය සරල කිරීමෙන් ප්‍රමාද අඩු විය."
      },
      {
        "word": "mada",
        "reading": "මාදා",
        "meaning": "එසේ වුවද",
        "example": "U izveštaju se pojam „mada“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “එසේ වුවද” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "time",
        "reading": "තිමෙ",
        "meaning": "එමඟින්",
        "example": "Autori koriste izraz „time“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “එමඟින්” යන පදය භාවිත කරති."
      },
      {
        "word": "uprkos",
        "reading": "උප්ර්කොස්",
        "meaning": "නොතකා",
        "example": "Razumevanje pojma „uprkos“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “නොතකා” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "kohezija",
        "reading": "කොහෙසියා",
        "meaning": "පාඨ සම්බන්ධතාව",
        "example": "U zaključku se jasno navodi kako se „kohezija“ primenjuje.",
        "translation": "නිගමනයේදී “පාඨ සම්බන්ධතාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Koristite zavisne rečenice za uzrok, suprotnost i uslov. Neka upućivanje bude jasno, menjajte dužinu rečenica i obezbedite da svaki pasus razvija povezanu ideju.",
    "examples": [
      {
        "sr": "Dok je prva opcija jeftinija, druga je pouzdanija.",
        "reading": "දොක් යේ ප්‍ර්වා ඔප්ත්සියා යෙෆ්තිනියා, ද්‍රුගා යේ පොඋස්දානියා.",
        "si": "පළමු විකල්පය ලාභදායී වුවද දෙවැන්න වඩා විශ්වාසදායකය."
      },
      {
        "sr": "Plan može da se nastavi pod uslovom da se obezbedi finansiranje.",
        "reading": "ප්ලාන් මොෂෙ දා සේ නාස්තාවි පොද් උස්ලොවොම් දා සේ ඔබෙස්බෙදි ෆිනාන්සිරාන්‍යෙ.",
        "si": "අරමුදල් තහවුරු කළහොත් සැලැස්ම ඉදිරියට යා හැක."
      },
      {
        "sr": "Dokazi su bili nepotpuni; ipak, oprezan zaključak bio je moguć.",
        "reading": "දොකාසි සු බිලි නෙපොත්පුනි; ඉපාක්, ඔප්‍රෙසාන් සාක්ලුචාක් බියො යේ මොගුච්.",
        "si": "සාක්ෂි අසම්පූර්ණ වුවත් ප්‍රවේශම් නිගමනයක් කළ හැකි විය."
      },
      {
        "sr": "Postupak je pojednostavljen, čime su smanjena kašnjenja.",
        "reading": "පොස්තුපාක් යේ පොයෙද්නොස්තාව්ල්යෙන්, චිමෙ සු ස්මාන්‍යෙනා කාෂ්න්‍යෙන්‍යා.",
        "si": "ක්‍රියාවලිය සරල කිරීමෙන් ප්‍රමාද අඩු විය."
      }
    ],
    "dialogue": [
      {
        "sr": "Može li projekat da se nastavi uprkos kašnjenju?",
        "reading": "මොෂෙ ලි ප්‍රොයෙකාත් දා සේ නාස්තාවි උප්ර්කොස් කාෂ්න්‍යෙන්‍යු?",
        "si": "ප්‍රමාදය තිබුණත් ව්‍යාපෘතිය ඉදිරියට යා හැකිද?"
      },
      {
        "sr": "Da, pod uslovom da se odobri izmenjeni raspored.",
        "reading": "දා, පොද් උස්ලොවොම් දා සේ ඔදොබ්‍රි ඉස්මෙන්‍යෙනි රාස්පොරෙද්.",
        "si": "සංශෝධිත කාලසටහන අනුමත කළහොත් ඔව්."
      },
      {
        "sr": "Ipak, trebalo bi da objasnimo posledice.",
        "reading": "ඉපාක්, ත්‍රෙබාලො බි දා ඔබ්යස්නිමො පොස්ලෙදිත්සේ.",
        "si": "එසේ වුවත් ප්‍රතිවිපාක පැහැදිලි කළ යුතුය."
      },
      {
        "sr": "Slažem se; tako će odluka biti transparentnija.",
        "reading": "ස්ලාෂෙම් සේ; තාකො චෙ ඔද්ලුකා බිති ත්‍රාන්ස්පාරෙන්ත්නියා.",
        "si": "එකඟයි; මෙය තීරණය වඩා විනිවිදභාවයෙන් යුක්ත කරයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno značenje.",
      "audio": "The plan may continue provided that the revised schedule is approved; nevertheless, the delay must be explained.",
      "reading": "දි ප්ලෑන් මේ කන්ටිනියු ප්‍රොවයිඩඩ් දැට් දි රිවයිස්ඩ් ස්කෙජුල් ඉස් අප්‍රූව්ඩ්; නෙවර්දලෙස්, දි ඩිලේ මස්ට් බී එක්ස්ප්ලේන්ඩ්.",
      "options": [
        "සංශෝධිත කාලසටහන අනුමත කළහොත් සැලැස්ම ඉදිරියට යා හැකි නමුත් ප්‍රමාදය පැහැදිලි කළ යුතුය.",
        "The delay automatically cancels the plan.",
        "Nijedan odgovor nije tačan."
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
        "explanation": "provided that — ispravan odgovor"
      },
      {
        "prompt": "Shows contrast despite something?",
        "options": [
          "thereby",
          "consequently",
          "nevertheless"
        ],
        "answer": 2,
        "explanation": "nevertheless — ispravan odgovor"
      },
      {
        "prompt": "Shows result or effect?",
        "options": [
          "consequently",
          "whereas",
          "albeit"
        ],
        "answer": 0,
        "explanation": "consequently — ispravan odgovor"
      },
      {
        "prompt": "Textual connection between parts?",
        "options": [
          "variance",
          "cohesion",
          "exposure"
        ],
        "answer": 1,
        "explanation": "cohesion — ispravan odgovor"
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l17",
    "unit": "C1 · Posredovanje i rešavanje neslaganja",
    "title": "C1 · 17 · Posredovanje i rešavanje neslaganja",
    "objective": "Preformulisati suprotstavljena gledišta, prepoznati zajedničke interese i usmeriti razgovor ka konstruktivnom rešenju.",
    "vocabulary": [
      {
        "word": "posredovati",
        "reading": "පොස්රෙදොවාති",
        "meaning": "මැදිහත් වීම",
        "example": "Dozvolite da parafraziram vašu zabrinutost kako bih proverio razumevanje.",
        "translation": "මගේ අවබෝධය පරීක්ෂා කිරීමට ඔබගේ ගැටලුව වෙනත් වචනවලින් කියන්නම්."
      },
      {
        "word": "pomiriti",
        "reading": "පොමිරිති",
        "meaning": "සමථයකට පත් කිරීම",
        "example": "Čini se da oba tima imaju zajednički interes.",
        "translation": "කණ්ඩායම් දෙකම පොදු අවශ්‍යතාවක් බෙදාගන්නා බව පෙනේ."
      },
      {
        "word": "pritužba",
        "reading": "ප්‍රිතුෂ්බා",
        "meaning": "පැමිණිල්ල / අසතුට",
        "example": "Pre donošenja odluke trebalo bi smiriti raspravu.",
        "translation": "තීරණය කිරීමට පෙර සාකච්ඡාවේ උණුසුම අඩු කළ යුතුය."
      },
      {
        "word": "olakšati",
        "reading": "ඔලාක්ෂාති",
        "meaning": "පහසුකම් සැලසීම",
        "example": "Trajno rešenje zahteva jasne naredne korake.",
        "translation": "දිගුකාලීන විසඳුමකට පැහැදිලි පසු විපරමක් අවශ්‍යය."
      },
      {
        "word": "parafrazirati",
        "reading": "පාරාෆ්‍රාසිරාති",
        "meaning": "වෙනත් වචනවලින් කීම",
        "example": "U izveštaju se pojam „parafrazirati“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “වෙනත් වචනවලින් කීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "zajednički osnov",
        "reading": "සායෙද්නිච්කි ඔස්නොව්",
        "meaning": "පොදු එකඟතාව",
        "example": "Autori koriste izraz „zajednički osnov“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “පොදු එකඟතාව” යන පදය භාවිත කරති."
      },
      {
        "word": "smiriti sukob",
        "reading": "ස්මිරිති සුකොබ්",
        "meaning": "ගැටුමේ උණුසුම අඩු කිරීම",
        "example": "Posrednik pokušava da smiri sukob pre nastavka razgovora.",
        "translation": "සාකච්ඡාව ඉදිරියට ගෙන යාමට පෙර මැදිහත්කරු ගැටුමේ උණුසුම අඩු කිරීමට උත්සාහ කරයි."
      },
      {
        "word": "rešenje",
        "reading": "රෙෂෙන්‍යෙ",
        "meaning": "විසඳුම",
        "example": "U zaključku se jasno navodi kako se „rešenje“ primenjuje.",
        "translation": "නිගමනයේදී “විසඳුම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Posrednik neutralno parafrazira svaki stav, proverava razumevanje i razdvaja ljude od problema. Izbegavajte okrivljavanje; pozovite učesnike da predlože opcije i potvrdite naredne korake.",
    "examples": [
      {
        "sr": "Dozvolite da parafraziram vašu zabrinutost kako bih proverio razumevanje.",
        "reading": "දොස්වොලිතෙ දා පාරාෆ්‍රාසිරාම් වාෂු සාබ්‍රිනුතොස්ත් කාකො බිහ් ප්‍රොවෙරියො රාසුමෙවාන්‍යෙ.",
        "si": "මගේ අවබෝධය පරීක්ෂා කිරීමට ඔබගේ ගැටලුව වෙනත් වචනවලින් කියන්නම්."
      },
      {
        "sr": "Čini se da oba tima imaju zajednički interes.",
        "reading": "චිනි සේ දා ඔබා තීමා ඉමායු සායෙද්නිච්කි ඉන්ටෙරෙස්.",
        "si": "කණ්ඩායම් දෙකම පොදු අවශ්‍යතාවක් බෙදාගන්නා බව පෙනේ."
      },
      {
        "sr": "Pre donošenja odluke trebalo bi smiriti raspravu.",
        "reading": "ප්‍රෙ දොනොෂෙන්‍යා ඔද්ලුකෙ ත්‍රෙබාලො බි ස්මිරිති රාස්ප්‍රාවු.",
        "si": "තීරණය කිරීමට පෙර සාකච්ඡාවේ උණුසුම අඩු කළ යුතුය."
      },
      {
        "sr": "Trajno rešenje zahteva jasne naredne korake.",
        "reading": "ත්‍රාය්නො රෙෂෙන්‍යෙ සාහ්තෙවා යාස්නෙ නාරෙද්නෙ කොරකෙ.",
        "si": "දිගුකාලීන විසඳුමකට පැහැදිලි පසු විපරමක් අවශ්‍යය."
      }
    ],
    "dialogue": [
      {
        "sr": "Obe strane smatraju da njihove brige nisu saslušane.",
        "reading": "ඔබෙ ස්ත්‍රානෙ ස්මාත්‍රායු දා න්‍යිහොවෙ බ්‍රිගෙ නිසු සාස්ලුෂානෙ.",
        "si": "දෙපාර්ශ්වයම තම ගැටලු නොසලකා හැර ඇති බව සිතයි."
      },
      {
        "sr": "Hajde da utvrdimo šta je zajedničko obema stranama.",
        "reading": "හායිදෙ දා උත්ව්ර්දිමො ෂ්තා යේ සායෙද්නිච්කො ඔබෙමා ස්ත්‍රානාමා.",
        "si": "දෙපාර්ශ්වයම බෙදාගන්නා ගැටලුව හඳුනාගනිමු."
      },
      {
        "sr": "Obe strane žele predvidljiv postupak.",
        "reading": "ඔබෙ ස්ත්‍රානෙ ෂෙලෙ ප්‍රෙද්විද්ල්යීව් පොස්තුපාක්.",
        "si": "අප දෙපාර්ශ්වයටම පුරෝකථනය කළ හැකි ක්‍රියාවලියක් අවශ්‍යය."
      },
      {
        "sr": "To nam daje osnovu za rešenje.",
        "reading": "තො නාම් දායේ ඔස්නොවු සා රෙෂෙන්‍යෙ.",
        "si": "එය විසඳුමකට පදනමක් සපයයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno značenje.",
      "audio": "The mediator restated both concerns neutrally and identified a shared interest in a predictable process.",
      "reading": "දි මීඩියේටර් රිස්ටේටඩ් බෝත් කන්සර්න්ස් නියුට්‍රලි ඇන්ඩ් අයිඩෙන්ටිෆයිඩ් අ ෂෙයර්ඩ් ඉන්ටරෙස්ට් ඉන් අ ප්‍රිඩික්ටබල් ප්‍රොසෙස්.",
      "options": [
        "The mediator blamed one side.",
        "මැදිහත්කරු ගැටලු දෙකම මධ්‍යස්ථව නැවත කියා පොදු අවශ්‍යතාවක් හඳුනාගත්තේය.",
        "Nijedan odgovor nije tačan."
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
        "explanation": "paraphrase — ispravan odgovor"
      },
      {
        "prompt": "A shared area of agreement?",
        "options": [
          "grievance",
          "deadline",
          "common ground"
        ],
        "answer": 2,
        "explanation": "common ground — ispravan odgovor"
      },
      {
        "prompt": "To calm a tense discussion?",
        "options": [
          "de-escalate",
          "intensify",
          "withdraw"
        ],
        "answer": 0,
        "explanation": "de-escalate — ispravan odgovor"
      },
      {
        "prompt": "A mediator should?",
        "options": [
          "assign blame",
          "listen and restate neutrally",
          "choose a side"
        ],
        "answer": 1,
        "explanation": "listen and restate neutrally — ispravan odgovor"
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l18",
    "unit": "C1 · Dizajn istraživanja i kvalitet දොක්aza",
    "title": "C1 · 18 · Dizajn istraživanja i kvalitet dokaza",
    "objective": "Procenite dizajn istraživanja, pristrasnost, pouzdanost i snagu potkrepljujućih dokaza.",
    "vocabulary": [
      {
        "word": "validnost",
        "reading": "වාලිද්නොස්ත්",
        "meaning": "වලංගුභාවය",
        "example": "Metod je ponovljiv, ali njegova validnost ostaje neizvesna.",
        "translation": "ක්‍රමය නැවත කළ හැකි නමුත් එහි වලංගුභාවය තවම අනිශ්චිතය."
      },
      {
        "word": "pouzdanost",
        "reading": "පොඋස්දානොස්ත්",
        "meaning": "විශ්වසනීයත්වය",
        "example": "Reprezentativan uzorak jača dokaznu osnovu.",
        "translation": "නියෝජිත නියැදියක් සාක්ෂි පදනම ශක්තිමත් කරයි."
      },
      {
        "word": "ponovljiv",
        "reading": "පොනොව්ල්යීව්",
        "meaning": "නැවත කළ හැකි",
        "example": "Moguću pristrasnost treba jasno navesti.",
        "translation": "හැකි පක්ෂපාතීත්වය පැහැදිලිව හෙළි කළ යුතුය."
      },
      {
        "word": "pristrasnost",
        "reading": "ප්‍රිස්ත්‍රාස්නොස්ත්",
        "meaning": "පක්ෂපාතීත්වය",
        "example": "Recenzija može otkriti slabosti u dizajnu.",
        "translation": "සම-විශේෂඥ සමාලෝචනයෙන් සැලසුමේ දුර්වලතා හඳුනාගත හැක."
      },
      {
        "word": "reprezentativan",
        "reading": "රෙප්‍රෙසෙන්තාතිවාන්",
        "meaning": "නියෝජිත",
        "example": "U izveštaju se pojam „reprezentativan“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “නියෝජිත” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "metod",
        "reading": "මෙතොද්",
        "meaning": "ක්‍රමය",
        "example": "Autori koriste izraz „metod“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ක්‍රමය” යන පදය භාවිත කරති."
      },
      {
        "word": "dokazna osnova",
        "reading": "දොකාස්නා ඔස්නොවා",
        "meaning": "සාක්ෂි පදනම",
        "example": "Razumevanje pojma „dokazna osnova“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “සාක්ෂි පදනම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "recenzija",
        "reading": "රෙත්සෙන්සියා",
        "meaning": "සම-විශේෂඥ සමාලෝචනය",
        "example": "U zaključku se jasno navodi kako se „recenzija“ primenjuje.",
        "translation": "නිගමනයේදී “සම-විශේෂඥ සමාලෝචනය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Proverite kako su දොක්azi prikupljeni, da li je uzorak reprezentativan i da li se metod može ponoviti. Razlikujte pouzdanost od validnosti i navedite moguću pristrasnost.",
    "examples": [
      {
        "sr": "Metod je ponovljiv, ali njegova validnost ostaje neizvesna.",
        "reading": "මෙතොද් යේ පොනොව්ල්යීව්, අලි න්‍යෙගොවා වාලිද්නොස්ත් ඔස්තායේ නෙඉස්වෙස්නා.",
        "si": "ක්‍රමය නැවත කළ හැකි නමුත් එහි වලංගුභාවය තවම අනිශ්චිතය."
      },
      {
        "sr": "Reprezentativan uzorak jača dokaznu osnovu.",
        "reading": "රෙප්‍රෙසෙන්තාතිවාන් උසොරාක් යාචා දොකාස්නු ඔස්නොවු.",
        "si": "නියෝජිත නියැදියක් සාක්ෂි පදනම ශක්තිමත් කරයි."
      },
      {
        "sr": "Moguću pristrasnost treba jasno navesti.",
        "reading": "මොගුචු ප්‍රිස්ත්‍රාස්නොස්ත් ත්‍රෙබා යාස්නො නාවෙස්ති.",
        "si": "හැකි පක්ෂපාතීත්වය පැහැදිලිව හෙළි කළ යුතුය."
      },
      {
        "sr": "Recenzija može otkriti slabosti u dizajnu.",
        "reading": "රෙත්සෙන්සියා මොෂෙ ඔත්ක්‍රිති ස්ලබොස්ති උ දිසායිනු.",
        "si": "සම-විශේෂඥ සමාලෝචනයෙන් සැලසුමේ දුර්වලතා හඳුනාගත හැක."
      }
    ],
    "dialogue": [
      {
        "sr": "Da li ponovljiv metod garantuje validnost?",
        "reading": "දා ලි පොනොව්ල්යීව් මෙතොද් ගරාන්තුයේ වාලිද්නොස්ත්?",
        "si": "නැවත කළ හැකි ක්‍රමයක් වලංගුභාවය සහතික කරනවාද?"
      },
      {
        "sr": "Ne. Može biti dosledan, a da ne meri željeni pojam.",
        "reading": "නෙ. මොෂෙ බිති දොස්ලෙදාන්, අ දා නෙ මෙරි ෂෙල්යෙනි පොයාම්.",
        "si": "නැහැ. අපේක්ෂිත සංකල්පය මනින්නේ නැතිව එය ස්ථාවර විය හැක."
      },
      {
        "sr": "Šta bi poboljšalo dizajn?",
        "reading": "ෂ්තා බි පොබොල්යෂාලො දිසායින්?",
        "si": "සැලසුම වැඩිදියුණු කරන්නේ කුමක්ද?"
      },
      {
        "sr": "Reprezentativniji uzorak i nezavisna recenzija.",
        "reading": "රෙප්‍රෙසෙන්තාතිව්නියි උසොරාක් ඉ නෙසාවිස්නා රෙත්සෙන්සියා.",
        "si": "වඩා නියෝජිත නියැදියක් සහ ස්වාධීන සමාලෝචනයක්."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno značenje.",
      "audio": "The study used a repeatable method, but reviewers questioned whether the sample represented the wider population.",
      "reading": "දි ස්ටඩි යූස්ඩ් අ රිපීටබල් මෙතඩ්, බට් රිවියුවර්ස් ක්වෙස්චන්ඩ් වෙදර් දි සැම්පල් රෙප්‍රසෙන්ටඩ් දි වයිඩර් පොපියුලේෂන්.",
      "options": [
        "Reviewers confirmed the sample was representative.",
        "Nijedan odgovor nije tačan.",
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
        "explanation": "validity — ispravan odgovor"
      },
      {
        "prompt": "Consistency of a measurement?",
        "options": [
          "validity",
          "sample",
          "reliability"
        ],
        "answer": 2,
        "explanation": "reliability — ispravan odgovor"
      },
      {
        "prompt": "A systematic distortion?",
        "options": [
          "bias",
          "review",
          "method"
        ],
        "answer": 0,
        "explanation": "bias — ispravan odgovor"
      },
      {
        "prompt": "An independent expert assessment?",
        "options": [
          "self-praise",
          "peer review",
          "forecast"
        ],
        "answer": 1,
        "explanation": "peer review — ispravan odgovor"
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l19",
    "unit": "C1 · Strateško planiranje i dugoročni prioriteti",
    "title": "C1 · 19 · Strateško planiranje i dugoročni prioriteti",
    "objective": "Povezati dugoročne ciljeve sa prekretnicama, resursima i merljivim rezultatima.",
    "vocabulary": [
      {
        "word": "mapa puta",
        "reading": "මාපා පුතා",
        "meaning": "මාර්ග සිතියම",
        "example": "Mapa puta povezuje strateške ciljeve sa jasnim prekretnicama.",
        "translation": "මාර්ග සිතියම උපායමාර්ගික අරමුණු පැහැදිලි අදියරවලට සම්බන්ධ කරයි."
      },
      {
        "word": "prekretnica",
        "reading": "ප්‍රෙක්‍රෙත්නිත්සා",
        "meaning": "වැදගත් අදියර",
        "example": "Resurse treba raspodeliti prema prioritetima.",
        "translation": "ප්‍රමුඛතා අනුව සම්පත් වෙන් කළ යුතුය."
      },
      {
        "word": "cilj",
        "reading": "ත්සිල්ය්",
        "meaning": "අරමුණ",
        "example": "Svaki pokazatelj treba da meri smislen rezultat.",
        "translation": "සෑම දර්ශකයක්ම අර්ථවත් ප්‍රතිඵලයක් මැනිය යුතුය."
      },
      {
        "word": "pokazatelj",
        "reading": "පොකාසතෙල්ය්",
        "meaning": "දර්ශකය",
        "example": "Dugoročna održivost zahteva periodično preispitivanje.",
        "translation": "දිගුකාලීන තිරසාරභාවයට කාලානුරූප සමාලෝචනය අවශ්‍යය."
      },
      {
        "word": "raspodela",
        "reading": "රාස්පොදෙලා",
        "meaning": "වෙන් කිරීම",
        "example": "U izveštaju se pojam „raspodela“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “වෙන් කිරීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "održivost",
        "reading": "ඔද්ර්ෂිවොස්ත්",
        "meaning": "තිරසාරභාවය",
        "example": "Autori koriste izraz „održivost“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “තිරසාරභාවය” යන පදය භාවිත කරති."
      },
      {
        "word": "merilo",
        "reading": "මෙරිලො",
        "meaning": "සංසන්දනාත්මක ප්‍රමිතිය",
        "example": "Razumevanje pojma „merilo“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “සංසන්දනාත්මක ප්‍රමිතිය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "strateški",
        "reading": "ස්ත්‍රාතෙෂ්කි",
        "meaning": "උපායමාර්ගික",
        "example": "U zaključku se jasno navodi kako se „strateški“ primenjuje.",
        "translation": "නිගමනයේදී “උපායමාර්ගික” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Pretvorite široku viziju u konkretne ciljeve, prekretnice i pokazatelje. Povremeno preispitujte pretpostavke i prilagodite plan kada se දොක්azi ili prioriteti promene.",
    "examples": [
      {
        "sr": "Mapa puta povezuje strateške ciljeve sa jasnim prekretnicama.",
        "reading": "මාපා පුතා පොවෙසුයේ ස්ත්‍රාතෙෂ්කෙ ත්සිල්යෙ සා යාස්නිම් ප්‍රෙක්‍රෙත්නිත්සාමා.",
        "si": "මාර්ග සිතියම උපායමාර්ගික අරමුණු පැහැදිලි අදියරවලට සම්බන්ධ කරයි."
      },
      {
        "sr": "Resurse treba raspodeliti prema prioritetima.",
        "reading": "රෙසුර්සෙ ත්‍රෙබා රාස්පොදෙලිති ප්‍රෙමා ප්‍රියොරිතෙතිමා.",
        "si": "ප්‍රමුඛතා අනුව සම්පත් වෙන් කළ යුතුය."
      },
      {
        "sr": "Svaki pokazatelj treba da meri smislen rezultat.",
        "reading": "ස්වාකි පොකාසතෙල්ය් ත්‍රෙබා දා මෙරි ස්මිස්ලෙන් රෙසුල්තාත්.",
        "si": "සෑම දර්ශකයක්ම අර්ථවත් ප්‍රතිඵලයක් මැනිය යුතුය."
      },
      {
        "sr": "Dugoročna održivost zahteva periodično preispitivanje.",
        "reading": "දුගොරොච්නා ඔද්ර්ෂිවොස්ත් සාහ්තෙවා පෙරියොදිච්නො ප්‍රෙඉස්පිතිවාන්‍යෙ.",
        "si": "දිගුකාලීන තිරසාරභාවයට කාලානුරූප සමාලෝචනය අවශ්‍යය."
      }
    ],
    "dialogue": [
      {
        "sr": "Kako ćemo znati da strategija daje rezultate?",
        "reading": "කාකො චෙමො ස්නාති දා ස්ත්‍රාතෙගියා දායේ රෙසුල්තාතෙ?",
        "si": "උපායමාර්ගය සාර්ථකදැයි දැනගන්නේ කෙසේද?"
      },
      {
        "sr": "Pratićemo merljive pokazatelje na svakoj prekretnici.",
        "reading": "ප්‍රාතිචෙමො මෙර්ල්යීවෙ පොකාසතෙල්යෙ නා ස්වාකොයි ප්‍රෙක්‍රෙත්නිත්සි.",
        "si": "සෑම අදියරකදීම මැනිය හැකි දර්ශක නිරීක්ෂණය කරමු."
      },
      {
        "sr": "Šta ako se prioriteti promene?",
        "reading": "ෂ්තා ආකො සේ ප්‍රියොරිතෙති ප්‍රොමෙණෙ?",
        "si": "ප්‍රමුඛතා වෙනස් වුවහොත් කුමක්ද?"
      },
      {
        "sr": "Preispitaćemo pretpostavke i prilagoditi mapu puta.",
        "reading": "ප්‍රෙඉස්පිතාචෙමො ප්‍රෙත්පොස්තාව්කෙ ඉ ප්‍රිලාගොදිති මාපු පුතා.",
        "si": "උපකල්පන සමාලෝචනය කර මාර්ග සිතියම සකස් කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno značenje.",
      "audio": "The strategy will be reviewed at each milestone using measurable indicators, and the roadmap may be adjusted if priorities change.",
      "reading": "දි ස්ට්‍රැටජි විල් බී රිවියුඩ් ඇට් ඊච් මයිල්ස්ටෝන් යූසිං මෙෂරබල් ඉන්ඩිකේටර්ස්, ඇන්ඩ් දි රෝඩ්මැප් මේ බී අජස්ටඩ් ඉෆ් ප්‍රයෝරිටීස් චේන්ජ්.",
      "options": [
        "ප්‍රමුඛතා වෙනස් වුවහොත් මාර්ග සිතියම සංශෝධනය කරමින් මැනිය හැකි දර්ශක මඟින් සෑම අදියරකදීම උපායමාර්ගය සමාලෝචනය කරනු ඇත.",
        "The roadmap will never be reviewed.",
        "Nijedan odgovor nije tačan."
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
        "explanation": "milestone — ispravan odgovor"
      },
      {
        "prompt": "A measurable sign of progress?",
        "options": [
          "concession",
          "gesture",
          "indicator"
        ],
        "answer": 2,
        "explanation": "indicator — ispravan odgovor"
      },
      {
        "prompt": "A long-term direction and action map?",
        "options": [
          "roadmap",
          "dilemma",
          "median"
        ],
        "answer": 0,
        "explanation": "roadmap — ispravan odgovor"
      },
      {
        "prompt": "A strategic plan should be?",
        "options": [
          "fixed regardless of evidence",
          "reviewed and adjusted",
          "without measurable goals"
        ],
        "answer": 1,
        "explanation": "reviewed and adjusted — ispravan odgovor"
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l20",
    "unit": "C1 · Integrisana studija slučaja i sinteza na nivou C1",
    "title": "C1 · 20 · Integrisana studija slučaja i sinteza na nivou C1",
    "objective": "Sintetizovati više izvora, odmeriti suprotstavljena objašnjenja i predstaviti odbranjivu preporuku.",
    "vocabulary": [
      {
        "word": "sintetizovati",
        "reading": "සින්තෙතිසොවාති",
        "meaning": "සංශ්ලේෂණය කිරීම",
        "example": "Izvori potvrđuju opšti trend uprkos jednom neslaganju.",
        "translation": "එක් නොගැළපීමක් තිබුණද මූලාශ්‍ර සමස්ත ප්‍රවණතාව තහවුරු කරයි."
      },
      {
        "word": "odmeriti",
        "reading": "ඔද්මෙරිති",
        "meaning": "සලකා බර තැබීම",
        "example": "Dokaze treba odmeriti prema jasnim kriterijumima.",
        "translation": "පැහැදිලි නිර්ණායක අනුව සාක්ෂි සලකා බැලිය යුතුය."
      },
      {
        "word": "kriterijum",
        "reading": "ක්‍රිතෙරියුම්",
        "meaning": "නිර්ණායකය",
        "example": "Ova preporuka je odbranjiva u navedenim okvirima.",
        "translation": "සඳහන් කළ සීමා තුළ මෙම නිර්දේශය සාධාරණව ඉදිරිපත් කළ හැක."
      },
      {
        "word": "odbranjiv",
        "reading": "ඔද්බ්‍රාන්‍යීව්",
        "meaning": "සාධාරණව ආරක්ෂා කළ හැකි",
        "example": "Sinteza otkriva u čemu se izvori ne slažu.",
        "translation": "මූලාශ්‍ර එකඟ නොවන ස්ථාන සංශ්ලේෂණයෙන් හෙළි වේ."
      },
      {
        "word": "potkrepiti",
        "reading": "පොත්ක්‍රෙපිති",
        "meaning": "තහවුරු කිරීම",
        "example": "U izveštaju se pojam „potkrepiti“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “තහවුරු කිරීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "neslaganje",
        "reading": "නෙස්ලාගාන්‍යෙ",
        "meaning": "නොගැළපීම",
        "example": "Autori koriste izraz „neslaganje“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “නොගැළපීම” යන පදය භාවිත කරති."
      },
      {
        "word": "preporuka",
        "reading": "ප්‍රෙපොරුකා",
        "meaning": "නිර්දේශය",
        "example": "Razumevanje pojma „preporuka“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “නිර්දේශය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "sinteza",
        "reading": "සින්තෙසා",
        "meaning": "සංශ්ලේෂණය",
        "example": "U zaključku se jasno navodi kako se „sinteza“ primenjuje.",
        "translation": "නිගමනයේදී “සංශ්ලේෂණය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Dobra sinteza poredi izvore umesto da ih samo nabraja. Uočite slaganja i neslaganja, procenite kvalitet දොක්aza, navedite ograničenja i povežite preporuku sa jasnim kriterijumima.",
    "examples": [
      {
        "sr": "Izvori potvrđuju opšti trend uprkos jednom neslaganju.",
        "reading": "ඉස්වොරි පොත්ව්ර්ජුයු ඔප්ෂ්ති ත්‍රෙන්ද් උප්ර්කොස් යෙද්නොම් නෙස්ලාගාන්‍යු.",
        "si": "එක් නොගැළපීමක් තිබුණද මූලාශ්‍ර සමස්ත ප්‍රවණතාව තහවුරු කරයි."
      },
      {
        "sr": "Dokaze treba odmeriti prema jasnim kriterijumima.",
        "reading": "දොකාසෙ ත්‍රෙබා ඔද්මෙරිති ප්‍රෙමා යාස්නිම් ක්‍රිතෙරියුමිමා.",
        "si": "පැහැදිලි නිර්ණායක අනුව සාක්ෂි සලකා බැලිය යුතුය."
      },
      {
        "sr": "Ova preporuka je odbranjiva u navedenim okvirima.",
        "reading": "ඔවා ප්‍රෙපොරුකා යේ ඔද්බ්‍රාන්‍යීවා උ නාවෙදෙනිම් ඔක්විර්ිමා.",
        "si": "සඳහන් කළ සීමා තුළ මෙම නිර්දේශය සාධාරණව ඉදිරිපත් කළ හැක."
      },
      {
        "sr": "Sinteza otkriva u čemu se izvori ne slažu.",
        "reading": "සින්තෙසා ඔත්ක්‍රිවා උ චෙමු සේ ඉස්වොරි නෙ ස්ලාෂු.",
        "si": "මූලාශ්‍ර එකඟ නොවන ස්ථාන සංශ්ලේෂණයෙන් හෙළි වේ."
      }
    ],
    "dialogue": [
      {
        "sr": "Koja preporuka ima najjaču potporu?",
        "reading": "කොයා ප්‍රෙපොරුකා ඉමා නාය්යාචු පොත්පොරු?",
        "si": "වඩාත් හොඳින් සාක්ෂි සහිත නිර්දේශය කුමක්ද?"
      },
      {
        "sr": "Opcija koja ispunjava kriterijume u svim izvorima.",
        "reading": "ඔප්ත්සියා කොයා ඉස්පුන්‍යාවා ක්‍රිතෙරියුමෙ උ ස්විම් ඉස්වොරිමා.",
        "si": "සියලු මූලාශ්‍රවල නිර්ණායක සපුරන විකල්පයයි."
      },
      {
        "sr": "Šta treba učiniti sa protivrečnim dokazima?",
        "reading": "ෂ්තා ත්‍රෙබා උචිනිති සා ප්‍රොත්විර්ෙච්නිම් දොකාසිමා?",
        "si": "පරස්පර සාක්ෂි සමඟ කුමක් කළ යුතුද?"
      },
      {
        "sr": "Objasniti neslaganje i navesti preostalu neizvesnost.",
        "reading": "ඔබ්යස්නිති නෙස්ලාගාන්‍යෙ ඉ නාවෙස්ති ප්‍රෙඔස්තාලු නෙඉස්වෙස්නොස්ත්.",
        "si": "නොගැළපීම පැහැදිලි කර ඉතිරි අනිශ්චිතතාව සඳහන් කරන්න."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno značenje.",
      "audio": "The review found broad agreement among sources, but one dataset differed; the recommendation was therefore qualified by that limitation.",
      "reading": "දි රිවියු ෆවුන්ඩ් බ්‍රෝඩ් අග්‍රීමන්ට් අමං සෝර්සිස්, බට් වන් ඩේටාසෙට් ඩිෆර්ඩ්; දි රෙකමෙන්ඩේෂන් වොස් දෙයර්ෆෝර් ක්වොලිෆයිඩ් බයි දැට් ලිමිටේෂන්.",
      "options": [
        "All sources agreed completely.",
        "මූලාශ්‍ර අතර පුළුල් එකඟතාවක් තිබුණත් එක් දත්ත කට්ටලයක් වෙනස් වූ නිසා නිර්දේශය එම සීමාවට යටත් කර ඉදිරිපත් කරන ලදී.",
        "Nijedan odgovor nije tačan."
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
        "explanation": "synthesize — ispravan odgovor"
      },
      {
        "prompt": "A standard used to judge options?",
        "options": [
          "gesture",
          "deadline",
          "criterion"
        ],
        "answer": 2,
        "explanation": "criterion — ispravan odgovor"
      },
      {
        "prompt": "Evidence that supports another source?",
        "options": [
          "corroborate",
          "contradict",
          "delay"
        ],
        "answer": 0,
        "explanation": "corroborate — ispravan odgovor"
      },
      {
        "prompt": "A defensible recommendation should?",
        "options": [
          "hide disagreement",
          "state evidence and limitations",
          "ignore criteria"
        ],
        "answer": 1,
        "explanation": "state evidence and limitations — ispravan odgovor"
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l21",
    "unit": "C1 · Retorika i ubedljivo izlaganje",
    "title": "C1 · 21 · Retorika i ubedljivo izlaganje",
    "objective": "Koristiti retoričke postupke i jasnu strukturu za uverljivo izlaganje.",
    "vocabulary": [
      {
        "word": "uverljiv",
        "reading": "උව්එර්ඉව්",
        "meaning": "ඒත්තු ගන්වන",
        "example": "Jasna tvrdnja mora biti potkrepljena dokazima.",
        "translation": "පැහැදිලි ප්‍රකාශයක් සාක්ෂි මඟින් තහවුරු කළ යුතුය."
      },
      {
        "word": "tvrdnja",
        "reading": "ත්ව්ර්ද්අ",
        "meaning": "ප්‍රකාශය",
        "example": "Govornik je naglasio ključnu razliku.",
        "translation": "කථිකයා ප්‍රධාන වෙනස අවධාරණය කළේය."
      },
      {
        "word": "dokaz",
        "reading": "ද්ඔක්අස්",
        "meaning": "සාක්ෂිය",
        "example": "Kontrast čini argument uverljivijim.",
        "translation": "විරුද්ධතාව තර්කය වඩාත් ඒත්තු ගන්වන සුළු කරයි."
      },
      {
        "word": "naglasak",
        "reading": "න්අග්ල්අස්අක්",
        "meaning": "අවධාරණය",
        "example": "Zaključak treba da odgovori na početno pitanje.",
        "translation": "නිගමනය ආරම්භක ප්‍රශ්නයට පිළිතුරු දිය යුතුය."
      },
      {
        "word": "retorika",
        "reading": "ර්එත්ඔර්ඉක්අ",
        "meaning": "වාග් ශෛලිය",
        "example": "U izveštaju se pojam „retorika“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “වාග් ශෛලිය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "publika",
        "reading": "ප්උබ්ල්ඉක්අ",
        "meaning": "ප්‍රේක්ෂක පිරිස",
        "example": "Autori koriste izraz „publika“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ප්‍රේක්ෂක පිරිස” යන පදය භාවිත කරති."
      },
      {
        "word": "kontrast",
        "reading": "ක්ඔන්ත්ර්අස්ත්",
        "meaning": "විරුද්ධතාව",
        "example": "Razumevanje pojma „kontrast“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “විරුද්ධතාව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "zaključak",
        "reading": "ස්අක්උඅක්",
        "meaning": "නිගමනය",
        "example": "U zaključku se jasno navodi kako se „zaključak“ primenjuje.",
        "translation": "නිගමනයේදී “නිගමනය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Uverljivo izlaganje povezuje tvrdnju, razlog i dokaz. Umerene formulacije poput „čini se“, „moglo bi se zaključiti“ i „u velikoj meri“ pomažu da se izbegnu preterane tvrdnje.",
    "examples": [
      {
        "sr": "Jasna tvrdnja mora biti potkrepljena dokazima.",
        "reading": "ය්අස්න්අ ත්ව්ර්ද්න්ය්අ ම්ඔර්අ බ්ඉත්ඉ ප්ඔත්ක්ර්එප්ල්ය්එන්අ ද්ඔක්අස්ඉම්අ.",
        "si": "පැහැදිලි ප්‍රකාශයක් සාක්ෂි මඟින් තහවුරු කළ යුතුය."
      },
      {
        "sr": "Govornik je naglasio ključnu razliku.",
        "reading": "ග්ඔව්ඔර්න්ඉක් ය්එ න්අග්ල්අස්ඉඔ ක්ල්ය්උච්න්උ ර්අස්ල්ඉක්උ.",
        "si": "කථිකයා ප්‍රධාන වෙනස අවධාරණය කළේය."
      },
      {
        "sr": "Kontrast čini argument uverljivijim.",
        "reading": "ක්ඔන්ත්ර්අස්ත් ච්ඉන්ඉ අර්ග්උම්එන්ත් උව්එර්ල්ය්ඉව්ඉය්ඉම්.",
        "si": "විරුද්ධතාව තර්කය වඩාත් ඒත්තු ගන්වන සුළු කරයි."
      },
      {
        "sr": "Zaključak treba da odgovori na početno pitanje.",
        "reading": "ස්අක්ල්ය්උච්අක් ත්ර්එබ්අ ද්අ ඔද්ග්ඔව්ඔර්ඉ න්අ ප්ඔච්එත්න්ඔ ප්ඉත්අන්ය්එ.",
        "si": "නිගමනය ආරම්භක ප්‍රශ්නයට පිළිතුරු දිය යුතුය."
      }
    ],
    "dialogue": [
      {
        "sr": "Koji dokaz podržava ovu tvrdnju?",
        "si": "මෙම ප්‍රකාශයට සහාය දෙන සාක්ෂිය කුමක්ද?"
      },
      {
        "sr": "Nezavisni podaci iz više izvora.",
        "si": "මූලාශ්‍ර කිහිපයක ස්වාධීන දත්ත."
      },
      {
        "sr": "Kako odgovaramo na protivargument?",
        "si": "විරුද්ධ තර්කයට පිළිතුරු දෙන්නේ කෙසේද?"
      },
      {
        "sr": "Priznajmo njegovu snagu, pa objasnimo razliku.",
        "si": "එහි ශක්තිය පිළිගෙන වෙනස පැහැදිලි කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite najtačnije značenje.",
      "audio": "Jasna tvrdnja mora biti potkrepljena dokazima. Govornik je naglasio ključnu razliku. Kontrast čini argument uverljivijim.",
      "reading": "ය්අස්න්අ ත්ව්ර්ද්න්ය්අ ම්ඔර්අ බ්ඉත්ඉ ප්ඔත්ක්ර්එප්ල්ය්එන්අ ද්ඔක්අස්ඉම්අ. ග්ඔව්ඔර්න්ඉක් ය්එ න්අග්ල්අස්ඉඔ ක්ල්ය්උච්න්උ ර්අස්ල්ඉක්උ. ක්ඔන්ත්ර්අස්ත් ච්ඉන්ඉ අර්ග්උම්එන්ත් උව්එර්ල්ය්ඉව්ඉය්ඉම්.",
      "options": [
        "Sve tvrdnje su potpuno sigurne.",
        "පැහැදිලි ප්‍රකාශයක් සාක්ෂි මඟින් තහවුරු කළ යුතුය. කථිකයා ප්‍රධාන වෙනස අවධාරණය කළේය.",
        "Nijedan odgovor nije tačan."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji izraz najbolje opisuje glavnu ideju?",
        "options": [
          "naglasak",
          "uverljiv",
          "kontrast"
        ],
        "answer": 1,
        "explanation": "Prva reč je ključni pojam ove lekcije."
      },
      {
        "prompt": "Izaberite odgovarajući stručni pojam.",
        "options": [
          "tvrdnja",
          "zaključak",
          "retorika"
        ],
        "answer": 2,
        "explanation": "Proverite značenje reči u rečniku lekcije."
      },
      {
        "prompt": "Šta poboljšava jasnoću argumenta?",
        "options": [
          "Jasna struktura i dokazi",
          "Nejasne tvrdnje",
          "Izostavljanje konteksta"
        ],
        "answer": 0,
        "explanation": "Jasna struktura pomaže čitaocu da prati argument."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nepoznate činjenice",
          "Precizno navesti ograničenja",
          "Izneti apsolutnu tvrdnju"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba otvoreno i precizno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l22",
    "unit": "C1 · Diskursni markeri i kohezija",
    "title": "C1 · 22 · Diskursni markeri i kohezija",
    "objective": "Povezivati složene argumente preciznim diskursnim markerima.",
    "vocabulary": [
      {
        "word": "štaviše",
        "reading": "ත්අව්ඉඑ",
        "meaning": "තවද",
        "example": "Predlog je skup; ipak, dugoročno je isplativ.",
        "translation": "යෝජනාව මිල අධිකය; එසේ වුවත් දිගුකාලීනව වටිනාකමක් ඇත."
      },
      {
        "word": "ipak",
        "reading": "ඉප්අක්",
        "meaning": "එසේ වුවත්",
        "example": "Podaci su ograničeni; stoga je zaključak privremen.",
        "translation": "දත්ත සීමිතය; එබැවින් නිගමනය තාවකාලිකය."
      },
      {
        "word": "stoga",
        "reading": "ස්ත්ඔග්අ",
        "meaning": "එබැවින්",
        "example": "Štaviše, rezultati potvrđuju raniju pretpostavku.",
        "translation": "තවද, ප්‍රතිඵල පෙර උපකල්පනය තහවුරු කරයි."
      },
      {
        "word": "nasuprot tome",
        "reading": "න්අස්උප්ර්ඔත් ත්ඔම්එ",
        "meaning": "ඊට ප්‍රතිවිරුද්ධව",
        "example": "Nasuprot tome, druga studija ukazuje na suprotan trend.",
        "translation": "ඊට ප්‍රතිවිරුද්ධව, දෙවන අධ්‍යයනය වෙනස් ප්‍රවණතාවක් පෙන්වයි."
      },
      {
        "word": "doslednost",
        "reading": "ද්ඔස්ල්එද්න්ඔස්ත්",
        "meaning": "අනුකූලතාව",
        "example": "U izveštaju se pojam „doslednost“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “අනුකූලතාව” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "povezanost",
        "reading": "ප්ඔව්එස්අන්ඔස්ත්",
        "meaning": "සම්බන්ධීකරණය",
        "example": "Autori koriste izraz „povezanost“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “සම්බන්ධීකරණය” යන පදය භාවිත කරති."
      },
      {
        "word": "prelaz",
        "reading": "ප්ර්එල්අස්",
        "meaning": "සංක්‍රාන්තිය",
        "example": "Razumevanje pojma „prelaz“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “සංක්‍රාන්තිය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "nijansa",
        "reading": "න්ඉය්අන්ස්අ",
        "meaning": "අර්ථ සූක්ෂ්මතාව",
        "example": "U zaključku se jasno navodi kako se „nijansa“ primenjuje.",
        "translation": "නිගමනයේදී “අර්ථ සූක්ෂ්මතාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Diskursni markeri pokazuju odnos među idejama: dopunu („štaviše“), ustupanje („ipak“), posledicu („stoga“) i preusmeravanje („s druge strane“). Izbor markera mora odgovarati stvarnom logičkom odnosu.",
    "examples": [
      {
        "sr": "Predlog je skup; ipak, dugoročno je isplativ.",
        "reading": "ප්ර්එද්ල්ඔග් ය්එ ස්ක්උප්; ඉප්අක්, ද්උග්ඔර්ඔච්න්ඔ ය්එ ඉස්ප්ල්අත්ඉව්.",
        "si": "යෝජනාව මිල අධිකය; එසේ වුවත් දිගුකාලීනව වටිනාකමක් ඇත."
      },
      {
        "sr": "Podaci su ograničeni; stoga je zaključak privremen.",
        "reading": "ප්ඔද්අත්ස්ඉ ස්උ ඔග්ර්අන්ඉච්එන්ඉ; ස්ත්ඔග්අ ය්එ ස්අක්ල්ය්උච්අක් ප්ර්ඉව්ර්එම්එන්.",
        "si": "දත්ත සීමිතය; එබැවින් නිගමනය තාවකාලිකය."
      },
      {
        "sr": "Štaviše, rezultati potvrđuju raniju pretpostavku.",
        "reading": "ෂ්ත්අව්ඉෂ්එ, ර්එස්උල්ත්අත්ඉ ප්ඔත්ව්ර්ජ්උය්උ ර්අන්ඉය්උ ප්ර්එත්ප්ඔස්ත්අව්ක්උ.",
        "si": "තවද, ප්‍රතිඵල පෙර උපකල්පනය තහවුරු කරයි."
      },
      {
        "sr": "Nasuprot tome, druga studija ukazuje na suprotan trend.",
        "reading": "න්අස්උප්ර්ඔත් ත්ඔම්එ, ද්ර්උග්අ ස්ත්උද්ඉය්අ උක්අස්උය්එ න්අ ස්උප්ර්ඔත්අන් ත්ර්එන්ද්.",
        "si": "ඊට ප්‍රතිවිරුද්ධව, දෙවන අධ්‍යයනය වෙනස් ප්‍රවණතාවක් පෙන්වයි."
      }
    ],
    "dialogue": [
      {
        "sr": "Kako da povežemo ova dva odeljka?",
        "si": "මෙම කොටස් දෙක සම්බන්ධ කරන්නේ කෙසේද?"
      },
      {
        "sr": "Možemo početi izrazom „štaviše“.",
        "si": "“ඊට අමතරව” යන්නෙන් ආරම්භ කළ හැකියි."
      },
      {
        "sr": "A kako da pokažemo suprotnost?",
        "si": "විරුද්ධතාව පෙන්වන්නේ කෙසේද?"
      },
      {
        "sr": "Izraz „ipak“ ovde zvuči prirodnije.",
        "si": "“එසේ වුවත්” යන්න මෙහි වඩාත් ස්වාභාවිකයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite najtačnije značenje.",
      "audio": "Predlog je skup; ipak, dugoročno je isplativ. Podaci su ograničeni; stoga je zaključak privremen. Štaviše, rezultati potvrđuju raniju pretpostavku.",
      "reading": "ප්ර්එද්ල්ඔග් ය්එ ස්ක්උප්; ඉප්අක්, ද්උග්ඔර්ඔච්න්ඔ ය්එ ඉස්ප්ල්අත්ඉව්. ප්ඔද්අත්ස්ඉ ස්උ ඔග්ර්අන්ඉච්එන්ඉ; ස්ත්ඔග්අ ය්එ ස්අක්ල්ය්උච්අක් ප්ර්ඉව්ර්එම්එන්. ෂ්ත්අව්ඉෂ්එ, ර්එස්උල්ත්අත්ඉ ප්ඔත්ව්ර්ජ්උය්උ ර්අන්ඉය්උ ප්ර්එත්ප්ඔස්ත්අව්ක්උ.",
      "options": [
        "Sve tvrdnje su potpuno sigurne.",
        "Nijedan odgovor nije tačan.",
        "යෝජනාව මිල අධිකය; එසේ වුවත් දිගුකාලීනව වටිනාකමක් ඇත. දත්ත සීමිතය; එබැවින් නිගමනය තාවකාලිකය."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji izraz najbolje opisuje glavnu ideju?",
        "options": [
          "nasuprot tome",
          "štaviše",
          "prelaz"
        ],
        "answer": 1,
        "explanation": "Prva reč je ključni pojam ove lekcije."
      },
      {
        "prompt": "Izaberite odgovarajući stručni pojam.",
        "options": [
          "ipak",
          "nijansa",
          "doslednost"
        ],
        "answer": 2,
        "explanation": "Proverite značenje reči u rečniku lekcije."
      },
      {
        "prompt": "Šta poboljšava jasnoću argumenta?",
        "options": [
          "Jasna struktura i dokazi",
          "Nejasne tvrdnje",
          "Izostavljanje konteksta"
        ],
        "answer": 0,
        "explanation": "Jasna struktura pomaže čitaocu da prati argument."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nepoznate činjenice",
          "Precizno navesti ograničenja",
          "Izneti apsolutnu tvrdnju"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba otvoreno i precizno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l23",
    "unit": "C1 · Ugovori i formalni uslovi",
    "title": "C1 · 23 · Ugovori i formalni uslovi",
    "objective": "Tumačiti ugovorne odredbe, obaveze i izuzetke.",
    "vocabulary": [
      {
        "word": "odredba",
        "reading": "ඔද්ර්එද්බ්අ",
        "meaning": "වගන්තිය",
        "example": "Ugovor stupa na snagu nakon potpisivanja.",
        "translation": "අත්සන් කිරීමෙන් පසු ගිවිසුම බලාත්මක වේ."
      },
      {
        "word": "obaveza",
        "reading": "ඔබ්අව්එස්අ",
        "meaning": "බැඳීම",
        "example": "Izuzetak važi samo pod navedenim uslovima.",
        "translation": "සඳහන් කොන්දේසි යටතේ පමණක් ව්‍යතිරේකය අදාළ වේ."
      },
      {
        "word": "uslov",
        "reading": "උස්ල්ඔව්",
        "meaning": "කොන්දේසිය",
        "example": "Strane su dužne da poštuju rok.",
        "translation": "පාර්ශ්වයන් කාලසීමාව පිළිපැදීමට බැඳී සිටී."
      },
      {
        "word": "izuzetak",
        "reading": "ඉස්උස්එත්අක්",
        "meaning": "ව්‍යතිරේකය",
        "example": "Odgovornost je definisana posebnom odredbom.",
        "translation": "වගකීම වෙනම වගන්තියකින් නිර්වචනය කර ඇත."
      },
      {
        "word": "raskid",
        "reading": "ර්අස්ක්ඉද්",
        "meaning": "අවසන් කිරීම",
        "example": "U izveštaju se pojam „raskid“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “අවසන් කිරීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "rok",
        "reading": "ර්ඔක්",
        "meaning": "කාලසීමාව",
        "example": "Autori koriste izraz „rok“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “කාලසීමාව” යන පදය භාවිත කරති."
      },
      {
        "word": "usklađenost",
        "reading": "උස්ක්ල්අඑන්ඔස්ත්",
        "meaning": "අනුකූලතාව",
        "example": "Razumevanje pojma „usklađenost“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අනුකූලතාව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "odgovornost",
        "reading": "ඔද්ග්ඔව්ඔර්න්ඔස්ත්",
        "meaning": "වගකීම",
        "example": "U zaključku se jasno navodi kako se „odgovornost“ primenjuje.",
        "translation": "නිගමනයේදී “වගකීම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Formalni uslovi često koriste konstrukcije „ukoliko“, „pod uslovom da“ i „osim ako“. Pažljivo razlikujte obavezu, dozvolu i mogućnost: mora, može i smeju.",
    "examples": [
      {
        "sr": "Ugovor stupa na snagu nakon potpisivanja.",
        "reading": "උග්ඔව්ඔර් ස්ත්උප්අ න්අ ස්න්අග්උ න්අක්ඔන් ප්ඔත්ප්ඉස්ඉව්අන්ය්අ.",
        "si": "අත්සන් කිරීමෙන් පසු ගිවිසුම බලාත්මක වේ."
      },
      {
        "sr": "Izuzetak važi samo pod navedenim uslovima.",
        "reading": "ඉස්උස්එත්අක් ව්අෂ්ඉ ස්අම්ඔ ප්ඔද් න්අව්එද්එන්ඉම් උස්ල්ඔව්ඉම්අ.",
        "si": "සඳහන් කොන්දේසි යටතේ පමණක් ව්‍යතිරේකය අදාළ වේ."
      },
      {
        "sr": "Strane su dužne da poštuju rok.",
        "reading": "ස්ත්ර්අන්එ ස්උ ද්උෂ්න්එ ද්අ ප්ඔෂ්ත්උය්උ ර්ඔක්.",
        "si": "පාර්ශ්වයන් කාලසීමාව පිළිපැදීමට බැඳී සිටී."
      },
      {
        "sr": "Odgovornost je definisana posebnom odredbom.",
        "reading": "ඔද්ග්ඔව්ඔර්න්ඔස්ත් ය්එ ද්එෆ්ඉන්ඉස්අන්අ ප්ඔස්එබ්න්ඔම් ඔද්ර්එද්බ්ඔම්.",
        "si": "වගකීම වෙනම වගන්තියකින් නිර්වචනය කර ඇත."
      }
    ],
    "dialogue": [
      {
        "sr": "Ko je odgovoran za isporuku?",
        "si": "භාරදීම සඳහා වගකිව යුත්තේ කවුද?"
      },
      {
        "sr": "Dobavljač, prema drugoj odredbi.",
        "si": "දෙවන වගන්තිය අනුව සැපයුම්කරුයි."
      },
      {
        "sr": "Možemo li promeniti rok?",
        "si": "අපට කාලසීමාව වෙනස් කළ හැකිද?"
      },
      {
        "sr": "Samo uz pisanu saglasnost obe strane.",
        "si": "දෙපාර්ශ්වයේ ලිඛිත එකඟතාවයෙන් පමණයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite najtačnije značenje.",
      "audio": "Ugovor stupa na snagu nakon potpisivanja. Izuzetak važi samo pod navedenim uslovima. Strane su dužne da poštuju rok.",
      "reading": "උග්ඔව්ඔර් ස්ත්උප්අ න්අ ස්න්අග්උ න්අක්ඔන් ප්ඔත්ප්ඉස්ඉව්අන්ය්අ. ඉස්උස්එත්අක් ව්අෂ්ඉ ස්අම්ඔ ප්ඔද් න්අව්එද්එන්ඉම් උස්ල්ඔව්ඉම්අ. ස්ත්ර්අන්එ ස්උ ද්උෂ්න්එ ද්අ ප්ඔෂ්ත්උය්උ ර්ඔක්.",
      "options": [
        "අත්සන් කිරීමෙන් පසු ගිවිසුම බලාත්මක වේ. සඳහන් කොන්දේසි යටතේ පමණක් ව්‍යතිරේකය අදාළ වේ.",
        "Sve tvrdnje su potpuno sigurne.",
        "Nijedan odgovor nije tačan."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji izraz najbolje opisuje glavnu ideju?",
        "options": [
          "izuzetak",
          "odredba",
          "usklađenost"
        ],
        "answer": 1,
        "explanation": "Prva reč je ključni pojam ove lekcije."
      },
      {
        "prompt": "Izaberite odgovarajući stručni pojam.",
        "options": [
          "obaveza",
          "odgovornost",
          "raskid"
        ],
        "answer": 2,
        "explanation": "Proverite značenje reči u rečniku lekcije."
      },
      {
        "prompt": "Šta poboljšava jasnoću argumenta?",
        "options": [
          "Jasna struktura i dokazi",
          "Nejasne tvrdnje",
          "Izostavljanje konteksta"
        ],
        "answer": 0,
        "explanation": "Jasna struktura pomaže čitaocu da prati argument."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nepoznate činjenice",
          "Precizno navesti ograničenja",
          "Izneti apsolutnu tvrdnju"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba otvoreno i precizno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l24",
    "unit": "C1 · Komunikacija u kriznim situacijama",
    "title": "C1 · 24 · Komunikacija u kriznim situacijama",
    "objective": "Saopštavati proverene informacije mirno i odgovorno tokom krize.",
    "vocabulary": [
      {
        "word": "saopštenje",
        "reading": "ස්අඔප්ත්එඑ",
        "meaning": "නිවේදනය",
        "example": "Objavićemo proverene informacije čim budu dostupne.",
        "translation": "තහවුරු කළ තොරතුරු ලැබුණු වහාම අපි ප්‍රකාශ කරන්නෙමු."
      },
      {
        "word": "provera",
        "reading": "ප්ර්ඔව්එර්අ",
        "meaning": "තහවුරු කිරීම",
        "example": "Trenutno ne možemo potvrditi uzrok incidenta.",
        "translation": "දැනට සිදුවීමට හේතුව තහවුරු කළ නොහැක."
      },
      {
        "word": "glasina",
        "reading": "ග්ල්අස්ඉන්අ",
        "meaning": "කටකතාව",
        "example": "Sledeće ažuriranje biće objavljeno u podne.",
        "translation": "ඊළඟ යාවත්කාලීනය දහවල් නිකුත් කෙරේ."
      },
      {
        "word": "incident",
        "reading": "ඉන්ත්ස්ඉද්එන්ත්",
        "meaning": "සිදුවීම",
        "example": "Transparentnost je važna i kada su činjenice nepotpune.",
        "translation": "කරුණු අසම්පූර්ණ වූ විට පවා විනිවිදභාවය වැදගත්ය."
      },
      {
        "word": "oporavak",
        "reading": "ඔප්ඔර්අව්අක්",
        "meaning": "ප්‍රකෘති තත්ත්වයට පත්වීම",
        "example": "U izveštaju se pojam „oporavak“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ප්‍රකෘති තත්ත්වයට පත්වීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "transparentnost",
        "reading": "ත්ර්අන්ස්ප්අර්එන්ත්න්ඔස්ත්",
        "meaning": "විනිවිදභාවය",
        "example": "Autori koriste izraz „transparentnost“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “විනිවිදභාවය” යන පදය භාවිත කරති."
      },
      {
        "word": "ažuriranje",
        "reading": "අඋර්ඉර්අඑ",
        "meaning": "යාවත්කාලීන කිරීම",
        "example": "Razumevanje pojma „ažuriranje“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “යාවත්කාලීන කිරීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "nadležnost",
        "reading": "න්අද්ල්එන්ඔස්ත්",
        "meaning": "බලය සහ වගකීම",
        "example": "U zaključku se jasno navodi kako se „nadležnost“ primenjuje.",
        "translation": "නිගමනයේදී “බලය සහ වගකීම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Krizna poruka treba da razdvoji potvrđene činjenice, nepoznate okolnosti i sledeće korake. Koristite kratke rečenice, aktivne glagole i vremenske okvire; ne obećavajte ono što nije potvrđeno.",
    "examples": [
      {
        "sr": "Objavićemo proverene informacije čim budu dostupne.",
        "reading": "ඔබ්ය්අව්ඉච්එම්ඔ ප්ර්ඔව්එර්එන්එ ඉන්ෆ්ඔර්ම්අත්ස්ඉය්එ ච්ඉම් බ්උද්උ ද්ඔස්ත්උප්න්එ.",
        "si": "තහවුරු කළ තොරතුරු ලැබුණු වහාම අපි ප්‍රකාශ කරන්නෙමු."
      },
      {
        "sr": "Trenutno ne možemo potvrditi uzrok incidenta.",
        "reading": "ත්ර්එන්උත්න්ඔ න්එ ම්ඔෂ්එම්ඔ ප්ඔත්ව්ර්ද්ඉත්ඉ උස්ර්ඔක් ඉන්ත්ස්ඉද්එන්ත්අ.",
        "si": "දැනට සිදුවීමට හේතුව තහවුරු කළ නොහැක."
      },
      {
        "sr": "Sledeće ažuriranje biće objavljeno u podne.",
        "reading": "ස්ල්එද්එච්එ අෂ්උර්ඉර්අන්ය්එ බ්ඉච්එ ඔබ්ය්අව්ල්ය්එන්ඔ උ ප්ඔද්න්එ.",
        "si": "ඊළඟ යාවත්කාලීනය දහවල් නිකුත් කෙරේ."
      },
      {
        "sr": "Transparentnost je važna i kada su činjenice nepotpune.",
        "reading": "ත්ර්අන්ස්ප්අර්එන්ත්න්ඔස්ත් ය්එ ව්අෂ්න්අ ඉ ක්අද්අ ස්උ ච්ඉන්ය්එන්ඉත්ස්එ න්එප්ඔත්ප්උන්එ.",
        "si": "කරුණු අසම්පූර්ණ වූ විට පවා විනිවිදභාවය වැදගත්ය."
      }
    ],
    "dialogue": [
      {
        "sr": "Da li je informacija potvrđena?",
        "si": "තොරතුර තහවුරු කර තිබේද?"
      },
      {
        "sr": "Čekamo zvaničnu proveru.",
        "si": "නිල පරීක්ෂාව බලාපොරොත්තු වෙනවා."
      },
      {
        "sr": "Šta objavljujemo do tada?",
        "si": "එතෙක් අප ප්‍රකාශ කරන්නේ කුමක්ද?"
      },
      {
        "sr": "Poznate činjenice i vreme sledećeg ažuriranja.",
        "si": "දන්නා කරුණු සහ ඊළඟ යාවත්කාලීන වේලාව."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite najtačnije značenje.",
      "audio": "Objavićemo proverene informacije čim budu dostupne. Trenutno ne možemo potvrditi uzrok incidenta. Sledeće ažuriranje biće objavljeno u podne.",
      "reading": "ඔබ්ය්අව්ඉච්එම්ඔ ප්ර්ඔව්එර්එන්එ ඉන්ෆ්ඔර්ම්අත්ස්ඉය්එ ච්ඉම් බ්උද්උ ද්ඔස්ත්උප්න්එ. ත්ර්එන්උත්න්ඔ න්එ ම්ඔෂ්එම්ඔ ප්ඔත්ව්ර්ද්ඉත්ඉ උස්ර්ඔක් ඉන්ත්ස්ඉද්එන්ත්අ. ස්ල්එද්එච්එ අෂ්උර්ඉර්අන්ය්එ බ්ඉච්එ ඔබ්ය්අව්ල්ය්එන්ඔ උ ප්ඔද්න්එ.",
      "options": [
        "Sve tvrdnje su potpuno sigurne.",
        "තහවුරු කළ තොරතුරු ලැබුණු වහාම අපි ප්‍රකාශ කරන්නෙමු. දැනට සිදුවීමට හේතුව තහවුරු කළ නොහැක.",
        "Nijedan odgovor nije tačan."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji izraz najbolje opisuje glavnu ideju?",
        "options": [
          "incident",
          "saopštenje",
          "ažuriranje"
        ],
        "answer": 1,
        "explanation": "Prva reč je ključni pojam ove lekcije."
      },
      {
        "prompt": "Izaberite odgovarajući stručni pojam.",
        "options": [
          "provera",
          "nadležnost",
          "oporavak"
        ],
        "answer": 2,
        "explanation": "Proverite značenje reči u rečniku lekcije."
      },
      {
        "prompt": "Šta poboljšava jasnoću argumenta?",
        "options": [
          "Jasna struktura i dokazi",
          "Nejasne tvrdnje",
          "Izostavljanje konteksta"
        ],
        "answer": 0,
        "explanation": "Jasna struktura pomaže čitaocu da prati argument."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nepoznate činjenice",
          "Precizno navesti ograničenja",
          "Izneti apsolutnu tvrdnju"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba otvoreno i precizno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l25",
    "unit": "C1 · Inovacije i upravljanje promenama",
    "title": "C1 · 25 · Inovacije i upravljanje promenama",
    "objective": "Procenjivati inovacije i voditi organizacione promene.",
    "vocabulary": [
      {
        "word": "inovacija",
        "reading": "ඉන්ඔව්අත්ස්ඉය්අ",
        "meaning": "නවෝත්පාදනය",
        "example": "Pilot-projekat je pokazao da je rešenje izvodljivo.",
        "translation": "පරීක්ෂණ ව්‍යාපෘතියෙන් විසඳුම ක්‍රියාත්මක කළ හැකි බව පෙන්වීය."
      },
      {
        "word": "uvođenje",
        "reading": "උව්ඔඑඑ",
        "meaning": "හඳුන්වාදීම",
        "example": "Usvajanje novog sistema zahteva obuku.",
        "translation": "නව පද්ධතිය භාවිතයට ගැනීමට පුහුණුව අවශ්‍යය."
      },
      {
        "word": "usvajanje",
        "reading": "උස්ව්අය්අඑ",
        "meaning": "භාවිතයට ගැනීම",
        "example": "Otpor promenama često proizlazi iz neizvesnosti.",
        "translation": "වෙනස්කම්වලට ඇති විරෝධය බොහෝවිට අනිශ්චිතතාවයෙන් ඇතිවේ."
      },
      {
        "word": "otpor",
        "reading": "ඔත්ප්ඔර්",
        "meaning": "විරෝධය",
        "example": "Povratne informacije pomažu da se prototip unapredi.",
        "translation": "ප්‍රතිචාර මූලාකෘතිය වැඩිදියුණු කිරීමට උපකාරී වේ."
      },
      {
        "word": "prototip",
        "reading": "ප්ර්ඔත්ඔත්ඉප්",
        "meaning": "මූලාකෘතිය",
        "example": "U izveštaju se pojam „prototip“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “මූලාකෘතිය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "skaliranje",
        "reading": "ස්ක්අල්ඉර්අඑ",
        "meaning": "පුළුල් කිරීම",
        "example": "Autori koriste izraz „skaliranje“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “පුළුල් කිරීම” යන පදය භාවිත කරති."
      },
      {
        "word": "izvodljivost",
        "reading": "ඉස්ව්ඔද්ඉව්ඔස්ත්",
        "meaning": "කළ හැකි බව",
        "example": "Razumevanje pojma „izvodljivost“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “කළ හැකි බව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "povratna informacija",
        "reading": "ප්ඔව්ර්අත්න්අ ඉන්ෆ්ඔර්ම්අත්ස්ඉය්අ",
        "meaning": "ප්‍රතිචාර",
        "example": "U zaključku se jasno navodi kako se „povratna informacija“ primenjuje.",
        "translation": "නිගමනයේදී “ප්‍රතිචාර” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Za opis promene razlikujte pokretanje, sprovođenje i usvajanje. Konstrukcije „ne toliko X koliko Y“ i „utoliko što“ pomažu u preciznom poređenju uzroka i uticaja.",
    "examples": [
      {
        "sr": "Pilot-projekat je pokazao da je rešenje izvodljivo.",
        "reading": "ප්ඉල්ඔත්-ප්ර්ඔය්එක්අත් ය්එ ප්ඔක්අස්අඔ ද්අ ය්එ ර්එෂ්එන්ය්එ ඉස්ව්ඔද්ල්ය්ඉව්ඔ.",
        "si": "පරීක්ෂණ ව්‍යාපෘතියෙන් විසඳුම ක්‍රියාත්මක කළ හැකි බව පෙන්වීය."
      },
      {
        "sr": "Usvajanje novog sistema zahteva obuku.",
        "reading": "උස්ව්අය්අන්ය්එ න්ඔව්ඔග් ස්ඉස්ත්එම්අ ස්අහ්ත්එව්අ ඔබ්උක්උ.",
        "si": "නව පද්ධතිය භාවිතයට ගැනීමට පුහුණුව අවශ්‍යය."
      },
      {
        "sr": "Otpor promenama često proizlazi iz neizvesnosti.",
        "reading": "ඔත්ප්ඔර් ප්ර්ඔම්එන්අම්අ ච්එස්ත්ඔ ප්ර්ඔඉස්ල්අස්ඉ ඉස් න්එඉස්ව්එස්න්ඔස්ත්ඉ.",
        "si": "වෙනස්කම්වලට ඇති විරෝධය බොහෝවිට අනිශ්චිතතාවයෙන් ඇතිවේ."
      },
      {
        "sr": "Povratne informacije pomažu da se prototip unapredi.",
        "reading": "ප්ඔව්ර්අත්න්එ ඉන්ෆ්ඔර්ම්අත්ස්ඉය්එ ප්ඔම්අෂ්උ ද්අ ස්එ ප්ර්ඔත්ඔත්ඉප් උන්අප්ර්එද්ඉ.",
        "si": "ප්‍රතිචාර මූලාකෘතිය වැඩිදියුණු කිරීමට උපකාරී වේ."
      }
    ],
    "dialogue": [
      {
        "sr": "Zašto zaposleni izbegavaju novi sistem?",
        "si": "සේවකයන් නව පද්ධතිය මඟහරින්නේ ඇයි?"
      },
      {
        "sr": "Obuka nije pratila njihove zadatke.",
        "si": "පුහුණුව ඔවුන්ගේ කාර්යයන්ට ගැළපුණේ නැහැ."
      },
      {
        "sr": "Kako da poboljšamo uvođenje?",
        "si": "හඳුන්වාදීම වැඩිදියුණු කරන්නේ කෙසේද?"
      },
      {
        "sr": "Uključimo korisnike u pilot-fazu.",
        "si": "පරීක්ෂණ අදියරට පරිශීලකයන් එක්කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite najtačnije značenje.",
      "audio": "Pilot-projekat je pokazao da je rešenje izvodljivo. Usvajanje novog sistema zahteva obuku. Otpor promenama često proizlazi iz neizvesnosti.",
      "reading": "ප්ඉල්ඔත්-ප්ර්ඔය්එක්අත් ය්එ ප්ඔක්අස්අඔ ද්අ ය්එ ර්එෂ්එන්ය්එ ඉස්ව්ඔද්ල්ය්ඉව්ඔ. උස්ව්අය්අන්ය්එ න්ඔව්ඔග් ස්ඉස්ත්එම්අ ස්අහ්ත්එව්අ ඔබ්උක්උ. ඔත්ප්ඔර් ප්ර්ඔම්එන්අම්අ ච්එස්ත්ඔ ප්ර්ඔඉස්ල්අස්ඉ ඉස් න්එඉස්ව්එස්න්ඔස්ත්ඉ.",
      "options": [
        "Sve tvrdnje su potpuno sigurne.",
        "Nijedan odgovor nije tačan.",
        "පරීක්ෂණ ව්‍යාපෘතියෙන් විසඳුම ක්‍රියාත්මක කළ හැකි බව පෙන්වීය. නව පද්ධතිය භාවිතයට ගැනීමට පුහුණුව අවශ්‍යය."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji izraz najbolje opisuje glavnu ideju?",
        "options": [
          "otpor",
          "inovacija",
          "izvodljivost"
        ],
        "answer": 1,
        "explanation": "Prva reč je ključni pojam ove lekcije."
      },
      {
        "prompt": "Izaberite odgovarajući stručni pojam.",
        "options": [
          "uvođenje",
          "povratna informacija",
          "prototip"
        ],
        "answer": 2,
        "explanation": "Proverite značenje reči u rečniku lekcije."
      },
      {
        "prompt": "Šta poboljšava jasnoću argumenta?",
        "options": [
          "Jasna struktura i dokazi",
          "Nejasne tvrdnje",
          "Izostavljanje konteksta"
        ],
        "answer": 0,
        "explanation": "Jasna struktura pomaže čitaocu da prati argument."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nepoznate činjenice",
          "Precizno navesti ograničenja",
          "Izneti apsolutnu tvrdnju"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba otvoreno i precizno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l26",
    "unit": "C1 · Održivost i društveni uticaj",
    "title": "C1 · 26 · Održivost i društveni uticaj",
    "objective": "Razmatrati dugoročnu održivost i posledice odluka po zajednicu.",
    "vocabulary": [
      {
        "word": "održivost",
        "reading": "ඔද්ර්ඉව්ඔස්ත්",
        "meaning": "තිරසාරභාවය",
        "example": "Održivost zahteva odgovorno korišćenje resursa.",
        "translation": "තිරසාරභාවයට සම්පත් වගකීමෙන් භාවිත කිරීම අවශ්‍යය."
      },
      {
        "word": "uticaj",
        "reading": "උත්ඉත්ස්අය්",
        "meaning": "බලපෑම",
        "example": "Uticaj treba meriti tokom dužeg perioda.",
        "translation": "බලපෑම දිගු කාලයක් පුරා මැනිය යුතුය."
      },
      {
        "word": "resurs",
        "reading": "ර්එස්උර්ස්",
        "meaning": "සම්පත",
        "example": "Program je doneo korist lokalnoj zajednici.",
        "translation": "වැඩසටහන ප්‍රාදේශීය ප්‍රජාවට ප්‍රතිලාභ ලබා දුන්නේය."
      },
      {
        "word": "emisija",
        "reading": "එම්ඉස්ඉය්අ",
        "meaning": "විමෝචනය",
        "example": "Pokazatelji emisija ukazuju na postepeno poboljšanje.",
        "translation": "විමෝචන දර්ශක ක්‍රමික දියුණුවක් පෙන්වයි."
      },
      {
        "word": "zajednica",
        "reading": "ස්අය්එද්න්ඉත්ස්අ",
        "meaning": "ප්‍රජාව",
        "example": "U izveštaju se pojam „zajednica“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ප්‍රජාව” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "pravednost",
        "reading": "ප්ර්අව්එද්න්ඔස්ත්",
        "meaning": "සාධාරණත්වය",
        "example": "Autori koriste izraz „pravednost“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “සාධාරණත්වය” යන පදය භාවිත කරති."
      },
      {
        "word": "pokazatelj",
        "reading": "ප්ඔක්අස්අත්එ",
        "meaning": "දර්ශකය",
        "example": "Razumevanje pojma „pokazatelj“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “දර්ශකය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "dugoročan",
        "reading": "ද්උග්ඔර්ඔඅන්",
        "meaning": "දිගුකාලීන",
        "example": "U zaključku se jasno navodi kako se „dugoročan“ primenjuje.",
        "translation": "නිගමනයේදී “දිගුකාලීන” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Kada govorite o uticaju, navedite merilo, vremenski period i zainteresovane grupe. Razlikujte korelaciju od uzročnosti i izbegavajte opšte tvrdnje bez merljivih pokazatelja.",
    "examples": [
      {
        "sr": "Održivost zahteva odgovorno korišćenje resursa.",
        "reading": "ඔද්ර්ෂ්ඉව්ඔස්ත් ස්අහ්ත්එව්අ ඔද්ග්ඔව්ඔර්න්ඔ ක්ඔර්ඉෂ්ච්එන්ය්එ ර්එස්උර්ස්අ.",
        "si": "තිරසාරභාවයට සම්පත් වගකීමෙන් භාවිත කිරීම අවශ්‍යය."
      },
      {
        "sr": "Uticaj treba meriti tokom dužeg perioda.",
        "reading": "උත්ඉත්ස්අය් ත්ර්එබ්අ ම්එර්ඉත්ඉ ත්ඔක්ඔම් ද්උෂ්එග් ප්එර්ඉඔද්අ.",
        "si": "බලපෑම දිගු කාලයක් පුරා මැනිය යුතුය."
      },
      {
        "sr": "Program je doneo korist lokalnoj zajednici.",
        "reading": "ප්ර්ඔග්ර්අම් ය්එ ද්ඔන්එඔ ක්ඔර්ඉස්ත් ල්ඔක්අල්න්ඔය් ස්අය්එද්න්ඉත්ස්ඉ.",
        "si": "වැඩසටහන ප්‍රාදේශීය ප්‍රජාවට ප්‍රතිලාභ ලබා දුන්නේය."
      },
      {
        "sr": "Pokazatelji emisija ukazuju na postepeno poboljšanje.",
        "reading": "ප්ඔක්අස්අත්එල්ය්ඉ එම්ඉස්ඉය්අ උක්අස්උය්උ න්අ ප්ඔස්ත්එප්එන්ඔ ප්ඔබ්ඔල්ය්ෂ්අන්ය්එ.",
        "si": "විමෝචන දර්ශක ක්‍රමික දියුණුවක් පෙන්වයි."
      }
    ],
    "dialogue": [
      {
        "sr": "Koji je glavni ekološki uticaj?",
        "si": "ප්‍රධාන පාරිසරික බලපෑම කුමක්ද?"
      },
      {
        "sr": "Projekat smanjuje otpad i potrošnju.",
        "si": "ව්‍යාපෘතිය අපද්‍රව්‍ය සහ පරිභෝජනය අඩු කරනවා."
      },
      {
        "sr": "Kako merimo održivost?",
        "si": "තිරසාරභාවය මනින්නේ කෙසේද?"
      },
      {
        "sr": "Pratimo resurse i dugoročne rezultate.",
        "si": "සම්පත් සහ දිගුකාලීන ප්‍රතිඵල නිරීක්ෂණය කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite najtačnije značenje.",
      "audio": "Održivost zahteva odgovorno korišćenje resursa. Uticaj treba meriti tokom dužeg perioda. Program je doneo korist lokalnoj zajednici.",
      "reading": "ඔද්ර්ෂ්ඉව්ඔස්ත් ස්අහ්ත්එව්අ ඔද්ග්ඔව්ඔර්න්ඔ ක්ඔර්ඉෂ්ච්එන්ය්එ ර්එස්උර්ස්අ. උත්ඉත්ස්අය් ත්ර්එබ්අ ම්එර්ඉත්ඉ ත්ඔක්ඔම් ද්උෂ්එග් ප්එර්ඉඔද්අ. ප්ර්ඔග්ර්අම් ය්එ ද්ඔන්එඔ ක්ඔර්ඉස්ත් ල්ඔක්අල්න්ඔය් ස්අය්එද්න්ඉත්ස්ඉ.",
      "options": [
        "තිරසාරභාවයට සම්පත් වගකීමෙන් භාවිත කිරීම අවශ්‍යය. බලපෑම දිගු කාලයක් පුරා මැනිය යුතුය.",
        "Sve tvrdnje su potpuno sigurne.",
        "Nijedan odgovor nije tačan."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji izraz najbolje opisuje glavnu ideju?",
        "options": [
          "emisija",
          "održivost",
          "pokazatelj"
        ],
        "answer": 1,
        "explanation": "Prva reč je ključni pojam ove lekcije."
      },
      {
        "prompt": "Izaberite odgovarajući stručni pojam.",
        "options": [
          "uticaj",
          "dugoročan",
          "zajednica"
        ],
        "answer": 2,
        "explanation": "Proverite značenje reči u rečniku lekcije."
      },
      {
        "prompt": "Šta poboljšava jasnoću argumenta?",
        "options": [
          "Jasna struktura i dokazi",
          "Nejasne tvrdnje",
          "Izostavljanje konteksta"
        ],
        "answer": 0,
        "explanation": "Jasna struktura pomaže čitaocu da prati argument."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nepoznate činjenice",
          "Precizno navesti ograničenja",
          "Izneti apsolutnu tvrdnju"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba otvoreno i precizno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l27",
    "unit": "C1 · Kritičko čitanje i književno tumačenje",
    "title": "C1 · 27 · Kritičko čitanje i književno tumačenje",
    "objective": "Tumačiti perspektivu, simboliku i nepouzdanog pripovedača.",
    "vocabulary": [
      {
        "word": "pripovedač",
        "reading": "ප්ර්ඉප්ඔව්එද්අ",
        "meaning": "කථකයා",
        "example": "Nepouzdani pripovedač menja čitaočevu perspektivu.",
        "translation": "විශ්වාස කළ නොහැකි කථකයා පාඨකයාගේ දෘෂ්ටිකෝණය වෙනස් කරයි."
      },
      {
        "word": "perspektiva",
        "reading": "ප්එර්ස්ප්එක්ත්ඉව්අ",
        "meaning": "දෘෂ්ටිකෝණය",
        "example": "Simbolika se razvija kroz ponavljajući motiv.",
        "translation": "නැවත නැවත මතුවන තේමාවක් හරහා සංකේතවාදය වර්ධනය වේ."
      },
      {
        "word": "simbolika",
        "reading": "ස්ඉම්බ්ඔල්ඉක්අ",
        "meaning": "සංකේතවාදය",
        "example": "Ovaj detalj može se čitati kao nagoveštaj sukoba.",
        "translation": "මෙම විස්තරය ගැටුම පිළිබඳ පූර්ව ඉඟියක් ලෙස කියවිය හැක."
      },
      {
        "word": "nagoveštaj",
        "reading": "න්අග්ඔව්එත්අය්",
        "meaning": "පූර්ව ඉඟිය",
        "example": "Tumačenje treba potkrepiti tekstualnim dokazima.",
        "translation": "අර්ථකථනය පාඨමය සාක්ෂිවලින් තහවුරු කළ යුතුය."
      },
      {
        "word": "dvosmislenost",
        "reading": "ද්ව්ඔස්ම්ඉස්ල්එන්ඔස්ත්",
        "meaning": "ද්විත්ව අර්ථය",
        "example": "U izveštaju se pojam „dvosmislenost“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ද්විත්ව අර්ථය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "motiv",
        "reading": "ම්ඔත්ඉව්",
        "meaning": "පුනරාවර්තන තේමාව",
        "example": "Autori koriste izraz „motiv“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “පුනරාවර්තන තේමාව” යන පදය භාවිත කරති."
      },
      {
        "word": "tumačenje",
        "reading": "ත්උම්අඑඑ",
        "meaning": "අර්ථකථනය",
        "example": "Razumevanje pojma „tumačenje“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අර්ථකථනය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "aluzija",
        "reading": "අල්උස්ඉය්අ",
        "meaning": "සෘජු නොවන සඳහන",
        "example": "U zaključku se jasno navodi kako se „aluzija“ primenjuje.",
        "translation": "නිගමනයේදී “සෘජු නොවන සඳහන” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Književno tumačenje treba da razlikuje tekstualni dokaz od ličnog utiska. Formulacije „može se čitati kao“, „nagoveštava“ i „pripovedač prećutkuje“ predstavljaju argumentovanu, a ne apsolutnu interpretaciju.",
    "examples": [
      {
        "sr": "Nepouzdani pripovedač menja čitaočevu perspektivu.",
        "reading": "න්එප්ඔඋස්ද්අන්ඉ ප්ර්ඉප්ඔව්එද්අච් ම්එන්ය්අ ච්ඉත්අඔච්එව්උ ප්එර්ස්ප්එක්ත්ඉව්උ.",
        "si": "විශ්වාස කළ නොහැකි කථකයා පාඨකයාගේ දෘෂ්ටිකෝණය වෙනස් කරයි."
      },
      {
        "sr": "Simbolika se razvija kroz ponavljajući motiv.",
        "reading": "ස්ඉම්බ්ඔල්ඉක්අ ස්එ ර්අස්ව්ඉය්අ ක්ර්ඔස් ප්ඔන්අව්ල්ය්අය්උච්ඉ ම්ඔත්ඉව්.",
        "si": "නැවත නැවත මතුවන තේමාවක් හරහා සංකේතවාදය වර්ධනය වේ."
      },
      {
        "sr": "Ovaj detalj može se čitati kao nagoveštaj sukoba.",
        "reading": "ඔව්අය් ද්එත්අල්ය් ම්ඔෂ්එ ස්එ ච්ඉත්අත්ඉ ක්අඔ න්අග්ඔව්එෂ්ත්අය් ස්උක්ඔබ්අ.",
        "si": "මෙම විස්තරය ගැටුම පිළිබඳ පූර්ව ඉඟියක් ලෙස කියවිය හැක."
      },
      {
        "sr": "Tumačenje treba potkrepiti tekstualnim dokazima.",
        "reading": "ත්උම්අච්එන්ය්එ ත්ර්එබ්අ ප්ඔත්ක්ර්එප්ඉත්ඉ ත්එක්ස්ත්උඅල්න්ඉම් ද්ඔක්අස්ඉම්අ.",
        "si": "අර්ථකථනය පාඨමය සාක්ෂිවලින් තහවුරු කළ යුතුය."
      }
    ],
    "dialogue": [
      {
        "sr": "Zašto pripovedač deluje nepouzdano?",
        "si": "කථකයා විශ්වාස කළ නොහැකි බව පෙනෙන්නේ ඇයි?"
      },
      {
        "sr": "Njegov iskaz se razlikuje od drugih.",
        "si": "ඔහුගේ ප්‍රකාශය අනෙක් ඒවාට වෙනස්."
      },
      {
        "sr": "Šta simbol znači na kraju?",
        "si": "අවසානයේ සංකේතයෙන් අදහස් වන්නේ කුමක්ද?"
      },
      {
        "sr": "Možda nagoveštava promenu lika.",
        "si": "එය චරිතයේ වෙනසක් ඉඟි කරනවා විය හැකියි."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite najtačnije značenje.",
      "audio": "Nepouzdani pripovedač menja čitaočevu perspektivu. Simbolika se razvija kroz ponavljajući motiv. Ovaj detalj može se čitati kao nagoveštaj sukoba.",
      "reading": "න්එප්ඔඋස්ද්අන්ඉ ප්ර්ඉප්ඔව්එද්අච් ම්එන්ය්අ ච්ඉත්අඔච්එව්උ ප්එර්ස්ප්එක්ත්ඉව්උ. ස්ඉම්බ්ඔල්ඉක්අ ස්එ ර්අස්ව්ඉය්අ ක්ර්ඔස් ප්ඔන්අව්ල්ය්අය්උච්ඉ ම්ඔත්ඉව්. ඔව්අය් ද්එත්අල්ය් ම්ඔෂ්එ ස්එ ච්ඉත්අත්ඉ ක්අඔ න්අග්ඔව්එෂ්ත්අය් ස්උක්ඔබ්අ.",
      "options": [
        "Sve tvrdnje su potpuno sigurne.",
        "විශ්වාස කළ නොහැකි කථකයා පාඨකයාගේ දෘෂ්ටිකෝණය වෙනස් කරයි. නැවත නැවත මතුවන තේමාවක් හරහා සංකේතවාදය වර්ධනය වේ.",
        "Nijedan odgovor nije tačan."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji izraz najbolje opisuje glavnu ideju?",
        "options": [
          "nagoveštaj",
          "pripovedač",
          "tumačenje"
        ],
        "answer": 1,
        "explanation": "Prva reč je ključni pojam ove lekcije."
      },
      {
        "prompt": "Izaberite odgovarajući stručni pojam.",
        "options": [
          "perspektiva",
          "aluzija",
          "dvosmislenost"
        ],
        "answer": 2,
        "explanation": "Proverite značenje reči u rečniku lekcije."
      },
      {
        "prompt": "Šta poboljšava jasnoću argumenta?",
        "options": [
          "Jasna struktura i dokazi",
          "Nejasne tvrdnje",
          "Izostavljanje konteksta"
        ],
        "answer": 0,
        "explanation": "Jasna struktura pomaže čitaocu da prati argument."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nepoznate činjenice",
          "Precizno navesti ograničenja",
          "Izneti apsolutnu tvrdnju"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba otvoreno i precizno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l28",
    "unit": "C1 · Medijski okvir i pristrasnost",
    "title": "C1 · 28 · Medijski okvir i pristrasnost",
    "objective": "Prepoznati izbor okvira, pristrasnost i jezik naslova.",
    "vocabulary": [
      {
        "word": "okvir",
        "reading": "ඔක්ව්ඉර්",
        "meaning": "රාමුව / ඉදිරිපත් කිරීමේ කෝණය",
        "example": "Naslov naglašava sukob, a ne dogovor.",
        "translation": "සිරස්තලය එකඟතාවට වඩා ගැටුම අවධාරණය කරයි."
      },
      {
        "word": "pristrasnost",
        "reading": "ප්ර්ඉස්ත්ර්අස්න්ඔස්ත්",
        "meaning": "පක්ෂපාතීත්වය",
        "example": "Nedostajući kontekst može promeniti značenje izjave.",
        "translation": "අතුරුදහන් සන්දර්භය ප්‍රකාශයක අර්ථය වෙනස් කළ හැක."
      },
      {
        "word": "naslov",
        "reading": "න්අස්ල්ඔව්",
        "meaning": "සිරස්තලය",
        "example": "Provera činjenica otkrila je netačan podatak.",
        "translation": "කරුණු පරීක්ෂාවෙන් වැරදි දත්තයක් හෙළි විය."
      },
      {
        "word": "izvor",
        "reading": "ඉස්ව්ඔර්",
        "meaning": "මූලාශ්‍රය",
        "example": "Treba uporediti više nezavisnih izvora.",
        "translation": "ස්වාධීන මූලාශ්‍ර කිහිපයක් සසඳා බැලිය යුතුය."
      },
      {
        "word": "izostavljanje",
        "reading": "ඉස්ඔස්ත්අව්අඑ",
        "meaning": "අත්හැරීම",
        "example": "U izveštaju se pojam „izostavljanje“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “අත්හැරීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "provera činjenica",
        "reading": "ප්ර්ඔව්එර්අ ඉඑන්ඉත්ස්අ",
        "meaning": "කරුණු පරීක්ෂාව",
        "example": "Autori koriste izraz „provera činjenica“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “කරුණු පරීක්ෂාව” යන පදය භාවිත කරති."
      },
      {
        "word": "ton",
        "reading": "ත්ඔන්",
        "meaning": "ස්වරය",
        "example": "Razumevanje pojma „ton“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “ස්වරය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "kontekst",
        "reading": "ක්ඔන්ත්එක්ස්ත්",
        "meaning": "සන්දර්භය",
        "example": "U zaključku se jasno navodi kako se „kontekst“ primenjuje.",
        "translation": "නිගමනයේදී “සන්දර්භය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Medijski okvir utiče na to šta publika smatra važnim. Uporedite naslov, izbor izvora, izostavljene činjenice i ton. Razlikujte činjeničnu grešku od pristrasnog izbora naglaska.",
    "examples": [
      {
        "sr": "Naslov naglašava sukob, a ne dogovor.",
        "reading": "න්අස්ල්ඔව් න්අග්ල්අෂ්අව්අ ස්උක්ඔබ්, අ න්එ ද්ඔග්ඔව්ඔර්.",
        "si": "සිරස්තලය එකඟතාවට වඩා ගැටුම අවධාරණය කරයි."
      },
      {
        "sr": "Nedostajući kontekst može promeniti značenje izjave.",
        "reading": "න්එද්ඔස්ත්අය්උච්ඉ ක්ඔන්ත්එක්ස්ත් ම්ඔෂ්එ ප්ර්ඔම්එන්ඉත්ඉ ස්න්අච්එන්ය්එ ඉස්ය්අව්එ.",
        "si": "අතුරුදහන් සන්දර්භය ප්‍රකාශයක අර්ථය වෙනස් කළ හැක."
      },
      {
        "sr": "Provera činjenica otkrila je netačan podatak.",
        "reading": "ප්ර්ඔව්එර්අ ච්ඉන්ය්එන්ඉත්ස්අ ඔත්ක්ර්ඉල්අ ය්එ න්එත්අච්අන් ප්ඔද්අත්අක්.",
        "si": "කරුණු පරීක්ෂාවෙන් වැරදි දත්තයක් හෙළි විය."
      },
      {
        "sr": "Treba uporediti više nezavisnih izvora.",
        "reading": "ත්ර්එබ්අ උප්ඔර්එද්ඉත්ඉ ව්ඉෂ්එ න්එස්අව්ඉස්න්ඉහ් ඉස්ව්ඔර්අ.",
        "si": "ස්වාධීන මූලාශ්‍ර කිහිපයක් සසඳා බැලිය යුතුය."
      }
    ],
    "dialogue": [
      {
        "sr": "Zašto naslov izdvaja samo jedan detalj?",
        "si": "ශීර්ෂය එක් විස්තරයක් පමණක් ඉස්මතු කරන්නේ ඇයි?"
      },
      {
        "sr": "Takav okvir utiče na utisak čitaoca.",
        "si": "එවැනි ඉදිරිපත් කිරීමක් පාඨකයාගේ හැඟීමට බලපානවා."
      },
      {
        "sr": "Da li članak prikazuje drugu stranu?",
        "si": "ලිපිය අනෙක් පැත්තත් පෙන්වනවාද?"
      },
      {
        "sr": "Pominje je tek u poslednjem pasusu.",
        "si": "එය සඳහන් කරන්නේ අවසාන ඡේදයේ පමණයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite najtačnije značenje.",
      "audio": "Naslov naglašava sukob, a ne dogovor. Nedostajući kontekst može promeniti značenje izjave. Provera činjenica otkrila je netačan podatak.",
      "reading": "න්අස්ල්ඔව් න්අග්ල්අෂ්අව්අ ස්උක්ඔබ්, අ න්එ ද්ඔග්ඔව්ඔර්. න්එද්ඔස්ත්අය්උච්ඉ ක්ඔන්ත්එක්ස්ත් ම්ඔෂ්එ ප්ර්ඔම්එන්ඉත්ඉ ස්න්අච්එන්ය්එ ඉස්ය්අව්එ. ප්ර්ඔව්එර්අ ච්ඉන්ය්එන්ඉත්ස්අ ඔත්ක්ර්ඉල්අ ය්එ න්එත්අච්අන් ප්ඔද්අත්අක්.",
      "options": [
        "Sve tvrdnje su potpuno sigurne.",
        "Nijedan odgovor nije tačan.",
        "සිරස්තලය එකඟතාවට වඩා ගැටුම අවධාරණය කරයි. අතුරුදහන් සන්දර්භය ප්‍රකාශයක අර්ථය වෙනස් කළ හැක."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji izraz najbolje opisuje glavnu ideju?",
        "options": [
          "izvor",
          "okvir",
          "ton"
        ],
        "answer": 1,
        "explanation": "Prva reč je ključni pojam ove lekcije."
      },
      {
        "prompt": "Izaberite odgovarajući stručni pojam.",
        "options": [
          "pristrasnost",
          "kontekst",
          "izostavljanje"
        ],
        "answer": 2,
        "explanation": "Proverite značenje reči u rečniku lekcije."
      },
      {
        "prompt": "Šta poboljšava jasnoću argumenta?",
        "options": [
          "Jasna struktura i dokazi",
          "Nejasne tvrdnje",
          "Izostavljanje konteksta"
        ],
        "answer": 0,
        "explanation": "Jasna struktura pomaže čitaocu da prati argument."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nepoznate činjenice",
          "Precizno navesti ograničenja",
          "Izneti apsolutnu tvrdnju"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba otvoreno i precizno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l29",
    "unit": "C1 · Uslovne konstrukcije i ograđivanje tvrdnji",
    "title": "C1 · 29 · Uslovne konstrukcije i ograđivanje tvrdnji",
    "objective": "Izražavati složene uslove, pretpostavke i stepen sigurnosti.",
    "vocabulary": [
      {
        "word": "pretpostavka",
        "reading": "ප්ර්එත්ප්ඔස්ත්අව්ක්අ",
        "meaning": "උපකල්පනය",
        "example": "Da smo ranije reagovali, posledice bi bile blaže.",
        "translation": "අපි කලින් ක්‍රියා කළා නම්, ප්‍රතිවිපාක අඩු විය හැකිව තිබුණි."
      },
      {
        "word": "verovatnoća",
        "reading": "ව්එර්ඔව්අත්න්ඔඅ",
        "meaning": "සම්භාවිතාව",
        "example": "Ukoliko se potvrdi pretpostavka, plan će biti izmenjen.",
        "translation": "උපකල්පනය තහවුරු වුවහොත් සැලැස්ම සංශෝධනය කෙරේ."
      },
      {
        "word": "uslovno",
        "reading": "උස්ල්ඔව්න්ඔ",
        "meaning": "කොන්දේසි සහිත",
        "example": "Ne može se isključiti mogućnost dodatnih troškova.",
        "translation": "අමතර වියදම් ඇතිවීමේ හැකියාව බැහැර කළ නොහැක."
      },
      {
        "word": "hipotetički",
        "reading": "හ්ඉප්ඔත්එත්ඉක්ඉ",
        "meaning": "කල්පිත",
        "example": "Zaključak važi pod uslovom da su podaci tačni.",
        "translation": "දත්ත නිවැරදි නම් පමණක් නිගමනය වලංගු වේ."
      },
      {
        "word": "ograda",
        "reading": "ඔග්ර්අද්අ",
        "meaning": "සීමා දැක්වීම",
        "example": "U izveštaju se pojam „ograda“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “සීමා දැක්වීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "izvesnost",
        "reading": "ඉස්ව්එස්න්ඔස්ත්",
        "meaning": "නිශ්චිතභාවය",
        "example": "Autori koriste izraz „izvesnost“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “නිශ්චිතභාවය” යන පදය භාවිත කරති."
      },
      {
        "word": "posledica",
        "reading": "ප්ඔස්ල්එද්ඉත්ස්අ",
        "meaning": "ප්‍රතිවිපාකය",
        "example": "Razumevanje pojma „posledica“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “ප්‍රතිවිපාකය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "kontrafaktualan",
        "reading": "ක්ඔන්ත්ර්අෆ්අක්ත්උඅල්අන්",
        "meaning": "විකල්ප අතීත තත්ත්වයක්",
        "example": "U zaključku se jasno navodi kako se „kontrafaktualan“ primenjuje.",
        "translation": "නිගමනයේදී “විකල්ප අතීත තත්ත්වයක්” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Ograđivanje tvrdnje precizira stepen sigurnosti: „verovatno“, „pod uslovom da“, „ukoliko se pokaže“ i „ne može se isključiti“. Uslovne rečenice mogu opisivati stvarne, hipotetičke ili kontrafaktičke situacije.",
    "examples": [
      {
        "sr": "Da smo ranije reagovali, posledice bi bile blaže.",
        "reading": "ද්අ ස්ම්ඔ ර්අන්ඉය්එ ර්එඅග්ඔව්අල්ඉ, ප්ඔස්ල්එද්ඉත්ස්එ බ්ඉ බ්ඉල්එ බ්ල්අෂ්එ.",
        "si": "අපි කලින් ක්‍රියා කළා නම්, ප්‍රතිවිපාක අඩු විය හැකිව තිබුණි."
      },
      {
        "sr": "Ukoliko se potvrdi pretpostavka, plan će biti izmenjen.",
        "reading": "උක්ඔල්ඉක්ඔ ස්එ ප්ඔත්ව්ර්ද්ඉ ප්ර්එත්ප්ඔස්ත්අව්ක්අ, ප්ල්අන් ච්එ බ්ඉත්ඉ ඉස්ම්එන්ය්එන්.",
        "si": "උපකල්පනය තහවුරු වුවහොත් සැලැස්ම සංශෝධනය කෙරේ."
      },
      {
        "sr": "Ne može se isključiti mogućnost dodatnih troškova.",
        "reading": "න්එ ම්ඔෂ්එ ස්එ ඉස්ක්ල්ය්උච්ඉත්ඉ ම්ඔග්උච්න්ඔස්ත් ද්ඔද්අත්න්ඉහ් ත්ර්ඔෂ්ක්ඔව්අ.",
        "si": "අමතර වියදම් ඇතිවීමේ හැකියාව බැහැර කළ නොහැක."
      },
      {
        "sr": "Zaključak važi pod uslovom da su podaci tačni.",
        "reading": "ස්අක්ල්ය්උච්අක් ව්අෂ්ඉ ප්ඔද් උස්ල්ඔව්ඔම් ද්අ ස්උ ප්ඔද්අත්ස්ඉ ත්අච්න්ඉ.",
        "si": "දත්ත නිවැරදි නම් පමණක් නිගමනය වලංගු වේ."
      }
    ],
    "dialogue": [
      {
        "sr": "Da li je prognoza potpuno sigurna?",
        "si": "පුරෝකථනය සම්පූර්ණයෙන් නිශ්චිතද?"
      },
      {
        "sr": "Važi ako se sadašnji trend nastavi.",
        "si": "දැනට ඇති ප්‍රවණතාව පැවතුණොත් එය වලංගුයි."
      },
      {
        "sr": "A ako troškovi porastu?",
        "si": "වියදම් වැඩි වුවහොත්?"
      },
      {
        "sr": "Tada moramo prilagoditi procenu.",
        "si": "එවිට ඇස්තමේන්තුව සකස් කළ යුතුයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite najtačnije značenje.",
      "audio": "Da smo ranije reagovali, posledice bi bile blaže. Ukoliko se potvrdi pretpostavka, plan će biti izmenjen. Ne može se isključiti mogućnost dodatnih troškova.",
      "reading": "ද්අ ස්ම්ඔ ර්අන්ඉය්එ ර්එඅග්ඔව්අල්ඉ, ප්ඔස්ල්එද්ඉත්ස්එ බ්ඉ බ්ඉල්එ බ්ල්අෂ්එ. උක්ඔල්ඉක්ඔ ස්එ ප්ඔත්ව්ර්ද්ඉ ප්ර්එත්ප්ඔස්ත්අව්ක්අ, ප්ල්අන් ච්එ බ්ඉත්ඉ ඉස්ම්එන්ය්එන්. න්එ ම්ඔෂ්එ ස්එ ඉස්ක්ල්ය්උච්ඉත්ඉ ම්ඔග්උච්න්ඔස්ත් ද්ඔද්අත්න්ඉහ් ත්ර්ඔෂ්ක්ඔව්අ.",
      "options": [
        "අපි කලින් ක්‍රියා කළා නම්, ප්‍රතිවිපාක අඩු විය හැකිව තිබුණි. උපකල්පනය තහවුරු වුවහොත් සැලැස්ම සංශෝධනය කෙරේ.",
        "Sve tvrdnje su potpuno sigurne.",
        "Nijedan odgovor nije tačan."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji izraz najbolje opisuje glavnu ideju?",
        "options": [
          "hipotetički",
          "pretpostavka",
          "posledica"
        ],
        "answer": 1,
        "explanation": "Prva reč je ključni pojam ove lekcije."
      },
      {
        "prompt": "Izaberite odgovarajući stručni pojam.",
        "options": [
          "verovatnoća",
          "kontrafaktualan",
          "ograda"
        ],
        "answer": 2,
        "explanation": "Proverite značenje reči u rečniku lekcije."
      },
      {
        "prompt": "Šta poboljšava jasnoću argumenta?",
        "options": [
          "Jasna struktura i dokazi",
          "Nejasne tvrdnje",
          "Izostavljanje konteksta"
        ],
        "answer": 0,
        "explanation": "Jasna struktura pomaže čitaocu da prati argument."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nepoznate činjenice",
          "Precizno navesti ograničenja",
          "Izneti apsolutnu tvrdnju"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba otvoreno i precizno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l30",
    "unit": "C1 · Uređivanje složenih tekstova i preciznost",
    "title": "C1 · 30 · Uređivanje složenih tekstova i preciznost",
    "objective": "Uređivati složene tekstove radi jasnoće, tačnosti i doslednosti.",
    "vocabulary": [
      {
        "word": "preciznost",
        "reading": "ප්ර්එත්ස්ඉස්න්ඔස්ත්",
        "meaning": "නිරවද්‍යතාව",
        "example": "Ovaj pasus treba preformulisati radi jasnoće.",
        "translation": "පැහැදිලිභාවය සඳහා මෙම ඡේදය නැවත සකස් කළ යුතුය."
      },
      {
        "word": "dvosmislen",
        "reading": "ද්ව්ඔස්ම්ඉස්ල්එන්",
        "meaning": "අපැහැදිලි / දෙඅර්ථ",
        "example": "Nedosledna terminologija zbunjuje čitaoca.",
        "translation": "අනුකූල නොවන පාරිභාෂික වචන පාඨකයා ව්‍යාකූල කරයි."
      },
      {
        "word": "dosledan",
        "reading": "ද්ඔස්ල්එද්අන්",
        "meaning": "අනුකූල",
        "example": "Uklonite suvišna ponavljanja, ali sačuvajte nijansu.",
        "translation": "අනවශ්‍ය පුනරාවර්තන ඉවත් කළත් අර්ථ සූක්ෂ්මතාව රැකගන්න."
      },
      {
        "word": "suvišan",
        "reading": "ස්උව්ඉඅන්",
        "meaning": "අනවශ්‍ය නැවතීම",
        "example": "Lektorisanje obuhvata gramatiku i interpunkciju.",
        "translation": "භාෂා නිවැරදි කිරීමේදී ව්‍යාකරණය සහ විරාම ලකුණු පරීක්ෂා කෙරේ."
      },
      {
        "word": "preformulisati",
        "reading": "ප්ර්එෆ්ඔර්ම්උල්ඉස්අත්ඉ",
        "meaning": "නැවත සකස් කිරීම",
        "example": "U izveštaju se pojam „preformulisati“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “නැවත සකස් කිරීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "referenca",
        "reading": "ර්එෆ්එර්එන්ත්ස්අ",
        "meaning": "යොමුව",
        "example": "Autori koriste izraz „referenca“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “යොමුව” යන පදය භාවිත කරති."
      },
      {
        "word": "sažetost",
        "reading": "ස්අඑත්ඔස්ත්",
        "meaning": "සංක්ෂිප්තභාවය",
        "example": "Razumevanje pojma „sažetost“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “සංක්ෂිප්තභාවය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "lektorisanje",
        "reading": "ල්එක්ත්ඔර්ඉස්අඑ",
        "meaning": "භාෂා නිවැරදි කිරීම",
        "example": "U zaključku se jasno navodi kako se „lektorisanje“ primenjuje.",
        "translation": "නිගමනයේදී “භාෂා නිවැරදි කිරීම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Pri uređivanju proverite strukturu pasusa, reference zamenica, doslednost termina i suvišna ponavljanja. Složenu rečenicu podelite kada odnos među idejama postane nejasan; sažetost ne sme ukloniti važnu nijansu.",
    "examples": [
      {
        "sr": "Ovaj pasus treba preformulisati radi jasnoće.",
        "reading": "ඔව්අය් ප්අස්උස් ත්ර්එබ්අ ප්ර්එෆ්ඔර්ම්උල්ඉස්අත්ඉ ර්අද්ඉ ය්අස්න්ඔච්එ.",
        "si": "පැහැදිලිභාවය සඳහා මෙම ඡේදය නැවත සකස් කළ යුතුය."
      },
      {
        "sr": "Nedosledna terminologija zbunjuje čitaoca.",
        "reading": "න්එද්ඔස්ල්එද්න්අ ත්එර්ම්ඉන්ඔල්ඔග්ඉය්අ ස්බ්උන්ය්උය්එ ච්ඉත්අඔත්ස්අ.",
        "si": "අනුකූල නොවන පාරිභාෂික වචන පාඨකයා ව්‍යාකූල කරයි."
      },
      {
        "sr": "Uklonite suvišna ponavljanja, ali sačuvajte nijansu.",
        "reading": "උක්ල්ඔන්ඉත්එ ස්උව්ඉෂ්න්අ ප්ඔන්අව්ල්ය්අන්ය්අ, අල්ඉ ස්අච්උව්අය්ත්එ න්ඉය්අන්ස්උ.",
        "si": "අනවශ්‍ය පුනරාවර්තන ඉවත් කළත් අර්ථ සූක්ෂ්මතාව රැකගන්න."
      },
      {
        "sr": "Lektorisanje obuhvata gramatiku i interpunkciju.",
        "reading": "ල්එක්ත්ඔර්ඉස්අන්ය්එ ඔබ්උහ්ව්අත්අ ග්ර්අම්අත්ඉක්උ ඉ ඉන්ත්එර්ප්උන්ක්ත්ස්ඉය්උ.",
        "si": "භාෂා නිවැරදි කිරීමේදී ව්‍යාකරණය සහ විරාම ලකුණු පරීක්ෂා කෙරේ."
      }
    ],
    "dialogue": [
      {
        "sr": "Ovaj pasus ima dva moguća značenja.",
        "si": "මෙම ඡේදයට අර්ථ දෙකක් තිබිය හැකියි."
      },
      {
        "sr": "Treba precizirati na šta se zamenica odnosi.",
        "si": "සර්වනාමය යොමු වන්නේ කුමකටදැයි පැහැදිලි කළ යුතුයි."
      },
      {
        "sr": "Da li je termin dosledan u celom tekstu?",
        "si": "මුළු ලේඛනය පුරාම පදය එකසේ භාවිතා කර තිබේද?"
      },
      {
        "sr": "Proveriću sve odeljke i ujednačiti ga.",
        "si": "සියලු කොටස් පරීක්ෂා කර එය එකසේ සකස් කරන්නම්."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite najtačnije značenje.",
      "audio": "Ovaj pasus treba preformulisati radi jasnoće. Nedosledna terminologija zbunjuje čitaoca. Uklonite suvišna ponavljanja, ali sačuvajte nijansu.",
      "reading": "ඔව්අය් ප්අස්උස් ත්ර්එබ්අ ප්ර්එෆ්ඔර්ම්උල්ඉස්අත්ඉ ර්අද්ඉ ය්අස්න්ඔච්එ. න්එද්ඔස්ල්එද්න්අ ත්එර්ම්ඉන්ඔල්ඔග්ඉය්අ ස්බ්උන්ය්උය්එ ච්ඉත්අඔත්ස්අ. උක්ල්ඔන්ඉත්එ ස්උව්ඉෂ්න්අ ප්ඔන්අව්ල්ය්අන්ය්අ, අල්ඉ ස්අච්උව්අය්ත්එ න්ඉය්අන්ස්උ.",
      "options": [
        "Sve tvrdnje su potpuno sigurne.",
        "පැහැදිලිභාවය සඳහා මෙම ඡේදය නැවත සකස් කළ යුතුය. අනුකූල නොවන පාරිභාෂික වචන පාඨකයා ව්‍යාකූල කරයි.",
        "Nijedan odgovor nije tačan."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji izraz najbolje opisuje glavnu ideju?",
        "options": [
          "suvišan",
          "preciznost",
          "sažetost"
        ],
        "answer": 1,
        "explanation": "Prva reč je ključni pojam ove lekcije."
      },
      {
        "prompt": "Izaberite odgovarajući stručni pojam.",
        "options": [
          "dvosmislen",
          "lektorisanje",
          "preformulisati"
        ],
        "answer": 2,
        "explanation": "Proverite značenje reči u rečniku lekcije."
      },
      {
        "prompt": "Šta poboljšava jasnoću argumenta?",
        "options": [
          "Jasna struktura i dokazi",
          "Nejasne tvrdnje",
          "Izostavljanje konteksta"
        ],
        "answer": 0,
        "explanation": "Jasna struktura pomaže čitaocu da prati argument."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Sakriti nepoznate činjenice",
          "Precizno navesti ograničenja",
          "Izneti apsolutnu tvrdnju"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba otvoreno i precizno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l31",
    "unit": "C1 · Diplomatija i taktična komunikacija",
    "title": "C1 · 31 · Diplomatija i taktična komunikacija",
    "objective": "Izrazite neslaganje s poštovanjem koristeći ublažene predloge u osetljivim situacijama.",
    "vocabulary": [
      {
        "word": "taktičan",
        "reading": "ත්අක්ත්ඉච්අන්",
        "meaning": "උපායශීලී",
        "example": "Važno je uvažiti i drugačije mišljenje.",
        "translation": "වෙනස් මතයක්ද සලකා පිළිගැනීම වැදගත්ය."
      },
      {
        "word": "diplomatija",
        "reading": "ද්ඉප්ල්ඔම්අත්ඉය්අ",
        "meaning": "රාජ්‍යතාන්ත්‍රිකභාවය",
        "example": "Možda bismo mogli da razmotrimo drugu mogućnost.",
        "translation": "සමහරවිට අපට වෙනත් හැකියාවක් සලකා බැලිය හැක."
      },
      {
        "word": "uvažiti",
        "reading": "උව්අෂ්ඉත්ඉ",
        "meaning": "සලකා පිළිගැනීම",
        "example": "Njegova formulacija bila je taktična i jasna.",
        "translation": "ඔහුගේ වචන යෙදීම උපායශීලී සහ පැහැදිලි විය."
      },
      {
        "word": "neslaganje",
        "reading": "න්එස්ල්අග්අන්ය්එ",
        "meaning": "එකඟ නොවීම",
        "example": "Uz malo obzira, razgovor ostaje konstruktivan.",
        "translation": "මඳ සැලකිල්ලකින් සාකච්ඡාව ඵලදායීව පවත්වාගත හැක."
      },
      {
        "word": "obzir",
        "reading": "ඔබ්ස්ඉර්",
        "meaning": "සැලකිල්ල",
        "example": "U izveštaju se pojam „obzir“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “සැලකිල්ල” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "formulacija",
        "reading": "ෆ්ඔර්ම්උල්අත්ස්ඉය්අ",
        "meaning": "වචන යෙදීම",
        "example": "Autori koriste izraz „formulacija“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “වචන යෙදීම” යන පදය භාවිත කරති."
      },
      {
        "word": "uzdržan",
        "reading": "උස්ද්ර්ෂ්අන්",
        "meaning": "සංයමයෙන් යුතු",
        "example": "Razumevanje pojma „uzdržan“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “සංයමයෙන් යුතු” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "predlog",
        "reading": "ප්ර්එද්ල්ඔග්",
        "meaning": "යෝජනාව",
        "example": "U zaključku se jasno navodi kako se „predlog“ primenjuje.",
        "translation": "නිගමනයේදී “යෝජනාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "සංවේදී අවස්ථාවලදී මෘදු යෝජනා භාවිත කරමින් විරුද්ධතාව ගෞරවයෙන් ප්‍රකාශ කරන්න.",
    "examples": [
      {
        "sr": "Važno je uvažiti i drugačije mišljenje.",
        "reading": "ව්අෂ්න්ඔ ය්එ උව්අෂ්ඉත්ඉ ඉ ද්ර්උග්අච්ඉය්එ ම්ඉෂ්ල්ය්එන්ය්එ.",
        "si": "වෙනස් මතයක්ද සලකා පිළිගැනීම වැදගත්ය."
      },
      {
        "sr": "Možda bismo mogli da razmotrimo drugu mogućnost.",
        "reading": "ම්ඔෂ්ද්අ බ්ඉස්ම්ඔ ම්ඔග්ල්ඉ ද්අ ර්අස්ම්ඔත්ර්ඉම්ඔ ද්ර්උග්උ ම්ඔග්උච්න්ඔස්ත්.",
        "si": "සමහරවිට අපට වෙනත් හැකියාවක් සලකා බැලිය හැක."
      },
      {
        "sr": "Njegova formulacija bila je taktična i jasna.",
        "reading": "න්ය්එග්ඔව්අ ෆ්ඔර්ම්උල්අත්ස්ඉය්අ බ්ඉල්අ ය්එ ත්අක්ත්ඉච්න්අ ඉ ය්අස්න්අ.",
        "si": "ඔහුගේ වචන යෙදීම උපායශීලී සහ පැහැදිලි විය."
      },
      {
        "sr": "Uz malo obzira, razgovor ostaje konstruktivan.",
        "reading": "උස් ම්අල්ඔ ඔබ්ස්ඉර්අ, ර්අස්ග්ඔව්ඔර් ඔස්ත්අය්එ ක්ඔන්ස්ත්ර්උක්ත්ඉව්අන්.",
        "si": "මඳ සැලකිල්ලකින් සාකච්ඡාව ඵලදායීව පවත්වාගත හැක."
      }
    ],
    "dialogue": [
      {
        "sr": "Kako da izrazimo neslaganje taktično?",
        "si": "අකමැත්ත රාජ්‍යතාන්ත්‍රිකව ප්‍රකාශ කරන්නේ කෙසේද?"
      },
      {
        "sr": "Počnimo od zajedničkog cilja.",
        "si": "පොදු අරමුණෙන් ආරම්භ කරමු."
      },
      {
        "sr": "Zatim iznesimo svoje rezerve?",
        "si": "ඊට පසු අපගේ සැකයන් ඉදිරිපත් කරමුද?"
      },
      {
        "sr": "Da, jasno i uz poštovanje.",
        "si": "ඔව්, පැහැදිලිව සහ ගෞරවයෙන්."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno tumačenje.",
      "audio": "Važno je uvažiti i drugačije mišljenje. Možda bismo mogli da razmotrimo drugu mogućnost. Njegova formulacija bila je taktična i jasna. Uz malo obzira, razgovor ostaje konstruktivan.",
      "reading": "ව්අෂ්න්ඔ ය්එ උව්අෂ්ඉත්ඉ ඉ ද්ර්උග්අච්ඉය්එ ම්ඉෂ්ල්ය්එන්ය්එ. ම්ඔෂ්ද්අ බ්ඉස්ම්ඔ ම්ඔග්ල්ඉ ද්අ ර්අස්ම්ඔත්ර්ඉම්ඔ ද්ර්උග්උ ම්ඔග්උච්න්ඔස්ත්. න්ය්එග්ඔව්අ ෆ්ඔර්ම්උල්අත්ස්ඉය්අ බ්ඉල්අ ය්එ ත්අක්ත්ඉච්න්අ ඉ ය්අස්න්අ. උස් ම්අල්ඔ ඔබ්ස්ඉර්අ, ර්අස්ග්ඔව්ඔර් ඔස්ත්අය්එ ක්ඔන්ස්ත්ර්උක්ත්ඉව්අන්.",
      "options": [
        "Svi podaci su potpuno sigurni.",
        "වෙනස් මතයක්ද සලකා පිළිගැනීම වැදගත්ය. සමහරවිට අපට වෙනත් හැකියාවක් සලකා බැලිය හැක.",
        "Nijedan odgovor nije tačan."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji je ključni pojam ove lekcije?",
        "options": [
          "neslaganje",
          "taktičan",
          "uzdržan"
        ],
        "answer": 1,
        "explanation": "Prva reč je jedan od ključnih pojmova lekcije."
      },
      {
        "prompt": "Izaberite odgovarajući stručni izraz.",
        "options": [
          "diplomatija",
          "predlog",
          "obzir"
        ],
        "answer": 2,
        "explanation": "Proverite značenje u listi reči."
      },
      {
        "prompt": "Šta najviše doprinosi pouzdanom zaključku?",
        "options": [
          "Jasni kriterijumi i proverljivi dokazi",
          "Izostavljanje ograničenja",
          "Preterano uopštavanje"
        ],
        "answer": 0,
        "explanation": "Zaključak treba zasnovati na dokazima."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Prikazati pretpostavke kao činjenice",
          "Otvoreno navesti ograničenja",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba jasno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l32",
    "unit": "C1 · Procena javnih politika",
    "title": "C1 · 32 · Procena javnih politika",
    "objective": "Pri proceni javnih politika razmotrite ciljeve, početno stanje, pokazatelje i neželjene posledice.",
    "vocabulary": [
      {
        "word": "mera",
        "reading": "ම්එර්අ",
        "meaning": "ක්‍රියාමාර්ගය",
        "example": "Evaluacija obuhvata i neželjene posledice.",
        "translation": "ඇගයීමට අනපේක්ෂිත ප්‍රතිවිපාකද ඇතුළත් වේ."
      },
      {
        "word": "ishod",
        "reading": "ඉස්හ්ඔද්",
        "meaning": "ප්‍රතිඵලය",
        "example": "Polazna osnova omogućava smisleno poređenje.",
        "translation": "ආරම්භක මට්ටම අර්ථවත් සැසඳීමකට ඉඩ සලසයි."
      },
      {
        "word": "učinak",
        "reading": "උච්ඉන්අක්",
        "meaning": "ඵලදායීතාව",
        "example": "Pokazatelji treba da budu merljivi i relevantni.",
        "translation": "දර්ශක මැනිය හැකි සහ අදාළ විය යුතුය."
      },
      {
        "word": "pokazatelj",
        "reading": "ප්ඔක්අස්අත්එල්ය්",
        "meaning": "දර්ශකය",
        "example": "Dobar ishod sam po sebi ne dokazuje uzročnost.",
        "translation": "හොඳ ප්‍රතිඵලයක් පමණක් හේතුකාරකත්වය තහවුරු නොකරයි."
      },
      {
        "word": "polazna osnova",
        "reading": "ප්ඔල්අස්න්අ ඔස්න්ඔව්අ",
        "meaning": "ආරම්භක මට්ටම",
        "example": "U izveštaju se pojam „polazna osnova“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ආරම්භක මට්ටම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "evaluacija",
        "reading": "එව්අල්උඅත්ස්ඉය්අ",
        "meaning": "ඇගයීම",
        "example": "Autori koriste izraz „evaluacija“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ඇගයීම” යන පදය භාවිත කරති."
      },
      {
        "word": "sprovedba",
        "reading": "ස්ප්ර්ඔව්එද්බ්අ",
        "meaning": "ක්‍රියාත්මක කිරීම",
        "example": "Razumevanje pojma „sprovedba“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “ක්‍රියාත්මක කිරීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "neželjena posledica",
        "reading": "න්එෂ්එල්ය්එන්අ ප්ඔස්ල්එද්ඉත්ස්අ",
        "meaning": "අනපේක්ෂිත ප්‍රතිවිපාකය",
        "example": "U zaključku se jasno navodi kako se „neželjena posledica“ primenjuje.",
        "translation": "නිගමනයේදී “අනපේක්ෂිත ප්‍රතිවිපාකය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "ප්‍රතිපත්ති ඇගයීමේදී අරමුණු, ආරම්භක මට්ටම්, මිනුම් දර්ශක සහ අනපේක්ෂිත ප්‍රතිවිපාක සලකා බලන්න.",
    "examples": [
      {
        "sr": "Evaluacija obuhvata i neželjene posledice.",
        "reading": "එව්අල්උඅත්ස්ඉය්අ ඔබ්උහ්ව්අත්අ ඉ න්එෂ්එල්ය්එන්එ ප්ඔස්ල්එද්ඉත්ස්එ.",
        "si": "ඇගයීමට අනපේක්ෂිත ප්‍රතිවිපාකද ඇතුළත් වේ."
      },
      {
        "sr": "Polazna osnova omogućava smisleno poređenje.",
        "reading": "ප්ඔල්අස්න්අ ඔස්න්ඔව්අ ඔම්ඔග්උච්අව්අ ස්ම්ඉස්ල්එන්ඔ ප්ඔර්එජ්එන්ය්එ.",
        "si": "ආරම්භක මට්ටම අර්ථවත් සැසඳීමකට ඉඩ සලසයි."
      },
      {
        "sr": "Pokazatelji treba da budu merljivi i relevantni.",
        "reading": "ප්ඔක්අස්අත්එල්ය්ඉ ත්ර්එබ්අ ද්අ බ්උද්උ ම්එර්ල්ය්ඉව්ඉ ඉ ර්එල්එව්අන්ත්න්ඉ.",
        "si": "දර්ශක මැනිය හැකි සහ අදාළ විය යුතුය."
      },
      {
        "sr": "Dobar ishod sam po sebi ne dokazuje uzročnost.",
        "reading": "ද්ඔබ්අර් ඉස්හ්ඔද් ස්අම් ප්ඔ ස්එබ්ඉ න්එ ද්ඔක්අස්උය්එ උස්ර්ඔච්න්ඔස්ත්.",
        "si": "හොඳ ප්‍රතිඵලයක් පමණක් හේතුකාරකත්වය තහවුරු නොකරයි."
      }
    ],
    "dialogue": [
      {
        "sr": "Kako ćemo proceniti ovu meru?",
        "si": "මෙම පියවර තක්සේරු කරන්නේ කෙසේද?"
      },
      {
        "sr": "Uporedićemo početne i završne pokazatelje.",
        "si": "ආරම්භක සහ අවසාන දර්ශක සසඳමු."
      },
      {
        "sr": "Da li je to dovoljno?",
        "si": "එය ප්‍රමාණවත්ද?"
      },
      {
        "sr": "Uključićemo i povratne informacije građana.",
        "si": "ජනතාවගේ ප්‍රතිචාරද ඇතුළත් කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno tumačenje.",
      "audio": "Evaluacija obuhvata i neželjene posledice. Polazna osnova omogućava smisleno poređenje. Pokazatelji treba da budu merljivi i relevantni. Dobar ishod sam po sebi ne dokazuje uzročnost.",
      "reading": "එව්අල්උඅත්ස්ඉය්අ ඔබ්උහ්ව්අත්අ ඉ න්එෂ්එල්ය්එන්එ ප්ඔස්ල්එද්ඉත්ස්එ. ප්ඔල්අස්න්අ ඔස්න්ඔව්අ ඔම්ඔග්උච්අව්අ ස්ම්ඉස්ල්එන්ඔ ප්ඔර්එජ්එන්ය්එ. ප්ඔක්අස්අත්එල්ය්ඉ ත්ර්එබ්අ ද්අ බ්උද්උ ම්එර්ල්ය්ඉව්ඉ ඉ ර්එල්එව්අන්ත්න්ඉ. ද්ඔබ්අර් ඉස්හ්ඔද් ස්අම් ප්ඔ ස්එබ්ඉ න්එ ද්ඔක්අස්උය්එ උස්ර්ඔච්න්ඔස්ත්.",
      "options": [
        "Svi podaci su potpuno sigurni.",
        "Nijedan odgovor nije tačan.",
        "ඇගයීමට අනපේක්ෂිත ප්‍රතිවිපාකද ඇතුළත් වේ. ආරම්භක මට්ටම අර්ථවත් සැසඳීමකට ඉඩ සලසයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji je ključni pojam ove lekcije?",
        "options": [
          "pokazatelj",
          "mera",
          "sprovedba"
        ],
        "answer": 1,
        "explanation": "Prva reč je jedan od ključnih pojmova lekcije."
      },
      {
        "prompt": "Izaberite odgovarajući stručni izraz.",
        "options": [
          "ishod",
          "neželjena posledica",
          "polazna osnova"
        ],
        "answer": 2,
        "explanation": "Proverite značenje u listi reči."
      },
      {
        "prompt": "Šta najviše doprinosi pouzdanom zaključku?",
        "options": [
          "Jasni kriterijumi i proverljivi dokazi",
          "Izostavljanje ograničenja",
          "Preterano uopštavanje"
        ],
        "answer": 0,
        "explanation": "Zaključak treba zasnovati na dokazima."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Prikazati pretpostavke kao činjenice",
          "Otvoreno navesti ograničenja",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba jasno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l33",
    "unit": "C1 · Finansijsko izveštavanje i odgovornost",
    "title": "C1 · 33 · Finansijsko izveštavanje i odgovornost",
    "objective": "Razlikujte prihode, rashode, obaveze i novčani tok u izveštavanju; ne predstavljajte procene kao stvarne vrednosti.",
    "vocabulary": [
      {
        "word": "prihod",
        "reading": "ප්ර්ඉහ්ඔද්",
        "meaning": "ආදායම",
        "example": "Izveštaj prikazuje prihode i rashode za kvartal.",
        "translation": "වාර්තාව කාර්තුවේ ආදායම සහ වියදම පෙන්වයි."
      },
      {
        "word": "rashod",
        "reading": "ර්අස්හ්ඔද්",
        "meaning": "වියදම",
        "example": "Novčani tok se razlikuje od računovodstvene dobiti.",
        "translation": "මුදල් ප්‍රවාහය ගිණුම්කරණ ලාභයෙන් වෙනස් වේ."
      },
      {
        "word": "novčani tok",
        "reading": "න්ඔව්ච්අන්ඉ ත්ඔක්",
        "meaning": "මුදල් ප්‍රවාහය",
        "example": "Revizija je utvrdila odstupanje u evidenciji.",
        "translation": "විගණනයෙන් වාර්තාවල විචලනයක් හඳුනාගන්නා ලදී."
      },
      {
        "word": "bilans",
        "reading": "බ්ඉල්අන්ස්",
        "meaning": "ශේෂ පත්‍රය",
        "example": "Transparentnost zahteva jasno objašnjenje pretpostavki.",
        "translation": "විනිවිදභාවයට උපකල්පන පැහැදිලි කිරීම අවශ්‍යය."
      },
      {
        "word": "obaveza",
        "reading": "ඔබ්අව්එස්අ",
        "meaning": "වගකීම / ණය බැඳීම",
        "example": "U izveštaju se pojam „obaveza“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “වගකීම / ණය බැඳීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "revizija",
        "reading": "ර්එව්ඉස්ඉය්අ",
        "meaning": "විගණනය",
        "example": "Autori koriste izraz „revizija“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “විගණනය” යන පදය භාවිත කරති."
      },
      {
        "word": "odstupanje",
        "reading": "ඔද්ස්ත්උප්අන්ය්එ",
        "meaning": "විචලනය",
        "example": "Razumevanje pojma „odstupanje“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “විචලනය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "transparentnost",
        "reading": "ත්ර්අන්ස්ප්අර්එන්ත්න්ඔස්ත්",
        "meaning": "විනිවිදභාවය",
        "example": "U zaključku se jasno navodi kako se „transparentnost“ primenjuje.",
        "translation": "නිගමනයේදී “විනිවිදභාවය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "වාර්තාකරණයේදී ආදායම, වියදම, බැඳීම් සහ මුදල් ප්‍රවාහය වෙන්කර දක්වන්න; ඇස්තමේන්තු සැබෑ අගයන් ලෙස නොපෙන්වන්න.",
    "examples": [
      {
        "sr": "Izveštaj prikazuje prihode i rashode za kvartal.",
        "reading": "ඉස්ව්එෂ්ත්අය් ප්ර්ඉක්අස්උය්එ ප්ර්ඉහ්ඔද්එ ඉ ර්අස්හ්ඔද්එ ස්අ ක්ව්අර්ත්අල්.",
        "si": "වාර්තාව කාර්තුවේ ආදායම සහ වියදම පෙන්වයි."
      },
      {
        "sr": "Novčani tok se razlikuje od računovodstvene dobiti.",
        "reading": "න්ඔව්ච්අන්ඉ ත්ඔක් ස්එ ර්අස්ල්ඉක්උය්එ ඔද් ර්අච්උන්ඔව්ඔද්ස්ත්ව්එන්එ ද්ඔබ්ඉත්ඉ.",
        "si": "මුදල් ප්‍රවාහය ගිණුම්කරණ ලාභයෙන් වෙනස් වේ."
      },
      {
        "sr": "Revizija je utvrdila odstupanje u evidenciji.",
        "reading": "ර්එව්ඉස්ඉය්අ ය්එ උත්ව්ර්ද්ඉල්අ ඔද්ස්ත්උප්අන්ය්එ උ එව්ඉද්එන්ත්ස්ඉය්ඉ.",
        "si": "විගණනයෙන් වාර්තාවල විචලනයක් හඳුනාගන්නා ලදී."
      },
      {
        "sr": "Transparentnost zahteva jasno objašnjenje pretpostavki.",
        "reading": "ත්ර්අන්ස්ප්අර්එන්ත්න්ඔස්ත් ස්අහ්ත්එව්අ ය්අස්න්ඔ ඔබ්ය්අෂ්න්ය්එන්ය්එ ප්ර්එත්ප්ඔස්ත්අව්ක්ඉ.",
        "si": "විනිවිදභාවයට උපකල්පන පැහැදිලි කිරීම අවශ්‍යය."
      }
    ],
    "dialogue": [
      {
        "sr": "Zašto se novčani tok razlikuje od dobiti?",
        "si": "මුදල් ප්‍රවාහය ලාභයෙන් වෙනස් වන්නේ ඇයි?"
      },
      {
        "sr": "Uplate i isplate nastaju u različito vreme.",
        "si": "ලැබීම් සහ ගෙවීම් සිදුවන්නේ වෙනස් වේලාවලයි."
      },
      {
        "sr": "Da li prihod pokazuje celu sliku?",
        "si": "ආදායමෙන් සම්පූර්ණ තත්ත්වය පෙන්වනවාද?"
      },
      {
        "sr": "Ne, moramo uključiti rashode i obaveze.",
        "si": "නැහැ, වියදම් සහ වගකීම්ද ඇතුළත් කළ යුතුයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno tumačenje.",
      "audio": "Izveštaj prikazuje prihode i rashode za kvartal. Novčani tok se razlikuje od računovodstvene dobiti. Revizija je utvrdila odstupanje u evidenciji. Transparentnost zahteva jasno objašnjenje pretpostavki.",
      "reading": "ඉස්ව්එෂ්ත්අය් ප්ර්ඉක්අස්උය්එ ප්ර්ඉහ්ඔද්එ ඉ ර්අස්හ්ඔද්එ ස්අ ක්ව්අර්ත්අල්. න්ඔව්ච්අන්ඉ ත්ඔක් ස්එ ර්අස්ල්ඉක්උය්එ ඔද් ර්අච්උන්ඔව්ඔද්ස්ත්ව්එන්එ ද්ඔබ්ඉත්ඉ. ර්එව්ඉස්ඉය්අ ය්එ උත්ව්ර්ද්ඉල්අ ඔද්ස්ත්උප්අන්ය්එ උ එව්ඉද්එන්ත්ස්ඉය්ඉ. ත්ර්අන්ස්ප්අර්එන්ත්න්ඔස්ත් ස්අහ්ත්එව්අ ය්අස්න්ඔ ඔබ්ය්අෂ්න්ය්එන්ය්එ ප්ර්එත්ප්ඔස්ත්අව්ක්ඉ.",
      "options": [
        "වාර්තාව කාර්තුවේ ආදායම සහ වියදම පෙන්වයි. මුදල් ප්‍රවාහය ගිණුම්කරණ ලාභයෙන් වෙනස් වේ.",
        "Svi podaci su potpuno sigurni.",
        "Nijedan odgovor nije tačan."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji je ključni pojam ove lekcije?",
        "options": [
          "bilans",
          "prihod",
          "odstupanje"
        ],
        "answer": 1,
        "explanation": "Prva reč je jedan od ključnih pojmova lekcije."
      },
      {
        "prompt": "Izaberite odgovarajući stručni izraz.",
        "options": [
          "rashod",
          "transparentnost",
          "obaveza"
        ],
        "answer": 2,
        "explanation": "Proverite značenje u listi reči."
      },
      {
        "prompt": "Šta najviše doprinosi pouzdanom zaključku?",
        "options": [
          "Jasni kriterijumi i proverljivi dokazi",
          "Izostavljanje ograničenja",
          "Preterano uopštavanje"
        ],
        "answer": 0,
        "explanation": "Zaključak treba zasnovati na dokazima."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Prikazati pretpostavke kao činjenice",
          "Otvoreno navesti ograničenja",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba jasno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l34",
    "unit": "C1 · Naučna neizvesnost i recenziranje",
    "title": "C1 · 34 · Naučna neizvesnost i recenziranje",
    "objective": "U naučnom pisanju razlikujte hipoteze, nalaze i naučni konsenzus i navedite ograničenja dokaza.",
    "vocabulary": [
      {
        "word": "hipoteza",
        "reading": "හ්ඉප්ඔත්එස්අ",
        "meaning": "උපකල්පනය",
        "example": "Nalaz treba tumačiti prema veličini uzorka.",
        "translation": "නියැදි ප්‍රමාණය සලකා සොයාගැනීම අර්ථකථනය කළ යුතුය."
      },
      {
        "word": "nalaz",
        "reading": "න්අල්අස්",
        "meaning": "සොයාගැනීම",
        "example": "Studija je prošla nezavisnu recenziju.",
        "translation": "අධ්‍යයනය ස්වාධීන සම-විශේෂඥ සමාලෝචනයකට ලක් විය."
      },
      {
        "word": "recenzija",
        "reading": "ර්එත්ස්එන්ස්ඉය්අ",
        "meaning": "සම-විශේෂඥ සමාලෝචනය",
        "example": "Rezultati još nisu ponovljeni u drugim laboratorijama.",
        "translation": "ප්‍රතිඵල වෙනත් පර්යේෂණාගාරවල තවමත් නැවත තහවුරු කර නැත."
      },
      {
        "word": "uzorak",
        "reading": "උස්ඔර්අක්",
        "meaning": "නියැදිය",
        "example": "Statistička značajnost ne znači uvek praktičnu važnost.",
        "translation": "සංඛ්‍යානමය වැදගත්කම සැමවිටම ප්‍රායෝගික වැදගත්කමක් නොවේ."
      },
      {
        "word": "ponovljivost",
        "reading": "ප්ඔන්ඔව්ල්ය්ඉව්ඔස්ත්",
        "meaning": "නැවත තහවුරු කළ හැකි බව",
        "example": "U izveštaju se pojam „ponovljivost“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “නැවත තහවුරු කළ හැකි බව” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "konsenzus",
        "reading": "ක්ඔන්ස්එන්ස්උස්",
        "meaning": "එකඟතාව",
        "example": "Autori koriste izraz „konsenzus“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “එකඟතාව” යන පදය භාවිත කරති."
      },
      {
        "word": "ograničenje",
        "reading": "ඔග්ර්අන්ඉච්එන්ය්එ",
        "meaning": "සීමාව",
        "example": "Razumevanje pojma „ograničenje“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “සීමාව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "značajnost",
        "reading": "ස්න්අච්අය්න්ඔස්ත්",
        "meaning": "වැදගත්කම",
        "example": "U zaključku se jasno navodi kako se „značajnost“ primenjuje.",
        "translation": "නිගමනයේදී “වැදගත්කම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "විද්‍යාත්මක ලිවීමේදී උපකල්පනය, සොයාගැනීම සහ විද්‍යාත්මක එකඟතාව වෙන්කරන්න; සාක්ෂිවල සීමා සඳහන් කරන්න.",
    "examples": [
      {
        "sr": "Nalaz treba tumačiti prema veličini uzorka.",
        "reading": "න්අල්අස් ත්ර්එබ්අ ත්උම්අච්ඉත්ඉ ප්ර්එම්අ ව්එල්ඉච්ඉන්ඉ උස්ඔර්ක්අ.",
        "si": "නියැදි ප්‍රමාණය සලකා සොයාගැනීම අර්ථකථනය කළ යුතුය."
      },
      {
        "sr": "Studija je prošla nezavisnu recenziju.",
        "reading": "ස්ත්උද්ඉය්අ ය්එ ප්ර්ඔෂ්ල්අ න්එස්අව්ඉස්න්උ ර්එත්ස්එන්ස්ඉය්උ.",
        "si": "අධ්‍යයනය ස්වාධීන සම-විශේෂඥ සමාලෝචනයකට ලක් විය."
      },
      {
        "sr": "Rezultati još nisu ponovljeni u drugim laboratorijama.",
        "reading": "ර්එස්උල්ත්අත්ඉ ය්ඔෂ් න්ඉස්උ ප්ඔන්ඔව්ල්ය්එන්ඉ උ ද්ර්උග්ඉම් ල්අබ්ඔර්අත්ඔර්ඉය්අම්අ.",
        "si": "ප්‍රතිඵල වෙනත් පර්යේෂණාගාරවල තවමත් නැවත තහවුරු කර නැත."
      },
      {
        "sr": "Statistička značajnost ne znači uvek praktičnu važnost.",
        "reading": "ස්ත්අත්ඉස්ත්ඉච්ක්අ ස්න්අච්අය්න්ඔස්ත් න්එ ස්න්අච්ඉ උව්එක් ප්ර්අක්ත්ඉච්න්උ ව්අෂ්න්ඔස්ත්.",
        "si": "සංඛ්‍යානමය වැදගත්කම සැමවිටම ප්‍රායෝගික වැදගත්කමක් නොවේ."
      }
    ],
    "dialogue": [
      {
        "sr": "Da li nalaz potvrđuje hipotezu?",
        "si": "සොයාගැනීම උපකල්පනය තහවුරු කරනවාද?"
      },
      {
        "sr": "Podržava je, ali postoje ograničenja.",
        "si": "එයට සහාය දෙන නමුත් සීමාවන් තිබෙනවා."
      },
      {
        "sr": "Ko je pregledao metodologiju?",
        "si": "ක්‍රමවේදය සමාලෝචනය කළේ කවුද?"
      },
      {
        "sr": "Nezavisni recenzenti su predložili kontrole.",
        "si": "ස්වාධීන සමාලෝචකයන් පාලන ක්‍රම යෝජනා කළා."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno tumačenje.",
      "audio": "Nalaz treba tumačiti prema veličini uzorka. Studija je prošla nezavisnu recenziju. Rezultati još nisu ponovljeni u drugim laboratorijama. Statistička značajnost ne znači uvek praktičnu važnost.",
      "reading": "න්අල්අස් ත්ර්එබ්අ ත්උම්අච්ඉත්ඉ ප්ර්එම්අ ව්එල්ඉච්ඉන්ඉ උස්ඔර්ක්අ. ස්ත්උද්ඉය්අ ය්එ ප්ර්ඔෂ්ල්අ න්එස්අව්ඉස්න්උ ර්එත්ස්එන්ස්ඉය්උ. ර්එස්උල්ත්අත්ඉ ය්ඔෂ් න්ඉස්උ ප්ඔන්ඔව්ල්ය්එන්ඉ උ ද්ර්උග්ඉම් ල්අබ්ඔර්අත්ඔර්ඉය්අම්අ. ස්ත්අත්ඉස්ත්ඉච්ක්අ ස්න්අච්අය්න්ඔස්ත් න්එ ස්න්අච්ඉ උව්එක් ප්ර්අක්ත්ඉච්න්උ ව්අෂ්න්ඔස්ත්.",
      "options": [
        "Svi podaci su potpuno sigurni.",
        "නියැදි ප්‍රමාණය සලකා සොයාගැනීම අර්ථකථනය කළ යුතුය. අධ්‍යයනය ස්වාධීන සම-විශේෂඥ සමාලෝචනයකට ලක් විය.",
        "Nijedan odgovor nije tačan."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji je ključni pojam ove lekcije?",
        "options": [
          "uzorak",
          "hipoteza",
          "ograničenje"
        ],
        "answer": 1,
        "explanation": "Prva reč je jedan od ključnih pojmova lekcije."
      },
      {
        "prompt": "Izaberite odgovarajući stručni izraz.",
        "options": [
          "nalaz",
          "značajnost",
          "ponovljivost"
        ],
        "answer": 2,
        "explanation": "Proverite značenje u listi reči."
      },
      {
        "prompt": "Šta najviše doprinosi pouzdanom zaključku?",
        "options": [
          "Jasni kriterijumi i proverljivi dokazi",
          "Izostavljanje ograničenja",
          "Preterano uopštavanje"
        ],
        "answer": 0,
        "explanation": "Zaključak treba zasnovati na dokazima."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Prikazati pretpostavke kao činjenice",
          "Otvoreno navesti ograničenja",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba jasno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l35",
    "unit": "C1 · Liderstvo i organizaciona kultura",
    "title": "C1 · 35 · Liderstvo i organizaciona kultura",
    "objective": "Pri opisu liderstva razmotrite ne samo moć već i odgovornost, poverenje i povratne informacije.",
    "vocabulary": [
      {
        "word": "rukovođenje",
        "reading": "ර්උක්ඔව්ඔජ්එන්ය්එ",
        "meaning": "නායකත්වය",
        "example": "Dobar rukovodilac jasno raspodeljuje odgovornost.",
        "translation": "හොඳ නායකයෙක් වගකීම් පැහැදිලිව බෙදා දෙයි."
      },
      {
        "word": "ovlašćenje",
        "reading": "ඔව්ල්අෂ්ච්එන්ය්එ",
        "meaning": "බලය පැවරීම",
        "example": "Poverenje se gradi doslednim postupcima.",
        "translation": "අනුකූල ක්‍රියාමාර්ග මඟින් විශ්වාසය ගොඩනැගේ."
      },
      {
        "word": "poverenje",
        "reading": "ප්ඔව්එර්එන්ය්එ",
        "meaning": "විශ්වාසය",
        "example": "Zaposlenima treba omogućiti da preuzmu inicijativu.",
        "translation": "සේවකයන්ට මුලපිරීමට අවස්ථාව ලබා දිය යුතුය."
      },
      {
        "word": "odgovornost",
        "reading": "ඔද්ග්ඔව්ඔර්න්ඔස්ත්",
        "meaning": "වගවීම",
        "example": "Povratna informacija jača kulturu tima.",
        "translation": "ප්‍රතිචාර කණ්ඩායම් සංස්කෘතිය ශක්තිමත් කරයි."
      },
      {
        "word": "kultura",
        "reading": "ක්උල්ත්උර්අ",
        "meaning": "සංස්කෘතිය",
        "example": "U izveštaju se pojam „kultura“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “සංස්කෘතිය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "povratna informacija",
        "reading": "ප්ඔව්ර්අත්න්අ ඉන්ෆ්ඔර්ම්අත්ස්ඉය්අ",
        "meaning": "ප්‍රතිචාර",
        "example": "Autori koriste izraz „povratna informacija“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ප්‍රතිචාර” යන පදය භාවිත කරති."
      },
      {
        "word": "usklađenost",
        "reading": "උස්ක්ල්අජ්එන්ඔස්ත්",
        "meaning": "එකඟ පෙළගැස්ම",
        "example": "Razumevanje pojma „usklađenost“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “එකඟ පෙළගැස්ම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "inicijativa",
        "reading": "ඉන්ඉත්ස්ඉය්අත්ඉව්අ",
        "meaning": "මුලපිරීම",
        "example": "U zaključku se jasno navodi kako se „inicijativa“ primenjuje.",
        "translation": "නිගමනයේදී “මුලපිරීම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "නායකත්වය විස්තර කිරීමේදී බලය පමණක් නොව වගකීම, විශ්වාසය සහ ප්‍රතිචාරද සලකා බලන්න.",
    "examples": [
      {
        "sr": "Dobar rukovodilac jasno raspodeljuje odgovornost.",
        "reading": "ද්ඔබ්අර් ර්උක්ඔව්ඔද්ඉල්අත්ස් ය්අස්න්ඔ ර්අස්ප්ඔද්එල්ය්උය්එ ඔද්ග්ඔව්ඔර්න්ඔස්ත්.",
        "si": "හොඳ නායකයෙක් වගකීම් පැහැදිලිව බෙදා දෙයි."
      },
      {
        "sr": "Poverenje se gradi doslednim postupcima.",
        "reading": "ප්ඔව්එර්එන්ය්එ ස්එ ග්ර්අද්ඉ ද්ඔස්ල්එද්න්ඉම් ප්ඔස්ත්උප්ත්ස්ඉම්අ.",
        "si": "අනුකූල ක්‍රියාමාර්ග මඟින් විශ්වාසය ගොඩනැගේ."
      },
      {
        "sr": "Zaposlenima treba omogućiti da preuzmu inicijativu.",
        "reading": "ස්අප්ඔස්ල්එන්ඉම්අ ත්ර්එබ්අ ඔම්ඔග්උච්ඉත්ඉ ද්අ ප්ර්එඋස්ම්උ ඉන්ඉත්ස්ඉය්අත්ඉව්උ.",
        "si": "සේවකයන්ට මුලපිරීමට අවස්ථාව ලබා දිය යුතුය."
      },
      {
        "sr": "Povratna informacija jača kulturu tima.",
        "reading": "ප්ඔව්ර්අත්න්අ ඉන්ෆ්ඔර්ම්අත්ස්ඉය්අ ය්අච්අ ක්උල්ත්උර්උ ත්ඉම්අ.",
        "si": "ප්‍රතිචාර කණ්ඩායම් සංස්කෘතිය ශක්තිමත් කරයි."
      }
    ],
    "dialogue": [
      {
        "sr": "Zašto tim retko predlaže promene?",
        "si": "කණ්ඩායම වෙනස්කම් යෝජනා කරන්නේ කලාතුරකින් ඇයි?"
      },
      {
        "sr": "Ljudi nisu sigurni da će biti saslušani.",
        "si": "තම අදහස් අසනු ඇතැයි ඔවුන්ට විශ්වාස නැහැ."
      },
      {
        "sr": "Šta bi ojačalo poverenje?",
        "si": "විශ්වාසය වැඩි කරන්නේ කුමක්ද?"
      },
      {
        "sr": "Dosledan odgovor i jasna ovlašćenja.",
        "si": "අඛණ්ඩ ප්‍රතිචාර සහ පැහැදිලි බලතල."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno tumačenje.",
      "audio": "Dobar rukovodilac jasno raspodeljuje odgovornost. Poverenje se gradi doslednim postupcima. Zaposlenima treba omogućiti da preuzmu inicijativu. Povratna informacija jača kulturu tima.",
      "reading": "ද්ඔබ්අර් ර්උක්ඔව්ඔද්ඉල්අත්ස් ය්අස්න්ඔ ර්අස්ප්ඔද්එල්ය්උය්එ ඔද්ග්ඔව්ඔර්න්ඔස්ත්. ප්ඔව්එර්එන්ය්එ ස්එ ග්ර්අද්ඉ ද්ඔස්ල්එද්න්ඉම් ප්ඔස්ත්උප්ත්ස්ඉම්අ. ස්අප්ඔස්ල්එන්ඉම්අ ත්ර්එබ්අ ඔම්ඔග්උච්ඉත්ඉ ද්අ ප්ර්එඋස්ම්උ ඉන්ඉත්ස්ඉය්අත්ඉව්උ. ප්ඔව්ර්අත්න්අ ඉන්ෆ්ඔර්ම්අත්ස්ඉය්අ ය්අච්අ ක්උල්ත්උර්උ ත්ඉම්අ.",
      "options": [
        "Svi podaci su potpuno sigurni.",
        "Nijedan odgovor nije tačan.",
        "හොඳ නායකයෙක් වගකීම් පැහැදිලිව බෙදා දෙයි. අනුකූල ක්‍රියාමාර්ග මඟින් විශ්වාසය ගොඩනැගේ."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji je ključni pojam ove lekcije?",
        "options": [
          "odgovornost",
          "rukovođenje",
          "usklađenost"
        ],
        "answer": 1,
        "explanation": "Prva reč je jedan od ključnih pojmova lekcije."
      },
      {
        "prompt": "Izaberite odgovarajući stručni izraz.",
        "options": [
          "ovlašćenje",
          "inicijativa",
          "kultura"
        ],
        "answer": 2,
        "explanation": "Proverite značenje u listi reči."
      },
      {
        "prompt": "Šta najviše doprinosi pouzdanom zaključku?",
        "options": [
          "Jasni kriterijumi i proverljivi dokazi",
          "Izostavljanje ograničenja",
          "Preterano uopštavanje"
        ],
        "answer": 0,
        "explanation": "Zaključak treba zasnovati na dokazima."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Prikazati pretpostavke kao činjenice",
          "Otvoreno navesti ograničenja",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba jasno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l36",
    "unit": "C1 · Privatnost podataka i upravljanje informacijama",
    "title": "C1 · 36 · Privatnost podataka i upravljanje informacijama",
    "objective": "Prikupljajte samo podatke potrebne za određenu svrhu, ograničite pristup i odredite period čuvanja.",
    "vocabulary": [
      {
        "word": "privatnost",
        "reading": "ප්ර්ඉව්අත්න්ඔස්ත්",
        "meaning": "පෞද්ගලිකත්වය",
        "example": "Pristup podacima treba ograničiti prema ulozi.",
        "translation": "භූමිකාව අනුව දත්ත ප්‍රවේශය සීමා කළ යුතුය."
      },
      {
        "word": "saglasnost",
        "reading": "ස්අග්ල්අස්න්ඔස්ත්",
        "meaning": "එකඟතාව",
        "example": "Saglasnost mora biti informisana i dobrovoljna.",
        "translation": "එකඟතාව දැනුවත්ව සහ ස්වේච්ඡාවෙන් ලබා දිය යුතුය."
      },
      {
        "word": "pristup",
        "reading": "ප්ර්ඉස්ත්උප්",
        "meaning": "ප්‍රවේශය",
        "example": "Politika definiše koliko dugo se podaci čuvaju.",
        "translation": "දත්ත කොපමණ කාලයක් තබාගන්නේද යන්න ප්‍රතිපත්තියෙන් නියම කරයි."
      },
      {
        "word": "čuvanje podataka",
        "reading": "ච්උව්අන්ය්එ ප්ඔද්අත්අක්අ",
        "meaning": "දත්ත රඳවා තබාගැනීම",
        "example": "Minimizacija smanjuje nepotrebno prikupljanje informacija.",
        "translation": "දත්ත අවම කිරීම අනවශ්‍ය තොරතුරු රැස් කිරීම අඩු කරයි."
      },
      {
        "word": "minimizacija",
        "reading": "ම්ඉන්ඉම්ඉස්අත්ස්ඉය්අ",
        "meaning": "අවම කිරීම",
        "example": "U izveštaju se pojam „minimizacija“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “අවම කිරීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "ovlašćeni korisnik",
        "reading": "ඔව්ල්අෂ්ච්එන්ඉ ක්ඔර්ඉස්න්ඉක්",
        "meaning": "අවසර ලත් පරිශීලකයා",
        "example": "Autori koriste izraz „ovlašćeni korisnik“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “අවසර ලත් පරිශීලකයා” යන පදය භාවිත කරති."
      },
      {
        "word": "povreda",
        "reading": "ප්ඔව්ර්එද්අ",
        "meaning": "උල්ලංඝනය",
        "example": "Razumevanje pojma „povreda“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “උල්ලංඝනය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "usklađenost",
        "reading": "උස්ක්ල්අජ්එන්ඔස්ත්",
        "meaning": "අනුකූලතාව",
        "example": "U zaključku se jasno navodi kako se „usklađenost“ primenjuje.",
        "translation": "නිගමනයේදී “අනුකූලතාව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "අරමුණට අවශ්‍ය දත්ත පමණක් රැස් කිරීම, ප්‍රවේශය සීමා කිරීම සහ ගබඩා කාලය නියම කිරීම වැදගත්ය.",
    "examples": [
      {
        "sr": "Pristup podacima treba ograničiti prema ulozi.",
        "reading": "ප්ර්ඉස්ත්උප් ප්ඔද්අත්ස්ඉම්අ ත්ර්එබ්අ ඔග්ර්අන්ඉච්ඉත්ඉ ප්ර්එම්අ උල්ඔස්ඉ.",
        "si": "භූමිකාව අනුව දත්ත ප්‍රවේශය සීමා කළ යුතුය."
      },
      {
        "sr": "Saglasnost mora biti informisana i dobrovoljna.",
        "reading": "ස්අග්ල්අස්න්ඔස්ත් ම්ඔර්අ බ්ඉත්ඉ ඉන්ෆ්ඔර්ම්ඉස්අන්අ ඉ ද්ඔබ්ර්ඔව්ඔල්ය්න්අ.",
        "si": "එකඟතාව දැනුවත්ව සහ ස්වේච්ඡාවෙන් ලබා දිය යුතුය."
      },
      {
        "sr": "Politika definiše koliko dugo se podaci čuvaju.",
        "reading": "ප්ඔල්ඉත්ඉක්අ ද්එෆ්ඉන්ඉෂ්එ ක්ඔල්ඉක්ඔ ද්උග්ඔ ස්එ ප්ඔද්අත්ස්ඉ ච්උව්අය්උ.",
        "si": "දත්ත කොපමණ කාලයක් තබාගන්නේද යන්න ප්‍රතිපත්තියෙන් නියම කරයි."
      },
      {
        "sr": "Minimizacija smanjuje nepotrebno prikupljanje informacija.",
        "reading": "ම්ඉන්ඉම්ඉස්අත්ස්ඉය්අ ස්ම්අන්ය්උය්එ න්එප්ඔත්ර්එබ්න්ඔ ප්ර්ඉක්උප්ල්ය්අන්ය්එ ඉන්ෆ්ඔර්ම්අත්ස්ඉය්අ.",
        "si": "දත්ත අවම කිරීම අනවශ්‍ය තොරතුරු රැස් කිරීම අඩු කරයි."
      }
    ],
    "dialogue": [
      {
        "sr": "Ko sme da pristupi ovim podacima?",
        "si": "මෙම දත්ත වෙත ප්‍රවේශ විය හැක්කේ කාටද?"
      },
      {
        "sr": "Samo osobe sa odobrenom ulogom.",
        "si": "අනුමත භූමිකාවක් ඇති පුද්ගලයන්ට පමණයි."
      },
      {
        "sr": "Koliko dugo ih čuvamo?",
        "si": "ඒවා කොපමණ කාලයක් තබාගන්නවාද?"
      },
      {
        "sr": "Samo koliko nalažu pravila.",
        "si": "නීති අනුව අවශ්‍ය කාලය පමණයි."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno tumačenje.",
      "audio": "Pristup podacima treba ograničiti prema ulozi. Saglasnost mora biti informisana i dobrovoljna. Politika definiše koliko dugo se podaci čuvaju. Minimizacija smanjuje nepotrebno prikupljanje informacija.",
      "reading": "ප්ර්ඉස්ත්උප් ප්ඔද්අත්ස්ඉම්අ ත්ර්එබ්අ ඔග්ර්අන්ඉච්ඉත්ඉ ප්ර්එම්අ උල්ඔස්ඉ. ස්අග්ල්අස්න්ඔස්ත් ම්ඔර්අ බ්ඉත්ඉ ඉන්ෆ්ඔර්ම්ඉස්අන්අ ඉ ද්ඔබ්ර්ඔව්ඔල්ය්න්අ. ප්ඔල්ඉත්ඉක්අ ද්එෆ්ඉන්ඉෂ්එ ක්ඔල්ඉක්ඔ ද්උග්ඔ ස්එ ප්ඔද්අත්ස්ඉ ච්උව්අය්උ. ම්ඉන්ඉම්ඉස්අත්ස්ඉය්අ ස්ම්අන්ය්උය්එ න්එප්ඔත්ර්එබ්න්ඔ ප්ර්ඉක්උප්ල්ය්අන්ය්එ ඉන්ෆ්ඔර්ම්අත්ස්ඉය්අ.",
      "options": [
        "භූමිකාව අනුව දත්ත ප්‍රවේශය සීමා කළ යුතුය. එකඟතාව දැනුවත්ව සහ ස්වේච්ඡාවෙන් ලබා දිය යුතුය.",
        "Svi podaci su potpuno sigurni.",
        "Nijedan odgovor nije tačan."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji je ključni pojam ove lekcije?",
        "options": [
          "čuvanje podataka",
          "privatnost",
          "povreda"
        ],
        "answer": 1,
        "explanation": "Prva reč je jedan od ključnih pojmova lekcije."
      },
      {
        "prompt": "Izaberite odgovarajući stručni izraz.",
        "options": [
          "saglasnost",
          "usklađenost",
          "minimizacija"
        ],
        "answer": 2,
        "explanation": "Proverite značenje u listi reči."
      },
      {
        "prompt": "Šta najviše doprinosi pouzdanom zaključku?",
        "options": [
          "Jasni kriterijumi i proverljivi dokazi",
          "Izostavljanje ograničenja",
          "Preterano uopštavanje"
        ],
        "answer": 0,
        "explanation": "Zaključak treba zasnovati na dokazima."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Prikazati pretpostavke kao činjenice",
          "Otvoreno navesti ograničenja",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba jasno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l37",
    "unit": "C1 · Akademsko pisanje i navođenje izvora",
    "title": "C1 · 37 · Akademsko pisanje i navođenje izvora",
    "objective": "Navedite izvor čak i kada parafrazirate tuđe ideje; sažetak ne sme iskriviti izvorno značenje.",
    "vocabulary": [
      {
        "word": "parafrazirati",
        "reading": "ප්අර්අෆ්ර්අස්ඉර්අත්ඉ",
        "meaning": "වෙනත් වචනවලින් දැක්වීම",
        "example": "Parafraza mora sačuvati smisao izvornog teksta.",
        "translation": "පරාෆ්‍රේස් කිරීමේදී මුල් පාඨයේ අර්ථය රැකිය යුතුය."
      },
      {
        "word": "citirati",
        "reading": "ත්ස්ඉත්ඉර්අත්ඉ",
        "meaning": "උපුටා දැක්වීම",
        "example": "Svaku preuzetu ideju treba pripisati izvoru.",
        "translation": "ගත් සෑම අදහසක්ම එහි මූලාශ්‍රයට බැර කළ යුතුය."
      },
      {
        "word": "navod",
        "reading": "න්අව්ඔද්",
        "meaning": "උපුටා දැක්වීම",
        "example": "Bibliografija omogućava proveru izvora.",
        "translation": "ග්‍රන්ථ නාමාවලිය මූලාශ්‍ර පරීක්ෂා කිරීමට ඉඩ දෙයි."
      },
      {
        "word": "izvor",
        "reading": "ඉස්ව්ඔර්",
        "meaning": "මූලාශ්‍රය",
        "example": "Sažetak izdvaja cilj, metod i glavni nalaz.",
        "translation": "සාරාංශය අරමුණ, ක්‍රමය සහ ප්‍රධාන සොයාගැනීම දක්වයි."
      },
      {
        "word": "atribucija",
        "reading": "අත්ර්ඉබ්උත්ස්ඉය්අ",
        "meaning": "මූලාශ්‍රය සඳහන් කිරීම",
        "example": "U izveštaju se pojam „atribucija“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “මූලාශ්‍රය සඳහන් කිරීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "bibliografija",
        "reading": "බ්ඉබ්ල්ඉඔග්ර්අෆ්ඉය්අ",
        "meaning": "ග්‍රන්ථ නාමාවලිය",
        "example": "Autori koriste izraz „bibliografija“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ග්‍රන්ථ නාමාවලිය” යන පදය භාවිත කරති."
      },
      {
        "word": "plagijat",
        "reading": "ප්ල්අග්ඉය්අත්",
        "meaning": "අනවසර පිටපත් කිරීම",
        "example": "Razumevanje pojma „plagijat“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අනවසර පිටපත් කිරීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "sažetak",
        "reading": "ස්අෂ්එත්අක්",
        "meaning": "සාරාංශය",
        "example": "U zaključku se jasno navodi kako se „sažetak“ primenjuje.",
        "translation": "නිගමනයේදී “සාරාංශය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "අන් අයගේ අදහස් පරාෆ්‍රේස් කළත් මූලාශ්‍රය සඳහන් කරන්න; සාරාංශය මුල් අදහස විකෘති නොකළ යුතුය.",
    "examples": [
      {
        "sr": "Parafraza mora sačuvati smisao izvornog teksta.",
        "reading": "ප්අර්අෆ්ර්අස්අ ම්ඔර්අ ස්අච්උව්අත්ඉ ස්ම්ඉස්අඔ ඉස්ව්ඔර්න්ඔග් ත්එක්ස්ත්අ.",
        "si": "පරාෆ්‍රේස් කිරීමේදී මුල් පාඨයේ අර්ථය රැකිය යුතුය."
      },
      {
        "sr": "Svaku preuzetu ideju treba pripisati izvoru.",
        "reading": "ස්ව්අක්උ ප්ර්එඋස්එත්උ ඉද්එය්උ ත්ර්එබ්අ ප්ර්ඉප්ඉස්අත්ඉ ඉස්ව්ඔර්උ.",
        "si": "ගත් සෑම අදහසක්ම එහි මූලාශ්‍රයට බැර කළ යුතුය."
      },
      {
        "sr": "Bibliografija omogućava proveru izvora.",
        "reading": "බ්ඉබ්ල්ඉඔග්ර්අෆ්ඉය්අ ඔම්ඔග්උච්අව්අ ප්ර්ඔව්එර්උ ඉස්ව්ඔර්අ.",
        "si": "ග්‍රන්ථ නාමාවලිය මූලාශ්‍ර පරීක්ෂා කිරීමට ඉඩ දෙයි."
      },
      {
        "sr": "Sažetak izdvaja cilj, metod i glavni nalaz.",
        "reading": "ස්අෂ්එත්අක් ඉස්ද්ව්අය්අ ත්ස්ඉල්ය්, ම්එත්ඔද් ඉ ග්ල්අව්න්ඉ න්අල්අස්.",
        "si": "සාරාංශය අරමුණ, ක්‍රමය සහ ප්‍රධාන සොයාගැනීම දක්වයි."
      }
    ],
    "dialogue": [
      {
        "sr": "Treba li da citiramo ovu definiciju?",
        "si": "මෙම නිර්වචනය උපුටා දැක්විය යුතුද?"
      },
      {
        "sr": "Da, preuzeta je iz konkretnog izvora.",
        "si": "ඔව්, එය නිශ්චිත මූලාශ්‍රයකින් ලබාගෙන තිබෙනවා."
      },
      {
        "sr": "A šta ćemo sa ostatkom pasusa?",
        "si": "ඡේදයේ ඉතිරි කොටස ගැන කුමක් කරමුද?"
      },
      {
        "sr": "Parafrazirajmo ga i navedimo izvor.",
        "si": "එය අපේ වචනවලින් ලියා මූලාශ්‍රය සඳහන් කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno tumačenje.",
      "audio": "Parafraza mora sačuvati smisao izvornog teksta. Svaku preuzetu ideju treba pripisati izvoru. Bibliografija omogućava proveru izvora. Sažetak izdvaja cilj, metod i glavni nalaz.",
      "reading": "ප්අර්අෆ්ර්අස්අ ම්ඔර්අ ස්අච්උව්අත්ඉ ස්ම්ඉස්අඔ ඉස්ව්ඔර්න්ඔග් ත්එක්ස්ත්අ. ස්ව්අක්උ ප්ර්එඋස්එත්උ ඉද්එය්උ ත්ර්එබ්අ ප්ර්ඉප්ඉස්අත්ඉ ඉස්ව්ඔර්උ. බ්ඉබ්ල්ඉඔග්ර්අෆ්ඉය්අ ඔම්ඔග්උච්අව්අ ප්ර්ඔව්එර්උ ඉස්ව්ඔර්අ. ස්අෂ්එත්අක් ඉස්ද්ව්අය්අ ත්ස්ඉල්ය්, ම්එත්ඔද් ඉ ග්ල්අව්න්ඉ න්අල්අස්.",
      "options": [
        "Svi podaci su potpuno sigurni.",
        "පරාෆ්‍රේස් කිරීමේදී මුල් පාඨයේ අර්ථය රැකිය යුතුය. ගත් සෑම අදහසක්ම එහි මූලාශ්‍රයට බැර කළ යුතුය.",
        "Nijedan odgovor nije tačan."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji je ključni pojam ove lekcije?",
        "options": [
          "izvor",
          "parafrazirati",
          "plagijat"
        ],
        "answer": 1,
        "explanation": "Prva reč je jedan od ključnih pojmova lekcije."
      },
      {
        "prompt": "Izaberite odgovarajući stručni izraz.",
        "options": [
          "citirati",
          "sažetak",
          "atribucija"
        ],
        "answer": 2,
        "explanation": "Proverite značenje u listi reči."
      },
      {
        "prompt": "Šta najviše doprinosi pouzdanom zaključku?",
        "options": [
          "Jasni kriterijumi i proverljivi dokazi",
          "Izostavljanje ograničenja",
          "Preterano uopštavanje"
        ],
        "answer": 0,
        "explanation": "Zaključak treba zasnovati na dokazima."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Prikazati pretpostavke kao činjenice",
          "Otvoreno navesti ograničenja",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba jasno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l38",
    "unit": "C1 · Idiomi, metafore i stilski registar",
    "title": "C1 · 38 · Idiomi, metafore i stilski registar",
    "objective": "Tumačite idiomatske izraze prema kontekstu umesto da ih prevodite doslovno.",
    "vocabulary": [
      {
        "word": "idiom",
        "reading": "ඉද්ඉඔම්",
        "meaning": "ව්‍යවහාරික යෙදුම",
        "example": "Izraz ne treba tumačiti doslovno.",
        "translation": "මෙම ප්‍රකාශය වචනාර්ථයෙන් අර්ථකථනය නොකළ යුතුය."
      },
      {
        "word": "metafora",
        "reading": "ම්එත්අෆ්ඔර්අ",
        "meaning": "උපමාව",
        "example": "Metafora daje tekstu dodatni sloj značenja.",
        "translation": "උපමාව පාඨයට අමතර අර්ථ ස්තරයක් එක් කරයි."
      },
      {
        "word": "prenesen",
        "reading": "ප්ර්එන්එස්එන්",
        "meaning": "රූපක අර්ථයෙන් යුතු",
        "example": "Kolokvijalan izraz nije uvek prikladan u izveštaju.",
        "translation": "කථන භාෂා යෙදුමක් වාර්තාවකට සැමවිටම සුදුසු නොවේ."
      },
      {
        "word": "doslovan",
        "reading": "ද්ඔස්ල්ඔව්අන්",
        "meaning": "වචනාර්ථය",
        "example": "Ironija zavisi od konteksta i tona.",
        "translation": "උපහාසය සන්දර්භය සහ ස්වරය මත රඳා පවතී."
      },
      {
        "word": "registar",
        "reading": "ර්එග්ඉස්ත්අර්",
        "meaning": "භාෂා ශෛලිය",
        "example": "U izveštaju se pojam „registar“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “භාෂා ශෛලිය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "aluzija",
        "reading": "අල්උස්ඉය්අ",
        "meaning": "සෘජු නොවන සඳහන",
        "example": "Autori koriste izraz „aluzija“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “සෘජු නොවන සඳහන” යන පදය භාවිත කරති."
      },
      {
        "word": "ironija",
        "reading": "ඉර්ඔන්ඉය්අ",
        "meaning": "උපහාසය",
        "example": "Razumevanje pojma „ironija“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “උපහාසය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "kolokvijalan",
        "reading": "ක්ඔල්ඔක්ව්ඉය්අල්අන්",
        "meaning": "කථන භාෂාවට අයත්",
        "example": "U zaključku se jasno navodi kako se „kolokvijalan“ primenjuje.",
        "translation": "නිගමනයේදී “කථන භාෂාවට අයත්” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "ව්‍යවහාරික ප්‍රකාශ වචනාර්ථයෙන් පරිවර්තනය නොකර සන්දර්භය අනුව අර්ථය හඳුනාගන්න.",
    "examples": [
      {
        "sr": "Izraz ne treba tumačiti doslovno.",
        "reading": "ඉස්ර්අස් න්එ ත්ර්එබ්අ ත්උම්අච්ඉත්ඉ ද්ඔස්ල්ඔව්න්ඔ.",
        "si": "මෙම ප්‍රකාශය වචනාර්ථයෙන් අර්ථකථනය නොකළ යුතුය."
      },
      {
        "sr": "Metafora daje tekstu dodatni sloj značenja.",
        "reading": "ම්එත්අෆ්ඔර්අ ද්අය්එ ත්එක්ස්ත්උ ද්ඔද්අත්න්ඉ ස්ල්ඔය් ස්න්අච්එන්ය්අ.",
        "si": "උපමාව පාඨයට අමතර අර්ථ ස්තරයක් එක් කරයි."
      },
      {
        "sr": "Kolokvijalan izraz nije uvek prikladan u izveštaju.",
        "reading": "ක්ඔල්ඔක්ව්ඉය්අල්අන් ඉස්ර්අස් න්ඉය්එ උව්එක් ප්ර්ඉක්ල්අද්අන් උ ඉස්ව්එෂ්ත්අය්උ.",
        "si": "කථන භාෂා යෙදුමක් වාර්තාවකට සැමවිටම සුදුසු නොවේ."
      },
      {
        "sr": "Ironija zavisi od konteksta i tona.",
        "reading": "ඉර්ඔන්ඉය්අ ස්අව්ඉස්ඉ ඔද් ක්ඔන්ත්එක්ස්ත්අ ඉ ත්ඔන්අ.",
        "si": "උපහාසය සන්දර්භය සහ ස්වරය මත රඳා පවතී."
      }
    ],
    "dialogue": [
      {
        "sr": "Da li ovaj idiom odgovara izveštaju?",
        "si": "මෙම ව්‍යවහාරය වාර්තාවට ගැළපෙනවාද?"
      },
      {
        "sr": "Ne, previše je neformalan.",
        "si": "නැහැ, එය ඉතා අවිධිමත්."
      },
      {
        "sr": "Kako da prenesemo isto značenje?",
        "si": "එම අර්ථය ලබාදෙන්නේ කෙසේද?"
      },
      {
        "sr": "Neutralnim izrazom bez metafore.",
        "si": "රූපකයක් නැති මධ්‍යස්ථ ප්‍රකාශයකින්."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno tumačenje.",
      "audio": "Izraz ne treba tumačiti doslovno. Metafora daje tekstu dodatni sloj značenja. Kolokvijalan izraz nije uvek prikladan u izveštaju. Ironija zavisi od konteksta i tona.",
      "reading": "ඉස්ර්අස් න්එ ත්ර්එබ්අ ත්උම්අච්ඉත්ඉ ද්ඔස්ල්ඔව්න්ඔ. ම්එත්අෆ්ඔර්අ ද්අය්එ ත්එක්ස්ත්උ ද්ඔද්අත්න්ඉ ස්ල්ඔය් ස්න්අච්එන්ය්අ. ක්ඔල්ඔක්ව්ඉය්අල්අන් ඉස්ර්අස් න්ඉය්එ උව්එක් ප්ර්ඉක්ල්අද්අන් උ ඉස්ව්එෂ්ත්අය්උ. ඉර්ඔන්ඉය්අ ස්අව්ඉස්ඉ ඔද් ක්ඔන්ත්එක්ස්ත්අ ඉ ත්ඔන්අ.",
      "options": [
        "Svi podaci su potpuno sigurni.",
        "Nijedan odgovor nije tačan.",
        "මෙම ප්‍රකාශය වචනාර්ථයෙන් අර්ථකථනය නොකළ යුතුය. උපමාව පාඨයට අමතර අර්ථ ස්තරයක් එක් කරයි."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji je ključni pojam ove lekcije?",
        "options": [
          "doslovan",
          "idiom",
          "ironija"
        ],
        "answer": 1,
        "explanation": "Prva reč je jedan od ključnih pojmova lekcije."
      },
      {
        "prompt": "Izaberite odgovarajući stručni izraz.",
        "options": [
          "metafora",
          "kolokvijalan",
          "registar"
        ],
        "answer": 2,
        "explanation": "Proverite značenje u listi reči."
      },
      {
        "prompt": "Šta najviše doprinosi pouzdanom zaključku?",
        "options": [
          "Jasni kriterijumi i proverljivi dokazi",
          "Izostavljanje ograničenja",
          "Preterano uopštavanje"
        ],
        "answer": 0,
        "explanation": "Zaključak treba zasnovati na dokazima."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Prikazati pretpostavke kao činjenice",
          "Otvoreno navesti ograničenja",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba jasno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l39",
    "unit": "C1 · Debata, pobijanje i argumentativna ravnoteža",
    "title": "C1 · 39 · Debata, pobijanje i argumentativna ravnoteža",
    "objective": "Pre nego što iznesete protivargument, pošteno sažmite suprotno stanovište i procenite njegove dokaze i ograničenja.",
    "vocabulary": [
      {
        "word": "protivargument",
        "reading": "ප්ර්ඔත්ඉව්අර්ග්උම්එන්ත්",
        "meaning": "ප්‍රතිතර්කය",
        "example": "Pre pobijanja treba tačno predstaviti protivargument.",
        "translation": "ප්‍රතිතර්කයට පිළිතුරු දීමට පෙර එය නිවැරදිව ඉදිරිපත් කළ යුතුය."
      },
      {
        "word": "pobijanje",
        "reading": "ප්ඔබ්ඉය්අන්ය්එ",
        "meaning": "ප්‍රතිතර්ක පිළිතුර",
        "example": "Ovaj dokaz ne opovrgava osnovnu pretpostavku.",
        "translation": "මෙම සාක්ෂිය මූලික උපකල්පනය නිෂ්ප්‍රභ නොකරයි."
      },
      {
        "word": "pretpostavka",
        "reading": "ප්ර්එත්ප්ඔස්ත්අව්ක්අ",
        "meaning": "පූර්ව උපකල්පනය",
        "example": "Argument je ubedljiv, ali zanemaruje važan izuzetak.",
        "translation": "තර්කය ඒත්තු ගන්වන සුළු වුවත් වැදගත් ව්‍යතිරේකයක් නොසලකා හරියි."
      },
      {
        "word": "opovrgnuti",
        "reading": "ඔප්ඔව්ර්ග්න්උත්ඉ",
        "meaning": "සාක්ෂි මඟින් නිෂ්ප්‍රභ කිරීම",
        "example": "Nijansiran odgovor priznaje snagu suprotnog stava.",
        "translation": "සූක්ෂ්ම පිළිතුරක් විරුද්ධ මතයේ ශක්තිමත් පැතිද පිළිගනී."
      },
      {
        "word": "pristrasnost",
        "reading": "ප්ර්ඉස්ත්ර්අස්න්ඔස්ත්",
        "meaning": "පක්ෂපාතීත්වය",
        "example": "U izveštaju se pojam „pristrasnost“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “පක්ෂපාතීත්වය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "relevantan",
        "reading": "ර්එල්එව්අන්ත්අන්",
        "meaning": "අදාළ",
        "example": "Autori koriste izraz „relevantan“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “අදාළ” යන පදය භාවිත කරති."
      },
      {
        "word": "dosledan",
        "reading": "ද්ඔස්ල්එද්අන්",
        "meaning": "අනුකූල",
        "example": "Razumevanje pojma „dosledan“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අනුකූල” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "nijansiran",
        "reading": "න්ඉය්අන්ස්ඉර්අන්",
        "meaning": "සූක්ෂ්ම වෙනස්කම් සහිත",
        "example": "U zaključku se jasno navodi kako se „nijansiran“ primenjuje.",
        "translation": "නිගමනයේදී “සූක්ෂ්ම වෙනස්කම් සහිත” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "ප්‍රතිතර්කයක් ඉදිරිපත් කිරීමට පෙර විරුද්ධ මතය සාධාරණව සාරාංශ කර එහි සාක්ෂි සහ සීමා පරීක්ෂා කරන්න.",
    "examples": [
      {
        "sr": "Pre pobijanja treba tačno predstaviti protivargument.",
        "reading": "ප්ර්එ ප්ඔබ්ඉය්අන්ය්අ ත්ර්එබ්අ ත්අච්න්ඔ ප්ර්එද්ස්ත්අව්ඉත්ඉ ප්ර්ඔත්ඉව්අර්ග්උම්එන්ත්.",
        "si": "ප්‍රතිතර්කයට පිළිතුරු දීමට පෙර එය නිවැරදිව ඉදිරිපත් කළ යුතුය."
      },
      {
        "sr": "Ovaj dokaz ne opovrgava osnovnu pretpostavku.",
        "reading": "ඔව්අය් ද්ඔක්අස් න්එ ඔප්ඔව්ර්ග්අව්අ ඔස්න්ඔව්න්උ ප්ර්එත්ප්ඔස්ත්අව්ක්උ.",
        "si": "මෙම සාක්ෂිය මූලික උපකල්පනය නිෂ්ප්‍රභ නොකරයි."
      },
      {
        "sr": "Argument je ubedljiv, ali zanemaruje važan izuzetak.",
        "reading": "අර්ග්උම්එන්ත් ය්එ උබ්එද්ල්ය්ඉව්, අල්ඉ ස්අන්එම්අර්උය්එ ව්අෂ්අන් ඉස්උස්එත්අක්.",
        "si": "තර්කය ඒත්තු ගන්වන සුළු වුවත් වැදගත් ව්‍යතිරේකයක් නොසලකා හරියි."
      },
      {
        "sr": "Nijansiran odgovor priznaje snagu suprotnog stava.",
        "reading": "න්ඉය්අන්ස්ඉර්අන් ඔද්ග්ඔව්ඔර් ප්ර්ඉස්න්අය්එ ස්න්අග්උ ස්උප්ර්ඔත්න්ඔග් ස්ත්අව්අ.",
        "si": "සූක්ෂ්ම පිළිතුරක් විරුද්ධ මතයේ ශක්තිමත් පැතිද පිළිගනී."
      }
    ],
    "dialogue": [
      {
        "sr": "Koji je najsnažniji protivargument?",
        "si": "වඩාත් ශක්තිමත් ප්‍රතිතර්කය කුමක්ද?"
      },
      {
        "sr": "Početni troškovi su veći od procene.",
        "si": "ආරම්භක වියදම් ඇස්තමේන්තුවට වඩා වැඩියි."
      },
      {
        "sr": "Kako odgovaramo na taj prigovor?",
        "si": "එම විරෝධයට පිළිතුරු දෙන්නේ කෙසේද?"
      },
      {
        "sr": "Uporedimo trošak sa dugoročnom koristi.",
        "si": "වියදම දිගුකාලීන ප්‍රතිලාභය සමඟ සසඳමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno tumačenje.",
      "audio": "Pre pobijanja treba tačno predstaviti protivargument. Ovaj dokaz ne opovrgava osnovnu pretpostavku. Argument je ubedljiv, ali zanemaruje važan izuzetak. Nijansiran odgovor priznaje snagu suprotnog stava.",
      "reading": "ප්ර්එ ප්ඔබ්ඉය්අන්ය්අ ත්ර්එබ්අ ත්අච්න්ඔ ප්ර්එද්ස්ත්අව්ඉත්ඉ ප්ර්ඔත්ඉව්අර්ග්උම්එන්ත්. ඔව්අය් ද්ඔක්අස් න්එ ඔප්ඔව්ර්ග්අව්අ ඔස්න්ඔව්න්උ ප්ර්එත්ප්ඔස්ත්අව්ක්උ. අර්ග්උම්එන්ත් ය්එ උබ්එද්ල්ය්ඉව්, අල්ඉ ස්අන්එම්අර්උය්එ ව්අෂ්අන් ඉස්උස්එත්අක්. න්ඉය්අන්ස්ඉර්අන් ඔද්ග්ඔව්ඔර් ප්ර්ඉස්න්අය්එ ස්න්අග්උ ස්උප්ර්ඔත්න්ඔග් ස්ත්අව්අ.",
      "options": [
        "ප්‍රතිතර්කයට පිළිතුරු දීමට පෙර එය නිවැරදිව ඉදිරිපත් කළ යුතුය. මෙම සාක්ෂිය මූලික උපකල්පනය නිෂ්ප්‍රභ නොකරයි.",
        "Svi podaci su potpuno sigurni.",
        "Nijedan odgovor nije tačan."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji je ključni pojam ove lekcije?",
        "options": [
          "opovrgnuti",
          "protivargument",
          "dosledan"
        ],
        "answer": 1,
        "explanation": "Prva reč je jedan od ključnih pojmova lekcije."
      },
      {
        "prompt": "Izaberite odgovarajući stručni izraz.",
        "options": [
          "pobijanje",
          "nijansiran",
          "pristrasnost"
        ],
        "answer": 2,
        "explanation": "Proverite značenje u listi reči."
      },
      {
        "prompt": "Šta najviše doprinosi pouzdanom zaključku?",
        "options": [
          "Jasni kriterijumi i proverljivi dokazi",
          "Izostavljanje ograničenja",
          "Preterano uopštavanje"
        ],
        "answer": 0,
        "explanation": "Zaključak treba zasnovati na dokazima."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Prikazati pretpostavke kao činjenice",
          "Otvoreno navesti ograničenja",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba jasno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l40",
    "unit": "C1 · Integrisani profesionalni projekat",
    "title": "C1 · 40 · Integrisani profesionalni projekat",
    "objective": "U složenom zadatku definišite problem i povežite dokaze, opcije, odluke, rizike i korake za sprovođenje.",
    "vocabulary": [
      {
        "word": "zadatak",
        "reading": "ස්අද්අත්අක්",
        "meaning": "කාර්ය සාරාංශය",
        "example": "Zadatak zahteva analizu troškova i koristi.",
        "translation": "කාර්ය සාරාංශය පිරිවැය සහ ප්‍රතිලාභ විශ්ලේෂණයක් ඉල්ලා සිටී."
      },
      {
        "word": "isporuka",
        "reading": "ඉස්ප්ඔර්උක්අ",
        "meaning": "භාරදිය යුතු ප්‍රතිඵලය",
        "example": "Svaka zainteresovana strana treba da razume svoju ulogu.",
        "translation": "සෑම අදාළ පාර්ශ්වයක්ම තම භූමිකාව තේරුම් ගත යුතුය."
      },
      {
        "word": "prekretnica",
        "reading": "ප්ර්එක්ර්එත්න්ඉත්ස්අ",
        "meaning": "ප්‍රධාන අදියර",
        "example": "Preporuka mora biti povezana sa merljivim ciljevima.",
        "translation": "නිර්දේශය මැනිය හැකි අරමුණු සමඟ සම්බන්ධ විය යුතුය."
      },
      {
        "word": "zainteresovana strana",
        "reading": "ස්අඉන්ත්එර්එස්ඔව්අන්අ ස්ත්ර්අන්අ",
        "meaning": "අදාළ පාර්ශ්වය",
        "example": "Završni pregled proverava rezultate i otvorena pitanja.",
        "translation": "අවසන් සමාලෝචනය ප්‍රතිඵල සහ ඉතිරි ප්‍රශ්න පරීක්ෂා කරයි."
      },
      {
        "word": "raspodela",
        "reading": "ර්අස්ප්ඔද්එල්අ",
        "meaning": "වෙන් කිරීම",
        "example": "U izveštaju se pojam „raspodela“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “වෙන් කිරීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "sprovođenje",
        "reading": "ස්ප්ර්ඔව්ඔජ්එන්ය්එ",
        "meaning": "ක්‍රියාත්මක කිරීම",
        "example": "Autori koriste izraz „sprovođenje“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ක්‍රියාත්මක කිරීම” යන පදය භාවිත කරති."
      },
      {
        "word": "pregled",
        "reading": "ප්ර්එග්ල්එද්",
        "meaning": "සමාලෝචනය",
        "example": "Razumevanje pojma „pregled“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “සමාලෝචනය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "preporuka",
        "reading": "ප්ර්එප්ඔර්උක්අ",
        "meaning": "නිර්දේශය",
        "example": "U zaključku se jasno navodi kako se „preporuka“ primenjuje.",
        "translation": "නිගමනයේදී “නිර්දේශය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "සංකීර්ණ කාර්යයකදී ගැටලුව නිර්වචනය කර සාක්ෂි, විකල්ප, තීරණ, අවදානම් සහ ක්‍රියාමාර්ග එකට ඉදිරිපත් කරන්න.",
    "examples": [
      {
        "sr": "Zadatak zahteva analizu troškova i koristi.",
        "reading": "ස්අද්අත්අක් ස්අහ්ත්එව්අ අන්අල්ඉස්උ ත්ර්ඔෂ්ක්ඔව්අ ඉ ක්ඔර්ඉස්ත්ඉ.",
        "si": "කාර්ය සාරාංශය පිරිවැය සහ ප්‍රතිලාභ විශ්ලේෂණයක් ඉල්ලා සිටී."
      },
      {
        "sr": "Svaka zainteresovana strana treba da razume svoju ulogu.",
        "reading": "ස්ව්අක්අ ස්අඉන්ත්එර්එස්ඔව්අන්අ ස්ත්ර්අන්අ ත්ර්එබ්අ ද්අ ර්අස්උම්එ ස්ව්ඔය්උ උල්ඔග්උ.",
        "si": "සෑම අදාළ පාර්ශ්වයක්ම තම භූමිකාව තේරුම් ගත යුතුය."
      },
      {
        "sr": "Preporuka mora biti povezana sa merljivim ciljevima.",
        "reading": "ප්ර්එප්ඔර්උක්අ ම්ඔර්අ බ්ඉත්ඉ ප්ඔව්එස්අන්අ ස්අ ම්එර්ල්ය්ඉව්ඉම් ත්ස්ඉල්ය්එව්ඉම්අ.",
        "si": "නිර්දේශය මැනිය හැකි අරමුණු සමඟ සම්බන්ධ විය යුතුය."
      },
      {
        "sr": "Završni pregled proverava rezultate i otvorena pitanja.",
        "reading": "ස්අව්ර්ෂ්න්ඉ ප්ර්එග්ල්එද් ප්ර්ඔව්එර්අව්අ ර්එස්උල්ත්අත්එ ඉ ඔත්ව්ඔර්එන්අ ප්ඉත්අන්ය්අ.",
        "si": "අවසන් සමාලෝචනය ප්‍රතිඵල සහ ඉතිරි ප්‍රශ්න පරීක්ෂා කරයි."
      }
    ],
    "dialogue": [
      {
        "sr": "Ko vodi završnu isporuku?",
        "si": "අවසාන භාරදීම මෙහෙයවන්නේ කවුද?"
      },
      {
        "sr": "Svaki tim vodi svoj deo projekta.",
        "si": "සෑම කණ්ඩායමක්ම ව්‍යාපෘතියේ තම කොටස මෙහෙයවනවා."
      },
      {
        "sr": "Kako pratimo napredak?",
        "si": "ප්‍රගතිය නිරීක්ෂණය කරන්නේ කෙසේද?"
      },
      {
        "sr": "Svake nedelje proveravamo rokove i rezultate.",
        "si": "සෑම සතියකම කාලසීමා සහ ප්‍රතිඵල පරීක්ෂා කරනවා."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite tačno tumačenje.",
      "audio": "Zadatak zahteva analizu troškova i koristi. Svaka zainteresovana strana treba da razume svoju ulogu. Preporuka mora biti povezana sa merljivim ciljevima. Završni pregled proverava rezultate i otvorena pitanja.",
      "reading": "ස්අද්අත්අක් ස්අහ්ත්එව්අ අන්අල්ඉස්උ ත්ර්ඔෂ්ක්ඔව්අ ඉ ක්ඔර්ඉස්ත්ඉ. ස්ව්අක්අ ස්අඉන්ත්එර්එස්ඔව්අන්අ ස්ත්ර්අන්අ ත්ර්එබ්අ ද්අ ර්අස්උම්එ ස්ව්ඔය්උ උල්ඔග්උ. ප්ර්එප්ඔර්උක්අ ම්ඔර්අ බ්ඉත්ඉ ප්ඔව්එස්අන්අ ස්අ ම්එර්ල්ය්ඉව්ඉම් ත්ස්ඉල්ය්එව්ඉම්අ. ස්අව්ර්ෂ්න්ඉ ප්ර්එග්ල්එද් ප්ර්ඔව්එර්අව්අ ර්එස්උල්ත්අත්එ ඉ ඔත්ව්ඔර්එන්අ ප්ඉත්අන්ය්අ.",
      "options": [
        "Svi podaci su potpuno sigurni.",
        "කාර්ය සාරාංශය පිරිවැය සහ ප්‍රතිලාභ විශ්ලේෂණයක් ඉල්ලා සිටී. සෑම අදාළ පාර්ශ්වයක්ම තම භූමිකාව තේරුම් ගත යුතුය.",
        "Nijedan odgovor nije tačan."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji je ključni pojam ove lekcije?",
        "options": [
          "zainteresovana strana",
          "zadatak",
          "pregled"
        ],
        "answer": 1,
        "explanation": "Prva reč je jedan od ključnih pojmova lekcije."
      },
      {
        "prompt": "Izaberite odgovarajući stručni izraz.",
        "options": [
          "isporuka",
          "preporuka",
          "raspodela"
        ],
        "answer": 2,
        "explanation": "Proverite značenje u listi reči."
      },
      {
        "prompt": "Šta najviše doprinosi pouzdanom zaključku?",
        "options": [
          "Jasni kriterijumi i proverljivi dokazi",
          "Izostavljanje ograničenja",
          "Preterano uopštavanje"
        ],
        "answer": 0,
        "explanation": "Zaključak treba zasnovati na dokazima."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Prikazati pretpostavke kao činjenice",
          "Otvoreno navesti ograničenja",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba jasno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l41",
    "unit": "C1 · Strateško predviđanje i planiranje scenarija",
    "title": "C1 · 41 · Strateško predviđanje i planiranje scenarija",
    "objective": "Razmotrite više mogućih budućih scenarija i objasnite rizike i pripremne mere.",
    "vocabulary": [
      {
        "word": "predviđanje",
        "reading": "ප්ර්එඩ්ව්ඉජ්අන්ය්එ",
        "meaning": "දුරදක්නා සැලසුම්කරණය",
        "example": "Strateško predviđanje pomaže nam da se pripremimo za nekoliko mogućih budućnosti.",
        "translation": "විශ්වාසදායක සිදුවීම් ආකෘතියක් එහි උපකල්පන පැහැදිලිව සඳහන් කළ යුතුය."
      },
      {
        "word": "scenario",
        "reading": "ස්ට්ස්එන්අර්ඉඔ",
        "meaning": "සිදුවිය හැකි තත්ත්වය",
        "example": "Verodostojan scenario mora jasno da navede svoje pretpostavke.",
        "translation": "ඉල්ලුම අඩු වුවහොත් අපට විකල්ප සැලැස්මක් අවශ්‍ය වේ."
      },
      {
        "word": "pretpostavka",
        "reading": "ප්ර්එට්ප්ඔස්ට්අව්ක්අ",
        "meaning": "උපකල්පනය",
        "example": "Potreban nam je rezervni plan ako potražnja opadne.",
        "translation": "මුල් දර්ශක මඟින් දිශාවේ වෙනසක් හඳුනාගත හැකිය."
      },
      {
        "word": "verovatan",
        "reading": "ව්එර්ඔව්අට්අන්",
        "meaning": "විශ්වාස කළ හැකි",
        "example": "Rani pokazatelji mogu otkriti promenu pravca.",
        "translation": "උපායමාර්ගික දුරදක්නා බව අනාගත හැකියාවන් කිහිපයකට සූදානම් කරයි."
      },
      {
        "word": "rezervni plan",
        "reading": "ර්එස්එර්ව්න්ඉ ප්ල්අන්",
        "meaning": "හදිසි සැලැස්ම",
        "example": "U izveštaju se pojam „rezervni plan“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “හදිසි සැලැස්ම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "pokazatelj",
        "reading": "ප්ඔක්අස්අට්එල්ය්",
        "meaning": "දර්ශකය",
        "example": "Autori koriste izraz „pokazatelj“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “දර්ශකය” යන පදය භාවිත කරති."
      },
      {
        "word": "otpornost",
        "reading": "ඔට්ප්ඔර්න්ඔස්ට්",
        "meaning": "ඔරොත්තු දීමේ හැකියාව",
        "example": "Razumevanje pojma „otpornost“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “ඔරොත්තු දීමේ හැකියාව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "horizont",
        "reading": "හ්ඔර්ඉස්ඔන්ට්",
        "meaning": "කාල පරාසය",
        "example": "U zaključku se jasno navodi kako se „horizont“ primenjuje.",
        "translation": "නිගමනයේදී “කාල පරාසය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U formalnom i stručnom govoru precizno označite uslove, ograničenja i odnos između dokaza i zaključka. Koristite ublažene formulacije kada podaci ne dopuštaju kategoričan sud.",
    "examples": [
      {
        "text": "Strateško predviđanje pomaže nam da se pripremimo za nekoliko mogućih budućnosti.",
        "reading": "ස්ට්ර්අට්එෂ්ක්ඔ ප්ර්එඩ්ව්ඉජ්අන්ය්එ ප්ඔම්අෂ්එ න්අම් ඩ්අ ස්එ ප්ර්ඉප්ර්එම්ඉම්ඔ ස්අ න්එක්ඔල්ඉක්ඔ ම්ඔග්උච්ඉහ් බ්උඩ්උච්න්ඔස්ට්ඉ.",
        "meaning": "විශ්වාසදායක සිදුවීම් ආකෘතියක් එහි උපකල්පන පැහැදිලිව සඳහන් කළ යුතුය."
      },
      {
        "text": "Verodostojan scenario mora jasno da navede svoje pretpostavke.",
        "reading": "ව්එර්ඔඩ්ඔස්ට්ඔය්අන් ස්ට්ස්එන්අර්ඉඔ ම්ඔර්අ ය්අස්න්ඔ ඩ්අ න්අව්එඩ්එ ස්ව්ඔය්එ ප්ර්එට්ප්ඔස්ට්අව්ක්එ.",
        "meaning": "ඉල්ලුම අඩු වුවහොත් අපට විකල්ප සැලැස්මක් අවශ්‍ය වේ."
      },
      {
        "text": "Potreban nam je rezervni plan ako potražnja opadne.",
        "reading": "ප්ඔට්ර්එබ්අන් න්අම් ය්එ ර්එස්එර්ව්න්ඉ ප්ල්අන් අක්ඔ ප්ඔට්ර්අෂ්න්ය්අ ඔප්අඩ්න්එ.",
        "meaning": "මුල් දර්ශක මඟින් දිශාවේ වෙනසක් හඳුනාගත හැකිය."
      },
      {
        "text": "Rani pokazatelji mogu otkriti promenu pravca.",
        "reading": "ර්අන්ඉ ප්ඔක්අස්අට්එල්ය්ඉ ම්ඔග්උ ඔට්ක්ර්ඉට්ඉ ප්ර්ඔම්එන්උ ප්ර්අව්ට්ස්අ.",
        "meaning": "උපායමාර්ගික දුරදක්නා බව අනාගත හැකියාවන් කිහිපයකට සූදානම් කරයි."
      }
    ],
    "dialogue": [
      {
        "text": "Koje buduće scenarije treba da razmotrimo?",
        "reading": "ක්ඔය්එ බ්උඩ්උච්එ ස්ට්ස්එන්අර්ඉය්එ ට්ර්එබ්අ ඩ්අ ර්අස්ම්ඔට්ර්ඉම්ඔ?",
        "meaning": "මෙම මාතෘකාව පිළිබඳ ප්‍රශ්නයක්."
      },
      {
        "text": "Najmanje tri, uključujući i jedan nepovoljan.",
        "reading": "න්අය්ම්අන්ය්එ ට්ර්ඉ, උක්ල්ය්උච්උය්උච්ඉ ඉ ය්එඩ්අන් න්එප්ඔව්ඔල්ය්අන්.",
        "meaning": "එය හොඳින් සලකා බැලිය යුතු කරුණකි."
      },
      {
        "text": "Šta bi ukazalo na to da taj scenario postaje verovatniji?",
        "reading": "ෂ්ට්අ බ්ඉ උක්අස්අල්ඔ න්අ ට්ඔ ඩ්අ ට්අය් ස්ට්ස්එන්අර්ඉඔ ප්ඔස්ට්අය්එ ව්එර්ඔව්අට්න්ඉය්ඉ?",
        "meaning": "තවත් විකල්පයක් සලකා බැලිය හැකිද?"
      },
      {
        "text": "Treba da pratimo troškove, potražnju i propise.",
        "reading": "ට්ර්එබ්අ ඩ්අ ප්ර්අට්ඉම්ඔ ට්ර්ඔෂ්ක්ඔව්එ, ප්ඔට්ර්අෂ්න්ය්උ ඉ ප්ර්ඔප්ඉස්එ.",
        "meaning": "ඔව්, සාක්ෂි මත තීරණය කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite najtačnije tumačenje.",
      "audio": "Strateško predviđanje pomaže nam da se pripremimo za nekoliko mogućih budućnosti. Verodostojan scenario mora jasno da navede svoje pretpostavke. Potreban nam je rezervni plan ako potražnja opadne. Rani pokazatelji mogu otkriti promenu pravca.",
      "reading": "ස්ට්ර්අට්එෂ්ක්ඔ ප්ර්එඩ්ව්ඉජ්අන්ය්එ ප්ඔම්අෂ්එ න්අම් ඩ්අ ස්එ ප්ර්ඉප්ර්එම්ඉම්ඔ ස්අ න්එක්ඔල්ඉක්ඔ ම්ඔග්උච්ඉහ් බ්උඩ්උච්න්ඔස්ට්ඉ. ව්එර්ඔඩ්ඔස්ට්ඔය්අන් ස්ට්ස්එන්අර්ඉඔ ම්ඔර්අ ය්අස්න්ඔ ඩ්අ න්අව්එඩ්එ ස්ව්ඔය්එ ප්ර්එට්ප්ඔස්ට්අව්ක්එ. ප්ඔට්ර්එබ්අන් න්අම් ය්එ ර්එස්එර්ව්න්ඉ ප්ල්අන් අක්ඔ ප්ඔට්ර්අෂ්න්ය්අ ඔප්අඩ්න්එ. ර්අන්ඉ ප්ඔක්අස්අට්එල්ය්ඉ ම්ඔග්උ ඔට්ක්ර්ඉට්ඉ ප්ර්ඔම්එන්උ ප්ර්අව්ට්ස්අ.",
      "options": [
        "Sve tvrdnje su potpuno sigurne.",
        "විශ්වාසදායක සිදුවීම් ආකෘතියක් එහි උපකල්පන පැහැදිලිව සඳහන් කළ යුතුය. ඉල්ලුම අඩු වුවහොත් අපට විකල්ප සැලැස්මක් අවශ්‍ය වේ.",
        "Nijedno tumačenje nije moguće."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji je ključni izraz ove lekcije?",
        "options": [
          "scenario",
          "predviđanje",
          "pretpostavka"
        ],
        "answer": 1,
        "explanation": "Prvi izraz je ključni pojam ove teme."
      },
      {
        "prompt": "Izaberite izraz koji je takođe važan za temu.",
        "options": [
          "verovatan",
          "pokazatelj",
          "rezervni plan"
        ],
        "answer": 2,
        "explanation": "Proverite značenje u rečniku lekcije."
      },
      {
        "prompt": "Šta najviše doprinosi pouzdanom zaključku?",
        "options": [
          "Jasni kriterijumi i proverljivi dokazi",
          "Izostavljanje ograničenja",
          "Preterano uopštavanje"
        ],
        "answer": 0,
        "explanation": "Zaključak treba zasnivati na proverljivim dokazima."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Pretpostavke prikazati kao činjenice",
          "Otvoreno navesti ograničenja",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba jasno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l42",
    "unit": "C1 · Napredno pregovaranje i diplomatski kompromis",
    "title": "C1 · 42 · Napredno pregovaranje i diplomatski kompromis",
    "objective": "Prepoznajte suprotstavljene interese i pregovarajte o pravičnom kompromisu i jasnim uslovima.",
    "vocabulary": [
      {
        "word": "ustupak",
        "reading": "උස්ට්උප්අක්",
        "meaning": "සහනයක් ලබාදීම",
        "example": "Ograničen ustupak može pokrenuti pregovore.",
        "translation": "සීමිත සහනයක් සාකච්ඡා ඉදිරියට ගෙන යා හැකිය."
      },
      {
        "word": "poluga",
        "reading": "ප්ඔල්උග්අ",
        "meaning": "සාකච්ඡා බලය",
        "example": "Oba tima imaju jasno definisan mandat.",
        "translation": "කණ්ඩායම් දෙකටම පැහැදිලි බලතල ඇත."
      },
      {
        "word": "mandat",
        "reading": "ම්අන්ඩ්අට්",
        "meaning": "ලබාදුන් බලතල",
        "example": "Protivpredlog odgovara na našu glavnu zabrinutost.",
        "translation": "ප්‍රතියෝජනාව අපගේ ප්‍රධාන සැලකිල්ලට පිළිතුරු දෙයි."
      },
      {
        "word": "kompromis",
        "reading": "ක්ඔම්ප්ර්ඔම්ඉස්",
        "meaning": "එකක් වෙනුවට අනෙකක් තෝරාගැනීම",
        "example": "Sporazum postaje obavezujući kada ga obe strane potpišu.",
        "translation": "පාර්ශ්ව දෙකම අත්සන් කළ පසු ගිවිසුම බැඳී පවතී."
      },
      {
        "word": "zastoj",
        "reading": "ස්අස්ට්ඔය්",
        "meaning": "අවහිර තත්ත්වය",
        "example": "U izveštaju se pojam „zastoj“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “අවහිර තත්ත්වය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "protivpredlog",
        "reading": "ප්ර්ඔට්ඉව්ප්ර්එඩ්ල්ඔග්",
        "meaning": "ප්‍රතියෝජනාව",
        "example": "Autori koriste izraz „protivpredlog“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ප්‍රතියෝජනාව” යන පදය භාවිත කරති."
      },
      {
        "word": "uzajaman",
        "reading": "උස්අය්අම්අන්",
        "meaning": "අන්‍යෝන්‍ය",
        "example": "Razumevanje pojma „uzajaman“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අන්‍යෝන්‍ය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "obavezujući",
        "reading": "ඔබ්අව්එස්උය්උච්ඉ",
        "meaning": "බැඳී පවතින",
        "example": "U zaključku se jasno navodi kako se „obavezujući“ primenjuje.",
        "translation": "නිගමනයේදී “බැඳී පවතින” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U formalnom i stručnom govoru precizno označite uslove, ograničenja i odnos između dokaza i zaključka. Koristite ublažene formulacije kada podaci ne dopuštaju kategoričan sud.",
    "examples": [
      {
        "text": "Ograničen ustupak može pokrenuti pregovore.",
        "reading": "ඔග්ර්අන්ඉච්එන් උස්ට්උප්අක් ම්ඔෂ්එ ප්ඔක්ර්එන්උට්ඉ ප්ර්එග්ඔව්ඔර්එ.",
        "meaning": "සීමිත සහනයක් සාකච්ඡා ඉදිරියට ගෙන යා හැකිය."
      },
      {
        "text": "Oba tima imaju jasno definisan mandat.",
        "reading": "ඔබ්අ ට්ඉම්අ ඉම්අය්උ ය්අස්න්ඔ ඩ්එෆ්ඉන්ඉස්අන් ම්අන්ඩ්අට්.",
        "meaning": "කණ්ඩායම් දෙකටම පැහැදිලි බලතල ඇත."
      },
      {
        "text": "Protivpredlog odgovara na našu glavnu zabrinutost.",
        "reading": "ප්ර්ඔට්ඉව්ප්ර්එඩ්ල්ඔග් ඔඩ්ග්ඔව්අර්අ න්අ න්අෂ්උ ග්ල්අව්න්උ ස්අබ්ර්ඉන්උට්ඔස්ට්.",
        "meaning": "ප්‍රතියෝජනාව අපගේ ප්‍රධාන සැලකිල්ලට පිළිතුරු දෙයි."
      },
      {
        "text": "Sporazum postaje obavezujući kada ga obe strane potpišu.",
        "reading": "ස්ප්ඔර්අස්උම් ප්ඔස්ට්අය්එ ඔබ්අව්එස්උය්උච්ඉ ක්අඩ්අ ග්අ ඔබ්එ ස්ට්ර්අන්එ ප්ඔට්ප්ඉෂ්උ.",
        "meaning": "පාර්ශ්ව දෙකම අත්සන් කළ පසු ගිවිසුම බැඳී පවතී."
      }
    ],
    "dialogue": [
      {
        "text": "Čini se da smo zapali u zastoj.",
        "reading": "ච්ඉන්ඉ ස්එ ඩ්අ ස්ම්ඔ ස්අප්අල්ඉ උ ස්අස්ට්ඔය්.",
        "meaning": "මෙම මාතෘකාව පිළිබඳ ප්‍රශ්නයක්."
      },
      {
        "text": "Da li bi dogovor u nekoliko faza pomogao?",
        "reading": "ඩ්අ ල්ඉ බ්ඉ ඩ්ඔග්ඔව්ඔර් උ න්එක්ඔල්ඉක්ඔ ෆ්අස්අ ප්ඔම්ඔග්අඔ?",
        "meaning": "එය හොඳින් සලකා බැලිය යුතු කරුණකි."
      },
      {
        "text": "Moguće je, ako je klauzula o reviziji uzajamna.",
        "reading": "ම්ඔග්උච්එ ය්එ, අක්ඔ ය්එ ක්ල්අඋස්උල්අ ඔ ර්එව්ඉස්ඉය්ඉ උස්අය්අම්න්අ.",
        "meaning": "තවත් විකල්පයක් සලකා බැලිය හැකිද?"
      },
      {
        "text": "Hajde da izmenjene uslove zabeležimo u pisanom obliku.",
        "reading": "හ්අය්ඩ්එ ඩ්අ ඉස්ම්එන්ය්එන්එ උස්ල්ඔව්එ ස්අබ්එල්එෂ්ඉම්ඔ උ ප්ඉස්අන්ඔම් ඔබ්ල්ඉක්උ.",
        "meaning": "ඔව්, සාක්ෂි මත තීරණය කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite najtačnije tumačenje.",
      "audio": "Ograničen ustupak može pokrenuti pregovore. Oba tima imaju jasno definisan mandat. Protivpredlog odgovara na našu glavnu zabrinutost. Sporazum postaje obavezujući kada ga obe strane potpišu.",
      "reading": "ඔග්ර්අන්ඉච්එන් උස්ට්උප්අක් ම්ඔෂ්එ ප්ඔක්ර්එන්උට්ඉ ප්ර්එග්ඔව්ඔර්එ. ඔබ්අ ට්ඉම්අ ඉම්අය්උ ය්අස්න්ඔ ඩ්එෆ්ඉන්ඉස්අන් ම්අන්ඩ්අට්. ප්ර්ඔට්ඉව්ප්ර්එඩ්ල්ඔග් ඔඩ්ග්ඔව්අර්අ න්අ න්අෂ්උ ග්ල්අව්න්උ ස්අබ්ර්ඉන්උට්ඔස්ට්. ස්ප්ඔර්අස්උම් ප්ඔස්ට්අය්එ ඔබ්අව්එස්උය්උච්ඉ ක්අඩ්අ ග්අ ඔබ්එ ස්ට්ර්අන්එ ප්ඔට්ප්ඉෂ්උ.",
      "options": [
        "Sve tvrdnje su potpuno sigurne.",
        "Nijedno tumačenje nije moguće.",
        "සීමිත සහනයක් සාකච්ඡා ඉදිරියට ගෙන යා හැකිය. කණ්ඩායම් දෙකටම පැහැදිලි බලතල ඇත."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji je ključni izraz ove lekcije?",
        "options": [
          "poluga",
          "ustupak",
          "mandat"
        ],
        "answer": 1,
        "explanation": "Prvi izraz je ključni pojam ove teme."
      },
      {
        "prompt": "Izaberite izraz koji je takođe važan za temu.",
        "options": [
          "kompromis",
          "protivpredlog",
          "zastoj"
        ],
        "answer": 2,
        "explanation": "Proverite značenje u rečniku lekcije."
      },
      {
        "prompt": "Šta najviše doprinosi pouzdanom zaključku?",
        "options": [
          "Jasni kriterijumi i proverljivi dokazi",
          "Izostavljanje ograničenja",
          "Preterano uopštavanje"
        ],
        "answer": 0,
        "explanation": "Zaključak treba zasnivati na proverljivim dokazima."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Pretpostavke prikazati kao činjenice",
          "Otvoreno navesti ograničenja",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba jasno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l43",
    "unit": "C1 · Korporativno upravljanje i nadzor odbora",
    "title": "C1 · 43 · Korporativno upravljanje i nadzor odbora",
    "objective": "Objasnite razliku između upravljačkih dužnosti, nadzora i odgovornosti.",
    "vocabulary": [
      {
        "word": "nadzor",
        "reading": "න්අඩ්ස්ඔර්",
        "meaning": "අධීක්ෂණය",
        "example": "Odbor je odgovoran za delotvoran nadzor.",
        "translation": "අධ්‍යක්ෂ මණ්ඩලය ඵලදායී අධීක්ෂණයට වගකිව යුතුය."
      },
      {
        "word": "poverenička dužnost",
        "reading": "ප්ඔව්එර්එන්ඉච්ක්අ ඩ්උෂ්න්ඔස්ට්",
        "meaning": "විශ්වාස භාරකාර",
        "example": "Direktori moraju prijaviti sukob interesa.",
        "translation": "අධ්‍යක්ෂවරුන් අවශ්‍යතා ගැටුම් හෙළි කළ යුතුය."
      },
      {
        "word": "objavljivanje",
        "reading": "ඔබ්ය්අව්ල්ය්ඉව්අන්ය්එ",
        "meaning": "තොරතුරු හෙළිදරව් කිරීම",
        "example": "Revizorski trag podržava transparentno odlučivanje.",
        "translation": "විගණන සටහන් මාර්ගය විනිවිද පෙනෙන තීරණවලට සහාය වේ."
      },
      {
        "word": "naknada",
        "reading": "න්අක්න්අඩ්අ",
        "meaning": "පාරිතෝෂිකය",
        "example": "Naknada treba da bude povezana sa dugoročnim rezultatima.",
        "translation": "පාරිතෝෂිකය දිගුකාලීන කාර්යසාධනයට සම්බන්ධ කළ යුතුය."
      },
      {
        "word": "nezavisnost",
        "reading": "න්එස්අව්ඉස්න්ඔස්ට්",
        "meaning": "ස්වාධීනත්වය",
        "example": "U izveštaju se pojam „nezavisnost“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ස්වාධීනත්වය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "revizorski trag",
        "reading": "ර්එව්ඉස්ඔර්ස්ක්ඉ ට්ර්අග්",
        "meaning": "විගණන සටහන් මාර්ගය",
        "example": "Autori koriste izraz „revizorski trag“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “විගණන සටහන් මාර්ගය” යන පදය භාවිත කරති."
      },
      {
        "word": "odgovornost",
        "reading": "ඔඩ්ග්ඔව්ඔර්න්ඔස්ට්",
        "meaning": "වගවීම",
        "example": "Razumevanje pojma „odgovornost“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “වගවීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "sukob interesa",
        "reading": "ස්උක්ඔබ් ඉන්ට්එර්එස්අ",
        "meaning": "අවශ්‍යතා ගැටුම",
        "example": "U zaključku se jasno navodi kako se „sukob interesa“ primenjuje.",
        "translation": "නිගමනයේදී “අවශ්‍යතා ගැටුම” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U formalnom i stručnom govoru precizno označite uslove, ograničenja i odnos između dokaza i zaključka. Koristite ublažene formulacije kada podaci ne dopuštaju kategoričan sud.",
    "examples": [
      {
        "text": "Odbor je odgovoran za delotvoran nadzor.",
        "reading": "ඔඩ්බ්ඔර් ය්එ ඔඩ්ග්ඔව්ඔර්අන් ස්අ ඩ්එල්ඔට්ව්ඔර්අන් න්අඩ්ස්ඔර්.",
        "meaning": "අධ්‍යක්ෂ මණ්ඩලය ඵලදායී අධීක්ෂණයට වගකිව යුතුය."
      },
      {
        "text": "Direktori moraju prijaviti sukob interesa.",
        "reading": "ඩ්ඉර්එක්ට්ඔර්ඉ ම්ඔර්අය්උ ප්ර්ඉය්අව්ඉට්ඉ ස්උක්ඔබ් ඉන්ට්එර්එස්අ.",
        "meaning": "අධ්‍යක්ෂවරුන් අවශ්‍යතා ගැටුම් හෙළි කළ යුතුය."
      },
      {
        "text": "Revizorski trag podržava transparentno odlučivanje.",
        "reading": "ර්එව්ඉස්ඔර්ස්ක්ඉ ට්ර්අග් ප්ඔඩ්ර්ෂ්අව්අ ට්ර්අන්ස්ප්අර්එන්ට්න්ඔ ඔඩ්ල්උච්ඉව්අන්ය්එ.",
        "meaning": "විගණන සටහන් මාර්ගය විනිවිද පෙනෙන තීරණවලට සහාය වේ."
      },
      {
        "text": "Naknada treba da bude povezana sa dugoročnim rezultatima.",
        "reading": "න්අක්න්අඩ්අ ට්ර්එබ්අ ඩ්අ බ්උඩ්එ ප්ඔව්එස්අන්අ ස්අ ඩ්උග්ඔර්ඔච්න්ඉම් ර්එස්උල්ට්අට්ඉම්අ.",
        "meaning": "පාරිතෝෂිකය දිගුකාලීන කාර්යසාධනයට සම්බන්ධ කළ යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Da li je odbor razmotrio registar rizika?",
        "reading": "ඩ්අ ල්ඉ ය්එ ඔඩ්බ්ඔර් ර්අස්ම්ඔට්ර්ඉඔ ර්එග්ඉස්ට්අර් ර්ඉස්ඉක්අ?",
        "meaning": "මෙම මාතෘකාව පිළිබඳ ප්‍රශ්නයක්."
      },
      {
        "text": "Jeste, a nerešene stavke su dokumentovane.",
        "reading": "ය්එස්ට්එ, අ න්එර්එෂ්එන්එ ස්ට්අව්ක්එ ස්උ ඩ්ඔක්උම්එන්ට්ඔව්අන්එ.",
        "meaning": "එය හොඳින් සලකා බැලිය යුතු කරුණකි."
      },
      {
        "text": "Da li su svi relevantni interesi prijavljeni?",
        "reading": "ඩ්අ ල්ඉ ස්උ ස්ව්ඉ ර්එල්එව්අන්ට්න්ඉ ඉන්ට්එර්එස්ඉ ප්ර්ඉය්අව්ල්ය්එන්ඉ?",
        "meaning": "තවත් විකල්පයක් සලකා බැලිය හැකිද?"
      },
      {
        "text": "Izjave su uključene u zapisnik sa sastanka.",
        "reading": "ඉස්ය්අව්එ ස්උ උක්ල්ය්උච්එන්එ උ ස්අප්ඉස්න්ඉක් ස්අ ස්අස්ට්අන්ක්අ.",
        "meaning": "ඔව්, සාක්ෂි මත තීරණය කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite najtačnije tumačenje.",
      "audio": "Odbor je odgovoran za delotvoran nadzor. Direktori moraju prijaviti sukob interesa. Revizorski trag podržava transparentno odlučivanje. Naknada treba da bude povezana sa dugoročnim rezultatima.",
      "reading": "ඔඩ්බ්ඔර් ය්එ ඔඩ්ග්ඔව්ඔර්අන් ස්අ ඩ්එල්ඔට්ව්ඔර්අන් න්අඩ්ස්ඔර්. ඩ්ඉර්එක්ට්ඔර්ඉ ම්ඔර්අය්උ ප්ර්ඉය්අව්ඉට්ඉ ස්උක්ඔබ් ඉන්ට්එර්එස්අ. ර්එව්ඉස්ඔර්ස්ක්ඉ ට්ර්අග් ප්ඔඩ්ර්ෂ්අව්අ ට්ර්අන්ස්ප්අර්එන්ට්න්ඔ ඔඩ්ල්උච්ඉව්අන්ය්එ. න්අක්න්අඩ්අ ට්ර්එබ්අ ඩ්අ බ්උඩ්එ ප්ඔව්එස්අන්අ ස්අ ඩ්උග්ඔර්ඔච්න්ඉම් ර්එස්උල්ට්අට්ඉම්අ.",
      "options": [
        "අධ්‍යක්ෂ මණ්ඩලය ඵලදායී අධීක්ෂණයට වගකිව යුතුය. අධ්‍යක්ෂවරුන් අවශ්‍යතා ගැටුම් හෙළි කළ යුතුය.",
        "Sve tvrdnje su potpuno sigurne.",
        "Nijedno tumačenje nije moguće."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji je ključni izraz ove lekcije?",
        "options": [
          "poverenička dužnost",
          "nadzor",
          "objavljivanje"
        ],
        "answer": 1,
        "explanation": "Prvi izraz je ključni pojam ove teme."
      },
      {
        "prompt": "Izaberite izraz koji je takođe važan za temu.",
        "options": [
          "naknada",
          "revizorski trag",
          "nezavisnost"
        ],
        "answer": 2,
        "explanation": "Proverite značenje u rečniku lekcije."
      },
      {
        "prompt": "Šta najviše doprinosi pouzdanom zaključku?",
        "options": [
          "Jasni kriterijumi i proverljivi dokazi",
          "Izostavljanje ograničenja",
          "Preterano uopštavanje"
        ],
        "answer": 0,
        "explanation": "Zaključak treba zasnivati na proverljivim dokazima."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Pretpostavke prikazati kao činjenice",
          "Otvoreno navesti ograničenja",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba jasno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l44",
    "unit": "C1 · Prilagođavanje klimatskim promenama i politika zaštite životne sredine",
    "title": "C1 · 44 · Prilagođavanje klimatskim promenama i politika zaštite životne sredine",
    "objective": "Razgovarajte o klimatskim rizicima, prilagođavanju i merama javne politike.",
    "vocabulary": [
      {
        "word": "prilagođavanje",
        "reading": "ප්ර්ඉල්අග්ඔජ්අව්අන්ය්එ",
        "meaning": "අනුවර්තනය",
        "example": "Prilagođavanje smanjuje posledice promena koje se ne mogu izbeći.",
        "translation": "අනුවර්තනය වැළැක්විය නොහැකි වෙනස්කම්වල බලපෑම අඩු කරයි."
      },
      {
        "word": "ublažavanje",
        "reading": "උබ්ල්අෂ්අව්අන්ය්එ",
        "meaning": "බලපෑම අවම කිරීම",
        "example": "Politika povezuje ublažavanje posledica sa lokalnom otpornošću.",
        "translation": "ප්‍රතිපත්තිය බලපෑම අවම කිරීම දේශීය ඔරොත්තු දීම සමඟ එක් කරයි."
      },
      {
        "word": "izloženost",
        "reading": "ඉස්ල්ඔෂ්එන්ඔස්ට්",
        "meaning": "නිරාවරණය",
        "example": "Gubitak biodiverziteta može povećati ranjivost ekosistema.",
        "translation": "ජෛව විවිධත්වය අහිමි වීම පරිසර පද්ධතියේ අවදානම වැඩි කළ හැකිය."
      },
      {
        "word": "ranjivost",
        "reading": "ර්අන්ය්ඉව්ඔස්ට්",
        "meaning": "අවදානමට ලක්වීමේ හැකියාව",
        "example": "Emisije treba meriti u odnosu na jasno utvrđenu početnu vrednost.",
        "translation": "විමෝචන පැහැදිලි මූලික මට්ටමකට සාපේක්ෂව මැනිය යුතුය."
      },
      {
        "word": "biodiverzitet",
        "reading": "බ්ඉඔඩ්ඉව්එර්ස්ඉට්එට්",
        "meaning": "ජෛව විවිධත්වය",
        "example": "U izveštaju se pojam „biodiverzitet“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ජෛව විවිධත්වය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "emisije",
        "reading": "එම්ඉස්ඉය්එ",
        "meaning": "විමෝචන",
        "example": "Autori koriste izraz „emisije“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “විමෝචන” යන පදය භාවිත කරති."
      },
      {
        "word": "odgovorno upravljanje",
        "reading": "ඔඩ්ග්ඔව්ඔර්න්ඔ උප්ර්අව්ල්ය්අන්ය්එ",
        "meaning": "භාරකාරී කළමනාකරණය",
        "example": "Razumevanje pojma „odgovorno upravljanje“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “භාරකාරී කළමනාකරණය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "prag",
        "reading": "ප්ර්අග්",
        "meaning": "සීමා අගය",
        "example": "U zaključku se jasno navodi kako se „prag“ primenjuje.",
        "translation": "නිගමනයේදී “සීමා අගය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U formalnom i stručnom govoru precizno označite uslove, ograničenja i odnos između dokaza i zaključka. Koristite ublažene formulacije kada podaci ne dopuštaju kategoričan sud.",
    "examples": [
      {
        "text": "Prilagođavanje smanjuje posledice promena koje se ne mogu izbeći.",
        "reading": "ප්ර්ඉල්අග්ඔජ්අව්අන්ය්එ ස්ම්අන්ය්උය්එ ප්ඔස්ල්එඩ්ඉට්ස්එ ප්ර්ඔම්එන්අ ක්ඔය්එ ස්එ න්එ ම්ඔග්උ ඉස්බ්එච්ඉ.",
        "meaning": "අනුවර්තනය වැළැක්විය නොහැකි වෙනස්කම්වල බලපෑම අඩු කරයි."
      },
      {
        "text": "Politika povezuje ublažavanje posledica sa lokalnom otpornošću.",
        "reading": "ප්ඔල්ඉට්ඉක්අ ප්ඔව්එස්උය්එ උබ්ල්අෂ්අව්අන්ය්එ ප්ඔස්ල්එඩ්ඉට්ස්අ ස්අ ල්ඔක්අල්න්ඔම් ඔට්ප්ඔර්න්ඔෂ්ච්උ.",
        "meaning": "ප්‍රතිපත්තිය බලපෑම අවම කිරීම දේශීය ඔරොත්තු දීම සමඟ එක් කරයි."
      },
      {
        "text": "Gubitak biodiverziteta može povećati ranjivost ekosistema.",
        "reading": "ග්උබ්ඉට්අක් බ්ඉඔඩ්ඉව්එර්ස්ඉට්එට්අ ම්ඔෂ්එ ප්ඔව්එච්අට්ඉ ර්අන්ය්ඉව්ඔස්ට් එක්ඔස්ඉස්ට්එම්අ.",
        "meaning": "ජෛව විවිධත්වය අහිමි වීම පරිසර පද්ධතියේ අවදානම වැඩි කළ හැකිය."
      },
      {
        "text": "Emisije treba meriti u odnosu na jasno utvrđenu početnu vrednost.",
        "reading": "එම්ඉස්ඉය්එ ට්ර්එබ්අ ම්එර්ඉට්ඉ උ ඔඩ්න්ඔස්උ න්අ ය්අස්න්ඔ උට්ව්ර්ජ්එන්උ ප්ඔච්එට්න්උ ව්ර්එඩ්න්ඔස්ට්.",
        "meaning": "විමෝචන පැහැදිලි මූලික මට්ටමකට සාපේක්ෂව මැනිය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Koje zajednice su najviše izložene riziku?",
        "reading": "ක්ඔය්එ ස්අය්එඩ්න්ඉට්ස්එ ස්උ න්අය්ව්ඉෂ්එ ඉස්ල්ඔෂ්එන්එ ර්ඉස්ඉක්උ?",
        "meaning": "මෙම මාතෘකාව පිළිබඳ ප්‍රශ්නයක්."
      },
      {
        "text": "Posebno su ugrožena područja na maloj nadmorskoj visini.",
        "reading": "ප්ඔස්එබ්න්ඔ ස්උ උග්ර්ඔෂ්එන්අ ප්ඔඩ්ර්උච්ය්අ න්අ ම්අල්ඔය් න්අඩ්ම්ඔර්ස්ක්ඔය් ව්ඉස්ඉන්ඉ.",
        "meaning": "එය හොඳින් සලකා බැලිය යුතු කරුණකි."
      },
      {
        "text": "Može li program obuhvatiti i prilagođavanje i ublažavanje?",
        "reading": "ම්ඔෂ්එ ල්ඉ ප්ර්ඔග්ර්අම් ඔබ්උහ්ව්අට්ඉට්ඉ ඉ ප්ර්ඉල්අග්ඔජ්අව්අන්ය්එ ඉ උබ්ල්අෂ්අව්අන්ය්එ?",
        "meaning": "තවත් විකල්පයක් සලකා බැලිය හැකිද?"
      },
      {
        "text": "Može, ali ciljevi moraju imati merljive pokazatelje.",
        "reading": "ම්ඔෂ්එ, අල්ඉ ට්ස්ඉල්ය්එව්ඉ ම්ඔර්අය්උ ඉම්අට්ඉ ම්එර්ල්ය්ඉව්එ ප්ඔක්අස්අට්එල්ය්එ.",
        "meaning": "ඔව්, සාක්ෂි මත තීරණය කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite najtačnije tumačenje.",
      "audio": "Prilagođavanje smanjuje posledice promena koje se ne mogu izbeći. Politika povezuje ublažavanje posledica sa lokalnom otpornošću. Gubitak biodiverziteta može povećati ranjivost ekosistema. Emisije treba meriti u odnosu na jasno utvrđenu početnu vrednost.",
      "reading": "ප්ර්ඉල්අග්ඔජ්අව්අන්ය්එ ස්ම්අන්ය්උය්එ ප්ඔස්ල්එඩ්ඉට්ස්එ ප්ර්ඔම්එන්අ ක්ඔය්එ ස්එ න්එ ම්ඔග්උ ඉස්බ්එච්ඉ. ප්ඔල්ඉට්ඉක්අ ප්ඔව්එස්උය්එ උබ්ල්අෂ්අව්අන්ය්එ ප්ඔස්ල්එඩ්ඉට්ස්අ ස්අ ල්ඔක්අල්න්ඔම් ඔට්ප්ඔර්න්ඔෂ්ච්උ. ග්උබ්ඉට්අක් බ්ඉඔඩ්ඉව්එර්ස්ඉට්එට්අ ම්ඔෂ්එ ප්ඔව්එච්අට්ඉ ර්අන්ය්ඉව්ඔස්ට් එක්ඔස්ඉස්ට්එම්අ. එම්ඉස්ඉය්එ ට්ර්එබ්අ ම්එර්ඉට්ඉ උ ඔඩ්න්ඔස්උ න්අ ය්අස්න්ඔ උට්ව්ර්ජ්එන්උ ප්ඔච්එට්න්උ ව්ර්එඩ්න්ඔස්ට්.",
      "options": [
        "Sve tvrdnje su potpuno sigurne.",
        "අනුවර්තනය වැළැක්විය නොහැකි වෙනස්කම්වල බලපෑම අඩු කරයි. ප්‍රතිපත්තිය බලපෑම අවම කිරීම දේශීය ඔරොත්තු දීම සමඟ එක් කරයි.",
        "Nijedno tumačenje nije moguće."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji je ključni izraz ove lekcije?",
        "options": [
          "ublažavanje",
          "prilagođavanje",
          "izloženost"
        ],
        "answer": 1,
        "explanation": "Prvi izraz je ključni pojam ove teme."
      },
      {
        "prompt": "Izaberite izraz koji je takođe važan za temu.",
        "options": [
          "ranjivost",
          "emisije",
          "biodiverzitet"
        ],
        "answer": 2,
        "explanation": "Proverite značenje u rečniku lekcije."
      },
      {
        "prompt": "Šta najviše doprinosi pouzdanom zaključku?",
        "options": [
          "Jasni kriterijumi i proverljivi dokazi",
          "Izostavljanje ograničenja",
          "Preterano uopštavanje"
        ],
        "answer": 0,
        "explanation": "Zaključak treba zasnivati na proverljivim dokazima."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Pretpostavke prikazati kao činjenice",
          "Otvoreno navesti ograničenja",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba jasno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l45",
    "unit": "C1 · Digitalna transformacija i organizacione promene",
    "title": "C1 · 45 · Digitalna transformacija i organizacione promene",
    "objective": "Procenite kako tehnološke promene utiču na organizacione procese i zaposlene.",
    "vocabulary": [
      {
        "word": "transformacija",
        "reading": "ට්ර්අන්ස්ෆ්ඔර්ම්අට්ස්ඉය්අ",
        "meaning": "පරිවර්තනය",
        "example": "Interoperabilnost je ključna pri povezivanju sistema.",
        "translation": "පද්ධති ඒකාබද්ධ කරන විට අන්තර්ක්‍රියා හැකියාව අත්‍යවශ්‍යය."
      },
      {
        "word": "interoperabilnost",
        "reading": "ඉන්ට්එර්ඔප්එර්අබ්ඉල්න්ඔස්ට්",
        "meaning": "පද්ධති අතර අන්තර්ක්‍රියා හැකියාව",
        "example": "Postepeno uvođenje može povećati prihvatanje novog rešenja.",
        "translation": "අදියර අනුව හඳුන්වාදීම භාවිතය වැඩි කළ හැකිය."
      },
      {
        "word": "nasleđeni sistem",
        "reading": "න්අස්ල්එජ්එන්ඉ ස්ඉස්ට්එම්",
        "meaning": "පැරණි පද්ධතිය",
        "example": "Nasleđeni sistem stvara nepotrebna kašnjenja.",
        "translation": "පැරණි පද්ධතිය වළක්වාගත හැකි ප්‍රමාද ඇති කරයි."
      },
      {
        "word": "automatizacija",
        "reading": "අඋට්ඔම්අට්ඉස්අට්ස්ඉය්අ",
        "meaning": "ස්වයංක්‍රීයකරණය",
        "example": "Zamor od promena treba ublažiti jasnom komunikacijom.",
        "translation": "වෙනස්කම් නිසා ඇති වෙහෙසට පැහැදිලි සන්නිවේදනයෙන් පිළියම් යෙදිය යුතුය."
      },
      {
        "word": "usvajanje",
        "reading": "උස්ව්අය්අන්ය්එ",
        "meaning": "භාවිතයට ගැනීම",
        "example": "U izveštaju se pojam „usvajanje“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “භාවිතයට ගැනීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "tok rada",
        "reading": "ට්ඔක් ර්අඩ්අ",
        "meaning": "වැඩ ප්‍රවාහය",
        "example": "Autori koriste izraz „tok rada“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “වැඩ ප්‍රවාහය” යන පදය භාවිත කරති."
      },
      {
        "word": "skalabilnost",
        "reading": "ස්ක්අල්අබ්ඉල්න්ඔස්ට්",
        "meaning": "පුළුල් කළ හැකි බව",
        "example": "Razumevanje pojma „skalabilnost“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “පුළුල් කළ හැකි බව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "zamor od promena",
        "reading": "ස්අම්ඔර් ඔඩ් ප්ර්ඔම්එන්අ",
        "meaning": "වෙනස්කම් නිසා ඇති වෙහෙස",
        "example": "U zaključku se jasno navodi kako se „zamor od promena“ primenjuje.",
        "translation": "නිගමනයේදී “වෙනස්කම් නිසා ඇති වෙහෙස” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U formalnom i stručnom govoru precizno označite uslove, ograničenja i odnos između dokaza i zaključka. Koristite ublažene formulacije kada podaci ne dopuštaju kategoričan sud.",
    "examples": [
      {
        "text": "Interoperabilnost je ključna pri povezivanju sistema.",
        "reading": "ඉන්ට්එර්ඔප්එර්අබ්ඉල්න්ඔස්ට් ය්එ ක්ල්ය්උච්න්අ ප්ර්ඉ ප්ඔව්එස්ඉව්අන්ය්උ ස්ඉස්ට්එම්අ.",
        "meaning": "පද්ධති ඒකාබද්ධ කරන විට අන්තර්ක්‍රියා හැකියාව අත්‍යවශ්‍යය."
      },
      {
        "text": "Postepeno uvođenje može povećati prihvatanje novog rešenja.",
        "reading": "ප්ඔස්ට්එප්එන්ඔ උව්ඔජ්එන්ය්එ ම්ඔෂ්එ ප්ඔව්එච්අට්ඉ ප්ර්ඉහ්ව්අට්අන්ය්එ න්ඔව්ඔග් ර්එෂ්එන්ය්අ.",
        "meaning": "අදියර අනුව හඳුන්වාදීම භාවිතය වැඩි කළ හැකිය."
      },
      {
        "text": "Nasleđeni sistem stvara nepotrebna kašnjenja.",
        "reading": "න්අස්ල්එජ්එන්ඉ ස්ඉස්ට්එම් ස්ට්ව්අර්අ න්එප්ඔට්ර්එබ්න්අ ක්අෂ්න්ය්එන්ය්අ.",
        "meaning": "පැරණි පද්ධතිය වළක්වාගත හැකි ප්‍රමාද ඇති කරයි."
      },
      {
        "text": "Zamor od promena treba ublažiti jasnom komunikacijom.",
        "reading": "ස්අම්ඔර් ඔඩ් ප්ර්ඔම්එන්අ ට්ර්එබ්අ උබ්ල්අෂ්ඉට්ඉ ය්අස්න්ඔම් ක්ඔම්උන්ඉක්අට්ස්ඉය්ඔම්.",
        "meaning": "වෙනස්කම් නිසා ඇති වෙහෙසට පැහැදිලි සන්නිවේදනයෙන් පිළියම් යෙදිය යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Zašto je prihvatanje rešenja sporije od očekivanog?",
        "reading": "ස්අෂ්ට්ඔ ය්එ ප්ර්ඉහ්ව්අට්අන්ය්එ ර්එෂ්එන්ය්අ ස්ප්ඔර්ඉය්එ ඔඩ් ඔච්එක්ඉව්අන්ඔග්?",
        "meaning": "මෙම මාතෘකාව පිළිබඳ ප්‍රශ්නයක්."
      },
      {
        "text": "Tok rada nije bio dovoljno jasno objašnjen.",
        "reading": "ට්ඔක් ර්අඩ්අ න්ඉය්එ බ්ඉඔ ඩ්ඔව්ඔල්ය්න්ඔ ය්අස්න්ඔ ඔබ්ය්අෂ්න්ය්එන්.",
        "meaning": "එය හොඳින් සලකා බැලිය යුතු කරුණකි."
      },
      {
        "text": "Da li treba da proširimo pilot-projekat?",
        "reading": "ඩ්අ ල්ඉ ට්ර්එබ්අ ඩ්අ ප්ර්ඔෂ්ඉර්ඉම්ඔ ප්ඉල්ඔට්-ප්ර්ඔය්එක්අට්?",
        "meaning": "තවත් විකල්පයක් සලකා බැලිය හැකිද?"
      },
      {
        "text": "Tek kada tim za podršku bude spreman.",
        "reading": "ට්එක් ක්අඩ්අ ට්ඉම් ස්අ ප්ඔඩ්ර්ෂ්ක්උ බ්උඩ්එ ස්ප්ර්එම්අන්.",
        "meaning": "ඔව්, සාක්ෂි මත තීරණය කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite najtačnije tumačenje.",
      "audio": "Interoperabilnost je ključna pri povezivanju sistema. Postepeno uvođenje može povećati prihvatanje novog rešenja. Nasleđeni sistem stvara nepotrebna kašnjenja. Zamor od promena treba ublažiti jasnom komunikacijom.",
      "reading": "ඉන්ට්එර්ඔප්එර්අබ්ඉල්න්ඔස්ට් ය්එ ක්ල්ය්උච්න්අ ප්ර්ඉ ප්ඔව්එස්ඉව්අන්ය්උ ස්ඉස්ට්එම්අ. ප්ඔස්ට්එප්එන්ඔ උව්ඔජ්එන්ය්එ ම්ඔෂ්එ ප්ඔව්එච්අට්ඉ ප්ර්ඉහ්ව්අට්අන්ය්එ න්ඔව්ඔග් ර්එෂ්එන්ය්අ. න්අස්ල්එජ්එන්ඉ ස්ඉස්ට්එම් ස්ට්ව්අර්අ න්එප්ඔට්ර්එබ්න්අ ක්අෂ්න්ය්එන්ය්අ. ස්අම්ඔර් ඔඩ් ප්ර්ඔම්එන්අ ට්ර්එබ්අ උබ්ල්අෂ්ඉට්ඉ ය්අස්න්ඔම් ක්ඔම්උන්ඉක්අට්ස්ඉය්ඔම්.",
      "options": [
        "Sve tvrdnje su potpuno sigurne.",
        "Nijedno tumačenje nije moguće.",
        "පද්ධති ඒකාබද්ධ කරන විට අන්තර්ක්‍රියා හැකියාව අත්‍යවශ්‍යය. අදියර අනුව හඳුන්වාදීම භාවිතය වැඩි කළ හැකිය."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji je ključni izraz ove lekcije?",
        "options": [
          "interoperabilnost",
          "transformacija",
          "nasleđeni sistem"
        ],
        "answer": 1,
        "explanation": "Prvi izraz je ključni pojam ove teme."
      },
      {
        "prompt": "Izaberite izraz koji je takođe važan za temu.",
        "options": [
          "automatizacija",
          "tok rada",
          "usvajanje"
        ],
        "answer": 2,
        "explanation": "Proverite značenje u rečniku lekcije."
      },
      {
        "prompt": "Šta najviše doprinosi pouzdanom zaključku?",
        "options": [
          "Jasni kriterijumi i proverljivi dokazi",
          "Izostavljanje ograničenja",
          "Preterano uopštavanje"
        ],
        "answer": 0,
        "explanation": "Zaključak treba zasnivati na proverljivim dokazima."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Pretpostavke prikazati kao činjenice",
          "Otvoreno navesti ograničenja",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba jasno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l46",
    "unit": "C1 · Napredne istraživačke metode i uzročno zaključivanje",
    "title": "C1 · 46 · Napredne istraživačke metode i uzročno zaključivanje",
    "objective": "Razlikujte korelaciju i uzročnost i navedite ograničenja istraživačkih zaključaka.",
    "vocabulary": [
      {
        "word": "uzročnost",
        "reading": "උස්ර්ඔච්න්ඔස්ට්",
        "meaning": "හේතුකාරකත්වය",
        "example": "Korelacija sama po sebi ne dokazuje uzročnost.",
        "translation": "සහසම්බන්ධතාව පමණක් හේතුකාරකත්වය තහවුරු නොකරයි."
      },
      {
        "word": "korelacija",
        "reading": "ක්ඔර්එල්අට්ස්ඉය්අ",
        "meaning": "සහසම්බන්ධතාව",
        "example": "Ometajući faktor može objasniti uočenu povezanost.",
        "translation": "ව්‍යාකූලකාරක සාධකයක් නිරීක්ෂිත සම්බන්ධතාවය පැහැදිලි කළ හැකිය."
      },
      {
        "word": "ometajući faktor",
        "reading": "ඔම්එට්අය්උච්ඉ ෆ්අක්ට්ඔර්",
        "meaning": "ව්‍යාකූලකාරක සාධකය",
        "example": "Longitudinalni podaci mogu pokazati promene tokom vremena.",
        "translation": "කාලානුක්‍රමික දත්ත කාලයත් සමඟ වෙනස්කම් පෙන්විය හැකිය."
      },
      {
        "word": "pristrasnost uzorka",
        "reading": "ප්ර්ඉස්ට්ර්අස්න්ඔස්ට් උස්ඔර්ක්අ",
        "meaning": "නියැදි පක්ෂපාතීත්වය",
        "example": "Nalaze treba nezavisno ponoviti i proveriti.",
        "translation": "සොයාගැනීම් ස්වාධීනව නැවත පරීක්ෂා කළ යුතුය."
      },
      {
        "word": "longitudinalan",
        "reading": "ල්ඔන්ග්ඉට්උඩ්ඉන්අල්අන්",
        "meaning": "කාලය පුරා අනුගමනය කරන",
        "example": "U izveštaju se pojam „longitudinalan“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “කාලය පුරා අනුගමනය කරන” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "ponavljanje istraživanja",
        "reading": "ප්ඔන්අව්ල්ය්අන්ය්එ ඉස්ට්ර්අෂ්ඉව්අන්ය්අ",
        "meaning": "ප්‍රතිනිර්මාණය",
        "example": "Autori koriste izraz „ponavljanje istraživanja“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “ප්‍රතිනිර්මාණය” යන පදය භාවිත කරති."
      },
      {
        "word": "zaključivanje",
        "reading": "ස්අක්ල්ය්උච්ඉව්අන්ය්එ",
        "meaning": "නිගමනයකට පැමිණීම",
        "example": "Razumevanje pojma „zaključivanje“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “නිගමනයකට පැමිණීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "robustnost",
        "reading": "ර්ඔබ්උස්ට්න්ඔස්ට්",
        "meaning": "ශක්තිමත් බව",
        "example": "U zaključku se jasno navodi kako se „robustnost“ primenjuje.",
        "translation": "නිගමනයේදී “ශක්තිමත් බව” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U formalnom i stručnom govoru precizno označite uslove, ograničenja i odnos između dokaza i zaključka. Koristite ublažene formulacije kada podaci ne dopuštaju kategoričan sud.",
    "examples": [
      {
        "text": "Korelacija sama po sebi ne dokazuje uzročnost.",
        "reading": "ක්ඔර්එල්අට්ස්ඉය්අ ස්අම්අ ප්ඔ ස්එබ්ඉ න්එ ඩ්ඔක්අස්උය්එ උස්ර්ඔච්න්ඔස්ට්.",
        "meaning": "සහසම්බන්ධතාව පමණක් හේතුකාරකත්වය තහවුරු නොකරයි."
      },
      {
        "text": "Ometajući faktor može objasniti uočenu povezanost.",
        "reading": "ඔම්එට්අය්උච්ඉ ෆ්අක්ට්ඔර් ම්ඔෂ්එ ඔබ්ය්අස්න්ඉට්ඉ උඔච්එන්උ ප්ඔව්එස්අන්ඔස්ට්.",
        "meaning": "ව්‍යාකූලකාරක සාධකයක් නිරීක්ෂිත සම්බන්ධතාවය පැහැදිලි කළ හැකිය."
      },
      {
        "text": "Longitudinalni podaci mogu pokazati promene tokom vremena.",
        "reading": "ල්ඔන්ග්ඉට්උඩ්ඉන්අල්න්ඉ ප්ඔඩ්අට්ස්ඉ ම්ඔග්උ ප්ඔක්අස්අට්ඉ ප්ර්ඔම්එන්එ ට්ඔක්ඔම් ව්ර්එම්එන්අ.",
        "meaning": "කාලානුක්‍රමික දත්ත කාලයත් සමඟ වෙනස්කම් පෙන්විය හැකිය."
      },
      {
        "text": "Nalaze treba nezavisno ponoviti i proveriti.",
        "reading": "න්අල්අස්එ ට්ර්එබ්අ න්එස්අව්ඉස්න්ඔ ප්ඔන්ඔව්ඉට්ඉ ඉ ප්ර්ඔව්එර්ඉට්ඉ.",
        "meaning": "සොයාගැනීම් ස්වාධීනව නැවත පරීක්ෂා කළ යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Možemo li tvrditi da je intervencija izazvala promenu?",
        "reading": "ම්ඔෂ්එම්ඔ ල්ඉ ට්ව්ර්ඩ්ඉට්ඉ ඩ්අ ය්එ ඉන්ට්එර්ව්එන්ට්ස්ඉය්අ ඉස්අස්ව්අල්අ ප්ර්ඔම්එන්උ?",
        "meaning": "මෙම මාතෘකාව පිළිබඳ ප්‍රශ්නයක්."
      },
      {
        "text": "Ne, dok ne isključimo druga moguća objašnjenja.",
        "reading": "න්එ, ඩ්ඔක් න්එ ඉස්ක්ල්ය්උච්ඉම්ඔ ඩ්ර්උග්අ ම්ඔග්උච්අ ඔබ්ය්අෂ්න්ය්එන්ය්අ.",
        "meaning": "එය හොඳින් සලකා බැලිය යුතු කරුණකි."
      },
      {
        "text": "Koji bi dodatni dokazi ojačali taj zaključak?",
        "reading": "ක්ඔය්ඉ බ්ඉ ඩ්ඔඩ්අට්න්ඉ ඩ්ඔක්අස්ඉ ඔය්අච්අල්ඉ ට්අය් ස්අක්ල්ය්උච්අක්?",
        "meaning": "තවත් විකල්පයක් සලකා බැලිය හැකිද?"
      },
      {
        "text": "Ponovljeno istraživanje sa odgovarajućom kontrolnom grupom.",
        "reading": "ප්ඔන්ඔව්ල්ය්එන්ඔ ඉස්ට්ර්අෂ්ඉව්අන්ය්එ ස්අ ඔඩ්ග්ඔව්අර්අය්උච්ඔම් ක්ඔන්ට්ර්ඔල්න්ඔම් ග්ර්උප්ඔම්.",
        "meaning": "ඔව්, සාක්ෂි මත තීරණය කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite najtačnije tumačenje.",
      "audio": "Korelacija sama po sebi ne dokazuje uzročnost. Ometajući faktor može objasniti uočenu povezanost. Longitudinalni podaci mogu pokazati promene tokom vremena. Nalaze treba nezavisno ponoviti i proveriti.",
      "reading": "ක්ඔර්එල්අට්ස්ඉය්අ ස්අම්අ ප්ඔ ස්එබ්ඉ න්එ ඩ්ඔක්අස්උය්එ උස්ර්ඔච්න්ඔස්ට්. ඔම්එට්අය්උච්ඉ ෆ්අක්ට්ඔර් ම්ඔෂ්එ ඔබ්ය්අස්න්ඉට්ඉ උඔච්එන්උ ප්ඔව්එස්අන්ඔස්ට්. ල්ඔන්ග්ඉට්උඩ්ඉන්අල්න්ඉ ප්ඔඩ්අට්ස්ඉ ම්ඔග්උ ප්ඔක්අස්අට්ඉ ප්ර්ඔම්එන්එ ට්ඔක්ඔම් ව්ර්එම්එන්අ. න්අල්අස්එ ට්ර්එබ්අ න්එස්අව්ඉස්න්ඔ ප්ඔන්ඔව්ඉට්ඉ ඉ ප්ර්ඔව්එර්ඉට්ඉ.",
      "options": [
        "සහසම්බන්ධතාව පමණක් හේතුකාරකත්වය තහවුරු නොකරයි. ව්‍යාකූලකාරක සාධකයක් නිරීක්ෂිත සම්බන්ධතාවය පැහැදිලි කළ හැකිය.",
        "Sve tvrdnje su potpuno sigurne.",
        "Nijedno tumačenje nije moguće."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji je ključni izraz ove lekcije?",
        "options": [
          "korelacija",
          "uzročnost",
          "ometajući faktor"
        ],
        "answer": 1,
        "explanation": "Prvi izraz je ključni pojam ove teme."
      },
      {
        "prompt": "Izaberite izraz koji je takođe važan za temu.",
        "options": [
          "pristrasnost uzorka",
          "ponavljanje istraživanja",
          "longitudinalan"
        ],
        "answer": 2,
        "explanation": "Proverite značenje u rečniku lekcije."
      },
      {
        "prompt": "Šta najviše doprinosi pouzdanom zaključku?",
        "options": [
          "Jasni kriterijumi i proverljivi dokazi",
          "Izostavljanje ograničenja",
          "Preterano uopštavanje"
        ],
        "answer": 0,
        "explanation": "Zaključak treba zasnivati na proverljivim dokazima."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Pretpostavke prikazati kao činjenice",
          "Otvoreno navesti ograničenja",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba jasno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l47",
    "unit": "C1 · Književna kritika i višeznačnost tumačenja",
    "title": "C1 · 47 · Književna kritika i višeznačnost tumačenja",
    "objective": "Analizirajte glas, simbole i višestrukost značenja književnog dela uz potkrepljujuće dokaze.",
    "vocabulary": [
      {
        "word": "dvosmislenost",
        "reading": "ඩ්ව්ඔස්ම්ඉස්ල්එන්ඔස්ට්",
        "meaning": "අර්ථ අපැහැදිලි බව",
        "example": "Nepouzdan pripovedač otežava čitaocu donošenje suda.",
        "translation": "විශ්වාස කළ නොහැකි කථකයා පාඨකයාගේ විනිශ්චය සංකීර්ණ කරයි."
      },
      {
        "word": "pripovedač",
        "reading": "ප්ර්ඉප්ඔව්එඩ්අච්",
        "meaning": "කථකයා",
        "example": "Motiv koji se ponavlja povezuje naizgled odvojene epizode.",
        "translation": "නැවත මතුවන රූපකය වෙන වෙනම සිදුවීම් සම්බන්ධ කරයි."
      },
      {
        "word": "motiv",
        "reading": "ම්ඔට්ඉව්",
        "meaning": "නැවත නැවත මතුවන රූපකය",
        "example": "Ironija stvara napetost između izgleda i namere.",
        "translation": "උපහාසය පෙනුම සහ අරමුණ අතර ආතතියක් ඇති කරයි."
      },
      {
        "word": "podtekst",
        "reading": "ප්ඔඩ්ට්එක්ස්ට්",
        "meaning": "යටිපෙළ අර්ථය",
        "example": "Moguće je više uverljivih tumačenja.",
        "translation": "අර්ථකථන කිහිපයක්ම පිළිගත හැකිව පවතී."
      },
      {
        "word": "aluzija",
        "reading": "අල්උස්ඉය්අ",
        "meaning": "සංස්කෘතික/සාහිත්‍ය සඳහන",
        "example": "U izveštaju se pojam „aluzija“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “සංස්කෘතික/සාහිත්‍ය සඳහන” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "ironija",
        "reading": "ඉර්ඔන්ඉය්අ",
        "meaning": "උපහාසය",
        "example": "Autori koriste izraz „ironija“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “උපහාසය” යන පදය භාවිත කරති."
      },
      {
        "word": "perspektiva",
        "reading": "ප්එර්ස්ප්එක්ට්ඉව්අ",
        "meaning": "දෘෂ්ටිකෝණය",
        "example": "Razumevanje pojma „perspektiva“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “දෘෂ්ටිකෝණය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "tumačenje",
        "reading": "ට්උම්අච්එන්ය්එ",
        "meaning": "අර්ථකථනය",
        "example": "U zaključku se jasno navodi kako se „tumačenje“ primenjuje.",
        "translation": "නිගමනයේදී “අර්ථකථනය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U formalnom i stručnom govoru precizno označite uslove, ograničenja i odnos između dokaza i zaključka. Koristite ublažene formulacije kada podaci ne dopuštaju kategoričan sud.",
    "examples": [
      {
        "text": "Nepouzdan pripovedač otežava čitaocu donošenje suda.",
        "reading": "න්එප්ඔඋස්ඩ්අන් ප්ර්ඉප්ඔව්එඩ්අච් ඔට්එෂ්අව්අ ච්ඉට්අඔට්ස්උ ඩ්ඔන්ඔෂ්එන්ය්එ ස්උඩ්අ.",
        "meaning": "විශ්වාස කළ නොහැකි කථකයා පාඨකයාගේ විනිශ්චය සංකීර්ණ කරයි."
      },
      {
        "text": "Motiv koji se ponavlja povezuje naizgled odvojene epizode.",
        "reading": "ම්ඔට්ඉව් ක්ඔය්ඉ ස්එ ප්ඔන්අව්ල්ය්අ ප්ඔව්එස්උය්එ න්අඉස්ග්ල්එඩ් ඔඩ්ව්ඔය්එන්එ එප්ඉස්ඔඩ්එ.",
        "meaning": "නැවත මතුවන රූපකය වෙන වෙනම සිදුවීම් සම්බන්ධ කරයි."
      },
      {
        "text": "Ironija stvara napetost između izgleda i namere.",
        "reading": "ඉර්ඔන්ඉය්අ ස්ට්ව්අර්අ න්අප්එට්ඔස්ට් ඉස්ම්එජ්උ ඉස්ග්ල්එඩ්අ ඉ න්අම්එර්එ.",
        "meaning": "උපහාසය පෙනුම සහ අරමුණ අතර ආතතියක් ඇති කරයි."
      },
      {
        "text": "Moguće je više uverljivih tumačenja.",
        "reading": "ම්ඔග්උච්එ ය්එ ව්ඉෂ්එ උව්එර්ල්ය්ඉව්ඉහ් ට්උම්අච්එන්ය්අ.",
        "meaning": "අර්ථකථන කිහිපයක්ම පිළිගත හැකිව පවතී."
      }
    ],
    "dialogue": [
      {
        "text": "Da li pripovedač zna celu istinu?",
        "reading": "ඩ්අ ල්ඉ ප්ර්ඉප්ඔව්එඩ්අච් ස්න්අ ට්ස්එල්උ ඉස්ට්ඉන්උ?",
        "meaning": "මෙම මාතෘකාව පිළිබඳ ප්‍රශ්නයක්."
      },
      {
        "text": "Tekst pruža razloge da u to posumnjamo.",
        "reading": "ට්එක්ස්ට් ප්ර්උෂ්අ ර්අස්ල්ඔග්එ ඩ්අ උ ට්ඔ ප්ඔස්උම්න්ය්අම්ඔ.",
        "meaning": "එය හොඳින් සලකා බැලිය යුතු කරුණකි."
      },
      {
        "text": "Može li motiv da nagovesti dodatno značenje?",
        "reading": "ම්ඔෂ්එ ල්ඉ ම්ඔට්ඉව් ඩ්අ න්අග්ඔව්එස්ට්ඉ ඩ්ඔඩ්අට්න්ඔ ස්න්අච්එන්ය්එ?",
        "meaning": "තවත් විකල්පයක් සලකා බැලිය හැකිද?"
      },
      {
        "text": "Može, naročito kada se ponovo pojavi na kraju.",
        "reading": "ම්ඔෂ්එ, න්අර්ඔච්ඉට්ඔ ක්අඩ්අ ස්එ ප්ඔන්ඔව්ඔ ප්ඔය්අව්ඉ න්අ ක්ර්අය්උ.",
        "meaning": "ඔව්, සාක්ෂි මත තීරණය කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite najtačnije tumačenje.",
      "audio": "Nepouzdan pripovedač otežava čitaocu donošenje suda. Motiv koji se ponavlja povezuje naizgled odvojene epizode. Ironija stvara napetost između izgleda i namere. Moguće je više uverljivih tumačenja.",
      "reading": "න්එප්ඔඋස්ඩ්අන් ප්ර්ඉප්ඔව්එඩ්අච් ඔට්එෂ්අව්අ ච්ඉට්අඔට්ස්උ ඩ්ඔන්ඔෂ්එන්ය්එ ස්උඩ්අ. ම්ඔට්ඉව් ක්ඔය්ඉ ස්එ ප්ඔන්අව්ල්ය්අ ප්ඔව්එස්උය්එ න්අඉස්ග්ල්එඩ් ඔඩ්ව්ඔය්එන්එ එප්ඉස්ඔඩ්එ. ඉර්ඔන්ඉය්අ ස්ට්ව්අර්අ න්අප්එට්ඔස්ට් ඉස්ම්එජ්උ ඉස්ග්ල්එඩ්අ ඉ න්අම්එර්එ. ම්ඔග්උච්එ ය්එ ව්ඉෂ්එ උව්එර්ල්ය්ඉව්ඉහ් ට්උම්අච්එන්ය්අ.",
      "options": [
        "Sve tvrdnje su potpuno sigurne.",
        "විශ්වාස කළ නොහැකි කථකයා පාඨකයාගේ විනිශ්චය සංකීර්ණ කරයි. නැවත මතුවන රූපකය වෙන වෙනම සිදුවීම් සම්බන්ධ කරයි.",
        "Nijedno tumačenje nije moguće."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji je ključni izraz ove lekcije?",
        "options": [
          "pripovedač",
          "dvosmislenost",
          "motiv"
        ],
        "answer": 1,
        "explanation": "Prvi izraz je ključni pojam ove teme."
      },
      {
        "prompt": "Izaberite izraz koji je takođe važan za temu.",
        "options": [
          "podtekst",
          "ironija",
          "aluzija"
        ],
        "answer": 2,
        "explanation": "Proverite značenje u rečniku lekcije."
      },
      {
        "prompt": "Šta najviše doprinosi pouzdanom zaključku?",
        "options": [
          "Jasni kriterijumi i proverljivi dokazi",
          "Izostavljanje ograničenja",
          "Preterano uopštavanje"
        ],
        "answer": 0,
        "explanation": "Zaključak treba zasnivati na proverljivim dokazima."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Pretpostavke prikazati kao činjenice",
          "Otvoreno navesti ograničenja",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba jasno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l48",
    "unit": "C1 · Javna komunikacija i krizno informisanje",
    "title": "C1 · 48 · Javna komunikacija i krizno informisanje",
    "objective": "U kriznoj situaciji oblikujte tačnu, obzirnu i pravovremenu poruku.",
    "vocabulary": [
      {
        "word": "transparentnost",
        "reading": "ට්ර්අන්ස්ප්අර්එන්ට්න්ඔස්ට්",
        "meaning": "විනිවිදභාවය",
        "example": "Pravovremeno pojašnjenje može sprečiti širenje glasina.",
        "translation": "කාලෝචිත පැහැදිලි කිරීම කටකතා පැතිරීම වළක්වයි."
      },
      {
        "word": "uveravanje",
        "reading": "උව්එර්අව්අන්ය්එ",
        "meaning": "සැනසිලිදායක සහතිකය",
        "example": "Portparol treba da razlikuje činjenice od procena.",
        "translation": "ප්‍රකාශකයා කරුණු සහ ඇස්තමේන්තු වෙන් කළ යුතුය."
      },
      {
        "word": "dezinformacije",
        "reading": "ඩ්එස්ඉන්ෆ්ඔර්ම්අට්ස්ඉය්එ",
        "meaning": "වැරදි තොරතුරු",
        "example": "Transparentnost jača poverenje javnosti.",
        "translation": "විනිවිදභාවය මහජන විශ්වසනීයත්වය ශක්තිමත් කරයි."
      },
      {
        "word": "portparol",
        "reading": "ප්ඔර්ට්ප්අර්ඔල්",
        "meaning": "ප්‍රකාශකයා",
        "example": "Poruka mora priznati i ono što još nije poznato.",
        "translation": "තවමත් නොදන්නා දේ පණිවිඩය පිළිගත යුතුය."
      },
      {
        "word": "pravovremenost",
        "reading": "ප්ර්අව්ඔව්ර්එම්එන්ඔස්ට්",
        "meaning": "කාලෝචිත බව",
        "example": "U izveštaju se pojam „pravovremenost“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “කාලෝචිත බව” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "pojašnjenje",
        "reading": "ප්ඔය්අෂ්න්ය්එන්ය්එ",
        "meaning": "පැහැදිලි කිරීම",
        "example": "Autori koriste izraz „pojašnjenje“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “පැහැදිලි කිරීම” යන පදය භාවිත කරති."
      },
      {
        "word": "kredibilitet",
        "reading": "ක්ර්එඩ්ඉබ්ඉල්ඉට්එට්",
        "meaning": "විශ්වසනීයත්වය",
        "example": "Razumevanje pojma „kredibilitet“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “විශ්වසනීයත්වය” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "zainteresovana strana",
        "reading": "ස්අඉන්ට්එර්එස්ඔව්අන්අ ස්ට්ර්අන්අ",
        "meaning": "අදාළ පාර්ශ්වය",
        "example": "U zaključku se jasno navodi kako se „zainteresovana strana“ primenjuje.",
        "translation": "නිගමනයේදී “අදාළ පාර්ශ්වය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U formalnom i stručnom govoru precizno označite uslove, ograničenja i odnos između dokaza i zaključka. Koristite ublažene formulacije kada podaci ne dopuštaju kategoričan sud.",
    "examples": [
      {
        "text": "Pravovremeno pojašnjenje može sprečiti širenje glasina.",
        "reading": "ප්ර්අව්ඔව්ර්එම්එන්ඔ ප්ඔය්අෂ්න්ය්එන්ය්එ ම්ඔෂ්එ ස්ප්ර්එච්ඉට්ඉ ෂ්ඉර්එන්ය්එ ග්ල්අස්ඉන්අ.",
        "meaning": "කාලෝචිත පැහැදිලි කිරීම කටකතා පැතිරීම වළක්වයි."
      },
      {
        "text": "Portparol treba da razlikuje činjenice od procena.",
        "reading": "ප්ඔර්ට්ප්අර්ඔල් ට්ර්එබ්අ ඩ්අ ර්අස්ල්ඉක්උය්එ ච්ඉන්ය්එන්ඉට්ස්එ ඔඩ් ප්ර්ඔට්ස්එන්අ.",
        "meaning": "ප්‍රකාශකයා කරුණු සහ ඇස්තමේන්තු වෙන් කළ යුතුය."
      },
      {
        "text": "Transparentnost jača poverenje javnosti.",
        "reading": "ට්ර්අන්ස්ප්අර්එන්ට්න්ඔස්ට් ය්අච්අ ප්ඔව්එර්එන්ය්එ ය්අව්න්ඔස්ට්ඉ.",
        "meaning": "විනිවිදභාවය මහජන විශ්වසනීයත්වය ශක්තිමත් කරයි."
      },
      {
        "text": "Poruka mora priznati i ono što još nije poznato.",
        "reading": "ප්ඔර්උක්අ ම්ඔර්අ ප්ර්ඉස්න්අට්ඉ ඉ ඔන්ඔ ෂ්ට්ඔ ය්ඔෂ් න්ඉය්එ ප්ඔස්න්අට්ඔ.",
        "meaning": "තවමත් නොදන්නා දේ පණිවිඩය පිළිගත යුතුය."
      }
    ],
    "dialogue": [
      {
        "text": "Kada će biti objavljeno sledeće obaveštenje?",
        "reading": "ක්අඩ්අ ච්එ බ්ඉට්ඉ ඔබ්ය්අව්ල්ය්එන්ඔ ස්ල්එඩ්එච්එ ඔබ්අව්එෂ්ට්එන්ය්එ?",
        "meaning": "මෙම මාතෘකාව පිළිබඳ ප්‍රශ්නයක්."
      },
      {
        "text": "Čim budu dostupni provereni podaci.",
        "reading": "ච්ඉම් බ්උඩ්උ ඩ්ඔස්ට්උප්න්ඉ ප්ර්ඔව්එර්එන්ඉ ප්ඔඩ්අට්ස්ඉ.",
        "meaning": "එය හොඳින් සලකා බැලිය යුතු කරුණකි."
      },
      {
        "text": "Da li treba da komentarišemo tvrdnju koja kruži?",
        "reading": "ඩ්අ ල්ඉ ට්ර්එබ්අ ඩ්අ ක්ඔම්එන්ට්අර්ඉෂ්එම්ඔ ට්ව්ර්ඩ්න්ය්උ ක්ඔය්අ ක්ර්උෂ්ඉ?",
        "meaning": "තවත් විකල්පයක් සලකා බැලිය හැකිද?"
      },
      {
        "text": "Treba da je ispravimo bez ponavljanja nepotvrđenih detalja.",
        "reading": "ට්ර්එබ්අ ඩ්අ ය්එ ඉස්ප්ර්අව්ඉම්ඔ බ්එස් ප්ඔන්අව්ල්ය්අන්ය්අ න්එප්ඔට්ව්ර්ජ්එන්ඉහ් ඩ්එට්අල්ය්අ.",
        "meaning": "ඔව්, සාක්ෂි මත තීරණය කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite najtačnije tumačenje.",
      "audio": "Pravovremeno pojašnjenje može sprečiti širenje glasina. Portparol treba da razlikuje činjenice od procena. Transparentnost jača poverenje javnosti. Poruka mora priznati i ono što još nije poznato.",
      "reading": "ප්ර්අව්ඔව්ර්එම්එන්ඔ ප්ඔය්අෂ්න්ය්එන්ය්එ ම්ඔෂ්එ ස්ප්ර්එච්ඉට්ඉ ෂ්ඉර්එන්ය්එ ග්ල්අස්ඉන්අ. ප්ඔර්ට්ප්අර්ඔල් ට්ර්එබ්අ ඩ්අ ර්අස්ල්ඉක්උය්එ ච්ඉන්ය්එන්ඉට්ස්එ ඔඩ් ප්ර්ඔට්ස්එන්අ. ට්ර්අන්ස්ප්අර්එන්ට්න්ඔස්ට් ය්අච්අ ප්ඔව්එර්එන්ය්එ ය්අව්න්ඔස්ට්ඉ. ප්ඔර්උක්අ ම්ඔර්අ ප්ර්ඉස්න්අට්ඉ ඉ ඔන්ඔ ෂ්ට්ඔ ය්ඔෂ් න්ඉය්එ ප්ඔස්න්අට්ඔ.",
      "options": [
        "Sve tvrdnje su potpuno sigurne.",
        "Nijedno tumačenje nije moguće.",
        "කාලෝචිත පැහැදිලි කිරීම කටකතා පැතිරීම වළක්වයි. ප්‍රකාශකයා කරුණු සහ ඇස්තමේන්තු වෙන් කළ යුතුය."
      ],
      "answer": 2
    },
    "practice": [
      {
        "prompt": "Koji je ključni izraz ove lekcije?",
        "options": [
          "uveravanje",
          "transparentnost",
          "dezinformacije"
        ],
        "answer": 1,
        "explanation": "Prvi izraz je ključni pojam ove teme."
      },
      {
        "prompt": "Izaberite izraz koji je takođe važan za temu.",
        "options": [
          "portparol",
          "pojašnjenje",
          "pravovremenost"
        ],
        "answer": 2,
        "explanation": "Proverite značenje u rečniku lekcije."
      },
      {
        "prompt": "Šta najviše doprinosi pouzdanom zaključku?",
        "options": [
          "Jasni kriterijumi i proverljivi dokazi",
          "Izostavljanje ograničenja",
          "Preterano uopštavanje"
        ],
        "answer": 0,
        "explanation": "Zaključak treba zasnivati na proverljivim dokazima."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Pretpostavke prikazati kao činjenice",
          "Otvoreno navesti ograničenja",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba jasno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l49",
    "unit": "C1 · Završni integrisani projekat C1: preporuka zasnovana na dokazima",
    "title": "C1 · 49 · Završni integrisani projekat C1: preporuka zasnovana na dokazima",
    "objective": "Analizirajte dokaze, uporedite alternative i iznesite preporuku koja se može sprovesti.",
    "vocabulary": [
      {
        "word": "izvršni sažetak",
        "reading": "ඉස්ව්ර්ෂ්න්ඉ ස්අෂ්එට්අක්",
        "meaning": "විධායක සාරාංශය",
        "example": "Izvršni sažetak prikazuje dokaze i predloženu odluku.",
        "translation": "විධායක සාරාංශය සාක්ෂි සහ තීරණය සාරාංශ කරයි."
      },
      {
        "word": "merilo",
        "reading": "ම්එර්ඉල්ඔ",
        "meaning": "සම්මත සැසඳුම",
        "example": "Svaku opciju treba proceniti prema izvodljivosti.",
        "translation": "සෑම විකල්පයක්ම ක්‍රියාත්මක කළ හැකි බව අනුව ඇගයිය යුතුය."
      },
      {
        "word": "izvodljivost",
        "reading": "ඉස්ව්ඔඩ්ල්ය්ඉව්ඔස්ට්",
        "meaning": "කළ හැකි බව",
        "example": "Preporuka uključuje vremenski plan sprovođenja.",
        "translation": "නිර්දේශයට ක්‍රියාත්මක කිරීමේ කාලසටහනක් ඇතුළත් වේ."
      },
      {
        "word": "implikacija",
        "reading": "ඉම්ප්ල්ඉක්අට්ස්ඉය්අ",
        "meaning": "ප්‍රතිවිපාකය",
        "example": "Praćenje će pokazati da li su očekivane koristi ostvarene.",
        "translation": "අපේක්ෂිත ප්‍රතිලාභ සැබෑ වේද යන්න නිරීක්ෂණයෙන් පෙනේ."
      },
      {
        "word": "sprovođenje",
        "reading": "ස්ප්ර්ඔව්ඔජ්එන්ය්එ",
        "meaning": "ක්‍රියාත්මක කිරීම",
        "example": "U izveštaju se pojam „sprovođenje“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ක්‍රියාත්මක කිරීම” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "praćenje",
        "reading": "ප්ර්අච්එන්ය්එ",
        "meaning": "නිරීක්ෂණය",
        "example": "Autori koriste izraz „praćenje“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “නිරීක්ෂණය” යන පදය භාවිත කරති."
      },
      {
        "word": "kompromis",
        "reading": "ක්ඔම්ප්ර්ඔම්ඉස්",
        "meaning": "හුවමාරු තේරීම",
        "example": "Razumevanje pojma „kompromis“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “හුවමාරු තේරීම” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "preporuka",
        "reading": "ප්ර්එප්ඔර්උක්අ",
        "meaning": "නිර්දේශය",
        "example": "U zaključku se jasno navodi kako se „preporuka“ primenjuje.",
        "translation": "නිගමනයේදී “නිර්දේශය” යෙදෙන ආකාරය පැහැදිලිව සඳහන් කරයි."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "U formalnom i stručnom govoru precizno označite uslove, ograničenja i odnos između dokaza i zaključka. Koristite ublažene formulacije kada podaci ne dopuštaju kategoričan sud.",
    "examples": [
      {
        "text": "Izvršni sažetak prikazuje dokaze i predloženu odluku.",
        "reading": "ඉස්ව්ර්ෂ්න්ඉ ස්අෂ්එට්අක් ප්ර්ඉක්අස්උය්එ ඩ්ඔක්අස්එ ඉ ප්ර්එඩ්ල්ඔෂ්එන්උ ඔඩ්ල්උක්උ.",
        "meaning": "විධායක සාරාංශය සාක්ෂි සහ තීරණය සාරාංශ කරයි."
      },
      {
        "text": "Svaku opciju treba proceniti prema izvodljivosti.",
        "reading": "ස්ව්අක්උ ඔප්ට්ස්ඉය්උ ට්ර්එබ්අ ප්ර්ඔට්ස්එන්ඉට්ඉ ප්ර්එම්අ ඉස්ව්ඔඩ්ල්ය්ඉව්ඔස්ට්ඉ.",
        "meaning": "සෑම විකල්පයක්ම ක්‍රියාත්මක කළ හැකි බව අනුව ඇගයිය යුතුය."
      },
      {
        "text": "Preporuka uključuje vremenski plan sprovođenja.",
        "reading": "ප්ර්එප්ඔර්උක්අ උක්ල්ය්උච්උය්එ ව්ර්එම්එන්ස්ක්ඉ ප්ල්අන් ස්ප්ර්ඔව්ඔජ්එන්ය්අ.",
        "meaning": "නිර්දේශයට ක්‍රියාත්මක කිරීමේ කාලසටහනක් ඇතුළත් වේ."
      },
      {
        "text": "Praćenje će pokazati da li su očekivane koristi ostvarene.",
        "reading": "ප්ර්අච්එන්ය්එ ච්එ ප්ඔක්අස්අට්ඉ ඩ්අ ල්ඉ ස්උ ඔච්එක්ඉව්අන්එ ක්ඔර්ඉස්ට්ඉ ඔස්ට්ව්අර්එන්එ.",
        "meaning": "අපේක්ෂිත ප්‍රතිලාභ සැබෑ වේද යන්න නිරීක්ෂණයෙන් පෙනේ."
      }
    ],
    "dialogue": [
      {
        "text": "Koji su najjači dokazi u prilog ovoj opciji?",
        "reading": "ක්ඔය්ඉ ස්උ න්අය්ය්අච්ඉ ඩ්ඔක්අස්ඉ උ ප්ර්ඉල්ඔග් ඔව්ඔය් ඔප්ට්ස්ඉය්ඉ?",
        "meaning": "මෙම මාතෘකාව පිළිබඳ ප්‍රශ්නයක්."
      },
      {
        "text": "Uporedni rezultati i nezavisna procena.",
        "reading": "උප්ඔර්එඩ්න්ඉ ර්එස්උල්ට්අට්ඉ ඉ න්එස්අව්ඉස්න්අ ප්ර්ඔට්ස්එන්අ.",
        "meaning": "එය හොඳින් සලකා බැලිය යුතු කරුණකි."
      },
      {
        "text": "Koji su glavni kompromisi?",
        "reading": "ක්ඔය්ඉ ස්උ ග්ල්අව්න්ඉ ක්ඔම්ප්ර්ඔම්ඉස්ඉ?",
        "meaning": "තවත් විකල්පයක් සලකා බැලිය හැකිද?"
      },
      {
        "text": "Veći početni troškovi, ali manji dugoročni rizik.",
        "reading": "ව්එච්ඉ ප්ඔච්එට්න්ඉ ට්ර්ඔෂ්ක්ඔව්ඉ, අල්ඉ ම්අන්ය්ඉ ඩ්උග්ඔර්ඔච්න්ඉ ර්ඉස්ඉක්.",
        "meaning": "ඔව්, සාක්ෂි මත තීරණය කරමු."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite najtačnije tumačenje.",
      "audio": "Izvršni sažetak prikazuje dokaze i predloženu odluku. Svaku opciju treba proceniti prema izvodljivosti. Preporuka uključuje vremenski plan sprovođenja. Praćenje će pokazati da li su očekivane koristi ostvarene.",
      "reading": "ඉස්ව්ර්ෂ්න්ඉ ස්අෂ්එට්අක් ප්ර්ඉක්අස්උය්එ ඩ්ඔක්අස්එ ඉ ප්ර්එඩ්ල්ඔෂ්එන්උ ඔඩ්ල්උක්උ. ස්ව්අක්උ ඔප්ට්ස්ඉය්උ ට්ර්එබ්අ ප්ර්ඔට්ස්එන්ඉට්ඉ ප්ර්එම්අ ඉස්ව්ඔඩ්ල්ය්ඉව්ඔස්ට්ඉ. ප්ර්එප්ඔර්උක්අ උක්ල්ය්උච්උය්එ ව්ර්එම්එන්ස්ක්ඉ ප්ල්අන් ස්ප්ර්ඔව්ඔජ්එන්ය්අ. ප්ර්අච්එන්ය්එ ච්එ ප්ඔක්අස්අට්ඉ ඩ්අ ල්ඉ ස්උ ඔච්එක්ඉව්අන්එ ක්ඔර්ඉස්ට්ඉ ඔස්ට්ව්අර්එන්එ.",
      "options": [
        "විධායක සාරාංශය සාක්ෂි සහ තීරණය සාරාංශ කරයි. සෑම විකල්පයක්ම ක්‍රියාත්මක කළ හැකි බව අනුව ඇගයිය යුතුය.",
        "Sve tvrdnje su potpuno sigurne.",
        "Nijedno tumačenje nije moguće."
      ],
      "answer": 0
    },
    "practice": [
      {
        "prompt": "Koji je ključni izraz ove lekcije?",
        "options": [
          "merilo",
          "izvršni sažetak",
          "izvodljivost"
        ],
        "answer": 1,
        "explanation": "Prvi izraz je ključni pojam ove teme."
      },
      {
        "prompt": "Izaberite izraz koji je takođe važan za temu.",
        "options": [
          "implikacija",
          "praćenje",
          "sprovođenje"
        ],
        "answer": 2,
        "explanation": "Proverite značenje u rečniku lekcije."
      },
      {
        "prompt": "Šta najviše doprinosi pouzdanom zaključku?",
        "options": [
          "Jasni kriterijumi i proverljivi dokazi",
          "Izostavljanje ograničenja",
          "Preterano uopštavanje"
        ],
        "answer": 0,
        "explanation": "Zaključak treba zasnivati na proverljivim dokazima."
      },
      {
        "prompt": "Kako treba predstaviti neizvesnost?",
        "options": [
          "Pretpostavke prikazati kao činjenice",
          "Otvoreno navesti ograničenja",
          "Izostaviti nepoznate podatke"
        ],
        "answer": 1,
        "explanation": "Ograničenja treba jasno navesti."
      }
    ]
  }),
  () => ({
    "id": "sr-c1-l50",
    "unit": "C1 · Profesionalni integritet i etičko rasuđivanje",
    "title": "C1 · 50 · Profesionalni integritet i etičko rasuđivanje",
    "objective": "Obrazložite odluku u složenoj profesionalnoj situaciji uzimajući u obzir etička načela, odgovornost i moguće posledice.",
    "vocabulary": [
      {
        "word": "integritet",
        "reading": "ඉන්ට්එග්ර්ඉට්එට්",
        "meaning": "අඛණ්ඩතාව",
        "example": "Etički principi treba da usmeravaju profesionalne odluke.",
        "translation": "වෘත්තීය තීරණවලට සදාචාරාත්මක මූලධර්ම මඟපෙන්විය යුතුය."
      },
      {
        "word": "načelo",
        "reading": "න්අච්එල්ඔ",
        "meaning": "මූලධර්මය",
        "example": "Integritet podrazumeva doslednost između reči i postupaka.",
        "translation": "අඛණ්ඩතාව යනු වචන සහ ක්‍රියා අතර අනුකූලතාවයි."
      },
      {
        "word": "dilema",
        "reading": "ඩ්ඉල්එම්අ",
        "meaning": "සදාචාරාත්මක උභතෝකෝටිකය",
        "example": "Težak izbor zahteva razmatranje posledica po sve uključene strane.",
        "translation": "අසීරු තේරීමක් සියලු පාර්ශ්වයන්ට ඇති ප්‍රතිවිපාක සලකා බැලීම අවශ්‍ය කරයි."
      },
      {
        "word": "pravičnost",
        "reading": "ප්ර්අව්ඉච්න්ඔස්ට්",
        "meaning": "සාධාරණත්වය",
        "example": "Odgovornost znači da smo spremni da obrazložimo svoju odluku.",
        "translation": "වගවීම යනු අපගේ තීරණය පැහැදිලි කිරීමට සූදානම් වීමයි."
      },
      {
        "word": "posledica",
        "reading": "ප්ඔස්ල්එඩ්ඉට්ස්අ",
        "meaning": "ප්‍රතිවිපාකය",
        "example": "U izveštaju se pojam „posledica“ definiše pre analize rezultata.",
        "translation": "ප්‍රතිඵල විශ්ලේෂණයට පෙර වාර්තාවේ “ප්‍රතිවිපාකය” යන සංකල්පය අර්ථ දක්වයි."
      },
      {
        "word": "odgovornost",
        "reading": "ඔඩ්ග්ඔව්ඔර්න්ඔස්ට්",
        "meaning": "වගවීම",
        "example": "Autori koriste izraz „odgovornost“ kada objašnjavaju ključni argument.",
        "translation": "ප්‍රධාන තර්කය පැහැදිලි කරන විට කතුවරු “වගවීම” යන පදය භාවිත කරති."
      },
      {
        "word": "doslednost",
        "reading": "ඩ්ඔස්ල්එඩ්න්ඔස්ට්",
        "meaning": "අනුකූලතාව",
        "example": "Razumevanje pojma „doslednost“ pomaže u proceni ovog primera.",
        "translation": "මෙම උදාහරණය ඇගයීමට “අනුකූලතාව” සංකල්පය තේරුම් ගැනීම උපකාරී වේ."
      },
      {
        "word": "obrazloženje",
        "reading": "ඔබ්ර්අස්ල්ඔෂ්එන්ය්එ",
        "meaning": "හේතු දැක්වීම",
        "example": "Odluka mora sadržati jasno obrazloženje.",
        "translation": "තීරණයට පැහැදිලි හේතු දැක්වීමක් ඇතුළත් විය යුතුය."
      }
    ],
    "grammarTitle": "Gramatika i stil",
    "grammar": "Pri obrazlaganju etičke odluke koristite uslovne konstrukcije, uzročno-posledične veze i precizne izraze za stepen sigurnosti. Razlikujte lični stav od profesionalne obaveze.",
    "examples": [
      {
        "text": "Etički principi treba da usmeravaju profesionalne odluke.",
        "reading": "එට්ඉච්ක්ඉ ප්ර්ඉන්ට්ස්ඉප්ඉ ට්ර්එබ්අ ඩ්අ උස්ම්එර්අව්අය්උ ප්ර්ඔෆ්එස්ඉඔන්අල්න්එ ඔඩ්ල්උක්එ.",
        "meaning": "වෘත්තීය තීරණවලට සදාචාරාත්මක මූලධර්ම මඟපෙන්විය යුතුය."
      },
      {
        "text": "Integritet podrazumeva doslednost između reči i postupaka.",
        "reading": "ඉන්ට්එග්ර්ඉට්එට් ප්ඔඩ්ර්අස්උම්එව්අ ඩ්ඔස්ල්එඩ්න්ඔස්ට් ඉස්ම්එජ්උ ර්එච්ඉ ඉ ප්ඔස්ට්උප්අක්අ.",
        "meaning": "අඛණ්ඩතාව යනු වචන සහ ක්‍රියා අතර අනුකූලතාවයි."
      },
      {
        "text": "Težak izbor zahteva razmatranje posledica po sve uključene strane.",
        "reading": "ට්එෂ්අක් ඉස්බ්ඔර් ස්අහ්ට්එව්අ ර්අස්ම්අට්ර්අන්ය්එ ප්ඔස්ල්එඩ්ඉට්ස්අ ප්ඔ ස්ව්එ උක්ල්ය්උච්එන්එ ස්ට්ර්අන්එ.",
        "meaning": "අසීරු තේරීමක් සියලු පාර්ශ්වයන්ට ඇති ප්‍රතිවිපාක සලකා බැලීම අවශ්‍ය කරයි."
      },
      {
        "text": "Odgovornost znači da smo spremni da obrazložimo svoju odluku.",
        "reading": "ඔඩ්ග්ඔව්ඔර්න්ඔස්ට් ස්න්අච්ඉ ඩ්අ ස්ම්ඔ ස්ප්ර්එම්න්ඉ ඩ්අ ඔබ්ර්අස්ල්ඔෂ්ඉම්ඔ ස්ව්ඔය්උ ඔඩ්ල්උක්උ.",
        "meaning": "වගවීම යනු අපගේ තීරණය පැහැදිලි කිරීමට සූදානම් වීමයි."
      }
    ],
    "dialogue": [
      {
        "text": "Koji princip treba da bude presudan?",
        "reading": "ක්ඔය්ඉ ප්ර්ඉන්ට්ස්ඉප් ට්ර්එබ්අ ඩ්අ බ්උඩ්එ ප්ර්එස්උඩ්අන්?",
        "meaning": "තීරණාත්මක විය යුතු මූලධර්මය කුමක්ද?"
      },
      {
        "text": "Treba da postupimo pravično i transparentno.",
        "reading": "ට්ර්එබ්අ ඩ්අ ප්ඔස්ට්උප්ඉම්ඔ ප්ර්අව්ඉච්න්ඔ ඉ ට්ර්අන්ස්ප්අර්එන්ට්න්ඔ.",
        "meaning": "අප සාධාරණව සහ විනිවිදභාවයෙන් ක්‍රියා කළ යුතුය."
      },
      {
        "text": "A šta ako se interesi sukobljavaju?",
        "reading": "අ ෂ්ට්අ අක්ඔ ස්එ ඉන්ට්එර්එස්ඉ ස්උක්ඔබ්ල්ය්අව්අය්උ?",
        "meaning": "අවශ්‍යතා එකිනෙකට ගැටුණහොත් කුමක්ද?"
      },
      {
        "text": "Onda moramo jasno obrazložiti odluku i njene posledice.",
        "reading": "ඔන්ඩ්අ ම්ඔර්අම්ඔ ය්අස්න්ඔ ඔබ්ර්අස්ල්ඔෂ්ඉට්ඉ ඔඩ්ල්උක්උ ඉ න්ය්එන්එ ප්ඔස්ල්එඩ්ඉට්ස්එ.",
        "meaning": "එවිට තීරණය සහ එහි ප්‍රතිවිපාක පැහැදිලිව සාධාරණීකරණය කළ යුතුය."
      }
    ],
    "listeningPractice": {
      "prompt": "Poslušajte i izaberite najtačnije tumačenje.",
      "audio": "Etički principi treba da usmeravaju profesionalne odluke. Integritet podrazumeva doslednost između reči i postupaka. Težak izbor zahteva razmatranje posledica po sve uključene strane. Odgovornost znači da smo spremni da obrazložimo svoju odluku.",
      "reading": "එට්ඉච්ක්ඉ ප්ර්ඉන්ට්ස්ඉප්ඉ ට්ර්එබ්අ ඩ්අ උස්ම්එර්අව්අය්උ ප්ර්ඔෆ්එස්ඉඔන්අල්න්එ ඔඩ්ල්උක්එ. ඉන්ට්එග්ර්ඉට්එට් ප්ඔඩ්ර්අස්උම්එව්අ ඩ්ඔස්ල්එඩ්න්ඔස්ට් ඉස්ම්එජ්උ ර්එච්ඉ ඉ ප්ඔස්ට්උප්අක්අ. ට්එෂ්අක් ඉස්බ්ඔර් ස්අහ්ට්එව්අ ර්අස්ම්අට්ර්අන්ය්එ ප්ඔස්ල්එඩ්ඉට්ස්අ ප්ඔ ස්ව්එ උක්ල්ය්උච්එන්එ ස්ට්ර්අන්එ. ඔඩ්ග්ඔව්ඔර්න්ඔස්ට් ස්න්අච්ඉ ඩ්අ ස්ම්ඔ ස්ප්ර්එම්න්ඉ ඩ්අ ඔබ්ර්අස්ල්ඔෂ්ඉම්ඔ ස්ව්ඔය්උ ඔඩ්ල්උක්උ.",
      "options": [
        "Svaka odluka je jednostavna.",
        "වෘත්තීය තීරණවලට සදාචාරාත්මක මූලධර්ම මඟපෙන්විය යුතුය. වගවීම යනු අපගේ තීරණය පැහැදිලි කිරීමට සූදානම් වීමයි.",
        "Nema potrebe za obrazloženjem."
      ],
      "answer": 1
    },
    "practice": [
      {
        "prompt": "Koji pojam označava doslednost između reči i postupaka?",
        "options": [
          "dilema",
          "integritet",
          "posledica"
        ],
        "answer": 1,
        "explanation": "Integritet podrazumeva doslednost."
      },
      {
        "prompt": "Koji izraz označava težak izbor između mogućnosti?",
        "options": [
          "načelo",
          "doslednost",
          "dilema"
        ],
        "answer": 2,
        "explanation": "Dilema je složen izbor."
      },
      {
        "prompt": "Šta treba uzeti u obzir pri etičkoj odluci?",
        "options": [
          "Posledice po sve uključene strane",
          "Samo ličnu korist",
          "Nepotvrđene pretpostavke"
        ],
        "answer": 0,
        "explanation": "Razmotrite posledice po sve strane."
      },
      {
        "prompt": "Kako treba obrazložiti odluku?",
        "options": [
          "Bez dokaza",
          "Jasno i odgovorno",
          "Izbegavanjem pitanja"
        ],
        "answer": 1,
        "explanation": "Odgovornost zahteva jasno obrazloženje."
      }
    ]
  })
];
export const LESSON_COUNT = lessonFactories.length;
export function getLesson(index) { if (!Number.isInteger(index) || index < 0 || index >= LESSON_COUNT) return null; return lessonFactories[index](); }
export function forEachLesson(callback) { for (let index=0; index<LESSON_COUNT; index+=1) callback(lessonFactories[index](),index); }
