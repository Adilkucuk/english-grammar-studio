window.GrammarData.units.A2 = [
  {
    id: 'a2-1',
    level: 'A2',
    title: 'Past Continuous & When / While',
    subtitle: 'Geçmişte devam eden eylemler ve kesintiye uğrayan olaylar',
    summary: 'Geçmişte belirli bir anda yapılmakta olan eylemler için "was/were + V-ing" kullanılır. Uzun eylem sürerken (Past Continuous) araya giren kısa olay (Past Simple) "when" ile bağlanır.',
    formula: 'was / were + V-ing\nWhile + Past Continuous, Past Simple\nWhen + Past Simple, Past Continuous',
    examples: [
      { en: 'I was reading a book when the phone rang.', tr: 'Telefon çaldığında kitap okuyordum.' },
      { en: 'While they were walking home, it started to snow.', tr: 'Eve yürürlerken kar yağmaya başladı.' }
    ],
    tip: '"While" genelde devam eden uzun eylemden (was/were + V-ing), "when" ise genelde aniden olan kısa eylemden (V2) önce gelir.',
    questions: [
      {
        id: 'a2-1-q1', type: 'mcq',
        prompt: 'While I _____ dinner, my friend _____ at the door.',
        options: ['cooked / was knocking', 'was cooking / knocked', 'was cooking / was knocking', 'cook / knocked'],
        answer: 1,
        explanation: 'Yemek pişirme uzun sürüyordu (was cooking), kapı çalması anlık kesintidir (knocked).'
      },
      {
        id: 'a2-1-q2', type: 'error_spot',
        prompt: 'Hatalı bölümü işaretle:',
        segments: ['They', 'was', 'watching a movie', 'at 9 p.m. last night.'],
        wrongIndex: 1,
        correction: 'were',
        explanation: '"They" çoğul özne olduğu için "was" değil "were" kullanılır.'
      },
      {
        id: 'a2-1-q3', type: 'reorder',
        prompt: 'Cümleyi sıraya diz:',
        words: ['driving', 'saw', 'the accident.', 'when I', 'I was'],
        answer: 'I was driving when I saw the accident.',
        explanation: 'Sürme eylemi devam ederken (was driving) kaza görüldü (saw).'
      },
      {
        id: 'a2-1-q4', type: 'judge',
        prompt: 'Bu cümle doğru mu? "What were you doing when I called you?"',
        isCorrect: true,
        explanation: 'Doğru! Geçmişte belirli bir andaki devam eden eylem soruluyor.'
      },
      {
        id: 'a2-1-q5', type: 'fill',
        prompt: 'Boşluğu doldur: "She fell asleep _____ she was studying."',
        accepted: ['while', 'as'],
        explanation: 'Devam eden eylem (was studying) önünde "while" veya "as" kullanılır.'
      }
    ]
  },
  {
    id: 'a2-2',
    level: 'A2',
    title: 'Gelecek Zamanlar: Will vs. Going to',
    subtitle: 'Planlı gelecek, anlık kararlar ve kanıta dayalı tahminler',
    summary: 'Önceden planlanmış niyetler ve elde kanıt olan tahminler için "be going to + V1" kullanılır. Konuşma anında verilen kararlar, sözler ve genel tahminler için "will + V1" kullanılır.',
    formula: 'Plan / Kanıt: am/is/are + going to + V1\nAnlık Karar / Söz: will (\'ll) / won\'t + V1',
    examples: [
      { en: 'Look at those dark clouds! It is going to rain.', tr: 'Şu kara bulutlara bak! Yağmur yağacak (kanıt var).' },
      { en: 'Oh, you forgot your wallet? Don\'t worry, I\'ll pay.', tr: 'Cüzdanını mı unuttun? Merak etme, ben öderim (anlık karar).' }
    ],
    tip: 'Kesinleşmiş randevu ve biletli seyahatlerde Present Continuous da gelecek anlamında kullanılır: "I am flying to London tomorrow."',
    questions: [
      {
        id: 'a2-2-q1', type: 'mcq',
        prompt: 'A: "The phone is ringing!" B: "I _____ it."',
        options: ['am going to answer', 'will answer', 'answer', 'am answering'],
        answer: 1,
        explanation: 'Konuşma anında verilen spontane bir karar olduğu için "will answer" kullanılır.'
      },
      {
        id: 'a2-2-q2', type: 'mcq',
        prompt: 'We bought our tickets yesterday. We _____ to Antalya next Friday.',
        options: ['will fly', 'are going to fly', 'flew', 'fly'],
        answer: 1,
        explanation: 'Biletler önceden alınmış, yani planlanmış bir niyet var -> "are going to fly" (veya are flying).'
      },
      {
        id: 'a2-2-q3', type: 'error_spot',
        prompt: 'Hatayı bul:',
        segments: ['I think', 'she', 'will', 'passes', 'the driving test.'],
        wrongIndex: 3,
        correction: 'pass',
        explanation: '"Will" modalından sonra fiil yalın (pass) gelmelidir.'
      },
      {
        id: 'a2-2-q4', type: 'transform',
        prompt: 'Cümleyi "won\'t" kullanarak olumsuz yap: "He will tell anyone."',
        accepted: ["He won't tell anyone.", "He will not tell anyone."],
        explanation: '"Will not" kısaltması "won\'t" şeklindedir.'
      },
      {
        id: 'a2-2-q5', type: 'match',
        prompt: 'Durumları uygun gelecek yapısıyla eşleştir:',
        pairs: [
          ['Kara bulutları görünce', 'It\'s going to rain.'],
          ['Kapı çaldığında', 'I\'ll open it.'],
          ['Söz verirken', 'I won\'t be late again.'],
          ['Yaz tatili planı', 'We\'re going to visit Rome.']
        ],
        explanation: 'Kanıt ve planlarda going to; anlık tepki ve sözlerde will kullanılır.'
      }
    ]
  },
  {
    id: 'a2-3',
    level: 'A2',
    title: 'Countable / Uncountable & Quantifiers',
    subtitle: 'some, any, much, many, a lot of, a few, a little',
    summary: 'İngilizcede bazı isimler sayılamaz (water, money, information, advice, luggage) ve çoğul -s almaz. Sayılabilenlerle many/a few, sayılamayanlarla much/a little kullanılır.',
    formula: 'Sayılabilen (Çoğul): many, a few, several\nSayılamayan (Tekil): much, a little\nHer ikisi: some (+), any (-/?), a lot of',
    examples: [
      { en: 'Can you give me some advice?', tr: 'Bana biraz tavsiye verebilir misin? (advices YANLIŞ)' },
      { en: 'We don\'t have much time left.', tr: 'Fazla vaktimiz kalmadı.' }
    ],
    tip: '"Information, advice, furniture, luggage, news, homework" İngilizcede sayılamazdır! Asla "informations" veya "an advice" deme; "a piece of advice" diyebilirsin.',
    questions: [
      {
        id: 'a2-3-q1', type: 'error_spot',
        prompt: 'İngilizcede sık yapılan bu hatayı bul:',
        segments: ['The teacher', 'gave us', 'many useful', 'informations.'],
        wrongIndex: 3,
        correction: 'information (veya much/a lot of information)',
        explanation: '"Information" sayılamayan isimdir, çoğul "-s" almaz ve "many" ile kullanılmaz.'
      },
      {
        id: 'a2-3-q2', type: 'mcq',
        prompt: 'There are _____ apples in the basket, so we can make a small pie.',
        options: ['a little', 'a few', 'much', 'any'],
        answer: 1,
        explanation: '"Apples" sayılabilen çoğul bir isimdir ve olumlu cümlede "birkaç" anlamında "a few" kullanılır.'
      },
      {
        id: 'a2-3-q3', type: 'judge',
        prompt: 'Bu soru cümlesi doğal mı? "Would you like some tea?"',
        isCorrect: true,
        explanation: 'Doğru! Normalde sorularda "any" kullanılır ama ikram/rica sorularında ("Would you like...?") "some" kullanılır.'
      },
      {
        id: 'a2-3-q4', type: 'reorder',
        prompt: 'Soru cümlesi oluştur:',
        words: ['do', 'How', 'you', 'much', 'need?', 'sugar'],
        answer: 'How much sugar do you need?',
        explanation: 'Sayılamayan isimlerin miktarını "How much + isim" ile sorarız.'
      },
      {
        id: 'a2-3-q5', type: 'fill',
        prompt: 'Boşluğu tamamla: "I have _____ (biraz) money, enough for a coffee."',
        accepted: ['a little', 'some'],
        explanation: '"Money" sayılamaz olduğu için "biraz" anlamında "a little" veya "some" kullanılır.'
      }
    ]
  },
  {
    id: 'a2-4',
    level: 'A2',
    title: 'Comparatives, Superlatives & Too / Enough',
    subtitle: 'Karşılaştırma, en üstünlük derecesi ve yeterlilik',
    summary: 'İki şeyi karşılaştırırken kısa sıfatlara -er + than, uzunlara more + sıfat + than gelir. En üstünlükte the + -est / the most kullanılır.',
    formula: 'Comparative: adj-er / more adj + than\nSuperlative: the adj-est / the most adj\ntoo + adj (gereğinden fazla) | adj + enough (yeterince)',
    examples: [
      { en: 'Istanbul is much larger than Ankara.', tr: 'İstanbul Ankara\'dan çok daha büyüktür.' },
      { en: 'This is the best book I have ever read.', tr: 'Bu şimdiye kadar okuduğum en iyi kitap.' },
      { en: 'The tea is too hot to drink.', tr: 'Çay içmek için fazla sıcak.' }
    ],
    tip: 'Düzensizlere dikkat: good -> better -> the best | bad -> worse -> the worst | far -> farther/further. "More better" kesinlikle YANLIŞTIR! Ayrıca "enough" sıfattan SONRA gelir: "tall enough", isimden ÖNCE gelir: "enough money".',
    questions: [
      {
        id: 'a2-4-q1', type: 'error_spot',
        prompt: 'Cümledeki hatayı bul:',
        segments: ['Your English', 'is', 'more better', 'than last year.'],
        wrongIndex: 2,
        correction: 'better (veya much better)',
        explanation: '"Better" zaten karşılaştırma halidir; önüne "more" gelmez.'
      },
      {
        id: 'a2-4-q2', type: 'mcq',
        prompt: 'He isn\'t _____ to reach the top shelf.',
        options: ['enough tall', 'tall enough', 'too tall', 'taller enough'],
        answer: 1,
        explanation: '"Enough" sıfatlardan SONRA gelir: "tall enough".'
      },
      {
        id: 'a2-4-q3', type: 'transform',
        prompt: '"As ... as" kullanarak aynı anlamı ver: "Ali is taller than Can." -> "Can isn\'t..."',
        accepted: ['Can isn\'t as tall as Ali.', 'Can is not as tall as Ali.', 'Can isn\'t so tall as Ali.'],
        explanation: 'Eşitsizlikte "isn\'t as + sıfat + as" kalıbı kullanılır.'
      },
      {
        id: 'a2-4-q4', type: 'reorder',
        prompt: 'Sıralayarak cümle kur:',
        words: ['the', 'expensive', 'most', 'watch', 'This is', 'in the shop.'],
        answer: 'This is the most expensive watch in the shop.',
        explanation: 'Uzun sıfatlarda superlative: the + most + sıfat.'
      },
      {
        id: 'a2-4-q5', type: 'judge',
        prompt: 'Bu cümle doğru mu? "She is the smarter student in the class."',
        isCorrect: false,
        explanation: 'Yanlış! Bir grup içinde en üstünlük belirtirken "-est" gerekir: "the smartest student".'
      }
    ]
  },
  {
    id: 'a2-5',
    level: 'A2',
    title: 'Present Perfect Simple',
    subtitle: 'Hayat deneyimleri ve etkisi süren geçmiş (ever, never, just, yet, for, since)',
    summary: 'Zamanı belirtilmeyen hayat deneyimleri, yeni bitmiş olaylar (just/already) ve geçmişte başlayıp hala süren durumlar için "have/has + V3" kullanılır.',
    formula: 'Özne + have / has + V3 (Past Participle)\nfor + süre (for 3 years) | since + başlangıç noktası (since 2023)',
    examples: [
      { en: 'Have you ever been to Japan?', tr: 'Hiç Japonya\'da bulundun mu?' },
      { en: 'I have lived in Bursa for five years.', tr: 'Beş yıldır Bursa\'da yaşıyorum.' },
      { en: 'She hasn\'t finished her project yet.', tr: 'Projesini henüz bitirmedi.' }
    ],
    tip: '"Yet" sadece olumsuz ve soru cümlelerinin SONUNDA kullanılır. "Already" ve "just" genelde have/has ile V3 arasına girer.',
    questions: [
      {
        id: 'a2-5-q1', type: 'mcq',
        prompt: 'We have known each other _____ university.',
        options: ['for', 'since', 'during', 'ago'],
        answer: 1,
        explanation: '"University" bir başlangıç noktasıdır, süre değildir -> "since university".'
      },
      {
        id: 'a2-5-q2', type: 'error_spot',
        prompt: 'Hatayı bul:',
        segments: ['Has', 'she', 'ever', 'saw', 'the Northern Lights?'],
        wrongIndex: 3,
        correction: 'seen',
        explanation: 'Present Perfect\'te fiilin 3. hali (V3) kullanılır: see -> saw -> seen.'
      },
      {
        id: 'a2-5-q3', type: 'reorder',
        prompt: 'Doğru cümleyi kur:',
        words: ['already', 'have', 'I', 'my lunch.', 'eaten'],
        answer: 'I have already eaten my lunch.',
        explanation: '"Already" yardımcı fiil (have) ile ana fiil (eaten) arasına gelir.'
      },
      {
        id: 'a2-5-q4', type: 'match',
        prompt: 'Zaman zarflarını doğru kullanımla eşleştir:',
        pairs: [
          ['since', '2020 / last Monday'],
          ['for', 'two hours / a long time'],
          ['yet', 'soru ve olumsuz cümle sonu'],
          ['just', 'az önce anlamında V3 önü']
        ],
        explanation: 'Since başlangıç, for süre bildirir; yet cümle sonunda, just fiil önünde yer alır.'
      },
      {
        id: 'a2-5-q5', type: 'judge',
        prompt: 'Bu cümle doğru mu? "I have visited Paris two years ago."',
        isCorrect: false,
        explanation: 'Yanlış! "Two years ago" belirli bir geçmiş zaman verdiği için Past Simple gerekir: "I visited Paris two years ago."'
      }
    ]
  },
  {
    id: 'a2-6',
    level: 'A2',
    title: 'Temel Modallar (Must, Have to, Should) & Gerund/Infinitive',
    subtitle: 'Zorunluluk, tavsiye ve V-ing / to V1 temelleri',
    summary: '"Should" tavsiye, "must / have to" zorunluluk bildirir. Ancak olumsuzda fark büyüktür: "mustn\'t" = yasak, "don\'t have to" = gerek yok!',
    formula: 'mustn\'t = YASAK | don\'t have to = GEREK YOK\nenjoy/finish/avoid + V-ing | want/decide/hope + to V1',
    examples: [
      { en: 'You don\'t have to wear a tie; it\'s a casual party.', tr: 'Kravat takmana gerek yok; rahat bir parti.' },
      { en: 'You mustn\'t park here.', tr: 'Buraya park etmemelisin (yasak).' },
      { en: 'I enjoy learning new languages.', tr: 'Yeni diller öğrenmekten keyif alırım.' }
    ],
    tip: 'Türkçe düşünen öğrencilerin en sık karıştırdığı nokta: "Yapmana gerek yok" demek için "You mustn\'t" değil "You don\'t have to" de!',
    questions: [
      {
        id: 'a2-6-q1', type: 'mcq',
        prompt: 'Tomorrow is a holiday, so we _____ wake up early.',
        options: ['mustn\'t', 'don\'t have to', 'shouldn\'t to', 'haven\'t to'],
        answer: 1,
        explanation: 'Tatil olduğu için erken kalkmaya gerek yok (zorunluluk yok) -> "don\'t have to".'
      },
      {
        id: 'a2-6-q2', type: 'error_spot',
        prompt: 'Hatayı bul:',
        segments: ['She', 'decided', 'studying', 'medicine at university.'],
        wrongIndex: 2,
        correction: 'to study',
        explanation: '"Decide" fiili kendisinden sonra "to + V1" (infinitive) alır: "decided to study".'
      },
      {
        id: 'a2-6-q3', type: 'judge',
        prompt: 'Bu cümle doğru mu? "You should to see a doctor."',
        isCorrect: false,
        explanation: 'Yanlış! "Should" modal fiildir ve "to" almaz: "You should see a doctor."'
      },
      {
        id: 'a2-6-q4', type: 'reorder',
        prompt: 'Cümleyi sıraya diz:',
        words: ['smoking', 'must', 'here.', 'Visitors', 'avoid'],
        answer: 'Visitors must avoid smoking here.',
        explanation: '"Must" + V1 (avoid), "avoid" fiili ise kendisinden sonra V-ing (smoking) alır.'
      },
      {
        id: 'a2-6-q5', type: 'fill',
        prompt: 'Fiili doğru formda yaz: "Thank you for _____ (help) me today."',
        accepted: ['helping'],
        explanation: 'Edatlardan (for, in, on, about, without) sonra fiil daima -ing (Gerund) alır.'
      }
    ]
  }
];
