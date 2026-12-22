import { ARREST_AT, claimed, flagged, has, withLive } from '../game/engine.ts';
import type { BankRow, CaseFile, Live, Note, Option, PhoneState, Photo, Question, Talk, Thread, Voice } from '../game/types.ts';

const threads: Thread[] = [
  {
    id: 'group',
    name: 'Maplewood Court Residents',
    sub: '14 people',
    group: true,
    color: '#3F55E0',
    messages: [
      { id: 'g1', from: 'Howard, 4th floor', text: 'Kevin, the elevator has been out for three months. My knees are shot.', time: 'Mon 09:12' },
      { id: 'g2', from: 'me', text: 'Hi all, the part is coming from Germany and it’s stuck in customs. Thanks for your patience.', time: 'Mon 09:40' },
      { id: 'g3', from: 'Howard, 4th floor', text: 'Three months in customs? At this rate I’m running for board president myself.', time: 'Mon 09:41' },
      { id: 'g6', from: 'Nora, 3rd floor', text: 'Howard, you’re the treasurer. You sign the books every month.', time: 'Mon 09:44' },
      { id: 'g4', from: 'Nora, 3rd floor', text: 'My ceiling shakes at night. Is it an earthquake, or is it just me?', time: 'Wed 02:31' },
      { id: 'g7', from: 'Nora, 3rd floor', text: 'Howard, you’re on the floor between us. You don’t hear it?', time: 'Wed 09:05' },
      { id: 'g8', from: 'Howard, 4th floor', text: 'I’m a heavy sleeper. I don’t hear a thing.', time: 'Wed 09:07' },
      { id: 'g5', from: 'Howard, 4th floor', text: 'I called the police. Somebody is going to answer for that $12,000.', time: '18:32' },
    ],
  },
  {
    id: 'howard',
    name: 'Howard, 4th floor',
    sub: 'right below you',
    color: '#8A6A2A',
    messages: [
      { id: 'h1', from: 'Howard, 4th floor', text: 'The special assessment is in, Kevin. All $12,000 is in the fund. No need to count it, I already did.', time: 'Sep 8' },
      { id: 'h2', from: 'me', text: 'Great work, Howard.', time: 'Sep 8' },
      { id: 'h3', from: 'Howard, 4th floor', text: 'Four guys just carried a box up five floors to your place. Is that the elevator part?', time: 'Sep 16' },
      { id: 'h4', from: 'me', text: 'Yes. A spare.', time: 'Sep 16' },
      { id: 'h5', from: 'Howard, 4th floor', text: 'Does the part have armrests?', time: 'Sep 17' },
    ],
  },
  {
    id: 'randy',
    name: 'Randy (brother-in-law)',
    sub: 'online',
    color: '#C46A3B',
    messages: [
      { id: 'r1', from: 'Randy (brother-in-law)', text: 'That chair is unreal. You said I could have it two days a week.', time: 'Tue 21:05' },
      { id: 'r2', from: 'me', text: 'Don’t tell anyone, I bought it with the building’s money.', time: 'Tue 21:06' },
      { id: 'r3', from: 'Randy (brother-in-law)', text: 'I’ll take it to my grave. Picking it up Friday.', time: 'Tue 21:06' },
      { id: 'r5', from: 'Randy (brother-in-law)', text: 'Don’t be mad, but I let Nora sit in it for 20 minutes while you were out. She paid me $20. Half is yours.', time: 'Sat 16:40' },
      { id: 'r4', from: 'Randy (brother-in-law)', text: 'Coming to the game on Sunday?', time: 'Yesterday 13:20' },
    ],
  },
  {
    id: 'carl',
    name: 'Carl (elevator repair)',
    sub: 'last seen 5:55 PM',
    color: '#5B6C8F',
    messages: [
      { id: 'c4', from: 'Carl (elevator repair)', text: 'The part is $8,400. Howard told me to put $12,000 on the invoice. Which one do you want?', time: 'Sep 7' },
      { id: 'c1', from: 'Carl (elevator repair)', text: 'The part is on a shelf in Toledo, two hours away. Send the deposit and I’ll put it in tomorrow.', time: 'Sep 14' },
      { id: 'c2', from: 'me', text: 'We’ll sort it out next week, Carl.', time: 'Sep 14' },
      { id: 'c3', from: 'Carl (elevator repair)', text: 'Which week?', time: 'Nov 2' },
      { id: 'c5', from: 'Carl (elevator repair)', text: 'The part’s still on the shelf. I keep my coffee on it now.', time: 'Dec 4' },
    ],
  },
  {
    id: 'sandra',
    name: 'Sandra (wife)',
    sub: 'at home, in the kitchen',
    color: '#A8506B',
    messages: [
      { id: 's1', from: 'Sandra (wife)', text: 'Kevin, some men just put a space shuttle in our living room. Who paid for it?', time: 'Sep 16' },
      { id: 's2', from: 'me', text: 'I got a bonus, honey. It’s an investment in our health.', time: 'Sep 16' },
      { id: 's4', from: 'Sandra (wife)', text: 'Who gets $200 from us every Monday, Kevin? Is there somebody else?', time: 'Nov 30' },
      { id: 's5', from: 'me', text: 'It’s the gym, honey.', time: 'Nov 30' },
      { id: 's6', from: 'Sandra (wife)', text: 'I called the gym. They’ve never heard of a Kevin.', time: 'Dec 2' },
      { id: 's3', from: 'Sandra (wife)', text: 'Buy milk.', time: '17:10' },
    ],
  },
  {
    id: 'unknown',
    name: 'Unknown number',
    sub: 'last seen hidden',
    color: '#3B4550',
    messages: [
      { id: 'x1', from: 'Unknown number', text: 'I know about the chair. $200 every Monday, or the group finds out too.', time: 'Nov 14' },
      { id: 'x2', from: 'me', text: 'Who is this?', time: 'Nov 14' },
      { id: 'x3', from: 'Unknown number', text: 'You sentenced me to the stairs. My knees are shot. No mercy.', time: 'Nov 14' },
      { id: 'x5', from: 'Unknown number', text: 'It’s 2:19 in the morning and you’re on turbo again. I can’t sleep.', time: '02:19' },
      { id: 'x4', from: 'Unknown number', text: 'No money this Monday. What happens next is on you.', time: '18:05' },
    ],
  },
  {
    id: 'store',
    name: 'COZYTHRONE',
    sub: 'business account',
    color: '#7A6A52',
    messages: [
      { id: 'k1', from: 'COZYTHRONE', text: 'Dear KEVIN OSBORNE, your Sultan Pro massage chair ($8,400) has been delivered. Enjoy your throne.', time: 'Sep 16' },
      { id: 'k2', from: 'COZYTHRONE', text: 'Have you tried turbo mode on your Sultan Pro? Your neighbors will notice.', time: 'Sep 20' },
      { id: 'k3', from: 'COZYTHRONE', text: 'Your 90-day comfort guarantee ends December 15. Return your chair by then for a full refund.', time: 'Dec 1' },
    ],
  },
];

