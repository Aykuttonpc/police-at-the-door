import { ARREST_AT, claimed, flagged, has, withLive } from '../game/engine.ts';
import type { BankRow, CaseFile, Live, Note, Option, PhoneState, Photo, Question, Talk, Thread, Voice } from '../game/types.ts';

const threads: Thread[] = [
  {
    id: 'group',
    name: 'Right Angle Box Co., 8th Floor',
    sub: '26 people',
    group: true,
    color: '#3F55E0',
    messages: [
      { id: 'g1', from: 'Gordon, Accounting', text: 'Team, there were 38 votes in the box. There are 26 of us. I’m an accountant. I can’t know that and sleep.', time: 'Mon 09:12' },
      { id: 'g2', from: 'me', text: 'Some folks voted remotely, Gordon. By phone.', time: 'Mon 09:40' },
      { id: 'g3', from: 'Gordon, Accounting', text: 'Earl voted. Earl retired six years ago. He raises goats in Vermont.', time: 'Mon 09:44' },
      { id: 'g7', from: 'Gordon, Accounting', text: 'I got 13 votes. Nineteen years in second place. I have nineteen gift cards to a steakhouse that closed.', time: 'Mon 09:45' },
      { id: 'g6', from: 'Diane, HR', text: 'Let’s move on, everyone. The results are in, I have the list, the matter is closed.', time: 'Mon 09:50' },
      { id: 'g4', from: 'Cheryl, Sales', text: 'Someone ate my lasagna out of the break room fridge the night of December 8. It had my name on it. I’ve given it a week.', time: 'Tue 12:35' },
      { id: 'g8', from: 'Gordon, Accounting', text: 'I got the badge logs from security. Four binders. In four years, Paige Toner has never come in and never left.', time: 'Wed 17:05' },
      { id: 'g9', from: 'Cheryl, Sales', text: 'HR left a birthday card on the plant in the lobby. It says “Happy birthday, Fern.”', time: 'Yesterday 10:10' },
      { id: 'g5', from: 'Gordon, Accounting', text: 'I called the police. Nobody cut the cake until they get here. It may be evidence.', time: '18:32' },
    ],
  },
  {
    id: 'kyle',
    name: 'Kyle (intern)',
    sub: 'online',
    color: '#C46A3B',
    messages: [
      { id: 'e1', from: 'Kyle (intern)', text: 'ok all 12 ballots are in the box. told security it was a delivery', time: 'Dec 9' },
      { id: 'e2', from: 'me', text: 'Don’t tell anyone. I filled out all twelve myself.', time: 'Dec 9' },
      { id: 'e3', from: 'Kyle (intern)', text: 'got it. put it down as “filing” in my internship log', time: 'Dec 9' },
      { id: 'e5', from: 'Kyle (intern)', text: 'i got Paige Toner for Secret Santa. found her cubicle. it’s just a printer', time: 'Tue 11:20' },
      { id: 'e6', from: 'Kyle (intern)', text: 'security asked who signed for that delivery. i said Walter Cooler. then i signed it', time: 'Wed 09:40' },
      { id: 'e4', from: 'Kyle (intern)', text: 'everybody’s at the window watching you sit in your parking spot. at least take your coat', time: 'Yesterday 13:20' },
    ],
  },
  {
    id: 'diane',
    name: 'Diane, HR',
    sub: 'on PTO',
    color: '#A8506B',
    messages: [
      { id: 'h1', from: 'Diane, HR', text: 'Todd, staff list attached, 38 people. You count the votes. You’re not a question person.', time: 'Dec 3' },
      { id: 'h2', from: 'me', text: 'Diane, who’s Paige Toner? I’ve never seen her.', time: 'Dec 4' },
      { id: 'h3', from: 'Diane, HR', text: 'She’s in the corner cubicle. She’s shy. Leave it alone.', time: 'Dec 4' },
      { id: 'h4', from: 'Diane, HR', text: 'Don’t show Gordon the list. You like that parking spot, don’t you?', time: 'Wed 10:15' },
      { id: 'h6', from: 'Diane, HR', text: 'I have a position opening up in January. No duties, no badge, full pay. Are you shy?', time: 'Yesterday 16:20' },
      { id: 'h7', from: 'me', text: 'How shy do I have to be?', time: 'Yesterday 16:21' },
      { id: 'h8', from: 'Diane, HR', text: 'Nobody-sees-you-for-four-years shy.', time: 'Yesterday 16:24' },
      { id: 'h5', from: 'Diane, HR', text: 'I hear the police are coming. I’m on PTO.', time: '18:34' },
    ],
  },
  {
    id: 'earl',
    name: 'Earl (retired)',
    sub: 'last seen 5:55 PM',
    color: '#5B6C8F',
    messages: [
      { id: 'r1', from: 'Earl (retired)', text: 'Son, the system says I still work there. Says I get a direct deposit every month, too. Not to me, I don’t. So who’s getting it?', time: 'Dec 2' },
      { id: 'r2', from: 'me', text: 'I’ll ask Diane about it, Earl.', time: 'Dec 2' },
      { id: 'r3', from: 'Earl (retired)', text: 'They tell me I voted for Employee of the Year. Who’d I go with?', time: 'Tue 16:05' },
    ],
  },
  {
    id: 'mug',
    name: 'MUGTOWN',
    sub: 'business account',
    color: '#7A6A52',
    messages: [
      { id: 'k1', from: 'MUGTOWN', text: 'Dear TODD BAKER, your 64-ounce “TODD, EMPLOYEE OF THE YEAR” mug is ready.', time: 'Dec 5' },
      { id: 'k2', from: 'MUGTOWN', text: 'Personalized items can’t be returned. Even if you don’t win.', time: 'Dec 5' },
    ],
  },
  {
    id: 'dealership',
    name: 'Big Ron’s Auto',
    sub: 'business account',
    color: '#8C4A3A',
    messages: [
      { id: 'f1', from: 'Big Ron’s Auto', text: 'I can hold the car till the 12th, buddy. What’s gonna change by then?', time: 'Dec 4' },
      { id: 'f2', from: 'me', text: 'I’m coming into $5,000 on the 10th.', time: 'Dec 4' },
      { id: 'f3', from: 'Big Ron’s Auto', text: 'Got your down payment. Congrats! Bring your license when you pick it up.', time: 'Dec 12' },
      { id: 'f4', from: 'me', text: 'I’ll have to get one first.', time: 'Dec 12' },
    ],
  },
  {
    id: 'mom',
    name: 'Mom',
    sub: 'on the porch',
    color: '#3B4550',
    messages: [
      { id: 'm1', from: 'Mom', text: 'Employee of the Year! I told the whole street. Brenda’s son has never even been Employee of the Month.', time: 'Dec 10' },
      { id: 'm2', from: 'me', text: 'It’s not a big deal, Mom. The office just likes me.', time: 'Dec 10' },
      { id: 'm3', from: 'Mom', text: 'You don’t have a car. What do you do with a parking spot?', time: 'Dec 11' },
      { id: 'm4', from: 'me', text: 'I sit in it, Mom.', time: 'Dec 11' },
      { id: 'm5', from: 'Mom', text: 'How many people voted for you? They’re all getting thank-you cards.', time: 'Dec 14' },
      { id: 'm6', from: 'me', text: 'Fourteen, Mom. I’ll tell twelve of them myself.', time: 'Dec 14' },
    ],
  },
];

