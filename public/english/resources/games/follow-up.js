export const items = [
  {
    id: "repair-cafe",
    headline: "Rain at the repair café",
    guest: "Mina · Repair café organiser",
    quote: "Our repair café is usually in the square. If it rains on Saturday, we’ll move indoors.",
    brief: "A listener is coming on a wet day. Find out where to go.",
    starts: [
      {
        text: "Where",
        target: "will the café move if it rains?",
        other: "can people park on Saturday?",
        tip: "“Where will …?” asks about a future place. Add “if it rains” to make the condition clear."
      },
      {
        text: "Could you tell us where",
        target: "the café will move if it rains?",
        other: "people can park on Saturday?",
        tip: "After “could you tell us where”, say “the café will move”. The subject comes before “will”."
      }
    ],
    answer: "We’ll be in the old library on Mill Road. The doors open at ten.",
    otherAnswer: "There’s parking behind the town hall.",
    otherTip: "Asking about parking gets you a car park. Ask where the event will move to find its wet-weather venue."
  },
  {
    id: "last-bus",
    headline: "The later bus home",
    guest: "Alex · Bus driver",
    quote: "We’ve added a late bus on Fridays. It runs from the arts centre to Hill End after the evening shows.",
    brief: "People at the arts centre need to know when to leave the show to catch the last bus.",
    starts: [
      {
        text: "What time",
        target: "does the last bus leave the arts centre?",
        other: "does the last bus reach Hill End?",
        tip: "Ask “What time does it leave?” for a departure. After “does”, use “leave”."
      },
      {
        text: "Do you know what time",
        target: "the last bus leaves the arts centre?",
        other: "the last bus reaches Hill End?",
        tip: "Inside “Do you know what time …?”, use “the bus leaves” in the same order as a statement."
      }
    ],
    answer: "It leaves the arts centre at eleven twenty. Be at the stop a few minutes early.",
    otherAnswer: "It reaches Hill End at eleven fifty.",
    otherTip: "“Reach Hill End” asks about arrival. The listener needs the departure time from the arts centre."
  },
  {
    id: "evening-course",
    headline: "A place on the evening course",
    guest: "Rosa · Adult learning tutor",
    quote: "Our evening photography course runs for six weeks. We lend everyone a camera, so you can come along without one.",
    brief: "A listener wants to budget for all six weeks. Find out the total price.",
    starts: [
      {
        text: "How much",
        target: "does the whole course cost?",
        other: "does a new camera cost?",
        tip: "“How much does … cost?” asks for a price. “The whole course” makes the amount you need clear."
      },
      {
        text: "Could you tell us how much",
        target: "the whole course costs?",
        other: "a new camera costs?",
        tip: "After “could you tell us how much”, say “the whole course costs” with an -s on “costs”."
      }
    ],
    answer: "It’s sixty pounds for the full six weeks. The camera loan is included.",
    otherAnswer: "A new one can cost hundreds, but our students can borrow one.",
    otherTip: "The camera is on loan. Ask what the course costs to find the amount the learner must pay."
  },
  {
    id: "water-repair",
    headline: "Water off on Market Street",
    guest: "Sam · Water engineer",
    quote: "We’ll turn the water off on Market Street at nine tomorrow morning while we fix a leaking pipe.",
    brief: "A café owner already knows the start time. Find out how long the taps will be off.",
    starts: [
      {
        text: "How long",
        target: "will the water be off?",
        other: "will the road be closed?",
        tip: "“How long will …?” asks for a length of time. It can get an answer like “two hours”."
      },
      {
        text: "Do you know how long",
        target: "the water will be off?",
        other: "the road will be closed?",
        tip: "Follow “do you know how long” with “the water will be off”. Keep “will” after “the water”."
      }
    ],
    answer: "About two hours. We expect the water to be back on by eleven.",
    otherAnswer: "The road will stay open. We’re working under the pavement.",
    otherTip: "A road closure affects traffic. Ask about the water supply to help the café plan its day."
  },
  {
    id: "swimming-entrance",
    headline: "Getting into the pool",
    guest: "Nadia · Pool manager",
    quote: "The swimming pool is open while we repair the front steps. We’ve put signs up at the other entrances.",
    brief: "A listener uses a wheelchair. Find out which way into the pool has no steps.",
    starts: [
      {
        text: "Which entrance",
        target: "can wheelchair users use?",
        other: "can delivery drivers use?",
        tip: "“Which entrance can … use?” asks for one choice from several entrances. Say who needs to use it."
      },
      {
        text: "Could you explain which entrance",
        target: "wheelchair users can use?",
        other: "delivery drivers can use?",
        tip: "After “could you explain which entrance”, use “wheelchair users can use”."
      }
    ],
    answer: "The garden entrance has a ramp and an automatic door.",
    otherAnswer: "Delivery drivers should go through the side gate by the bins.",
    otherTip: "A delivery entrance may have steps. Ask about wheelchair access to get the right route."
  },
  {
    id: "market-box",
    headline: "A box of vegetables",
    guest: "Leo · Market gardener",
    quote: "You can sign up for a box of vegetables from our farm. We bring the boxes straight to your door.",
    brief: "A listener plans their meals ahead. Find out how often a box will arrive.",
    starts: [
      {
        text: "How often",
        target: "do you deliver the boxes?",
        other: "do you change the price?",
        tip: "“How often do you …?” asks about frequency. Answers include “every week” and “twice a month”."
      },
      {
        text: "Could you tell us how often",
        target: "you deliver the boxes?",
        other: "you change the price?",
        tip: "After “could you tell us how often”, say “you deliver”. There’s no extra “do”."
      }
    ],
    answer: "We deliver every other Tuesday, so you get a box once every two weeks.",
    otherAnswer: "We review the price once a year, after the summer harvest.",
    otherTip: "Price changes tell you about money. Delivery frequency tells you how long the food needs to last."
  },
  {
    id: "garden-shift",
    headline: "A Saturday in the garden",
    guest: "Issa · Volunteer coordinator",
    quote: "New volunteers can join our community garden on Saturday mornings. We start with a quick tour, then work in pairs.",
    brief: "A listener has two hours free. Find out the length of one whole shift.",
    starts: [
      {
        text: "How long",
        target: "does a full shift last?",
        other: "does the welcome tour last?",
        tip: "“How long does … last?” asks for duration. “A full shift” includes all parts of the visit."
      },
      {
        text: "Could you tell us how long",
        target: "a full shift lasts?",
        other: "the welcome tour lasts?",
        tip: "After “could you tell us how long”, use “a full shift lasts”. The verb “lasts” carries the -s."
      }
    ],
    answer: "A full shift lasts ninety minutes, including the tour. Two hours is plenty.",
    otherAnswer: "The welcome tour takes about ten minutes.",
    otherTip: "The tour is only the first part. Ask about a full shift to check whether two hours is enough."
  },
  {
    id: "library-card",
    headline: "Signing up at the library",
    guest: "Anya · Librarian",
    quote: "Anyone who’s just moved here can apply for a library card in person. Once you join, you can borrow up to eight books.",
    brief: "A newcomer wants to join. Find out what to bring to the library.",
    starts: [
      {
        text: "What",
        target: "should a new member bring?",
        other: "can a new member borrow?",
        tip: "“What should I bring?” is a useful way to ask what to take to an appointment or event."
      },
      {
        text: "Could you tell us what",
        target: "a new member should bring?",
        other: "a new member can borrow?",
        tip: "After “could you tell us what”, put the person before “should”: “a new member should bring”."
      }
    ],
    answer: "Bring some ID and a letter or bill with your new address on it.",
    otherAnswer: "New members can borrow books, audiobooks and magazines.",
    otherTip: "Borrowing happens after joining. Ask what to bring so the listener can get a card."
  },
  {
    id: "cinema-refund",
    headline: "Changing your cinema plans",
    guest: "Kit · Cinema manager",
    quote: "Tickets for the outdoor film are on sale now. If you change your mind, we offer refunds up to a set deadline.",
    brief: "A listener may need their money back. Find out the last day they can cancel.",
    starts: [
      {
        text: "When",
        target: "is the deadline for a refund?",
        other: "is the first screening?",
        tip: "“When is the deadline?” asks for the last acceptable date or time."
      },
      {
        text: "Could you confirm when",
        target: "the deadline for a refund is?",
        other: "the first screening is?",
        tip: "Inside “Could you confirm when …?”, put “is” after the subject: “the deadline for a refund is”."
      }
    ],
    answer: "You can cancel up to Friday at six in the evening for a full refund.",
    otherAnswer: "The first screening is on Sunday at half past eight.",
    otherTip: "The screening date tells you when to watch. The refund deadline tells you when you can still cancel."
  },
  {
    id: "food-fair",
    headline: "Lunch at the food fair",
    guest: "Chen · Fair organiser",
    quote: "The food stalls will open in the square at noon. We’ll give every visitor a map showing where each stall is.",
    brief: "A listener is bringing cash and no bank card. Find out how visitors can pay.",
    starts: [
      {
        text: "How",
        target: "can visitors pay for lunch?",
        other: "can visitors find the stalls?",
        tip: "“How can I pay?” asks which methods are accepted, such as cash or card."
      },
      {
        text: "Could you explain how",
        target: "visitors can pay for lunch?",
        other: "visitors can find the stalls?",
        tip: "After “could you explain how”, say “visitors can pay”. Keep the person before “can”."
      }
    ],
    answer: "Every stall takes cash. Most take cards as well.",
    otherAnswer: "The map shows each stall, and our volunteers can point the way.",
    otherTip: "Asking how to find a stall gets directions. The listener needs to know if cash is accepted."
  },
  {
    id: "film-extra",
    headline: "Extras for the weekend shoot",
    guest: "Tessa · Casting assistant",
    quote: "We’re looking for local people to appear in a street scene this weekend. You don’t need any acting experience.",
    brief: "A parent asks if a sixteen-year-old can take part. Find out the minimum age.",
    starts: [
      {
        text: "How old",
        target: "do extras have to be?",
        other: "is the director?",
        tip: "“How old do … have to be?” asks about an age requirement. “Have to” signals a rule."
      },
      {
        text: "Do you know how old",
        target: "extras have to be?",
        other: "the director is?",
        tip: "After “do you know how old”, say “extras have to be”. Only the opening question needs “do”."
      }
    ],
    answer: "Extras must be at least sixteen. Anyone under eighteen needs a parent’s permission.",
    otherAnswer: "The director is thirty-eight and grew up in this town.",
    otherTip: "The director’s age tells you nothing about who can take part. Ask about the extras’ minimum age."
  },
  {
    id: "bike-locker",
    headline: "Bike lockers at the station",
    guest: "Omar · Station supervisor",
    quote: "We’ve put secure bike lockers beside the station. They’re open to commuters who register first.",
    brief: "A commuter wants to sign up before Monday. Find out how to register.",
    starts: [
      {
        text: "How",
        target: "does a commuter register?",
        other: "does a commuter unlock a locker?",
        tip: "“How does someone register?” asks for the steps to sign up. Use the base verb after “does”."
      },
      {
        text: "Could you explain how",
        target: "a commuter registers?",
        other: "a commuter unlocks a locker?",
        tip: "After “could you explain how”, use “a commuter registers”. Drop “does” and use “registers”."
      }
    ],
    answer: "Fill in the short form on our station website. We’ll email your access code the same day.",
    otherAnswer: "Once you’ve registered, enter your code on the keypad.",
    otherTip: "A code opens a locker after registration. The listener first needs to know how to sign up."
  }
];

