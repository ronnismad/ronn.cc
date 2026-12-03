import { tests, scoreSkill, scoringNote, writingRubric, rubricCriteria } from './content.js';
import { downloadCertificate } from './certificate.js';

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
  const sampledSkills = mode === '60' ? 'Reading and Listening each receive a separate CEFR estimate.' : 'Reading receives a CEFR estimate from A1 to B2.';
  main.innerHTML = `<div class="stack"><section class="hero"><div class="hero-copy"><p class="eyebrow">English proficiency · Free practice</p>
    <h1>${mode==='60'?'Extended':'Mini'} <i>proficiency test</i></h1>
    <p class="lead">${escape(sampledSkills)} You’ll also write in English and can download a named practice certificate. A reviewer can assess your writing separately.</p>
    ${resume?'<p><strong>Saved attempt</strong> · <span id="ready-clock"></span> remaining</p>':''}
    <button class="primary" data-go="${resume?'resume':'start'}">${resume?'Resume test':'Start the '+mode+'-minute test'}</button></div>
    <img src="/english/images/varnavskii-classroom.webp" alt="" width="680" height="500"></section>
    <section class="stack"><h2>How to use your ${mode} minutes</h2><div class="grid">${parts}</div>
    <p class="lead">These are suggested times. You can move between sections and change your answers until the timer ends. Work on your own and keep this browser for your saved attempt.</p></section>
    <details><summary>What does my result mean?</summary><p>A CEFR level describes what someone can do in a language. The questions sample particular skills. Your results show the evidence for each one. This independent practice test does not provide an official CEFR qualification or a speaking level.</p><a href="${sourceURL}">Council of Europe CEFR levels</a></details></div>`;
}
function newAttempt() {
  attempt = {v:1, started: Date.now(), deadline:Date.now()+test.minutes*60000, answers:{},samples:{},last:[0,0], name:'', reviewer:null, ended:0};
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
    <span class="small" id="words-${i}">${wordCount(attempt.samples[task.id])} words</span></div></article>`).join('');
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
}
function finishPrompt(){
  const status=test.sections.map(s=>s.title+' · '+sectionProgress(s)).join('. ');
  ask('Finish this test?',status+'. Your answers will be submitted as they are.', 'Finish test',()=>finish('submit'));
}
function writingScore() {
  const filled=writing.tasks.filter(t=>attempt.samples[t.id]?.trim()).length;
  if(!filled) return {value:'No sample',detail:'No written response submitted'};
  if(!attempt.reviewer) return {value:'Awaiting review',detail:'Written response saved'};
  return {value:attempt.reviewer.level, detail:'Reviewer rating · '+attempt.reviewer.name};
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
    <section class="result-grid" aria-label="Skill results">${scores.map(s=>`<article class="card"><h2>${escape(s.title)}</h2><strong class="estimate">${escape(s.value)}</strong><p class="small">${escape(s.detail)}</p></article>`).join('')}</section>
    <section class="card stack"><h2>Your practice certificate</h2><p class="lead">Download a named copy of the skill profile above. You can update it after your writing has been reviewed.</p><form id="certificate-form" class="stack"><div class="field wide"><label for="learner-name">Name on the certificate</label><input id="learner-name" type="text" maxlength="85" autocomplete="name" required value="${escape(attempt.name)}"></div><div class="actions"><button type="submit" class="primary">Download certificate (PNG)</button><button type="button" data-go="report">Download response report</button></div></form></section>
    <details><summary>How your levels were estimated</summary><div class="stack"><p>${escape(scoringNote)}</p>${scores.filter(s=>s.score).map(s=>'<div><h3>'+escape(s.title)+'</h3><p>'+s.score.bands.map(b=>escape(b.level)+': '+b.correct+'/'+b.total).join(' · ')+'</p></div>').join('')}<p>A writing judgement is entered locally by the reviewer named in your profile. It is separate from the automatically marked questions.</p><p><a href="${sourceURL}">Read the CEFR level descriptions from the Council of Europe</a></p></div></details>
    ${test.sections.map(reviewSection).join('')}${rubricForm()}
    <div class="actions"><a class="button" href="../">All tests</a><button data-go="restart">Take this test again</button></div>
    <p class="small">Independent CEFR-aligned practice. These results are an informal estimate from a limited sample. <a href="${sourceURL}">About the CEFR levels</a></p></div>`;
}
function report(){
  const text=[testName+' · '+mode+' minutes',attempt.name||'Learner',new Date(attempt.ended).toLocaleDateString('en-GB'),''];
  for(const row of scoreList())text.push(row.title+': '+row.value+' ('+row.detail+')');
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
  if (!attempt || attempt.ended) return;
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
    case 'restart':ask('Start another attempt?', 'This will replace your saved answers on this device. Download your certificate and report first if you want to keep them.', 'Start again',newAttempt);break;
    case 'report':report();break;
  }
});
main.addEventListener('input',e=>{
  const el=e.target;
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
