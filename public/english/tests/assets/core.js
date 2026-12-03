(() => {
  'use strict';

  const sections = ['listening', 'reading', 'writing', 'speaking'];
  const durations = { reading: 3600, writing: 3600 };
  const quickModes = {
    'quick-15': { label: '15-minute quick test', minutes: 15, skills: ['reading', 'writing'], seconds: { reading: 480, writing: 420 }, passage: 0, questions: 8, task: 1, target: '80–120 words' },
    'quick-30': { label: '30-minute quick test', minutes: 30, skills: ['listening', 'reading', 'writing'], seconds: { listening: 480, reading: 720, writing: 600 }, passage: 1, questions: 12, task: 0, target: '100–150 words' }
  };
  const levels = { easy: 'Easy', medium: 'Medium', difficult: 'Difficult' };
  const tracks = { academic: 'Academic', general: 'General Training' };
  // Keep saved attempts from the original /english/tests/ entry point.
  const storage = 'english-testing-ielts-v1:/english/tests/';
  const escape = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
  const title = value => value[0].toUpperCase() + value.slice(1);
  const formatTime = seconds => {
    const safe = Math.max(0, Math.ceil(seconds));
    return `${Math.floor(safe / 60).toString().padStart(2, '0')}:${(safe % 60).toString().padStart(2, '0')}`;
  };
  const words = text => (String(text).match(/[\p{L}\p{N}]+(?:[’'\-][\p{L}\p{N}]+)*/gu) || []).length;
  const normalise = text => String(text ?? '').normalize('NFKC').toLowerCase().trim().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').replace(/[.!?]+$/, '');

  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(`${storage}:${key}`)) ?? fallback; }
    catch { return fallback; }
  }

  function write(key, value) {
    try {
      localStorage.setItem(`${storage}:${key}`, JSON.stringify(value));
      return true;
    } catch { return false; }
  }

  function makeAttempt(track, level, skills, mode) {
    return { version: 1, id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      track, level, skills, mode, position: 0, dates: { created: new Date().toISOString() }, completed: false,
      work: Object.fromEntries(skills.map(skill => [skill, {
        answers: {}, flags: {}, part: 0, focus: 0, deadline: null, finished: false,
        ...(skill === 'speaking' ? { step: 0, clips: [] } : {}),
        ...(skill === 'listening' ? { playhead: 0, listeningStarted: null, reviewStarted: null } : {})
      }])) };
  }

  function dataFor(attempt, skill) {
    const set = window.IELTS_BANK[attempt.level];
    const data = set[skill] ?? set[attempt.track][skill];
    const quick = quickModes[attempt.mode];
    if (!quick) return data;
    if (skill === 'listening') return data.slice(0, 1);
    if (skill === 'writing') return [data[quick.task]];
    if (skill === 'reading') {
      const passage = data[quick.passage];
      return [{ ...passage, questions: passage.questions.slice(0, quick.questions) }];
    }
    return data;
  }

  const secondsFor = (attempt, skill) => quickModes[attempt.mode]?.seconds[skill] ?? durations[skill];
  const objectiveCount = (attempt, skill) => dataFor(attempt, skill).reduce((sum, unit) => sum + unit.questions.length, 0);

  function objectiveResult(attempt, skill) {
    const work = attempt.work[skill];
    const details = dataFor(attempt, skill).flatMap((part, index) => part.questions.map(question => ({ ...question, part: index })));
    const review = details.map((question, index) => {
      const answer = work.answers[index] ?? '';
      return { ...question, number: index + 1, answer, correct: question.answers.some(value => normalise(value) === normalise(answer)) };
    });
    const score = review.filter(item => item.correct).length;
    const marks = skill === 'listening' ? [[8,35],[7,30],[6,23],[5,16]] : attempt.track === 'general'
      ? [[7,35],[6,30],[5,23],[4,15]] : [[8,35],[7,30],[6,23],[5,15]];
    const threshold = review.length === 40 ? marks.find(([, mark]) => score >= mark) : null;
    return { score, total: review.length, review, threshold, lowestBand: marks.at(-1)[0] };
  }

  function speakingSteps(data) {
    return [
      ...data.part1.map((prompt, index) => ({ part: 1, title: 'Introduction and interview', prompt, seconds: index < 2 ? 35 : 40 })),
      { part: 2, title: 'Long turn', prompt: data.card, bullets: data.bullets, seconds: 60, prep: true },
      { part: 2, title: 'Long turn', prompt: data.card, bullets: data.bullets, seconds: 120 },
      { part: 2, title: 'Long turn', prompt: data.roundoff, seconds: 25 },
      ...data.part3.map(prompt => ({ part: 3, title: 'Discussion', prompt, seconds: 53 }))
    ];
  }

  let dbPromise;
  function recordings() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(storage, 1);
      request.onupgradeneeded = () => request.result.createObjectStore('audio', { keyPath: 'id' });
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    return dbPromise;
  }

  async function audioTransaction(mode, action) {
    const db = await recordings();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction('audio', mode);
      const request = action(transaction.objectStore('audio'));
      transaction.oncomplete = () => resolve(request?.result);
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
  }

  const putAudio = record => audioTransaction('readwrite', store => store.put(record));
  const getAudio = id => audioTransaction('readonly', store => store.get(id));
  const removeAudio = ids => audioTransaction('readwrite', store => { for (const id of ids) store.delete(id); });

  function download(blob, name) {
    const url = URL.createObjectURL(blob);
    const link = Object.assign(document.createElement('a'), { href: url, download: name });
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
  }

  window.IELTS = { sections, quickModes, secondsFor, levels, tracks, escape, title, formatTime, words, read, write,
    makeAttempt, dataFor, objectiveCount, objectiveResult, speakingSteps, putAudio, getAudio, removeAudio, download };
})();