const photos: Photo[] = [
  { id: 'p_parking', title: 'My spot', detail: 'December 11. Your lawn chair in front of the Employee of the Year sign. Your caption: “Not sharing.”' },
  { id: 'p_ballots', title: 'The last twelve', detail: 'December 8, 11:52 PM. Twelve ballots, twelve names, one purple pen.' },
  { id: 'p_mug', title: 'It’s here!', detail: 'December 5. A 64-ounce mug: “TODD, EMPLOYEE OF THE YEAR”. The winner was announced on December 9.' },
  { id: 'p_cubicle', title: 'Corner cubicle', detail: 'December 15. The nameplate says “Paige Toner”. The only thing on the desk is a printer.' },
  { id: 'p_lasagna', title: 'Midnight snack', detail: 'December 8, 11:58 PM. The lid says “CHERYL’S. DO NOT TOUCH!” The container is empty.' },
  { id: 'p_cake', title: 'The cake', detail: 'Today. It says “CONGRATS 8TH FLOOR”. Your name didn’t fit.' },
];

const notes: Note[] = [
  { id: 'n_math', title: 'Vote math', body: 'Gordon: 13\nCheryl: 11\nMe: 2\nNeeded: 12\nNames on the list I don’t know: 12\nMeant to be.' },
  { id: 'n_speech', title: 'Acceptance speech', body: '1. Look surprised\n2. Say “I did not see this coming”\n3. Don’t look at Gordon\n4. If they ask who counted, cough' },
  { id: 'n_ghosts', title: 'Who are these people?', body: 'Paige Toner: desk has a printer on it\nFern Potts: the plant in the lobby\nWalter Cooler: the water cooler\nThe other nine left years ago.\nAll of them get paid every month. Anyone I ask will ask about the votes.' },
  { id: 'n_letter', title: 'Letter to Gordon', body: 'Dear Gordon,\nThe award should be yours.\nThe money should be yours.\nWe can talk about the parking spot.' },
  { id: 'n_card', title: 'Thank-you card', body: 'Dear Paige,\nThank you for your vote.\nWe couldn’t print without you.' },
  { id: 'n_offer', title: 'Diane’s offer', body: 'Pro: still get paid\nPro: no meetings\nCon: no parking spot\nCon: no me' },
];

const voices: Voice[] = [
  { id: 'v_kyle', from: 'Kyle (intern)', length: '0:12', text: '“So, the printer keeps a log. December 8, 11:40 PM, twelve blank ballots, and it’s got your name on it. I unplugged it. Then I plugged it back in and it printed the log again.”' },
  { id: 'v_diane', from: 'Diane, HR', length: '0:13', text: '“Todd, hi. I’m bringing on two new hires in January. Don’t be surprised if you never see them. One is Phil Cabinet. I’m still working on a name for the other one.”' },
  { id: 'v_mom', from: 'Mom', length: '0:09', text: '“Honey, write a thank-you note to every person who voted for you. By hand. Drop them off at their houses if you have to.”' },
  { id: 'v_gordon', from: 'Gordon, Accounting', length: '0:14', text: '“Todd, it’s Gordon. I’m saving you a corner piece of the cake. Also, I had the twelve ballots blown up and put them on my living room wall. I had the weekend free.”' },
];

const bank: BankRow[] = [
  { id: 'a1', date: 'Dec 5', title: 'MUGTOWN', note: '64-ounce mug', amount: '−$89' },
  { id: 'a7', date: 'Dec 7', title: 'PAPER & MORE', note: 'Purple pens, 12-pack', amount: '−$14' },
  { id: 'a2', date: 'Dec 10', title: 'RIGHT ANGLE BOX CO.', note: 'Direct deposit: Employee of the Year', amount: '+$5,000' },
  { id: 'a3', date: 'Dec 11', title: 'PATIO BARN', note: 'Lawn chair, umbrella', amount: '−$140' },
  { id: 'a4', date: 'Dec 12', title: 'BIG RON’S AUTO', note: 'Down payment, car', amount: '−$4,500' },
  { id: 'a8', date: 'Dec 15', title: 'PAPER & MORE', note: 'Thank-you cards, 12-pack', amount: '−$11' },
  { id: 'a5', date: 'Dec 16', title: 'PAIGE TONER', note: 'Memo: thank you', amount: '+$300' },
  { id: 'a6', date: 'Dec 17', title: 'PAIGE TONER', note: 'Memo: thank you again', amount: '+$300' },
];

const live: Live[] = [
  {
    id: 'new_mom', thread: 'mom', from: 'Mom',
    text: 'The neighbors want to know what color your car is. I said tasteful. What color is it?',
    answers: [
      { id: 'new_mom_a', text: 'White, Mom. I picked it out last month.', reads: [
        { question: 'votes', option: 'popular', delta: 14, reply: 'You were surprised. You picked out the car last month. The vote was this month.' },
        { question: 'car', option: 'confidence', delta: 12, reply: 'You had the color picked out a month early. That’s not faith. That’s an order.' },
      ] },
      { id: 'new_mom_b', text: 'What car, Mom?', reads: [
        { question: 'votes', option: 'popular', delta: -4, reply: 'You asked your own mother, “What car?” All right. You do surprise easily.', good: true },
        { question: 'car', option: 'for_mom', delta: -7, reply: '“What car, Mom?” You kept the surprise. I’d hate to be the one who ruins it.', good: true },
      ] },
    ],
  },
  {
    id: 'new_kyle', thread: 'kyle', from: 'Kyle (intern)',
    text: 'the detective wants to see the ballot box. which one do i show',
    reads: [
      { question: 'votes', option: 'miscount', delta: 16, reply: 'Your intern asked which ballot box to show me. Which one did you count twice?' },
    ],
    answers: [
      { id: 'new_kyle_a', text: 'There’s only one box, Kyle.', reads: [
        { question: 'kyle', option: 'training', delta: -6, reply: '“There’s only one box, Kyle.” Well, that’s the lesson. He was taking notes.', good: true },
        { question: 'votes', option: 'miscount', delta: -3, reply: 'You told the intern there’s only one box. I suppose one box can be counted twice.', good: true },
      ] },
      { id: 'new_kyle_b', text: 'Not the one in the closet.', reads: [
        { question: 'kyle', option: 'training', delta: 14, reply: '“Not the one in the closet.” What week of the training was that?' },
        { question: 'votes', option: 'miscount', delta: 18, reply: 'You didn’t count one box twice. You counted two boxes. One was in the closet.' },
        { question: 'votes', option: 'given_list', delta: 10, reply: 'Forget the list. Let’s start with the box in the closet.' },
      ] },
    ],
  },
  {
    id: 'new_diane', thread: 'diane', from: 'Diane, HR',
    text: 'Paige Toner is out sick today. If anyone asks, that’s what you heard.',
    reads: [
      { question: 'records', option: 'hr', delta: -4, reply: 'Diane just texted you that Paige Toner is out sick. While on PTO. I’ll ask her about that.', good: true },
    ],
    answers: [
      { id: 'new_diane_a', text: 'Oh no. Tell her to feel better.', reads: [
        { question: 'pens', option: 'paige', delta: -6, reply: 'You told her to feel better. You don’t do that for somebody who isn’t real. I’ll want the doctor’s note.', good: true },
        { question: 'who', option: 'who_ghost', delta: 12, reply: 'The one you just told to feel better? That’s who doesn’t exist?' },
      ] },
      { id: 'new_diane_b', text: 'What’s she got, a paper jam?', reads: [
        { question: 'pens', option: 'paige', delta: 17, reply: 'You asked if she had a paper jam. If that’s the diagnosis, she didn’t fill out any ballots.' },
        { question: 'who', option: 'who_ghost', delta: -13, reply: 'You asked if it was a paper jam. Diane never answered. I’d say she’s the one who’s jammed.', good: true },
      ] },
    ],
  },
];