export function render(item, api) {
  const { panel, node, english, button, shuffle, complete, moveFocus } = api;
  const game = node('section', '', 'follow-game');
  game.dataset.story = item.id;
  const header = node('header', '', 'follow-hero');
  const scene = node('img');
  scene.src = './scenes/follow-up.webp';
  scene.alt = '';
  scene.addEventListener('error', () => scene.remove(), { once:true });
  const titleBox = node('div', '', 'follow-title');
  const station = node('span', 'Community radio', 'follow-station');
  const headline = english(node('h2', item.headline, 'follow-headline'));
  headline.tabIndex = -1;
  titleBox.append(station, headline);
  header.append(scene, titleBox);
  const source = node('div', '', 'follow-source');
  const speaker = node('p', '', 'follow-speaker');
  speaker.append(node('span', 'On the mic'), ' · ', english(node('strong', item.guest)));
  source.append(speaker, english(node('blockquote', item.quote)));
  const task = node('div', '', 'follow-task');
  task.append(node('span', 'Your listener wants to know', 'follow-label'), english(node('p', item.brief)));
  const composer = node('div', '', 'follow-composer');
  const openingGroup = node('fieldset', '', 'follow-starts');
  openingGroup.append(node('legend', 'Start your question'));
  const endingGroup = node('fieldset', '', 'follow-endings');
  endingGroup.hidden = true;
  const preview = node('div', '', 'follow-preview');
  preview.append(node('span', 'Your question', 'follow-label'));
  const draft = english(node('p'));
  draft.setAttribute('role', 'status');
  preview.append(draft);
  preview.hidden = true;
  let openingIndex = null;
  let ending = null;
  let submitted = false;

  function chooseButton(label, group, select) {
    const choice = english(button(label, () => {
      if (submitted) return;
      for (const other of group.querySelectorAll('button')) {
        other.setAttribute('aria-pressed', String(other === choice));
      }
      select();
    }));
    choice.setAttribute('aria-pressed', 'false');
    group.append(choice);
  }

  function chooseStart(index) {
    if (openingIndex === index) return;
    openingIndex = index;
    ending = null;
    const opening = item.starts[index];
    draft.textContent = opening.text + ' …';
    preview.hidden = false;
    ask.disabled = true;
    endingGroup.replaceChildren(node('legend', 'Finish your question'));
    // Both openings can ask for the right fact. Each takes a different English word order.
    const endings = [
      { text:opening.target, outcome:'target' },
      { text:item.starts[1 - index].target, outcome:'order' },
      { text:opening.other, outcome:'other' }
    ];
    for (const option of shuffle(endings)) {
      chooseButton(option.text, endingGroup, () => {
        ending = option;
        draft.textContent = opening.text + ' ' + ending.text;
        ask.disabled = false;
      });
    }
    endingGroup.hidden = false;
  }

  const ask = button('Ask the guest', () => {
    if (submitted || !ending) return;
    submitted = true;
    const opening = item.starts[openingIndex];
    composer.hidden = true;
    const result = node('div', '', 'follow-result');
    result.append(node('span', 'Your question', 'follow-label'), english(node('p', opening.text + ' ' + ending.text)));
    if (ending.outcome === 'order') {
      const answer = node('details', '', 'follow-answer');
      answer.append(node('summary', 'Read the guest’s answer to the model question'), english(node('blockquote', item.answer)));
      result.append(answer);
    } else {
      const reply = english(node('blockquote', ending.outcome === 'target' ? item.answer : item.otherAnswer));
      reply.id = 'follow-guest-reply';
      result.append(node('span', 'The guest replies', 'follow-label'), reply);
    }
    game.append(result);
    complete({
      correct:ending.outcome === 'target',
      model:opening.text + ' ' + opening.target,
      tip:ending.outcome === 'other' ? item.otherTip : opening.tip,
      contextId:ending.outcome === 'order' ? undefined : 'follow-guest-reply'
    });
  }, 'game-primary follow-ask');
  ask.disabled = true;
  item.starts.forEach((opening, index) => chooseButton(opening.text, openingGroup, () => chooseStart(index)));
  composer.append(openingGroup, endingGroup, preview, ask);
  game.append(header, source, task, composer);
  panel.append(game);
  if (moveFocus) headline.focus();
}
