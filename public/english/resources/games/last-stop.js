export const items = [
  {
    id: "brighton-platform", context: "Brighton",
    prompt: "Which platform should you go to?",
    transcript: "Platform change for the ten twenty to Brighton. This train will now leave from platform four. Platform two is for the later train to York.",
    choices: ["Go to platform four.", "Stay on platform two.", "Go to platform ten."],
    answer: "Go to platform four.",
    tip: "“Will now leave from” introduces the new platform. Four is for Brighton. Two is for York."
  },
  {
    id: "local-stop", context: "Elm Park",
    prompt: "Which train will take you to Elm Park?",
    transcript: "The express train on platform one runs straight to Westford. It does not stop at Elm Park. For Elm Park, please take the local train on platform three.",
    choices: ["Take the local train on platform three.", "Take the express on platform one.", "Take the express and get off at Elm Park."],
    answer: "Take the local train on platform three.",
    tip: "A local train stops at smaller stations. Here the express goes straight to Westford."
  },
  {
    id: "replacement-bus", context: "Seaton",
    prompt: "Where do you catch the bus to Seaton?",
    transcript: "Buses are replacing trains to Seaton this evening. The town bus leaves from the front entrance as usual. For the rail replacement bus, please use the side entrance on Mill Road.",
    choices: ["At the side entrance on Mill Road.", "At the front entrance with the town bus.", "On the usual train platform."],
    answer: "At the side entrance on Mill Road.",
    tip: "A “rail replacement bus” takes the place of a train. The Mill Road instruction applies to that bus."
  },
  {
    id: "changed-time", context: "Leeds",
    prompt: "What time is your train due to leave now?",
    transcript: "The twelve fifteen service to Leeds is delayed. We now expect it to leave at twelve fifty. To confirm, the new departure time is ten minutes to one.",
    choices: ["At 12:50.", "At 12:15.", "At 1:10."],
    answer: "At 12:50.",
    tip: "“Ten minutes to one” means 12:50. Listen for the revised time after “we now expect”."
  },
  {
    id: "short-platform", context: "Brook Lane",
    prompt: "Where should you sit to get off at Brook Lane?",
    transcript: "A reminder for passengers leaving the train at Brook Lane. The platform there is short. Only the doors in the front two coaches will open. Please move forward before we arrive.",
    choices: ["In one of the front two coaches.", "In one of the rear two coaches.", "In any coach with an empty seat."],
    answer: "In one of the front two coaches.",
    tip: "A “coach” is a train carriage. Only the front two will have doors on the platform."
  },
  {
    id: "change-at", context: "Alder Bay",
    prompt: "Where do you change trains for Alder Bay?",
    transcript: "This train is for Hartley. If you are going to Alder Bay, change at Oak Junction. Stay on the train at West Hill. Oak Junction is the stop after West Hill.",
    choices: ["Get off at Oak Junction and change there.", "Change at West Hill.", "Stay on this train all the way to Hartley."],
    answer: "Get off at Oak Junction and change there.",
    tip: "“Change at” means leave one train and take another there. Oak Junction comes after West Hill."
  },
  {
    id: "ticket-valid", context: "Windsor",
    prompt: "Your 4 o’clock train is cancelled. What can you do with your ticket?",
    transcript: "The four o’clock train to Windsor has been cancelled. Tickets for this service will be accepted on the four thirty train to Windsor. There is no need to buy another ticket.",
    choices: ["Use the same ticket on the 4:30 train.", "Buy a second ticket for the 4:30 train.", "Use the same ticket on any train tomorrow."],
    answer: "Use the same ticket on the 4:30 train.",
    tip: "“Tickets will be accepted” means your ticket is valid. The announcement names the 4:30 train specifically."
  },
  {
    id: "bike-space", context: "Riverside",
    prompt: "You’re travelling with a bicycle. Where should you board?",
    transcript: "The Riverside train is arriving. For passengers with bicycles, the cycle space is at the rear of the train today. The large luggage area is at the front.",
    choices: ["At the rear, by the cycle space.", "At the front, by the luggage area.", "In the middle of the train."],
    answer: "At the rear, by the cycle space.",
    tip: "“At the rear” means at the back. The space at the front is for luggage."
  },
  {
    id: "step-free", context: "Oxford",
    prompt: "You need a route without stairs. Which way do you go?",
    transcript: "The lift by the ticket office is out of service. For step-free access to the Oxford platform, use the lift near the café. The stairs beside the ticket office remain open.",
    choices: ["Use the lift near the café.", "Use the lift by the ticket office.", "Use the stairs by the ticket office."],
    answer: "Use the lift near the café.",
    tip: "“Out of service” means the ticket-office lift is not working. The café lift offers the step-free route."
  },
  {
    id: "set-down", context: "Eastport",
    prompt: "Which service can you board for Eastport?",
    transcript: "The Eastport train arriving now is stopping here to set passengers down only. Please stand back. Passengers joining a train for Eastport should take the next service, in ten minutes.",
    choices: ["Board the next service in ten minutes.", "Board the train that is arriving now.", "Wait ten minutes, then board the train already here."],
    answer: "Board the next service in ten minutes.",
    tip: "“Set passengers down only” means people can get off. To get on, wait for the next service."
  },
  {
    id: "part-train", context: "North Quay",
    prompt: "Which part of the train goes to North Quay?",
    transcript: "This train divides at Hillford. The front half continues to Stonefield. The back half goes to North Quay. Please check that you are in the correct half of the train.",
    choices: ["Travel in the back half.", "Travel in the front half.", "Travel in either half after Hillford."],
    answer: "Travel in the back half.",
    tip: "When a train “divides”, its two parts go different ways. Only the back half goes to North Quay."
  },
  {
    id: "last-connection", context: "Rose Hill",
    prompt: "Your train arrives at 8:20. Which bus can you still catch?",
    transcript: "For passengers connecting to Rose Hill, the eight ten bus has already left. The last bus leaves the station at half past eight. It waits outside the main exit.",
    choices: ["The 8:30 bus outside the main exit.", "The 8:10 bus outside the main exit.", "The 8:20 bus at the side exit."],
    answer: "The 8:30 bus outside the main exit.",
    tip: "“Half past eight” is 8:30. “Has already left” tells you the earlier bus is gone."
  }
];