const favors: CaseFile['favors'] = {
  earl: { sent: 'Earl, if anyone asks, you gave me your vote over the phone.', replyFrom: 'Earl (retired)', reply: 'Consider it given, son. Did we win?' },
  diane: { sent: 'Diane, if anyone asks about Paige Toner, say she’s on PTO.', replyFrom: 'Diane, HR', reply: 'She’s on PTO. So am I.' },
  group: { sent: 'Great news! I’m sharing the award with the whole floor. We’ll take turns with the parking spot, too.', replyFrom: 'Cheryl, Sales', reply: 'I’ll take Fridays. This doesn’t settle the lasagna.' },
  kyle: { sent: 'Kyle, if the police ask, show them Paige Toner’s desk.', replyFrom: 'Kyle (intern)', reply: 'will do. also found a pay stub for Fern Potts. it was under the plant' },
};

/** What the officer reads out when a kept item comes up. */
const evidence: CaseFile['evidence'] = {
  g2: { where: 'Office group chat', text: '“Some folks voted remotely.”' },
  g3: { where: 'Office group chat', text: '“Earl voted. He raises goats in Vermont.” Gordon' },
  g4: { where: 'Office group chat', text: '“Someone ate my lasagna the night of December 8.” Cheryl' },
  g7: { where: 'Office group chat', text: '“Nineteen years in second place.” Gordon' },
  g6: { where: 'Office group chat', text: '“I have the list, the matter is closed.” Diane' },
  g8: { where: 'Office group chat', text: '“In four years, Paige Toner has never come in and never left.” Gordon' },
  g9: { where: 'Office group chat', text: '“HR left a birthday card on the plant in the lobby.” Cheryl' },
  e1: { where: 'Kyle (intern)', text: '“all 12 ballots are in the box. told security it was a delivery”' },
  e2: { where: 'Your message to Kyle', text: '“Don’t tell anyone. I filled out all twelve myself.”' },
  e4: { where: 'Kyle (intern)', text: '“at least take your coat”' },
  e5: { where: 'Kyle (intern)', text: '“found her cubicle. it’s just a printer”' },
  e6: { where: 'Kyle (intern)', text: '“i said Walter Cooler. then i signed it”' },
  h1: { where: 'Diane, HR', text: '“Staff list attached, 38 people. You count the votes.”' },
  h2: { where: 'Your message to Diane', text: '“Who’s Paige Toner? I’ve never seen her.”' },
  h3: { where: 'Diane, HR', text: '“She’s shy. Leave it alone.”' },
  h4: { where: 'Diane, HR', text: '“You like that parking spot, don’t you?”' },
  h5: { where: 'Diane, HR', text: '“I hear the police are coming. I’m on PTO.”' },
  h6: { where: 'Diane, HR', text: '“No duties, no badge, full pay.”' },
  h7: { where: 'Your message to Diane', text: '“How shy do I have to be?”' },
  r1: { where: 'Earl (retired)', text: '“Says I get a direct deposit every month, too. Not to me, I don’t.”' },
  r2: { where: 'Your message to Earl', text: '“I’ll ask Diane about it.”' },
  r3: { where: 'Earl (retired)', text: '“They tell me I voted. Who’d I go with?”' },
  k1: { where: 'MUGTOWN, December 5', text: 'Your “TODD, EMPLOYEE OF THE YEAR” mug is ready.' },
  k2: { where: 'MUGTOWN, December 5', text: '“Can’t be returned. Even if you don’t win.”' },
  f2: { where: 'Your message to Big Ron’s, December 4', text: '“I’m coming into $5,000 on the 10th.”' },
  f4: { where: 'Your message to Big Ron’s', text: '“I’ll have to get one first.”' },
  m1: { where: 'Mom', text: '“I told the whole street.”' },
  m3: { where: 'Mom', text: '“You don’t have a car. What do you do with a parking spot?”' },
  m6: { where: 'Your message to Mom', text: '“I’ll tell twelve of them myself.”' },
  p_parking: { where: 'Photos', text: '“Not sharing.”' },
  p_ballots: { where: 'Photos', text: 'Twelve ballots, one purple pen. December 8, 11:52 PM' },
  p_mug: { where: 'Photos', text: 'Photo of the mug. December 5' },
  p_cubicle: { where: 'Photos', text: 'Nameplate: “Paige Toner”. On the desk: a printer' },
  p_lasagna: { where: 'Photos', text: '“CHERYL’S. DO NOT TOUCH!” December 8, 11:58 PM' },
  p_cake: { where: 'Photos', text: 'On the cake: “CONGRATS 8TH FLOOR”' },
  n_math: { where: 'Notes', text: '“Needed: 12. Names on the list I don’t know: 12. Meant to be.”' },
  n_speech: { where: 'Notes', text: '“Acceptance speech: 1. Look surprised”' },
  n_ghosts: { where: 'Notes', text: '“Fern Potts: the plant in the lobby. Walter Cooler: the water cooler.”' },
  n_letter: { where: 'Notes', text: '“Dear Gordon, the award should be yours.”' },
  n_card: { where: 'Notes', text: '“Dear Paige, thank you for your vote.”' },
  n_offer: { where: 'Notes', text: '“Pro: no meetings. Con: no me.”' },
  v_kyle: { where: 'Kyle’s voice message', text: '“The printer keeps a log. Twelve blank ballots, and it’s got your name on it.”' },
  v_diane: { where: 'Diane’s voice message', text: '“I’m bringing on two new hires. Don’t be surprised if you never see them.”' },
  v_mom: { where: 'Mom’s voice message', text: '“Write a thank-you note to every person who voted for you.”' },
  v_gordon: { where: 'Gordon’s voice message', text: '“I had the twelve ballots blown up and put them on my living room wall.”' },
  bank: { where: 'Bank', text: 'December 5, MUGTOWN. 64-ounce mug: $89' },
  bank_paige: { where: 'Bank', text: 'Two transfers, $300 each. From: PAIGE TONER' },
  bank_dealer: { where: 'Bank', text: 'December 10, award: +$5,000. December 12, BIG RON’S AUTO: −$4,500' },
  bank_pens: { where: 'Bank', text: 'December 7, PAPER & MORE. Purple pens, 12-pack' },
  bank_cards: { where: 'Bank', text: 'December 15, PAPER & MORE. Thank-you cards, 12-pack' },
  bank_chair: { where: 'Bank', text: 'December 11, PATIO BARN. Lawn chair, umbrella' },
  fav_earl: { where: 'Your message to Earl, just now', text: '“If anyone asks, you gave me your vote over the phone.”' },
  fav_diane: { where: 'Your message to Diane, just now', text: '“If anyone asks about Paige Toner, say she’s on PTO.”' },
  fav_group: { where: 'Office group chat, just now', text: '“I’m sharing the award with the whole floor.”' },
  fav_kyle: { where: 'Your message to Kyle, just now', text: '“If the police ask, show them Paige Toner’s desk.”' },
  new_mom: { where: 'Mom, just now', text: '“The neighbors want to know what color your car is. I said tasteful. What color is it?”' },
  new_mom_a: { where: 'Your message to Mom, just now', text: '“White, Mom. I picked it out last month.”' },
  new_mom_b: { where: 'Your message to Mom, just now', text: '“What car, Mom?”' },
  new_kyle: { where: 'Kyle, just now', text: '“the detective wants to see the ballot box. which one do i show”' },
  new_kyle_a: { where: 'Your message to Kyle, just now', text: '“There’s only one box, Kyle.”' },
  new_kyle_b: { where: 'Your message to Kyle, just now', text: '“Not the one in the closet.”' },
  new_diane: { where: 'Diane, just now', text: '“Paige Toner is out sick today. If anyone asks, that’s what you heard.”' },
  new_diane_a: { where: 'Your message to Diane, just now', text: '“Oh no. Tell her to feel better.”' },
  new_diane_b: { where: 'Your message to Diane, just now', text: '“What’s she got, a paper jam?”' },
};

