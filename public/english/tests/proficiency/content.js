// Original practice material. The level tags describe intended task demands.
// See the CEFR Companion Volume (2020), sections 3.1.1, 3.2.1.2 and 3.3.1.2.
const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

function item(prompt, options, correct, explanation) {
  return { prompt, options, correct, explanation };
}

function group(id, level, title, stimulus, items, audio) {
  return {
    title, level,
    ...(audio ? { audio, transcript: stimulus } : { passage: stimulus }),
    questions: items.map((question, index) => ({ ...question, id: id + '-' + (index + 1), level }))
  };
}

const miniReading = [
  group('mini-r1', 'A1', 'A note for Leo',
    'Leo, your lunch is in the blue bag. Your water bottle is on the table. Take the small bus to school today. I will meet you at the school door at four. Mum', [
      item('Where is Leo’s lunch?', ['On the bus', 'In a bag', 'On the table', 'At school'], 1, 'The lunch is in the blue bag. The bottle is on the table.'),
      item('How will Leo go to school?', ['By car', 'On foot', 'By train', 'By bus'], 3, 'Leo’s mum tells him to take the small bus.'),
      item('When will Leo see his mum?', ['At four', 'At lunch', 'At ten', 'Before school'], 0, 'She will meet him at the school door at four.')
    ]),
  group('mini-r2', 'A2', 'A notice by the pool',
    'The small pool is closed on Friday morning. Children’s lessons will be in the big pool that day. Please come ten minutes before your lesson so we can put you in a group. If you usually buy a ticket on the day, you can still do that. Children who already have a ticket should bring it with them.', [
      item('Where are Friday morning’s children’s lessons?', ['At a different sports centre', 'In the small pool', 'In the big pool', 'Outside the centre'], 2, 'The small pool is closed, and the lessons move to the big pool.'),
      item('Why should children come early?', ['To buy swimming clothes', 'To find their group', 'To clean the pool', 'To meet their parents'], 1, 'The staff need time to put the children in groups.'),
      item('What can a child do without a ticket?', ['Come on another day', 'Swim without paying', 'Use a friend’s ticket', 'Buy one that day'], 3, 'The notice says visitors can still buy a ticket on the day.')
    ]),
  group('mini-r3', 'B1', 'Sam writes to his walking group',
    'I tried our new hill walk on Sunday. The view from the old tower was lovely, just as the map promised. Getting there took longer than I expected because the sign after the wooden bridge had fallen down. I suggest we meet at nine instead of ten. That gives us time to stop for lunch even if someone needs a rest. I’ll take a photo of the turning when I go back on Thursday and send it to everyone. Sam', [
      item('What made Sam’s walk take longer?', ['The tower was closed', 'A sign was missing from its place', 'The bridge was under water', 'His group needed lunch'], 1, 'A fallen sign made the correct way less obvious.'),
      item('Why does he suggest leaving at nine?', ['To reach the bridge before it shuts', 'To meet another walking group', 'To leave time for breaks', 'To see the sunrise from the tower'], 2, 'Sam wants the group to have time for lunch and a possible rest.'),
      item('How will Thursday’s visit help the group?', ['They will recognise where to turn', 'They will have a new printed map', 'They can leave their bags at the tower', 'They will know where to buy lunch'], 0, 'Sam plans to send a photograph of the turning where the sign fell.')
    ]),
  group('mini-r4', 'B2', 'A café owner’s letter',
    'People point to the empty bicycle stands outside my café as proof that our street has no need for a cycle lane. Oddly enough, that was my view until we closed the street to cars for a weekend market. Customers arrived on bicycles and tied them to anything they could find. I would hesitate to treat a market day as a picture of an ordinary Tuesday. But neither does an empty stand on a street that feels unsafe tell us how people would travel if it felt safer. A temporary lane on working days would give both sides a fairer comparison.', [
      item('How has the owner’s position changed?', ['She now thinks a permanent lane is essential', 'She has stopped supporting the weekend market', 'She doubts what empty stands can prove', 'She thinks weekdays are less useful for research'], 2, 'She questions the inference drawn from the stands and proposes a weekday trial.'),
      item('What limits the evidence from the weekend?', ['The stands had been removed', 'The market may attract different journeys', 'People did not visit the café', 'The street still felt unsafe'], 1, 'An unusual event may not represent travel on an ordinary working day.'),
      item('Which comparison would best test her point?', ['Two markets with different cafés', 'The cost of a stand and a bicycle', 'Tuesday traffic and Sunday deliveries', 'Similar weekdays with and without a lane'], 3, 'A temporary lane changes the condition at issue while keeping the type of day similar.')
    ])
];

