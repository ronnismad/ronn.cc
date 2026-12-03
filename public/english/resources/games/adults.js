export const messageDesk = [
  {
    id: "meeting-time",
    channel: "chat",
    sender: "Maya",
    situation: "You’re busy at noon. Offer to meet at two instead.",
    incoming: "Can we meet at noon to go over the budget?",
    choices: [
      {
        text: "Could we finish by two instead?",
        feedback: "“Finish by two” sets an end time. Maya still needs to know when you can start."
      },
      {
        text: "Could we start at two instead?",
        feedback: "“At two” gives a start time. “Instead” makes it clear you’re suggesting a change."
      },
      {
        text: "Could we keep it at noon for now?",
        feedback: "“Keep it at noon” leaves the original time in place."
      }
    ],
    answer: "Could we start at two instead?",
    followUp: "Two works. I’ll change the calendar invite."
  },
  {
    id: "address-again",
    channel: "chat",
    sender: "Jon",
    situation: "You remember the time of dinner, but you’ve lost the address.",
    incoming: "See you at seven! I sent you the address last week.",
    choices: [
      {
        text: "Seven works. Shall I send you my address?",
        feedback: "“Shall I send you …?” offers to give Jon your address. He has the one you need."
      },
      {
        text: "I’ve got the address. Was it seven or eight?",
        feedback: "This checks the time, which you already know."
      },
      {
        text: "See you at seven! Could you send the address again?",
        feedback: "“Could you send … again?” is a friendly way to ask for something a second time."
      }
    ],
    answer: "See you at seven! Could you send the address again?",
    followUp: "Of course. It’s 12 Oak Street, just past the bakery."
  },
  {
    id: "charger",
    channel: "chat",
    sender: "Leila",
    situation: "Your phone is nearly flat. You only need a charger until the break ends.",
    incoming: "I’ve got a spare charger in my bag if that helps.",
    choices: [
      {
        text: "Thanks! Could I borrow it until the break ends?",
        feedback: "You “borrow” something when someone lets you use it for a while."
      },
      {
        text: "Thanks! Can I lend you mine during the break?",
        feedback: "“Lend you mine” offers your own charger to Leila. She’s the one offering a charger."
      },
      {
        text: "Thanks! Where did you buy the spare one?",
        feedback: "Asking where to buy a charger leaves your immediate need unresolved."
      }
    ],
    answer: "Thanks! Could I borrow it until the break ends?",
    followUp: "Sure. I’ll be in the kitchen when you’re done."
  },
  {
    id: "booking-desk",
    channel: "email",
    sender: "Harbour Hotel",
    subject: "Your Saturday booking",
    situation: "Your colleague Priya Shah booked the room for you. Help the hotel find it.",
    incoming: "Hello, we can’t find a Saturday reservation under your name. Do you know which name was used?",
    choices: [
      {
        text: "Could you make a second booking under my name?",
        feedback: "A second booking could reserve another room. You already have a reservation."
      },
      {
        text: "Could you send the confirmation to Priya Shah?",
        feedback: "This asks the hotel to email Priya. It doesn’t say whose name to look for."
      },
      {
        text: "My colleague booked it under the name Priya Shah.",
        feedback: "Hotels look for a booking “under” the name the guest used to reserve it."
      }
    ],
    answer: "My colleague booked it under the name Priya Shah.",
    followUp: "Found it under Priya Shah. We’ll add your name for check-in."
  },
  {
    id: "last-train",
    channel: "chat",
    sender: "City Rail",
    situation: "You’ll leave the concert late. Find out the last time you can depart for Westport.",
    incoming: "Evening! Which part of the Westport timetable can I help with?",
    choices: [
      {
        text: "When does the last train get to Westport?",
        feedback: "“Get to” asks about arrival at the destination. You need the departure time."
      },
      {
        text: "When does the last train leave Central for Westport?",
        feedback: "“Leave Central for Westport” gives both the starting point and the destination."
      },
      {
        text: "When does the first train leave Central tomorrow?",
        feedback: "“The first train tomorrow” asks about the next day’s service."
      }
    ],
    answer: "When does the last train leave Central for Westport?",
    followUp: "The last train leaves Central at 11:40 tonight."
  },
  {
    id: "receipt",
    channel: "email",
    sender: "Elm Café",
    subject: "Yesterday’s team lunch",
    situation: "You paid for lunch yesterday. Your employer needs proof of payment.",
    incoming: "Hi, thanks for joining us yesterday. You mentioned needing something for your expenses. What should we send?",
    choices: [
      {
        text: "Could you email me a receipt for yesterday’s lunch?",
        feedback: "A receipt records a payment you’ve already made."
      },
      {
        text: "Could you send me a quote for the same lunch?",
        feedback: "A quote tells you a price before you buy. It doesn’t prove you paid."
      },
      {
        text: "Could you send me the menu with the prices?",
        feedback: "A menu lists the prices, but it doesn’t show which items you paid for."
      }
    ],
    answer: "Could you email me a receipt for yesterday’s lunch?",
    followUp: "Your itemised receipt is attached. It shows the total and how you paid."
  },
  {
    id: "deadline",
    channel: "email",
    sender: "Eva",
    subject: "Signed form",
    situation: "Friday is the last day you can accept the form. Thursday is fine too.",
    incoming: "I may finish the form early. Do you need it on Friday itself, or can I send it sooner?",
    choices: [
      {
        text: "Please send it on Friday, even if it’s ready earlier.",
        feedback: "“On Friday” specifies that particular day and would rule out Thursday."
      },
      {
        text: "Please send it by Friday. Earlier is fine.",
        feedback: "“By Friday” gives the latest acceptable day. Sending it sooner also works."
      },
      {
        text: "Please send it after Friday. There’s no rush.",
        feedback: "“After Friday” puts the delivery beyond the deadline."
      }
    ],
    answer: "Please send it by Friday. Earlier is fine.",
    followUp: "Thanks. I’ll email it on Thursday afternoon."
  },
  {
    id: "repair-request",
    channel: "email",
    sender: "Northside Lettings",
    subject: "Heating repair",
    situation: "The heating stopped on Monday and is still off. Tell the repair team.",
    incoming: "Thanks for reporting the fault. When did the heating go off, and is it working now?",
    choices: [
      {
        text: "It was off until Monday, and it’s working now.",
        feedback: "“Until Monday” makes Monday the end of the problem. It was the start."
      },
      {
        text: "It went off on Monday but came back on that night.",
        feedback: "“Came back on” tells the team the heating started working again."
      },
      {
        text: "It’s been off since Monday and still won’t come on.",
        feedback: "“Since Monday” gives the starting point of a problem that continues now."
      }
    ],
    answer: "It’s been off since Monday and still won’t come on.",
    followUp: "I’ve marked it as an ongoing fault. An engineer will call you today."
  },
  {
    id: "indirect-question",
    channel: "chat",
    sender: "Aisha",
    situation: "You’re at reception for your first visit. Find out where to go for the meeting.",
    incoming: "You made it! I’m already in the meeting room.",
    choices: [
      {
        text: "I’m at reception. Could you tell me where the room is?",
        feedback: "After “could you tell me”, use statement order: “where the room is”."
      },
      {
        text: "I’m at reception. Could you tell me when we finish?",
        feedback: "“When” asks for a time. “Where” will get you directions."
      },
      {
        text: "I’m at reception. Shall we move the meeting down here?",
        feedback: "“Shall we move the meeting?” suggests a new venue. You want directions to the existing one."
      }
    ],
    answer: "I’m at reception. Could you tell me where the room is?",
    followUp: "Take the lift to the third floor. We’re in the room opposite it."
  },
  {
    id: "missing-attachment",
    channel: "email",
    sender: "Daniel",
    subject: "Signed agreement",
    situation: "You’ve attached the missing file to this reply. Let Daniel know.",
    incoming: "Thanks for the update. I can’t see the signed agreement in your last email. Could you try again?",
    choices: [
      {
        text: "I’ll send the agreement as soon as I sign it.",
        feedback: "“I’ll send” promises a later action. The signed file is already attached."
      },
      {
        text: "Could you send the signed agreement back to me?",
        feedback: "This asks Daniel to send the file, although he’s waiting for it from you."
      },
      {
        text: "Thanks for flagging that. I’ve attached the signed agreement.",
        feedback: "“I’ve attached” tells the reader the file is included with this message."
      }
    ],
    answer: "Thanks for flagging that. I’ve attached the signed agreement.",
    followUp: "Got it this time. I’ll pass the agreement on to finance."
  },
  {
    id: "journey-information",
    channel: "email",
    sender: "River Bus",
    subject: "Airport bus fare",
    situation: "You know where the airport bus stops. Find out the cost of a one-way trip.",
    incoming: "Hello! Our new bus serves the airport from next week. What would you like to know before you travel?",
    choices: [
      {
        text: "How much is a return ticket to the airport?",
        feedback: "A return ticket covers the journey there and back. You only need one direction."
      },
      {
        text: "How much is a single ticket to the airport?",
        feedback: "In British English, a “single ticket” covers one journey in one direction."
      },
      {
        text: "Which stop should I use for the airport bus?",
        feedback: "“Which stop” asks about the boarding point. You already know where to get on."
      }
    ],
    answer: "How much is a single ticket to the airport?",
    followUp: "A single ticket to the airport costs £6. You can pay on board."
  },
  {
    id: "station-pickup",
    channel: "chat",
    sender: "Ben",
    situation: "Ben’s train arrives at six. Offer to collect him by car at the main entrance.",
    incoming: "I get in at six with two big bags. Is there a taxi rank near the station?",
    choices: [
      {
        text: "I can pick you up at six by the main entrance.",
        feedback: "“Pick you up” means you’ll go to the station and collect Ben."
      },
      {
        text: "Can you pick me up at six by the main entrance?",
        feedback: "This swaps the roles. It asks Ben to collect you."
      },
      {
        text: "I can drop you off at the station before six.",
        feedback: "“Drop you off at the station” offers a ride to the station. Ben is arriving there."
      }
    ],
    answer: "I can pick you up at six by the main entrance.",
    followUp: "That would be great. I’ll wait outside the main entrance."
  },
  {
    id: "follow-up",
    channel: "email",
    sender: "Nina",
    subject: "Proposal review",
    situation: "You’re happy to wait for Nina’s decision next week. Close your reply warmly.",
    incoming: "Thanks for the proposal. Our team will review it on Monday and let you know what we think.",
    choices: [
      {
        text: "Thanks. Could you confirm your decision before Monday?",
        feedback: "“Before Monday” asks for an answer ahead of the team’s review."
      },
      {
        text: "Thanks. I’m glad your team has approved the proposal.",
        feedback: "“Has approved” treats the decision as final. The team still needs to review it."
      },
      {
        text: "Thanks. I look forward to hearing from you after the review.",
        feedback: "“I look forward to hearing from you” is a warm way to close an email while you wait."
      }
    ],
    answer: "Thanks. I look forward to hearing from you after the review.",
    followUp: "Thanks for being flexible. I’ll be in touch after Monday’s review."
  },
  {
    id: "broken-laptop",
    channel: "chat",
    sender: "IT Help Desk",
    situation: "The same spreadsheet freezes every time you open it. Other files work.",
    incoming: "Does your screen freeze with every spreadsheet, or only with the one you sent us?",
    choices: [
      {
        text: "It froze once, but the same file opens fine now.",
        feedback: "“Once” describes a single incident. The support team needs to know it happens repeatedly."
      },
      {
        text: "It keeps freezing with that file. Other spreadsheets open fine.",
        feedback: "“Keeps freezing” describes a repeated problem. The second sentence narrows down its cause."
      },
      {
        text: "It freezes with every spreadsheet I’ve tried so far.",
        feedback: "“Every spreadsheet” makes the problem sound more widespread than it is."
      }
    ],
    answer: "It keeps freezing with that file. Other spreadsheets open fine.",
    followUp: "Thanks. We’ll test that particular file first."
  },
  {
    id: "restaurant-table",
    channel: "chat",
    sender: "Mint Kitchen",
    situation: "You want a table for four at seven. Reply to take the available table.",
    incoming: "We’ve got a table for four at seven tonight. Shall I hold it for you?",
    choices: [
      {
        text: "Yes, please book the table for four at seven.",
        feedback: "“Please book” accepts the offer. Repeating the time and party size confirms the details."
      },
      {
        text: "Yes, please let me know if a table opens up.",
        feedback: "This sounds like a request to join a waiting list. A table is already available."
      },
      {
        text: "Yes, could you check if you have anything after eight?",
        feedback: "This asks about a later sitting and leaves the seven o’clock offer unanswered."
      }
    ],
    answer: "Yes, please book the table for four at seven.",
    followUp: "It’s booked. We’ll see the four of you at seven."
  },
  {
    id: "route-advice",
    channel: "chat",
    sender: "Mo",
    situation: "You normally take the bridge. Tell Mo you’ll try the riverside route for the first time tomorrow.",
    incoming: "The bridge is busy at the moment. I usually cycle along the river instead.",
    choices: [
      {
        text: "Thanks for the tip. I tried that route yesterday.",
        feedback: "“I tried” describes a past trip. Your first trip on that route is still ahead."
      },
      {
        text: "Thanks for the tip. I’ll stick to the bridge tomorrow.",
        feedback: "“Stick to” means continue with your usual route, so this declines Mo’s suggestion."
      },
      {
        text: "Thanks for the tip. I’ll give the riverside route a try tomorrow.",
        feedback: "“Give it a try” is a natural way to say you’ll test someone’s suggestion."
      }
    ],
    answer: "Thanks for the tip. I’ll give the riverside route a try tomorrow.",
    followUp: "Good plan. Turn left just past the old mill."
  },
  {
    id: "replacement",
    channel: "email",
    sender: "Juniper Home",
    subject: "Damaged lamp",
    situation: "The lamp arrived cracked. You still want the same model, and the shop has one in stock.",
    incoming: "Sorry the lamp arrived damaged. We can refund your payment or send another lamp. Which would you prefer?",
    choices: [
      {
        text: "A refund to my original payment method would be great.",
        feedback: "A refund gives you your money back. It doesn’t send you another lamp."
      },
      {
        text: "A replacement, please. I’d like the same model.",
        feedback: "A replacement is another item sent in place of the damaged one."
      },
      {
        text: "Could I have store credit for a future purchase?",
        feedback: "Store credit gives you money to spend later. You want the shop to send a lamp now."
      }
    ],
    answer: "A replacement, please. I’d like the same model.",
    followUp: "We’ll send another lamp today and email you the tracking details."
  },
  {
    id: "reminder",
    channel: "email",
    sender: "Oak Street Clinic",
    subject: "Appointment reminder",
    situation: "You can attend Tuesday’s visit. Ask the clinic to include a passport reminder in its text.",
    incoming: "Your appointment is still booked for Tuesday. We’ll text you the day before. Is there anything you’d like us to add?",
    choices: [
      {
        text: "In Monday’s text, could you remind me to bring my passport?",
        feedback: "“Remind me to bring” asks someone to help you remember what to take."
      },
      {
        text: "Could you remember to bring my passport on Tuesday?",
        feedback: "“Remember to bring” asks the reader to carry the passport. It’s your passport to bring."
      },
      {
        text: "Could you remind me to text you after my appointment?",
        feedback: "This asks for a reminder to send a text later. You want a reminder about your passport."
      }
    ],
    answer: "In Monday’s text, could you remind me to bring my passport?",
    followUp: "Of course. Monday’s text will include a reminder to bring your passport."
  }
];