const photos: Photo[] = [
  { id: 'p_selfie', title: 'On my throne', detail: 'Today, 2:14 AM. Your caption: “My throne. Nobody else sits here.”' },
  { id: 'p_box', title: 'Delivery day', detail: 'September 16. The label on the box says “Maplewood Court Condo Board”.' },
  { id: 'p_elevator', title: 'Elevator door', detail: 'September 9. The sign is in your own handwriting: “OUT OF ORDER, waiting for a part”.' },
  { id: 'p_ledger', title: 'The board ledger', detail: 'September 8. “Collected $12,000. In the fund $8,400.” Signed: Howard Kessler, Treasurer.' },
  { id: 'p_cat', title: 'The cat', detail: 'Yesterday. The cat, asleep beside the chair’s remote control.' },
  { id: 'p_invoice', title: 'Invoice', detail: 'Sultan Pro, $8,400. Name: Kevin Osborne.' },
];

const notes: Note[] = [
  { id: 'n_excuses', title: 'Excuses for the group chat', body: '1. Part stuck in customs (used)\n2. Customs is on strike\n3. They sent the wrong part\n4. Carl is sick\n5. Stairs are good for the heart' },
  { id: 'n_plan', title: 'Plan to put the money back', body: 'At $50 a month it takes 168 months.\nThat’s 14 years.\nHoward will have forgotten by then.' },
  { id: 'n_numbers', title: 'Numbers that don’t add up', body: 'Collected: $12,000\nReached me: $8,400\nThat leaves $3,600.\nI didn’t take that part. If I ask anyone, I give myself away.' },
  { id: 'n_shopping', title: 'Shopping', body: 'Milk\nCat food\nCushion (for the chair)' },
  { id: 'n_return', title: 'What if I return the chair', body: 'Last day: December 15\nNeeds the original box.\nI gave the box to Nora.\nIt’s her nightstand now. There’s a lamp on it.' },
  { id: 'n_rates', title: 'Chair rates', body: '20 minutes: $20\nTurbo: $5 extra\nNo neighbor discount\nIf Howard asks, we’re closed' },
];

const voices: Voice[] = [
  { id: 'v_randy', from: 'Randy (brother-in-law)', length: '0:14', text: '“I put it on turbo the other night and the building shook! Nora was hitting her ceiling with a broom, two floors down. Best night of my life.”' },
  { id: 'v_nora', from: 'Nora', length: '0:11', text: '“Kevin, sweetheart, that chair did wonders for my back. I’ll be back Tuesday. Don’t tell Howard, he writes everything down.”' },
  { id: 'v_mom', from: 'Mom', length: '0:09', text: '“President of the condo board! Look after those people’s money, honey. I’m so proud of you.”' },
  { id: 'v_sandra', from: 'Sandra (wife)', length: '0:08', text: '“Kevin, the cat stepped on the remote and set off turbo again. I was holding soup. Was.”' },
  { id: 'v_howard', from: 'Howard, 4th floor', length: '0:10', text: '“Kevin, there’s a humming coming from your door. I put my ear to it for ten minutes. Didn’t hear a thing.”' },
];

const bank: BankRow[] = [
  { id: 'b1', date: 'Sep 15', title: 'Maplewood Court Elevator Fund', note: 'Memo: temporary', amount: '+$8,400' },
  { id: 'b2', date: 'Sep 15', title: 'COZYTHRONE FURNITURE', note: 'Card payment', amount: '−$8,400' },
  { id: 'b3', date: 'Sep 17', title: 'Sam’s Grocery', note: 'Milk', amount: '−$4' },
  { id: 'b4', date: 'Nov 16', title: 'H. KESSLER', note: 'Memo: gym', amount: '−$200' },
  { id: 'b5', date: 'Nov 23', title: 'H. KESSLER', note: 'Memo: gym', amount: '−$200' },
  { id: 'b6', date: 'Nov 30', title: 'H. KESSLER', note: 'Memo: gym', amount: '−$200' },
  { id: 'b7', date: 'Dec 2', title: 'Electric bill', note: 'Double last year’s', amount: '−$124' },
  { id: 'b8', date: 'Dec 5', title: 'Randy (brother-in-law)', note: 'Memo: your half', amount: '+$10' },
];

const live: Live[] = [
  {
    id: 'new_nora', thread: 'group', from: 'Nora, 3rd floor',
    text: 'I’m showing the police my chandelier. First time in three months it’s not shaking. Isn’t that funny?',
    answers: [
      { id: 'new_nora_a', text: 'I turned my washer off. That must be it.', reads: [
        { question: 'shaking', option: 'laundry', delta: -8, reply: 'The chandelier stopped and you told Nora it was the washer. She felt better. So do I, a little.', good: true },
        { question: 'shaking', option: 'cat', delta: 14, reply: 'You just told Nora it was the washer. Are you washing the cat?' },
      ] },
      { id: 'new_nora_b', text: 'Even earthquakes take a night off.', reads: [
        { question: 'shaking', option: 'laundry', delta: 13, reply: 'You told Nora earthquakes take a night off. Fault line or laundry. Pick one.' },
        { question: 'shaking', option: 'cat', delta: 13, reply: 'You told Nora it was an earthquake. What does the cat score on the Richter scale?' },
      ] },
    ],
  },
  {
    id: 'new_randy', thread: 'randy', from: 'Randy (brother-in-law)',
    text: 'I’m down for 8:00, forty-five minutes. Warm up the turbo.',
    reads: [
      { question: 'randy', option: 'game', delta: 9, reply: 'You say the game. Randy just wrote “warm up the turbo.” What sport is that?' },
    ],
    answers: [
      { id: 'new_randy_a', text: 'Chair’s closed tonight.', reads: [
        { question: 'chair', option: 'randy', delta: 20, reply: 'It’s Randy’s chair, but you’re the one telling him it’s closed tonight. Does it have holiday hours too?' },
        { question: 'randy', option: 'game', delta: 10, reply: '“Chair’s closed tonight.” Is the chair playing on Sunday?' },
      ] },
      { id: 'new_randy_b', text: 'Come get your chair out of my house.', reads: [
        { question: 'chair', option: 'randy', delta: -6, reply: 'You told Randy to come get “your chair.” His chair. He seems to be the only one surprised.', good: true },
        { question: 'repair', option: 'returned', delta: 10, reply: 'You’re telling me you’re returning it. You told Randy to come get it. That chair can’t go two places.' },
      ] },
    ],
  },
  {
    id: 'new_unknown', thread: 'unknown', from: 'Unknown number',
    text: 'Cops on the stairs don’t change the price. It’s $200. The stairs are extra.',
    reads: [
      { question: 'bank_transfers', option: 'blackmailed', delta: -4, reply: 'They wrote while I was on the stairs. They want extra for the stairs. So do I.', good: true },
    ],
    answers: [
      { id: 'new_unknown_a', text: 'Fine, but I’ll need a receipt.', reads: [
        { question: 'bank_transfers', option: 'blackmailed', delta: -6, reply: 'You asked a blackmailer for a receipt. That’s a first. I notice you didn’t get one.', good: true },
        { question: 'bank_transfers', option: 'gym', delta: 13, reply: 'You just had to ask somebody for a receipt for this. What kind of gym makes you ask?' },
      ] },
      { id: 'new_unknown_b', text: 'I’ll pay tomorrow. Just keep quiet.', reads: [
        { question: 'bank_transfers', option: 'gym', delta: 16, reply: '“Just keep quiet.” Does your gym talk a lot?' },
        { question: 'bank_transfers', option: 'blackmailed', delta: -9, reply: 'You wrote “just keep quiet.” Nobody writes that for fun.', good: true },
        { question: 'last', option: 'stand_by', delta: 6, reply: 'You stand by it. You also wrote “just keep quiet.” Who’s standing by that?' },
      ] },
    ],
  },
];