const extendedReading = [
  group('long-r1', 'A1', 'A class card',
    'Art Club, Room 6. Tuesday, 3 to 4. Bring a pencil. Paper is on the big table. This week we draw fruit. Parents can wait in the café downstairs.', [
      item('Which day is Art Club?', ['Thursday', 'Saturday', 'Tuesday', 'Monday'], 2, 'The card gives Tuesday as the day.'),
      item('What should learners bring?', ['A bag of fruit', 'A pencil', 'Some paper', 'A cup'], 1, 'The card asks for a pencil. Paper is provided.'),
      item('Where can parents wait?', ['In Room 6', 'At the big table', 'In the garden', 'In the café'], 3, 'The café downstairs is the waiting place for parents.')
    ]),
  group('long-r2', 'A2', 'Collecting a parcel',
    'Hi Lila, a box came for you today. I took it because you were out. I’ll be at home until six. After six I’m going to my sister’s house for dinner. If you come later, ring the bell at flat 2. My friend Noor lives there, and I’ll leave the box with her. There’s no need to phone me first. The shop put my flat number on the box, so please tell them your number next time! Max, flat 3', [
      item('Why does Max have the box?', ['Lila was not at home', 'He ordered the same thing', 'The shop is closed', 'Noor asked him to keep it'], 0, 'Max accepted the delivery while Lila was out.'),
      item('Lila comes at seven. Which bell should she ring?', ['The shop bell', 'Flat 3', 'Flat 2', 'Max’s sister’s bell'], 2, 'After six, Max will have left the box with Noor in flat 2.'),
      item('What does Max ask Lila to do for the next delivery?', ['Collect it before dinner', 'Phone Noor first', 'Use a different shop', 'Give the shop her flat number'], 3, 'The shop used Max’s number, so he wants Lila to give it her own.')
    ]),
  group('long-r3', 'B1', 'A bookshop changes its window',
    'When I joined our local bookshop, each worker took a turn choosing books for the window. I used to put out the books I had enjoyed most. One afternoon, a customer said that the covers looked lovely but she couldn’t tell why she might want to read any of them. That gave me an idea. I asked each worker to write a short note about one book, as if they were talking to a friend.\n\nAt first nobody wanted to sign their note. They were worried it might sound silly to strangers. So we tried it for one week using just our first names. By Friday, customers were asking for the other books that “Ben” or “Rita” had liked. Now we change only half the notes each week. That way a customer can bring a friend back to see a book they remember.', [
      item('What started the change?', ['The covers needed replacing', 'A customer wanted help choosing', 'Workers had forgotten their turn', 'The shop had too few books'], 1, 'A customer admired the covers but wanted a reason to choose a book.'),
      item('What worried the workers?', ['The notes might take too long', 'Customers might not like the books', 'Strangers might judge their words', 'Their names might be difficult to spell'], 2, 'They thought their own short comments might sound silly to people they did not know.'),
      item('Why do some notes stay for another week?', ['People can show a friend an earlier choice', 'Only Ben and Rita can write the notes', 'The shop gets new books twice a month', 'The workers need time to learn new names'], 0, 'A returning customer can still point out a book they saw before.')
    ]),
  group('long-r4', 'B2', 'Two ways to count a successful class',
    'After a college moved its evening cookery course online, the proportion of enrolled students who finished rose from half to three quarters. The director took this as evidence that online teaching helped beginners stay the course. Her colleague agreed that the figure was encouraging but asked who had signed up. The online course required a kitchen of one’s own and the money to buy ingredients before the first lesson. The old course had supplied both. Some people most likely to struggle may therefore never have enrolled.\n\nThe director suggested asking the graduates how easy they had found the new format. Her colleague would rather also interview people who had asked about the course and then decided against it. He would keep the online option, which clearly suited some learners, and offer a few shared kitchens for a second trial. Only after that, he argued, would it be sensible to decide which costs the college could pass on to its students.', [
      item('What do the colleagues agree on?', ['Online lessons are easier for all beginners', 'Shared kitchens have become unnecessary', 'Most applicants already own equipment', 'The rise in completion is worth examining'], 3, 'Both see the rise as encouraging. Its cause is disputed.'),
      item('Why might interviewing graduates alone be misleading?', ['They cannot remember the old course', 'It would leave out people put off before enrolment', 'They did not pay for the ingredients', 'It would count the same person twice'], 1, 'Graduates cannot represent people excluded by the new entry costs.'),
      item('What is the point of offering shared kitchens?', ['To test the online model with an entry barrier reduced', 'To show that fewer teachers are needed', 'To return every class to the original building', 'To compare two groups of professional cooks'], 0, 'Keeping online teaching while offering kitchens helps explore the effect of access.')
    ]),
  group('long-r5', 'C1', 'What the timetable promises',
    'The railway’s new timetable is, by one measure, the most honest it has published. A journey once advertised as taking fifty minutes is now allotted sixty, and a greater share of trains can consequently be described as punctual. Critics have called this an accountant’s trick. Their objection would carry more weight if passengers made their connections using the old timetable’s good intentions. A cautious promise can, in practice, be a valuable improvement.\n\nYet honesty about the service we have is easily mistaken for ambition about the one we might have. Once an extra ten minutes is built into every journey, delays that used to demand an explanation cease to appear in the figures. The public has gained a more dependable guide to tomorrow morning, while the board has lost a reason to ask what became of yesterday’s ten minutes. These outcomes can coexist.\n\nThe answer is hardly to publish two competing timetables at every station. Keep the realistic times where passengers make decisions. Alongside the board’s punctuality announcement, however, publish comparable journey lengths over several years. Otherwise the most misleading statement the railway makes may be a perfectly accurate percentage.', [
      item('Why does the writer qualify the critics’ objection?', ['It confuses slow trains with missed trains', 'The old timetable was never available to passengers', 'A realistic schedule helps people plan connections', 'Passengers asked for fewer services'], 2, 'The writer defends an attainable promise because people plan around it.'),
      item('What might the board lose under the new timetable?', ['Pressure to investigate persistent slowness', 'Legal authority to announce changes', 'The ability to measure arrivals', 'A way to count connecting passengers'], 0, 'Delays disappear from the punctuality figures once extra time becomes standard.'),
      item('How does the final sentence work in the argument?', ['It retracts the defence of realistic timetables', 'It accuses the board of inventing figures', 'It recommends a second timetable at stations', 'It separates numerical accuracy from the impression it creates'], 3, 'The percentage can be correct while concealing how journeys have lengthened.')
    ]),
  group('long-r6', 'C2', 'The deed to the orchard',
    'My aunt referred to the field behind her house as “the orchard”, with that small pause people reserve for a titled guest who has arrived in gardening clothes. There were two trees. On the old plan there were indeed rows of dots, and beneath them, in a hand more confident than the soil had ever been, the proper name. I had meant to spare her the embarrassment of my noticing the discrepancy. It has taken the better part of my life to discover that the embarrassment was all mine.\n\nAt breakfast she would send me out “to see what the orchard has decided”. Its decisions seldom rose above a handful of sour fruit. Yet I went, as did neighbours with ladders and children with the little cloth bags she kept mending. After she died, the auctioneer proposed “a generous building plot”, an expression whose accuracy nobody could dispute without producing an inconvenient definition of generosity. A family bought it. They built nothing and planted six trees. I was tempted, on hearing this, to award my aunt a victory.\n\nThat would be to lend the auctioneer my pencil. Six trees make a better entry on an inventory than two; they do not explain why a woman at the gate still asks me, each September, whether the orchard wants her ladder. If I have learnt to call the place by its name without smiling, it is because I have begun to hear who is being addressed.', [
      item('What is the narrator correcting in the final sentence of the first paragraph?', ['A childhood suspicion that the plan was forged', 'An assumption that the aunt needed shielding from ridicule', 'A belief that visitors had mistaken the trees for something else', 'A failure to notice how many trees had survived'], 1, 'The narrator initially treats the grand name as the aunt’s social mistake and later recognises the narrowness of that judgement.'),
      item('Why would declaring the aunt victorious “lend the auctioneer my pencil”?', ['It would let him claim credit for the planting', 'It would excuse a deliberately false description', 'It would use a measurable asset to decide what the place was worth', 'It would turn an informal invitation into a legal obligation'], 2, 'Treating six trees as vindication repeats the auctioneer’s way of valuing the land through an inventory.'),
      item('What does the neighbour’s question about her ladder chiefly preserve?', ['A custom through which the neighbours invite and recognise one another', 'An agreement about who is responsible for maintaining the land', 'A private joke whose meaning depends on the new trees failing', 'The narrator’s wish to restore the boundary on the old plan'], 0, 'The echoed personification keeps a relationship alive. The significance of “orchard” lies partly in the people who answer.')
    ])
];

