window.GrammarData.units.B2 = [
  {
    id: 'b2-1',
    level: 'B2',
    title: 'Future Continuous & Future Perfect',
    subtitle: 'Gelecekte belirli bir anda sürüyor olacak veya tamamlanmış olacak eylemler',
    summary: 'Gelecekte belirli bir anda devam ediyor olacak eylemler için "will be + V-ing"; gelecekte belirli bir noktadan önce tamamlanmış olacak eylemler için "will have + V3" kullanılır.',
    formula: 'Future Cont: will be + V-ing (This time tomorrow...)\nFuture Perfect: will have + V3 (By 2030, by the end of...)',
    examples: [
      { en: 'This time next week, I will be lying on a beach.', tr: 'Gelecek hafta bu zamanlar sahilde uzanıyor olacağım.' },
      { en: 'By 5 p.m., we will have finished the entire presentation.', tr: 'Saat 5\'e kadar tüm sunumu bitirmiş olacağız.' }
    ],
    tip: '"By + gelecek zaman" (by Friday, by next year) gördüğünde aklına hemen Future Perfect (will have + V3) gelmeli!',
    questions: [
      {
        id: 'b2-1-q1', type: 'mcq',
        prompt: 'By the time you arrive tonight, I _____ dinner.',
        options: ['will cook', 'will have cooked', 'am cooking', 'will be cooked'],
        answer: 1,
        explanation: '"By the time you arrive" (sen varana kadar) tamamlanmış olma vurgusu yaptığı için Future Perfect -> will have cooked.'
      },
      {
        id: 'b2-1-q2', type: 'error_spot',
        prompt: 'Hatayı bul:',
        segments: ['Don\'t call at 8;', 'we', 'will be have', 'dinner then.'],
        wrongIndex: 2,
        correction: 'will be having',
        explanation: 'Future Continuous yapısı "will be + V-ing" şeklindedir: "will be having".'
      },
      {
        id: 'b2-1-q3', type: 'reorder',
        prompt: 'Cümleyi sıraya diz:',
        words: ['have', 'By 2028,', 'graduated', 'she will', 'from medical school.'],
        answer: 'By 2028, she will have graduated from medical school.',
        explanation: 'By + gelecek yıl, özne + will have + V3.'
      },
      {
        id: 'b2-1-q4', type: 'judge',
        prompt: 'Bu cümle doğru mu? "At 10 a.m. tomorrow, I will be sitting in an exam."',
        isCorrect: true,
        explanation: 'Doğru! Yarın saat 10\'da devam ediyor olacak bir eylem için Future Continuous kullanılır.'
      },
      {
        id: 'b2-1-q5', type: 'fill',
        prompt: 'Tamamla: "By next month, he _____ (work) here for ten years."',
        accepted: ['will have worked', 'will have been working'],
        explanation: 'Gelecekteki bir zamana kadar sürecek olan süreçte Future Perfect (Continuous) kullanılır.'
      }
    ]
  },
  {
    id: 'b2-2',
    level: 'B2',
    title: 'Third & Mixed Conditionals, Wish / If only',
    subtitle: 'Geçmiş pişmanlıklar ve karma koşul cümleleri',
    summary: 'Type 3 geçmişte gerçekleşmemiş olayların hayali sonucunu anlatır. Mixed Conditional ise geçmişteki bir koşulun bugünkü sonucunu (veya tersini) bağlar. "Wish / If only" pişmanlık ifade eder.',
    formula: 'Type 3: If + had + V3, would have + V3\nMixed: If + had + V3, would + V1 (now)\nWish (now): wish + V2 | Wish (past): wish + had + V3',
    examples: [
      { en: 'If I had studied harder, I would have passed the exam.', tr: 'Daha çok çalışsaydım sınavı geçerdim (ama geçmedim).' },
      { en: 'If she had taken that job, she would be rich now.', tr: 'O işi kabul etmiş olsaydı şimdi zengin olurdu (Mixed).' },
      { en: 'I wish I hadn\'t said that.', tr: 'Keşke bunu söylemeseydim.' }
    ],
    tip: '"I wish I would..." şikayet bildirir ("Keşke şu gürültüyü kessen!"), ama kendi kendin için genelde "I wish I could..." veya "I wish I had..." kullanılır.',
    questions: [
      {
        id: 'b2-2-q1', type: 'mcq',
        prompt: 'If we had left earlier, we _____ stuck in traffic right now.',
        options: ['wouldn\'t have been', 'wouldn\'t be', 'weren\'t', 'won\'t be'],
        answer: 1,
        explanation: 'Koşul geçmişte (had left), sonuç ise "right now" (şimdi) olduğu için Mixed Conditional -> wouldn\'t be.'
      },
      {
        id: 'b2-2-q2', type: 'error_spot',
        prompt: 'Hatayı bul:',
        segments: ['If you', 'would have told', 'me,', 'I would have helped you.'],
        wrongIndex: 1,
        correction: 'had told',
        explanation: '"If" yan cümlesinde "would have" kullanılmaz; Type 3\'te "had + V3" gerekir.'
      },
      {
        id: 'b2-2-q3', type: 'transform',
        prompt: '"I wish" ile geçmiş pişmanlığı ifade et: "I didn\'t buy that house." -> "I wish..."',
        accepted: ['I wish I had bought that house.', "I wish I'd bought that house."],
        explanation: 'Geçmişe yönelik pişmanlıkta "wish + Past Perfect (had bought)" kullanılır.'
      },
      {
        id: 'b2-2-q4', type: 'reorder',
        prompt: 'Type 3 cümleyi kur:',
        words: ['have', 'called', 'If I had', 'known,', 'I would', 'you.'],
        answer: 'If I had known, I would have called you.',
        explanation: 'If + had + V3, would have + V3.'
      },
      {
        id: 'b2-2-q5', type: 'match',
        prompt: 'Cümleleri türleriyle eşleştir:',
        pairs: [
          ['If I had studied, I would have passed.', 'Type 3 (Geçmiş)'],
          ['If I had slept earlier, I wouldn\'t be tired now.', 'Mixed Conditional'],
          ['I wish I spoke French.', 'Şimdiki Dilek'],
          ['If only I hadn\'t lost my keys.', 'Geçmiş Pişmanlık']
        ],
        explanation: 'Zaman referanslarına dikkat ederek Type 3, Mixed ve Wish ayrımı.'
      }
    ]
  },
  {
    id: 'b2-3',
    level: 'B2',
    title: 'Modals of Deduction (Present & Past)',
    subtitle: 'must have, can\'t have, might have, should have',
    summary: 'Kanıta dayalı çıkarım yaparken kesin olumluda "must", kesin olumsuzda "can\'t / couldn\'t", olasılıkta "may/might/could" kullanırız. Geçmiş çıkarımlarda sonuna "have + V3" eklenir.',
    formula: 'Şimdi: must / can\'t / might + V1\nGeçmiş: must have / can\'t have / might have + V3\nPişmanlık/Eleştiri: should have + V3 (yapmalıydın)',
    examples: [
      { en: 'The ground is wet. It must have rained last night.', tr: 'Yer ıslak. Dün gece yağmur yağmış olmalı.' },
      { en: 'You can\'t have seen Ali; he is in Germany.', tr: 'Ali\'yi görmüş olamazsın; o Almanya\'da.' },
      { en: 'You should have told me the truth.', tr: 'Bana gerçeği söylemeliydin (ama söylemedin).' }
    ],
    tip: 'Çıkarım yaparken "mustn\'t have" KULLANILMAZ! Kesin olumsuz çıkarım her zaman "can\'t have V3" veya "couldn\'t have V3" ile yapılır.',
    questions: [
      {
        id: 'b2-3-q1', type: 'mcq',
        prompt: 'She isn\'t answering her phone. She _____ asleep.',
        options: ['mustn\'t be', 'might be', 'can\'t have been', 'should be'],
        answer: 1,
        explanation: 'Olasılık çıkarımı: uyuyor olabilir -> "might be".'
      },
      {
        id: 'b2-3-q2', type: 'error_spot',
        prompt: 'Hatayı bul:',
        segments: ['He', 'mustn\'t have', 'stolen the money;', 'he was with me all day.'],
        wrongIndex: 1,
        correction: 'can\'t have (veya couldn\'t have)',
        explanation: 'Geçmişe yönelik "yapmış olamaz" çıkarımı "can\'t have + V3" ile yapılır.'
      },
      {
        id: 'b2-3-q3', type: 'judge',
        prompt: 'Bu cümle "yapmalıydın ama yapmadın" anlamı taşır mı? "You should have checked the email."',
        isCorrect: true,
        explanation: 'Doğru! "should have + V3" geçmişte yapılmamış doğru bir davranışı/pişmanlığı ifade eder.'
      },
      {
        id: 'b2-3-q4', type: 'reorder',
        prompt: 'Geçmiş çıkarım cümlesi kur:',
        words: ['have', 'forgotten', 'They', 'must', 'our appointment.'],
        answer: 'They must have forgotten our appointment.',
        explanation: 'Özne + must have + V3 + nesne.'
      },
      {
        id: 'b2-3-q5', type: 'fill',
        prompt: 'Tamamla: "I failed. I _____ (study) harder last week." (eleştiri/pişmanlık)',
        accepted: ['should have studied'],
        explanation: 'Geçmişte yapılmamış pişmanlık -> should have studied.'
      }
    ]
  },
  {
    id: 'b2-4',
    level: 'B2',
    title: 'Non-Defining Relative Clauses',
    subtitle: 'Virgüllü ek bilgi cümlecikleri ve tüm cümleyi niteleyen "which"',
    summary: 'İsmi zaten bilinen bir şeye virgüller arasında ek bilgi verirken Non-Defining Relative Clause kullanılır. Bu yapıda "that" KULLANILMAZ ve zamir atılamaz.',
    formula: 'İsim, who/which/whose/where ..., yüklem.\nTüm cümleyi niteleme: ..., which + yüklem.',
    examples: [
      { en: 'My brother, who lives in Canada, is visiting us.', tr: 'Kanada\'da yaşayan erkek kardeşim bizi ziyaret ediyor (tek kardeşim var).' },
      { en: 'He arrived two hours late, which annoyed everyone.', tr: 'İki saat geç geldi, ki bu herkesi sinirlendirdi.' }
    ],
    tip: 'Virgülden sonra ASLA "that" gelmez! ("My car, that is red..." YANLIŞ -> "My car, which is red..." DOĞRU).',
    questions: [
      {
        id: 'b2-4-q1', type: 'mcq',
        prompt: 'Izmir, _____ is famous for its coastline, attracts millions of tourists.',
        options: ['that', 'which', 'where', 'who'],
        answer: 1,
        explanation: 'Virgülden sonra cansız/yer özne olarak "which" kullanılır; "that" kullanılamaz.'
      },
      {
        id: 'b2-4-q2', type: 'error_spot',
        prompt: 'Hatayı bul:',
        segments: ['She passed all her exams,', 'that', 'made her parents', 'extremely proud.'],
        wrongIndex: 1,
        correction: 'which',
        explanation: 'Önceki cümlenin tamamını nitelemek için virgülden sonra sadece "which" kullanılır.'
      },
      {
        id: 'b2-4-q3', type: 'judge',
        prompt: 'Bu cümle doğru mu? "Einstein, who developed relativity, was born in Germany."',
        isCorrect: true,
        explanation: 'Doğru! Özel isim (Einstein) zaten belirli olduğu için virgüllü "who" ek bilgi verir.'
      },
      {
        id: 'b2-4-q4', type: 'reorder',
        prompt: 'Cümleyi kur:',
        words: ['which', 'He forgot', 'my birthday,', 'was', 'really upsetting.'],
        answer: 'He forgot my birthday, which was really upsetting.',
        explanation: 'Cümle + virgül + which + yüklem.'
      }
    ]
  },
  {
    id: 'b2-5',
    level: 'B2',
    title: 'Advanced Passive & Causative (Ettirgen)',
    subtitle: 'have/get something done ve "it is said that..." yapıları',
    summary: 'Bir işi kendimiz değil başkasına yaptırdığımızda "have/get + nesne + V3" (Causative) kullanırız. Söylenti/rapor pasifinde ise "It is believed that..." veya "He is said to..." kullanılır.',
    formula: 'Causative: have/get + something + V3\nImpersonal Passive: It is said that... / Özne + is said + to V1 (to have V3)',
    examples: [
      { en: 'I had my hair cut yesterday.', tr: 'Dün saçımı kestirdim (berbere).' },
      { en: 'She is believed to have left the country.', tr: 'Ülkeden ayrıldığına inanılıyor.' }
    ],
    tip: '"I cut my hair" = kendi kendime kestim. "I had my hair cut" = kuaföre kestirdim! Sıra çok önemli: have + NESNE + V3.',
    questions: [
      {
        id: 'b2-5-q1', type: 'mcq',
        prompt: 'We need to _____ our roof _____ before winter.',
        options: ['have / repair', 'have / repaired', 'get / repairing', 'make / repaired'],
        answer: 1,
        explanation: 'Ettirgen yapı: have + nesne (our roof) + V3 (repaired).'
      },
      {
        id: 'b2-5-q2', type: 'transform',
        prompt: 'Personal Passive\'e çevir: "People say that he is a genius." -> "He is said..."',
        accepted: ['He is said to be a genius.'],
        explanation: 'Şimdiki zamanlı aktarımda: Özne + is said + to + V1 (to be).'
      },
      {
        id: 'b2-5-q3', type: 'error_spot',
        prompt: 'Hatayı bul:',
        segments: ['She', 'got', 'repaired her phone', 'at the mall.'],
        wrongIndex: 2,
        correction: 'her phone repaired',
        explanation: 'Causative\'de nesne (her phone) V3\'ten (repaired) ÖNCE gelmelidir.'
      },
      {
        id: 'b2-5-q4', type: 'reorder',
        prompt: 'Cümleyi kur:',
        words: ['my car', 'every', 'I have', 'six months.', 'serviced'],
        answer: 'I have my car serviced every six months.',
        explanation: 'I have + my car + serviced + zaman.'
      }
    ]
  },
  {
    id: 'b2-6',
    level: 'B2',
    title: 'Gerunds vs. Infinitives (Anlam Değiştiren Fiiller)',
    subtitle: 'remember, forget, stop, try, regret fiillerinde anlam farkı',
    summary: 'Bazı fiiller hem V-ing hem de to V1 alır ama anlamları tamamen değişir. Genelde V-ing geçmişe/deneyime, to V1 ise geleceğe/amaçlanan göreve işaret eder.',
    formula: 'remember/forget + V-ing (geçmiş anı) vs. + to V1 (görev)\nstop + V-ing (bırakmak) vs. + to V1 (yapmak için durmak)\ntry + V-ing (denemek/test) vs. + to V1 (çabalamak)',
    examples: [
      { en: 'I stopped smoking.', tr: 'Sigara içmeyi bıraktım.' },
      { en: 'I stopped to smoke.', tr: 'Sigara içmek için durdum.' },
      { en: 'I remember locking the door.', tr: 'Kapıyı kilitlediğimi hatırlıyorum (geçmiş).' }
    ],
    tip: '"Regret + V-ing" geçmişte yaptığın bir şeyden pişman olmak; "Regret + to V1" ise kötü bir haberi şimdi vereceği için üzgün olmak ("We regret to inform you...") demektir.',
    questions: [
      {
        id: 'b2-6-q1', type: 'mcq',
        prompt: 'Please remember _____ the lights before you leave.',
        options: ['turning off', 'to turn off', 'turn off', 'turned off'],
        answer: 1,
        explanation: 'Gelecekte yapılacak bir görevi hatırlama -> "remember to turn off".'
      },
      {
        id: 'b2-6-q2', type: 'mcq',
        prompt: 'The computer froze, so I tried _____ it, and it worked!',
        options: ['restarting', 'to restart', 'restart', 'restarted'],
        answer: 0,
        explanation: 'Çözüm amaçlı bir yöntemi deneme/test etme -> "tried restarting".'
      },
      {
        id: 'b2-6-q3', type: 'match',
        prompt: 'Cümleleri doğru Türkçe anlamlarıyla eşleştir:',
        pairs: [
          ['I forgot to call him.', 'Onu aramayı unuttum (aramadım).'],
          ['I\'ll never forget meeting him.', 'Onunla tanıştığımı asla unutmayacağım.'],
          ['He stopped talking.', 'Konuşmayı kesti.'],
          ['He stopped to talk.', 'Konuşmak için durdu.']
        ],
        explanation: 'To V1 görev/amaç, V-ing deneyim/eylemin kendisidir.'
      },
      {
        id: 'b2-6-q4', type: 'judge',
        prompt: 'Bu cümle "Artık kahve içmeyi bıraktı" demek için doğru mu? "He stopped to drink coffee."',
        isCorrect: false,
        explanation: 'Yanlış! "Stopped to drink" = içmek için durdu demektir. Bırakmak için "He stopped drinking coffee." denir.'
      }
    ]
  }
];