export function render(item, api) {
  const { panel, node, english, button, shuffle, complete, moveFocus } = api;
  const station = node('div', '', 'last-station');

  const view = node('div', '', 'last-view');
  const scene = node('img', '', 'last-photo');
  scene.alt = '';
  scene.src = './scenes/last-stop.webp';
  const sign = node('div', '', 'last-sign');
  sign.append(node('span', 'Your destination', 'last-caption'), english(node('strong', item.context)));
  view.append(scene, sign);

  const task = english(node('h2', item.prompt, 'game-prompt last-prompt'));
  task.tabIndex = -1;
  const receiver = node('div', '', 'last-receiver');
  const heading = node('div', 'Station announcement', 'last-audio-label');
  const player = document.createElement('audio');
  player.controls = true;
  player.preload = 'metadata';
  player.lang = 'en';
  player.setAttribute('aria-label', 'Station announcement');

  const options = node('div', '', 'last-tools');
  const speed = node('label', '', 'last-speed');
  const slow = document.createElement('input');
  slow.type = 'checkbox';
  slow.addEventListener('change', () => {
    player.playbackRate = slow.checked ? 0.8 : 1;
  });
  speed.append(slow, node('span', 'Play more slowly'));
  const transcript = node('details', '', 'last-transcript');
  transcript.append(node('summary', 'Read the announcement'), english(node('p', item.transcript)));
  const error = node('p', 'Audio is unavailable. You can read the announcement below.', 'last-error');
  error.hidden = true;
  error.setAttribute('role', 'status');
  player.addEventListener('error', () => {
    player.hidden = true;
    speed.hidden = true;
    error.hidden = false;
    transcript.open = true;
  }, { once:true });
  player.src = './audio/last-stop/' + item.id + '.mp3';
  options.append(speed, transcript);
  receiver.append(heading, player, error, options);

  const choices = node('div', '', 'last-choices game-choices');
  let answered = false;
  for (const text of shuffle(item.choices)) {
    const option = english(button(text, () => {
      if (answered) return;
      answered = true;
      player.pause();
      for (const answer of choices.children) {
        answer.disabled = true;
        if (answer.textContent === item.answer) answer.classList.add('is-answer');
      }
      if (text !== item.answer) option.classList.add('is-missed');
      complete({ correct: text === item.answer, model: item.answer, tip: item.tip });
    }));
    choices.append(option);
  }
  station.append(view, task, receiver, choices);
  panel.append(station);

  // A learner may replay the clip during feedback. Stop it when the round moves on.
  const observer = new MutationObserver(() => {
    if (!station.isConnected) {
      player.pause();
      observer.disconnect();
    }
  });
  observer.observe(panel, {childList:true});
  if (moveFocus) task.focus();
}