const extendedListening = [
  group('long-l1', 'A1', 'A message from the bus office',
    'Hello, this is Ana from the bus office. Your blue bag is here. Come to the office on King Street. It is next to the bank. We close at five today. Please bring your bus ticket when you come.', [
      item('What is at the office?', ['A coat', 'A book', 'A bottle', 'A bag'], 3, 'Ana says that your blue bag is at the office.'),
      item('What is next to the office?', ['A bank', 'A school', 'A shop', 'A hotel'], 0, 'The office on King Street is next to the bank.'),
      item('What should you take with you?', ['A key', 'A pen', 'Your bus ticket', 'Your phone'], 2, 'Ana asks you to bring your bus ticket.')
    ], 'audio/a1.mp3'),
  group('long-l2', 'A2', 'Arranging a picnic',
    'Jo: Hi, Eli. Are we meeting at the school for the picnic tomorrow?\n\nEli: We can’t use the school garden this week. Meet me at the park gate, near the bridge.\n\nJo: At ten, like last time?\n\nEli: The gate will still be locked. Let’s make it half past ten. I’ve got drinks for everyone. Could you bring some cups?\n\nJo: Of course. See you there.', [
      item('Where will they meet?', ['In the school garden', 'At the park gate', 'On the bridge', 'Outside Eli’s house'], 1, 'Eli gives the new meeting place as the park gate near the bridge.'),
      item('When will they meet?', ['At 9:30', 'At 10:00', 'At 10:15', 'At 10:30'], 3, 'Eli changes the time to half past ten because the gate is locked earlier.'),
      item('What will Jo bring?', ['Cups', 'Drinks', 'A key', 'Food'], 0, 'Eli already has drinks and asks Jo to bring cups.')
    ], 'audio/a2.mp3'),
  group('long-l3', 'B1', 'Helping at a repair café',
    'Thanks for offering to help at our repair café on Saturday. Until now we have asked people to bring in their broken lamps and clocks whenever they like. Last month everybody came at the start, and some people went home before we could even look at their things. This time I’ve given people different arrival times. Please check their names and show them where to wait. You don’t need to know how to fix anything; the repair team will do that. If someone turns up without a booking, don’t send them away at once. Take their phone number. If a space opens up before lunch, we’ll give them a call.', [
      item('Why has the organiser changed the arrival times?', ['Customers brought the wrong things', 'The café is closing earlier', 'Too many people arrived together', 'Nobody could repair the lamps'], 2, 'A rush at the start meant that some people left before receiving help.'),
      item('What job will the volunteer do?', ['Decide which items can be fixed', 'Welcome people and direct them', 'Show people how to repair clocks', 'Choose the team’s lunch break'], 1, 'The volunteer will check names and show people where to wait.'),
      item('Someone arrives without a booking. What should the volunteer do first?', ['Send them to another café', 'Give them the next repair slot', 'Ask them to wait until after lunch', 'Write down a contact number'], 3, 'The organiser will call if a space opens up, so the volunteer needs the number.')
    ], 'audio/b1.mp3'),
  group('long-l4', 'B2', 'A discussion about evening classes',
    'Mira: Everyone wants evening swimming lessons, apparently. When our six o’clock class filled in a day, I put a second one on the timetable. That one barely filled at all.\n\nBen: Wasn’t the first one offered to people already on the waiting list?\n\nMira: Yes. The second was on the website for anyone to find. I thought having more people to choose from would make it easier.\n\nBen: Only if they knew it was there. Before we cut it, why don’t we announce both times in the same places and leave registration open for a fortnight?\n\nMira: Provided we keep the price and the teacher the same. Otherwise we still won’t know whether time is what matters.\n\nBen: Fine. And if the later class is still half empty, we can use its pool slot for something else.', [
      item('What surprises Mira?', ['The contrast in demand for two evening classes', 'The number of people on the original list', 'How long the first teacher stayed', 'How quickly the pool removed the later class'], 0, 'A first class filled immediately, yet a second attracted very few learners.'),
      item('What does Ben question about Mira’s reasoning?', ['Whether evening places should cost more', 'Whether a class can run for just a fortnight', 'Whether a larger audience actually saw the offer', 'Whether the waiting list contained beginners'], 2, 'A notice being open to everyone does not mean that people knew about it.'),
      item('What do they agree should happen before releasing the pool slot?', ['Registration should be limited to existing students', 'The two times should be offered under similar conditions', 'A new teacher should try the less popular class', 'Both classes should run at the earlier time'], 1, 'Ben proposes comparable publicity, and Mira wants the fees and teacher held constant.')
    ], 'audio/b2.mp3'),
  group('long-l5', 'C1', 'An interview about a theatre hall',
    'When our theatre reopened, a reviewer said we had at last restored the sound the architect intended. A flattering sentence, and one I was asked to put in the programme. I held back. There are drawings of the hall, certainly, but rather fewer drawings of an audience in wet coats. A room full of people absorbs sound differently from an empty one, and nineteenth-century concertgoers weren’t sitting on these upholstered seats. That doesn’t make our work guesswork. We measured how long a note lingered from different rows, and players told us when they could hear each other without straining. What we arrived at was a choice informed by that evidence. Calling it a recovery of the original would make the choice disappear. I’d actually rather take responsibility for how the hall sounds today than borrow the architect’s signature for it.', [
      item('What work does the comment about wet coats do?', ['It suggests the audience misunderstood the design', 'It identifies the principal mistake in the restoration', 'It casts doubt on the accuracy of the architect’s drawings', 'It illustrates an aspect of the original sound that plans cannot settle'], 3, 'The audience affected the sound, and building plans cannot reproduce those conditions.'),
      item('Why mention what the players reported?', ['To put performers’ preferences above all measurements', 'To show that evidence informed an unavoidable choice', 'To establish that the old hall had the same acoustics', 'To explain why some seats had to be removed'], 1, 'The players’ observations and the measurements informed the team’s practical judgement.'),
      item('What troubles the speaker most about quoting the review?', ['It would imply the architect disliked change', 'It would shift public attention to the seats', 'It would pass off the team’s judgement as historical certainty', 'It would make the changes sound less successful than they were'], 2, 'The speaker wants responsibility for a present-day decision to remain visible.')
    ], 'audio/c1.mp3'),
  group('long-l6', 'C2', 'A review of a town dictionary',
    'Presenter: In your review of the town’s new dictionary, you called the missing word for a loaned umbrella its most useful entry. A generous verdict on a blank space, surely?\n\nGuest: Generous to the editors, perhaps. The word was everywhere in the letters they collected, but nobody could agree whether the lender expected the umbrella back or had quietly given up on it. Printing a neat definition would have settled, on paper, a question the speakers had sensibly left open.\n\nPresenter: So uncertainty earns a word a place outside the book.\n\nGuest: If that were my rule, there’d be precious little book left. The editors kept plenty of disputed words. For this one, they printed the letters at the back and invited readers to argue with them. It’s the decision to show their working that I admired; the empty space by itself would tell us precisely nothing.\n\nPresenter: The next edition might resolve it. A success, then?\n\nGuest: For someone who wants to know what to do with a wet umbrella, certainly. As a record of the town, it might still be poorer if it gave us the verdict and quietly mislaid the disagreement. I’d happily take a definition, provided the argument got to come indoors as well.', [
      item('What does the guest mean by calling the missing word useful?', ['Its sound was too local for outsiders to recognise', 'The absence taught editors to leave controversial words out', 'Readers could see the evidence behind an editorial hesitation', 'The word’s meaning became obvious once the letters were dated'], 2, 'The letters make the unresolved decision visible. Merely omitting the word would communicate very little.'),
      item('How does the presenter’s remark about “a place outside the book” shift the guest’s point?', ['It turns a judgement about one case into a general rule', 'It presents agreement as the main purpose of a dictionary', 'It dismisses the practical value of a clear definition', 'It credits the town with a decision made by the editors'], 0, 'The guest immediately rejects that rule, pointing out that many disputed words were included.'),
      item('Which next edition would best satisfy the guest’s final condition?', ['One that replaced the letters as soon as a definition could be agreed', 'One that offered a definition while keeping the competing uses in view', 'One that kept the blank entry even after the competing uses disappeared', 'One that settled who owned the umbrella by asking its original lender'], 1, 'The guest welcomes a usable definition if the history of disagreement remains accessible.')
    ], 'audio/c2.mp3')
];

