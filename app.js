(function () {
  const STORAGE_KEY = 'lexicoach_grammar_v1';

  const defaultState = {
    currentLevel: 'A1',
    currentUnitId: 'a1-1',
    completedUnits: [],
    answeredCorrect: {}, // questionId -> true
    mistakes: [], // { id, level, unitTitle, prompt, explanation, userAnswer, correctAnswer, timestamp }
    xp: 0,
    streak: 1,
    speechRate: 1.0
  };

  let state = loadState();
  let activeFilter = 'ALL';
  let currentQuestionIndex = 0;
  let examSession = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateStatsUI();
  }

  // Speech Synthesis
  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = state.speechRate;
    window.speechSynthesis.speak(utter);
  }

  // Navigation
  function switchView(viewName) {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === viewName));
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === `view-${viewName}`));
    document.getElementById('sidebar').classList.remove('open');

    if (viewName === 'progress') renderProgressDashboard();
  }

  function renderLevelsSidebar() {
    const container = document.getElementById('levelList');
    container.innerHTML = '';
    for (const lvl of window.GrammarData.levels) {
      const units = window.GrammarData.units[lvl.id] || [];
      const doneCount = units.filter(u => state.completedUnits.includes(u.id)).length;
      const btn = document.createElement('button');
      btn.className = `level-item ${state.currentLevel === lvl.id ? 'active' : ''}`;
      btn.innerHTML = `
        <div class="level-item-left">
          <span class="level-dot" style="background:${lvl.color}">${lvl.id}</span>
          <div>
            <div class="level-name">${lvl.name.split(' ')[0]}</div>
            <div class="level-meta">${doneCount}/${units.length} ünite</div>
          </div>
        </div>
        <span>›</span>
      `;
      btn.onclick = () => {
        state.currentLevel = lvl.id;
        state.currentUnitId = units[0]?.id || '';
        activeFilter = 'ALL';
        currentQuestionIndex = 0;
        switchView('learn');
        renderAll();
      };
      container.appendChild(btn);
    }
  }

  function renderUnitsPanel() {
    const lvlObj = window.GrammarData.levels.find(l => l.id === state.currentLevel);
    const units = window.GrammarData.units[state.currentLevel] || [];

    document.getElementById('levelHeading').textContent = `${lvlObj.id} — ${lvlObj.name}`;
    document.getElementById('levelDesc').textContent = lvlObj.desc;
    document.getElementById('currentLevelChip').textContent = lvlObj.id;
    document.getElementById('currentLevelChip').style.background = lvlObj.color;

    const container = document.getElementById('unitCards');
    container.innerHTML = '';

    units.forEach((u, idx) => {
      const isDone = state.completedUnits.includes(u.id);
      const qDone = u.questions.filter(q => state.answeredCorrect[q.id]).length;
      const card = document.createElement('button');
      card.className = `unit-card ${state.currentUnitId === u.id ? 'active' : ''}`;
      card.innerHTML = `
        <div class="unit-card-top">
          <span class="unit-card-title">${idx + 1}. ${u.title}</span>
          ${isDone ? '<span class="unit-done-badge">✓ Tamam</span>' : `<span class="muted">${qDone}/${u.questions.length}</span>`}
        </div>
        <div class="unit-card-sub">${u.subtitle}</div>
      `;
      card.onclick = () => {
        state.currentUnitId = u.id;
        activeFilter = 'ALL';
        currentQuestionIndex = 0;
        renderUnitsPanel();
        renderWorkspace();
      };
      container.appendChild(card);
    });
  }

  function getActiveUnit() {
    const units = window.GrammarData.units[state.currentLevel] || [];
    return units.find(u => u.id === state.currentUnitId) || units[0];
  }

  function renderWorkspace() {
    const unit = getActiveUnit();
    if (!unit) return;

    document.getElementById('topbarTitle').textContent = unit.title;
    document.getElementById('unitQCount').textContent = unit.questions.length;

    // 1. Lesson Tab
    const lessonEl = document.getElementById('lessonContainer');
    lessonEl.innerHTML = `
      <div class="lesson-header">
        <h2>${unit.title}</h2>
        <p class="lesson-summary">${unit.summary}</p>
      </div>
      <div class="formula-box">${escapeHtml(unit.formula)}</div>
      <div class="lesson-section">
        <h3>Örnek Cümleler (Sesli Dinle)</h3>
        <div class="example-list">
          ${unit.examples.map(ex => `
            <div class="example-item">
              <div>
                <div class="example-en">${escapeHtml(ex.en)}</div>
                <div class="example-tr">${escapeHtml(ex.tr)}</div>
              </div>
              <button class="speak-btn" data-speak="${escapeAttr(ex.en)}">🔊 Dinle</button>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="tip-box">
        <strong>💡 Öğretmen İpucu:</strong> ${escapeHtml(unit.tip)}
      </div>
      <div style="margin-top:18px; display:flex; gap:10px;">
        <button class="btn btn-primary" id="goPracticeBtn">Alıştırmalara Geç →</button>
        <button class="btn btn-outline" id="goCoachBtn">👩‍🏫 Öğretmenden Dinle</button>
      </div>
    `;

    lessonEl.querySelectorAll('.speak-btn').forEach(b => {
      b.onclick = () => speak(b.dataset.speak);
    });
    document.getElementById('goPracticeBtn').onclick = () => switchUnitTab('practice');
    document.getElementById('goCoachBtn').onclick = () => switchUnitTab('coach');

    // 2. Practice Tab
    renderPracticeTab(unit);

    // 3. Unit Teacher Coach Tab
    renderUnitCoachTab(unit);
  }

  function switchUnitTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabName));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.toggle('active', c.id === `tab-${tabName}`));
  }

  function renderPracticeTab(unit) {
    const typesInUnit = [...new Set(unit.questions.map(q => q.type))];
    const filterEl = document.getElementById('qTypeFilters');
    filterEl.innerHTML = `<button class="filter-pill ${activeFilter === 'ALL' ? 'active' : ''}" data-type="ALL">Tümü (${unit.questions.length})</button>` +
      typesInUnit.map(t => `<button class="filter-pill ${activeFilter === t ? 'active' : ''}" data-type="${t}">${window.GrammarData.questionTypeLabels[t]}</button>`).join('');

    filterEl.querySelectorAll('.filter-pill').forEach(p => {
      p.onclick = () => {
        activeFilter = p.dataset.type;
        currentQuestionIndex = 0;
        renderPracticeTab(unit);
      };
    });

    const filtered = activeFilter === 'ALL' ? unit.questions : unit.questions.filter(q => q.type === activeFilter);
    if (currentQuestionIndex >= filtered.length) currentQuestionIndex = 0;

    const correctCount = unit.questions.filter(q => state.answeredCorrect[q.id]).length;
    document.getElementById('practiceScore').textContent = `Ünite İlerlemesi: ${correctCount} / ${unit.questions.length}`;

    const qContainer = document.getElementById('questionContainer');
    if (filtered.length === 0) {
      qContainer.innerHTML = '<p class="muted">Bu filtrede soru yok.</p>';
      return;
    }

    renderQuestionCard(qContainer, filtered[currentQuestionIndex], currentQuestionIndex, filtered.length, unit, () => {
      if (currentQuestionIndex < filtered.length - 1) {
        currentQuestionIndex++;
        renderPracticeTab(unit);
      } else {
        // Unit finished celebration
        if (!state.completedUnits.includes(unit.id)) {
          state.completedUnits.push(unit.id);
          state.xp += 30;
          saveState();
          renderLevelsSidebar();
          renderUnitsPanel();
        }
        qContainer.innerHTML = `
          <div class="q-card" style="text-align:center; padding:32px;">
            <h2>🎉 Tebrikler!</h2>
            <p><strong>${unit.title}</strong> alıştırmalarını tamamladın.</p>
            <button class="btn btn-primary" id="restartUnitQBtn">Soruları Tekrar Çöz</button>
          </div>
        `;
        document.getElementById('restartUnitQBtn').onclick = () => {
          currentQuestionIndex = 0;
          renderPracticeTab(unit);
        };
      }
    });
  }

  // Universal Question Renderer for all 7 Question Types
  function renderQuestionCard(container, q, idx, total, unitMeta, onNext) {
    const typeLabel = window.GrammarData.questionTypeLabels[q.type] || q.type;
    container.innerHTML = `
      <div class="q-card">
        <div class="q-meta">
          <span class="q-type-badge">${typeLabel}</span>
          <span>Soru ${idx + 1} / ${total}</span>
        </div>
        <div class="q-prompt">${escapeHtml(q.prompt)}</div>
        <div id="qInteractiveBody"></div>
        <div id="qFeedbackZone"></div>
        <div class="q-actions">
          <button class="btn btn-ghost btn-sm" id="qExplainTeacherBtn">👩‍🏫 Öğretmene Danış</button>
          <div style="display:flex; gap:8px;">
            <button class="btn btn-primary" id="qCheckBtn">Kontrol Et</button>
            <button class="btn btn-success" id="qNextBtn" style="display:none">Sonraki Soru →</button>
          </div>
        </div>
      </div>
    `;

    const body = document.getElementById('qInteractiveBody');
    const feedback = document.getElementById('qFeedbackZone');
    const checkBtn = document.getElementById('qCheckBtn');
    const nextBtn = document.getElementById('qNextBtn');

    let getUserAnswer = () => null;
    let lockUI = () => {};

    if (q.type === 'mcq') {
      let selected = null;
      body.innerHTML = `<div class="options-grid">${q.options.map((opt, i) => `<button class="option-btn" data-idx="${i}">${String.fromCharCode(65 + i)}) ${escapeHtml(opt)}</button>`).join('')}</div>`;
      body.querySelectorAll('.option-btn').forEach(btn => {
        btn.onclick = () => {
          body.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          selected = Number(btn.dataset.idx);
        };
      });
      getUserAnswer = () => selected;
      lockUI = (isOk) => {
        body.querySelectorAll('.option-btn').forEach((btn, i) => {
          btn.disabled = true;
          if (i === q.answer) btn.classList.add('correct');
          else if (i === selected && !isOk) btn.classList.add('wrong');
        });
      };
    } else if (q.type === 'judge') {
      let selected = null;
      body.innerHTML = `
        <div class="options-grid" style="grid-template-columns:1fr 1fr;">
          <button class="option-btn" data-val="true">✅ Doğru / Doğal</button>
          <button class="option-btn" data-val="false">❌ Yanlış / Hatalı</button>
        </div>
      `;
      body.querySelectorAll('.option-btn').forEach(btn => {
        btn.onclick = () => {
          body.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          selected = btn.dataset.val === 'true';
        };
      });
      getUserAnswer = () => selected;
      lockUI = (isOk) => {
        body.querySelectorAll('.option-btn').forEach(btn => {
          btn.disabled = true;
          const val = btn.dataset.val === 'true';
          if (val === q.isCorrect) btn.classList.add('correct');
          else if (val === selected && !isOk) btn.classList.add('wrong');
        });
      };
    } else if (q.type === 'reorder') {
      const shuffled = [...q.words].sort(() => Math.random() - 0.5);
      const chosen = [];
      body.innerHTML = `
        <div class="reorder-answer-zone" id="reorderZone"><span class="muted">Kelimelere sırayla tıkla...</span></div>
        <div class="reorder-bank" id="reorderBank"></div>
        <button class="btn btn-ghost btn-sm" id="reorderReset">↺ Sıfırla</button>
      `;
      const renderReorder = () => {
        const zone = document.getElementById('reorderZone');
        const bank = document.getElementById('reorderBank');
        zone.innerHTML = chosen.length ? '' : '<span class="muted">Kelimelere sırayla tıkla...</span>';
        chosen.forEach((item, pos) => {
          const c = document.createElement('button');
          c.className = 'word-chip';
          c.textContent = item.word;
          c.onclick = () => { chosen.splice(pos, 1); renderReorder(); };
          zone.appendChild(c);
        });
        bank.innerHTML = '';
        shuffled.forEach((w, idx) => {
          const used = chosen.some(c => c.idx === idx);
          const b = document.createElement('button');
          b.className = `word-chip ${used ? 'used' : ''}`;
          b.textContent = w;
          b.onclick = () => { chosen.push({ idx, word: w }); renderReorder(); };
          bank.appendChild(b);
        });
      };
      renderReorder();
      document.getElementById('reorderReset').onclick = () => { chosen.length = 0; renderReorder(); };
      getUserAnswer = () => chosen.length ? chosen.map(c => c.word).join(' ') : null;
      lockUI = () => {
        body.querySelectorAll('button').forEach(b => b.disabled = true);
      };
    } else if (q.type === 'error_spot') {
      let selected = null;
      body.innerHTML = `
        <div class="error-sentence">
          ${q.segments.map((seg, i) => `<button class="error-seg" data-idx="${i}">${escapeHtml(seg)}</button>`).join('')}
        </div>
      `;
      body.querySelectorAll('.error-seg').forEach(btn => {
        btn.onclick = () => {
          body.querySelectorAll('.error-seg').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          selected = Number(btn.dataset.idx);
        };
      });
      getUserAnswer = () => selected;
      lockUI = (isOk) => {
        body.querySelectorAll('.error-seg').forEach((btn, i) => {
          btn.disabled = true;
          if (i === q.wrongIndex) btn.classList.add('correct');
          else if (i === selected && !isOk) btn.classList.add('wrong');
        });
      };
    } else if (q.type === 'transform' || q.type === 'fill') {
      body.innerHTML = `
        ${q.hint ? `<div class="q-subprompt">İpucu: <code>${escapeHtml(q.hint)}</code></div>` : ''}
        <input type="text" class="text-answer-input" id="textAnswerInput" placeholder="Cevabını buraya yaz..." autocomplete="off" />
      `;
      getUserAnswer = () => {
        const val = document.getElementById('textAnswerInput').value.trim();
        return val || null;
      };
      lockUI = () => { document.getElementById('textAnswerInput').disabled = true; };
    } else if (q.type === 'match') {
      const leftItems = q.pairs.map((p, i) => ({ id: i, text: p[0] }));
      const rightItems = q.pairs.map((p, i) => ({ id: i, text: p[1] })).sort(() => Math.random() - 0.5);
      let selLeft = null;
      const matched = new Set();

      body.innerHTML = `
        <div class="match-grid">
          <div class="match-col" id="matchLeft"></div>
          <div class="match-col" id="matchRight"></div>
        </div>
      `;
      const renderMatch = () => {
        const lEl = document.getElementById('matchLeft');
        const rEl = document.getElementById('matchRight');
        lEl.innerHTML = '';
        rEl.innerHTML = '';
        leftItems.forEach(item => {
          const b = document.createElement('button');
          b.className = `match-item ${matched.has(item.id) ? 'matched' : ''} ${selLeft === item.id ? 'selected' : ''}`;
          b.textContent = item.text;
          b.disabled = matched.has(item.id);
          b.onclick = () => { selLeft = item.id; renderMatch(); };
          lEl.appendChild(b);
        });
        rightItems.forEach(item => {
          const b = document.createElement('button');
          b.className = `match-item ${matched.has(item.id) ? 'matched' : ''}`;
          b.textContent = item.text;
          b.disabled = matched.has(item.id);
          b.onclick = () => {
            if (selLeft === null) return;
            if (selLeft === item.id) {
              matched.add(item.id);
              selLeft = null;
              renderMatch();
              if (matched.size === q.pairs.length) {
                checkBtn.click();
              }
            } else {
              b.style.borderColor = 'var(--danger)';
              setTimeout(() => renderMatch(), 400);
            }
          };
          rEl.appendChild(b);
        });
      };
      renderMatch();
      getUserAnswer = () => matched.size === q.pairs.length ? 'ALL_MATCHED' : null;
      lockUI = () => {};
    }

    document.getElementById('qExplainTeacherBtn').onclick = () => {
      switchView('teacher');
      appendChatMessage('user', `Şu soruyu anlamadım, öğretmen gibi açıklar mısın? "${q.prompt}"`);
      const reply = unitMeta ? window.TeacherEngine.formatTeacherMiniLesson(unitMeta) : q.explanation;
      appendChatMessage('teacher', reply);
    };

    checkBtn.onclick = () => {
      const ans = getUserAnswer();
      if (ans === null) {
        feedback.innerHTML = `<div class="q-feedback err">Lütfen önce bir cevap seç veya yaz.</div>`;
        return;
      }

      let isOk = false;
      let correctText = '';

      if (q.type === 'mcq') {
        isOk = ans === q.answer;
        correctText = q.options[q.answer];
      } else if (q.type === 'judge') {
        isOk = ans === q.isCorrect;
        correctText = q.isCorrect ? 'Doğru' : 'Yanlış';
      } else if (q.type === 'reorder') {
        isOk = normalizeText(ans) === normalizeText(q.answer);
        correctText = q.answer;
      } else if (q.type === 'error_spot') {
        isOk = ans === q.wrongIndex;
        correctText = `${q.segments[q.wrongIndex]} → ${q.correction}`;
      } else if (q.type === 'transform' || q.type === 'fill') {
        isOk = q.accepted.some(a => normalizeText(a) === normalizeText(ans));
        correctText = q.accepted[0];
      } else if (q.type === 'match') {
        isOk = ans === 'ALL_MATCHED';
        correctText = 'Tüm eşleştirmeler doğru';
      }

      lockUI(isOk);
      checkBtn.style.display = 'none';
      nextBtn.style.display = 'inline-flex';

      if (isOk) {
        if (!state.answeredCorrect[q.id]) {
          state.answeredCorrect[q.id] = true;
          state.xp += 10;
        }
        feedback.innerHTML = `
          <div class="q-feedback ok">
            <strong>✅ Doğru! (+10 XP)</strong><br/>${escapeHtml(q.explanation)}
            ${q.answer && typeof q.answer === 'string' ? ` <button class="speak-btn" id="speakAnsBtn">🔊</button>` : ''}
          </div>
        `;
      } else {
        state.mistakes.unshift({
          id: q.id,
          level: unitMeta?.level || q._level || state.currentLevel,
          unitTitle: unitMeta?.title || q._unitTitle || 'Karma',
          prompt: q.prompt,
          explanation: q.explanation,
          userAnswer: String(ans),
          correctAnswer: correctText,
          timestamp: new Date().toLocaleDateString('tr-TR')
        });
        state.mistakes = state.mistakes.slice(0, 50);
        feedback.innerHTML = `
          <div class="q-feedback err">
            <strong>❌ Yanlış. Doğru cevap:</strong> ${escapeHtml(correctText)}<br/>
            ${escapeHtml(q.explanation)}
          </div>
        `;
      }
      const speakBtn = document.getElementById('speakAnsBtn');
      if (speakBtn) speakBtn.onclick = () => speak(correctText);
      saveState();
      if (examSession) examSession.record(isOk, q);
    };

    nextBtn.onclick = onNext;
  }

  function renderUnitCoachTab(unit) {
    const el = document.getElementById('unitCoachContainer');
    el.innerHTML = `
      <div class="lesson-header">
        <h2>👩‍🏫 Öğretmen Evelyn ile "${unit.title}" Dersi</h2>
        <p class="muted">Bu konuyu adım adım öğretmen rehberliğinde pekiştir.</p>
      </div>
      <div class="tip-box" style="background:var(--primary-soft); border-color:#c7d2fe;">
        <strong>1. Adım — Öğretmenin Özeti:</strong><br/>
        ${escapeHtml(unit.summary)}<br/><br/>
        <strong>2. Adım — Kendi Cümleni Kur!</strong><br/>
        Aşağıya bu üniteyle ilgili kendi İngilizce cümleni yaz, hatalarını anında yakalayıp düzelteyim:
      </div>
      <div style="margin-top:14px; display:flex; gap:10px;">
        <input type="text" class="text-answer-input" id="unitCoachInput" placeholder="Örnek: ${escapeAttr(unit.examples[0]?.en || 'Write a sentence...')}" style="margin:0" />
        <button class="btn btn-primary" id="unitCoachCheckBtn">Kontrol Et</button>
      </div>
      <div id="unitCoachFeedback" style="margin-top:12px;"></div>
    `;

    document.getElementById('unitCoachCheckBtn').onclick = () => {
      const val = document.getElementById('unitCoachInput').value;
      const res = window.TeacherEngine.analyzeSentence(val);
      if (!res) return;
      document.getElementById('unitCoachFeedback').innerHTML = `<div class="q-feedback ${res.ok ? 'ok' : 'err'}">${res.html}</div>`;
    };
  }

  // Teacher Chat Studio
  function initTeacherChat() {
    appendChatMessage('teacher', `Merhaba! Ben <strong>Öğretmen Evelyn</strong> 👩‍🏫. A1'den C2'ye kadar tüm İngilizce gramer yolculuğunda yanındayım.<br/><br/>İster bana İngilizce bir cümle yazıp kontrol ettir, ister bir konu sor, istersen soldaki butonlardan <strong>Seviye Tespiti</strong> başlat!`);
    renderChatSuggestions([
      'Present Perfect ile Past Simple farkı ne?',
      'Inversion anlat',
      'She don\'t likes coffee',
      'B2 konuları neler?'
    ]);
  }

  function appendChatMessage(role, html) {
    const box = document.getElementById('teacherChatMessages');
    const div = document.createElement('div');
    div.className = `msg ${role}`;
    div.innerHTML = html;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function renderChatSuggestions(items) {
    const el = document.getElementById('teacherChatSuggestions');
    el.innerHTML = items.map(txt => `<button class="filter-pill" type="button">${escapeHtml(txt)}</button>`).join('');
    el.querySelectorAll('button').forEach(b => {
      b.onclick = () => {
        document.getElementById('teacherChatInput').value = b.textContent;
        document.getElementById('teacherChatForm').dispatchEvent(new Event('submit'));
      };
    });
  }

  document.getElementById('teacherChatForm').onsubmit = (e) => {
    e.preventDefault();
    const input = document.getElementById('teacherChatInput');
    const val = input.value.trim();
    if (!val) return;
    input.value = '';
    appendChatMessage('user', escapeHtml(val));
    const reply = window.TeacherEngine.respondToUser(val, state);
    appendChatMessage('teacher', reply.html);
  };

  // Teacher Quick Mode Buttons
  document.querySelectorAll('[data-teacher-action]').forEach(btn => {
    btn.onclick = () => {
      const act = btn.dataset.teacherAction;
      if (act === 'diagnostic') {
        switchView('exam');
        startCustomExam(window.TeacherEngine.getDiagnosticQuestions(), '🧭 Öğretmen Seviye Tespiti (A1–C2)');
      } else if (act === 'remedial') {
        if (!state.mistakes.length) {
          appendChatMessage('teacher', 'Harika! Henüz kayıtlı bir hatan yok. Alıştırmalarda hata yaptıkça buraya özel telafi seansı oluşturacağım.');
          return;
        }
        const allQ = window.TeacherEngine.getAllUnits().flatMap(u => u.questions.map(q => ({ ...q, _level: u.level, _unitTitle: u.title })));
        const mistakeIds = new Set(state.mistakes.map(m => m.id));
        const remedialQ = allQ.filter(q => mistakeIds.has(q.id)).slice(0, 10);
        switchView('exam');
        startCustomExam(remedialQ, '🩹 Hata Telafi Antrenmanı');
      } else if (act === 'sentence-check') {
        appendChatMessage('teacher', 'Harika! Aşağıya İngilizce bir cümle yaz (örneğin: <em>"If I will have time, I go"</em>). Gramerini satır satır inceleyip düzelteyim.');
        document.getElementById('teacherChatInput').focus();
      } else if (act === 'daily-challenge') {
        const units = window.GrammarData.units[state.currentLevel] || [];
        const u = units[Math.floor(Math.random() * units.length)];
        const q = u.questions[Math.floor(Math.random() * u.questions.length)];
        switchView('exam');
        startCustomExam([{ ...q, _level: u.level, _unitTitle: u.title }], `⚡ Günün Öğretmen Sorusu (${u.level})`);
      }
    };
  });

  // Exam Mode
  document.getElementById('startExamBtn').onclick = () => {
    const lvl = document.getElementById('examLevelSelect').value;
    const count = Number(document.getElementById('examCountSelect').value);
    const qType = document.getElementById('examTypeSelect').value;

    let pool = [];
    const targetLevels = lvl === 'ALL' ? window.GrammarData.levels.map(l => l.id) : [lvl];
    for (const l of targetLevels) {
      for (const u of (window.GrammarData.units[l] || [])) {
        for (const q of u.questions) {
          if (qType === 'ALL' || q.type === qType) {
            pool.push({ ...q, _level: l, _unitTitle: u.title });
          }
        }
      }
    }
    pool = pool.sort(() => Math.random() - 0.5).slice(0, count);
    startCustomExam(pool, `🎯 Karışık Sınav (${lvl === 'ALL' ? 'A1–C2' : lvl})`);
  };

  function startCustomExam(questions, title) {
    const setup = document.getElementById('examSetupCard');
    const arena = document.getElementById('examArena');
    if (!questions.length) {
      arena.style.display = 'block';
      arena.innerHTML = '<div class="exam-setup-card"><p>Seçilen kriterlere uygun soru bulunamadı.</p></div>';
      return;
    }
    setup.style.display = 'none';
    arena.style.display = 'block';

    let idx = 0;
    let score = 0;
    const byLevel = {};

    examSession = {
      record(isOk, q) {
        if (isOk) score++;
        const l = q._level || 'A1';
        byLevel[l] = byLevel[l] || { ok: 0, total: 0 };
        byLevel[l].total++;
        if (isOk) byLevel[l].ok++;
      }
    };

    const renderStep = () => {
      if (idx >= questions.length) {
        examSession = null;
        const pct = Math.round((score / questions.length) * 100);
        const levelBreakdown = Object.entries(byLevel).map(([l, s]) => `<span class="level-chip" style="margin-right:6px;">${l}: ${s.ok}/${s.total}</span>`).join('');
        arena.innerHTML = `
          <div class="exam-setup-card">
            <h2>${title} — Sonuç</h2>
            <p style="font-size:22px; font-weight:800; color:var(--primary);">${score} / ${questions.length} Doğru (%${pct})</p>
            <div style="margin:12px 0;">${levelBreakdown}</div>
            <p class="muted">${pct >= 80 ? 'Harika performans! Bir üst seviyeye geçmeye hazırsın.' : 'Güzel deneme! Hata Defteri üzerinden yanlışlarını tekrar edebilirsin.'}</p>
            <button class="btn btn-primary" id="backExamSetupBtn">Yeni Sınav Hazırla</button>
          </div>
        `;
        document.getElementById('backExamSetupBtn').onclick = () => {
          arena.style.display = 'none';
          setup.style.display = 'block';
        };
        return;
      }
      arena.innerHTML = `<div style="margin-bottom:12px; display:flex; justify-content:space-between; align-items:center;"><h3>${title}</h3><button class="btn btn-ghost btn-sm" id="quitExamBtn">Çıkış</button></div><div id="examQMount"></div>`;
      document.getElementById('quitExamBtn').onclick = () => {
        examSession = null;
        arena.style.display = 'none';
        setup.style.display = 'block';
      };
      renderQuestionCard(document.getElementById('examQMount'), questions[idx], idx, questions.length, null, () => {
        idx++;
        renderStep();
      });
    };
    renderStep();
  }

  // Progress & Mistake Notebook
  function renderProgressDashboard() {
    const allUnits = window.TeacherEngine.getAllUnits();
    const totalQ = allUnits.reduce((acc, u) => acc + u.questions.length, 0);
    const solvedQ = Object.keys(state.answeredCorrect).length;

    const el = document.getElementById('progressDashboard');
    el.innerHTML = `
      <div class="stats-grid">
        <div class="stat-box"><div class="stat-num">${state.xp}</div><div class="stat-label">Toplam XP</div></div>
        <div class="stat-box"><div class="stat-num">${state.completedUnits.length} / ${allUnits.length}</div><div class="stat-label">Tamamlanan Ünite</div></div>
        <div class="stat-box"><div class="stat-num">${solvedQ} / ${totalQ}</div><div class="stat-label">Çözülen Soru</div></div>
        <div class="stat-box"><div class="stat-num">${state.mistakes.length}</div><div class="stat-label">Hata Defteri Kaydı</div></div>
      </div>
      <div class="progress-card">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
          <h2 style="margin:0;">📓 Hata Defteri</h2>
          ${state.mistakes.length ? '<button class="btn btn-outline btn-sm" id="clearMistakesBtn">Listeyi Temizle</button>' : ''}
        </div>
        ${state.mistakes.length === 0
          ? '<p class="muted">Henüz hata kaydın yok. Sorularda hata yaptığında öğretmen notlarıyla birlikte burada toplanır.</p>'
          : state.mistakes.map(m => `
            <div class="mistake-item">
              <div><strong>[${m.level}] ${escapeHtml(m.unitTitle)}</strong> <span class="muted">(${m.timestamp})</span></div>
              <div style="margin:4px 0;"><strong>Soru:</strong> ${escapeHtml(m.prompt)}</div>
              <div><strong>Doğru Cevap:</strong> ${escapeHtml(m.correctAnswer)}</div>
              <div class="muted" style="margin-top:4px;">${escapeHtml(m.explanation)}</div>
            </div>
          `).join('')}
      </div>
    `;
    const clearBtn = document.getElementById('clearMistakesBtn');
    if (clearBtn) {
      clearBtn.onclick = () => { state.mistakes = []; saveState(); renderProgressDashboard(); };
    }
  }

  function updateStatsUI() {
    const allUnits = window.TeacherEngine.getAllUnits();
    const pct = allUnits.length ? Math.round((state.completedUnits.length / allUnits.length) * 100) : 0;
    document.getElementById('xpVal').textContent = state.xp;
    document.getElementById('streakVal').textContent = state.streak;
    document.getElementById('overallProgressFill').style.width = `${pct}%`;
    document.getElementById('overallProgressText').textContent = `${state.completedUnits.length} / ${allUnits.length} ünite tamamlandı`;

    const badge = document.getElementById('mistakeCountBadge');
    if (state.mistakes.length > 0) {
      badge.style.display = 'inline-block';
      badge.textContent = state.mistakes.length;
    } else {
      badge.style.display = 'none';
    }
  }

  function normalizeText(s) {
    return String(s).trim().toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ');
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }
  function escapeAttr(s) { return escapeHtml(s); }

  function renderAll() {
    renderLevelsSidebar();
    renderUnitsPanel();
    renderWorkspace();
    updateStatsUI();
  }

  // Global Event Listeners
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.onclick = () => switchView(btn.dataset.view);
  });
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.onclick = () => switchUnitTab(btn.dataset.tab);
  });
  document.getElementById('mobileMenuBtn').onclick = () => {
    document.getElementById('sidebar').classList.toggle('open');
  };
  document.getElementById('askTeacherQuickBtn').onclick = () => switchView('teacher');
  document.getElementById('speechRateBtn').onclick = () => {
    state.speechRate = state.speechRate === 1.0 ? 0.75 : 1.0;
    document.getElementById('speechRateBtn').textContent = `🔊 Hız: ${state.speechRate === 1.0 ? 'Normal' : 'Yavaş'}`;
    saveState();
  };

  initTeacherChat();
  renderAll();
})();
