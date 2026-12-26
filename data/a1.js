window.GrammarData.units.A1 = [
  {
    id: 'a1-1',
    level: 'A1',
    title: 'To Be (am / is / are) & Zamirler',
    subtitle: 'İsim cümleleri, özne zamirleri ve temel sorular',
    summary: 'İngilizcede fiil olmayan durum, meslek, yaş, yer veya duygu cümlelerinde "olmak" (to be) fiili kullanılır: I am, you/we/they are, he/she/it is.',
    formula: '(+) Özne + am / is / are + İsim/Sıfat\n(-) Özne + am not / isn\'t / aren\'t + ...\n(?) Am / Is / Are + Özne + ...?',
    examples: [
      { en: 'I am a software engineer.', tr: 'Ben bir yazılım mühendisiyim.' },
      { en: 'She isn\'t tired today.', tr: 'O bugün yorgun değil.' },
      { en: 'Are they from Ankara?', tr: 'Onlar Ankaralı mı?' }
    ],
    tip: 'Türkçede "Ben mutluyum" derken ek sona gelir; İngilizcede "am/is/are" mutlaka özneden hemen sonra gelir. Ayrıca yaş söylerken "have" değil "am/is/are" kullanılır: "I am 25 years old."',
    questions: [
      {
        id: 'a1-1-q1', type: 'mcq',
        prompt: 'My brother and I _____ very excited about the trip.',
        options: ['am', 'is', 'are', 'be'],
        answer: 2,
        explanation: '"My brother and I" = "we" (biz) anlamına geldiği için çoğul olan "are" kullanılır.'
      },
      {
        id: 'a1-1-q2', type: 'reorder',
        prompt: 'Kelimeleri doğru sıraya dizerek soru cümlesi oluştur:',
        words: ['from', 'Are', 'originally', 'you', 'Izmir?'],
        answer: 'Are you originally from Izmir?',
        explanation: 'To be ile soru yaparken "Are" başa gelir, ardından özne ("you") ve diğer ögeler dizilir.'
      },
      {
        id: 'a1-1-q3', type: 'error_spot',
        prompt: 'Cümledeki dilbilgisi hatasını içeren parçaya tıkla:',
        segments: ['She', 'have', 'twenty-two', 'years old.'],
        wrongIndex: 1,
        correction: 'is',
        explanation: 'İngilizcede yaş ifade ederken "have" değil "to be" (is) kullanılır: "She is twenty-two years old."'
      },
      {
        id: 'a1-1-q4', type: 'judge',
        prompt: 'Bu cümle gramer açısından doğru mu? "Is your parents at home?"',
        isCorrect: false,
        explanation: 'Yanlış! "Your parents" çoğuldur (they), bu yüzden "Are your parents at home?" olmalıdır.'
      },
      {
        id: 'a1-1-q5', type: 'transform',
        prompt: 'Cümleyi olumsuz yap (kısaltma kullanabilirsin): "He is ready for the meeting."',
        hint: 'is -> isn\'t / is not',
        accepted: ["He isn't ready for the meeting.", "He is not ready for the meeting."],
        explanation: 'Olumsuz yapmak için "is"ten sonra "not" eklenir: "He isn\'t ready for the meeting."'
      },
      {
        id: 'a1-1-q6', type: 'match',
        prompt: 'Özneleri doğru "to be" fiiliyle eşleştir:',
        pairs: [
          ['I', 'am a student'],
          ['My cat', 'is sleeping'],
          ['You and Ali', 'are late'],
          ['It', 'is cold outside']
        ],
        explanation: 'I -> am, tekil özneler (My cat, It) -> is, çoğul/you -> are.'
      }
    ]
  },
  {
    id: 'a1-2',
    level: 'A1',
    title: 'Articles (a/an/the) & There is/are',
    subtitle: 'Belirli/belirsiz tanımlıklar, tekil-çoğul ve varlık bildirme',
    summary: 'Sayılabilen tekil isimlerin önünde sesli okunuşa göre "a" veya "an", bilinen belirli şeyler için "the" kullanılır. Bir yerde bir şeyin var olduğunu "There is / There are" ile söyleriz.',
    formula: 'a + ünsüz ses (a book, a university)\nan + ünlü ses (an apple, an hour)\nThere is + tekil / There are + çoğul',
    examples: [
      { en: 'There is an umbrella behind the door.', tr: 'Kapının arkasında bir şemsiye var.' },
      { en: 'He is a university student.', tr: 'O bir üniversite öğrencisi.' },
      { en: 'There are three apples on the table.', tr: 'Masanın üzerinde üç elma var.' }
    ],
    tip: '"University" u harfiyle yazılır ama "yu" (ünsüz) sesiyle okunur -> "a university". "Hour" h ile yazılır ama h okunmaz -> "an hour"!',
    questions: [
      {
        id: 'a1-2-q1', type: 'mcq',
        prompt: 'We waited for _____ hour at the airport.',
        options: ['a', 'an', 'the', '—'],
        answer: 1,
        explanation: '"Hour" kelimesinde başlangıçtaki "h" harfi okunmaz, sesli harf gibi ("aur") başladığı için "an hour" denir.'
      },
      {
        id: 'a1-2-q2', type: 'error_spot',
        prompt: 'Hatalı olan parçayı seç:',
        segments: ['There is', 'many', 'good restaurants', 'in this street.'],
        wrongIndex: 0,
        correction: 'There are',
        explanation: '"Many good restaurants" çoğul olduğu için "There are" kullanılmalıdır.'
      },
      {
        id: 'a1-2-q3', type: 'reorder',
        prompt: 'Doğru cümleyi kur:',
        words: ['any', 'Are', 'in', 'there', 'the fridge?', 'eggs'],
        answer: 'Are there any eggs in the fridge?',
        explanation: 'Çoğul isimlerle soru sorarken "Are there any + çoğul isim" kalıbı kullanılır.'
      },
      {
        id: 'a1-2-q4', type: 'judge',
        prompt: 'Bu cümle doğru mu? "She has a uniform for her new job."',
        isCorrect: true,
        explanation: 'Doğru! "Uniform" kelimesi "y" sesiyle ("yuniform") başladığı için "a uniform" doğrudur.'
      },
      {
        id: 'a1-2-q5', type: 'fill',
        prompt: 'Boşluğu tamamla: "Look at _____ moon tonight! It is huge."',
        accepted: ['the'],
        explanation: 'Dünyada tek olan varlıklardan (the sun, the moon, the sky) bahsederken "the" kullanılır.'
      }
    ]
  },
  {
    id: 'a1-3',
    level: 'A1',
    title: 'Present Simple (Geniş Zaman)',
    subtitle: 'Alışkanlıklar, genel doğrular, do/does ve sıklık zarfları',
    summary: 'Günlük rutinler, alışkanlıklar ve değişmeyen gerçekler için kullanılır. Olumlu cümlede he/she/it öznelerinde fiile -s/-es/-ies eklenir.',
    formula: '(+) I/You/We/They + V1 | He/She/It + V1-s\n(-) don\'t / doesn\'t + V1\n(?) Do / Does + Özne + V1?',
    examples: [
      { en: 'Water boils at 100°C.', tr: 'Su 100 derecede kaynar.' },
      { en: 'She doesn\'t drink coffee in the evening.', tr: 'Akşamları kahve içmez.' },
      { en: 'How often do you go to the gym?', tr: 'Spor salonuna ne sıklıkla gidersin?' }
    ],
    tip: '"Does" veya "doesn\'t" kullandığımızda fiildeki -s takısı düşer! "Does she likes?" YANLIŞ, "Does she like?" DOĞRU.',
    questions: [
      {
        id: 'a1-3-q1', type: 'mcq',
        prompt: 'My sister _____ to work by train every morning.',
        options: ['go', 'goes', 'going', 'is go'],
        answer: 1,
        explanation: '3. tekil şahıs (My sister = she) ve düzenli alışkanlık ("every morning") olduğu için fiil "-es" alır: goes.'
      },
      {
        id: 'a1-3-q2', type: 'error_spot',
        prompt: 'Yanlış bölümü bul:',
        segments: ['Does', 'your father', 'works', 'on Saturdays?'],
        wrongIndex: 2,
        correction: 'work',
        explanation: 'Soruda "Does" yardımcı fiili kullanıldığı için ana fiil yalın (work) kalır.'
      },
      {
        id: 'a1-3-q3', type: 'reorder',
        prompt: 'Sıklık zarfını doğru yere koyarak cümle kur:',
        words: ['never', 'breakfast', 'skips', 'Ahmet'],
        answer: 'Ahmet never skips breakfast',
        explanation: 'Sıklık zarfları (never, always, usually) ana fiilden önce gelir: "Ahmet never skips breakfast."'
      },
      {
        id: 'a1-3-q4', type: 'transform',
        prompt: 'Cümleyi "She" öznesiyle yeniden yaz: "I don\'t watch TV."',
        accepted: ["She doesn't watch TV.", "She does not watch TV."],
        explanation: '3. tekil şahısta "don\'t" yerine "doesn\'t" kullanılır.'
      },
      {
        id: 'a1-3-q5', type: 'judge',
        prompt: 'Bu cümle doğru mu? "They are always come on time."',
        isCorrect: false,
        explanation: 'Yanlış! "Come" bir eylem fiilidir, "are" ile birlikte yalın halde kullanılmaz. Doğrusu: "They always come on time."'
      },
      {
        id: 'a1-3-q6', type: 'match',
        prompt: 'Soruları uygun kısa cevaplarla eşleştir:',
        pairs: [
          ['Do you like tea?', 'Yes, I do.'],
          ['Does Ali live here?', 'No, he doesn\'t.'],
          ['Are you tired?', 'Yes, I am.'],
          ['Do they speak Turkish?', 'No, they don\'t.']
        ],
        explanation: 'Soru hangi yardımcı fiille sorulduysa (Do, Does, Are) kısa cevap da onunla verilir.'
      }
    ]
  },
  {
    id: 'a1-4',
    level: 'A1',
    title: 'Present Continuous vs. Present Simple',
    subtitle: 'Şu an olan eylemler ve durum fiilleri (stative verbs)',
    summary: 'Şu anda gerçekleşen veya geçici olan eylemler için "am/is/are + V-ing" kullanılır. Sevgi, düşünce, sahiplik bildiren fiiller (know, want, love, need) genelde -ing almaz.',
    formula: 'Present Continuous: Özne + am/is/are + V-ing\nStative Verbs (V-ing almaz): know, like, want, need, believe',
    examples: [
      { en: 'Listen! Someone is playing the piano.', tr: 'Dinle! Birisi piyano çalıyor.' },
      { en: 'I usually wear jeans, but today I am wearing a suit.', tr: 'Genelde kot giyerim ama bugün takım elbise giyiyorum.' }
    ],
    tip: '"I am knowing" veya "She is wanting" denmez! Bu tür zihin/duygu fiilleri şimdiki anlamda bile Present Simple ile kullanılır: "I know", "She wants".',
    questions: [
      {
        id: 'a1-4-q1', type: 'mcq',
        prompt: 'Be quiet, please. The baby _____ right now.',
        options: ['sleeps', 'is sleeping', 'sleep', 'sleeping'],
        answer: 1,
        explanation: '"Be quiet" ve "right now" eylemin tam şu anda sürdüğünü gösterir -> is sleeping.'
      },
      {
        id: 'a1-4-q2', type: 'judge',
        prompt: 'Bu cümle doğal ve doğru mu? "I am not understanding this grammar rule."',
        isCorrect: false,
        explanation: 'Yanlış! "Understand" bir durum/zihin fiilidir (stative verb), -ing almaz: "I don\'t understand this grammar rule."'
      },
      {
        id: 'a1-4-q3', type: 'error_spot',
        prompt: 'Hatalı kısmı seç:',
        segments: ['Look!', 'It', 'rains', 'very heavily outside.'],
        wrongIndex: 2,
        correction: 'is raining',
        explanation: '"Look!" şu an gözlemlenen bir olaya işaret eder -> "is raining".'
      },
      {
        id: 'a1-4-q4', type: 'reorder',
        prompt: 'Cümleyi sıraya diz:',
        words: ['working', 'today.', 'from home', 'is', 'Selin'],
        answer: 'Selin is working from home today.',
        explanation: 'Özne + is + V-ing + yer + zaman sırası izlenir.'
      },
      {
        id: 'a1-4-q5', type: 'fill',
        prompt: 'Boşluğu doğru zamanla doldur: "Every Sunday, my dad _____ (cook) dinner for us."',
        accepted: ['cooks'],
        explanation: '"Every Sunday" düzenli alışkanlık bildirir, bu yüzden Present Simple: cooks.'
      }
    ]
  },
  {
    id: 'a1-5',
    level: 'A1',
    title: 'Can / Can\'t, Emir Kipleri & Nesne Zamirleri',
    subtitle: 'Yetenek, rica ve me/him/her/them zamirleri',
    summary: '"Can" yetenek ve rica bildirir, tüm öznelerde aynı kalır ve ardından yalın fiil (V1) gelir. Nesne zamirleri (me, you, him, her, it, us, them) fiilden veya edattan sonra gelir.',
    formula: 'Özne + can / can\'t + V1 (to yok!)\nNesne Zamirleri: me, you, him, her, it, us, them',
    examples: [
      { en: 'Can you help me with this box?', tr: 'Bu kutuyla bana yardım edebilir misin?' },
      { en: 'She can speak three languages.', tr: 'O üç dil konuşabiliyor.' },
      { en: 'Don\'t forget to call them.', tr: 'Onları aramayı unutma.' }
    ],
    tip: '"Can to swim" veya "He cans swim" YANLIŞTIR. Modal fiillerden sonra asla "to" veya "-s" gelmez.',
    questions: [
      {
        id: 'a1-5-q1', type: 'mcq',
        prompt: 'Where is Ayşe? I need to talk to _____.',
        options: ['she', 'her', 'hers', 'him'],
        answer: 1,
        explanation: '"to" edatından sonra nesne zamiri gerekir; kadın için nesne zamiri "her"dir.'
      },
      {
        id: 'a1-5-q2', type: 'error_spot',
        prompt: 'Hatalı parçayı bul:',
        segments: ['My little brother', 'can', 'to ride', 'a bicycle.'],
        wrongIndex: 2,
        correction: 'ride',
        explanation: '"Can"den sonra fiil "to" almadan yalın gelir: "can ride".'
      },
      {
        id: 'a1-5-q3', type: 'reorder',
        prompt: 'Kibar bir rica cümlesi oluştur:',
        words: ['open', 'please?', 'the window,', 'Can', 'you'],
        answer: 'Can you open the window, please?',
        explanation: 'Rica sorusu: Can + özne + yalın fiil + nesne.'
      },
      {
        id: 'a1-5-q4', type: 'transform',
        prompt: 'İsimleri nesne zamiriyle değiştirerek yaz: "I love my parents."',
        accepted: ['I love them.'],
        explanation: '"My parents" çoğul olduğu için nesne zamiri "them" olur.'
      },
      {
        id: 'a1-5-q5', type: 'judge',
        prompt: 'Bu emir cümlesi doğru mu? "Not touch the wet paint!"',
        isCorrect: false,
        explanation: 'Yanlış! Olumsuz emir cümlesi "Don\'t + V1" ile yapılır: "Don\'t touch the wet paint!"'
      }
    ]
  },
  {
    id: 'a1-6',
    level: 'A1',
    title: 'Past Simple & Zaman/Yer Edatları (in/on/at)',
    subtitle: 'Geçmiş zaman (was/were, -ed, düzensiz fiiller) ve temel edatlar',
    summary: 'Geçmişte başlayıp bitmiş eylemler için Past Simple kullanılır. Olumluda V2 (düzenli -ed veya düzensiz went, saw, ate), olumsuz ve soruda didn\'t/Did + V1 kullanılır.',
    formula: '(+) Özne + V2 (was/were veya fiilin 2. hali)\n(-) Özne + didn\'t + V1\n(?) Did + Özne + V1?',
    examples: [
      { en: 'We visited Cappadocia last summer.', tr: 'Geçen yaz Kapadokya\'yı ziyaret ettik.' },
      { en: 'Did you see my keys on the desk?', tr: 'Anahtarlarımı masanın üstünde gördün mü?' },
      { en: 'The meeting is at 3 p.m. on Monday in May.', tr: 'Toplantı Mayıs ayında Pazartesi günü saat 3\'te.' }
    ],
    tip: 'Zaman edatları piramidi: AT (saatler: at 5:00, at night), ON (günler/tarihler: on Monday, on July 4th), IN (aylar/yıllar/mevsimler: in 2026, in winter).',
    questions: [
      {
        id: 'a1-6-q1', type: 'mcq',
        prompt: 'I _____ to the cinema yesterday, but I _____ the film.',
        options: ['go / didn\'t liked', 'went / didn\'t like', 'went / didn\'t liked', 'goed / not liked'],
        answer: 1,
        explanation: '"go" düzensizdir (went). Olumsuzda "didn\'t + V1" kullanılır (didn\'t like).'
      },
      {
        id: 'a1-6-q2', type: 'error_spot',
        prompt: 'Hatayı bul:',
        segments: ['What time', 'did', 'you', 'woke up', 'this morning?'],
        wrongIndex: 3,
        correction: 'wake up',
        explanation: 'Soruda "did" olduğu için fiil 1. halinde (wake up) olmalıdır.'
      },
      {
        id: 'a1-6-q3', type: 'match',
        prompt: 'Zaman ifadelerini doğru edatla eşleştir:',
        pairs: [
          ['at', '7:30 a.m.'],
          ['on', 'Friday morning'],
          ['in', '2024'],
          ['yesterday', '(edat almaz)']
        ],
        explanation: 'Saatlerde at, günlerde on, yıllarda in kullanılır; yesterday/last/ago edat almaz.'
      },
      {
        id: 'a1-6-q4', type: 'reorder',
        prompt: 'Geçmiş zaman soru cümlesi kur:',
        words: ['enjoy', 'Did', 'the concert', 'last night?', 'they'],
        answer: 'Did they enjoy the concert last night?',
        explanation: 'Did + özne + V1 + nesne + zaman.'
      },
      {
        id: 'a1-6-q5', type: 'transform',
        prompt: 'Cümleyi Past Simple\'a çevir: "She buys fresh bread."',
        accepted: ['She bought fresh bread.'],
        explanation: '"Buy" fiilinin 2. hali düzensizdir: "bought".'
      }
    ]
  }
];