const miniWriting = {
  id: 'writing', title: 'Writing', minutes: 7, ceiling: 'B1',
  guidance: 'One short everyday message can show how you communicate a change of plan. This sample can support a writing estimate up to B1. For a wider range of writing, try the longer test.',
  tasks: [{
    id: 'mini-message', title: 'A change of plan',
    prompt: 'You arranged to meet your friend Kim at the library on Saturday. You now have to help someone that afternoon. Write a message to Kim. Say what has changed, suggest another time and place, and explain why your new plan would work.',
    guide: 'Write as much as you can in seven minutes. About 40–80 words is a useful guide. A few simple sentences are welcome.'
  }]
};

const extendedWriting = {
  id: 'writing', title: 'Writing', minutes: 24, ceiling: 'C1',
  guidance: 'A reader can compare your everyday message and your recommendation for evidence of organisation, precision and register. The writing estimate can reach C1 on this form. A C2 judgement needs more varied and sustained writing.',
  tasks: [{
    id: 'long-message', title: 'Help a visitor find you',
    prompt: 'A visitor is coming to meet your group for the first time. The front door of the community hall will be locked when they arrive. Write them a friendly message. Give a meeting time, describe how to find another entrance and tell them what to do if they arrive late. You can invent the details.',
    guide: 'Spend about 6 minutes. Around 40–70 words is a guide.'
  }, {
    id: 'long-proposal', title: 'Recommend a use for a shared room',
    prompt: 'A residents’ committee can use a spare room on two evenings a week. A resident writes, “Our flats are noisy. Anyone studying for an exam needs somewhere quiet.” A volunteer writes, “New neighbours keep asking where they can meet people. I can run a conversation club on one evening, but I cannot promise to come every week.”\n\nWrite a recommendation to the committee. Explain what you would do, use both comments as evidence, consider a drawback and suggest how the committee could tell whether the arrangement was working. Explain any assumptions you make.',
    guide: 'Spend about 18 minutes. Aim for about 140–210 words if you can. The reader will consider how effectively you make your case. Length alone earns no level.'
  }]
};

