import { tests, scoreSkill, scoringNote, writingRubric, rubricCriteria } from './content.js';
import { downloadCertificate } from './certificate.js?v=20261204-ewr';

const mode = new URLSearchParams(location.search).get('test') === '60' ? '60' : '15';
const test = tests[mode];
const testName = mode === '15' ? 'Mini proficiency test' : 'Extended proficiency test';
const key = 'ronn-cefr-practice-v1-' + mode;
const main = document.getElementById('main');
const notice = document.getElementById('notice');
const dialog = document.getElementById('confirm');
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const para = text => String(text || '').split(/\n\s*\n/).map(p => '<p>' + escape(p).replaceAll('\n','<br>') + '</p>').join('');
const questions = section => (section.groups || []).flatMap(group => group.questions);
const writing = test.sections.find(section => section.id === 'writing');
const byId = id => document.getElementById(id);
const timerText = ms => { const seconds = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0'); };
const wordCount = value => (String(value || '').match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) || []).length;
const sourceURL = 'https://www.coe.int/en/web/common-european-framework-reference-languages/level-descriptions';
let storageProblem = false;
let attempt = read();
let screen = attempt?.ended ? 'results' : attempt ? 'ready' : 'intro';
let sectionIndex = 0;
let groupIndex = 0;
let pending = null;
let clockMinute = null;
let theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
let activeAssessment = null;

function aiChoice(checked = false) {
  return `<div class="ai-choice"><label for="ai-consent"><input id="ai-consent" type="checkbox" ${checked ? 'checked' : ''} aria-describedby="ai-privacy"> AI feedback on my writing</label>${aiPrivacy()}</div>`;
}

function aiPrivacy() {
  return '<p id="ai-privacy" class="small">Cloudflare Workers AI receives your writing. Your certificate name stays on this device.</p><details class="privacy-links"><summary>About the AI review</summary><p class="small">Use invented personal details in your answers. <a href="https://developers.cloudflare.com/workers-ai/platform/data-usage/" target="_blank" rel="noopener">How Cloudflare uses data</a> · <a href="https://github.com/meta-llama/llama-models/blob/main/models/llama3_3/LICENSE" target="_blank" rel="noopener">Built with Llama</a></p></details>';
}

function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved?.v === 1 && Number.isFinite(saved.deadline) && typeof saved.answers === 'object' && saved.answers && typeof saved.samples === 'object' && saved.samples) return saved;
  } catch { /* This browser may block local storage. */ }
  return null;
}