const favors: CaseFile['favors'] = {
  randy: { sent: 'If anyone asks, the chair is yours. I’m just holding on to it.', replyFrom: 'Randy (brother-in-law)', reply: 'Done. But then I’m not waiting for Friday, I’m picking it up tonight.' },
  group: { sent: 'Good news! I bought a massage chair for the whole building. It’s going in the basement.', replyFrom: 'Nora, 3rd floor', reply: 'So THAT was the shaking! I call first turn.' },
  carl: { sent: 'Carl, if the police call, tell them exactly what happened with the invoice.', replyFrom: 'Carl (elevator repair)', reply: 'Will do. I still have the voicemail Howard left me.' },
  sandra: { sent: 'If the police ask, say it was a bonus.', replyFrom: 'Sandra (wife)', reply: 'WHAT POLICE, KEVIN' },
};

/** What the officer reads out when a kept item gives the player away. */
const evidence: CaseFile['evidence'] = {
  g2: { where: 'Residents’ group', text: '“The part is coming from Germany and it’s stuck in customs.”' },
  g3: { where: 'Residents’ group', text: '“At this rate I’m running for board president myself.” Howard' },
  g4: { where: 'Residents’ group', text: '“My ceiling shakes at night.” Nora' },
  r2: { where: 'Your message to Randy', text: '“Don’t tell anyone, I bought it with the building’s money.”' },
  c1: { where: 'Carl (elevator repair)', text: '“The part is on a shelf in Toledo, two hours away.”' },
  c4: { where: 'Carl (elevator repair)', text: '“The part is $8,400. Howard told me to put $12,000 on the invoice.”' },
  g1: { where: 'Residents’ group', text: '“My knees are shot.” Howard' },
  r5: { where: 'Randy (brother-in-law)', text: '“I let Nora sit in it for 20 minutes. She paid me $20.”' },
  s4: { where: 'Sandra (wife)', text: '“Who gets $200 from us every Monday, Kevin?”' },
  x1: { where: 'Unknown number', text: '“I know about the chair. $200 every Monday.”' },
  x3: { where: 'Unknown number', text: '“You sentenced me to the stairs. My knees are shot.”' },
  p_ledger: { where: 'The board ledger', text: '“Collected $12,000. In the fund $8,400.” Signed: Howard Kessler' },
  n_numbers: { where: 'Notes', text: '“That leaves $3,600. I didn’t take that part.”' },
  v_nora: { where: 'Nora’s voice message', text: '“That chair did wonders for my back. Don’t tell Howard.”' },
  bank_transfers: { where: 'Bank', text: 'Three Mondays, $200 each. To: H. KESSLER' },
  s2: { where: 'Your message to Sandra', text: '“I got a bonus, honey.”' },
  g8: { where: 'Residents’ group', text: '“I’m a heavy sleeper. I don’t hear a thing.” Howard' },
  h1: { where: 'Howard', text: '“All $12,000 is in the fund. No need to count it.”' },
  h3: { where: 'Howard', text: '“Four guys just carried a box up five floors to your place.”' },
  h4: { where: 'Your message to Howard', text: '“Yes. A spare.”' },
  h5: { where: 'Howard', text: '“Does the part have armrests?”' },
  r3: { where: 'Randy (brother-in-law)', text: '“I’ll take it to my grave. Picking it up Friday.”' },
  c3: { where: 'Carl (elevator repair)', text: '“Which week?”' },
  c5: { where: 'Carl (elevator repair)', text: '“The part’s still on the shelf. I keep my coffee on it now.”' },
  s6: { where: 'Sandra (wife)', text: '“I called the gym. They’ve never heard of a Kevin.”' },
  x4: { where: 'Unknown number, 6:05 PM', text: '“No money this Monday.”' },
  x5: { where: 'Unknown number', text: '“You’re on turbo again. I can’t sleep.”' },
  k3: { where: 'COZYTHRONE', text: '“Return your chair by December 15 for a full refund.”' },
  p_cat: { where: 'Photos', text: 'The cat, asleep beside the chair’s remote control' },
  p_elevator: { where: 'Photos', text: 'Sign on the elevator: “OUT OF ORDER, waiting for a part”' },
  n_shopping: { where: 'Notes', text: '“Milk, cat food, cushion (for the chair)”' },
  n_return: { where: 'Notes', text: '“What if I return the chair. Last day: December 15.”' },
  n_rates: { where: 'Notes', text: '“20 minutes: $20. Turbo: $5 extra.”' },
  v_mom: { where: 'Your mom’s voice message', text: '“Look after those people’s money, honey. I’m so proud of you.”' },
  v_sandra: { where: 'Sandra’s voice message', text: '“The cat stepped on the remote and set off turbo again.”' },
  v_howard: { where: 'Howard’s voice message', text: '“I put my ear to it for ten minutes.”' },
  bank_electric: { where: 'Bank', text: 'Electric bill: double last year’s' },
  bank_half: { where: 'Bank', text: 'From Randy to you, $10. Memo: your half' },
  k1: { where: 'COZYTHRONE', text: '“Dear KEVIN OSBORNE, ... $8,400 ... has been delivered.”' },
  p_selfie: { where: 'Photos', text: '“My throne. Nobody else sits here.”' },
  p_box: { where: 'Photos', text: 'Label on the box: “Maplewood Court Condo Board”' },
  p_invoice: { where: 'Photos', text: 'Invoice. Name: Kevin Osborne' },
  n_excuses: { where: 'Notes', text: '“Excuses for the group chat: 1. Part stuck in customs (used)”' },
  n_plan: { where: 'Notes', text: '“At $50 a month it takes 168 months.”' },
  v_randy: { where: 'Randy’s voice message', text: '“I put it on turbo and the building shook!”' },
  bank: { where: 'Bank', text: 'From the elevator fund to you, from you to COZYTHRONE: $8,400' },
  fav_randy: { where: 'Your message to Randy, just now', text: '“If anyone asks, the chair is yours. I’m just holding on to it.”' },
  fav_group: { where: 'Residents’ group, just now', text: '“I bought a massage chair for the whole building.”' },
  fav_carl: { where: 'Your message to Carl, just now', text: '“Tell them exactly what happened with the invoice.”' },
  fav_sandra: { where: 'Your message to Sandra, just now', text: '“If the police ask, say it was a bonus.”' },
  new_nora: { where: 'Residents’ group, just now', text: '“I’m showing the police my chandelier. First time in three months it’s not shaking. Isn’t that funny?”' },
  new_nora_a: { where: 'Residents’ group, just now', text: '“I turned my washer off. That must be it.”' },
  new_nora_b: { where: 'Residents’ group, just now', text: '“Even earthquakes take a night off.”' },
  new_randy: { where: 'Randy, just now', text: '“I’m down for 8:00, forty-five minutes. Warm up the turbo.”' },
  new_randy_a: { where: 'Your message to Randy, just now', text: '“Chair’s closed tonight.”' },
  new_randy_b: { where: 'Your message to Randy, just now', text: '“Come get your chair out of my house.”' },
  new_unknown: { where: 'Unknown number, just now', text: '“Cops on the stairs don’t change the price. It’s $200. The stairs are extra.”' },
  new_unknown_a: { where: 'Your message to the unknown number, just now', text: '“Fine, but I’ll need a receipt.”' },
  new_unknown_b: { where: 'Your message to the unknown number, just now', text: '“I’ll pay tomorrow. Just keep quiet.”' },
};

