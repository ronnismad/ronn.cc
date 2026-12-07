(() => {
  'use strict';

  const { escape: h, sections, quickModes, secondsFor, levels, tracks, title, formatTime, words, read, write, dataFor, objectiveCount, speakingSteps } = IELTS;
  const appName = "Ronn's IELTS Mock Test";
  const logoURL = '/english/images/english-with-ronn.png';
  const teachingMark = `<img class="teaching-mark" src="${logoURL}" alt="English with Ronn" width="1886" height="366">`;
  const freeBank = window.IELTS_BANK;
  const main = document.querySelector('#main');
  document.querySelector('.skip').href = location.pathname + location.search + '#main';
  const header = document.querySelector('#header');
  const footer = document.querySelector('#footer');
  const dialog = document.querySelector('#dialog');
  const announcement = document.querySelector('#announcement');
  const icons = {
    moon: '<path d="M20 15a8.5 8.5 0 0 1-11-11 8.5 8.5 0 1 0 11 11Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
    headphones: '<path d="M4 14v-2a8 8 0 1 1 16 0v2M4 13h3v6H5a1 1 0 0 1-1-1v-5Zm16 0h-3v6h2a1 1 0 0 0 1-1v-5Z"/>',
    book: '<path d="M12 6c-2-2-6-2-9-1v13c3-1 7-1 9 1 2-2 6-2 9-1V5c-3-1-7-1-9 1Zm0 0v13"/>',
    pen: '<path d="m5 15-1 5 5-1L20 8l-4-4L5 15Zm8-8 4 4M4 20h16"/>',
    mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-3 0h6"/>',
    arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
    flag: '<path d="M5 21V4m0 1c3-4 8 3 14 0v10c-6 3-11-4-14 0"/>',
    check: '<path d="m5 12 4 4 10-10"/>'
  };
  const sectionInfo = {
    listening: ['headphones', 'About 23–25 min', '4 recordings · 40 questions'],
    reading: ['book', '60 min', '3 sections · 40 questions'],
    writing: ['pen', '60 min', '2 timed writing tasks'],
    speaking: ['mic', 'About 11–14 min', '3 parts · Record and replay']
  };
  const icon = key => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[key]}</svg>`;
  const button = (action, text, extra = '') => `<button type="button" class="btn ${extra}" data-action="${action}">${text}</button>`;
  let selection = read('settings', { track: 'academic', level: 'medium' });
  function siteTheme() {
    try { return localStorage.getItem('ronn-theme'); } catch { return null; }
  }
  let theme = siteTheme() || read('theme', window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  let attempt = read('attempt', null);
  const knownMode = mode => mode === 'full' || Object.hasOwn(quickModes, mode) || sections.includes(mode);
  if (!selection || !Object.hasOwn(tracks, selection.track) || !Object.hasOwn(levels, selection.level)) {
    selection = { track: 'academic', level: 'medium' };
  }
  if (attempt && (!knownMode(attempt.mode) || !Object.hasOwn(tracks, attempt.track) || !Object.hasOwn(levels, attempt.level) || !Array.isArray(attempt.skills) || !attempt.work?.[attempt.skills[attempt.position]])) attempt = null;
  let loadingTest = false;
  let page = 'home';
  let nextSectionAt = 0;
  let audio = null;
  let listeningError = '';
  let speakingMessage = '';
  let microphone = null;
  let recorderSession = null;
  let speakingRun = false;
  let advancing = false;
  let finishing = false;
  let promptPlayback = null;
  let speakingAccessCode = '';
  let assessing = false;
  let refreshCertificate;
  let objectURLs = [];
  const inMemoryAudio = new Map();
  const skill = () => attempt?.skills[attempt.position];
  const work = () => attempt?.work[skill()];
  const quick = () => quickModes[attempt?.mode];
  const modeName = () => quick()?.label ?? (attempt.skills.length > 1 ? 'Full mock' : title(attempt.skills[0]));
  const questionCount = () => objectiveCount(attempt, skill());
  const listeningLengths = () => dataFor(attempt, 'listening').map(part => part.audioSeconds);
  const listeningFile = part => `${part.audio}?voices=3`;
  const listeningTotal = () => listeningLengths().reduce((sum, length) => sum + length, 0);
  const reviewSeconds = () => quick() ? secondsFor(attempt, 'listening') - listeningTotal() : 120;

  function themeButton() {
    return `<button type="button" class="btn ghost theme-toggle" data-action="theme" aria-pressed="${theme === 'dark'}">${icon(theme === 'dark' ? 'sun' : 'moon')}<span>${theme === 'dark' ? 'Light mode' : 'Dark mode'}</span></button>`;
  }

  function setTheme() {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#1b1c1c' : '#f4f1eb');
  }

  function toggleTheme(element) {
    theme = theme === 'dark' ? 'light' : 'dark';
    write('theme', theme);
    try { localStorage.setItem('ronn-theme', theme); } catch {}
    setTheme();
    const focused = document.activeElement === element;
    element.outerHTML = themeButton();
    if (focused) document.querySelector('.theme-toggle')?.focus();
  }

  function say(text) { announcement.textContent = text; }

  function save() {
    if (!write('attempt', attempt)) say('Browser storage is unavailable or full. Keep this page open and download your work when finished.');
  }

  function show(pageName, focus = true) {
    page = pageName;
    if (pageName !== 'transition') nextSectionAt = 0;
    if (pageName !== 'results') refreshCertificate = undefined;
    if (pageName === 'home') renderHome();
    if (pageName === 'test') renderTest();
    if (pageName === 'transition') renderSectionTransition();
    if (pageName === 'results') renderResults();
    if (focus) {
      main.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }

  function setChrome(test = false) {
    if (test) {
      header.innerHTML = '';
      footer.innerHTML = '';
      footer.hidden = true;
      return;
    }
    header.innerHTML = `<div class="wrap"><a class="brand" data-action="home" href="/english/tests/ielts/" aria-label="English with Ronn, IELTS practice home"><img class="brand-logo" src="${logoURL}" alt="English with Ronn" width="1886" height="366"><span class="brand-text">IELTS practice</span></a><div class="row"><a class="english-link" href="/english/tests/#ielts">← All tests</a>${themeButton()}</div></div>`;
    footer.hidden = false;
    footer.innerHTML = `<div class="wrap row spread"><span>Independent practice with original questions.</span><a href="https://www.ielts.org/take-a-test/test-types/ielts-academic-test/ielts-online" target="_blank" rel="noopener">Official IELTS Online format</a></div>`;
  }

  function switches(name, values) {
    return `<div class="segments">${Object.entries(values).map(([key, label]) => `<label><input type="radio" name="${name}" value="${key}" ${selection[name] === key ? 'checked' : ''}><span>${label}</span></label>`).join('')}</div>`;
  }

  function renderHome() {
    setChrome();
    const recent = attempt ? `<div class="resume"><div><h3>${attempt.completed ? 'Latest attempt' : 'Attempt in progress'}</h3><p class="small muted">${h(tracks[attempt.track])} · ${h(levels[attempt.level])} · ${h(modeName())}</p></div>${button(attempt.completed ? 'results' : 'resume', attempt.completed ? 'View results' : 'Resume attempt')}</div>` : '';
    main.innerHTML = `<div class="wrap dashboard">
      <section class="intro" aria-labelledby="hero-title"><div class="intro-copy">
        <h1 id="hero-title">Ronn’s IELTS<br><em>Mock Test</em></h1>
        <p>Try a free 15-minute test, or use a code from Ronnie for longer practice. You can save your answers and return on this device.</p>
      </div><div class="intro-photo" aria-hidden="true"></div></section>
      ${recent}
      <p class="access-status" id="access-status" role="status"></p>
      <div class="test-setup">
        <section class="panel setup" aria-labelledby="settings-title">
          <h2 id="settings-title">Test settings</h2>
          <fieldset><legend>Test type</legend>${switches('track', tracks)}<p class="small muted">Reading and Writing differ by test type.</p></fieldset>
          <fieldset><legend>Difficulty</legend>${switches('level', levels)}<p class="small muted" id="level-note"></p></fieldset>
        </section>
        <section class="mode-list" aria-labelledby="mode-title">
          <h2 id="mode-title">Choose a test</h2>
          <article class="panel test-option free-option"><div><span class="access-label">Free practice</span><h3>15-minute test</h3><p>Reading for 8 minutes, then a 7-minute writing task.</p></div>${button('start-quick-15', 'Start free test', 'primary')}</article>
          <article class="panel test-option"><div><span class="access-label">Code required</span><h3>30-minute test</h3><p>One listening recording, one reading passage and a short writing task.</p></div>${button('start-quick-30', 'Open 30-minute test')}</article>
          <article class="panel test-option"><div><span class="access-label">Code required</span><h3>Full mock</h3><p>Listening, Reading, Writing and Speaking in about 2 hours 45 minutes.</p></div>${button('start-full', 'Open full mock')}</article>
        </section>
      </div>
      <details class="single-practice"><summary>Practise one skill with a full mock code</summary><div class="skills">${sections.map(section => {
        const [symbol, duration, structure] = sectionInfo[section];
        return `<article class="panel skill"><span class="symbol">${icon(symbol)}</span><h3>${title(section)}</h3><p class="muted">${duration}<br>${structure}</p>${button(`start-${section}`, `Start ${section}`)}</article>`;
      }).join('')}</div></details>
      <details class="format-note"><summary>How practice scores work</summary><p>Listening and Reading are marked automatically. Writing and Speaking are for self-review or feedback from your teacher. You can download your responses and a practice certificate.</p><p>The full Academic mock follows the four-section structure of computer-delivered IELTS. Official IELTS Online Speaking uses a live examiner. Here you practise with recorded questions.</p></details>
    </div>`;
    const format = new URLSearchParams(location.search).get('format');
    if (['quick-15', 'quick-30', 'full'].includes(format)) {
      main.querySelectorAll('.mode-list .test-option').forEach(card => {
        if (!card.querySelector(`[data-action="start-${format}"]`)) card.remove();
      });
      main.querySelector('#mode-title').textContent = 'Your selected test';
      const other = document.createElement('a');
      other.href = '/english/tests/ielts/';
      other.textContent = 'See all IELTS formats';
      main.querySelector('.mode-list').append(other);
    }
    updateLevelNote();
  }

  function updateLevelNote() {
    const notes = { easy: 'More direct language and slower listening audio.', medium: 'More paraphrasing and a moderate listening pace.', difficult: 'Denser material and more inference.' };
    const note = document.querySelector('#level-note');
    if (note) note.textContent = notes[selection.level];
  }

  function confirmBox(heading, message, label, proceed) {
    dialog.innerHTML = `<h2 id="dialog-title">${h(heading)}</h2><p class="muted" style="margin-top:8px">${h(message)}</p><form method="dialog" class="row"><button class="btn" value="cancel" autofocus>Cancel</button><button class="btn primary" value="confirm">${h(label)}</button></form>`;
    dialog.returnValue = 'cancel';
    dialog.addEventListener('close', () => {
      if (dialog.returnValue === 'confirm') proceed();
    }, { once: true });
    dialog.showModal();
  }

  function askForCode(scope) {
    const label = scope === 'full' ? 'full mock' : '30-minute test';
    const subject = encodeURIComponent('IELTS access request: ' + label);
    const message = encodeURIComponent('Hi Ronnie,\r\n\r\nCould I get an access code for the IELTS ' + label + '?\r\n\r\nThanks!');
    const requestLink = 'mailto:sutanuchatterjee93@gmail.com?subject=' + subject + '&body=' + message;
    dialog.innerHTML = `<h2 id="dialog-title">Unlock the ${label}</h2>
      <p class="muted">Enter or paste the access code Ronnie sent you for this test.</p>
      <form class="access-form"><label for="test-code">Access code</label>
        <input id="test-code" class="short" name="code" type="text" required autocomplete="off" autocapitalize="off" spellcheck="false" autofocus aria-describedby="code-error">
        <p id="code-error" class="code-error" role="status"></p>
        <div class="row"><button type="submit" class="btn primary">Unlock test</button><button type="button" class="btn" id="cancel-code">Cancel</button></div>
      </form><p class="small" style="margin-top:16px"><a href="${h(requestLink)}">Request an IELTS access code</a></p>`;
    return new Promise(resolve => {
      const form = dialog.querySelector('form');
      const input = form.elements.code;
      const submit = form.querySelector('[type=submit]');
      const feedback = dialog.querySelector('#code-error');
      const controller = new AbortController();
      dialog.addEventListener('close', () => {
        controller.abort();
        input.value = '';
        resolve(dialog.returnValue === 'unlocked');
      }, { once: true });
      dialog.querySelector('#cancel-code').onclick = () => dialog.close('cancel');
      form.onsubmit = async event => {
        event.preventDefault();
        if (submit.disabled) return;
        const code = input.value.trim();
        if (!code) { feedback.textContent = 'Enter your access code.'; input.focus(); return; }
        input.removeAttribute('aria-invalid');
        feedback.textContent = 'Checking your code…';
        submit.disabled = true;
        try {
          const response = await fetch('./api/access', {
            method: 'POST', credentials: 'same-origin', cache: 'no-store', signal: controller.signal,
            headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code, mode: scope })
          });
          if (response.ok && response.headers.get('Content-Type')?.includes('application/json')) { dialog.close('unlocked'); return; }
          if (response.status === 403 || response.status === 400 || response.status === 401) {
            input.setAttribute('aria-invalid','true');
            feedback.textContent = 'This code is invalid, expired or for a different test. Check the code or ask Ronnie for a new one.';
            input.focus();
          } else if (response.status === 429) {
            feedback.textContent = 'Too many attempts. Wait a minute, then try again.';
          } else {
            feedback.textContent = 'The access service is unavailable. Please try again shortly.';
          }
        } catch (error) {
          if (error.name !== 'AbortError') feedback.textContent = 'Could not reach the test. Check your connection and try again.';
        } finally { submit.disabled = false; }
      };
      dialog.returnValue = 'cancel';
      dialog.showModal();
    });
  }

  async function openWithAccess(mode, proceed) {
    if (loadingTest || !knownMode(mode) || page !== 'home') return;
    if (mode === 'quick-15') { window.IELTS_BANK = freeBank; proceed(); return; }
    loadingTest = true;
    const status = document.querySelector('#access-status');
    const scope = mode === 'quick-30' ? 'quick30' : 'full';
    const getBank = () => fetch(`./api/bank?mode=${scope}`, { credentials: 'same-origin', cache: 'no-store' });
    status.textContent = 'Checking test access…';
    try {
      let response = await getBank();
      if (response.status === 403 || response.status === 401) {
        status.textContent = '';
        if (!await askForCode(scope)) return;
        status.textContent = 'Opening your test…';
        response = await getBank();
        if (response.status === 403 || response.status === 401) {
          status.textContent = 'Access could not be saved. Allow site cookies, then open the test again.';
          return;
        }
      }
      if (!response.ok || !response.headers.get('Content-Type')?.includes('application/json')) throw new Error('Unavailable');
      const bank = await response.json();
      if (!bank.easy || !bank.medium || !bank.difficult) throw new Error('Incomplete material');
      window.IELTS_BANK = bank;
      status.textContent = '';
      proceed();
    } catch {
      status.textContent = 'Could not load this test. Check your connection and try again. The 15-minute test is free.';
    } finally { loadingTest = false; }
  }

  function startAttempt(mode) {
    const make = () => {
      const oldClips = attempt?.work.speaking?.clips.map(clip => clip.id) ?? [];
      if (oldClips.length) IELTS.removeAudio(oldClips).catch(() => {});
      oldClips.forEach(id => inMemoryAudio.delete(id));
      listeningError = '';
      speakingMessage = '';
      attempt = IELTS.makeAttempt(selection.track, selection.level, quickModes[mode]?.skills ?? (mode === 'full' ? sections : [mode]), mode);
      save();
      show('test');
    };
    void openWithAccess(mode, () => {
      if (attempt) {
        confirmBox('Start a new attempt?', 'Your current attempt, answers and saved recordings will be replaced. Download any results you want to keep before starting again.', 'Start new attempt', make);
      } else make();
    });
  }

  function startTimedSection() {
    const seconds = secondsFor(attempt, skill());
    if (!seconds || work().deadline) return;
    work().deadline = Date.now() + seconds * 1000;
    save();
    renderTest();
    main.querySelector('h2')?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function renderTest() {
    setChrome(true);
    const current = skill();
    if (!current || attempt.completed) { show('results'); return; }
    const status = `${tracks[attempt.track]} · ${levels[attempt.level]}${quick() ? ` · ${quick().label}` : ''}${attempt.skills.length > 1 ? ` · Section ${attempt.position + 1} of ${attempt.skills.length}` : ''}`;
    const editActive = listeningActive() || work().deadline || (current === 'speaking' && work().step > 0);
    main.innerHTML = `<div class="test-head"><div class="wrap">
      <div class="row test-label"><div class="test-name">${teachingMark}${title(current)}</div><span class="timer" id="clock" role="timer" aria-label="Time remaining">${icon('clock')} <span>–:–</span></span></div>
      <div class="row test-actions">${themeButton()}${button('leave', 'Save and exit', 'ghost')} ${editActive ? button('submit', 'End section', 'primary') : ''}</div>
    </div></div><p class="wrap test-context small muted">${h(status)}</p><div class="wrap test-body" id="test-body"></div>`;
    if (current === 'listening') renderListening();
    if (current === 'reading' || current === 'writing') {
      if (!work().deadline) renderReady(current);
      else if (current === 'reading') renderObjective();
      else renderWriting();
    }
    if (current === 'speaking') renderSpeaking();
    updateClock();
  }

  function renderReady(current) {
    const minutes = secondsFor(attempt, current) / 60;
    const descriptor = current === 'reading'
      ? `Answer ${questionCount()} questions ${quick() ? 'on one reading section' : 'across three sections'} in ${minutes} minutes. Use any remaining time to check your answers.`
      : quick() ? `Complete one shorter writing task in ${minutes} minutes. Aim for ${quick().target}.`
      : 'Complete both tasks in 60 minutes. Aim to spend about 20 minutes on Task 1 and 40 minutes on Task 2.';
    document.querySelector('#test-body').innerHTML = `<section class="pane stack" aria-labelledby="ready-title">
      <h2 id="ready-title" tabindex="-1">${title(current)} instructions</h2><p>${descriptor}</p><p class="muted">The timer keeps running if you exit or switch tabs.</p><div>${button('begin-timed', `Begin ${current}`, 'primary')}</div>
    </section>`;
  }

  function tabBar(labels, current, key = 'part') {
    return `<nav class="tabs" aria-label="Test parts">${labels.map((label, index) => `<button type="button" class="btn ${index === current ? 'current' : ''}" ${index === current ? 'aria-current="true"' : ''} data-action="${key}" data-index="${index}">${h(label)}</button>`).join('')}</nav>`;
  }

  function renderPassage(unit) {
    const withLetters = unit.questions.some(question => question.kind === 'match');
    let index = 0;
    return `<article class="pane passage-pane passages" aria-label="Reading passage" tabindex="0">${unit.text.some(paragraph => paragraph.startsWith('## ')) ? '' : `<h3>${h(unit.title)}</h3>`}${unit.text.map(paragraph => paragraph.startsWith('## ')
      ? `<h3>${h(paragraph.slice(3))}</h3>`
      : `<p>${withLetters ? `<strong class="para">${'ABCDE'[index++] ?? ''}</strong>` : ''}${h(paragraph)}</p>`).join('')}</article>`;
  }

  function instruction(kind, limit) {
    if (kind === 'short') return limit;
    if (kind === 'tf') return 'Choose True if the statement agrees with the text, False if it contradicts the text, or Not given if the text does not say.';
    if (kind === 'yn') return 'Choose Yes if the statement agrees with the writer’s view, No if it contradicts the view, or Not given if the view is not stated.';
    if (kind === 'match') return 'Choose the letter of the paragraph that contains this information. You may use a letter more than once.';
    return 'Choose the correct answer.';
  }

  function questionMarkup(question, index, limit) {
    const value = work().answers[index] ?? '';
    const prompt = `<span class="q-no">${index + 1}</span>${h(question.prompt)}`;
    const hint = instruction(question.kind, limit);
    const hintMarkup = `<p class="small muted" id="hint-${index}">${h(hint)}</p>`;
    if (question.kind === 'short') {
      return `<div class="q focus-q" id="question-${index}" tabindex="-1"><h3><label for="answer-${index}">${prompt}</label></h3>${hintMarkup}<input class="short" id="answer-${index}" aria-describedby="hint-${index}" autocomplete="off" spellcheck="false" data-answer="${index}" value="${h(value)}"></div>`;
    }
    if (question.kind === 'match') {
      return `<div class="q focus-q" id="question-${index}" tabindex="-1"><h3><label for="answer-${index}">${prompt}</label></h3>${hintMarkup}<select id="answer-${index}" aria-describedby="hint-${index}" data-answer="${index}"><option value="">Choose a paragraph</option>${question.options.map(option => `<option value="${h(option)}" ${option === value ? 'selected' : ''}>${h(option)}</option>`).join('')}</select></div>`;
    }
    return `<fieldset class="q focus-q" id="question-${index}" tabindex="-1" aria-describedby="hint-${index}"><legend>${prompt}</legend>${hintMarkup}<div class="choices">${question.options.map((option, optionIndex) => `<label><input type="radio" name="q${index}" data-answer="${index}" value="${h(option)}" ${option === value ? 'checked' : ''}><span>${question.kind === 'mc' ? `<strong>${'ABC'[optionIndex]}.</strong> ` : ''}${h(option)}</span></label>`).join('')}</div></fieldset>`;
  }

  function renderObjective() {
    const listening = skill() === 'listening';
    const units = dataFor(attempt, skill());
    const active = work().part;
    const unit = units[active];
    const start = units.slice(0, active).reduce((sum, p) => sum + p.questions.length, 0);
    const end = start + unit.questions.length;
    const total = units.reduce((sum, p) => sum + p.questions.length, 0);
    const limit = listening && attempt.level === 'easy' ? 'Write ONE WORD AND/OR A NUMBER.' : listening ? 'Write NO MORE THAN TWO WORDS AND/OR A NUMBER.' : 'Write NO MORE THAN TWO WORDS AND/OR A NUMBER.';
    const controls = listening ? listeningControls() : '';
    const content = `<section class="pane" aria-labelledby="question-title"><h2 id="question-title" tabindex="-1">${listening ? `Questions ${start + 1}–${end}` : h(unit.title)}</h2>${unit.questions.map((question, i) => questionMarkup(question, start + i, limit)).join('')}</section>`;
    document.querySelector('#test-body').innerHTML = `${controls}${tabBar(units.map((_, i) => `${listening ? 'Part' : 'Section'} ${i + 1}`), active)}
      <div class="test-layout ${listening ? '' : 'split'}">${listening ? '' : renderPassage(unit)}${content}</div>
      <nav class="pane q-nav" aria-label="Question navigator"><div class="answer-progress"><label for="answer-progress" id="answer-tally">Questions answered</label><progress id="answer-progress" max="${total}" value="0"></progress></div><div class="q-grid">${Array.from({ length: total }, (_, index) => `<button class="q-button" type="button" data-action="question" data-index="${index}">${index + 1}</button>`).join('')}</div>
      <div class="row">${button('previous-q', 'Previous')} ${button('next-q', 'Next')} ${button('flag', `${icon('flag')} Review later`)}</div></nav>`;
    updateNavigator();
  }

  function updateNavigator() {
    const progress = main.querySelector('#answer-progress');
    if (progress) {
      progress.value = Object.values(work().answers).filter(value => value.trim()).length;
      main.querySelector('#answer-tally').textContent = `${progress.value} of ${progress.max} answered`;
    }
    for (const element of main.querySelectorAll('.q-button')) {
      const index = Number(element.dataset.index);
      const answered = Boolean(work().answers[index]?.trim());
      const flagged = Boolean(work().flags[index]);
      const current = index === work().focus;
      element.classList.toggle('answered', answered);
      element.classList.toggle('flagged', flagged);
      element.classList.toggle('active', current);
      element.setAttribute('aria-label', `Question ${index + 1}, ${answered ? 'answered' : 'unanswered'}${flagged ? ', marked for review' : ''}`);
      if (current) element.setAttribute('aria-current', 'true');
      else element.removeAttribute('aria-current');
    }
    const flag = main.querySelector('[data-action="flag"]');
    if (!flag) return;
    const marked = Boolean(work().flags[work().focus]);
    flag.setAttribute('aria-pressed', String(marked));
    flag.innerHTML = `${icon('flag')} ${marked ? 'Remove review flag' : 'Review later'}`;
    main.querySelector('[data-action="previous-q"]').disabled = work().focus === 0;
    main.querySelector('[data-action="next-q"]').disabled = work().focus === questionCount() - 1;
  }

  function openQuestion(index, placeFocus = true) {
    if (index < 0 || index >= questionCount()) return;
    const units = dataFor(attempt, skill());
    let start = 0;
    const part = units.findIndex(unit => {
      start += unit.questions.length;
      return index < start;
    });
    work().focus = index;
    if (work().part !== part || !main.querySelector('.q-nav')) {
      work().part = part;
      renderObjective();
    } else updateNavigator();
    save();
    const question = document.querySelector(`#question-${index}`);
    if (placeFocus) {
      question?.focus({ preventScroll: true });
      question?.scrollIntoView({ block: 'nearest' });
    }
  }

  function openPart(index) {
    if (skill() === 'writing') {
      work().part = index;
      save();
      renderWriting();
      document.querySelector('#writing-response')?.focus({ preventScroll: true });
      return;
    }
    const units = dataFor(attempt, skill());
    openQuestion(units.slice(0, index).reduce((sum, unit) => sum + unit.questions.length, 0));
  }

  function writingVisual(task) {
    if (task.columns) return `<table class="data-table"><caption>${h(task.title)}</caption><thead><tr>${task.columns.map(col => `<th scope="col">${h(col)}</th>`).join('')}</tr></thead><tbody>${task.rows.map(row => `<tr><th scope="row">${h(row[0])}</th>${row.slice(1).map(value => `<td>${h(value)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    if (!task.years) return '';
    const maximum = Math.max(...task.rows.flatMap(row => row.slice(1)));
    return `<figure style="margin:15px 0 0"><figcaption><strong>${h(task.title)}</strong></figcaption><div class="bar-chart">${task.rows.map(row => `<div class="bar-group"><strong>${h(row[0])}</strong>${row.slice(1).map((value, i) => `<div class="bar-row"><span>${h(task.years[i])}</span><span class="bar ${i ? 'alt' : ''}" aria-hidden="true" style="width:${value / maximum * 100}%"></span><span>${value}</span></div>`).join('')}</div>`).join('')}</div></figure>`;
  }

  function renderWriting() {
    const index = work().part;
    const task = dataFor(attempt, 'writing')[index];
    const taskNumber = (quick()?.task ?? index) + 1;
    const instruction = quick() ? `Aim for ${quick().target} in ${secondsFor(attempt, 'writing') / 60} minutes.`
      : `Spend about ${index === 0 ? '20' : '40'} minutes. Write at least ${index === 0 ? 150 : 250} words.`;
    const value = work().answers[index] ?? '';
    document.querySelector('#test-body').innerHTML = `${quick() ? '' : tabBar(['Task 1', 'Task 2'], index)}<div class="test-layout split">
      <section class="pane passage-pane stack"><h2 tabindex="-1">${quick() ? 'Short writing task' : `Writing Task ${taskNumber}`}</h2><p class="muted small">${h(instruction)}</p>
      <p>${h(task.prompt)}</p>${task.bullets ? `<ul>${task.bullets.map(item => `<li>${h(item)}</li>`).join('')}</ul>` : ''}${task.opening ? `<p>Begin your letter <strong>${h(task.opening)}</strong></p>` : ''}
      ${taskNumber === 2 ? '<p>Give reasons for your answer and include relevant examples from your own knowledge or experience.</p>' : ''}${writingVisual(task)}</section>
      <section class="pane"><div class="row spread"><h3><label for="writing-response">Your response</label></h3><span class="small muted" id="word-count">${words(value)} words</span></div>
      <textarea id="writing-response" class="answer-box" data-answer="${index}" spellcheck="false" autocomplete="off" autocorrect="off" aria-describedby="word-count">${h(value)}</textarea></section></div>`;
  }

  function listeningActive() {
    return skill() === 'listening' && (work().listeningBegun || work().listeningStarted !== null || work().playhead > 0 || work().reviewStarted !== null);
  }

  function listeningPosition() {
    const state = work();
    const elapsed = audio ? Math.max(state.playhead, Number(audio.dataset.start) + audio.currentTime) : state.playhead;
    let start = 0;
    const lengths = listeningLengths();
    for (let index = 0; index < lengths.length; index++) {
      if (elapsed < start + lengths[index] - 0.15) return { index, offset: elapsed - start, elapsed, start };
      start += lengths[index];
    }
    return { index: lengths.length, offset: 0, elapsed, start };
  }

  function listeningControls() {
    const state = work();
    const paused = state.playhead > 0 || state.listeningStarted !== null;
    if (listeningError) return `<div class="banner listening-controls warn row spread"><p>${h(listeningError)}</p>${button('play-listening', paused ? 'Resume audio' : 'Start audio', 'primary')}</div>`;
    if (state.reviewStarted !== null) return '<p class="banner listening-controls">The audio has ended. Use the remaining time to check your answers.</p>';
    if (state.listeningReadyAt) {
      const seconds = Math.max(0, Math.ceil((state.listeningReadyAt - Date.now()) / 1000));
      return `<div class="banner listening-controls row spread"><div><strong>Preview the questions</strong><p class="small muted">Playback starts in <span id="listening-countdown">${seconds}</span> seconds.</p></div>${button('continue-listening', 'Continue now', 'primary')}</div>`;
    }
    if (!listeningActive()) return `<div class="banner listening-controls row spread"><p>The recording plays once. You’ll have 15 seconds to preview the questions before playback.</p>${button('prepare-listening', 'Start audio', 'primary')}</div>`;
    if (!audio) return `<div class="banner listening-controls row spread"><p>Have your headphones ready.</p>${button('play-listening', paused ? 'Resume audio' : 'Start audio', 'primary')}</div>`;
    const parts = listeningLengths().length;
    return `<p class="banner listening-controls">${icon('headphones')} <span id="listening-status">${state.listeningStarted === null ? 'Loading' : 'Playing'} Part ${audio.dataset.part} of ${parts}</span></p>`;
  }

  function renderListening() {
    if (listeningActive()) renderObjective();
    else document.querySelector('#test-body').innerHTML = `<section class="pane stack" aria-labelledby="listen-title"><h2 id="listen-title" tabindex="-1">Listening instructions</h2><p>${quick() ? 'You have 8 minutes for one recording, 10 questions and an answer check. Answer as you listen.' : 'There are four recordings and 40 questions. Answer as you listen. You have two minutes to check answers after the last recording.'}</p><p class="small muted">The recording gives you 30 seconds to read each group of questions.</p>${listeningControls()}</section>`;
  }

  function prepareListening() {
    if (listeningActive()) return;
    work().listeningBegun = true;
    work().listeningReadyAt = Date.now() + 15000;
    save();
    renderTest();
    document.querySelector('#question-title')?.focus();
    say('The recording starts in 15 seconds. Choose Continue now to skip the preview.');
  }

  function stopAudio() {
    if (!audio) return;
    const old = audio;
    audio = null;
    old.pause();
    old.removeAttribute('src');
    old.load();
  }

  function saveListeningPosition() {
    if (page !== 'test' || skill() !== 'listening') return;
    if (audio) work().playhead = listeningPosition().elapsed;
    work().listeningStarted = null;
    work().listeningReadyAt = null;
  }

  function listeningFailed(element, error) {
    if (audio !== element) return;
    const state = work();
    state.playhead = Math.max(state.playhead, Number(element.dataset.start) + element.currentTime);
    state.listeningStarted = null;
    stopAudio();
    listeningError = error?.name === 'NotAllowedError'
      ? 'Your browser paused automatic playback. Use the audio button to continue.'
      : `Part ${element.dataset.part} could not play. Check your connection and try again.`;
    save();
    renderTest();
    document.querySelector('[data-action="play-listening"]')?.focus();
  }

  function playListening() {
    if (audio || work().reviewStarted !== null) return;
    listeningError = '';
    const state = work();
    const position = listeningPosition();
    const lengths = listeningLengths();
    if (position.index >= lengths.length) { startListeningReview(position); return; }
    const preview = state.listeningReadyAt && document.querySelector('.listening-controls');
    state.listeningBegun = true;
    state.listeningReadyAt = null;
    state.playhead = position.elapsed;
    state.listeningStarted = null;
    save();
    const element = new Audio(listeningFile(dataFor(attempt, 'listening')[position.index]));
    audio = element;
    element.dataset.start = position.start;
    element.dataset.part = position.index + 1;
    element.preload = 'auto';
    if (position.offset > 0) {
      element.addEventListener('loadedmetadata', () => {
        if (audio === element) element.currentTime = Math.min(position.offset, Math.max(0, element.duration - 0.1));
      }, { once: true });
    }
    element.addEventListener('error', () => listeningFailed(element));
    let savedAt = position.elapsed;
    element.addEventListener('timeupdate', () => {
      if (audio !== element) return;
      const elapsed = position.start + element.currentTime;
      if (elapsed - savedAt >= 4) { savedAt = elapsed; state.playhead = elapsed; save(); }
    });
    element.addEventListener('ended', () => {
      if (audio !== element) return;
      state.playhead = position.start + lengths[position.index];
      state.listeningStarted = null;
      stopAudio();
      save();
      const next = listeningPosition();
      if (next.index < lengths.length) {
        state.part = next.index;
        state.focus = next.index * 10;
      }
      playListening();
    });
    element.play().then(() => {
      if (audio !== element) return;
      state.listeningStarted = Date.now() - state.playhead * 1000;
      save();
      const status = document.querySelector('#listening-status');
      if (status) status.textContent = `Playing Part ${element.dataset.part} of ${lengths.length}`;
      updateClock();
    }, error => listeningFailed(element, error));
    if (preview) {
      const buttonFocused = document.activeElement?.dataset?.action === 'continue-listening';
      preview.outerHTML = listeningControls();
      if (buttonFocused) document.querySelector('#question-title')?.focus();
    } else renderTest();
  }

  function startListeningReview(position) {
    if (work().reviewStarted !== null) return;
    stopAudio();
    work().listeningReadyAt = null;
    work().reviewStarted = Date.now() - Math.max(0, position.elapsed - position.start) * 1000;
    save();
    renderTest();
    say('The final answer check has started.');
  }

  function remaining() {
    const current = skill();
    const state = work();
    if (current === 'listening') {
      if (state.reviewStarted !== null) return (state.reviewStarted - Date.now()) / 1000 + reviewSeconds();
      if (state.listeningStarted !== null || state.playhead > 0) {
        return listeningTotal() + reviewSeconds() - listeningPosition().elapsed;
      }
      return null;
    }
    return state.deadline ? (state.deadline - Date.now()) / 1000 : secondsFor(attempt, current) ?? null;
  }

  function updateClock() {
    const clock = document.querySelector('#clock');
    if (!clock || page !== 'test' || !work() || finishing) return;
    if (skill() === 'listening' && work().listeningReadyAt) {
      const seconds = Math.ceil((work().listeningReadyAt - Date.now()) / 1000);
      if (seconds <= 0) { playListening(); return; }
      const countdown = document.querySelector('#listening-countdown');
      if (countdown && countdown.textContent !== String(seconds)) countdown.textContent = String(seconds);
    }
    const seconds = remaining();
    clock.querySelector('span').textContent = seconds === null ? '–:–' : formatTime(seconds);
    clock.classList.toggle('soon', seconds !== null && seconds <= 120);
    if (skill() === 'listening' && work().listeningStarted !== null && work().reviewStarted === null && listeningPosition().index === listeningLengths().length) {
      if (!audio || seconds <= 0) startListeningReview(listeningPosition());
    }
    if (skill() === 'speaking') {
      if (work().deadline && seconds <= 0 && speakingRun && !advancing) void advanceSpeaking();
    } else if (seconds !== null && seconds <= 0) void finishSection();
  }

  function currentStep(index = work().step) {
    const step = speakingSteps(dataFor(attempt, 'speaking'))[index];
    const prompt = work().dynamicQuestions?.[index];
    return step && prompt ? { ...step, prompt } : step;
  }

  function renderSpeaking() {
    const step = currentStep();
    const message = speakingMessage ? `<p class="banner warn" role="status">${h(speakingMessage)}</p>` : '';
    if (!speakingRun) {
      const resumed = work().step > 0 || work().deadline !== null || work().clips.length > 0;
      const canUseAI = Boolean(window.RonnSpeaking) && (!resumed || work().examiner === 'ai');
      const canUseScripted = !canUseAI || !resumed || work().examiner !== 'ai';
      document.querySelector('#test-body').innerHTML = `<section class="pane speaking stack"><h2 tabindex="-1">Speaking instructions</h2>
        <p>Answer interview questions, prepare for one minute and speak for up to two minutes on a cue card, then answer discussion questions.</p>
        <p class="muted">Use headphones if you record. Your recordings stay in this browser, and you can replay or download them after the test.</p>${message}
        <label><input type="checkbox" id="speak-toggle" ${work().readPrompts !== false ? 'checked' : ''}> Play the examiner's voice</label>
        ${canUseAI ? `<div class="banner speaking-choice"><h3>AI examiner</h3><p class="small">The examiner listens to your audio, asks follow-up questions and estimates your performance on the four Speaking criteria. Starting this mode sends your recorded responses to Google Gemini for follow-ups and assessment.</p>
          <label class="small">Speaking access code, if provided<br><input class="short" type="password" id="speaking-access-code" autocomplete="off"></label>
          <div>${button('begin-ai-speaking', `${icon('mic')} ${resumed ? 'Resume AI Speaking' : 'Start AI Speaking'}`, 'primary')}</div></div>` : ''}
        ${canUseScripted ? `<div class="row">${button('begin-speaking', resumed ? 'Resume recorded practice' : 'Practise with fixed questions')}${button('speaking-no-mic', 'Practise without recording')}</div>` : ''}</section>`;
      return;
    }
    if (!step) return;
    const data = dataFor(attempt, 'speaking');
    const index = step.part === 1 ? work().step + 1 : work().step - 8;
    const status = step.prep ? 'Preparation · 1 minute' : step.part === 2 && step.bullets ? 'Long turn · Speak for up to 2 minutes' : `Question ${step.part === 2 ? 1 : index}`;
    const recording = Boolean(microphone && !step.prep && recorderSession);
    document.querySelector('#test-body').innerHTML = `<section class="pane speaking stack">
      <p class="label">${work().examiner === 'ai' ? 'AI examiner · ' : ''}Part ${step.part} of 3 · ${h(step.title)}</p><h2 tabindex="-1">${h(step.prompt)}</h2>
      ${step.bullets ? `<ul>${step.bullets.map(item => `<li>${h(item)}</li>`).join('')}</ul>` : ''}
      <div class="banner row spread"><span><strong>${h(status)}</strong>${step.prep ? '<br><span class="small">Use this minute to plan what you will say.</span>' : ''}</span><span class="small" id="recording-status">${recording ? '<span class="status-dot"></span>Microphone on' : step.prep ? '' : 'Practice without recording'}</span></div>
      ${message}<div class="row">${button('speak-next', step.prep ? 'Start speaking now' : work().step === speakingSteps(data).length - 1 ? 'Finish Speaking' : 'Next question', 'primary')}</div>
      </section>`;
  }

  async function beginSpeaking(useMicrophone, examiner = 'scripted') {
    if (speakingRun || advancing || finishing) return;
    advancing = true;
    const owner = attempt.id;
    speakingMessage = '';
    work().readPrompts = Boolean(document.querySelector('#speak-toggle')?.checked);
    let stream;
    try {
      if (examiner === 'ai') {
        speakingAccessCode = document.querySelector('#speaking-access-code')?.value.trim() || speakingAccessCode;
        const ai = await RonnSpeaking.status(speakingAccessCode);
        if (!ai.ready) throw new Error('The site owner needs to connect the AI Speaking service.');
        if (!ai.authorised) throw new Error('Enter the speaking access code supplied by your teacher.');
        if (page !== 'test' || attempt.id !== owner || skill() !== 'speaking') return;
      }
      if (useMicrophone) {
        if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
          throw new Error('Open this page over HTTPS or localhost in a browser that supports microphone recording.');
        }
        stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      }
      if (page !== 'test' || attempt.id !== owner || skill() !== 'speaking') {
        stream?.getTracks().forEach(track => track.stop());
        return;
      }
      microphone = stream ?? null;
      work().examiner = examiner;
      if (examiner === 'ai' && work().readPrompts) RonnSpeaking.warmVoice();
      save();
      speakingRun = true;
      await startSpeakingStep(true);
    } catch (error) {
      stream?.getTracks().forEach(track => track.stop());
      if (page !== 'test' || attempt.id !== owner || skill() !== 'speaking') return;
      microphone = null;
      speakingRun = false;
      speakingMessage = error.name === 'NotAllowedError' ? 'Microphone access was denied. Allow access in your browser or continue without recording.'
        : error.name === 'NotFoundError' ? 'No microphone was found. Connect one or continue without recording.' : error.message;
      renderTest();
    } finally { advancing = false; }
  }

  function stopPrompt() {
    promptPlayback?.finish();
  }

  function readPrompt(step) {
    if (!work().readPrompts) return Promise.resolve();
    const index = work().step;
    const dynamic = Boolean(work().dynamicQuestions?.[index]);
    const recording = new Audio();
    const pending = new AbortController();
    let objectURL;
    const status = document.querySelector('#recording-status');
    if (status) status.textContent = 'Playing the examiner';
    return new Promise(resolve => {
      const timer = setTimeout(finish, dynamic ? 22000 : 15000);
      function finish() {
        if (pending.signal.aborted) return;
        pending.abort();
        clearTimeout(timer);
        recording.onended = null;
        recording.onerror = null;
        recording.pause();
        if (objectURL) URL.revokeObjectURL(objectURL);
        if (promptPlayback?.finish === finish) promptPlayback = null;
        resolve();
      }
      promptPlayback = { finish };
      recording.onended = finish;
      recording.onerror = finish;
      async function play() {
        if (dynamic) {
          const audio = await RonnSpeaking.voiceFor(step.prompt, pending.signal);
          if (pending.signal.aborted) return;
          objectURL = URL.createObjectURL(audio);
        }
        recording.src = objectURL ?? `assets/examiner/${attempt.level}-${index}.mp3`;
        await recording.play();
      }
      play().catch(finish);
    });
  }

  function beginPartRecording(step) {
    if (!microphone) return;
    const mimeType = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus'].find(type => MediaRecorder.isTypeSupported(type));
    const recorder = mimeType ? new MediaRecorder(microphone, { mimeType }) : new MediaRecorder(microphone);
    const state = work();
    const part = step.part;
    const id = `${attempt.id}-p${part}-${Date.now()}`;
    const tags = state.examiner === 'ai' ? { turn: state.step, question: step.prompt } : {};
    const session = { recorder, state, id, part, tags, chunks: [], pending: Promise.resolve(), finalised: null };
    recorder.addEventListener('dataavailable', event => {
      if (event.data.size) session.chunks.push(event.data);
      if (session.chunks.length === 1 || session.chunks.length % 5 === 0) checkpoint(session);
    });
    recorder.addEventListener('error', () => {
      speakingMessage = 'The microphone stopped recording. Complete the remaining questions or save and exit to reconnect it.';
      const box = document.querySelector('#recording-status');
      if (box) box.textContent = 'Recording interrupted';
    });
    recorder.start(2000);
    recorderSession = session;
  }

  function checkpoint(session) {
    if (!session.chunks.length) return;
    const blob = new Blob(session.chunks, { type: session.recorder.mimeType || session.chunks[0].type });
    const item = { id: session.id, part: session.part, blob };
    session.pending = session.pending.then(async () => {
      try { await IELTS.putAudio(item); }
      catch {
        inMemoryAudio.set(item.id, item);
        speakingMessage = 'This browser could not save the audio permanently. Download it from Results before closing the page.';
        say(speakingMessage);
      }
      if (!session.state.clips.some(clip => clip.id === item.id)) session.state.clips.push({ id: item.id, part: item.part, ...session.tags });
      save();
    });
  }

  async function stopRecorder() {
    const session = recorderSession;
    if (!session) return;
    if (session.finalised) return session.finalised;
    session.finalised = new Promise(resolve => {
      const finish = async () => {
        checkpoint(session);
        await session.pending;
        if (recorderSession === session) recorderSession = null;
        resolve();
      };
      if (session.recorder.state === 'inactive') { void finish(); return; }
      session.recorder.addEventListener('stop', finish, { once: true });
      session.recorder.stop();
    });
    return session.finalised;
  }

  async function stopSpeaking() {
    speakingRun = false;
    stopPrompt();
    await stopRecorder();
    microphone?.getTracks().forEach(track => track.stop());
    microphone = null;
  }

  async function startSpeakingStep(resuming = false) {
    const state = work();
    const step = currentStep();
    if (!step) { await finishSection(); return; }
    if (resuming && state.deadline && remaining() <= 0) {
      await advanceSpeaking(true);
      return;
    }
    const owner = attempt.id;
    const initialDeadline = state.deadline;
    const partChanged = !recorderSession || recorderSession.part !== step.part;
    if (recorderSession && partChanged) await stopRecorder();
    if (recorderSession?.recorder.state === 'recording') recorderSession.recorder.pause();
    renderTest();
    document.querySelector('#test-body h2')?.focus({ preventScroll: true });
    await readPrompt(step);
    if (page !== 'test' || !speakingRun || attempt.id !== owner || finishing) return;
    if (!step.prep && microphone) {
      try {
        if (!recorderSession) beginPartRecording(step);
        else if (recorderSession.recorder.state === 'paused') recorderSession.recorder.resume();
      } catch (error) {
        speakingMessage = `Recording could not start. ${error.message}`;
        microphone.getTracks().forEach(track => track.stop());
        microphone = null;
      }
    }
    state.deadline = initialDeadline ?? Date.now() + step.seconds * 1000;
    save();
    const status = document.querySelector('#recording-status');
    if (status) status.innerHTML = step.prep ? '' : microphone && recorderSession ? '<span class="status-dot"></span>Recording' : 'Practice without recording';
    const submit = main.querySelector('[data-action="submit"]');
    if (!submit && state.deadline) document.querySelector('#clock')?.parentElement.insertAdjacentHTML('beforeend', button('submit', 'End section', 'primary'));
    updateClock();
  }

  async function advanceSpeaking(alreadyAdvancing = false) {
    if (!speakingRun || finishing || (advancing && !alreadyAdvancing)) return;
    advancing = true;
    stopPrompt();
    const state = work();
    const owner = attempt.id;
    try {
      if (state.examiner === 'ai') {
        const previous = currentStep();
        const next = currentStep(state.step + 1);
        await stopRecorder();
        if (!speakingRun || finishing || attempt.id !== owner) return;
        const adaptive = next && previous.part === next.part && !previous.prep && (state.step === 1 || previous.part === 3 || (previous.part === 2 && previous.bullets));
        if (adaptive) await askFollowup(state, next, owner);
      }
      if (!speakingRun || finishing || attempt.id !== owner) return;
      state.step += 1;
      state.deadline = null;
      save();
      await startSpeakingStep();
    }
    finally { advancing = false; }
  }

  async function answerAudio(clip) {
    const record = inMemoryAudio.get(clip.id) ?? await IELTS.getAudio(clip.id).catch(() => null);
    const wav = record?.blob.size ? await RonnSpeaking.prepareAudio(record.blob) : null;
    return wav ? { question: clip.question, wav } : null;
  }

  async function askFollowup(state, next, owner) {
    const latest = state.clips.findLast(clip => clip.turn === state.step);
    if (!latest) return;
    const status = document.querySelector('#recording-status');
    if (status) status.textContent = 'Preparing the next question…';
    try {
      const audio = await answerAudio(latest);
      if (!audio || !speakingRun || finishing || attempt.id !== owner) return;
      const used = [...new Set(state.clips.map(clip => clip.question))];
      const response = await RonnSpeaking.request('follow-up', { part: next.part, answers: [audio], fallback: next.prompt, used }, speakingAccessCode, 20000);
      if (speakingRun && !finishing && attempt.id === owner && response.question) {
        (state.dynamicQuestions ??= {})[state.step + 1] = response.question;
        speakingMessage = '';
      }
    } catch {
      if (speakingRun && attempt.id === owner) speakingMessage = 'The AI examiner could not ask a follow-up this time. Continue with the question shown.';
    }
  }

  async function leave() {
    if (page === 'test') {
      if (finishing) return;
      saveListeningPosition();
      stopAudio();
      await stopSpeaking();
      save();
    }
    releaseAudioURLs();
    show('home');
  }

  function submitSection() {
    const section = skill();
    let message = 'Your work will be saved and this section will close.';
    if (section === 'reading' || section === 'listening') {
      const answered = Object.values(work().answers).filter(value => value.trim()).length;
      const unanswered = questionCount() - answered;
      if (unanswered > 0) message = `You have ${unanswered} unanswered ${unanswered === 1 ? 'question' : 'questions'}. Submit this section now?`;
    }
    confirmBox(`Finish ${title(section)}?`, message, 'Submit section', () => void finishSection());
  }

  async function finishSection() {
    if (finishing || page !== 'test') return;
    finishing = true;
    const completedSkill = skill();
    if (dialog.open) dialog.close('cancel');
    stopAudio();
    await stopSpeaking();
    work().finished = true;
    if (attempt.position + 1 < attempt.skills.length) attempt.position += 1;
    else {
      attempt.completed = true;
      attempt.dates.completed = new Date().toISOString();
    }
    listeningError = '';
    speakingMessage = '';
    save();
    finishing = false;
    if (attempt.completed) {
      show('results');
      if (!attempt.certificateName) main.querySelector('#certificate-name')?.focus({ preventScroll: true });
      const assessment = main.querySelector('[data-action="assess-speaking"]');
      if (completedSkill === 'speaking' && work().examiner === 'ai' && assessment) void assessSpeaking(assessment);
    } else {
      nextSectionAt = Date.now() + 15000;
      show('transition');
    }
    say(`${title(completedSkill)} submitted.`);
  }

  function renderSectionTransition() {
    setChrome(true);
    main.innerHTML = `<div class="wrap test-body"><section class="pane stack section-transition" aria-labelledby="next-section-title">
      <p class="section-brand small muted">${teachingMark} Section ${attempt.position + 1} of ${attempt.skills.length}</p>
      <h2 id="next-section-title">Next up: ${title(skill())}</h2>
      <p>Your answers are saved. The next section’s instructions will open in <strong id="section-countdown" role="timer" aria-label="Seconds until the next section">15</strong> seconds.</p>
      <div class="row">${button('next-section-now', 'Continue now', 'primary')}${button('leave', 'Save and exit', 'ghost')}</div>
    </section></div>`;
  }

  function advanceSection() {
    if (page === 'transition') show('test');
  }

  function updateSectionTransition() {
    const seconds = Math.ceil((nextSectionAt - Date.now()) / 1000);
    if (seconds <= 0) { advanceSection(); return; }
    const countdown = main.querySelector('#section-countdown');
    if (countdown && countdown.textContent !== String(seconds)) countdown.textContent = String(seconds);
  }

  function objectiveReview(section) {
    const result = IELTS.objectiveResult(attempt, section);
    const threshold = quick() ? 'Raw score for this shortened section.' : result.threshold ? `Reached the published average for band ${result.threshold[0]} (${result.threshold[1]}/40).`
      : `Below the lowest average published for this section (band ${result.lowestBand}).`;
    const listening = section === 'listening';
    const missed = result.review.filter(item => !item.correct);
    const unanswered = missed.filter(item => !item.answer.trim()).length;
    const answerReview = items => items.map(item => `<article class="review-item"><h3 class="small"><span class="q-no">${item.number}</span>${h(item.prompt)}</h3><p class="small ${item.correct ? 'correct' : 'incorrect'}">${item.correct ? 'Correct' : item.answer ? 'Your answer' : 'Unanswered'}${item.answer ? ': ' + h(item.answer) : ''}</p>${item.correct ? '' : `<p class="small">Accepted: ${h(item.answers.join(' / '))}</p>`}</article>`).join('');
    return `<section class="pane stack" aria-labelledby="result-${section}"><div class="row spread"><h2 id="result-${section}">${title(section)}</h2><strong>${result.score} / ${result.total}</strong></div>
      <p class="small muted">${h(threshold)} Practice results depend on this question set.</p>
      ${missed.length ? `<details><summary>Review ${missed.length} missed ${missed.length === 1 ? 'question' : 'questions'}</summary><p class="small muted">${missed.length - unanswered} incorrect · ${unanswered} unanswered</p>${answerReview(missed)}</details>` : ''}
      <details><summary>Review all ${result.total} answers</summary>${answerReview(result.review)}</details>
      ${listening ? `<details><summary>Review listening audio and transcripts</summary>${dataFor(attempt, section).map((part, index) => `<details><summary>Part ${index + 1} · ${h(part.title)}</summary><audio class="audio-player" controls preload="none" src="${h(listeningFile(part))}"></audio><p class="small muted">Main speaker’s lines</p>${part.script.map(line => `<p class="small review-item">${h(line)}</p>`).join('')}</details>`).join('')}</details>` : ''}</section>`;
  }

  function writingReview() {
    const tasks = dataFor(attempt, 'writing');
    return `<section class="pane stack"><h2>Writing</h2><p class="muted small">Teacher review covers task achievement or response, coherence and cohesion, vocabulary, and grammar.${quick() ? '' : ' Task 2 carries more weight.'}</p>${tasks.map((task, index) => {
      const answer = attempt.work.writing.answers[index];
      return `<details><summary>${quick() ? 'Short writing task' : `Task ${index + 1}`} · ${words(answer ?? '')} words</summary><p class="small review-item">${h(task.prompt)}</p>${task.bullets ? `<ul>${task.bullets.map(bullet => `<li>${h(bullet)}</li>`).join('')}</ul>` : ''}${writingVisual(task)}<p class="review-text">${h(answer || 'Unanswered')}</p></details>`;
    }).join('')}<details><summary>Check your writing</summary><ul class="review-prompts"><li>Underline the part of your answer that addresses each instruction.</li><li>Read the first sentence of each paragraph. Do the ideas follow in a clear order?</li><li>Choose one sentence to edit for tense, word choice or punctuation.</li></ul></details></section>`;
  }

  function speakingReview() {
    const state = attempt.work.speaking;
    const clips = state.clips;
    const showAI = Boolean(window.RonnSpeaking) && state.examiner === 'ai' && clips.some(clip => Number.isInteger(clip.turn));
    return `<section class="pane stack"><h2>Speaking</h2><p class="muted small">Listening back helps you review fluency, vocabulary, grammar and pronunciation. Share the audio with a teacher for feedback.</p>
      ${showAI ? `<div class="banner stack"><h3>AI Speaking assessment</h3><p class="small muted">Based on your recorded answers. Practice estimates are generated by AI and may differ from an IELTS examiner’s assessment.</p>
        <label class="small">Speaking access code, if provided<br><input type="password" class="short" id="assessment-access-code" autocomplete="off"></label>
        <div>${button('assess-speaking', 'Assess recordings', 'primary')}</div><p class="small" id="ai-status" role="status"></p><div id="ai-review">${assessmentMarkup(state.reviews ?? {})}</div></div>` : ''}
      ${clips.length ? `<details><summary>Replay and download recordings</summary>${clips.map((clip, index) => `<article class="review-item stack"><h3>Part ${clip.part}${clips.filter(item => item.part === clip.part).length > 1 ? ` · Answer ${clips.slice(0, index + 1).filter(item => item.part === clip.part).length}` : ''}</h3>${clip.question ? `<p>${h(clip.question)}</p>` : ''}<div id="clip-${index}" class="row">Loading recording…</div></article>`).join('')}</details>` : '<p class="banner">No microphone recording was saved for this attempt.</p>'}</section>`;
  }

  function assessmentMarkup(reviews) {
    const summary = RonnSpeaking.summary(reviews);
    const criteria = Object.entries(RonnSpeaking.criteria);
    const parts = Object.entries(reviews).map(([part, result]) => `<details><summary>Part ${h(part)} · ${result.sufficient ? 'Feedback' : 'Insufficient evidence'}</summary><p class="small">${h(result.summary)}</p>${result.sufficient ? `<div class="metrics">${criteria.map(([key, label]) => `<article class="metric"><strong class="small">${h(label)}</strong><p class="small">${h(result[key].observation)}</p><p class="small muted">${h(result[key].exercise)}</p></article>`).join('')}</div>` : ''}</details>`).join('');
    return `<div class="ai-assessment">${summary ? `<div><h3>Estimated Speaking band ${summary.overall.toFixed(1)}</h3><div class="metrics">${criteria.map(([key, label]) => `<div class="metric"><span class="small">${h(label)}</span><strong>${summary.bands[key].toFixed(1)}</strong></div>`).join('')}</div></div>` : ''}${parts}</div>`;
  }

  function releaseAudioURLs() {
    objectURLs.forEach(url => URL.revokeObjectURL(url));
    objectURLs = [];
  }

  async function hydrateRecording(clip, index, attemptID) {
    const record = inMemoryAudio.get(clip.id) ?? await IELTS.getAudio(clip.id).catch(() => null);
    const node = document.querySelector(`#clip-${index}`);
    if (!node || page !== 'results' || attempt.id !== attemptID) return;
    if (!record?.blob.size) { node.textContent = 'This recording is no longer available in this browser.'; return; }
    const source = URL.createObjectURL(record.blob);
    objectURLs.push(source);
    const extension = audioExtension(record.blob);
    node.innerHTML = `<audio class="audio-player" controls preload="metadata" aria-label="Part ${clip.part} recording" src="${source}"></audio><a class="btn" download="ielts-speaking-part-${clip.part}-${index + 1}.${extension}" href="${source}">Download audio</a>`;
  }

  function audioExtension(blob) { return blob.type.includes('mp4') ? 'm4a' : blob.type.includes('ogg') ? 'ogg' : 'webm'; }

  function renderResults() {
    if (!attempt?.completed) { show('home'); return; }
    releaseAudioURLs();
    setChrome();
    main.innerHTML = `<div class="wrap results stack"><div class="row spread results-heading"><div><h1>Practice results</h1><p class="muted">${h(modeName())} · ${h(tracks[attempt.track])} · ${h(levels[attempt.level])}</p></div>${button('home', 'Back to practice')}</div>
      <div class="metrics">${attempt.skills.map(section => `<div class="metric"><span class="small muted">${title(section)}</span><strong>${['listening', 'reading'].includes(section) ? `${IELTS.objectiveResult(attempt, section).score} / ${objectiveCount(attempt, section)}` : 'Ready for review'}</strong></div>`).join('')}</div>
      <div data-certificate></div>
      ${attempt.skills.map(section => ['listening', 'reading'].includes(section) ? objectiveReview(section) : section === 'writing' ? writingReview() : speakingReview()).join('')}
      <p class="small muted">${quick() ? 'Quick tests report raw marks for the shortened sections.' : 'Full Listening and Reading comparisons use IELTS’s published averages.'} <a href="https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail" target="_blank" rel="noopener">IELTS scoring criteria</a></p>
      <div>${button('export-results', 'Download response report', 'primary')}</div></div>`;
    refreshCertificate = window.RonnCertificate?.mount(main.querySelector('[data-certificate]'), attempt, { mode: modeName(), logoURL, onSave: save });
    const attemptID = attempt.id;
    attempt.work.speaking?.clips.forEach((clip, index) => void hydrateRecording(clip, index, attemptID));
  }

  function exportResults() {
    const text = [appName, 'English with Ronn · https://ronn.cc/english/', `${modeName()} · ${tracks[attempt.track]} · ${levels[attempt.level]}`, `Completed ${attempt.dates.completed}`, ''];
    for (const section of attempt.skills) {
      text.push(title(section));
      if (section === 'listening' || section === 'reading') {
        const result = IELTS.objectiveResult(attempt, section);
        text.push(`Score: ${result.score}/${result.total}`);
        for (const item of result.review) text.push(`${item.number}. ${item.prompt}\nYour answer: ${item.answer || '(unanswered)'}\nAccepted: ${item.answers.join(' / ')}`);
      } else if (section === 'writing') {
        dataFor(attempt, section).forEach((task, index) => {
          const answer = attempt.work.writing.answers[index] ?? '';
          text.push(`${quick() ? 'Short writing task' : `Task ${index + 1}`} (${words(answer)} words)`, task.prompt, ...(task.bullets ?? []), task.opening ?? '');
          if (task.rows) text.push(task.title, (task.columns ?? ['Category', ...task.years]).join(' | '), ...task.rows.map(row => row.join(' | ')));
          text.push(answer || '(unanswered)', '');
        });
      } else {
        const set = dataFor(attempt, section);
        text.push('Part 1', ...set.part1, 'Part 2', set.card, ...set.bullets, set.roundoff, 'Part 3', ...set.part3);
        const state = attempt.work.speaking;
        const summary = window.RonnSpeaking?.summary(state.reviews ?? {});
        if (summary) text.push('', `AI practice estimate: ${summary.overall.toFixed(1)}`);
        const asked = state.clips.filter(clip => clip.question);
        if (asked.length) text.push('', 'Questions with recorded answers', ...new Set(asked.map(clip => `Part ${clip.part}: ${clip.question}`)));
        for (const [part, result] of Object.entries(state.reviews ?? {})) {
          text.push('', `Part ${part} AI feedback`, result.summary);
          if (result.sufficient) for (const [key, label] of Object.entries(RonnSpeaking.criteria)) text.push(label, result[key].observation, result[key].exercise);
        }
        if (attempt.work.speaking.clips.length) text.push('', 'Audio files are available separately from the results page.');
      }
      text.push('');
    }
    IELTS.download(new Blob([text.join('\n')], { type: 'text/plain;charset=utf-8' }), 'ronns-ielts-mock-test-report.txt');
  }

  async function assessSpeaking(buttonElement) {
    if (assessing || !attempt.work.speaking) return;
    const speaking = attempt.work.speaking;
    const attemptID = attempt.id;
    const status = document.querySelector('#ai-status');
    const reviews = speaking.reviews ??= {};
    speakingAccessCode = document.querySelector('#assessment-access-code')?.value.trim() || speakingAccessCode;
    assessing = true;
    buttonElement.disabled = true;
    try {
      for (const part of [1, 2, 3]) {
        if (attempt.id !== attemptID || page !== 'results') return;
        if (reviews[part]) continue;
        status.textContent = `Assessing Part ${part}…`;
        const turns = new Map(speaking.clips.filter(clip => clip.part === part && Number.isInteger(clip.turn)).map(clip => [clip.turn, clip]));
        const answers = [];
        for (const clip of turns.values()) {
          const answer = await answerAudio(clip).catch(() => null);
          if (answer) answers.push(answer);
        }
        if (attempt.id !== attemptID || page !== 'results') return;
        if (!answers.length) continue;
        const review = await RonnSpeaking.request('assess-part', { part, answers }, speakingAccessCode, 80000);
        if (attempt.id !== attemptID) return;
        reviews[part] = review;
        save();
        const target = document.querySelector('#ai-review');
        if (page === 'results' && target) {
          target.innerHTML = assessmentMarkup(reviews);
          refreshCertificate?.();
        }
      }
      status.textContent = RonnSpeaking.summary(reviews) ? 'Assessment complete.' : Object.keys(reviews).length ? 'Individual part feedback is available. An overall practice estimate requires usable audio from all three parts.' : 'No usable recordings were available to assess.';
    } catch (error) {
      status.textContent = error.message;
    } finally {
      assessing = false;
      buttonElement.disabled = false;
    }
  }

  document.addEventListener('input', event => {
    const element = event.target;
    if (page !== 'test' || !element.hasAttribute('data-answer') || finishing) return;
    const index = Number(element.dataset.answer);
    work().answers[index] = element.value;
    work().focus = index;
    if (skill() === 'writing') document.querySelector('#word-count').textContent = `${words(element.value)} words`;
    else updateNavigator();
    save();
  });

  document.addEventListener('focusin', event => {
    const question = event.target.closest('.focus-q');
    if (!question || page !== 'test') return;
    work().focus = Number(question.id.slice('question-'.length));
    updateNavigator();
  });

  document.addEventListener('change', event => {
    const element = event.target;
    if (page !== 'home' || !['track', 'level'].includes(element.name)) return;
    selection[element.name] = element.value;
    write('settings', selection);
    updateLevelNote();
  });

  const actions = {
    home: () => void leave(), leave: () => void leave(),
    results: () => { if (attempt?.completed) void openWithAccess(attempt.mode, () => show('results')); },
    resume: () => { if (attempt && !attempt.completed) void openWithAccess(attempt.mode, () => { listeningError = ''; show('test'); }); },
    'next-section-now': advanceSection,
    'begin-timed': startTimedSection, submit: submitSection, part: (_, index) => openPart(index),
    question: (_, index) => openQuestion(index), 'previous-q': () => openQuestion(work().focus - 1), 'next-q': () => openQuestion(work().focus + 1),
    flag: () => { work().flags[work().focus] = !work().flags[work().focus]; save(); updateNavigator(); },
    'prepare-listening': prepareListening, 'continue-listening': playListening, 'play-listening': playListening,
    'begin-speaking': () => void beginSpeaking(true), 'speaking-no-mic': () => void beginSpeaking(false),
    'begin-ai-speaking': () => { if (window.RonnSpeaking) void beginSpeaking(true, 'ai'); },
    'speak-next': () => void advanceSpeaking(), 'export-results': exportResults, 'assess-speaking': element => void assessSpeaking(element),
    theme: toggleTheme
  };

  document.addEventListener('click', event => {
    const element = event.target.closest('[data-action]');
    if (!element) return;
    event.preventDefault();
    const action = element.dataset.action;
    if (action.startsWith('start-')) startAttempt(action.slice(6));
    else actions[action]?.(element, Number(element.dataset.index));
  });

  document.addEventListener('error', event => {
    if (event.target.matches?.('.brand-logo, .teaching-mark')) event.target.hidden = true;
  }, true);
  window.addEventListener('pagehide', () => { saveListeningPosition(); save(); });
  window.setInterval(() => {
    if (page === 'transition') updateSectionTransition();
    else updateClock();
  }, 250);
  setTheme();
  show('home', false);
})();