function save() {
  if (!attempt) return;
  try { localStorage.setItem(key, JSON.stringify(attempt)); }
  catch { storageProblem = true; notice.textContent = 'This browser could not save your work. Keep this page open and download your results when you finish.'; }
}
function focusPage() {
  main.focus({preventScroll:true});
  window.scrollTo(0, 0);
}
function useTheme(value) {
  theme = value;
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  byId('theme').setAttribute('aria-label',theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
  byId('theme').textContent = theme === 'light' ? 'Dark mode' : 'Light mode';
  document.querySelector('meta[name="theme-color"]').content = theme === 'light' ? '#f2efe7' : '#1d1e1a';
}
byId('theme').onclick = () => {
  useTheme(theme === 'dark' ? 'light' : 'dark');
  try { localStorage.setItem('ronn-theme', theme); } catch {}
};
useTheme(theme);

function ask(title, message, action, callback) {
  byId('dialog-heading').textContent = title;
  byId('dialog-message').textContent = message;
  byId('dialog-confirm').textContent = action;
  pending = callback;
  dialog.returnValue = 'cancel';
  dialog.showModal();
}
dialog.addEventListener('close', () => {
  const callback = pending;
  pending = null;
  if (dialog.returnValue === 'confirm' && callback) callback();
});

function intro() {
  const resume = screen === 'ready';
  const parts = test.sections.map(s => '<div class="card skill-card"><strong>'+escape(s.title)+'</strong><span class="small">'+s.minutes+' min</span></div>').join('');
  const sampledSkills = mode === '60' ? 'Get CEFR estimates for reading and listening.' : 'Get a CEFR reading estimate from A1 to B2.';
  main.innerHTML = `<div class="stack"><section class="hero"><div class="hero-copy"><p class="eyebrow">English proficiency · Free practice</p>
    <h1>${mode==='60'?'Extended':'Mini'} <i>proficiency test</i></h1>
    <p class="lead">${escape(sampledSkills)} Optional AI feedback adds a writing estimate up to ${escape(writing.ceiling)} to your practice certificate.</p>
    ${resume?'<p><strong>Saved attempt</strong> · <span id="ready-clock"></span> remaining</p>':''}
    ${aiChoice(resume && attempt.aiConsent)}
    <button class="primary" data-go="${resume?'resume':'start'}">${resume?'Resume test':'Start the '+mode+'-minute test'}</button></div>
    <img src="/english/images/varnavskii-classroom.webp" alt="" width="680" height="500"></section>
    <section class="stack"><h2>How to use your ${mode} minutes</h2><div class="grid">${parts}</div>
    <p class="lead">These are suggested times. You can move between sections and change your answers until the timer ends. Work on your own and keep this browser for your saved attempt.</p></section>
    <details><summary>What does my result mean?</summary><p>A CEFR level describes what someone can do in a language. The questions sample particular skills. Your results show the evidence for each one. This independent practice test does not provide an official CEFR qualification or a speaking level.</p><a href="${sourceURL}">Council of Europe CEFR levels</a></details></div>`;
}
function newAttempt() {
  const aiConsent = byId('ai-consent')?.checked === true;
  activeAssessment?.controller.abort();
  activeAssessment = null;
  attempt = {v:1, started: Date.now(), deadline:Date.now()+test.minutes*60000, answers:{},samples:{},last:[0,0], name:'', reviewer:null, aiConsent, ended:0};
  screen = 'work'; sectionIndex=0; groupIndex=0; clockMinute=null; save(); render(true);
}
function resume() {
  const [si,gi]=Array.isArray(attempt.last)?attempt.last:[0,0];
  sectionIndex=Math.min(test.sections.length-1,Math.max(0,Number(si)||0));
  groupIndex=Math.min((test.sections[sectionIndex].groups?.length||1)-1,Math.max(0,Number(gi)||0));
  screen='work'; render(true);
}
function sectionProgress(section){
  if(section.id==='writing') {
    const count=section.tasks.filter(task=>attempt.samples[task.id]?.trim()).length;
    return count+' of '+section.tasks.length+' writing '+(section.tasks.length===1?'task':'tasks')+' attempted';
  }
  const qs=questions(section);
  return qs.filter(q=>Object.hasOwn(attempt.answers,q.id)).length+' of '+qs.length+' answered';
}
function navButtons(section) {
  const inWriting=section.id==='writing';
  const groups=inWriting?1:section.groups.length;
  const first=sectionIndex===0&&groupIndex===0;
  const last=sectionIndex===test.sections.length-1&&groupIndex===groups-1;
  return '<div class="stepbar">'+(!first?'<button data-go="back">Previous</button>':'<span></span>')+
    (last?'<button data-go="submit" class="primary">Finish test</button>':'<button data-go="next" class="primary">'+(groupIndex<groups-1?'Next group':'Next section')+' →</button>')+'</div>';
}
function questionMarkup(q,i){
  return `<fieldset class="question"><legend>${i+1}. ${escape(q.prompt)}</legend>
    ${q.options.map((opt,j)=>`<label class="choice"><input type="radio" name="${escape(q.id)}" value="${j}" data-answer="${escape(q.id)}" ${Number.isInteger(attempt.answers[q.id])&&attempt.answers[q.id]===j?'checked':''}><span>${escape(opt)}</span></label>`).join('')}</fieldset>`;
}
function material(section) {
  if(section.id==='writing') return writing.tasks.map((task,i)=>`<article class="card stack"><h3>${escape(task.title)}</h3>
    <div class="passage">${para(task.prompt)}</div>${task.guide?'<div class="small">'+para(task.guide)+'</div>':''}
    <div class="field"><label for="response-${i}">Your response</label><textarea id="response-${i}" data-sample="${escape(task.id)}" spellcheck="false" autocomplete="off" aria-describedby="words-${i}">${escape(attempt.samples[task.id])}</textarea>
    <span class="small" id="words-${i}">${wordCount(attempt.samples[task.id])} words</span></div></article>`).join('') + aiChoice(attempt.aiConsent);
  const group=section.groups[groupIndex];
  const offset=section.groups.slice(0,groupIndex).reduce((sum,g)=>sum+g.questions.length,0);
  return `<div class="study-grid"><article class="card stack"><h3>${escape(group.title)}</h3>${group.passage?'<div class="passage">'+para(group.passage)+'</div>':''}
    ${group.audio?`<div class="stack"><p class="small">Listen to the recording, then answer the questions. You can replay it.</p><audio controls preload="metadata" src="${escape(group.audio)}" aria-label="${escape(group.title)}"></audio><a class="small" href="${escape(group.audio)}" target="_blank" rel="noopener">Open recording separately</a></div>`:''}</article>
    <div class="stack">${group.questions.map((q,i)=>questionMarkup(q,offset+i)).join('')}</div></div>`;
}
function work() {
  const section=test.sections[sectionIndex];
  const groups=section.groups||[];
  main.innerHTML=`<div class="stack"><div class="bar"><a href="../">All tests</a><strong class="timer" role="timer" aria-live="off" id="clock"></strong><button data-go="submit">Finish test</button></div>
    <nav class="tabs" aria-label="Test sections">${test.sections.map((s,i)=>`<button data-section="${i}" ${sectionIndex===i?'aria-current="step"':''}>${escape(s.title)}</button>`).join('')}</nav>
    <div class="section-head"><p class="meta">${escape(testName)} · ${mode} min</p><h1>${escape(section.title)}</h1><p class="small">${groups.length?'Group '+(groupIndex+1)+' of '+groups.length+' · ':''}<span id="progress">${escape(sectionProgress(section))}</span></p></div>
    ${material(section)}${navButtons(section)}</div>`;
}
function move(si,gi) {
  sectionIndex=si;groupIndex=gi;attempt.last=[si,gi];save();render(true);
}
function step(dir) {
  let si=sectionIndex,gi=groupIndex+dir;
  if(gi<0&&si>0){si--;gi=(test.sections[si].groups?.length||1)-1;}
  else if(gi>=(test.sections[si].groups?.length||1)&&si<test.sections.length-1){si++;gi=0;}
  move(si,Math.max(0,gi));
}
function finish(reason) {
  if(!attempt || attempt.ended) return;
  if(dialog.open){pending=null;dialog.close('cancel');}
  attempt.ended=reason==='time'?attempt.deadline:Date.now();attempt.reason=reason;screen='results';save();
  render(true);
  if (attempt.aiConsent && writingEligibility() === 'ready') assessWriting();
}
function finishPrompt(){
  const status=test.sections.map(s=>s.title+' · '+sectionProgress(s)).join('. ');
  ask('Finish this test?',status+'. Your answers will be submitted as they are.', 'Finish test',()=>finish('submit'));
}

function writingEligibility() {
  const responses = writing.tasks.map(task => (attempt.samples[task.id] || '').trim());
  if (responses.every(response => !response)) return 'empty';
  if (responses.some(response => !response)) return 'incomplete';
  if (responses.some(response => response.length > 6000) || responses.join('').length > 8000) return 'over-limit';
  return 'ready';
}

function writingFeedback() {
  const state = attempt.aiReview;
  const eligible = writingEligibility();
  if (eligible === 'empty') return '<p>There was no writing to review. On your next attempt, a few sentences of your own are enough to start.</p>';
  if (eligible === 'incomplete') return '<p>A writing estimate for this test needs both the personal message and the recommendation. You can still review the answer you wrote and download it in your report.</p>';
  if (eligible === 'over-limit') return '<p>This sample is longer than the AI can review here. Download the full response report to share your writing with a teacher.</p>';
  if (state?.status === 'done') {
    const level = state.level ? 'Estimated writing level · '+state.level : 'Insufficient evidence for a level';
    return `<p class="ai-level">${escape(level)}</p><p>${escape(state.feedback)}</p>
      ${state.evidence ? '<blockquote><span class="small">From your writing</span><p>“'+escape(state.evidence)+'”</p></blockquote>' : ''}
      <div><h3>Try this next</h3><p>${escape(state.nextStep)}</p></div>
      <p class="small">This is an AI practice estimate based on your submitted writing. The highest writing level this test can show is ${escape(writing.ceiling)}.</p>`;
  }
  if (activeAssessment?.started === attempt.started) {
    return '<p>Your writing is being read. Your answers are saved, and your certificate will update when the feedback arrives.</p>';
  }
  if (state?.status === 'requested') {
    return '<p>Your browser has not received the feedback yet. If you finished in another open tab, the result will appear here when it is ready.</p><div><button data-go="retry-assessment">Request feedback again</button></div>';
  }
  if (state?.status === 'error') {
    const delayed = state.after > Date.now();
    let help = state.reason === 'busy' ? 'The free AI service has reached a usage limit.' : 'The writing review is temporarily unavailable.';
    if (state.reason === 'invalid') help = 'The AI service could not review these answers. You can share the response report with a teacher.';
    if (delayed) help += ' Try again after '+new Date(state.after).toLocaleString(undefined,{hour:'numeric',minute:'2-digit',month:'short',day:'numeric'})+'.';
    return '<p>'+escape(help)+' Your responses are saved.</p>'+(state.reason === 'invalid' ? '' : '<div><button data-go="retry-assessment" '+(delayed?'disabled':'')+'>Retry writing review</button></div>');
  }
  return '<p>For a writing estimate and a suggestion to practise, send your answers for an AI review.</p>'+aiPrivacy()+'<div><button data-go="assess">Send my writing for AI feedback</button></div>';
}

function updateWritingResult() {
  if (screen !== 'results') return;
  const score = writingScore();
  byId('writing-estimate').textContent = score.value;
  byId('writing-source').textContent = score.detail;
  const hadFocus = byId('ai-feedback-body').contains(document.activeElement);
  byId('ai-feedback-body').innerHTML = writingFeedback();
  if (hadFocus) byId('writing-feedback-title').focus({preventScroll:true});
  updateCertificateState();
}

function updateCertificateState() {
  const waiting = activeAssessment?.started === attempt.started;
  byId('download-certificate').disabled = waiting;
  byId('certificate-help').textContent = waiting
    ? 'You can enter your name now. Your certificate will be ready when the writing review finishes.'
    : 'Download a named copy of your skill profile. If you add a writing review later, you can download an updated copy.';
}

async function assessWriting() {
  if (!attempt?.ended || activeAssessment?.started === attempt.started || attempt.aiReview?.status === 'done' || writingEligibility() !== 'ready') return;
  const started = attempt.started;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 90000);
  activeAssessment = {started, controller};
  attempt.aiConsent = true;
  attempt.aiReview = {status:'requested'};
  save(); updateWritingResult();
  let review = {status:'error', reason:'unavailable'};
  try {
    const answers = Object.fromEntries(writing.tasks.map(task => [task.id, attempt.samples[task.id].trim()]));
    const send = () => fetch('/english/tests/api/writing', {
      method:'POST', credentials:'omit', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({test:mode, answers}), signal:controller.signal
    });
    // A timer can expire in two open tabs at once. Let the first one send the sample.
    const response = navigator.locks
      ? await navigator.locks.request(key+'-writing-'+started,{ifAvailable:true},lock => lock ? send() : null)
      : await send();
    if (!response) {
      review = {status:'requested'};
    } else if (response.ok) {
      const data = await response.json();
      const levels = writingRubric.map(row => row.level);
      const permitted = levels.slice(0,levels.indexOf(writing.ceiling)+1);
      if ((data.level === null || permitted.includes(data.level)) && typeof data.feedback === 'string' && data.feedback.trim() &&
          typeof data.nextStep === 'string' && data.nextStep.trim() && typeof data.evidence === 'string') {
        review = {status:'done', level:data.level, feedback:data.feedback, evidence:data.evidence, nextStep:data.nextStep};
      }
    } else {
      if (response.status === 429) review.reason = 'busy';
      if ([400,413,415].includes(response.status)) review.reason = 'invalid';
      const delay = Number(response.headers.get('Retry-After'));
      if (Number.isFinite(delay) && delay > 0) review.after = Date.now()+delay*1000;
    }
  } catch { /* The learner can retry after a lost connection or timeout. */ }
  finally { clearTimeout(timeout); }
  if (activeAssessment?.controller !== controller) return;
  activeAssessment = null;
  if (attempt?.started !== started || !attempt.ended) return;
  if (attempt.aiReview?.status !== 'done') {attempt.aiReview = review; save();}
  updateWritingResult();
}