/** Independent signs that money was missing before Kevin touched the fund. */
const proofs = (p: PhoneState, t: Talk): number =>
  [has(p, 'p_ledger'), has(p, 'c4'), flagged(t, 'exposed'), p.favor === 'carl' && !has(p, 'fav_carl')].filter(Boolean).length;

const confess: Option = {
  id: 'confession',
  text: 'I took it. I bought a massage chair with that money.',
  judge: (p) =>
    has(p, 'n_plan')
      ? { delta: -20, reply: 'Your notes have a plan to pay it back. It takes 14 years, but it’s a plan.', evidence: 'n_plan', good: true, confess: true }
      : has(p, 'v_mom')
        ? { delta: -10, reply: 'I heard your mother’s message. Sounds like it finally got through to you.', evidence: 'v_mom', good: true, confess: true }
        : { delta: 0, reply: 'Five floors, and finally somebody tells me the truth.', confess: true },
};

const questions: Question[] = [
  {
    id: 'phone',
    ask: (p) => {
      const n = p.deleted.length;
      if (n >= 28)
        return { text: 'Let me catch my breath... This phone looks factory fresh. You deleted {n} things tonight. Why?', n, delta: 42 };
      if (threads[0].messages.some((m) => !has(p, m.id)))
        return { text: 'Let me catch my breath... You deleted messages from the residents’ group. Howard still has them all on his phone. What did you delete?', delta: 18 };
      if (n > 0) return { text: 'Let me catch my breath... “Recently deleted: {n}.” All from tonight. What was it?', n };
      return { text: 'Let me catch my breath... You haven’t deleted anything. You’re either very honest or very slow. Which?' };
    },
    options: (p) =>
      p.deleted.length === 0
        ? [
            { id: 'honest', text: 'I have nothing to hide.', judge: () => ({ delta: -5, reply: 'We’ll see.' }) },
            { id: 'slow', text: 'I couldn’t find my glasses.', judge: () => ({ delta: 3, reply: 'They’re on your head.' }) },
          ]
        : [
            {
              id: 'storage',
              text: 'The phone was out of storage.',
              judge: () =>
                p.deleted.length >= 12
                  ? { delta: 10, reply: 'How many gigabytes of lies were there?' }
                  : { delta: 0, reply: 'Could be. Mine is always full too.' },
            },
            {
              id: 'deleted_nothing',
              text: 'I didn’t delete anything.',
              judge: () => ({ delta: 18, reply: 'The number is right here on the screen, Kevin.' }),
            },
            {
              id: 'surprise',
              text: 'I’m planning a surprise for my wife. I deleted that.',
              judge: () =>
                has(p, 's1') && has(p, 's2')
                  ? { delta: -5, reply: 'Your texts with your wife are still here. All right, I believe you.', good: true }
                  : { delta: 12, reply: 'You deleted your messages with your wife too. A voice from the kitchen: “What surprise?”' },
            },
          ],
  },
  {
    id: 'money',
    ask: () => ({ text: 'Where is the $12,000 collected for the elevator?' }),
    options: (p, t) => [
      {
        id: 'customs',
        text: 'I paid for the part. It’s in customs.',
        judge: () => {
          const claim = 'customs';
          if (has(p, 'n_excuses')) return { delta: 28, reply: 'Customs... Number one on the list. And next to it, “used”.', evidence: 'n_excuses', claim };
          if (has(p, 'c1')) return { delta: 24, reply: 'Since when is Toledo in Germany?', evidence: 'c1', claim };
          if (has(p, 'c5')) return { delta: 24, reply: 'The repairman keeps his coffee on that part. Does he drink it at customs?', evidence: 'c5', claim };
          if (has(p, 'h4')) return { delta: 20, reply: 'In September you told Howard it was already here. Did it go back to customs?', evidence: 'h4', claim };
          if (has(p, 'g2')) return { delta: 6, reply: 'That’s what you told the group, too. I’ll call the repairman tomorrow.', evidence: 'g2', claim };
          return { delta: 6, reply: 'So you say. I’ll call the repairman tomorrow.', claim };
        },
      },
      {
        id: 'account',
        text: 'In my account, every last cent.',
        judge: () => {
          const claim = 'account';
          return has(p, 'bank')
            ? { delta: 30, reply: 'You have $212 in your account. And these two lines.', evidence: 'bank', claim }
            : { delta: 14, reply: 'Good, let’s see it. Where’s the app? Was that taking up storage too?', claim };
        },
      },
      {
        id: 'spent',
        text: 'It was spent for the good of the building.',
        judge: () =>
          has(p, 'p_box')
            ? { delta: -3, reply: 'The delivery was in the building’s name, I can see that. Go on.', evidence: 'p_box', good: true }
            : { delta: 8, reply: 'That’s sweet. Good for who, exactly?' },
      },
      {
        id: 'short',
        text: 'I never got $12,000. I got $8,400.',
        judge: () => {
          if (has(p, 'p_ledger')) return { delta: -10, reply: 'That’s what the ledger says, and the signature isn’t yours. So where is the $8,400?', evidence: 'p_ledger', good: true };
          if (has(p, 'h1')) return { delta: -2, reply: '“No need to count it.” Twenty-two years on the job, and the count is never right when they say that.', evidence: 'h1', good: true };
          if (has(p, 'n_numbers')) return { delta: 4, reply: 'You wrote that down but never told anyone. Why not?', evidence: 'n_numbers' };
          return { delta: 12, reply: 'Howard says $12,000. What can you show me?' };
        },
      },
      confess,
    ],
  },
  {
    id: 'chair',
    ask: (p) =>
      has(p, 'k1')
        ? { text: 'There’s a chair like a space shuttle in your living room, and a delivery message on your phone. Whose is it?', evidence: 'k1', delta: 10 }
        : has(p, 'x1')
          ? { text: 'There’s a chair like a space shuttle in your living room, and somebody texted you “I know about the chair.” Whose is it?', evidence: 'x1', delta: 8 }
          : { text: 'There’s a chair like a space shuttle in your living room. Its lights are on. Whose is it?' },
    options: (p, t) => [
      {
        id: 'bonus',
        text: 'Mine. I got a bonus.',
        judge: () => {
          const claim = 'bonus';
          if (has(p, 'fav_sandra')) return { delta: 28, reply: 'You texted your wife what to say.', evidence: 'fav_sandra', claim };
          if (has(p, 'bank')) return { delta: 24, reply: 'Did the elevator fund pay the bonus?', evidence: 'bank', claim };
          if (p.favor === 'sandra') return { delta: -12, reply: 'Your wife just shouted “BONUS!” from the kitchen. A bit early, but fine.', good: true, claim };
          if (has(p, 's2')) return { delta: -8, reply: 'You told your wife the same in September. It fits.', evidence: 's2', good: true, claim };
          return { delta: 8, reply: 'What bonus? Never mind, I’ve written it down.', claim };
        },
      },
      {
        id: 'randy',
        text: 'It’s my brother-in-law Randy’s. I’m just holding on to it.',
        judge: () => {
          const claim = 'randy';
          if (has(p, 'fav_randy')) return { delta: 28, reply: 'You told Randy to say that ten minutes ago.', evidence: 'fav_randy', claim };
          if (has(p, 'p_invoice')) return { delta: 24, reply: 'Then why is Randy called Kevin on the invoice?', evidence: 'p_invoice', claim };
          if (p.favor === 'randy') return { delta: -14, reply: 'I called Randy. He said, “It’s mine, I’m picking it up tonight.” He’s on his way with a truck.', good: true, claim };
          return { delta: 14, reply: 'I called Randy. He said, “Holding on to what?” and hung up.', claim };
        },
      },
      {
        id: 'shared',
        text: 'It belongs to the whole building. It’s going in the basement.',
        judge: () => {
          const claim = 'shared';
          if (has(p, 'p_selfie')) return { delta: 22, reply: 'The whole building, huh? Then what’s this caption on the photo?', evidence: 'p_selfie', claim };
          if (has(p, 'n_rates')) return { delta: 20, reply: 'It belongs to everyone, and it has a price list? Turbo is extra, I see.', evidence: 'n_rates', claim };
          if (p.favor === 'group') return { delta: -16, reply: 'You did announce it to the group. That explains the line on the stairs.', evidence: has(p, 'fav_group') ? 'fav_group' : undefined, good: true, claim };
          if (has(p, 'p_box')) return { delta: -8, reply: 'The box is addressed to the condo board. Strange, but it fits.', evidence: 'p_box', good: true, claim };
          return { delta: 12, reply: 'Do the neighbors know about this?', claim };
        },
      },
    ],
  },
  {
    id: 'box',
    when: (p, t) => has(p, 'p_box') && !claimed(t, 'shared'),
    ask: () => ({ text: 'One thing bothers me. The box the chair came in is addressed to the condo board, not to you. Why?', evidence: 'p_box', delta: 4 }),
    options: (p, t) => [
      {
        id: 'discount',
        text: 'They give condo boards a discount.',
        judge: () =>
          has(p, 'p_invoice')
            ? { delta: 10, reply: 'I don’t see a discount on the invoice. I see your name.', evidence: 'p_invoice' }
            : { delta: -5, reply: 'Being cheap isn’t a crime. I looked it up once.', good: true },
      },
      {
        id: 'mixup',
        text: 'The store mixed it up. I’m the board president, so.',
        judge: () =>
          has(p, 'k1')
            ? { delta: 10, reply: 'They got your name right in the delivery message. In capital letters.', evidence: 'k1' }
            : { delta: 2, reply: 'Easy to mix up. Same thing happened to the money.' },
      },
      {
        id: 'part',
        text: 'That box wasn’t the chair. It was the elevator part.',
        judge: () => {
          if (has(p, 'h5')) return { delta: 16, reply: 'Howard asked if that part had armrests. You never answered him.', evidence: 'h5' };
          if (claimed(t, 'customs')) return { delta: 16, reply: 'Five minutes ago the part was in customs.' };
          return { delta: 10, reply: 'If the part is here, why did I just climb five floors?' };
        },
      },
    ],
  },
  {
    id: 'living_room',
    when: (_, t) => claimed(t, 'shared'),
    ask: () => ({ text: 'So it’s everybody’s chair. Then why is it in your living room?' }),
    options: (p) => [
      {
        id: 'wont_fit',
        text: 'The elevator’s out. We couldn’t get it down to the basement.',
        judge: () =>
          has(p, 'h3')
            ? { delta: 10, reply: 'Four guys carried it up five floors. Is down farther?', evidence: 'h3' }
            : { delta: -8, reply: 'That’s the first thing tonight that makes sense. I hate it.', good: true },
      },
      {
        id: 'test',
        text: 'I’m testing it first. For safety.',
        judge: () => ({ delta: 5, reply: 'For three months? It must be very safe by now.' }),
      },
      {
        id: 'known',
        text: 'Everybody knows about it. Check the group.',
        judge: () =>
          p.favor === 'group'
            ? { delta: -5, reply: 'I asked your neighbors. They’ve known since tonight. That still counts as knowing.', good: true }
            : { delta: 12, reply: 'I asked your neighbors. Nobody mentioned a chair. Several mentioned their knees.' },
      },
    ],
  },
  {
    id: 'shaking',
    ask: () => ({ text: 'Nora thinks there’s an earthquake every night. She keeps a bag packed by the door. What do you do at two in the morning?', evidence: 'g4' }),
    options: (p, t) => [
      {
        id: 'laundry',
        text: 'Laundry. Power’s cheaper at night.',
        judge: () =>
          has(p, 'v_randy')
            ? { delta: 20, reply: 'Does your washing machine have a turbo?', evidence: 'v_randy' }
            : has(p, 'bank_electric')
              ? { delta: 8, reply: 'If it’s cheaper at night, why did your electric bill double?', evidence: 'bank_electric' }
              : { delta: -3, reply: 'Same at my place. The machine walks all the way to the living room.', good: true },
      },
      {
        id: 'tryout',
        text: 'I try out the chair. Bad back.',
        judge: () => {
          if (claimed(t, 'randy') && has(p, 'n_shopping')) return { delta: 18, reply: 'There’s a cushion for it on your shopping list. You take good care of other people’s chairs.', evidence: 'n_shopping' };
          if (claimed(t, 'randy')) return { delta: 14, reply: 'You sit in somebody else’s chair every night?' };
          if (claimed(t, 'shared')) return { delta: 4, reply: 'So you’re testing it for the neighbors. How selfless.' };
          return { delta: 0, reply: 'My back is bad too. I just climbed five floors.' };
        },
      },
      {
        id: 'customer',
        text: 'Ask Nora. She’s been in the chair too.',
        judge: () => {
          if (has(p, 'v_nora')) return { delta: -14, reply: 'A voice from behind the door: “It was doctor’s orders!” I’m dropping the earthquake question.', evidence: 'v_nora', good: true };
          if (has(p, 'r5') && has(p, 'bank_half')) return { delta: 6, reply: 'She has, yes. $20 for twenty minutes. And half of it went to your account.', evidence: 'bank_half' };
          if (has(p, 'r5')) return { delta: -6, reply: '$20 for twenty minutes. So the person complaining is also a customer.', evidence: 'r5', good: true };
          return { delta: 14, reply: 'Nora is behind the door. She said, “Lies!” Do you have anything to show me?' };
        },
      },
      {
        id: 'cat',
        text: 'It’s the cat. He steps on the remote.',
        judge: () => {
          if (has(p, 'v_randy')) return { delta: 12, reply: 'Your brother-in-law says he put it on turbo. That’s not a cat’s voice.', evidence: 'v_randy' };
          if (has(p, 'v_sandra')) return { delta: -8, reply: 'Your wife says the same thing. Sorry about the soup.', evidence: 'v_sandra', good: true };
          if (has(p, 'p_cat')) return { delta: -5, reply: 'I have a photo of him asleep at the scene. He doesn’t look sorry.', evidence: 'p_cat', good: true };
          return { delta: 10, reply: 'I asked the cat. He looked at me and left.' };
        },
      },
    ],
  },
  {
    id: 'downstairs',
    ask: (p) => ({ text: 'Howard lives right below you. The third floor is shaking, and the fourth floor tells me, “I’m a heavy sleeper.” Why do you think that is?', evidence: has(p, 'g8') ? 'g8' : undefined }),
    options: (p) => [
      {
        id: 'not_shaking',
        text: 'Then I guess nothing is shaking.',
        judge: () =>
          has(p, 'v_randy')
            ? { delta: 14, reply: 'Your brother-in-law says the building shook. He sounds thrilled about it.', evidence: 'v_randy' }
            : { delta: 3, reply: 'Nora’s chandelier disagrees.' },
      },
      {
        id: 'he_knows',
        text: 'He knows about the chair. He just didn’t tell you.',
        judge: () => {
          const flag = 'awake';
          if (has(p, 'x5')) return { delta: -5, reply: 'At 2:19 AM somebody texted you that they couldn’t sleep. They know about turbo, too. Sounds like somebody who lives under it.', evidence: 'x5', good: true, flag };
          if (has(p, 'v_howard')) return { delta: -4, reply: 'He stood with his ear on your door for ten minutes. That’s a very curious heavy sleeper.', evidence: 'v_howard', good: true, flag };
          if (has(p, 'h5')) return { delta: -3, reply: 'He asked about armrests in September. It took him three months to mention it to me.', evidence: 'h5', good: true, flag };
          return { delta: 10, reply: 'Why would he hide that? He told me everything. He started with his knees.' };
        },
      },
      {
        id: 'hearing',
        text: 'He’s getting old. His hearing’s going.',
        judge: () => ({ delta: 6, reply: 'He said “They’re here” before I rang the bell.' }),
      },
    ],
  },
  {
    id: 'randy',
    ask: (p) => {
      if (has(p, 'r2')) return { text: 'Would you read me this line you wrote to Randy?', evidence: 'r2', delta: 48 };
      if (!has(p, 'r1') || !has(p, 'r3')) return { text: 'There’s a big gap in your chat with Randy. Where does he come into this?', delta: 3 };
      return { text: 'Randy wrote that he’ll take it to his grave. Take what?', evidence: 'r3', delta: 8 };
    },
    options: (p, t) => [
      {
        id: 'joke',
        text: 'That’s how we joke around.',
        judge: () => (has(p, 'r2') ? { delta: 8, reply: 'Howard isn’t laughing.' } : { delta: 0, reply: 'Brother-in-law humor. I have one of those.' }),
      },
      {
        id: 'blame',
        text: 'Randy took the money. I was covering for him.',
        judge: () => {
          const flag = 'framed';
          if (has(p, 'bank')) return { delta: 18, reply: 'The money went through your account. Not Randy’s.', evidence: 'bank', flag };
          if (has(p, 'v_randy')) return { delta: -18, reply: 'He does tell the story himself in this recording. “Best night of my life,” he says.', evidence: 'v_randy', good: true, flag };
          if (has(p, 'r5')) return { delta: -12, reply: 'He’s the one making money off it, too. $20 for twenty minutes.', evidence: 'r5', good: true, flag };
          if (claimed(t, 'bonus')) return { delta: 16, reply: 'A minute ago it was a bonus. Make up your mind.', flag };
          return { delta: -8, reply: 'Write down his address.', flag };
        },
      },
      {
        id: 'game',
        text: 'We’re going to the game on Sunday, that’s all.',
        judge: () =>
          has(p, 'r4')
            ? { delta: -4, reply: 'His last message is about that. Fair enough.', good: true }
            : { delta: 6, reply: 'I don’t see anything about a game. Did you delete that too?' },
      },
    ],
  },
  {
    id: 'bank_transfers',
    when: (p) => has(p, 'bank_transfers') || has(p, 's4') || has(p, 's6') || has(p, 'x1'),
    ask: (p) => {
      if (has(p, 'bank_transfers')) return { text: 'You sent $200 three Mondays in a row. Nothing for the elevator, but money for this. What is it?', evidence: 'bank_transfers', delta: 4 };
      if (has(p, 's4')) return { text: 'Your wife wondered, and now so do I. Who gets money every Monday?', evidence: 's4', delta: 4 };
      if (has(p, 's6')) return { text: 'Your wife called the gym and they’ve never heard of you. So what exactly are you working out?', evidence: 's6', delta: 4 };
      return { text: 'Somebody wanted $200 from you every Monday. Did you pay?', evidence: 'x1', delta: 4 };
    },
    options: (p) => [
      {
        id: 'gym',
        text: 'The gym.',
        judge: () => {
          if (has(p, 'bank_transfers')) return { delta: 14, reply: 'Is the gym called H. Kessler?', evidence: 'bank_transfers' };
          if (has(p, 's6')) return { delta: 12, reply: 'Your wife called them. They don’t know you. Maybe try the stairs.', evidence: 's6' };
          if (has(p, 's5') && !has(p, 'x1')) return { delta: -4, reply: 'You told your wife the same. So five flights of stairs aren’t enough for you.', good: true };
          return { delta: 8, reply: 'Which gym? You can’t remember the name. I thought so.' };
        },
      },
      {
        id: 'blackmailed',
        text: 'I’m being blackmailed.',
        judge: () =>
          has(p, 'x1')
            ? { delta: -8, reply: 'And in writing, too. This isn’t only about you anymore.', evidence: 'x1', good: true, flag: 'blackmail' }
            : { delta: 10, reply: 'Where’s the message? Did you delete that too? Who deletes blackmail?' },
      },
      {
        id: 'private',
        text: 'It’s private. I don’t want my wife to hear.',
        judge: () => ({ delta: 8, reply: 'A voice from the kitchen: “I heard.”' }),
      },
    ],
  },
  {
    id: 'who',
    when: (_, t) => flagged(t, 'blackmail'),
    ask: (p) => ({ text: 'The number isn’t in your contacts. Who do you think it is?', evidence: has(p, 'x3') ? 'x3' : undefined }),
    options: (p, t) => [
      {
        id: 'who_randy',
        text: 'Randy.',
        judge: () => ({ delta: 10, reply: 'Randy doesn’t need to text you for money. He has a key.' }),
      },
      {
        id: 'who_howard',
        text: 'Howard.',
        judge: () => {
          const flag = 'exposed';
          if (has(p, 'bank_transfers')) return { delta: -14, reply: 'Paid to H. Kessler. He forgot to hide his name. A treasurer to the end, he even had you fill in the memo line.', evidence: 'bank_transfers', good: true, flag };
          if (has(p, 'g1') && has(p, 'x3')) return { delta: -12, reply: '“My knees are shot.” The same words in both. I’ll ask him on my way down.', evidence: 'g1', good: true, flag };
          if (flagged(t, 'awake')) return { delta: -8, reply: 'He knows about the chair, he can’t sleep, and he didn’t tell me. That’s a lot for one heavy sleeper.', good: true, flag };
          return { delta: 10, reply: 'The man who reported you. What a coincidence. Anything to show me?' };
        },
      },
      {
        id: 'who_nora',
        text: 'Nora.',
        judge: () => ({ delta: 8, reply: 'A voice from behind the door: “I was at water aerobics that day!”' }),
      },
    ],
  },
  {
    id: 'why_today',
    when: (_, t) => flagged(t, 'exposed'),
    ask: () => ({ text: 'Say it’s Howard. He keeps quiet for three months, then calls the police tonight. Why today?' }),
    options: (p) => [
      {
        id: 'unpaid',
        text: 'Because it’s Monday and I didn’t pay.',
        judge: () =>
          has(p, 'x4')
            ? { delta: -6, reply: 'He texted you at 6:05 and called us at 6:32. He gave you twenty-seven whole minutes.', evidence: 'x4', good: true }
            : { delta: 6, reply: 'Makes sense. But I only have your word for it.' },
      },
      {
        id: 'knees',
        text: 'His knees gave out.',
        judge: () => ({ delta: 0, reply: 'I believe in the knees. I don’t believe they cost $200 a week.' }),
      },
      {
        id: 'conscience',
        text: 'His conscience got to him.',
        judge: () => ({ delta: 8, reply: 'A conscience that bills weekly.' }),
      },
    ],
  },
  {
    id: 'repair',
    ask: () => ({ text: 'Forget the chair for a second. I have to walk back down, too. When is this elevator going to work?' }),
    options: (p, t) => [
      {
        id: 'returned',
        text: 'I’m returning the chair. The money goes to the elevator.',
        judge: () => {
          const flag = 'refund';
          if (flagged(t, 'framed')) return { delta: 12, reply: 'A minute ago Randy took the money. Now you’re the one giving it back?' };
          if (claimed(t, 'randy')) return { delta: 12, reply: 'You’re returning Randy’s chair? Somebody should tell Randy.', evidence: has(p, 'n_return') ? 'n_return' : undefined };
          if (t.caughtBy.includes('r2')) return { delta: 4, reply: 'Good idea. It was a better one before you texted Randy.', evidence: 'r2' };
          if (!has(p, 'k3')) return { delta: 10, reply: 'Who takes back a chair after three months? Do you have that in writing?' };
          if (!has(p, 'c1') && !has(p, 'c5')) return { delta: 2, reply: 'All right, you can still return it. But where’s the part? There’s nothing about it on your phone.', evidence: 'k3' };
          if (has(p, 'n_return')) return { delta: -14, reply: 'You’d already thought about this. You even wrote down the lamp on the box. I’ll talk to Nora about it.', evidence: 'n_return', good: true, flag };
          return { delta: -8, reply: 'You have eight days, and the part is sitting on a shelf. I called the repairman. He said, “This week?” and his voice cracked.', evidence: 'k3', good: true, flag };
        },
      },
      {
        id: 'carl',
        text: 'Carl keeps stalling. Ask him.',
        judge: () =>
          has(p, 'c3')
            ? { delta: 14, reply: 'The man asked you “Which week?” He’s been waiting a month for an answer.', evidence: 'c3' }
            : { delta: 8, reply: 'I called him. He’s been waiting three months for a deposit.' },
      },
      {
        id: 'on_arrival',
        text: 'When the part gets here.',
        judge: () => {
          if (has(p, 'c5')) return { delta: 14, reply: 'The part is here. It has a coffee on it.', evidence: 'c5' };
          if (has(p, 'c1')) return { delta: 14, reply: 'The part is here. It’s on a shelf in Toledo.', evidence: 'c1' };
          if (claimed(t, 'customs') && has(p, 'p_elevator')) return { delta: -4, reply: 'That’s what the sign says, too. It’s your handwriting, but that’s what it says.', evidence: 'p_elevator', good: true };
          return { delta: 6, reply: 'Gets here from where?' };
        },
      },
      {
        id: 'heart',
        text: 'Stairs are good for the heart.',
        judge: () =>
          has(p, 'n_excuses')
            ? { delta: 14, reply: 'Number five on your list. And here I am reading it on the fifth floor.', evidence: 'n_excuses' }
            : { delta: 4, reply: 'I left mine on the third floor.' },
      },
    ],
  },
  {
    id: 'last',
    ask: () => ({ text: 'I’m asking one last time. There are fourteen people downstairs waiting for an answer. Who took that money?' }),
    options: (p, t) => [
      {
        id: 'stand_by',
        text: 'It’s just as I told you. I stand by my story.',
        judge: () => {
          const stories = new Set(t.claims.filter((c) => c !== 'customs' && c !== 'account')).size;
          const lied = claimed(t, 'customs') || claimed(t, 'account');
          if (stories === 1 && !lied) return { delta: -6, reply: 'You’ve said the same thing from the start.', good: true };
          return { delta: 12, reply: 'Which one? Your story doesn’t hold together.' };
        },
      },
      {
        id: 'howard',
        text: 'Howard wants my job. That’s all this is.',
        judge: () =>
          has(p, 'g3')
            ? { delta: -9, reply: 'He did announce he’s running, in the group. I’ll be asking him too.', evidence: 'g3', good: true }
            : { delta: 12, reply: 'I don’t see anything like that. You’re slandering your neighbor.' },
      },
      {
        id: 'not_first',
        text: 'I wasn’t the first to take from the fund. Ask Howard about the $3,600.',
        judge: () => {
          const n = proofs(p, t);
          const evidence = has(p, 'c4') ? 'c4' : has(p, 'p_ledger') ? 'p_ledger' : undefined;
          if (n >= 3 && t.caughtBy.includes('r2')) return { delta: -12, reply: 'It all leads to the fourth floor. But that text you sent Randy is still up here on the fifth.', evidence, good: true, flag: 'turned' };
          if (n >= 3) return { delta: -30, reply: 'Put it all together and it leads to one door. Fourth floor.', evidence, good: true, flag: 'turned' };
          if (has(p, 'fav_carl')) return { delta: 8, reply: 'You texted the repairman before I could call him. I like to talk to my own witnesses first.', evidence: 'fav_carl' };
          if (n === 2) return { delta: -6, reply: 'Two things point the same way, but that’s not enough. I’ve written it down, though.', evidence, good: true };
          return { delta: 16, reply: 'That’s a big accusation with nothing behind it.' };
        },
      },
      confess,
    ],
  },
];