export const tests = {
  '15': {
    minutes: 15,
    sections: [
      { id: 'reading', title: 'Reading', minutes: 8, groups: miniReading },
      miniWriting
    ]
  },
  '60': {
    minutes: 60,
    sections: [
      { id: 'reading', title: 'Reading', minutes: 20, groups: extendedReading },
      { id: 'listening', title: 'Listening', minutes: 16, groups: extendedListening },
      extendedWriting
    ]
  }
};

// Descriptor-informed best-fit guidance, phrased specifically for these tasks.
export const writingRubric = [
  { level: 'A1', descriptor: 'A reader can pick out basic personal details, a time or a place from familiar words and short sentences.' },
  { level: 'A2', descriptor: 'The reader can act on a short everyday message. Simple sentences give a plan and a reason, with basic linking words.' },
  { level: 'B1', descriptor: 'The response connects the problem, the proposed action and the reason in an order the reader can follow. Familiar language usually carries the intended meaning.' },
  { level: 'B2', descriptor: 'The recommendation develops a position with relevant details, weighs the two needs and uses paragraphs and register suited to the committee. The writer can qualify a point clearly.' },
  { level: 'C1', descriptor: 'The writer integrates both perspectives into a coherent argument, works through a significant objection and reaches a reasoned conclusion. Vocabulary, structure and tone distinguish the personal message from the committee recommendation.' },
  { level: 'C2', descriptor: 'Across an extended portfolio, the writer can shape demanding material with consistent precision, control implications and vary style for different readers. These two tests do not provide sufficient writing evidence for a C2 rating.' }
];

