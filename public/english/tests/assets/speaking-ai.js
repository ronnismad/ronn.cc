(() => {
  'use strict';

  const sampleRate = 16000;
  const criteria = {
    fluency: 'Fluency and coherence', vocabulary: 'Lexical resource',
    grammar: 'Grammatical range and accuracy', pronunciation: 'Pronunciation'
  };

  function pcmWave(samples) {
    const bytes = new Uint8Array(44 + samples.length * 2);
    const view = new DataView(bytes.buffer);
    const label = (offset, text) => bytes.set(new TextEncoder().encode(text), offset);
    label(0, 'RIFF'); view.setUint32(4, bytes.length - 8, true); label(8, 'WAVE'); label(12, 'fmt ');
    view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true); view.setUint16(34, 16, true); label(36, 'data');
    view.setUint32(40, samples.length * 2, true);
    samples.forEach((sample, index) => view.setInt16(44 + 2 * index, Math.round(Math.max(-1, Math.min(sample, 1)) * 32767), true));
    return bytes;
  }

  async function prepareAudio(blob) {
    const context = new AudioContext();
    let decoded;
    try { decoded = await context.decodeAudioData(await blob.arrayBuffer()); }
    finally { await context.close(); }
    if (decoded.duration < 0.4) return null;
    const offline = new OfflineAudioContext(1, Math.ceil(decoded.duration * sampleRate), sampleRate);
    const source = offline.createBufferSource();
    source.buffer = decoded;
    source.connect(offline.destination);
    source.start();
    const samples = (await offline.startRendering()).getChannelData(0);
    const bytes = pcmWave(samples);
    let binary = '';
    for (let offset = 0; offset < bytes.length; offset += 8192) binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
    return btoa(binary);
  }

  async function status(accessCode) {
    try {
      const response = await fetch('api/speaking/status', { cache: 'no-store', headers: { 'x-speaking-access-code': accessCode }, signal: AbortSignal.timeout(4500) });
      return response.ok ? await response.json() : { ready: false };
    } catch { return { ready: false }; }
  }

  async function request(action, data, accessCode, timeout) {
    const response = await fetch(`api/speaking/${action}`, {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-speaking-access-code': accessCode },
      body: JSON.stringify(data), signal: AbortSignal.timeout(timeout)
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error ?? 'The AI examiner is unavailable.');
    return result;
  }

  function summary(reviews) {
    const assessed = [1, 2, 3].map(part => reviews[part]).filter(result => result?.sufficient);
    if (assessed.length !== 3) return null;
    const bands = Object.fromEntries(Object.keys(criteria).map(key => [key, Math.round(2 * assessed.reduce((sum, part) => sum + part[key].band, 0) / assessed.length) / 2]));
    const overall = Math.round(2 * Object.values(bands).reduce((sum, value) => sum + value, 0) / Object.keys(bands).length) / 2;
    return { bands, overall };
  }

  let examinerWorker;
  let generation = 0;

  function voiceWorker() {
    if (!examinerWorker) {
      const worker = new Worker('assets/examiner-voice-worker.js', { type: 'module' });
      worker.addEventListener('error', () => {
        if (examinerWorker === worker) examinerWorker = undefined;
        worker.terminate();
      }, { once: true });
      examinerWorker = worker;
    }
    return examinerWorker;
  }

  function warmVoice() {
    try { voiceWorker().postMessage({}); }
    catch { /* Fixed examiner prompts are already available. */ }
  }

  function voiceFor(question, signal) {
    const worker = voiceWorker();
    const id = ++generation;
    return new Promise((resolve, reject) => {
      function finish(value) {
        signal.removeEventListener('abort', abort);
        worker.removeEventListener('message', result);
        worker.removeEventListener('error', abort);
        if (value) resolve(value);
        else reject(new Error('The examiner voice is unavailable.'));
      }
      function abort() { finish(); }
      function result({ data }) {
        if (data.id === id) finish(data.wav);
      }
      if (signal.aborted) { abort(); return; }
      signal.addEventListener('abort', abort, { once: true });
      worker.addEventListener('error', abort, { once: true });
      worker.addEventListener('message', result);
      try { worker.postMessage({ id, question }); }
      catch { abort(); }
    });
  }

  window.RonnSpeaking = { criteria, prepareAudio, status, request, summary, warmVoice, voiceFor };
})();