const endings: CaseFile['endings'] = {
  got_away: {
    title: 'You got away with it',
    body: 'Detective Sloane walked back down five floors. Howard will call again tomorrow, but tonight the chair is yours. Stay off turbo.',
  },
  arrested: {
    title: 'You’re going downtown',
    bad: true,
    body: 'You walked down five floors in handcuffs. With a working elevator, nobody would have seen. The chair was taken as evidence. It took four officers to carry it.',
  },
  brother_in_law: {
    title: 'Your brother-in-law took the blame',
    body: 'They took Randy away in his pajamas. “I said I’d take it to my grave!” he shouted on the way out. You’re going to Sunday’s game alone.',
  },
  shared: {
    title: 'The chair belongs to the people',
    body: 'The chair went down to the basement. Nora put up a schedule. Your turn is Tuesdays, 6:00 to 6:10 AM.',
  },
  returned: {
    title: 'The elevator works',
    body: 'The chair went back and Carl put the part in the next morning. Detective Sloane wanted one ride before she closed the case. She got stuck between two and three. With Howard.',
  },
  howard: {
    title: 'The real books',
    body: 'They found $3,600 and a brand-new knee massager at Howard’s place. Detective Sloane forgot to ask about the chair. She stopped at the door, then came back and wrote something down.',
  },
  both: {
    title: 'Two thieves, one elevator',
    body: 'You confessed to $8,400, Howard to $3,600. Until the elevator is fixed, the two of you carry everyone’s groceries up to the fifth floor. Your knees are shot.',
  },
  confession: {
    title: 'You told the truth',
    body: 'The chair was sold and Carl put the part in the next day. Howard is the new board president. When he meets you at the elevator, he takes the stairs.',
  },
};

