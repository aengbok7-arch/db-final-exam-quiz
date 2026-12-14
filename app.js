(function () {
  const STORAGE_KEY = 'db_final_exam_quiz_v2';
  const QUESTIONS = window.EXAM_QUESTIONS || [];
  const TRAP_NOTES = window.TRAP_NOTES || [];
  const CONCEPT_NOTES = window.CONCEPT_NOTES || [];
  const CIRCLED = ['①', '②', '③', '④'];
  const CHAPTER_NAMES = {
    '05': 'Ch.05 관계 데이터 모델',
    '07': 'Ch.07 SQL',
    '09': 'Ch.09 데이터베이스 설계'
  };

  const HERO_SWATCHES = {
    sand: {
      name: 'Sand · Ch.05',
      kicker: 'CHAPTER 05 · RELATIONAL DATA MODEL',
      word: 'RELATIONAL',
      img: 'assets/obj-ch05-relation-cutout.png',
      alt: '관계 데이터 모델 3D 오브젝트',
      moodClass: 'mood-sand'
    },
    aegean: {
      name: 'Aegean · Ch.07',
      kicker: 'CHAPTER 07 · SQL & RELATIONAL ALGEBRA',
      word: 'SQL QUERY',
      img: 'assets/obj-ch07-sql-cutout.png',
      alt: 'SQL 쿼리 3D 오브젝트',
      moodClass: 'mood-aegean'
    },
    graphite: {
      name: 'Graphite · Ch.09',
      kicker: 'CHAPTER 09 · DATABASE DESIGN',
      word: 'DB DESIGN',
      img: 'assets/obj-ch09-design-cutout.png',
      alt: '데이터베이스 설계 3D 오브젝트',
      moodClass: 'mood-graphite'
    }
  };

  const state = {
    mode: 'study', // 'study' | 'exam'
    typeFilter: 'all', // 'all' | 'mc' | 'short'
    chapterFilter: 'all', // 'all' | '05' | '07' | '09'
    wrongOnly: false,
    shuffledOrder: null,
    currentId: 1,
    answers: {},
    checked: {},
    overrides: {},
    examSubmitted: false,
    examSeconds: 0,
    showingResults: false,
    theme: 'light',
    heroSwatch: 'sand',
    conceptChapter: 'all',
    conceptBlind: false
  };

  let timerHandle = null;

  const el = {
    headerProgress: document.getElementById('header-progress'),
    headerScore: document.getElementById('header-score'),
    headerTimer: document.getElementById('header-timer'),
    timerPill: document.getElementById('timer-pill'),
    btnOpenTraps: document.getElementById('btn-open-traps'),
    btnTheme: document.getElementById('btn-theme'),
    btnNavExam: document.getElementById('btn-nav-exam'),
    heroStage: document.getElementById('hero'),
    heroBackdropLayer: document.getElementById('hero-backdrop-layer'),
    heroDisplayLayer: document.getElementById('hero-display-layer'),
    heroDisplayKicker: document.getElementById('hero-display-kicker'),
    heroDisplayWord: document.getElementById('hero-display-word'),
    heroObjectLayer: document.getElementById('hero-object-layer'),
    heroObjectFrame: document.getElementById('hero-object-frame'),
    hero3dImg: document.getElementById('hero-3d-img'),
    swatchActiveName: document.getElementById('swatch-active-name'),
    swatchGrid: document.getElementById('swatch-grid'),
    btnHeroStudy: document.getElementById('btn-hero-study'),
    btnHeroExam: document.getElementById('btn-hero-exam'),
    conceptLab: document.getElementById('concept-lab'),
    conceptTabs: document.getElementById('concept-tabs'),
    btnToggleBlind: document.getElementById('btn-toggle-blind'),
    conceptGrid: document.getElementById('concept-grid'),
    quizArena: document.getElementById('quiz-arena'),
    modeSwitch: document.getElementById('mode-switch'),
    typeFilter: document.getElementById('type-filter'),
    chapterFilter: document.getElementById('chapter-filter'),
    btnWrongOnly: document.getElementById('btn-wrong-only'),
    wrongCount: document.getElementById('wrong-count'),
    btnShuffle: document.getElementById('btn-shuffle'),
    btnReset: document.getElementById('btn-reset'),
    btnSubmitExam: document.getElementById('btn-submit-exam'),
    quizView: document.getElementById('quiz-view'),
    emptyState: document.getElementById('empty-state'),
    emptyStateMsg: document.getElementById('empty-state-msg'),
    btnClearFilters: document.getElementById('btn-clear-filters'),
    questionCard: document.getElementById('question-card'),
    qNumber: document.getElementById('q-number'),
    qPart: document.getElementById('q-part'),
    qChapter: document.getElementById('q-chapter'),
    qSource: document.getElementById('q-source'),
    qPosition: document.getElementById('q-position'),
    qPrompt: document.getElementById('q-prompt'),
    qStimulus: document.getElementById('q-stimulus'),
    qMcArea: document.getElementById('q-mc-area'),
    qShortArea: document.getElementById('q-short-area'),
    qFeedback: document.getElementById('q-feedback'),
    feedbackStatus: document.getElementById('feedback-status'),
    selfGradeControls: document.getElementById('self-grade-controls'),
    btnMarkCorrect: document.getElementById('btn-mark-correct'),
    btnMarkWrong: document.getElementById('btn-mark-wrong'),
    feedbackAnswer: document.getElementById('feedback-answer'),
    feedbackExplanation: document.getElementById('feedback-explanation'),
    btnPrev: document.getElementById('btn-prev'),
    btnNext: document.getElementById('btn-next'),
    omrGrid: document.getElementById('omr-grid'),
    omrFilterInfo: document.getElementById('omr-filter-info'),
    chapterStats: document.getElementById('chapter-stats'),
    resultView: document.getElementById('result-view'),
    resultSubtitle: document.getElementById('result-subtitle'),
    resultBigScore: document.getElementById('result-big-score'),
    resultPct: document.getElementById('result-pct'),
    resultBreakdown: document.getElementById('result-breakdown'),
    resultWrongList: document.getElementById('result-wrong-list'),
    btnReviewWrong: document.getElementById('btn-review-wrong'),
    btnBackToQuiz: document.getElementById('btn-back-to-quiz'),
    trapModal: document.getElementById('trap-modal'),
    trapList: document.getElementById('trap-list'),
    btnCloseTraps: document.getElementById('btn-close-traps'),
    btnCloseTrapsBottom: document.getElementById('btn-close-traps-bottom')
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/튜플/g, '투플')
      .replace(/[;.\u00b7·]/g, ' ')
      .replace(/[\(\)\{\}\[\],'"`]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function normalizeCompact(str) {
    return normalizeText(str).replace(/\s+/g, '');
  }

  function checkField(field, userVal) {
    const raw = String(userVal || '').trim();
    if (!raw) return false;
    const norm = normalizeText(raw);
    const compact = normalizeCompact(raw);

    if (field.matchMode === 'keywords') {
      return (field.keywordGroups || []).every((group) =>
        group.some((kw) => {
          const kwNorm = normalizeText(kw);
          const kwCompact = normalizeCompact(kw);
          return norm.includes(kwNorm) || compact.includes(kwCompact);
        })
      );
    }

    return (field.accepted || []).some((ans) => {
      const aNorm = normalizeText(ans);
      const aCompact = normalizeCompact(ans);
      return norm === aNorm || compact === aCompact;
    });
  }

  function hasAnswer(q) {
    const ans = state.answers[q.id];
    if (q.type === 'mc') {
      return typeof ans === 'number';
    }
    if (!ans || typeof ans !== 'object') return false;
    return q.fields.some((f) => String(ans[f.key] || '').trim().length > 0);
  }

  function isQuestionRevealed(q) {
    if (state.mode === 'exam') {
      return state.examSubmitted;
    }
    return Boolean(state.checked[q.id]);
  }

  function evaluateQuestion(q) {
    if (typeof state.overrides[q.id] === 'boolean') {
      return state.overrides[q.id];
    }
    if (!hasAnswer(q)) return false;

    const ans = state.answers[q.id];
    if (q.type === 'mc') {
      return ans === q.answer;
    }
    return q.fields.every((f) => checkField(f, ans[f.key]));
  }

  function getFilteredQuestions() {
    let list = QUESTIONS.slice();
    if (state.shuffledOrder && Array.isArray(state.shuffledOrder)) {
      const posMap = new Map(state.shuffledOrder.map((id, idx) => [id, idx]));
      list.sort((a, b) => (posMap.get(a.id) ?? 999) - (posMap.get(b.id) ?? 999));
    }
    if (state.typeFilter !== 'all') {
      list = list.filter((q) => q.type === state.typeFilter);
    }
    if (state.chapterFilter !== 'all') {
      list = list.filter((q) => q.ch === state.chapterFilter);
    }
    if (state.wrongOnly) {
      list = list.filter((q) => isQuestionRevealed(q) && !evaluateQuestion(q));
    }
    return list;
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved);
      Object.assign(state, parsed);
      if (!HERO_SWATCHES[state.heroSwatch]) state.heroSwatch = 'sand';
    } catch (_) {
      // ignore corrupted storage
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // ignore quota error
    }
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    el.btnTheme.textContent = state.theme === 'dark' ? '☀️' : '🌙';
  }

  function applyHeroSwatch(animate) {
    const key = HERO_SWATCHES[state.heroSwatch] ? state.heroSwatch : 'sand';
    const cfg = HERO_SWATCHES[key];

    el.heroStage.classList.remove('mood-sand', 'mood-aegean', 'mood-graphite');
    el.heroStage.classList.add(cfg.moodClass);

    el.heroDisplayKicker.textContent = cfg.kicker;
    el.heroDisplayWord.textContent = cfg.word;
    el.swatchActiveName.textContent = cfg.name;

    el.swatchGrid.querySelectorAll('.swatch-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.swatch === key);
    });

    const currentSrc = el.hero3dImg.getAttribute('src');
    if (currentSrc !== cfg.img) {
      if (animate) {
        el.hero3dImg.classList.add('is-switching');
        setTimeout(() => {
          el.hero3dImg.src = cfg.img;
          el.hero3dImg.alt = cfg.alt;
          el.hero3dImg.classList.remove('is-switching');
        }, 160);
      } else {
        el.hero3dImg.src = cfg.img;
        el.hero3dImg.alt = cfg.alt;
      }
    }
  }

  function setupParallaxEngine() {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let scrollY = window.scrollY || 0;
    let rafId = null;

    const parallaxImgs = Array.from(document.querySelectorAll('.parallax-obj'));

    el.heroStage.addEventListener('mousemove', (e) => {
      const rect = el.heroStage.getBoundingClientRect();
      targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetMouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    });

    el.heroStage.addEventListener('mouseleave', () => {
      targetMouseX = 0;
      targetMouseY = 0;
    });

    window.addEventListener(
      'scroll',
      () => {
        scrollY = window.scrollY || 0;
      },
      { passive: true }
    );

    function tick() {
      mouseX += (targetMouseX - mouseX) * 0.1;
      mouseY += (targetMouseY - mouseY) * 0.1;

      const heroH = el.heroStage.offsetHeight || 800;
      const heroProgress = Math.min(1.4, Math.max(0, scrollY / heroH));

      // Layer 0: slow backdrop drift
      el.heroBackdropLayer.style.transform = `translate3d(${(-mouseX * 10).toFixed(2)}px, ${(
        -mouseY * 8 +
        heroProgress * 70
      ).toFixed(2)}px, 0) scale(1.04)`;

      // Layer 1: mid-back giant display typography
      el.heroDisplayLayer.style.transform = `translate3d(${(-mouseX * 18).toFixed(2)}px, ${(
        -mouseY * 14 +
        heroProgress * 110
      ).toFixed(2)}px, 0)`;

      // Layer 2: foreground 3D cutout with mouse tilt + scroll glide
      const rotY = (mouseX * 11).toFixed(2);
      const rotX = (-mouseY * 9).toFixed(2);
      const scaleObj = Math.max(0.84, 1 - heroProgress * 0.14).toFixed(3);
      el.heroObjectFrame.style.transform = `perspective(1200px) rotateX(${rotX}deg) rotateY(${rotY}deg) translate3d(${(
        mouseX * 14
      ).toFixed(2)}px, ${(mouseY * 12 - heroProgress * 55).toFixed(2)}px, 0) scale(${scaleObj})`;

      // Editorial sections scroll-driven object motion
      const vh = window.innerHeight || 800;
      parallaxImgs.forEach((img) => {
        const sec = img.closest('.editorial-section');
        if (!sec) return;
        const rect = sec.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) return;
        const progress = (vh - rect.top) / (vh + rect.height); // 0..1 as section traverses viewport
        const centered = progress - 0.5; // -0.5..+0.5
        const dir = Number(img.dataset.parallaxDir || 1);
        const ty = (-centered * 56).toFixed(2);
        const rot = (centered * 9 * dir).toFixed(2);
        const sc = (1 + (0.5 - Math.abs(centered)) * 0.08).toFixed(3);
        img.style.transform = `translate3d(0, ${ty}px, 0) rotate(${rot}deg) scale(${sc})`;
      });

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
    window.addEventListener('beforeunload', () => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  }

  function scrollToArena() {
    el.quizArena.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function formatConceptBullet(text) {
    let html = escapeHtml(text);
    html = html.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
    html = html.replace(
      /\[\[([^\]]+)\]\]/g,
      '<button type="button" class="cloze-term" title="클릭하여 확인">$1</button>'
    );
    return html;
  }

  function renderConcepts() {
    if (!el.conceptGrid) return;
    el.conceptTabs.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.conceptCh === state.conceptChapter);
    });
    el.btnToggleBlind.classList.toggle('active', state.conceptBlind);
    el.btnToggleBlind.textContent = state.conceptBlind
      ? '👁️ 핵심 키워드 모두 보기'
      : '🙈 핵심 키워드 가리기 (암기 모드)';

    el.conceptGrid.classList.toggle('is-blind', state.conceptBlind);

    const list =
      state.conceptChapter === 'all'
        ? CONCEPT_NOTES
        : CONCEPT_NOTES.filter((c) => c.ch === state.conceptChapter);

    el.conceptGrid.innerHTML = list
      .map((c) => {
        const bulletsHtml = c.bullets
          .map((b) => `<li>${formatConceptBullet(b)}</li>`)
          .join('');
        const tableHtml = c.table
          ? `<div class="concept-table-wrap"><table class="data-table"><thead><tr>${c.table.headers
              .map((h) => `<th>${escapeHtml(h)}</th>`)
              .join('')}</tr></thead><tbody>${c.table.rows
              .map(
                (r) =>
                  `<tr>${r.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`
              )
              .join('')}</tbody></table></div>`
          : '';
        return `<article class="concept-card">
          <div>
            <div class="concept-card-head">
              <span class="badge badge-part">${escapeHtml(c.badge)}</span>
              <span class="badge badge-chapter">${CHAPTER_NAMES[c.ch]}</span>
            </div>
            <h3 class="concept-card-title">${escapeHtml(c.title)}</h3>
            <ul class="concept-bullets">${bulletsHtml}</ul>
            ${tableHtml}
          </div>
          <div class="concept-card-foot">
            <button type="button" class="btn btn-xs btn-outline btn-jump-related" data-qid="${c.relatedId}">
              관련 문제 Q${String(c.relatedId).padStart(2, '0')} 풀기 →
            </button>
          </div>
        </article>`;
      })
      .join('');

    el.conceptGrid.querySelectorAll('.cloze-term').forEach((termBtn) => {
      termBtn.addEventListener('click', () => {
        if (!state.conceptBlind) return;
        termBtn.classList.toggle('is-revealed');
      });
    });

    el.conceptGrid.querySelectorAll('.btn-jump-related').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.typeFilter = 'all';
        state.chapterFilter = 'all';
        state.wrongOnly = false;
        state.showingResults = false;
        state.currentId = Number(btn.dataset.qid);
        saveState();
        renderAll();
        scrollToArena();
      });
    });
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function syncTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
    if (state.mode === 'exam' && !state.examSubmitted) {
      el.timerPill.classList.remove('hidden');
      el.headerTimer.textContent = formatTime(state.examSeconds);
      timerHandle = setInterval(() => {
        state.examSeconds += 1;
        el.headerTimer.textContent = formatTime(state.examSeconds);
        saveState();
      }, 1000);
    } else if (state.mode === 'exam' && state.examSubmitted) {
      el.timerPill.classList.remove('hidden');
      el.headerTimer.textContent = formatTime(state.examSeconds);
    } else {
      el.timerPill.classList.add('hidden');
    }
  }

  function renderStimulus(stimulusList) {
    if (!stimulusList || stimulusList.length === 0) {
      el.qStimulus.classList.add('hidden');
      el.qStimulus.innerHTML = '';
      return;
    }
    el.qStimulus.classList.remove('hidden');
    el.qStimulus.innerHTML = stimulusList
      .map((item) => {
        if (item.type === 'box') {
          return `<div class="stimulus-box">${escapeHtml(item.text).replace(/\n/g, '<br>')}</div>`;
        }
        if (item.type === 'list') {
          return `<div class="stimulus-box"><ul>${item.items
            .map((li) => `<li>${escapeHtml(li)}</li>`)
            .join('')}</ul></div>`;
        }
        if (item.type === 'sql') {
          return `<pre class="sql-pre"><code>${escapeHtml(item.code)}</code></pre>`;
        }
        if (item.type === 'algebra') {
          return `<div class="algebra-box">${item.text}</div>`;
        }
        if (item.type === 'er') {
          return `<div class="er-box">${item.nodes
            .map((n) => {
              if (n.kind === 'entity') return `<span class="er-entity">${escapeHtml(n.text)}</span>`;
              if (n.kind === 'rel') return `<span class="er-rel">${escapeHtml(n.text)}</span>`;
              return `<span class="er-card">${escapeHtml(n.text)}</span>`;
            })
            .join('')}</div>`;
        }
        if (item.type === 'tables') {
          return `<div class="tables-wrap">${item.tables
            .map((tbl) => {
              const pks = new Set(tbl.pkHeaders || []);
              const thead = `<tr>${tbl.headers
                .map((h) => `<th class="${pks.has(h) ? 'pk-col' : ''}">${escapeHtml(h)}</th>`)
                .join('')}</tr>`;
              const tbody = tbl.rows
                .map((r) => `<tr>${r.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
                .join('');
              return `<div class="table-block">
                ${tbl.title ? `<div class="stimulus-title">${escapeHtml(tbl.title)}</div>` : ''}
                <table class="data-table"><thead>${thead}</thead><tbody>${tbody}</tbody></table>
              </div>`;
            })
            .join('')}</div>`;
        }
        return '';
      })
      .join('');
  }

  function renderMcOptions(q, revealed) {
    el.qMcArea.classList.remove('hidden');
    el.qShortArea.classList.add('hidden');
    const selected = state.answers[q.id];

    el.qMcArea.innerHTML = q.options
      .map((opt, idx) => {
        const classes = ['mc-option'];
        if (selected === idx) classes.push('selected');
        if (revealed) {
          if (idx === q.answer) classes.push('is-correct');
          else if (selected === idx && idx !== q.answer) classes.push('is-wrong');
        }
        const bodyHtml = q.codeOptions
          ? `<pre class="mc-code"><code>${escapeHtml(opt)}</code></pre>`
          : escapeHtml(opt);
        return `<button type="button" class="${classes.join(' ')}" data-idx="${idx}">
          <span class="mc-num">${CIRCLED[idx]}</span>
          <span class="mc-body">${bodyHtml}</span>
        </button>`;
      })
      .join('');

    el.qMcArea.querySelectorAll('.mc-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.mode === 'exam' && state.examSubmitted) return;
        const idx = Number(btn.dataset.idx);
        state.answers[q.id] = idx;
        if (state.mode === 'study') {
          state.checked[q.id] = true;
        }
        saveState();
        renderAll();
      });
    });
  }

  function renderShortArea(q, revealed) {
    el.qShortArea.classList.remove('hidden');
    el.qMcArea.classList.add('hidden');
    const currentAns = state.answers[q.id] || {};

    const fieldsHtml = q.fields
      .map((f) => {
        const val = currentAns[f.key] || '';
        let fieldClass = 'short-input';
        if (revealed) {
          const ok =
            typeof state.overrides[q.id] === 'boolean'
              ? state.overrides[q.id]
              : checkField(f, val);
          fieldClass += ok ? ' field-correct' : ' field-wrong';
        }
        const disabledAttr = state.mode === 'exam' && state.examSubmitted ? 'disabled' : '';
        return `<div class="short-field">
          <label for="short-${q.id}-${f.key}">${escapeHtml(f.label)}</label>
          <input
            type="text"
            id="short-${q.id}-${f.key}"
            class="${fieldClass}"
            data-key="${f.key}"
            value="${escapeHtml(val)}"
            placeholder="${escapeHtml(f.placeholder || '')}"
            autocomplete="off"
            ${disabledAttr}
          />
        </div>`;
      })
      .join('');

    const showCheckBtn = state.mode === 'study';
    const checkBtnHtml = showCheckBtn
      ? `<div class="short-actions">
          <button type="button" class="btn btn-primary" id="btn-check-short">
            ${revealed ? '다시 채점하기' : '정답 확인'}
          </button>
          <button type="button" class="btn btn-outline" id="btn-show-answer">정답 바로 보기</button>
        </div>`
      : '';

    el.qShortArea.innerHTML = fieldsHtml + checkBtnHtml;

    el.qShortArea.querySelectorAll('.short-input').forEach((input) => {
      input.addEventListener('input', () => {
        if (!state.answers[q.id] || typeof state.answers[q.id] !== 'object') {
          state.answers[q.id] = {};
        }
        state.answers[q.id][input.dataset.key] = input.value;
        if (state.mode === 'study' && state.checked[q.id]) {
          delete state.overrides[q.id];
        }
        saveState();
        updateHeaderAndOmrOnly();
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && state.mode === 'study') {
          e.preventDefault();
          submitShortAnswer(q);
        }
      });
    });

    const btnCheck = document.getElementById('btn-check-short');
    if (btnCheck) {
      btnCheck.addEventListener('click', () => submitShortAnswer(q));
    }
    const btnShow = document.getElementById('btn-show-answer');
    if (btnShow) {
      btnShow.addEventListener('click', () => {
        state.checked[q.id] = true;
        saveState();
        renderAll();
      });
    }
  }

  function submitShortAnswer(q) {
    delete state.overrides[q.id];
    state.checked[q.id] = true;
    saveState();
    renderAll();
  }

  function renderFeedback(q, revealed) {
    if (!revealed) {
      el.qFeedback.classList.add('hidden');
      return;
    }
    const isCorrect = evaluateQuestion(q);
    el.qFeedback.classList.remove('hidden', 'correct', 'wrong');
    el.qFeedback.classList.add(isCorrect ? 'correct' : 'wrong');

    el.feedbackStatus.textContent = isCorrect ? '✓ 정답입니다!' : '✕ 오답입니다.';

    if (q.type === 'short') {
      el.selfGradeControls.classList.remove('hidden');
    } else {
      el.selfGradeControls.classList.add('hidden');
    }

    if (q.type === 'mc') {
      const optText = q.options[q.answer];
      el.feedbackAnswer.innerHTML = `정답: ${CIRCLED[q.answer]} ${
        q.codeOptions
          ? `<pre class="mc-code" style="margin-top:6px;"><code>${escapeHtml(optText)}</code></pre>`
          : escapeHtml(optText)
      }`;
    } else {
      const modelLines = q.fields
        .map((f) => (q.fields.length > 1 ? `${f.label}: ${f.modelAnswer}` : f.modelAnswer))
        .join(' / ');
      el.feedbackAnswer.textContent = `모범 답안: ${modelLines}`;
    }

    el.feedbackExplanation.textContent = `해설: ${q.explanation}`;
  }

  function renderToolbarState() {
    el.modeSwitch.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });
    el.typeFilter.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.type === state.typeFilter);
    });
    el.chapterFilter.value = state.chapterFilter;
    el.btnWrongOnly.classList.toggle('active', state.wrongOnly);
    el.btnShuffle.classList.toggle('active', Boolean(state.shuffledOrder));

    const showSubmit = state.mode === 'exam' && !state.examSubmitted;
    el.btnSubmitExam.classList.toggle('hidden', !showSubmit);

    const wrongTotal = QUESTIONS.filter((q) => isQuestionRevealed(q) && !evaluateQuestion(q)).length;
    el.wrongCount.textContent = String(wrongTotal);
  }

  function updateHeaderAndOmrOnly() {
    const answeredTotal = QUESTIONS.filter((q) => hasAnswer(q)).length;
    const revealedQuestions = QUESTIONS.filter((q) => isQuestionRevealed(q));
    const correctTotal = revealedQuestions.filter((q) => evaluateQuestion(q)).length;

    el.headerProgress.textContent = `${answeredTotal} / ${QUESTIONS.length}`;
    if (state.mode === 'exam' && !state.examSubmitted) {
      el.headerScore.textContent = '제출 대기';
    } else {
      el.headerScore.textContent = `${correctTotal} / ${QUESTIONS.length}`;
    }

    const filtered = getFilteredQuestions();
    const btns = el.omrGrid.querySelectorAll('.omr-btn');
    if (btns.length === filtered.length) {
      filtered.forEach((q, i) => {
        const btn = btns[i];
        btn.className = 'omr-btn';
        if (q.id === state.currentId && !state.showingResults) btn.classList.add('is-current');
        if (isQuestionRevealed(q)) {
          btn.classList.add(evaluateQuestion(q) ? 'is-correct' : 'is-wrong');
        } else if (hasAnswer(q)) {
          btn.classList.add('is-answered');
        }
      });
    }
  }

  function renderOmrAndStats(filtered) {
    el.omrFilterInfo.textContent = `${filtered.length}문항`;
    el.omrGrid.innerHTML = filtered
      .map((q) => {
        const classes = ['omr-btn'];
        if (q.id === state.currentId && !state.showingResults) classes.push('is-current');
        if (isQuestionRevealed(q)) {
          classes.push(evaluateQuestion(q) ? 'is-correct' : 'is-wrong');
        } else if (hasAnswer(q)) {
          classes.push('is-answered');
        }
        return `<button type="button" class="${classes.join(' ')}" data-id="${q.id}" title="Q${String(q.id).padStart(2, '0')}">${String(q.id).padStart(2, '0')}</button>`;
      })
      .join('');

    el.omrGrid.querySelectorAll('.omr-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.currentId = Number(btn.dataset.id);
        state.showingResults = false;
        saveState();
        renderAll();
      });
    });

    const chapters = ['05', '07', '09'];
    el.chapterStats.innerHTML = chapters
      .map((ch) => {
        const group = QUESTIONS.filter((q) => q.ch === ch);
        const solved = group.filter((q) => isQuestionRevealed(q));
        const correct = solved.filter((q) => evaluateQuestion(q)).length;
        const pct = Math.round((correct / group.length) * 100);
        return `<div class="ch-stat-item">
          <div class="ch-stat-top">
            <span>${CHAPTER_NAMES[ch]}</span>
            <span>${correct} / ${group.length}</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${pct}%"></div>
          </div>
        </div>`;
      })
      .join('');
  }

  function renderResultView() {
    el.quizView.classList.add('hidden');
    el.resultView.classList.remove('hidden');

    const total = QUESTIONS.length;
    const correctCount = QUESTIONS.filter((q) => evaluateQuestion(q)).length;
    const pct = Math.round((correctCount / total) * 100);
    el.resultBigScore.textContent = `${correctCount} / ${total}`;
    el.resultPct.textContent = `정답률 ${pct}%`;
    el.resultSubtitle.textContent = `소요 시간 ${formatTime(state.examSeconds)} · 각 문항을 클릭하면 해설 화면으로 이동합니다.`;

    const mcList = QUESTIONS.filter((q) => q.type === 'mc');
    const shortList = QUESTIONS.filter((q) => q.type === 'short');
    const ch05 = QUESTIONS.filter((q) => q.ch === '05');
    const ch07 = QUESTIONS.filter((q) => q.ch === '07');
    const ch09 = QUESTIONS.filter((q) => q.ch === '09');

    const cards = [
      { label: '객관식 (PART 1)', list: mcList },
      { label: '단답·빈칸 (PART 2)', list: shortList },
      { label: 'Ch.05 관계 데이터 모델', list: ch05 },
      { label: 'Ch.07 SQL', list: ch07 },
      { label: 'Ch.09 데이터베이스 설계', list: ch09 }
    ];

    el.resultBreakdown.innerHTML = cards
      .map((c) => {
        const ok = c.list.filter((q) => evaluateQuestion(q)).length;
        const p = Math.round((ok / c.list.length) * 100);
        return `<div class="breakdown-card">
          <div class="b-label">${c.label}</div>
          <div class="b-val">${ok} / ${c.list.length} (${p}%)</div>
        </div>`;
      })
      .join('');

    const wrongQuestions = QUESTIONS.filter((q) => !evaluateQuestion(q));
    if (wrongQuestions.length === 0) {
      el.resultWrongList.innerHTML = `<div class="stimulus-box">🎉 모든 ${total}문항을 맞혔습니다!</div>`;
    } else {
      el.resultWrongList.innerHTML = wrongQuestions
        .map((q) => {
          const modelStr =
            q.type === 'mc'
              ? `${CIRCLED[q.answer]} ${q.options[q.answer].split('\n')[0]}`
              : q.fields.map((f) => f.modelAnswer).join(' / ');
          return `<div class="wrong-item">
            <div class="wrong-item-info">
              <div class="wrong-item-title">Q${String(q.id).padStart(2, '0')} · ${escapeHtml(q.prompt)}</div>
              <div class="wrong-item-ans">정답: ${escapeHtml(modelStr)}</div>
            </div>
            <button type="button" class="btn btn-outline btn-jump-wrong" data-id="${q.id}">문제 보기</button>
          </div>`;
        })
        .join('');

      el.resultWrongList.querySelectorAll('.btn-jump-wrong').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.showingResults = false;
          state.currentId = Number(btn.dataset.id);
          saveState();
          renderAll();
        });
      });
    }
  }

  function renderAll() {
    applyTheme();
    applyHeroSwatch(false);
    renderConcepts();
    renderToolbarState();
    const filtered = getFilteredQuestions();
    renderOmrAndStats(filtered);
    updateHeaderAndOmrOnly();

    if (state.showingResults) {
      renderResultView();
      return;
    }

    el.resultView.classList.add('hidden');
    el.quizView.classList.remove('hidden');

    if (filtered.length === 0) {
      el.emptyState.classList.remove('hidden');
      el.questionCard.classList.add('hidden');
      el.emptyStateMsg.textContent = state.wrongOnly
        ? '아직 오답으로 채점된 문항이 없습니다. 문제를 풀고 오답을 확인해 보세요.'
        : '선택한 필터 조건에 해당하는 문항이 없습니다.';
      return;
    }

    el.emptyState.classList.add('hidden');
    el.questionCard.classList.remove('hidden');

    let idx = filtered.findIndex((q) => q.id === state.currentId);
    if (idx === -1) {
      idx = 0;
      state.currentId = filtered[0].id;
    }
    const q = filtered[idx];
    const revealed = isQuestionRevealed(q);

    el.qNumber.textContent = `Q${String(q.id).padStart(2, '0')}`;
    el.qPart.textContent = `${q.part} · ${q.type === 'mc' ? '객관식' : '단답·빈칸'}`;
    el.qChapter.textContent = CHAPTER_NAMES[q.ch];
    el.qSource.textContent = `원본 ${q.source}`;
    el.qPosition.textContent = `${idx + 1} / ${filtered.length}`;
    el.qPrompt.textContent = q.prompt;

    renderStimulus(q.stimulus);
    if (q.type === 'mc') {
      renderMcOptions(q, revealed);
    } else {
      renderShortArea(q, revealed);
    }
    renderFeedback(q, revealed);

    el.btnPrev.disabled = idx === 0;
    el.btnNext.disabled = idx === filtered.length - 1;
  }

  function renderTrapModal() {
    el.trapList.innerHTML = TRAP_NOTES.map(
      (t) => `<div class="trap-item">
        <div class="trap-item-head">
          <span class="trap-item-title">${escapeHtml(t.title)}</span>
          <button type="button" class="btn btn-xs btn-outline btn-jump-trap" data-id="${t.targetQuestionId}">
            Q${String(t.targetQuestionId).padStart(2, '0')} 바로가기
          </button>
        </div>
        <p class="trap-item-desc">${escapeHtml(t.desc)}</p>
      </div>`
    ).join('');

    el.trapList.querySelectorAll('.btn-jump-trap').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.typeFilter = 'all';
        state.chapterFilter = 'all';
        state.wrongOnly = false;
        state.showingResults = false;
        state.currentId = Number(btn.dataset.id);
        closeTrapModal();
        saveState();
        renderAll();
        scrollToArena();
      });
    });
  }

  function openTrapModal() {
    renderTrapModal();
    el.trapModal.classList.remove('hidden');
  }

  function closeTrapModal() {
    el.trapModal.classList.add('hidden');
  }

  function moveQuestion(delta) {
    const filtered = getFilteredQuestions();
    if (filtered.length === 0) return;
    const idx = filtered.findIndex((q) => q.id === state.currentId);
    const nextIdx = Math.max(0, Math.min(filtered.length - 1, idx + delta));
    state.currentId = filtered[nextIdx].id;
    saveState();
    renderAll();
  }

  function switchMode(nextMode) {
    if (nextMode !== state.mode) {
      state.mode = nextMode;
      state.showingResults = false;
      if (nextMode === 'exam' && !state.examSubmitted) {
        state.examSeconds = 0;
      }
      syncTimer();
      saveState();
      renderAll();
    }
  }

  function bindEvents() {
    // Hero & Editorial interactions
    el.swatchGrid.querySelectorAll('.swatch-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.heroSwatch = btn.dataset.swatch;
        saveState();
        applyHeroSwatch(true);
      });
    });

    el.btnHeroStudy.addEventListener('click', () => {
      switchMode('study');
      scrollToArena();
    });

    el.btnHeroExam.addEventListener('click', () => {
      switchMode('exam');
      scrollToArena();
    });

    el.btnNavExam.addEventListener('click', () => {
      switchMode('exam');
      scrollToArena();
    });

    document.querySelectorAll('[data-jump-chapter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.chapterFilter = btn.dataset.jumpChapter;
        state.typeFilter = 'all';
        state.wrongOnly = false;
        state.showingResults = false;
        const firstInCh = QUESTIONS.find((q) => q.ch === state.chapterFilter);
        if (firstInCh) state.currentId = firstInCh.id;
        saveState();
        renderAll();
        scrollToArena();
      });
    });

    document.querySelectorAll('[data-jump-concept]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.conceptChapter = btn.dataset.jumpConcept;
        saveState();
        renderConcepts();
        if (el.conceptLab) {
          el.conceptLab.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    el.conceptTabs.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.conceptChapter = btn.dataset.conceptCh;
        saveState();
        renderConcepts();
      });
    });

    el.btnToggleBlind.addEventListener('click', () => {
      state.conceptBlind = !state.conceptBlind;
      saveState();
      renderConcepts();
    });

    // Quiz Arena interactions
    el.modeSwitch.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchMode(btn.dataset.mode));
    });

    el.typeFilter.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.typeFilter = btn.dataset.type;
        state.showingResults = false;
        saveState();
        renderAll();
      });
    });

    el.chapterFilter.addEventListener('change', () => {
      state.chapterFilter = el.chapterFilter.value;
      state.showingResults = false;
      saveState();
      renderAll();
    });

    el.btnWrongOnly.addEventListener('click', () => {
      state.wrongOnly = !state.wrongOnly;
      state.showingResults = false;
      saveState();
      renderAll();
    });

    el.btnClearFilters.addEventListener('click', () => {
      state.typeFilter = 'all';
      state.chapterFilter = 'all';
      state.wrongOnly = false;
      saveState();
      renderAll();
    });

    el.btnShuffle.addEventListener('click', () => {
      if (state.shuffledOrder) {
        state.shuffledOrder = null;
      } else {
        const ids = QUESTIONS.map((q) => q.id);
        for (let i = ids.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [ids[i], ids[j]] = [ids[j], ids[i]];
        }
        state.shuffledOrder = ids;
      }
      saveState();
      renderAll();
    });

    el.btnReset.addEventListener('click', () => {
      if (!window.confirm('모든 풀이 기록과 점수를 초기화할까요?')) return;
      state.answers = {};
      state.checked = {};
      state.overrides = {};
      state.examSubmitted = false;
      state.examSeconds = 0;
      state.showingResults = false;
      state.wrongOnly = false;
      state.currentId = 1;
      syncTimer();
      saveState();
      renderAll();
    });

    el.btnSubmitExam.addEventListener('click', () => {
      const answeredCount = QUESTIONS.filter((q) => hasAnswer(q)).length;
      if (answeredCount < QUESTIONS.length) {
        const ok = window.confirm(
          `아직 ${QUESTIONS.length - answeredCount}문항이 미응시 상태입니다. 이대로 제출하고 채점할까요?`
        );
        if (!ok) return;
      }
      state.examSubmitted = true;
      state.showingResults = true;
      syncTimer();
      saveState();
      renderAll();
    });

    el.btnReviewWrong.addEventListener('click', () => {
      state.showingResults = false;
      state.typeFilter = 'all';
      state.chapterFilter = 'all';
      state.wrongOnly = true;
      saveState();
      renderAll();
    });

    el.btnBackToQuiz.addEventListener('click', () => {
      state.showingResults = false;
      saveState();
      renderAll();
    });

    el.btnPrev.addEventListener('click', () => moveQuestion(-1));
    el.btnNext.addEventListener('click', () => moveQuestion(1));

    el.btnMarkCorrect.addEventListener('click', () => {
      state.overrides[state.currentId] = true;
      saveState();
      renderAll();
    });

    el.btnMarkWrong.addEventListener('click', () => {
      state.overrides[state.currentId] = false;
      saveState();
      renderAll();
    });

    el.btnTheme.addEventListener('click', () => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      saveState();
      applyTheme();
    });

    el.btnOpenTraps.addEventListener('click', openTrapModal);
    el.btnCloseTraps.addEventListener('click', closeTrapModal);
    el.btnCloseTrapsBottom.addEventListener('click', closeTrapModal);
    el.trapModal.addEventListener('click', (e) => {
      if (e.target === el.trapModal) closeTrapModal();
    });

    document.addEventListener('keydown', (e) => {
      if (!el.trapModal.classList.contains('hidden')) {
        if (e.key === 'Escape') closeTrapModal();
        return;
      }
      const tag = document.activeElement ? document.activeElement.tagName : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (state.showingResults) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        moveQuestion(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        moveQuestion(1);
      } else if (['1', '2', '3', '4'].includes(e.key)) {
        const filtered = getFilteredQuestions();
        const q = filtered.find((item) => item.id === state.currentId);
        if (q && q.type === 'mc' && !(state.mode === 'exam' && state.examSubmitted)) {
          state.answers[q.id] = Number(e.key) - 1;
          if (state.mode === 'study') state.checked[q.id] = true;
          saveState();
          renderAll();
        }
      }
    });
  }

  loadState();
  bindEvents();
  setupParallaxEngine();
  syncTimer();
  renderAll();
})();
