import { wordHunt, sentenceBuilder } from './kids.js?v=3';
import { messageDesk } from './adults.js?v=threads1';

const games = {
  'word-hunt': {
    title: 'Word Hunt', category: 'Kids · Words', style: 'hunt', items: wordHunt,
    directions: 'Look at the picture. Pick the right word.'
  },
  'sentence-builder': {
    title: 'Sentence Builder', category: 'Kids · Sentences', style: 'build', items: sentenceBuilder,
    directions: 'Tap words to make a sentence. Tap a word in your sentence to put it back.'
  },
  'message-desk': {
    title: 'Message Desk', category: 'Adults · Everyday English', style: 'desk', items: messageDesk,
    directions: 'Read each chat or email, then choose the reply that fits your goal.'
  },
  'picnic-detectives': {
    title: 'Picnic Detectives', category: 'Kids · Find and point', style: 'picnic-detectives',
    directions: 'Read the clue. Tap what you find.',
    speaking: 'Look around your room. Tell someone where one thing is.',
    load: () => import('./picnic-detectives.js?v=1')
  },
  'last-stop': {
    title: 'Last Stop', category: 'Adults · Listening', style: 'last-stop',
    directions: 'Listen to the station announcement. Decide what to do next.',
    speaking: 'Imagine a friend missed the announcement. Tell them what changed and what to do.',
    load: () => import('./last-stop.js?v=1')
  },
  'follow-up': {
    title: 'The Follow-up', category: 'Adults · Asking questions', style: 'follow-up',
    directions: 'Interview a guest. Build a question to find the missing detail.',
    speaking: 'Think of some news a friend shared. Ask a question about one detail you want to know.',
    load: () => import('./follow-up.js?v=1')
  }
};

const gameId = new URLSearchParams(location.search).get('game');
const game = Object.hasOwn(games, gameId) ? games[gameId] : null;
const roundText = ['message-desk', 'last-stop', 'follow-up'].includes(gameId)
  ? { review: 'Review question', results: 'See results', done: 'Round complete', reviewed: 'Review complete',
      score: 'Correct on the first try this round.', retry: 'Retry missed questions', replay: 'Play five new questions', back: 'Choose another game' }
  : { review: 'Try again', results: 'See my score', done: 'All done!', reviewed: 'All done!',
      score: 'Right on your first try.', retry: 'Try these again', replay: 'Play again', back: 'Pick a game' };
const panel = document.querySelector('#play-area');
let round = [];
let roundIndex = 0;
let missed = [];
let inReview = false;
let previousBatch = [];
let deck = [];

function node(tag, value = '', className = '') {
  const el = document.createElement(tag);
  if (value) el.textContent = value;
  if (className) el.className = className;
  return el;
}

function inEnglish(el) {
  el.lang = 'en';
  el.translate = false;
  return el;
}

function button(label, handler, className = '') {
  const el = node('button', label, className);
  el.type = 'button';
  el.addEventListener('click', handler);
  return el;
}