/** Independent signs that someone has been paying people who aren't there. */
const proofs = (p: PhoneState, t: Talk): number =>
  [has(p, 'r1'), has(p, 'v_diane'), flagged(t, 'exposed'), flagged(t, 'offer'), p.favor === 'kyle'].filter(Boolean).length;

const GROUP = ['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8', 'g9'];

const confess: Option = {
  id: 'confession',
  text: 'I did it. I wrote all twelve votes.',
  judge: (p) =>
    has(p, 'n_letter')
      ? { delta: -20, reply: 'You even wrote Gordon a letter. The parking part needs work, but your heart was in it.', evidence: 'n_letter', good: true, confess: true }
      : { delta: 0, reply: 'Eight floors, and I finally found somebody who tells the truth.', confess: true },
};

const questions: Question[] = [
  {
    id: 'phone',
    ask: (p) => {
      const n = p.deleted.length;
      if (n >= 26)
        return { text: 'That elevator stopped at every floor, so I’m short on patience. Your phone looks like it just came out of the box. You deleted {n} things tonight. Why?', n, delta: 42 };
      if (GROUP.some((id) => !has(p, id)))
        return { text: 'That elevator stopped at every floor, so I’m short on patience. You deleted messages from the office chat. Gordon printed all of them, hole-punched them and put them in a binder. What did you delete?', delta: 18 };
      if (n > 0) return { text: 'That elevator stopped at every floor, so I’m short on patience. “Recently Deleted: {n}.” All from tonight. What did you delete?', n };
      return { text: 'That elevator stopped at every floor, and you still didn’t delete a thing. Either you’re very honest or you were in a meeting. Which is it?' };
    },
    options: (p) =>
      p.deleted.length === 0
        ? [
            { id: 'honest', text: 'I’ve got nothing to hide.', judge: () => ({ delta: -5, reply: 'I’d expect that from the Employee of the Year. We’ll see.' }) },
            { id: 'meeting', text: 'I was in a meeting.', judge: () => ({ delta: 3, reply: 'I’m sorry for your loss.' }) },
          ]
        : [
            {
              id: 'storage',
              text: 'My phone was out of storage.',
              judge: () =>
                p.deleted.length >= 8
                  ? { delta: 10, reply: 'Your mug holds 64 ounces. Nothing’s ever big enough for you, is it?' }
                  : { delta: 0, reply: 'Could be. Mine’s full of pictures of paperwork.' },
            },
            {
              id: 'deleted_nothing',
              text: 'I didn’t delete anything.',
              judge: () => ({ delta: 18, reply: 'The number’s right there on the screen, Todd. Is this how you counted the votes?' }),
            },
            {
              id: 'surprise',
              text: 'I’m planning a surprise for my mom. That’s what I deleted.',
              judge: () =>
                has(p, 'm1') && has(p, 'm2')
                  ? { delta: -5, reply: 'You kept your texts with your mother. All right, I’ll buy it.', good: true }
                  : { delta: 12, reply: 'You deleted your mother, too. She called the precinct. She’d like you to text her back.' },
            },
          ],
  },
  {
    id: 'votes',
    ask: () => ({ text: 'Twenty-six people work on this floor. There were 38 votes in the box. Walk me through that.' }),
    options: (p) => [
      {
        id: 'remote',
        text: 'We have twelve people working remotely.',
        judge: () => {
          const claim = 'remote';
          if (has(p, 'n_math')) return { delta: 30, reply: '“Names on the list I don’t know: 12.” Sounds like a close team.', evidence: 'n_math', claim };
          if (has(p, 'g3')) return { delta: 20, reply: 'Earl is retired. He raises goats. Do the goats dial in, too?', evidence: 'g3', claim };
          return { delta: 8, reply: 'Then I’ll need twelve phone numbers. I’m calling all of them Monday.', claim };
        },
      },
      {
        id: 'miscount',
        text: 'I messed up the count. I must’ve counted some twice.',
        judge: () => {
          const claim = 'miscount';
          return has(p, 'p_ballots')
            ? { delta: 28, reply: 'You took a picture of the mix-up. Around midnight. You lined them up nicely.', evidence: 'p_ballots', claim }
            : { delta: 14, reply: 'Twelve extra votes, and all twelve were for you. That’s a lucky mistake.', claim };
        },
      },
      {
        id: 'given_list',
        text: 'The list I was given had 38 people on it.',
        judge: () => {
          if (has(p, 'h1')) return { delta: -10, reply: 'Diane sent it, all right. Thirty-eight people. So where do the other twelve sit?', evidence: 'h1', good: true };
          if (has(p, 'n_ghosts')) return { delta: 4, reply: 'You thought it was odd enough to write down, but not to mention. Why’s that?', evidence: 'n_ghosts' };
          if (has(p, 'g6')) return { delta: -4, reply: 'Diane told the whole group “I have the list.” Then I know who to ask.', evidence: 'g6', good: true };
          return { delta: 12, reply: 'I called Diane. She said “I’m on PTO” and hung up. So where’s this list?' };
        },
      },
      {
        id: 'popular',
        text: 'People like me. I was surprised, too.',
        judge: () => {
          if (has(p, 'n_speech')) return { delta: 22, reply: '“Look surprised.” That’s item one in your speech.', evidence: 'n_speech' };
          if (has(p, 'k2')) return { delta: 14, reply: 'Even the mug people wrote “even if you don’t win.” They were ready to be surprised. You weren’t.', evidence: 'k2' };
          if (has(p, 'm1')) return { delta: -3, reply: 'Your mother agrees. She doesn’t get a vote, but go on.', evidence: 'm1', good: true };
          return { delta: 8, reply: 'I asked four people about you on the way in. Two of them said, “Which one’s Todd?”' };
        },
      },
      confess,
    ],
  },
  {
    id: 'pens',
    ask: (p) => {
      if (has(p, 'k1')) return { text: 'Your mug was ready December 5. The winner was announced December 9. And twelve ballots are in the same purple ink. Who wrote these?', evidence: 'k1', delta: 10 };
      if (has(p, 'p_mug')) return { text: 'You took a picture of your winner’s mug four days before you won. And twelve ballots are in the same purple ink. Who wrote these?', evidence: 'p_mug', delta: 8 };
      if (has(p, 'bank')) return { text: 'You paid for your winner’s mug four days before you won. And twelve ballots are in the same purple ink. Who wrote these?', evidence: 'bank', delta: 8 };
      return { text: 'Twelve ballots, same purple ink, same handwriting. And there’s a purple pen behind your ear. Who wrote these?' };
    },
    options: (p) => [
      {
        id: 'by_phone',
        text: 'They voted over the phone. I just wrote it down for them.',
        judge: () => {
          const claim = 'by_phone';
          if (has(p, 'fav_earl')) return { delta: 28, reply: 'You texted Earl his answer just now. I can see it.', evidence: 'fav_earl', claim };
          if (has(p, 'r3')) return { delta: 24, reply: 'Earl is asking you who he voted for. That’s not how voting works.', evidence: 'r3', claim };
          if (has(p, 'n_math')) return { delta: 22, reply: 'So you worked out how many votes you needed, and then exactly that many people called?', evidence: 'n_math', claim };
          if (p.favor === 'earl') return { delta: -14, reply: 'I called Earl. He said, “Sure did. Did we win?” There was a goat on the line, but I’ll take it.', good: true, claim };
          if (has(p, 'g2')) return { delta: -8, reply: 'That’s what you told the group on Monday. It matches.', evidence: 'g2', good: true, claim };
          return { delta: 8, reply: 'Twelve people. Twelve phone calls. I’m writing that down.', claim };
        },
      },
      {
        id: 'paige',
        text: 'Paige Toner wrote them. Corner cubicle.',
        judge: () => {
          const claim = 'paige';
          if (has(p, 'fav_diane')) return { delta: 28, reply: 'You just texted Diane to say Paige is on PTO.', evidence: 'fav_diane', claim };
          if (has(p, 'p_cubicle')) return { delta: 24, reply: 'That’s a printer, Todd. It has a nameplate.', evidence: 'p_cubicle', claim };
          if (has(p, 'e5')) return { delta: 20, reply: 'Your intern went to that desk. Nobody there but a printer.', evidence: 'e5', claim };
          if (p.favor === 'diane') return { delta: -14, reply: 'I called Diane. She says Paige is on PTO. Diane’s on PTO, too. She was whispering from the stairwell.', good: true, claim };
          if (has(p, 'h3')) return { delta: -8, reply: 'Diane did say she’s shy. It’s always the quiet ones.', evidence: 'h3', good: true, claim };
          return { delta: 14, reply: 'There’s nobody at that desk. There’s a printer, and it wants paper.', claim };
        },
      },
      {
        id: 'shared',
        text: 'Doesn’t matter who wrote them. The award belongs to the whole floor.',
        judge: () => {
          const claim = 'shared';
          if (has(p, 'p_parking')) return { delta: 22, reply: 'The whole floor, huh? Read me the caption on this photo.', evidence: 'p_parking', claim };
          if (has(p, 'fav_group')) return { delta: 18, reply: 'You got generous while I was in the elevator.', evidence: 'fav_group', claim };
          if (p.favor === 'group') return { delta: -16, reply: 'They’re in the conference room drawing names for the parking spot. They offered me a slip. Now I get it.', good: true, claim };
          if (has(p, 'p_cake')) return { delta: -8, reply: 'Your name’s not on the cake. It just says “8TH FLOOR”. Strange, but it fits.', evidence: 'p_cake', good: true, claim };
          return { delta: 12, reply: 'Does the floor know that?', claim };
        },
      },
    ],
  },
  {
    id: 'car',
    when: (p) => has(p, 'f2') || has(p, 'f4') || has(p, 'bank'),
    ask: (p) => {
      if (has(p, 'f2')) return { text: 'On December 4 you told a car dealer you were coming into $5,000 on the 10th. The winner was announced on the 9th. How’d you know?', evidence: 'f2', delta: 8 };
      if (has(p, 'bank')) return { text: 'The prize money came in on the 10th. On the 12th it went to a car dealer. There’s a lawn chair in your spot. Where’s the car?', evidence: 'bank_dealer' };
      return { text: 'You’ve been texting a car dealer. There’s a lawn chair in your spot. Where’s the car?', evidence: 'f4' };
    },
    options: (p) => [
      {
        id: 'license',
        text: 'I don’t have a license. It’s still at the dealer.',
        judge: () =>
          has(p, 'f4')
            ? { delta: -6, reply: 'First the parking spot, then the car, then the license. You do everything backwards, don’t you?', evidence: 'f4', good: true }
            : { delta: 5, reply: 'They sold a car to a man with no license. That’s a separate form.' },
      },
      {
        id: 'confidence',
        text: 'I believed in myself.',
        judge: () => {
          if (has(p, 'n_math')) return { delta: 12, reply: '“Me: 2.” You believed in yourself, and then you did the math.', evidence: 'n_math' };
          if (has(p, 'f2')) return { delta: 5, reply: 'Down to the dollar. And the day.', evidence: 'f2' };
          return { delta: 0, reply: 'And it only cost you $4,500. Some people pay more for a seminar.' };
        },
      },
      {
        id: 'for_mom',
        text: 'The car’s a surprise for my mom.',
        judge: () => {
          if (has(p, 'm3')) return { delta: 8, reply: 'She wrote “You don’t have a car.” So far she’s right.', evidence: 'm3' };
          if (has(p, 'm1')) return { delta: -5, reply: 'She told the whole street about the award. If a car shows up, the street’s going to move.', evidence: 'm1', good: true };
          return { delta: 6, reply: 'I called her. She doesn’t have a license either. It runs in the family.' };
        },
      },
    ],
  },
  {
    id: 'night',
    ask: () => ({ text: 'The badge log has you here on December 8 at 11:40 PM. What’s a cardboard emergency?' }),
    options: (p, t) => [
      {
        id: 'overtime',
        text: 'I was working late.',
        judge: () => {
          if (has(p, 'v_kyle')) return { delta: 20, reply: 'So was the printer. It ran off twelve blank ballots.', evidence: 'v_kyle' };
          if (has(p, 'bank')) return { delta: 10, reply: 'You bought twelve purple pens the day before. So you bring your own supplies to work late.', evidence: 'bank_pens' };
          return { delta: -3, reply: 'And I bet they didn’t pay you for it. Same here.', good: true };
        },
      },
      {
        id: 'lasagna',
        text: 'I ate Cheryl’s lasagna.',
        judge: () => {
          if (has(p, 'p_lasagna')) return { delta: -14, reply: 'Somebody in the conference room just yelled “I KNEW IT!” That covers the night of the eighth. Cheryl is your problem.', evidence: 'p_lasagna', good: true };
          if (has(p, 'g4')) return { delta: -6, reply: 'Cheryl says it was that night. It’s shameful, but the timing works.', evidence: 'g4', good: true };
          return { delta: 14, reply: 'Nobody volunteers a lasagna. Where’s the container?' };
        },
      },
      {
        id: 'plants',
        text: 'I was watering the plants.',
        judge: () => ({ delta: 10, reply: 'They’re plastic.' }),
      },
      {
        id: 'helping',
        text: 'I was helping Paige Toner.',
        judge: () =>
          claimed(t, 'paige')
            ? { delta: 4, reply: 'Yours is the only badge in the log. I guess she never goes home.' }
            : { delta: 12, reply: 'Paige Toner? That’s a new one. Let me write that down.' },
      },
    ],
  },
  {
    id: 'kyle',
    ask: (p) => {
      if (has(p, 'e2')) return { text: 'Would you read me this text you sent the intern? Out loud.', evidence: 'e2', delta: 48 };
      if (has(p, 'e1')) return { text: 'The intern put twelve ballots in the box and told security it was a delivery. What’s that about?', evidence: 'e1', delta: 18 };
      if (has(p, 'fav_kyle')) return { text: 'You just texted the intern what to show me. Am I getting a tour?', evidence: 'fav_kyle', delta: 12 };
      if (has(p, 'e3')) return { text: 'The intern put something down as “filing”. The start of the chat is missing. What did the kid file?', delta: 3 };
      return { text: 'There’s a big hole in your chat with the intern. How’s the kid mixed up in this?', delta: 6 };
    },
    options: (p, t) => [
      {
        id: 'training',
        text: 'It was a learning experience. He learned how elections work.',
        judge: () => (has(p, 'e1') || has(p, 'e2') ? { delta: 8, reply: 'He sure did.' } : { delta: 0, reply: 'Ours has been learning coffee for six months.' }),
      },
      {
        id: 'blame',
        text: 'Paige Toner did it. I was covering for her.',
        judge: () => {
          const flag = 'framed';
          if (has(p, 'p_cubicle')) return { delta: 20, reply: 'You were covering the printer? Against what, dust?', evidence: 'p_cubicle', flag };
          if (has(p, 'bank_paige')) return { delta: 16, reply: 'And she sent you $600. Was that the going rate?', evidence: 'bank_paige', flag };
          if (claimed(t, 'by_phone')) return { delta: 16, reply: 'A minute ago they voted over the phone. Pick one.', flag };
          if (has(p, 'h3')) return { delta: -12, reply: 'Diane told you to leave it alone. So you’re not the only one covering for her.', evidence: 'h3', good: true, flag };
          return { delta: -6, reply: 'Last name Toner. I won’t ask what department.', flag };
        },
      },
      {
        id: 'parking',
        text: 'I sit in my parking spot. That’s all we talked about.',
        judge: () => {
          if (has(p, 'e4')) return { delta: -4, reply: 'He reminded you to take your coat. Good kid.', evidence: 'e4', good: true };
          if (has(p, 'bank')) return { delta: -2, reply: 'You bought the lawn chair, and it came with an umbrella. That part I believe.', evidence: 'bank_chair', good: true };
          return { delta: 6, reply: 'I don’t see a word about parking. Did you delete that, too?' };
        },
      },
    ],
  },
  {
    id: 'card',
    when: (p) => has(p, 'n_card') || has(p, 'm6') || has(p, 'v_mom'),
    ask: (p) => {
      if (has(p, 'm6')) return { text: 'You told your mother you got fourteen votes. Then you wrote, “I’ll tell twelve of them myself.” Did you?', evidence: 'm6', delta: 8 };
      if (has(p, 'n_card')) return { text: 'There’s a thank-you card in your notes that starts “Dear Paige.” Did you thank the people who voted for you?', evidence: 'n_card', delta: 3 };
      return { text: 'Your mother wants you to thank every person who voted for you. Did you?', evidence: 'v_mom' };
    },
    options: (p, t) => [
      {
        id: 'thanked',
        text: 'I did. I went to every house.',
        judge: () => {
          if (has(p, 'bank')) return { delta: 12, reply: 'Fourteen votes, twelve cards. Nothing for the two real people?', evidence: 'bank_cards' };
          if (claimed(t, 'remote')) return { delta: 9, reply: 'Earl’s in Vermont. Did you take the lawn chair?' };
          return { delta: 6, reply: 'Write down the addresses. I’d like to thank them too.' };
        },
      },
      {
        id: 'embarrassed',
        text: 'Not yet. I was embarrassed.',
        judge: () =>
          has(p, 'v_mom')
            ? { delta: -6, reply: '“Every person who voted for you.” She says it like she knows. My mother does that too.', evidence: 'v_mom', good: true }
            : { delta: 3, reply: 'People who embarrass easily don’t order a 64-ounce mug.' },
      },
      {
        id: 'on_desk',
        text: 'I left Paige Toner’s card on her desk.',
        judge: () => {
          if (!claimed(t, 'paige')) return { delta: 9, reply: 'I looked at that desk. No card. No Paige.' };
          if (has(p, 'n_card')) return { delta: -9, reply: '“We couldn’t print without you.” That’s warm. You don’t write that to someone who doesn’t exist.', evidence: 'n_card', good: true };
          return { delta: -3, reply: 'Your story hasn’t moved. Neither has Paige.', good: true };
        },
      },
    ],
  },
  {
    id: 'bank_paige',
    when: (p) => has(p, 'bank_paige') || has(p, 'h4') || has(p, 'n_ghosts'),
    ask: (p) => {
      if (has(p, 'bank_paige')) return { text: '$300 on Wednesday, $300 on Thursday, both from Paige Toner. Who’s your generous friend?', evidence: 'bank_paige', delta: 4 };
      if (has(p, 'h4')) return { text: 'Diane asks if you like your parking spot. Is that a question or a threat?', evidence: 'h4', delta: 4 };
      return { text: 'Your notes say “Who are these people?” I was about to ask you the same thing. Who are they?', evidence: 'n_ghosts', delta: 4 };
    },
    options: (p) => [
      {
        id: 'joke',
        text: 'It’s an office joke.',
        judge: () =>
          has(p, 'bank_paige')
            ? { delta: 14, reply: 'A $600 joke. Are you hiring?', evidence: 'bank_paige' }
            : { delta: 8, reply: 'There are twenty-four people watching us through the glass. Nobody’s laughing.' },
      },
      {
        id: 'hushed',
        text: 'Somebody wants me to keep quiet about the list.',
        judge: () =>
          has(p, 'h4')
            ? { delta: -8, reply: 'And they put it in writing. This isn’t just about you anymore.', evidence: 'h4', good: true, flag: 'hush' }
            : { delta: 10, reply: 'Who does? Show me the message. Or did you delete that, too?' },
      },
      {
        id: 'never_looked',
        text: 'No idea. I never looked.',
        judge: () =>
          has(p, 'r2')
            ? { delta: 12, reply: 'Earl asked who’s getting his paycheck. You wrote “I’ll ask Diane.” That’s looking.', evidence: 'r2' }
            : { delta: 8, reply: 'At your own phone. And you’re the Employee of the Year.' },
      },
    ],
  },
  {
    id: 'who',
    when: (_, t) => flagged(t, 'hush'),
    ask: () => ({ text: 'There’s a Paige Toner on the list. She’s never once badged in. Who is she?' }),
    options: (p) => [
      {
        id: 'who_shy',
        text: 'She’s just shy.',
        judge: () =>
          has(p, 'h2')
            ? { delta: 13, reply: '“Who’s Paige Toner? I’ve never seen her.” That’s you, asking my question.', evidence: 'h2' }
            : { delta: 10, reply: 'Four years on staff and she’s never used the door. Nobody’s that shy.' },
      },
      {
        id: 'who_ghost',
        text: 'There is no Paige. Diane looked around the office and made her up.',
        judge: () => {
          const flag = 'exposed';
          if (has(p, 'p_cubicle')) return { delta: -14, reply: 'She put a nameplate on a printer. The plant in the lobby has a tag that says “Fern”. I said hello to it.', evidence: 'p_cubicle', good: true, flag };
          if (has(p, 'n_ghosts')) return { delta: -12, reply: 'A printer, a plant and a water cooler. She hired whatever was in the room.', evidence: 'n_ghosts', good: true, flag };
          if (has(p, 'e5')) return { delta: -12, reply: 'So the intern is Secret Santa to a printer. He should go with paper.', evidence: 'e5', good: true, flag };
          return { delta: 10, reply: 'You’re accusing Human Resources of making up humans. What have you got?' };
        },
      },
      {
        id: 'who_gordon',
        text: 'It’s Gordon’s pen name.',
        judge: () => ({ delta: 8, reply: 'I just heard that through the glass: “I have been Gordon for fifty-eight years!”' }),
      },
    ],
  },
  {
    id: 'records',
    when: (p) => has(p, 'e6') || has(p, 'g8') || has(p, 'g9'),
    ask: (p) => {
      if (has(p, 'e6')) return { text: 'Security logged a delivery the morning of December 9. Walter Cooler signed for it. Your intern says he did the signing. So where’s Walter?', evidence: 'e6', delta: 5 };
      if (has(p, 'g9')) return { text: 'HR left a birthday card on the lobby plant. “Happy birthday, Fern.” There’s a Fern Potts on your staff list. Anything you want to tell me?', evidence: 'g9' };
      return { text: 'Gordon handed me four binders of badge logs. In four years, Paige Toner has never come in and never left. How does she get to work?', evidence: 'g8' };
    },
    options: (p, t) => [
      {
        id: 'hr',
        text: 'That’s an HR question. Ask Diane.',
        judge: () =>
          has(p, 'h5')
            ? { delta: -5, reply: '“I hear the police are coming. I’m on PTO.” She requested that time off at 6:34 this evening. I’ll ask her.', evidence: 'h5', good: true }
            : { delta: 4, reply: 'I called. I heard it ring in the stairwell. Then it stopped.' },
      },
      {
        id: 'intern',
        text: 'The intern must have mixed something up.',
        judge: () =>
          has(p, 'e4')
            ? { delta: 10, reply: 'That kid worried about you being cold. And you just handed him to me.', evidence: 'e4' }
            : { delta: 6, reply: 'The kid started in the fall. This list was here before he was.' },
      },
      {
        id: 'quiet_types',
        text: 'They keep to themselves. They never bother anybody.',
        judge: () => {
          const flag = 'cover';
          if (flagged(t, 'exposed')) return { delta: 16, reply: 'A minute ago they were made up. Now they’re quiet.' };
          if (has(p, 'n_ghosts')) return { delta: 12, reply: '“Fern Potts: the plant in the lobby.” You know exactly why they’re quiet.', evidence: 'n_ghosts', flag };
          if (p.favor === 'diane') return { delta: -6, reply: 'Diane told me the same thing. Word for word. All right.', good: true, flag };
          return { delta: 2, reply: 'Well, they’re the only ones here who haven’t complained to me tonight.', flag };
        },
      },
    ],
  },
  {
    id: 'job_offer',
    when: (p) => has(p, 'h6') || has(p, 'h7') || has(p, 'n_offer'),
    ask: (p) => {
      if (has(p, 'h7')) return { text: 'You asked Diane, “How shy do I have to be?” What were you applying for?', evidence: 'h7', delta: 5 };
      if (has(p, 'h6')) return { text: 'Diane offered you a job with no duties. What did you tell her?', evidence: 'h6' };
      return { text: 'You made a pros and cons list for an offer from Diane. One of the cons is “no me.” What was the offer?', evidence: 'n_offer', delta: 3 };
    },
    options: (p, t) => [
      {
        id: 'turned_down',
        text: 'I turned it down. I like to be seen.',
        judge: () => {
          if (has(p, 'n_offer')) return { delta: 9, reply: 'You wrote down the pros. “No meetings.” That one tempted you.', evidence: 'n_offer' };
          if (has(p, 'p_parking')) return { delta: -6, reply: 'You sat in a parking lot in a lawn chair and took a picture of it. You’ve been seen.', evidence: 'p_parking', good: true };
          return { delta: 2, reply: 'Purple pen behind your ear, mug the size of a bucket. I can see that.' };
        },
      },
      {
        id: 'bribe',
        text: 'It was a bribe. She wanted me to forget the list.',
        judge: () => {
          if (has(p, 'h7')) return { delta: 11, reply: 'You don’t answer a bribe with “How shy do I have to be?”', evidence: 'h7' };
          if (has(p, 'h6')) return { delta: -7, reply: '“No duties, no badge, full pay.” I’ve never seen a bribe with a job description.', evidence: 'h6', good: true, flag: 'offer' };
          return { delta: 9, reply: 'I don’t see a bribe. I see a pros and cons list.', evidence: 'n_offer' };
        },
      },
      {
        id: 'too_shy',
        text: 'I’m shy. It sounded like a good fit.',
        judge: () => {
          if (flagged(t, 'exposed')) return { delta: 14, reply: 'You just got done telling me those jobs are made up.' };
          if (flagged(t, 'cover')) return { delta: -8, reply: 'There’s an empty desk next to Paige. You two won’t have a thing to say to each other.', good: true, flag: 'shy' };
          return { delta: 7, reply: 'You’ve talked about yourself since I got here. I don’t think you’d last.' };
        },
      },
    ],
  },
  {
    id: 'last',
    ask: () => ({ text: 'Last time I’m asking. There are twenty-four people in that conference room staring at a cake nobody’s allowed to cut. Who’s behind this?' }),
    options: (p, t) => [
      {
        id: 'stand_by',
        text: 'It’s like I told you. I stand by it.',
        judge: () => {
          const stories = new Set(t.claims.filter((c) => c !== 'remote' && c !== 'miscount')).size;
          // Remote colleagues voting by phone is one story, not two.
          const mixed = claimed(t, 'miscount') || (claimed(t, 'remote') && !claimed(t, 'by_phone')) || (flagged(t, 'framed') && !claimed(t, 'paige'));
          if (stories === 1 && !mixed) return { delta: -6, reply: 'Well, you’ve told it the same way all night.', good: true };
          return { delta: 12, reply: 'Stand by which one? Your stories are like your votes. There are too many of them.' };
        },
      },
      {
        id: 'gordon',
        text: 'Gordon came in second. He can’t let it go.',
        judge: () => {
          if (has(p, 'n_letter')) return { delta: 16, reply: 'That’s not what your letter to him says.', evidence: 'n_letter' };
          if (has(p, 'g7')) return { delta: -9, reply: '“Nineteen years in second place.” That’ll make a man call the police. Fair point.', evidence: 'g7', good: true };
          if (has(p, 'v_gordon')) return { delta: -5, reply: 'He’s got your ballots blown up on his living room wall. I’m going to go check for string.', evidence: 'v_gordon', good: true };
          return { delta: 12, reply: 'He’s saving you a corner piece. Be nice.' };
        },
      },
      {
        id: 'not_first',
        text: 'I made up twelve votes. Diane made up twelve paychecks.',
        judge: () => {
          const n = proofs(p, t);
          const evidence = has(p, 'v_diane') ? 'v_diane' : has(p, 'r1') ? 'r1' : undefined;
          if (n >= 3) return { delta: -30, reply: 'Thirty-eight people on payroll, 26 chairs. That’s $48,000 a month. Remind me, where is Diane taking this PTO?', evidence, good: true, flag: 'turned' };
          if (n === 2) return { delta: -6, reply: 'That’s two things pointing at the same door. I need more than two, but I’ll remember the door.', evidence, good: true };
          return { delta: 16, reply: 'Nice line. There’s nothing behind it.' };
        },
      },
      confess,
    ],
  },
];

