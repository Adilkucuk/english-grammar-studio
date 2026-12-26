window.GrammarData.units.B1 = [
  {
    id: 'b1-1',
    level: 'B1',
    title: 'Present Perfect vs. Past Simple & Perfect Continuous',
    subtitle: 'Tamamlanmış deneyim mi, süreç mi, bitmiş geçmiş mi?',
    summary: 'Zamanı belli bitmiş olaylarda Past Simple; sonucu şimdiye ulaşanlarda Present Perfect Simple; geçmişte başlayıp hala devam eden eylemin süresini vurgularken Present Perfect Continuous (have/has been + V-ing) kullanılır.',
    formula: 'Past Simple: V2 (yesterday, in 2019, ago)\nPresent Perfect: have/has + V3 (sonuç/sayı)\nPresent Perfect Cont: have/has been + V-ing (süre/eylem)',
    examples: [
      { en: 'I have been reading this novel for two hours.', tr: 'İki saattir bu romanı okuyorum (hala devam).' },
      { en: 'I have read 50 pages so far.', tr: 'Şimdiye kadar 50 sayfa okudum (miktar/sonuç).' }
    ],
    tip: 'Sayı veya miktar belirtiyorsan (3 cups of coffee, 10 emails) Simple; "ne kadar süredir?" (how long, all morning) vurguluyorsan Continuous seç!',
    questions: [
      {
        id: 'b1-1-q1', type: 'mcq',
        prompt: 'My hands are dirty because I _____ the car all morning.',
        options: ['repaired', 'have been repairing', 'am repairing', 'have been repaired'],
        answer: 1,
        explanation: 'Şimdiye yansıyan fiziksel kanıt (ellerin kirli olması) ve "all morning" süre vurgusu -> have been repairing.'
      },
      {
        id: 'b1-1-q2', type: 'error_spot',
        prompt: 'Hatayı bul:',
        segments: ['How long', 'have you been', 'knowing', 'your best friend?'],
        wrongIndex: 2,
        correction: 'known (veya have you known)',
        explanation: '"Know" durum fiili olduğu için Continuous (-ing) formda kullanılmaz: "How long have you known...?"'
      },
      {
        id: 'b1-1-q3', type: 'judge',
        prompt: 'Bu cümle doğru mu? "When have you arrived in Istanbul?"',
        isCorrect: false,
        explanation: 'Yanlış! "When" belirli bir geçmiş zaman noktası sorar, bu yüzden "When did you arrive in Istanbul?" olmalıdır.'
      },
      {
        id: 'b1-1-q4', type: 'transform',
        prompt: 'İki bilgiyi tek cümlede birleştir (for kullanarak): "She started learning Spanish in 2023. It is 2026 now." -> "She has..."',
        accepted: ['She has been learning Spanish for 3 years.', 'She has been learning Spanish for three years.', 'She has learned Spanish for 3 years.', 'She has learnt Spanish for 3 years.'],
        explanation: '2023\'ten 2026\'ya 3 yıllık bir süreç olduğu için "for 3 years" ile Present Perfect (Continuous) kullanılır.'
      },
      {
        id: 'b1-1-q5', type: 'reorder',
        prompt: 'Cümleyi kur:',
        words: ['waiting', 'for', 'How long', 'the bus?', 'have you been'],
        answer: 'How long have you been waiting for the bus?',
        explanation: 'How long + have + özne + been + V-ing.'
      }
    ]
  },
  {
    id: 'b1-2',
    level: 'B1',
    title: 'Past Perfect Simple (Geçmişin Geçmişi)',
    subtitle: 'Geçmişteki iki olaydan daha önce gerçekleşeni anlatma',
    summary: 'Geçmişte olan iki olaydan ilk gerçekleşeni vurgulamak için "had + V3", sonra gerçekleşeni için Past Simple (V2) kullanılır.',
    formula: 'Özne + had (\'d) / hadn\'t + V3\nBy the time + Past Simple, Past Perfect',
    examples: [
      { en: 'When we arrived at the station, the train had already left.', tr: 'İstasyona vardığımızda tren çoktan kalkmıştı.' },
      { en: 'She realized she had forgotten her passport.', tr: 'Pasaportunu unuttuğunu fark etti.' }
    ],
    tip: '"By the time I got home, everyone had gone to bed." — Eve varma olayı V2, ondan önce herkesin yatması had + V3.',
    questions: [
      {
        id: 'b1-2-q1', type: 'mcq',
        prompt: 'I wasn\'t hungry because I _____ a big lunch earlier.',
        options: ['have had', 'had had', 'was having', 'had'],
        answer: 1,
        explanation: 'Aç olmamamdan (wasn\'t) daha önce yemek yemiştim -> had + V3 ("had had").'
      },
      {
        id: 'b1-2-q2', type: 'reorder',
        prompt: 'Cümleyi sıraya diz:',
        words: ['before', 'had', 'never', 'I', 'tried sushi', 'last week.'],
        answer: 'I had never tried sushi before last week.',
        explanation: 'Geçmişteki bir zamandan (last week) önceki deneyim -> had never + V3.'
      },
      {
        id: 'b1-2-q3', type: 'error_spot',
        prompt: 'Hatayı bul:',
        segments: ['By the time', 'the police arrived,', 'the thief', 'already escaped.'],
        wrongIndex: 3,
        correction: 'had already escaped',
        explanation: 'Polisin gelmesinden önce kaçtığı için Past Perfect ("had already escaped") gerekir.'
      },
      {
        id: 'b1-2-q4', type: 'judge',
        prompt: 'Bu cümle mantıklı ve doğru mu? "After she had finished the report, she sent it."',
        isCorrect: true,
        explanation: 'Doğru! Önce raporu bitirdi (had finished), sonra gönderdi (sent).'
      },
      {
        id: 'b1-2-q5', type: 'fill',
        prompt: 'Fiili Past Perfect yap: "He couldn\'t enter because he _____ (lose) his key."',
        accepted: ['had lost', "'d lost"],
        explanation: 'Anahtarı kaybetmesi içeri girememesinden önce gerçekleşmiştir -> had lost.'
      }
    ]
  },
  {
    id: 'b1-3',
    level: 'B1',
    title: 'Conditionals: Zero, First & Second',
    subtitle: 'Genel doğrular, olası gelecek ve hayali şimdiki zaman koşulları',
    summary: 'Type 0: Bilimsel/genel doğrular. Type 1: Gelecekte gerçekleşmesi muhtemel durumlar. Type 2: Şu an gerçek dışı veya hayali durumlar.',
    formula: 'Type 0: If + Present, Present\nType 1: If + Present, will/can/should + V1\nType 2: If + Past Simple (were), would/could + V1',
    examples: [
      { en: 'If you heat ice, it melts.', tr: 'Buzu ısıtırsan erir. (Type 0)' },
      { en: 'If it rains tomorrow, we will stay indoors.', tr: 'Yarın yağmur yağarsa içeride kalacağız. (Type 1)' },
      { en: 'If I were you, I would accept the offer.', tr: 'Senin yerinde olsaydım teklifi kabul ederdim. (Type 2)' }
    ],
    tip: '"If" cümleciğinin içine ASLA "will" veya "would" koyma! ("If it will rain" YANLIŞ). Ayrıca "unless = if ... not" demektir.',
    questions: [
      {
        id: 'b1-3-q1', type: 'mcq',
        prompt: 'If I _____ more free time, I _____ a musical instrument.',
        options: ['have / would learn', 'had / would learn', 'would have / learned', 'had / will learn'],
        answer: 1,
        explanation: 'Şu anki hayali durum (Type 2): If + Past Simple (had), would + V1 (would learn).'
      },
      {
        id: 'b1-3-q2', type: 'error_spot',
        prompt: 'Hatayı bul:',
        segments: ['If', 'she will study', 'hard,', 'she will pass the exam.'],
        wrongIndex: 1,
        correction: 'she studies',
        explanation: '"If" yan cümlesinde "will" kullanılmaz; Type 1\'de Present Simple (studies) gerekir.'
      },
      {
        id: 'b1-3-q3', type: 'transform',
        prompt: '"Unless" kullanarak yeniden yaz: "If you don\'t hurry, you\'ll miss the bus." -> "Unless..."',
        accepted: ["Unless you hurry, you'll miss the bus.", "Unless you hurry, you will miss the bus."],
        explanation: '"Unless" = "if ... not" olduğu için cümle olumlu fiille devam eder: "Unless you hurry..."'
      },
      {
        id: 'b1-3-q4', type: 'match',
        prompt: 'Koşul cümlelerini tamamla:',
        pairs: [
          ['If you mix red and blue,', 'you get purple.'],
          ['If I see Emre today,', 'I\'ll tell him the news.'],
          ['If I had a million dollars,', 'I would travel the world.'],
          ['Unless we leave now,', 'we will be late.']
        ],
        explanation: 'Type 0, Type 1, Type 2 ve Unless yapılarının zaman uyumu.'
      },
      {
        id: 'b1-3-q5', type: 'reorder',
        prompt: 'Tavsiye cümlesini sıraya diz:',
        words: ['I would', 'were', 'If I', 'apologize.', 'you,'],
        answer: 'If I were you, I would apologize.',
        explanation: 'Type 2 tavsiye kalıbı: If I were you, I would + V1.'
      }
    ]
  },
  {
    id: 'b1-4',
    level: 'B1',
    title: 'Passive Voice (Edilgen Çatı)',
    subtitle: 'Eylemi yapanın değil, etkilenenin önemli olduğu yapılar',
    summary: 'Edilgen yapıda nesne özne konumuna geçer ve "be + V3" formülü zamanlara göre çekimlenir. İşi yapan belirtilecekse "by" kullanılır.',
    formula: 'Present: am/is/are + V3 | Past: was/were + V3\nFuture: will be + V3 | Perfect: have/has been + V3',
    examples: [
      { en: 'This bridge was built in 1973.', tr: 'Bu köprü 1973\'te inşa edildi.' },
      { en: 'English is spoken all over the world.', tr: 'İngilizce tüm dünyada konuşulur.' }
    ],
    tip: 'Geçişsiz fiiller (arrive, sleep, happen, die) edilgen YAPILAMAZ! "The accident was happened" YANLIŞ, "The accident happened" DOĞRU.',
    questions: [
      {
        id: 'b1-4-q1', type: 'mcq',
        prompt: 'The new museum _____ by the mayor next month.',
        options: ['will open', 'will be opened', 'is opened', 'was opened'],
        answer: 1,
        explanation: 'Gelecek zaman ("next month") ve edilgen ("by the mayor") -> will be opened.'
      },
      {
        id: 'b1-4-q2', type: 'transform',
        prompt: 'Edilgene (Passive) çevir: "Someone stole my bicycle yesterday."',
        accepted: ['My bicycle was stolen yesterday.', 'My bike was stolen yesterday.'],
        explanation: 'Past Simple Passive: My bicycle + was + V3 (stolen) + yesterday.'
      },
      {
        id: 'b1-4-q3', type: 'error_spot',
        prompt: 'Hatayı bul:',
        segments: ['The letters', 'are', 'deliver', 'every morning at 9.'],
        wrongIndex: 2,
        correction: 'delivered',
        explanation: 'Passive yapıda "are"dan sonra daima V3 (delivered) gelmelidir.'
      },
      {
        id: 'b1-4-q4', type: 'judge',
        prompt: 'Bu cümle doğru mu? "The earthquake was happened at midnight."',
        isCorrect: false,
        explanation: 'Yanlış! "Happen" geçişsiz (intransitive) bir fiildir, passive yapılamaz. Doğrusu: "The earthquake happened at midnight."'
      },
      {
        id: 'b1-4-q5', type: 'reorder',
        prompt: 'Edilgen cümle kur:',
        words: ['being', 'is', 'The road', 'repaired', 'right now.'],
        answer: 'The road is being repaired right now.',
        explanation: 'Present Continuous Passive: is + being + V3.'
      }
    ]
  },
  {
    id: 'b1-5',
    level: 'B1',
    title: 'Relative Clauses (Defining)',
    subtitle: 'who, which, that, where, whose ile isimleri niteleme',
    summary: 'Bir ismi tanımlamak için yan cümlecik kurarız. İnsan için who/that, nesne için which/that, yer için where, sahiplik için whose kullanılır.',
    formula: 'İnsan: who / that | Nesne/Hayvan: which / that\nYer (içinde): where | Sahiplik: whose + isim',
    examples: [
      { en: 'The woman who lives next door is a pilot.', tr: 'Yan dairede yaşayan kadın bir pilot.' },
      { en: 'That\'s the café where we first met.', tr: 'Burası ilk tanıştığımız kafe.' },
      { en: 'I met a man whose son plays for Galatasaray.', tr: 'Oğlu Galatasaray\'da oynayan bir adamla tanıştım.' }
    ],
    tip: '"That\'s the city which I was born" YANLIŞTIR; "in which" veya "where" gerekir. Ama "The city which/that I visited" DOĞRUDUR (çünkü visit nesne alır, "içinde" anlamı yoktur).',
    questions: [
      {
        id: 'b1-5-q1', type: 'mcq',
        prompt: 'Do you know the student _____ laptop was stolen?',
        options: ['who', 'which', 'whose', 'whom'],
        answer: 2,
        explanation: '"Öğrencinin dizüstü bilgisayarı" sahiplik ilişkisi olduğu için "whose" kullanılır.'
      },
      {
        id: 'b1-5-q2', type: 'error_spot',
        prompt: 'Hatayı bul:',
        segments: ['The hotel', 'where', 'we stayed in it', 'was fantastic.'],
        wrongIndex: 2,
        correction: 'we stayed (veya which we stayed in)',
        explanation: '"Where" zaten "oradan/orada" anlamını taşır; cümle içinde ayrıca "in it" kullanılmaz.'
      },
      {
        id: 'b1-5-q3', type: 'reorder',
        prompt: 'Cümleyi sıraya diz:',
        words: ['bought', 'is', 'The car', 'very fast.', 'that I'],
        answer: 'The car that I bought is very fast.',
        explanation: 'Ana özne "The car that I bought" + yüklem "is very fast."'
      },
      {
        id: 'b1-5-q4', type: 'judge',
        prompt: 'Bu cümle doğru mu? "The movie who we watched was boring."',
        isCorrect: false,
        explanation: 'Yanlış! "Movie" cansız/nesne olduğu için "who" değil "which" veya "that" kullanılmalıdır.'
      },
      {
        id: 'b1-5-q5', type: 'fill',
        prompt: 'Uygun ilgi zamirini yaz: "A vegetarian is a person _____ doesn\'t eat meat."',
        accepted: ['who', 'that'],
        explanation: 'İnsan nitelediği için "who" veya "that" kullanılır.'
      }
    ]
  },
  {
    id: 'b1-6',
    level: 'B1',
    title: 'Reported Speech & Used to / Be used to',
    subtitle: 'Dolaylı anlatım ve geçmiş/güncel alışkanlıklar',
    summary: 'Başkasının sözünü aktarırken zaman bir derece geçmişe kayar (backshift). "Used to + V1" geçmişte kalmış alışkanlıkları, "be/get used to + V-ing" bir şeye alışkın olmayı anlatır.',
    formula: 'Reported: "I am tired" -> He said (that) he was tired.\nGeçmiş alışkanlık: used to + V1\nAlışkın olmak: am/is/are used to + V-ing / isim',
    examples: [
      { en: 'She told me that she would call later.', tr: 'Bana daha sonra arayacağını söyledi.' },
      { en: 'I used to play football, but now I prefer swimming.', tr: 'Eskiden futbol oynardım ama şimdi yüzmeyi tercih ediyorum.' },
      { en: 'I am used to waking up early.', tr: 'Erken uyanmaya alışkınım.' }
    ],
    tip: '"Say"den sonra kişi gelmez ("He said that..."), "Tell"den sonra mutlaka kişi gelir ("He told me that...").',
    questions: [
      {
        id: 'b1-6-q1', type: 'mcq',
        prompt: 'At first it was hard, but now I _____ driving on the left.',
        options: ['used to', 'am used to', 'use to', 'am use to'],
        answer: 1,
        explanation: '"Şimdi alışkınım" anlamında "am used to + V-ing (driving)" kullanılır.'
      },
      {
        id: 'b1-6-q2', type: 'error_spot',
        prompt: 'Hatayı bul:',
        segments: ['He', 'said me', 'that he', 'was moving to Berlin.'],
        wrongIndex: 1,
        correction: 'told me (veya said to me)',
        explanation: '"Said" doğrudan nesne (me) almaz; "told me" veya "said to me" olmalıdır.'
      },
      {
        id: 'b1-6-q3', type: 'transform',
        prompt: 'Dolaylı anlatıma çevir: Ali said, "I can swim." -> "Ali said that..."',
        accepted: ['Ali said that he could swim.', 'Ali said he could swim.'],
        explanation: 'Aktarımda "I" -> "he", "can" -> "could" olur.'
      },
      {
        id: 'b1-6-q4', type: 'judge',
        prompt: 'Bu cümle doğru mu? "Did you used to live in Izmir?"',
        isCorrect: false,
        explanation: 'Yanlış! "Did" kullanıldığı için "used" değil "use" olmalıdır: "Did you use to live in Izmir?"'
      },
      {
        id: 'b1-6-q5', type: 'match',
        prompt: 'Doğrudan sözleri aktarım halleriyle eşleştir:',
        pairs: [
          ['"I am busy."', 'She said she was busy.'],
          ['"I bought a car."', 'He said he had bought a car.'],
          ['"I will help you."', 'She promised she would help me.'],
          ['"Where do you live?"', 'He asked where I lived.']
        ],
        explanation: 'Reported speech\'te zaman bir adım geçmişe gider ve sorularda düz cümle sırası kullanılır.'
      }
    ]
  }
];
