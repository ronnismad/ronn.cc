import { wordHunt, sentenceBuilder } from './kids.js';
import { messageDesk } from './adults.js';

const games = {
  'word-hunt': {
    title: 'Word Hunt', category: 'Children · Vocabulary', style: 'hunt', items: wordHunt,
    directions: 'Read the clue and choose the word that fits.'
  },
  'sentence-builder': {
    title: 'Sentence Builder', category: 'Children · Grammar', style: 'build', items: sentenceBuilder,
    directions: 'Choose the tiles in order. To move a tile back, select it in your sentence.'
  },
  'message-desk': {
    title: 'Message Desk', category: 'Adults · Everyday English', style: 'desk', items: messageDesk,
    directions: 'Read the situation and choose the words that complete the message.'
  }
};

const gameId = new URLSearchParams(location.search).get('game');
const game = Object.hasOwn(games, gameId) ? games[gameId] : null;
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

function newRound(review, moveFocus = true) {
  inReview = review;
  if (review) {
    round = shuffled(missed);
  } else {
    round = deck.splice(0, 5);
    if (round.length < 5) {
      // Finish the whole set before repeating, with recently seen items last in the next set.
      const recent = new Set([...previousBatch, ...round]);
      deck = [...shuffled(game.items.filter(item => !recent.has(item))), ...shuffled(recent)];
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
  label.append(node('span', inReview ? 'Review question' : 'Question'), ' ', node('span', (roundIndex + 1) + ' / ' + round.length));
  const track = node('span', '', 'game-track');
  track.setAttribute('aria-hidden', 'true');
  round.forEach((_, index) => track.append(node('i', '', index <= roundIndex ? 'reached' : '')));
  step.append(label, track);
  return step;
}

function sentenceControls(item, finish) {
  const controls = node('div');
  const label = node('span', 'Your sentence', 'game-builder-label');
  const tray = node('div', '', 'game-tray');
  const bank = node('div', '', 'tile-bank');
  const actions = node('div', '', 'game-actions');
  const selected = [];
  const order = shuffled(item.chunks.map((_, i) => i));
  if (order.every((index, i) => index === i)) order.push(order.shift());
  const check = button('Check sentence', () => {
    const correct = selected.every((index, position) => index === position);
    finish(correct, item.chunks.join(' '));
  }, 'game-primary');
  check.disabled = true;

  function renderTray() {
    tray.replaceChildren();
    for (const index of selected) {
      const tile = inEnglish(button(item.chunks[index], () => {
        selected.splice(selected.indexOf(index), 1);
        bankButtons.get(index).disabled = false;
        renderTray();
        bankButtons.get(index).focus();
      }));
      tray.append(tile);
    }
    check.disabled = selected.length !== order.length;
  }

  const bankButtons = new Map();
  for (const index of order) {
    const tile = inEnglish(button(item.chunks[index], () => {
      selected.push(index);
      tile.disabled = true;
      renderTray();
      (bank.querySelector('button:enabled') || check).focus({ preventScroll:true });
    }));
    bankButtons.set(index, tile);
    bank.append(tile);
  }
  actions.append(check);
  controls.append(label, tray, bank, actions);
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
      const phrase = gameId === 'message-desk' ? item.message.replace('___', item.answer) : item.example;
      finish(correct, phrase);
    }));
    choices.append(option);
  }
  return choices;
}

function showQuestion(moveFocus) {
  const item = round[roundIndex];
  panel.replaceChildren(progress());
  const prompt = inEnglish(node('h2', item.clue || item.situation, 'game-prompt'));
  prompt.tabIndex = -1;
  panel.append(prompt);
  if (gameId === 'message-desk') {
    const message = inEnglish(node('p', '', 'game-message'));
    const [before, after] = item.message.split('___');
    const blank = node('span', '___');
    blank.setAttribute('role','img');
    blank.setAttribute('aria-label','blank');
    message.append(before, blank, after);
    panel.append(message);
  }
  const feedback = node('div', '', 'game-feedback');
  let answered = false;
  function finish(correct, phrase) {
    if (answered) return;
    answered = true;
    controls.querySelectorAll('button').forEach(el => { el.disabled = true; });
    if (!correct) missed.push(item);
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
    const isLast = roundIndex === round.length - 1;
    const next = button(isLast ? 'See results' : 'Next question', () => {
      if (isLast) showResults();
      else {
        roundIndex++;
        showQuestion(true);
      }
    }, 'game-primary');
    const actions = node('div', '', 'game-actions');
    actions.append(next);
    panel.append(actions);
    // Move keyboard focus to the feedback so that the next Tab reaches the next question.
    feedback.tabIndex = -1;
    feedback.setAttribute('role', 'group');
    feedback.setAttribute('aria-labelledby', 'verdict');
    feedback.setAttribute('aria-describedby', (gameId === 'word-hunt' ? 'answer-word ' : '') + 'model-phrase answer-tip');
    requestAnimationFrame(() => feedback.focus());
  }
  const controls = gameId === 'sentence-builder' ? sentenceControls(item, finish) : choiceControls(item, finish);
  panel.append(controls, feedback);
  if (moveFocus) prompt.focus();
}

function showResults() {
  const heading = node('h2', inReview ? 'Review complete' : 'Round complete', 'game-complete');
  heading.tabIndex = -1;
  const score = node('p', (round.length - missed.length) + ' / ' + round.length, 'result-score');
  const explanation = node('p', 'Correct on the first try this round.', 'completion-copy');
  const actions = node('div', '', 'game-actions');
  if (missed.length) actions.append(button('Retry missed questions', () => newRound(true), 'game-primary'));
  actions.append(button('Play five new questions', () => newRound(false), missed.length ? '' : 'game-primary'));
  const back = node('a', 'Choose another game', 'game-secondary');
  back.href = '/english/resources/#games';
  actions.append(back);
  panel.replaceChildren(heading, score, explanation, actions);
  heading.focus();
}

if (game) {
  document.querySelector('#game-fallback').hidden = true;
  const frame = document.querySelector('#game');
  frame.dataset.style = game.style;
  document.querySelector('#category').textContent = game.category;
  document.querySelector('#game-title').textContent = game.title;
  document.querySelector('#directions').textContent = game.directions;
  frame.hidden = false;
  newRound(false, false);
}