const endings: CaseFile['endings'] = {
  got_away: {
    title: 'You kept the award',
    body: 'Detective Sloane rode back down, all eight floors, one at a time. Gordon starts year twenty in second place. The parking spot is yours for a year. The car payments run for four.',
  },
  shared: {
    title: 'Everybody wins',
    body: 'There’s a sign-up sheet for the parking spot now. You got February 29. Cheryl rents out your lawn chair. She takes payment in lasagna.',
  },
  paige: {
    title: 'Paige Toner is in custody',
    body: 'It took two officers to carry the printer out. It gave a one-page statement: “PAPER JAM.” Now you have to go down to seven to print. Nobody on seven knows who you are.',
  },
  ghost: {
    title: 'You’re a ghost employee',
    body: 'Diane hired you again in January. The paychecks clear. Your badge doesn’t open the door. There’s a desk fan at your desk now, with a nameplate that says “Todd Baker.” In December, the fan was named Employee of the Year. Gordon came in second.',
  },
  diane: {
    title: 'The ghosts got laid off',
    body: 'They found Diane in the stairwell, holding the plant. Twelve employees were let go that day, and not one of them complained. On her way out, Detective Sloane stopped, took the purple pen from behind your ear and put it in her pocket.',
  },
  both: {
    title: 'Twelve votes, twelve paychecks',
    body: 'You told them about the votes. Diane told them about the paychecks. Now you’re both in the basement, copying forty years of files by hand. You asked for the printer. They said, “She doesn’t work here anymore.”',
  },
  confession: {
    title: 'You told the truth',
    body: 'The award went to Gordon. He’d had the speech ready for nineteen years. It ran forty minutes. The mug still has your name on it, but he drinks his coffee out of it every morning.',
  },
  arrested: {
    title: 'You’re under arrest',
    bad: true,
    body: 'The elevator stopped at every floor. At every floor, someone got on and looked at your handcuffs. Downstairs, your lawn chair was out on the curb. Detective Sloane had parked in your spot.',
  },
};