function writingScore() {
  const filled=writing.tasks.filter(t=>attempt.samples[t.id]?.trim()).length;
  if(!filled) return {value:'No sample',detail:'No written response submitted'};
  const ai = attempt.aiReview?.status === 'done' ? {
    aiValue:attempt.aiReview.level || 'Insufficient evidence', aiFeedback:attempt.aiReview.feedback, aiNextStep:attempt.aiReview.nextStep
  } : null;
  if(attempt.reviewer) return {value:attempt.reviewer.level, detail:'Reviewer rating · '+attempt.reviewer.name,
    ...ai};
  if(ai) return {value:ai.aiValue, detail:'AI writing estimate', ...ai};
  if(filled < writing.tasks.length) return {value:'Insufficient evidence',detail:'One writing task was left blank'};
  if(activeAssessment?.started===attempt.started) return {value:'In review',detail:'AI feedback is on its way'};
  return {value:'Awaiting review',detail:'Written response saved'};
}
function scoreList(){
  return test.sections.map(s=>{
    if(s.id==='writing') return {title:s.title,...writingScore()};
    const score=scoreSkill(questions(s),attempt.answers);
    return {title:s.title,value:score.label,detail:score.correct+' / '+score.total+' correct · automatic estimate',score};
  });
}
function reviewSection(section){
  if(section.id==='writing') return `<details><summary>Review your writing</summary>${writing.tasks.map(t=>`<section class="review"><h3>${escape(t.title)}</h3><div class="passage">${para(t.prompt)}</div><p class="small">${wordCount(attempt.samples[t.id])} words</p><p class="saved-writing">${escape(attempt.samples[t.id]||'No response.')}</p></section>`).join('')}</details>`;
  return `<details><summary>${escape(section.title)} answers and explanations</summary>${section.groups.map(g=>`<section><h3>${escape(g.title)}</h3>${g.transcript?'<details><summary>Recording transcript</summary><div class="passage">'+para(g.transcript)+'</div></details>':''}
    ${g.questions.map(q=>{const selected=attempt.answers[q.id];return `<div class="review"><strong>${escape(q.prompt)}</strong><p>Your answer: ${escape(q.options[selected]??'Unanswered')}</p><p>Correct answer: ${escape(q.options[q.correct])}</p><p class="small">${escape(q.explanation)}</p></div>`;}).join('')}</section>`).join('')}</details>`;
}
function rubricForm() {
  const levels=writingRubric.map(r=>r.level);
  const permitted=levels.slice(0,levels.indexOf(writing.ceiling)+1);
  const reviewer=attempt.reviewer;
  const sample=writing.tasks.some(t=>attempt.samples[t.id]?.trim());
  const complete=writing.tasks.every(t=>attempt.samples[t.id]?.trim());
  return `<details><summary>Writing assessment for a reviewer</summary><div class="stack">
    <p>Read the responses and compare them with the criteria below. A teacher or tutor can record a judgement here on this device. For a review elsewhere, download the response report.</p>
    ${writing.guidance?'<p class="small">'+escape(writing.guidance)+'</p>':''}
    <ul>${rubricCriteria.map(c=>'<li><strong>'+escape(c.title)+'</strong> '+escape(c.guide)+'</li>').join('')}</ul>
    <div>${writingRubric.filter(r=>permitted.includes(r.level)).map(r=>'<p><strong>'+escape(r.level)+'</strong> · '+escape(r.descriptor)+'</p>').join('')}</div>
    ${!complete?'<p class="small">'+(sample?'A response is missing. A reviewer can discuss the submitted writing using the rubric. A level requires a response to each writing task.':'A written response is needed for a rating.')+'</p>':`<form id="review-form" class="stack"><div class="field wide"><label for="reviewer-name">Reviewer’s name</label><input id="reviewer-name" type="text" required maxlength="70" value="${escape(reviewer?.name)}"></div>
    <div class="field wide"><label for="writing-level">Writing judgement</label><select id="writing-level" required><option value="">Choose a judgement</option>${[...permitted,'Insufficient evidence'].map(l=>'<option '+(reviewer?.level===l?'selected':'')+'>'+escape(l)+'</option>').join('')}</select></div>
    <div class="field"><label for="review-note">Evidence from the response</label><textarea id="review-note" required maxlength="1800" placeholder="Refer to specific language or passages in the writing.">${escape(reviewer?.note)}</textarea></div><div><button type="submit">Save reviewer’s judgement</button></div></form>`}
    ${reviewer?'<p class="small">Saved reviewer comment: '+escape(reviewer.note)+'</p>':''}</div></details>`;
}
function results() {
  const scores=scoreList();
  main.innerHTML=`<div class="stack"><div class="section-head"><p class="meta">${escape(testName)} · ${mode} min</p><h1>Your skill profile</h1><p class="lead">${attempt.reason==='time'?'Time is up. Your saved responses were submitted. ':''}These practice estimates apply to the skills sampled here. Speaking was not assessed.</p></div>
    <section class="result-grid" aria-label="Skill results">${scores.map(s=>`<article class="card"><h2>${escape(s.title)}</h2><strong class="estimate" ${s.title==='Writing'?'id="writing-estimate"':''}>${escape(s.value)}</strong><p class="small" ${s.title==='Writing'?'id="writing-source"':''}>${escape(s.detail)}</p></article>`).join('')}</section>
    <section id="writing-feedback" class="card stack" aria-labelledby="writing-feedback-title"><h2 id="writing-feedback-title" tabindex="-1">AI writing feedback</h2><div id="ai-feedback-body" class="stack" aria-live="polite">${writingFeedback()}</div></section>
    <section class="card stack"><h2>Your practice certificate</h2><p class="lead" id="certificate-help"></p><form id="certificate-form" class="stack"><div class="field wide"><label for="learner-name">Name on the certificate</label><input id="learner-name" type="text" maxlength="85" autocomplete="name" required value="${escape(attempt.name)}"></div><div class="actions"><button id="download-certificate" type="submit" class="primary">Download certificate (PNG)</button><button type="button" data-go="report">Download response report</button></div></form></section>
    <details><summary>How your levels were estimated</summary><div class="stack"><p>${escape(scoringNote)}</p>${scores.filter(s=>s.score).map(s=>'<div><h3>'+escape(s.title)+'</h3><p>'+s.score.bands.map(b=>escape(b.level)+': '+b.correct+'/'+b.total).join(' · ')+'</p></div>').join('')}<p>The AI reads your writing against the test rubric, including how well your reader can follow and act on what you wrote. It can make mistakes. A teacher can also review your work using the same rubric. The writing result identifies who rated it.</p><p><a href="${sourceURL}">Read the CEFR level descriptions from the Council of Europe</a></p></div></details>
    ${test.sections.map(reviewSection).join('')}${rubricForm()}
    <div class="actions"><a class="button" href="../">All tests</a><button data-go="restart">Take this test again</button></div>
    <p class="small">Independent CEFR-aligned practice. These results are an informal estimate from a limited sample. <a href="${sourceURL}">About the CEFR levels</a></p></div>`;
  updateCertificateState();
}
function report(){
  const text=['English with Ronn',testName+' · '+mode+' minutes',attempt.name||'Learner',new Date(attempt.ended).toLocaleDateString('en-GB'),''];
  for(const row of scoreList())text.push(row.title+': '+row.value+' ('+row.detail+')');
  if(attempt.aiReview?.status==='done'){
    const review=attempt.aiReview;
    text.push('', 'AI WRITING FEEDBACK', 'Estimated writing level: '+(review.level || 'Insufficient evidence'), review.feedback);
    if(review.evidence)text.push('From your writing: “'+review.evidence+'”');
    text.push('Try this next: '+review.nextStep,'');
  }
  if(attempt.reviewer)text.push('Writing review: '+attempt.reviewer.note);
  for(const section of test.sections){
    text.push('',section.title.toUpperCase());
    if(section.id==='writing'){for(const t of writing.tasks)text.push(t.title,t.prompt,'',attempt.samples[t.id]||'No response.','');continue;}
    for(const q of questions(section))text.push(q.prompt,'Your answer: '+(q.options[attempt.answers[q.id]]??'Unanswered'),'Correct answer: '+q.options[q.correct],q.explanation,'');
  }
  text.push('WRITING REVIEW GUIDE',writing.guidance||'',...rubricCriteria.map(c=>c.title+': '+c.guide),...writingRubric.map(r=>r.level+': '+r.descriptor),'','Independent practice. Speaking was not assessed.');
  const href=URL.createObjectURL(new Blob([text.join('\r\n')],{type:'text/plain;charset=utf-8'}));
  const a=Object.assign(document.createElement('a'),{href,download:'English-proficiency-'+mode+'-minute-report.txt'});a.click();setTimeout(()=>URL.revokeObjectURL(href),5000);
}
function tick() {
  if (!attempt) return;
  if (attempt.ended) {
    const retry=main.querySelector('button[data-go="retry-assessment"]:disabled');
    if(retry && attempt.aiReview?.after <= Date.now())updateWritingResult();
    return;
  }
  const left=attempt.deadline-Date.now();
  if(left<=0){finish('time');return;}
  const node=byId('clock')||byId('ready-clock');
  if(node) node.textContent=timerText(left)+(node.id==='clock'?' left':'');
  const minute=Math.ceil(left/60000);
  if(screen==='work' && minute!==clockMinute && (minute===5||minute===1))notice.textContent=minute+(minute===1?' minute':' minutes')+' remaining.';
  clockMinute=minute;
}
function render(focus=false){
  if(!storageProblem)notice.textContent='';
  if(screen==='work')work();else if(screen==='results')results();else intro();
  tick();if(focus)focusPage();
}
main.addEventListener('click',e=>{
  const btn=e.target.closest('button[data-go],button[data-section]');
  if(!btn)return;
  if(screen==='work'&&Date.now()>=attempt.deadline){finish('time');return;}
  if(btn.hasAttribute('data-section')){move(Number(btn.dataset.section),0);return;}
  switch(btn.dataset.go){
    case 'start':newAttempt();break;
    case 'resume':resume();break;
    case 'back':step(-1);break;
    case 'next':step(1);break;
    case 'submit':finishPrompt();break;
    case 'assess':
    case 'retry-assessment':assessWriting();break;
    case 'restart':ask('Start another attempt?', 'This will replace your saved answers on this device. Download your certificate and report first if you want to keep them.', 'Start again',newAttempt);break;
    case 'report':report();break;
  }
});
main.addEventListener('input',e=>{
  const el=e.target;
  if(el.id==='ai-consent' && attempt && !attempt.ended){
    if(Date.now()>=attempt.deadline){finish('time');return;}
    attempt.aiConsent=el.checked;save();return;
  }
  if(screen==='results' && el.id==='learner-name'){attempt.name=el.value.trim();save();return;}
  if(screen!=='work')return;
  if(Date.now()>=attempt.deadline){finish('time');return;}
  if(el.dataset.answer)attempt.answers[el.dataset.answer]=Number(el.value);
  else if(el.dataset.sample){attempt.samples[el.dataset.sample]=el.value;byId(el.getAttribute('aria-describedby')).textContent=wordCount(el.value)+' words';}
  else return;
  save();byId('progress').textContent=sectionProgress(test.sections[sectionIndex]);
});
main.addEventListener('submit',async e=>{
  e.preventDefault();
  if(e.target.id==='review-form'){
    const name=byId('reviewer-name'),note=byId('review-note');
    for(const field of [name,note]) {if(!field.value.trim()){field.value='';field.reportValidity();return;}}
    attempt.reviewer={name:name.value.trim(),level:byId('writing-level').value,note:note.value.trim()};save();render(true);notice.textContent='Writing review saved. Your certificate now includes the reviewer’s judgement.';
  }else if(e.target.id==='certificate-form'){
    if(activeAssessment?.started === attempt.started)return;
    const name=byId('learner-name');if(!name.value.trim()){name.value='';name.reportValidity();return;}
    attempt.name=name.value.trim();save();
    try{await downloadCertificate({name:attempt.name,testName,minutes:mode,ended:attempt.ended,scores:scoreList()});notice.textContent='Your certificate is ready to download.';}
    catch{notice.textContent='The certificate could not be created in this browser. Your response report is still available.';}
  }
});
window.addEventListener('storage',e=>{
  if(e.key!==key)return;
  const updated=read();if(!updated)return;
  const newAttemptInOtherTab=updated.started!==attempt?.started,wasEnded=Boolean(attempt?.ended);
  attempt=updated;
  if(attempt.ended){if(dialog.open){pending=null;dialog.close('cancel');}screen='results';}
  else if(newAttemptInOtherTab){screen='ready';}
  if(newAttemptInOtherTab||Boolean(attempt.ended)!==wasEnded||screen!=='work'||!main.contains(document.activeElement))render();
});
window.addEventListener('pageshow',tick);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick();});
setInterval(tick,1000);
render();
