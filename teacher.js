// Interactive English Teacher Coach Engine ("Öğretmen Evelyn")
window.TeacherEngine = (function () {
  // Common Turkish-speaker English grammar pitfalls for live sentence checking
  const grammarRules = [
    {
      regex: /\b(i|he|she|it|we|you|they)\s+(am|is|are|was|were)\s+(have|has|go|went|come|came|like|want|know|work|live|study)\b/i,
      fix: 'İngilizcede eylem fiillerinin (go, like, work vb.) önüne tek başına "am/is/are" gelmez. Geniş zaman için doğrudan fiili kullan ("I work"), şimdiki zaman için "-ing" ekle ("I am working").'
    },
    {
      regex: /\b(he|she|it)\s+(don't|do not|have)\b/i,
      fix: '3. tekil şahısta (he/she/it) "don\'t" yerine "doesn\'t", "have" yerine "has" kullanılır.'
    },
    {
      regex: /\b(she|he|it)\s+has\s+\d+\s+years?\s+old\b|\bi\s+have\s+\d+\s+years?\s+old\b/i,
      fix: 'Yaş söylerken "have" değil "to be" (am/is/are) kullanılır: "I am 25 years old."'
    },
    {
      regex: /\b(did|didn't|does|doesn't)\s+\w+\s+(went|saw|ate|bought|came|wrote|took|made|did|had|got|was|were)\b|\b(didn't|doesn't|don't)\s+(went|saw|ate|bought|came|wrote|took|made|did|had|got|likes|works|goes|plays|eats)\b/i,
      fix: '"Did / didn\'t / does / doesn\'t" yardımcı fiilleri cümledeyken ana fiil daima 1. halinde (yalın) kalır! Örneğin: "I didn\'t go", "Does she like?".'
    },
    {
      regex: /\b(informations|advices|furnitures|luggages|homeworks|knowledges|peoples|childs)\b/i,
      fix: '"information, advice, furniture, luggage, homework" sayılamazdır ve çoğul "-s" almaz. "people" ve "children" zaten çoğuldur!'
    },
    {
      regex: /\bmore\s+(better|worse|bigger|smaller|faster|taller|older|easier|harder)\b/i,
      fix: 'Çift karşılaştırma hatası! "-er" veya düzensiz "better/worse" varken önüne "more" gelmez. Sadece "much better" diyebilirsin.'
    },
    {
      regex: /\b(can|could|should|must|will|would|might|may)\s+to\s+\w+/i,
      fix: 'Modal fiillerden (can, should, must, will vb.) sonra "to" gelmez! Fiil doğrudan yalın yazılır: "You should go".'
    },
    {
      regex: /\bif\s+[^,?.]*\b(will|would)\b/i,
      fix: 'Koşul cümlelerinde "if" bloğunun içinde normalde "will" veya "would" kullanılmaz! Type 1 için Present Simple ("If it rains..."), Type 2 için Past Simple ("If I knew...") kullan.'
    },
    {
      regex: /\bdespite\s+of\b/i,
      fix: '"Despite" kelimesinden sonra "of" gelmez! Ya sadece "despite" ya da "in spite of" kullan.'
    },
    {
      regex: /\b(i am|he is|she is|they are|we are)\s+(knowing|understanding|wanting|needing|believing|loving|hating)\b/i,
      fix: 'Durum fiilleri (know, understand, want, need, believe) şimdiki anlamda bile "-ing" almaz. "I know", "I understand" şeklinde kullan.'
    },
    {
      regex: /\b(discuss|marry|enter|visit|explain)\s+(about|with|to)\b/i,
      fix: 'Dikkat! "discuss" (about almaz), "marry" (with almaz), "enter" (into almaz - fiziksel mekan için) doğrudan nesne alır. ("explain" ise "explain X to me" şeklinde kullanılır).'
    },
    {
      regex: /\bi\s+am\s+agree\b|\bi'm\s+agree\b/i,
      fix: '"Agree" bir fiildir, sıfat değildir! "I am agree" yerine "I agree" demelisin.'
    },
    {
      regex: /\bsince\s+\d+\s+(years?|months?|days?|hours?|weeks?)\b/i,
      fix: 'Süre belirtirken (3 years, 2 hours) "since" değil "for" kullanılır! "Since" sadece başlangıç noktası için (since 2022) kullanılır.'
    }
  ];

  function analyzeSentence(text) {
    const trimmed = text.trim();
    if (!trimmed) return null;

    const issues = [];
    for (const rule of grammarRules) {
      if (rule.regex.test(trimmed)) {
        issues.push(rule.fix);
      }
    }

    // Basic capitalization & punctuation check
    const notes = [];
    if (/^[a-z]/.test(trimmed)) {
      notes.push('Cümleye büyük harfle başlamayı unutma.');
    }
    if (!/[.!?]$/.test(trimmed)) {
      notes.push('Cümlenin sonuna nokta veya soru işareti koyabilirsin.');
    }

    if (issues.length > 0) {
      return {
        ok: false,
        html: `<strong>🔍 Öğretmen İncelemesi:</strong><br/>Cümlende şu noktaları yakaladım:<br/>• ${issues.join('<br/>• ')}${notes.length ? '<br/><br/><em>Küçük not: ' + notes.join(' ') + '</em>' : ''}`
      };
    }

    // Looks clean against common pitfalls!
    return {
      ok: true,
      html: `<strong>✅ Harika görünüyor!</strong><br/>"<em>${escapeHtml(trimmed)}</em>" cümlesinde yaygın gramer tuzaklarına rastlamadım.${notes.length ? ' (' + notes.join(' ') + ')' : ''}<br/><br/>İstersen bu cümleyi bir üst seviyeye (örneğin C1 devrik yapıya veya Passive Voice\'a) nasıl çevireceğimizi göstereyim mi?`
    };
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  // Find matching unit by keyword in Turkish or English
  function findUnitByQuery(query) {
    const q = query.toLowerCase();
    const allUnits = getAllUnits();
    return allUnits.find(u =>
      u.title.toLowerCase().includes(q) ||
      u.subtitle.toLowerCase().includes(q) ||
      u.id.toLowerCase() === q
    );
  }

  function getAllUnits() {
    const list = [];
    for (const lvl of window.GrammarData.levels) {
      const units = window.GrammarData.units[lvl.id] || [];
      list.push(...units);
    }
    return list;
  }

  function respondToUser(input, state) {
    const q = input.trim();
    const lower = q.toLowerCase();

    // 1. Check if user asks to explain a level (e.g. "B1 anlat", "C2 göster")
    const lvlMatch = lower.match(/\b(a1|a2|b1|b2|c1|c2)\b/);
    if (lvlMatch && (lower.includes('anlat') || lower.includes('göster') || lower.includes('konu') || lower.includes('neler'))) {
      const lvl = lvlMatch[1].toUpperCase();
      const units = window.GrammarData.units[lvl] || [];
      const listHtml = units.map(u => `• <strong>${u.title}</strong> (${u.subtitle})`).join('<br/>');
      return {
        html: `<strong>📘 ${lvl} Seviyesi Yol Haritası:</strong><br/>Bu seviyede seninle şu ${units.length} ana konuyu çalışıyoruz:<br/>${listHtml}<br/><br/>Hangi konuyu derinlemesine anlatmamı istersin? Adını yazman yeterli!`
      };
    }

    // 2. Check if user mentions a specific grammar topic
    const topicKeywords = [
      { keys: ['to be', 'am is are'], id: 'a1-1' },
      { keys: ['article', 'a an the', 'there is'], id: 'a1-2' },
      { keys: ['present simple', 'geniş zaman'], id: 'a1-3' },
      { keys: ['present continuous', 'şimdiki zaman'], id: 'a1-4' },
      { keys: ['can', 'emir', 'zamir'], id: 'a1-5' },
      { keys: ['past simple', 'geçmiş zaman'], id: 'a1-6' },
      { keys: ['past continuous', 'when while'], id: 'a2-1' },
      { keys: ['will', 'going to', 'gelecek'], id: 'a2-2' },
      { keys: ['countable', 'uncountable', 'much many', 'quantifier'], id: 'a2-3' },
      { keys: ['comparative', 'superlative', 'too enough'], id: 'a2-4' },
      { keys: ['present perfect', 'since', 'for', 'yet', 'already'], id: 'a2-5' },
      { keys: ['must', 'have to', 'should'], id: 'a2-6' },
      { keys: ['past perfect', 'had'], id: 'b1-2' },
      { keys: ['conditional', 'if', 'unless'], id: 'b1-3' },
      { keys: ['passive', 'edilgen'], id: 'b1-4' },
      { keys: ['relative', 'who', 'which', 'whose'], id: 'b1-5' },
      { keys: ['reported', 'dolaylı', 'used to'], id: 'b1-6' },
      { keys: ['future perfect', 'future continuous'], id: 'b2-1' },
      { keys: ['wish', 'if only', 'mixed conditional', 'third conditional'], id: 'b2-2' },
      { keys: ['must have', 'can\'t have', 'deduction', 'should have'], id: 'b2-3' },
      { keys: ['causative', 'ettirgen', 'have something done'], id: 'b2-5' },
      { keys: ['gerund', 'infinitive', 'remember', 'stop'], id: 'b2-6' },
      { keys: ['inversion', 'devrik', 'never have', 'not only'], id: 'c1-1' },
      { keys: ['cleft', 'vurgu'], id: 'c1-2' },
      { keys: ['participle', 'having'], id: 'c1-3' },
      { keys: ['subjunctive', 'high time', 'would rather'], id: 'c1-4' },
      { keys: ['were i to', 'had it not', 'but for'], id: 'c1-5' },
      { keys: ['fronting', 'ellipsis', 'substitution'], id: 'c2-1' },
      { keys: ['needn\'t have', 'hedging', 'bound to'], id: 'c2-2' },
      { keys: ['nominalization', 'with a view to', 'notwithstanding'], id: 'c2-3' },
      { keys: ['albeit', 'whereby', 'discourse'], id: 'c2-4' },
      { keys: ['no sooner', 'hardly', 'little did'], id: 'c2-5' }
    ];

    for (const tk of topicKeywords) {
      if (tk.keys.some(k => lower.includes(k))) {
        const unit = getAllUnits().find(u => u.id === tk.id);
        if (unit) {
          return {
            html: formatTeacherMiniLesson(unit),
            suggestedUnitId: unit.id
          };
        }
      }
    }

    // 3. Check if user typed an English sentence (heuristic: mostly ASCII words, > 2 words, no Turkish-specific chars)
    const hasTurkishChars = /[çğıöşüÇĞİÖŞÜ]/.test(q);
    const wordCount = q.split(/\s+/).length;
    if (!hasTurkishChars && wordCount >= 3) {
      return analyzeSentence(q);
    }

    // 4. General coaching fallback
    return {
      html: `Seni dinliyorum! Şu an <strong>${state.currentLevel}</strong> seviyesindesin. Bana:<br/>• İncelemem için <strong>İngilizce bir cümle</strong> yazabilirsin (ör. <em>"She don't likes coffee"</em>)<br/>• Bir konu adı sorabilirsin (ör. <em>"Inversion anlat"</em>, <em>"Present Perfect farkı ne?"</em>)<br/>• Ya da soldaki butonlardan <strong>Seviye Tespiti</strong> veya <strong>Hata Telafi Antrenmanı</strong> başlatabilirsin.`
    };
  }

  function formatTeacherMiniLesson(unit) {
    const ex = unit.examples.map(e => `• <em>${e.en}</em> — <span class="muted">${e.tr}</span>`).join('<br/>');
    return `<strong>👩‍🏫 ${unit.level} • ${unit.title}</strong><br/><br/>
      <strong>1. Mantığı Nedir?</strong><br/>${unit.summary}<br/><br/>
      <strong>2. Altın Formül:</strong><br/><code>${unit.formula.replace(/\n/g, '<br/>')}</code><br/><br/>
      <strong>3. Örnekler:</strong><br/>${ex}<br/><br/>
      <strong>💡 Öğretmen Uyarısı:</strong> ${unit.tip}<br/><br/>
      Hazırsan sol menüden bu üniteye geçip <strong>${unit.questions.length} farklı türdeki alıştırmayı</strong> çözebilirsin!`;
  }

  // Build adaptive 6-question placement diagnostic (1 from each level A1..C2)
  function getDiagnosticQuestions() {
    const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    return levels.map(lvl => {
      const units = window.GrammarData.units[lvl] || [];
      const u = units[Math.floor(Math.random() * units.length)];
      const q = u.questions[0];
      return { ...q, _level: lvl, _unitTitle: u.title };
    });
  }

  return {
    analyzeSentence,
    respondToUser,
    formatTeacherMiniLesson,
    getDiagnosticQuestions,
    getAllUnits
  };
})();