export const office: CaseFile = {
  id: 'office',
  title: 'Employee of the Year',
  teaser: 'You won the award. You also counted the votes. The detective is in the elevator.',
  price: '$2.99',
  intro: [
    'You’re Todd. You work at a cardboard box company. You filled out twelve fake ballots to become Employee of the Year. You won $5,000 and a reserved parking spot. You don’t have a car. Nobody at the office has ever seen the twelve people whose names you used, either. Someone called the police.',
    'The office is on the eighth floor, and the elevator stops at every single one. Use the time to clean up your phone. Delete everything, and they’ll know.',
  ],
  owner: 'Todd’s phone',
  clock: '18:40',
  arrival: {
    steps: 8,
    at: 'Elevator on floor {n}',
    waiting: 'Detective waiting for the elevator',
    delay: 'Courier is holding the door with a box',
    late: 'Time’s up. Phone in your hand, mug on your desk, pen behind your ear.',
  },
  threads,
  photos,
  notes,
  voices,
  balance: '$781.20',
  bank,
  favors,
  live,
  evidence,
  questions: withLive(questions, live),
  endings,
  endingOf: (t) => {
    if (t.confessed) return flagged(t, 'exposed') ? 'both' : 'confession';
    if (t.suspicion >= ARREST_AT) return 'arrested';
    if (flagged(t, 'turned')) return 'diane';
    // A written confession she has read cannot be talked away; only a bigger thief distracts her.
    if (t.caughtBy.includes('e2')) return 'arrested';
    if (flagged(t, 'shy')) return 'ghost';
    if (flagged(t, 'framed') || claimed(t, 'paige')) return 'paige';
    if (claimed(t, 'shared')) return 'shared';
    return 'got_away';
  },
};