export const rubricCriteria = [
  { title: 'Purpose and reader', guide: 'Could the recipient act on the message or recommendation? Identify a detail in the response that helped or hindered the reader.' },
  { title: 'Organisation', guide: 'Look at how the writer links events, reasons and conclusions. Consider whether a reader can follow the sequence without supplying missing steps.' },
  { title: 'Range and control', guide: 'Consider the precision and variety of words and sentence patterns in context. Weigh how much any errors affect meaning.' },
  { title: 'Tone and evidence', guide: 'Consider who is being addressed. For the extended task, look for use of both comments, an acknowledged drawback and a practical way to judge the proposal.' }
];

export const scoringNote = 'Each reading or listening band has three questions. Two correct A1 answers support an initial A1 estimate. Higher estimates require at least two correct at every band from A1 up to that level and at least 70% correct across those bands together. The C1–C2 range also requires all three C2 answers correct. Unanswered questions count towards the total. These practice thresholds have not been calibrated against a standardised examination.';

function selectedIndex(answers, question) {
  const value = answers?.[question.id];
  if (typeof value !== 'number' && (typeof value !== 'string' || !/^\d+$/.test(value))) return null;
  const index = Number(value);
  return Number.isInteger(index) && index >= 0 && index < question.options.length ? index : null;
}

