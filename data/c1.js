window.GrammarData.units.C1 = [
  {
    id: 'c1-1',
    level: 'C1',
    title: 'Inversion (Devrik Cümle Yapıları)',
    subtitle: 'Olumsuz zarflarla vurgu: Never, Seldom, Not only, Under no circumstances',
    summary: 'Resmi ve edebi İngilizcede vurguyu artırmak için olumsuz veya kısıtlayıcı zarf cümlenin başına alınır; ardından soru cümlesi gibi "Yardımcı Fiil + Özne + Ana Fiil" sırası gelir.',
    formula: 'Never / Seldom / Rarely + Aux + Özne + Fiil\nNot only + Aux + Özne + V1, but also...\nUnder no circumstances / At no time + Aux + Özne + V1',
    examples: [
      { en: 'Never have I seen such a breathtaking view.', tr: 'Hayatımda hiç bu kadar nefes kesici bir manzara görmedim.' },
      { en: 'Not only did she win the race, but she also broke the record.', tr: 'Sadece yarışı kazanmakla kalmadı, rekoru da kırdı.' },
      { en: 'Under no circumstances should you open this door.', tr: 'Hiçbir koşulda bu kapıyı açmamalısın.' }
    ],
    tip: '"Only after / Only when / Only if" ile başlayan cümlelerde devriklik İLK cümlecikte değil, ANA cümlecikte (ikinci kısımda) yapılır!',
    questions: [
      {
        id: 'c1-1-q1', type: 'mcq',
        prompt: 'Seldom _____ such a dedicated team of researchers.',
        options: ['I have met', 'have I met', 'did I met', 'I met'],
        answer: 1,
        explanation: '"Seldom" cümle başında olduğu için devrik yapı (have + I + met) gerekir.'
      },
      {
        id: 'c1-1-q2', type: 'error_spot',
        prompt: 'Hatayı bul:',
        segments: ['Only after', 'did the guests leave', 'could we', 'finally relax.'],
        wrongIndex: 1,
        correction: 'the guests left',
        explanation: '"Only after" yapısında devriklik ana cümlede ("could we") yapılır; ilk cümle düz kalır ("the guests left").'
      },
      {
        id: 'c1-1-q3', type: 'transform',
        prompt: 'Cümleyi "Never" ile başlatarak devrik yap: "I have never heard a worse excuse." -> "Never..."',
        accepted: ['Never have I heard a worse excuse.'],
        explanation: 'Never + have + I + heard a worse excuse.'
      },
      {
        id: 'c1-1-q4', type: 'reorder',
        prompt: 'Devrik cümleyi kur:',
        words: ['must', 'At no time', 'leave', 'passengers', 'their seats.'],
        answer: 'At no time must passengers leave their seats.',
        explanation: 'At no time + modal (must) + özne + V1.'
      }
    ]
  },
  {
    id: 'c1-2',
    level: 'C1',
    title: 'Cleft Sentences & Emphasis (Vurgu Cümleleri)',
    subtitle: 'It is... that / What... is / All... is yapıları',
    summary: 'Cümledeki belirli bir ögeyi (özne, nesne, zaman) öne çıkarmak için Cleft (bölünmüş) cümleler kullanılır.',
    formula: 'It-Cleft: It is/was [X] that/who ...\nWh-Cleft: What [özne + fiil] is/was [X]\nAll-Cleft: All I want/need is ...',
    examples: [
      { en: 'It was his attitude that bothered me, not his words.', tr: 'Beni rahatsız eden sözleri değil, tavrıydı.' },
      { en: 'What we need right now is a clear strategy.', tr: 'Şu an ihtiyacımız olan şey net bir strateji.' }
    ],
    tip: '"What" ile başlayan cleft cümle tekil özne sayılır ve fiili genelde "is/was" olur.',
    questions: [
      {
        id: 'c1-2-q1', type: 'mcq',
        prompt: '_____ I really appreciate is your honesty.',
        options: ['That', 'What', 'Which', 'It'],
        answer: 1,
        explanation: '"Takdir ettiğim şey..." anlamında Wh-cleft başlangıcı "What"tır.'
      },
      {
        id: 'c1-2-q2', type: 'transform',
        prompt: '"Ahmet"i vurgulayarak It-cleft yap: "Ahmet broke the vase." -> "It was..."',
        accepted: ['It was Ahmet who broke the vase.', 'It was Ahmet that broke the vase.'],
        explanation: 'It was + vurgulanan kişi + who/that + yüklem.'
      },
      {
        id: 'c1-2-q3', type: 'reorder',
        prompt: 'Cleft cümleyi kur:',
        words: ['a short break.', 'is', 'All', 'I need', 'right now'],
        answer: 'All I need right now is a short break.',
        explanation: 'All + özne + fiil + is + vurgulanan öge.'
      },
      {
        id: 'c1-2-q4', type: 'judge',
        prompt: 'Bu cümle gramer açısından doğru mu? "It is in Ankara where the treaty was signed."',
        isCorrect: false,
        explanation: 'Standart It-cleft yapısında "where" yerine "that" kullanılır: "It is in Ankara that the treaty was signed."'
      }
    ]
  },
  {
    id: 'c1-3',
    level: 'C1',
    title: 'Participle Clauses & Reduced Relatives',
    subtitle: 'V-ing, V3 ve Having + V3 ile cümle kısaltma',
    summary: 'Aynı özneye sahip yan cümleleri veya relative clause\'ları kısaltarak daha akıcı ve akademik cümleler kurarız. Etken ise V-ing, edilgen ise V3, daha önce gerçekleşmişse Having + V3 kullanılır.',
    formula: 'Etken: Walking down the street, I saw him.\nEdilgen: Built in 1920, the house still stands.\nÖncelik: Having finished his work, he went home.',
    examples: [
      { en: 'Having missed the last train, we had to take a taxi.', tr: 'Son treni kaçırdığımız için taksi tutmak zorunda kaldık.' },
      { en: 'Written in 1949, "1984" remains relevant today.', tr: '1949\'da yazılan "1984" bugün hala geçerliliğini koruyor.' }
    ],
    tip: 'Dangling Participle tuzağı! Kısaltılan fiilin öznesi ile ana cümlenin öznesi AYNI olmalıdır. "Walking down the street, the tree fell on me" -> ağacın yürüdüğü anlamına gelir, YANLIŞTIR!',
    questions: [
      {
        id: 'c1-3-q1', type: 'mcq',
        prompt: '_____ the instructions carefully, she assembled the desk in 20 minutes.',
        options: ['Having read', 'Having been read', 'Read', 'To reading'],
        answer: 0,
        explanation: 'Önce talimatları okudu (etken ve öncelikli) -> "Having read".'
      },
      {
        id: 'c1-3-q2', type: 'error_spot',
        prompt: 'Dangling participle hatasını bul:',
        segments: ['Driving through', 'the forest,', 'a deer', 'suddenly appeared in front of us.'],
        wrongIndex: 2,
        correction: 'we suddenly saw a deer',
        explanation: 'Ormanda araba süren "a deer" (geyik) değildir; ana cümle öznesi "we" olmalıdır.'
      },
      {
        id: 'c1-3-q3', type: 'transform',
        prompt: 'Participle clause ile kısalt: "Because he was exhausted, he fell asleep." -> "Exhausted..."',
        accepted: ['Exhausted, he fell asleep.'],
        explanation: 'Edilgen/sıfat durumlarında "Being" atılabilir: "Exhausted, he fell asleep."'
      },
      {
        id: 'c1-3-q4', type: 'reorder',
        prompt: 'Cümleyi kur:',
        words: ['in 1889,', 'Designed', 'the Eiffel Tower', 'attracts millions.'],
        answer: 'Designed in 1889, the Eiffel Tower attracts millions.',
        explanation: 'Edilgen kısaltma (V3) + ana cümle.'
      }
    ]
  },
  {
    id: 'c1-4',
    level: 'C1',
    title: 'Subjunctive & Unreal Past',
    subtitle: 'Resmi dilek/gereklilik kipleri ve It\'s high time / Would rather',
    summary: 'Resmi öneri ve gereklilik ifadelerinden sonra (suggest, insist, essential) fiil tüm öznelerde yalın (V1) kalır. "It\'s high time" ve "would rather (başkası için)" Past Simple alır.',
    formula: 'It is essential/vital that + Özne + (should) + V1 (yalın!)\nIt\'s (high) time + Özne + V2\nI\'d rather + Özne + V2',
    examples: [
      { en: 'The doctor insisted that he stay in bed.', tr: 'Doktor onun yatakta kalmasında ısrar etti (stays değil, stay!).' },
      { en: 'It\'s high time we addressed this issue.', tr: 'Bu sorunu ele almamızın vakti çoktan geldi.' },
      { en: 'I\'d rather you didn\'t smoke in here.', tr: 'Burada sigara içmemeni tercih ederim.' }
    ],
    tip: 'Subjunctive\'de olumsuz yaparken "doesn\'t/don\'t" değil, doğrudan "not + V1" kullanılır: "It is vital that she not be late."',
    questions: [
      {
        id: 'c1-4-q1', type: 'mcq',
        prompt: 'The committee recommended that the policy _____ immediately.',
        options: ['is revised', 'be revised', 'was revised', 'will be revised'],
        answer: 1,
        explanation: '"Recommend that..." ardından Subjunctive edilgen yalın yapı gelir: "be revised".'
      },
      {
        id: 'c1-4-q2', type: 'error_spot',
        prompt: 'Hatayı bul:',
        segments: ['It is', 'high time', 'the government', 'takes action on pollution.'],
        wrongIndex: 3,
        correction: 'took',
        explanation: '"It\'s high time" kalıbı geçmiş zaman fiili (Unreal Past: took) gerektirir.'
      },
      {
        id: 'c1-4-q3', type: 'judge',
        prompt: 'Bu resmi cümle doğru mu? "It is imperative that every applicant submit their form by Friday."',
        isCorrect: true,
        explanation: 'Doğru! Subjunctive yapıda "every applicant" tekil olsa da fiil -s almaz (submit).'
      },
      {
        id: 'c1-4-q4', type: 'fill',
        prompt: 'Tamamla: "I\'d rather you _____ (tell) me earlier." (geçmiş tercih)',
        accepted: ['had told', "'d told"],
        explanation: 'Başkasının geçmişteki bir eylemi için "would rather + Özne + had V3" kullanılır.'
      }
    ]
  },
  {
    id: 'c1-5',
    level: 'C1',
    title: 'Advanced Conditionals (Inverted & Alternatives to If)',
    subtitle: 'Were I to..., Had it not been for..., Should you..., But for',
    summary: 'Resmi İngilizcede "if" kelimesini atıp yardımcı fiili başa alarak koşul kurabiliriz. Ayrıca "But for" (olmasaydı), "Provided that" (şartıyla) gibi bağlaçlar kullanılır.',
    formula: 'Type 1: Should + Özne + V1, ...\nType 2: Were + Özne + to V1, ...\nType 3: Had + Özne + (not) + V3, ...\nBut for + İsim (Noun), would/would have...',
    examples: [
      { en: 'Had it not been for your help, I would have failed.', tr: 'Yardımın olmasaydı başarısız olurdum.' },
      { en: 'Should you need any assistance, please contact us.', tr: 'Herhangi bir yardıma ihtiyacınız olursa lütfen bize ulaşın.' },
      { en: 'Were they to accept the deal, profits would soar.', tr: 'Anlaşmayı kabul etselerdi kârlar fırlar­dı.' }
    ],
    tip: '"If"siz devrik Type 3\'te kısaltma ("Hadn\'t it been...") KULLANILMAZ! "Had it not been..." şeklinde açık yazılmalıdır.',
    questions: [
      {
        id: 'c1-5-q1', type: 'mcq',
        prompt: '_____ the firefighter\'s quick response, the building would have burned down.',
        options: ['If not', 'But for', 'Unless', 'Provided that'],
        answer: 1,
        explanation: 'İsim öbeği ("the firefighter\'s quick response") ile "olmasaydı" anlamını "But for" verir.'
      },
      {
        id: 'c1-5-q2', type: 'transform',
        prompt: '"If"i atarak devrik yap: "If I had known the truth, I would have acted differently."',
        accepted: ['Had I known the truth, I would have acted differently.'],
        explanation: 'If + had -> Had + Özne + V3.'
      },
      {
        id: 'c1-5-q3', type: 'error_spot',
        prompt: 'Resmi devrik koşuldaki hatayı bul:',
        segments: ['Hadn\'t', 'she', 'arrived on time,', 'we would have missed the flight.'],
        wrongIndex: 0,
        correction: 'Had she not',
        explanation: 'Devrik koşullarda olumsuzluk özneden sonra gelir: "Had she not arrived...".'
      },
      {
        id: 'c1-5-q4', type: 'reorder',
        prompt: 'Resmi Type 1 koşul cümlesi kur:',
        words: ['any questions,', 'Should', 'feel free', 'you have', 'to ask.'],
        answer: 'Should you have any questions, feel free to ask.',
        explanation: 'Should + özne + V1, emir cümlesi.'
      }
    ]
  }
];
