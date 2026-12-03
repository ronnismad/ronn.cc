const scenes = {
  blanket: {
    title: 'On the picnic blanket',
    hint: 'Tap a cup or an apple.',
    file: 'picnic-detectives',
    description: 'The top apple is in a basket. The bottom apple is on the blanket. The top cup is on the grass. The bottom cup is on the blanket.',
    objects: [
      { key:'basket-apple', label:'The top apple', box:[24,29,24,22], clue:'Find the apple in the basket.', model:'The apple is in the basket.', tip:'“In” means inside.' },
      { key:'grass-cup', label:'The top cup', box:[82,25,26,22], clue:'Find the cup on the grass.', model:'The cup is on the grass.', tip:'The grass is under this cup.' },
      { key:'blanket-cup', label:'The bottom cup', box:[22,74,28,24], clue:'Find the cup on the blanket.', model:'The cup is on the blanket.', tip:'The blanket is under this cup.' },
      { key:'blanket-apple', label:'The bottom apple', box:[78,73,24,25], clue:'Find the apple outside the basket.', model:'This apple is outside the basket.', tip:'One apple is in the basket. The other is outside.' }
    ]
  },
  bench: {
    title: 'By the park bench',
    hint: 'Tap a bird or a ball.',
    file: 'picnic-bench',
    description: 'The top bird sits on a tree branch. The other bird is on the bench. The ball on the left is under the bench. The ball on the right has spots.',
    objects: [
      { key:'tree-bird', label:'The top bird', box:[21,17,18,15], clue:'Find the bird in the tree.', model:'The bird is in the tree.', tip:'We say a bird is “in the tree” when it sits on a branch.' },
      { key:'bench-bird', label:'The lower bird', box:[66,47,17,14], clue:'Find the bird on the bench.', model:'The bird is on the bench.', tip:'The bird’s feet touch the seat.' },
      { key:'under-ball', label:'The ball on the left', box:[32,66,17,17], clue:'Find the ball under the bench.', model:'The ball is under the bench.', tip:'“Under” means below something.' },
      { key:'spotted-ball', label:'The ball on the right', box:[81,83,19,19], clue:'Find the ball with spots.', model:'This ball has spots.', tip:'Spots are little round marks.' }
    ]
  },
  pond: {
    title: 'At the pond',
    hint: 'Tap a frog or a boat.',
    file: 'picnic-pond',
    description: 'The boat on the left floats on water. The boat on the right sits on grass. The top frog sits on a rock. The lower frog sits on a big leaf.',
    objects: [
      { key:'water-boat', label:'The boat on the left', box:[24,25,25,24], clue:'Find the boat in the water.', model:'The boat is in the water.', tip:'A boat can float on water.' },
      { key:'rock-frog', label:'The top frog', box:[76,29,23,22], clue:'Find the frog on the rock.', model:'The frog is on the rock.', tip:'A rock is a big stone.' },
      { key:'leaf-frog', label:'The lower frog', box:[24,60,25,23], clue:'Find the frog on the leaf.', model:'The frog is on the leaf.', tip:'One leaf, two leaves.' },
      { key:'grass-boat', label:'The boat on the right', box:[76,71,30,31], clue:'Find the boat on the grass.', model:'The boat is on the grass.', tip:'Grass grows on land.' }
    ]
  }
};

export const items = Object.entries(scenes).flatMap(([scene, data]) =>
  data.objects.map(({key, clue, model, tip}) => ({id:key, scene, answer:key, clue, model, tip}))
);

export function render(item, {panel, node, english, button, shuffle, complete, moveFocus}) {
  const scene = scenes[item.scene];
  const hunt = node('section', '', 'picnic-hunt');
  const brief = node('div', '', 'picnic-brief');
  const clue = english(node('h2', item.clue, 'game-prompt picnic-clue'));
  clue.id = 'picnic-clue';
  clue.tabIndex = -1;
  hunt.setAttribute('aria-labelledby', clue.id);
  brief.append(node('p', scene.title, 'picnic-place'), clue);

  const board = node('div', '', 'picnic-board');
  board.setAttribute('role', 'group');
  board.setAttribute('aria-labelledby', clue.id);
  const art = english(node('img'));
  art.width = 860;
  art.height = 860;
  art.alt = scene.description;
  const alternative = node('details', '', 'picnic-alternative');
  const summary = node('summary', 'Play with words');
  const list = node('div', '', 'picnic-list');
  alternative.append(summary, english(node('p', scene.description)), list);
  art.addEventListener('error', () => {
    board.hidden = true;
    alternative.open = true;
  }, {once:true});
  art.src = new URL('./scenes/' + scene.file + '.webp', import.meta.url).href;
  board.append(art);
  let finished = false;
  const hint = node('p', '', 'picnic-hint');
  hint.setAttribute('role', 'status');
  brief.append(hint);
  board.addEventListener('click', event => {
    if (!finished && !event.target.closest('button')) hint.textContent = scene.hint;
  });

  function pick(key) {
    if (finished) return;
    finished = true;
    hint.textContent = '';
    for (const target of hunt.querySelectorAll('[data-target]')) {
      target.disabled = true;
      if (target.dataset.target === item.answer) target.classList.add('picnic-found');
      else if (target.dataset.target === key) target.classList.add('picnic-missed');
    }
    complete({correct:key === item.answer, model:item.model, tip:item.tip});
  }

  for (const {key, label, box} of scene.objects) {
    const spot = english(button('', () => pick(key), 'picnic-spot'));
    spot.dataset.target = key;
    spot.setAttribute('aria-label', label);
    const [x,y,width,height] = box;
    Object.assign(spot.style, {left:x+'%', top:y+'%', width:width+'%', height:height+'%'});
    board.append(spot);
  }
  for (const {key, label} of shuffle(scene.objects)) {
    const word = english(button(label, () => pick(key)));
    word.dataset.target = key;
    list.append(word);
  }
  hunt.append(brief, board, alternative);
  panel.append(hunt);
  if (moveFocus) clue.focus();
}