export function scoreSkill(questions, answers = {}) {
  const bands = levels.map(level => ({ level, total: 0, answered: 0, correct: 0 }));
  const byLevel = new Map(bands.map(band => [band.level, band]));
  for (const question of questions) {
    const band = byLevel.get(question.level);
    if (!band) throw new Error('Unknown assessment band: ' + question.level);
    band.total++;
    const selected = selectedIndex(answers, question);
    if (selected !== null) {
      band.answered++;
      if (selected === question.correct) band.correct++;
    }
  }
  const sampled = bands.filter(band => band.total);
  let level = null, cumulativeCorrect = 0, cumulativeTotal = 0;
  for (const band of bands) {
    if (!band.total || band.correct < 2 || (band.level === 'C2' && band.correct < 3)) break;
    cumulativeCorrect += band.correct;
    cumulativeTotal += band.total;
    if (band.level === 'A1' || cumulativeCorrect / cumulativeTotal >= .7) {
      level = band.level === 'C2' ? 'C1–C2' : band.level;
    }
  }
  return {
    level, label: level || 'Insufficient evidence', upper: sampled.at(-1)?.level ?? null,
    total: questions.length,
    correct: sampled.reduce((sum, band) => sum + band.correct, 0),
    answered: sampled.reduce((sum, band) => sum + band.answered, 0),
    bands: sampled
  };
}