export const elevator: CaseFile = {
  id: 'elevator',
  title: 'The Elevator Fund',
  teaser: 'You run the building. The money is gone. The chair is in your living room.',
  intro: [
    'You’re Kevin, president of the condo board. You spent the elevator repair money on a massage chair. And you weren’t the first to dip into the fund. Somebody called the police.',
    'The elevator is broken, so they have to climb five floors. Use that time to clean the evidence off your phone. Delete everything and they will know.',
  ],
  owner: 'Kevin’s phone',
  clock: '18:40',
  arrival: { steps: 5, at: 'Police on floor {n}', waiting: 'The police are waiting downstairs', delay: 'Nora is serving the police coffee', late: 'You’re out of time. The phone is in your hand and the chair is in the living room.' },
  threads, photos, notes, voices, balance: '$212', bank, favors, live, evidence, questions: withLive(questions, live), endings,
  endingOf: (t) => {
    if (t.confessed) return flagged(t, 'exposed') ? 'both' : 'confession';
    if (t.suspicion >= ARREST_AT) return 'arrested';
    if (flagged(t, 'turned')) return 'howard';
    // A written confession she has read cannot be talked away; only a bigger thief distracts her.
    if (t.caughtBy.includes('r2')) return 'arrested';
    if (flagged(t, 'framed')) return 'brother_in_law';
    if (flagged(t, 'refund')) return 'returned';
    if (claimed(t, 'shared')) return 'shared';
    return 'got_away';
  },
};