function shuffled(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function freshDeck(items) {
  const order = shuffled(items);
  if (gameId !== 'message-desk' || !order.length) return order;
  // Alternate formats so a five-message round gives practice in both.
  const chats = order.filter(item => item.channel === 'chat');
  const emails = order.filter(item => item.channel === 'email');
  const [first, second] = order[0].channel === 'chat' ? [chats, emails] : [emails, chats];
  const deck = [];
  while (first.length || second.length) {
    if (first.length) deck.push(first.pop());
    if (second.length) deck.push(second.pop());
  }
  return deck;
}

function newRound(review, moveFocus = true) {
  inReview = review;
  if (review) {
    round = shuffled(missed);
  } else {
    round = deck.splice(0, 5);
    if (round.length < 5) {
      // Finish the whole set before repeating, with recently seen items last in the next set.
      const recent = new Set([...previousBatch, ...round]);
      deck = [...freshDeck(game.items.filter(item => !recent.has(item))), ...freshDeck(recent)];
      round.push(...deck.splice(0, 5 - round.length));
    }
    previousBatch = round;
  }
  roundIndex = 0;
  missed = [];
  showQuestion(moveFocus);
}

function progress() {
  const step = node('div', '', 'game-step');
  const label = node('span');
  label.append(node('span', inReview ? roundText.review : 'Question'), ' ', node('span', (roundIndex + 1) + ' / ' + round.length));
  const track = node('span', '', 'game-track');
  track.setAttribute('aria-hidden', 'true');
  round.forEach((_, index) => track.append(node('i', '', index <= roundIndex ? 'reached' : '')));
  step.append(label, track);
  return step;
}

function sentenceControls(item, finish) {
  const controls = node('div', '', 'sentence-workbench');
  const label = node('span', 'Your sentence', 'game-builder-label');
  const tray = node('div', '', 'game-tray');
  label.id = 'sentence-label';
  tray.setAttribute('role', 'group');
  tray.setAttribute('aria-labelledby', label.id);
  const guides = node('span', '', 'sentence-guides');
  guides.setAttribute('aria-hidden', 'true');
  item.chunks.forEach(() => guides.append(node('i')));
  tray.append(guides);
  const bank = node('div', '', 'tile-bank');
  const actions = node('div', '', 'game-actions');
  const spokenSentence = inEnglish(node('span', '', 'sentence-spoken'));
  spokenSentence.setAttribute('role', 'status');
  const selected = [];
  const order = shuffled(item.chunks.map((_, i) => i));
  if (order.every((index, i) => index === i)) order.push(order.shift());
  const check = button('Check my sentence', () => {
    const correct = selected.every((index, position) => index === position);
    finish(correct, item.chunks.join(' '));
  }, 'game-primary');
  check.disabled = true;

  function updateSentence() {
    guides.hidden = selected.length > 0;
    check.disabled = selected.length !== order.length;
    spokenSentence.textContent = selected.map(index => item.chunks[index]).join(' ');
  }

  function placeTile(origin, target) {
    const face = target.firstElementChild;
    if (!face.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    face.getAnimations?.().forEach(animation => animation.cancel());
    const destination = face.getBoundingClientRect();
    const x = origin.left - destination.left;
    const y = origin.top - destination.top;
    // Only the painted face travels. The real touch and keyboard target is ready immediately.
    face.animate([
      { transform: 'translate(' + x + 'px,' + y + 'px) scale(.98)', zIndex: 2 },
      { transform: 'translate(0,0) scale(1)', zIndex: 2 }
    ], { duration: 240, easing: 'cubic-bezier(.22,.76,.25,1)' });
  }

  for (const [position, index] of order.entries()) {
    const bankTile = inEnglish(button('', () => {
      const start = bankTile.firstElementChild.getBoundingClientRect();
      selected.push(index);
      bankTile.disabled = true;
      bankTile.firstElementChild.getAnimations?.().forEach(animation => animation.cancel());
      tray.append(sentenceTile);
      updateSentence();
      (bank.querySelector('button:enabled') || check).focus({ preventScroll:true });
      placeTile(start, sentenceTile);
    }, 'sentence-tile'));
    const sentenceTile = inEnglish(button('', () => {
      const start = sentenceTile.firstElementChild.getBoundingClientRect();
      selected.splice(selected.indexOf(index), 1);
      sentenceTile.remove();
      bankTile.disabled = false;
      updateSentence();
      bankTile.focus({ preventScroll:true });
      placeTile(start, bankTile);
    }, 'sentence-tile'));
    for (const tile of [bankTile, sentenceTile]) {
      tile.dataset.ink = position % 4;
      tile.append(node('span', item.chunks[index], 'sentence-tile-face'));
    }
    bank.append(bankTile);
  }
  actions.append(check);
  controls.append(label, tray, bank, actions, spokenSentence);
  return controls;
}

function choiceControls(item, finish) {
  const choices = node('div', '', 'game-choices');
  for (const choice of shuffled(item.choices)) {
    const option = inEnglish(button(choice, () => {
      const correct = choice === item.answer;
      for (const sibling of choices.children) {
        if (sibling.textContent === item.answer) sibling.classList.add('is-answer');
      }
      if (!correct) option.classList.add('is-missed');
      finish(correct, item.example);
    }));
    choices.append(option);
  }
  return choices;
}

function finishQuestion(item, correct, feedback, descriptions) {
  if (!correct) missed.push(item);
  const isLast = roundIndex === round.length - 1;
  const next = button(isLast ? roundText.results : 'Next question', () => {
    if (isLast) showResults();
    else {
      roundIndex++;
      showQuestion(true);
    }
  }, 'game-primary');
  const actions = node('div', '', 'game-actions');
  actions.append(next);
  feedback.tabIndex = -1;
  feedback.setAttribute('role', 'group');
  feedback.setAttribute('aria-labelledby', 'verdict');
  feedback.setAttribute('aria-describedby', descriptions.join(' '));
  panel.append(feedback, actions);
  requestAnimationFrame(() => feedback.focus());
}

function showConversation(item, moveFocus) {
  const thread = node('section', '', 'desk-thread');
  thread.dataset.channel = item.channel;
  thread.tabIndex = -1;
  const bar = node('header', '', 'desk-bar');
  const initials = item.sender.split(/\s+/).slice(0, 2).map(word => word[0]).join('');
  const avatar = inEnglish(node('span', initials, 'desk-avatar'));
  avatar.setAttribute('aria-hidden', 'true');
  const contact = node('div', '', 'desk-contact');
  const channel = node('span', item.channel === 'email' ? 'Email message' : 'Chat message', 'desk-kind');
  channel.id = 'desk-channel';
  const sender = inEnglish(node('strong', item.sender, 'desk-sender'));
  sender.id = 'desk-sender';
  contact.append(channel, sender);
  bar.append(avatar, contact);
  thread.append(bar);
  thread.setAttribute('aria-labelledby', 'desk-channel desk-sender');
  const descriptionIds = [];
  if (item.channel === 'email') {
    const subject = inEnglish(node('h2', item.subject, 'desk-subject'));
    subject.id = 'desk-subject';
    thread.append(subject);
    descriptionIds.push(subject.id);
  }
  const stream = node('div', '', 'desk-stream');
  const incoming = inEnglish(node('p', item.incoming, 'desk-incoming'));
  incoming.id = 'desk-incoming';
  stream.append(incoming);
  thread.append(stream);
  descriptionIds.push(incoming.id);
  thread.setAttribute('aria-describedby', descriptionIds.join(' '));

  const goalLabel = node('span', 'Your goal', 'desk-goal-label');
  const goal = inEnglish(node('h2', item.situation, 'desk-task game-prompt'));
  goal.id = 'desk-goal';
  const choices = node('div', '', 'desk-choices game-choices');
  choices.setAttribute('role', 'group');
  choices.setAttribute('aria-label', 'Choose your reply');
  choices.setAttribute('aria-describedby', goal.id);
  for (const choice of shuffled(item.choices)) {
    choices.append(inEnglish(button(choice.text, () => {
      if (choices.hidden) return;
      choices.hidden = true;
      const correct = choice.text === item.answer;
      const outgoing = node('div', '', 'desk-outgoing');
      outgoing.append(node('span', 'Your reply', 'desk-speaker'), inEnglish(node('p', choice.text)));
      stream.append(outgoing);
      const feedback = node('div', '', 'game-feedback');
      const verdict = node('strong', correct ? 'That reply fits.' : 'A reply that fits your goal');
      verdict.id = 'verdict';
      feedback.append(verdict);
      const feedbackIds = [];
      if (correct) {
        const response = node('div', '', 'desk-followup');
        response.id = 'desk-followup';
        response.append(inEnglish(node('span', item.sender, 'desk-speaker')), inEnglish(node('p', item.followUp)));
        stream.append(response);
        feedbackIds.push(response.id);
      } else {
        const suggested = inEnglish(node('p', item.answer, 'correct-phrase'));
        suggested.id = 'model-phrase';
        feedback.append(suggested);
        feedbackIds.push(suggested.id);
      }
      const tip = node('p', choice.feedback);
      tip.id = 'answer-tip';
      feedback.append(tip);
      feedbackIds.push(tip.id);
      finishQuestion(item, correct, feedback, feedbackIds);
    })));
  }
  panel.append(thread, goalLabel, goal, choices);
  if (moveFocus) thread.focus();
}

function showQuestion(moveFocus) {
  const item = round[roundIndex];
  panel.replaceChildren(progress());
  if (game.render) {
    let answered = false;
    game.render(item, {
      panel, node, english: inEnglish, button, shuffle: shuffled, moveFocus,
      complete({ correct, model, tip, contextId }) {
        if (answered) return;
        answered = true;
        const feedback = node('div', '', 'game-feedback');
        const verdict = node('strong', correct ? 'That’s right!' : 'Here’s the answer');
        verdict.id = 'verdict';
        const phrase = inEnglish(node('p', model, 'correct-phrase'));
        phrase.id = 'model-phrase';
        const explanation = node('p', tip);
        explanation.id = 'answer-tip';
        feedback.append(verdict, phrase, explanation);
        const descriptions = contextId ? [contextId, phrase.id, explanation.id] : [phrase.id, explanation.id];
        finishQuestion(item, correct, feedback, descriptions);
      }
    });
    return;
  }
  if (gameId === 'message-desk') {
    showConversation(item, moveFocus);
    return;
  }
  const prompt = inEnglish(node('h2', item.clue, 'game-prompt'));
  prompt.tabIndex = -1;
  if (gameId === 'word-hunt') {
    const clue = node('div', '', 'hunt-clue');
    const picture = node('img', '', 'hunt-picture');
    picture.alt = item.pictureAlt;
    picture.width = 320;
    picture.height = 320;
    picture.addEventListener('error', () => {
      picture.remove();
      clue.classList.add('hunt-text-only');
    }, { once:true });
    picture.src = './pictures/' + item.id + '.webp';
    clue.append(prompt, picture);
    panel.append(clue);
  } else {
    panel.append(prompt);
  }
  const feedback = node('div', '', 'game-feedback');
  let answered = false;
  function finish(correct, phrase) {
    if (answered) return;
    answered = true;
    controls.querySelectorAll('button').forEach(el => { el.disabled = true; });
    const verdict = node('strong', correct ? 'That’s right!' : 'Here’s the answer');
    const model = inEnglish(node('p', phrase, 'correct-phrase'));
    model.id = 'model-phrase';
    verdict.id = 'verdict';
    if (gameId === 'word-hunt') {
      const answer = inEnglish(node('strong', item.answer));
      answer.id = 'answer-word';
      feedback.append(verdict, answer, model);
    } else {
      feedback.append(verdict, model);
    }
    const tip = node('p', item.tip);
    tip.id = 'answer-tip';
    feedback.append(tip);
    const descriptionIds = gameId === 'word-hunt' ? ['answer-word', model.id, tip.id] : [model.id, tip.id];
    finishQuestion(item, correct, feedback, descriptionIds);
  }
  const controls = gameId === 'sentence-builder' ? sentenceControls(item, finish) : choiceControls(item, finish);
  panel.append(controls);
  if (moveFocus) prompt.focus();
}

function showResults() {
  const heading = node('h2', inReview ? roundText.reviewed : roundText.done, 'game-complete');
  heading.tabIndex = -1;
  const score = node('p', (round.length - missed.length) + ' / ' + round.length, 'result-score');
  const explanation = node('p', roundText.score, 'completion-copy');
  const actions = node('div', '', 'game-actions');
  if (missed.length) actions.append(button(roundText.retry, () => newRound(true), 'game-primary'));
  actions.append(button(roundText.replay, () => newRound(false), missed.length ? '' : 'game-primary'));
  const back = node('a', roundText.back, 'game-secondary');
  back.href = '/english/resources/#games';
  actions.append(back);
  panel.replaceChildren(heading, score, explanation);
  if (game.speaking) {
    const practice = node('aside', '', 'game-transfer');
    practice.append(node('strong', 'Try it aloud'), node('p', game.speaking));
    panel.append(practice);
  }
  panel.append(actions);
  heading.focus();
}

async function startGame() {
  if (game.load) {
    const module = await game.load();
    game.items = module.items;
    game.render = module.render;
  }
  document.querySelector('#game-fallback').hidden = true;
  const frame = document.querySelector('#game');
  frame.dataset.style = game.style;
  document.querySelector('#category').textContent = game.category;
  document.querySelector('#game-title').textContent = game.title;
  document.querySelector('#directions').textContent = game.directions;
  frame.hidden = false;
  newRound(false, false);
}

if (game) startGame().catch(() => {
  document.querySelector('#game').hidden = true;
  const fallback = document.querySelector('#game-fallback');
  fallback.querySelector('p').textContent = 'This game could not load. Refresh the page to try again.';
  fallback.hidden = false;
});
