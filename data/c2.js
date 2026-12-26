window.GrammarData.units.C2 = [
  {
    id: 'c2-1',
    level: 'C2',
    title: 'Fronting, Ellipsis & Substitution',
    subtitle: 'Üslup için öge öne alma, eksiltme ve zamirle ikame',
    summary: 'C2 düzeyinde tekrarları önlemek ve retorik etki yaratmak için sıfat/zarfları öne alma (Fronting), bilinen kelimeleri düşürme (Ellipsis) ve "so/neither/do so/one" ile ikame (Substitution) kullanılır.',
    formula: 'Fronting: Adj/Adv + as/though + Özne + Fiil\nSubstitution: do so / if so / if not / not that I know of\nEllipsis: She promised to call, and she did [call].',
    examples: [
      { en: 'Strange as it may seem, he actually prefers winter.', tr: 'Ne kadar tuhaf görünse de aslında kışı tercih ediyor.' },
      { en: 'Try as she might, she couldn\'t solve the puzzle.', tr: 'Ne kadar uğraşsa da bulmacayı çözemedi.' },
      { en: 'They asked him to resign, and he did so reluctantly.', tr: 'İstifa etmesini istediler, o da bunu isteksizce yaptı.' }
    ],
    tip: '"Adj + as + Özne + may/might + Fiil" yapısı "Although..." cümlesinin çok zarif bir C2 alternatifidir.',
    questions: [
      {
        id: 'c2-1-q1', type: 'mcq',
        prompt: '_____ as it may sound, the simplest solution is often the best.',
        options: ['Paradoxical', 'Paradoxically', 'Despite', 'Although'],
        answer: 0,
        explanation: '"Sound" bağ fiil (linking verb) olduğu için öne alınan kelime sıfat olmalıdır: "Paradoxical as it may sound".'
      },
      {
        id: 'c2-1-q2', type: 'transform',
        prompt: '"as" ile Fronting yap: "Although he was exhausted, he kept working." -> "Exhausted..."',
        accepted: ['Exhausted as he was, he kept working.', 'Exhausted though he was, he kept working.'],
        explanation: 'Sıfat + as/though + özne + was.'
      },
      {
        id: 'c2-1-q3', type: 'judge',
        prompt: 'Bu ikame doğru mu? "Are we meeting today? — I believe so."',
        isCorrect: true,
        explanation: 'Doğru! "I believe so" önceki tüm önermeyi ("that we are meeting today") zarifçe ikame eder.'
      },
      {
        id: 'c2-1-q4', type: 'reorder',
        prompt: 'C2 cümlesini sıraya diz:',
        words: ['she might,', 'could not', 'Try as', 'she', 'persuade him.'],
        answer: 'Try as she might, she could not persuade him.',
        explanation: 'Fiil + as + özne + might = ne kadar uğraşsa da.'
      }
    ]
  },
  {
    id: 'c2-2',
    level: 'C2',
    title: 'Nuanced Modality & Hedging',
    subtitle: 'Needn\'t have vs. Didn\'t need to, Be bound to, Might as well, Dare',
    summary: 'C2 seviyesinde olasılık, gereksiz eylem ve akademik temkinlilik (hedging) nüansları kritiktir. "Needn\'t have V3" yapılan ama gereksiz olanı; "didn\'t need to" ise gerek olmadığı için yapılmayanı anlatır.',
    formula: 'needn\'t have V3 = yaptın ama gerek yoktu\ndidn\'t need to V1 = gerek yoktu (genelde yapmadın)\nbe bound to V1 = kesinlikle olacak | might as well = bari yapalım',
    examples: [
      { en: 'You needn\'t have brought an umbrella; it\'s sunny.', tr: 'Şemsiye getirmene gerek yoktu (ama getirdin).' },
      { en: 'With such preparation, she is bound to succeed.', tr: 'Bu hazırlıkla başarılı olması kesin.' },
      { en: 'Since the bus is cancelled, we might as well walk.', tr: 'Otobüs iptal olduğuna göre bari yürüyelim.' }
    ],
    tip: '"Could well + V1" oldukça yüksek bir olasılık bildirir ("It could well rain" = yağma ihtimali yüksek).',
    questions: [
      {
        id: 'c2-2-q1', type: 'mcq',
        prompt: 'Entrance was free, so we _____ for tickets at all.',
        options: ['needn\'t have paid', 'didn\'t need to pay', 'mustn\'t have paid', 'wouldn\'t pay'],
        answer: 1,
        explanation: 'Giriş ücretsiz olduğu için bilet almaya gerek kalmadı (ve almadık) -> "didn\'t need to pay".'
      },
      {
        id: 'c2-2-q2', type: 'match',
        prompt: 'Modal nüanslarını anlamlarıyla eşleştir:',
        pairs: [
          ['is bound to happen', 'kesinlikle gerçekleşecek'],
          ['might as well stay', 'bari kalalım (daha iyi alternatif yok)'],
          ['needn\'t have worried', 'boşuna endişelenmişsin'],
          ['could well be true', 'pekala doğru olabilir']
        ],
        explanation: 'İleri düzey modal ifadelerinin ince anlam farkları.'
      },
      {
        id: 'c2-2-q3', type: 'error_spot',
        prompt: 'Hatayı bul:',
        segments: ['She', 'needn\'t', 'to have', 'called so early.'],
        wrongIndex: 2,
        correction: 'have',
        explanation: 'Modal "needn\'t" doğrudan "have V3" alır, araya "to" girmez.'
      },
      {
        id: 'c2-2-q4', type: 'judge',
        prompt: 'Bu cümle doğal ve doğru mu? "How dare you speak to me like that?"',
        isCorrect: true,
        explanation: 'Doğru! "Dare" soru/olumsuzda yarı-modal olarak "to"suz kullanılabilir.'
      }
    ]
  },
  {
    id: 'c2-3',
    level: 'C2',
    title: 'Nominalization & Complex Prepositions',
    subtitle: 'Akademik isimleştirme, Notwithstanding, Inasmuch as, With a view to',
    summary: 'Üst düzey akademik ve hukuki metinlerde fiiller yerine isim öbekleri (Nominalization) ve karmaşık edat grupları tercih edilir.',
    formula: 'with a view to + V-ing (amacıyla)\nnotwithstanding + İsim (e rağmen)\ninasmuch as + Cümle (-dığı ölçüde / çünkü)',
    examples: [
      { en: 'The rapid expansion of the city led to housing shortages.', tr: 'Şehrin hızlı genişlemesi konut sıkıntısına yol açtı.' },
      { en: 'We invested in R&D with a view to improving efficiency.', tr: 'Verimliliği artırmak amacıyla Ar-Ge\'ye yatırım yaptık.' }
    ],
    tip: '"With a view to", "in addition to", "prior to" ve "be committed to" ifadelerindeki "to" edattır! Bu yüzden ardından V1 değil V-ing gelir.',
    questions: [
      {
        id: 'c2-3-q1', type: 'mcq',
        prompt: 'The new regulations were introduced with a view to _____ carbon emissions.',
        options: ['reduce', 'reducing', 'reduced', 'be reduced'],
        answer: 1,
        explanation: '"With a view to" içindeki "to" edattır -> V-ing (reducing).'
      },
      {
        id: 'c2-3-q2', type: 'error_spot',
        prompt: 'Hatayı bul:',
        segments: ['Notwithstanding', 'that the weather', 'was severe,', 'the expedition proceeded.'],
        wrongIndex: 1,
        correction: 'the severe weather (veya the fact that the weather)',
        explanation: '"Notwithstanding" bir edattır; doğrudan "that"-clause yerine isim öbeği veya "the fact that" alır.'
      },
      {
        id: 'c2-3-q3', type: 'reorder',
        prompt: 'Akademik cümleyi kur:',
        words: ['prior to', 'must be', 'All data', 'verified', 'publication.'],
        answer: 'All data must be verified prior to publication.',
        explanation: 'All data + must be verified + prior to + isim.'
      }
    ]
  },
  {
    id: 'c2-4',
    level: 'C2',
    title: 'Discourse Markers & Register Shifts',
    subtitle: 'Albeit, Be that as it may, Whereby, Hence, By the same token',
    summary: 'Fikirler arasında sofistike mantıksal köprüler kurmak için kullanılan C2 söylem belirteçleri.',
    formula: 'albeit + Sıfat/Zarf/Edat öbeği (olsa da)\nwhereby + Cümle (ki onun vasıtasıyla)\nBe that as it may (Öyle olsa bile)',
    examples: [
      { en: 'He accepted the job, albeit with some hesitation.', tr: 'İşi kabul etti, gerçi biraz tereddütle.' },
      { en: 'They created a system whereby users can vote anonymously.', tr: 'Kullanıcıların anonim oy verebildiği bir sistem kurdular.' }
    ],
    tip: '"Albeit" kendisinden sonra tam cümle (özne+fiil) ALMAZ; sıfat, zarf veya edat öbeği alır: "albeit slowly", "albeit expensive".',
    questions: [
      {
        id: 'c2-4-q1', type: 'mcq',
        prompt: 'The recovery has begun, _____ at a slower pace than anticipated.',
        options: ['albeit', 'although', 'despite', 'whereas'],
        answer: 0,
        explanation: 'Fiilsiz bir edat öbeğini ("at a slower pace") bağlamak için "albeit" mükemmeldir.'
      },
      {
        id: 'c2-4-q2', type: 'match',
        prompt: 'Söylem belirteçlerini anlamlarıyla eşleştir:',
        pairs: [
          ['Be that as it may', 'Her ne kadar öyle olsa da'],
          ['By the same token', 'Aynı mantıkla / benzer şekilde'],
          ['Whereby', 'Ki onun aracılığıyla'],
          ['Hence', 'Bu nedenle / dolayısıyla']
        ],
        explanation: 'C2 akademik/profesyonel bağlaçların kesin anlamları.'
      },
      {
        id: 'c2-4-q3', type: 'judge',
        prompt: 'Bu cümle doğru mu? "She finished the marathon, albeit she was injured."',
        isCorrect: false,
        explanation: 'Yanlış! "Albeit" tam cümle almaz; "albeit injured" veya "although she was injured" olmalıdır.'
      }
    ]
  },
  {
    id: 'c2-5',
    level: 'C2',
    title: 'Stylistic Inversion & Correlative Structures',
    subtitle: 'Little did they know, No sooner... than, Hardly... when, So... that',
    summary: 'Anlatıma dramatik güç katan ileri devrik yapılar ve ikili bağlaçlar.',
    formula: 'No sooner + had + Özne + V3 + THAN + V2\nHardly/Scarcely + had + Özne + V3 + WHEN + V2\nLittle did + Özne + know/realize...',
    examples: [
      { en: 'No sooner had we sat down than the fire alarm rang.', tr: 'Tam oturmuştuk ki yangın alarmı çaldı.' },
      { en: 'Little did he know that his life was about to change.', tr: 'Hayatının değişmek üzere olduğunu hiç bilmiyordu.' },
      { en: 'So convincing was her argument that everyone agreed.', tr: 'Argümanı o kadar ikna ediciydi ki herkes katıldı.' }
    ],
    tip: 'Sınavların klasik tuzağı: "No sooner ... THAN" alır, "Hardly/Scarcely ... WHEN" alır! Asla "No sooner ... when" deme.',
    questions: [
      {
        id: 'c2-5-q1', type: 'mcq',
        prompt: 'No sooner had the plane landed _____ the passengers stood up.',
        options: ['when', 'than', 'then', 'that'],
        answer: 1,
        explanation: '"No sooner" ikilisi daima "than" ile tamamlanır.'
      },
      {
        id: 'c2-5-q2', type: 'error_spot',
        prompt: 'Hatayı bul:',
        segments: ['Hardly had', 'she', 'entered the room', 'than the phone rang.'],
        wrongIndex: 3,
        correction: 'when the phone rang',
        explanation: '"Hardly" ile "than" değil "when" kullanılır.'
      },
      {
        id: 'c2-5-q3', type: 'transform',
        prompt: '"So"yu başa alarak devrik yap: "The noise was so loud that we couldn\'t sleep." -> "So loud..."',
        accepted: ["So loud was the noise that we couldn't sleep.", "So loud was the noise that we could not sleep."],
        explanation: 'So + sıfat + was + özne + that...'
      },
      {
        id: 'c2-5-q4', type: 'reorder',
        prompt: 'Dramatik C2 cümlesini kur:',
        words: ['did', 'Little', 'suspect', 'they', 'the truth.'],
        answer: 'Little did they suspect the truth.',
        explanation: 'Little + did + özne + V1 + nesne.'
      }
    ]
  }
];
