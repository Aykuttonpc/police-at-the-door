import { ARREST_AT, claimed, flagged, has, withLive } from '../game/engine.ts';
import type { BankRow, CaseFile, Live, Note, Option, PhoneState, Photo, Question, Talk, Thread, Voice } from '../game/types.ts';

const threads: Thread[] = [
  {
    id: 'group',
    name: 'Heron Glen HOA',
    sub: '62 homes',
    group: true,
    color: '#3F55E0',
    messages: [
      { id: 'g1', from: 'Craig, HOA President', text: 'Pool season is over. I locked the gate personally. No objects are to enter the pool.', time: '12:00' },
      { id: 'g2', from: 'Linda at #7', text: 'Craig, there’s a car in the pool. Does a car count as an object?', time: '17:24' },
      { id: 'g3', from: 'Craig, HOA President', text: 'The bylaws say floats, balls and dogs. I’m checking on cars.', time: '17:31' },
      { id: 'g4', from: 'me', text: 'Just seeing this now. So sad. Whose is it?', time: '17:33' },
      { id: 'g5', from: 'Linda at #7', text: 'It’s your mother-in-law’s, Brian. It’s the Swan. There’s a doily floating next to it.', time: '17:35' },
      { id: 'g7', from: 'Craig, HOA President', text: 'The pool gate was locked. Driving through a locked gate is prohibited. Therefore it did not happen.', time: '17:40' },
      { id: 'g8', from: 'Linda at #7', text: 'Nothing’s broken, Craig. The gate’s wide open.', time: '17:42' },
      { id: 'g6', from: 'Craig, HOA President', text: 'Police are at the gate getting a visitor pass. The limit is 10 for them too.', time: '18:36' },
    ],
  },
  {
    id: 'mother_in_law',
    name: 'Marjorie (Mom-in-Law)',
    sub: 'on her way',
    color: '#A8506B',
    messages: [
      { id: 'm1', from: 'Marjorie (Mom-in-Law)', text: 'Leaving for the spa. The Swan is in the garage. Keys are in the blue vase. I’m telling you so you won’t touch them.', time: 'Thu 09:10' },
      { id: 'm2', from: 'me', text: 'Wouldn’t dream of it, Mom.', time: 'Thu 09:12' },
      { id: 'm3', from: 'Marjorie (Mom-in-Law)', text: 'I took the good doilies out of the car and left an old one. Don’t ask why.', time: 'Thu 09:15' },
      { id: 'm4', from: 'Marjorie (Mom-in-Law)', text: 'Send $300 to a man named Duane. It’s for flowers. Don’t ask why.', time: 'Fri 11:20' },
      { id: 'm5', from: 'Marjorie (Mom-in-Law)', text: 'Stay out of the garage until tonight. Don’t ask why.', time: '13:40' },
      { id: 'm6', from: 'Marjorie (Mom-in-Law)', text: 'What do you mean, in the pool? Why would a stolen car be in the pool? I’m coming home.', time: '17:50' },
      { id: 'm7', from: 'Marjorie (Mom-in-Law)', text: 'There’s something of mine in the trunk. Nobody opens it. Don’t ask why.', time: '18:12' },
    ],
  },
  {
    id: 'travis',
    name: 'Travis (Brother-in-Law)',
    sub: 'online',
    color: '#C46A3B',
    messages: [
      { id: 'c1', from: 'Travis (Brother-in-Law)', text: 'Dude, the Swan keys are in the vase. I take it out every night. Last week the mileage went down. I didn’t pursue it.', time: 'Fri 23:10' },
      { id: 'c2', from: 'me', text: 'I took the Swan. One lap and I’ll put it back. Don’t tell your mom.', time: '16:08' },
      { id: 'c3', from: 'Travis (Brother-in-Law)', text: 'I won’t. Get gas though, I left it empty.', time: '16:09' },
      { id: 'c4', from: 'Travis (Brother-in-Law)', text: 'Saw the group chat. I’m out of town. Since yesterday. If anyone asks, since the day before.', time: '17:45' },
      { id: 'c5', from: 'Travis (Brother-in-Law)', text: 'I’m out of town, but man, that pool looks bad from here.', time: '18:30' },
    ],
  },
  {
    id: 'gus',
    name: 'Gus (Mechanic)',
    sub: 'last seen 5:31 PM',
    color: '#5B6C8F',
    messages: [
      { id: 'u1', from: 'Gus (Mechanic)', text: 'The Swan’s engine is shot. $7,000 to fix. I’m not telling your mother-in-law. I have kids.', time: 'Sep 3' },
      { id: 'u2', from: 'Gus (Mechanic)', text: 'Your mother-in-law came by. Wanted 214,000 miles to say 41,000. I said no. She found a guy who said yes.', time: 'Sep 11' },
      { id: 'u3', from: 'me', text: 'Gus, let’s say I never got this text.', time: 'Sep 11' },
      { id: 'u4', from: 'me', text: 'Gus, if a car goes in a pool, does it run again once it’s dry? Asking for a friend.', time: '17:28' },
      { id: 'u5', from: 'Gus (Mechanic)', text: 'Does your friend’s car have a doily in it?', time: '17:30' },
    ],
  },
  {
    id: 'linda',
    name: 'Linda at #7',
    sub: 'behind the blinds',
    color: '#8A7440',
    messages: [
      { id: 'l1', from: 'Linda at #7', text: 'Brian, Craig’s in the pool again. Every night at eleven. I haven’t told a soul. Just you and six other people.', time: 'Sat 23:20' },
      { id: 'l2', from: 'me', text: 'I thought the pool was closed.', time: 'Sat 23:24' },
      { id: 'l3', from: 'Linda at #7', text: 'Closed to us. Last night he forgot to lock up. The key’s still in the gate with his swim cap hanging off it.', time: '08:15' },
      { id: 'l4', from: 'Linda at #7', text: 'My doorbell gets sound too. At 5:22 there’s a big splash, then you yelling “SWAN!” Want me to delete it?', time: '17:55' },
      { id: 'l5', from: 'me', text: 'That would be great, Linda.', time: '17:56' },
    ],
  },
  {
    id: 'unknown',
    name: 'Unknown Number',
    sub: 'last seen 6:06 PM',
    color: '#3B4550',
    messages: [
      { id: 'k1', from: 'Unknown Number', text: 'Hi, this is Duane with the tow truck. Marjorie gave me your number. She said “my son-in-law doesn’t ask questions.”', time: '17:04' },
      { id: 'k2', from: 'Unknown Number', text: 'I was supposed to steal the white car from the garage at 5:00. Garage is empty. Somebody stole it before me.', time: '17:05' },
      { id: 'k3', from: 'me', text: 'Wrong number.', time: '17:06' },
      { id: 'k4', from: 'Unknown Number', text: 'Could be. Tell her the deposit’s non-refundable.', time: '17:07' },
      { id: 'k5', from: 'Unknown Number', text: 'Marjorie called. She wants her deposit back. I could still steal it out of the pool. Water jobs are $600.', time: '18:05' },
    ],
  },
  {
    id: 'insurance',
    name: 'RECLINE INSURANCE',
    sub: 'business',
    color: '#7A6A52',
    messages: [
      { id: 's1', from: 'RECLINE INSURANCE', text: 'MARJORIE WHITLOCK: your vehicle with 41,000 miles is now insured for $24,000. Sit back and recline.', time: 'Sep 12' },
      { id: 's2', from: 'RECLINE INSURANCE', text: 'MARJORIE WHITLOCK: we received your stolen vehicle claim at 2:05 PM. We’re sorry for your loss. Sit back and recline.', time: '14:05' },
      { id: 's3', from: 'RECLINE INSURANCE', text: 'Trip summary: left garage 4:12 PM. Arrived 5:22 PM: swimming pool, depth 5 ft. How was your drive?', time: '17:22' },
    ],
  },
];

const photos: Photo[] = [
  { id: 'p_wheel', title: 'Behind the Wheel', detail: 'Today, 4:31 PM. Your caption: “Just swanning around.”' },
  { id: 'p_doorbell', title: 'Doorbell Camera', detail: 'Today, 4:12 PM. From Linda’s doorbell. She added: “Such a nice one of you!”' },
  { id: 'p_pool', title: 'The Pool', detail: 'Today, 5:23 PM. The Swan, nose down. The doily is afloat and unharmed.' },
  { id: 'p_doily', title: 'Goodbye with Doilies', detail: 'Thursday, 9:05 AM. The good doilies are in a box. There’s a lipstick kiss on the hood.' },
  { id: 'p_repair', title: 'Repair Order', detail: 'September 3. In Gus’s handwriting: “214,000 miles. Engine is shot.”' },
  { id: 'p_glovebox', title: 'Glove Box Card', detail: 'Thursday. In your mother-in-law’s handwriting: “Parking brake won’t hold. Always use the chock.”' },
];

const notes: Note[] = [
  { id: 'n_excuses', title: 'What do I tell her', body: '1. It rolled away by itself\n2. Travis took it\n3. Art\n4. Swans float' },
  { id: 'n_plan', title: 'Plan to dry the Swan', body: 'A phone dries out in a bowl of rice.\nThe Swan needs 2,000 pounds.\nThe store had 90.\nAsk tomorrow about the other 1,910.' },
  { id: 'n_timing', title: 'The time doesn’t add up', body: 'Reported stolen: 2:05\nTime I took it: 4:12\nSo I stole a stolen car.\nCan’t ask anyone without turning myself in.' },
  { id: 'n_rules', title: 'Rules of the Swan', body: 'No shoes\nWindows halfway only\nHorn is for weddings\nBrian does not drive' },
  { id: 'n_lap', title: 'One lap, a summary', body: 'Drove past the coffee shop. Nobody looked.\nDrove past again, slower.\nTwo people waved.\nThere was a wedding. I honked.' },
  { id: 'n_gate', title: 'Questions for the HOA meeting', body: '1. Pool’s closed. Why the pool fee?\n2. Why are we paying a splashing fine?\n3. Who’s in the pool at 11 PM?\n4. Ask none of this. They’ll put you on the board.' },
];

const voices: Voice[] = [
  { id: 'v_travis', from: 'Travis (Brother-in-Law)', length: '0:13', text: '“Dude, I had the Swan out last night. The brake let go and it went two blocks without me. Found it outside the flower shop. Don’t tell Mom.”' },
  { id: 'v_dale', from: 'Dale (Front Gate)', length: '0:10', text: '“Hey Brian, you drove out at 4:12 in the white car and you waved at me. You’ve never waved before. I put it in the log.”' },
  { id: 'v_emily', from: 'Emily', length: '0:09', text: '“I picked up Mom, we’re on our way. She’s not asking about the car, Brian. She’s asking about you.”' },
  { id: 'v_craig', from: 'Craig, HOA President', length: '0:12', text: '“Brian, I’m calling in my capacity as HOA president. If anyone saw me in the pool last night, they didn’t. And I could take a look at your dues.”' },
];

const bank: BankRow[] = [
  { id: 'b1', date: 'Sep 20', title: 'SUNNYSIDE GROCERY', note: 'Rice, 90 lb', amount: '−$81.00' },
  { id: 'b2', date: 'Sep 20', title: 'PINE RIDGE GAS', note: '4:40 PM, full tank', amount: '−$58.20' },
  { id: 'b3', date: 'Sep 18', title: 'DUANE’S TOWING', note: 'Memo: flowers', amount: '−$300.00' },
  { id: 'b4', date: 'Sep 17', title: 'STILLWATER SPA & RESORT', note: 'M. Whitlock, three nights, mud bath included', amount: '−$640.00' },
  { id: 'b7', date: 'Sep 16', title: 'Heron Glen HOA Fine', note: 'After-hours splashing. No suspect, split 62 ways', amount: '−$15.00' },
  { id: 'b5', date: 'Sep 15', title: 'Heron Glen HOA Dues', note: 'Includes pool maintenance', amount: '−$275.00' },
  { id: 'b6', date: 'Sep 14', title: 'The Doily Barn', note: 'Refund: gift for mother-in-law', amount: '+$35.00' },
];

const live: Live[] = [
  {
    id: 'new_dale', thread: 'group', from: 'Dale (Front Gate)',
    text: 'I’m filling out the detective’s visitor pass. What do I put for “reason for visit”?',
    answers: [
      { id: 'new_dale_a', text: 'Put “pool,” Dale.', reads: [
        { question: 'pool', option: 'rolled_off', delta: -6, reply: 'My pass says “Reason for visit: pool.” That was you. A guilty man would’ve put “other.”', good: true },
        { question: 'whereabouts', option: 'at_home', delta: 9, reply: 'You never left the house, but you told Dale to put “pool.” You must have some window.' },
      ] },
      { id: 'new_dale_b', text: 'Put “visiting Craig.”', reads: [
        { question: 'last', option: 'craig', delta: 10, reply: 'My pass says “visiting Craig.” You’ve been sending me to Craig since the front gate.' },
      ] },
    ],
  },
  {
    id: 'new_marjorie', thread: 'mother_in_law', from: 'Marjorie (Mom-in-Law)',
    text: 'What station is the Swan’s radio on? Don’t ask why.',
    answers: [
      { id: 'new_marjorie_a', text: 'Yours. I never touched the dial.', reads: [
        { question: 'whereabouts', option: 'at_home', delta: 16, reply: 'You never went in the garage, but you know what station it’s on. She’s good. I should hire her.' },
        { question: 'whereabouts', option: 'grocery', delta: 12, reply: 'You walked, but you know what the car radio’s on. What were you listening to?' },
        { question: 'whereabouts', option: 'garage', delta: -9, reply: 'You looked in, you saw the dial, you didn’t touch it. So far that holds up.', good: true },
      ] },
      { id: 'new_marjorie_b', text: 'How would I know? I wasn’t in the garage.', reads: [
        { question: 'whereabouts', option: 'at_home', delta: -5, reply: 'You told your mother-in-law the same thing. That was a trick question, and you passed.', good: true },
        { question: 'whereabouts', option: 'garage', delta: 14, reply: 'You told your mother-in-law you weren’t in the garage. So which one of you do I believe?' },
      ] },
    ],
  },
  {
    id: 'new_travis', thread: 'travis', from: 'Travis (Brother-in-Law)',
    text: 'Emily called and went, “What did he say?” What did I say?',
    answers: [
      { id: 'new_travis_a', text: 'You said you took the car.', reads: [
        { question: 'pool', option: 'travis', delta: 20, reply: 'Travis asked you what he said, and you told him. That’s not a witness. That’s a parrot.' },
        { question: 'travis', option: 'blame', delta: 18, reply: 'You told him what he said. You’re not covering for him. You’re writing his lines.' },
      ] },
      { id: 'new_travis_b', text: 'Nothing. I’ll handle it.', reads: [
        { question: 'travis', option: 'blame', delta: -12, reply: 'You told him “I’ll handle it.” So you were covering for him. Not well, but you were.', good: true },
        { question: 'emily', option: 'everything', delta: 10, reply: 'You had her own brother tell her “nothing.” That’s a short answer for a woman who knows everything.' },
      ] },
    ],
  },
];

const favors: CaseFile['favors'] = {
  travis: { sent: 'If the police ask, you took the Swan. Your mom never gets mad at you.', replyFrom: 'Travis (Brother-in-Law)', reply: 'True, she doesn’t. Fine. But I’m out of town, so you figure out how I did it.' },
  group: { sent: 'Neighbors, the piece in the pool is an art installation. It’s called “The Swan.” Please don’t touch it.', replyFrom: 'Linda at #7', reply: 'I knew it. The loneliness of those wipers really got to me.' },
  gus: { sent: 'Gus, if the police call, tell them everything about the mileage.', replyFrom: 'Gus (Mechanic)', reply: 'Will do. The original that says 214,000 is on my wall. I had it framed.' },
  mother_in_law: { sent: 'Mom, if the police ask, please say the parking brake was already bad.', replyFrom: 'Marjorie (Mom-in-Law)', reply: 'IT WAS BAD. HOW DO YOU KNOW THAT BRIAN' },
};

/** What the officer reads out when a kept item gives the player away. */
const evidence: CaseFile['evidence'] = {
  g1: { where: 'HOA chat', text: '“Pool season is over. I locked the gate personally.” Craig' },
  g8: { where: 'HOA chat', text: '“Nothing’s broken. The gate’s wide open.” Linda' },
  l1: { where: 'Linda', text: '“Craig’s in the pool again. Every night at eleven.”' },
  l3: { where: 'Linda', text: '“The key’s still in the gate with his swim cap hanging off it.”' },
  l4: { where: 'Linda', text: '“There’s a big splash, then you yelling ‘SWAN!’”' },
  l5: { where: 'Your message to Linda', text: '“That would be great, Linda.”' },
  g4: { where: 'Your message to the HOA chat', text: '“Just seeing this now. Whose is it?”' },
  m1: { where: 'Marjorie (Mom-in-Law)', text: '“Keys are in the blue vase. I’m telling you so you won’t touch them.”' },
  m3: { where: 'Marjorie (Mom-in-Law)', text: '“I took the good doilies out of the car. Don’t ask why.”' },
  m4: { where: 'Marjorie (Mom-in-Law)', text: '“Send $300 to a man named Duane. It’s for flowers.”' },
  m5: { where: 'Marjorie (Mom-in-Law)', text: '“Stay out of the garage until tonight. Don’t ask why.”' },
  m7: { where: 'Marjorie (Mom-in-Law)', text: '“There’s something of mine in the trunk. Nobody opens it.”' },
  c1: { where: 'Travis (Brother-in-Law)', text: '“The keys are in the vase. I take it out every night.”' },
  c2: { where: 'Your message to Travis', text: '“I took the Swan. One lap and I’ll put it back.”' },
  c4: { where: 'Travis (Brother-in-Law)', text: '“Since yesterday. If anyone asks, since the day before.”' },
  c3: { where: 'Travis (Brother-in-Law)', text: '“Get gas though, I left it empty.”' },
  c5: { where: 'Travis (Brother-in-Law)', text: '“I’m out of town, but man, that pool looks bad from here.”' },
  u2: { where: 'Gus (Mechanic)', text: '“Wanted 214,000 miles to say 41,000.”' },
  u3: { where: 'Your message to Gus', text: '“Gus, let’s say I never got this text.”' },
  u4: { where: 'Your message to Gus', text: '“If a car goes in a pool, does it run again once it’s dry? Asking for a friend.”' },
  k1: { where: 'Unknown Number', text: '“Marjorie gave me your number. She said ‘my son-in-law doesn’t ask questions.’”' },
  k2: { where: 'Unknown Number', text: '“I was supposed to steal the white car at 5:00. Garage is empty.”' },
  k3: { where: 'Your message to the unknown number', text: '“Wrong number.”' },
  k5: { where: 'Unknown Number', text: '“Marjorie called. She wants her deposit back.”' },
  s1: { where: 'RECLINE INSURANCE', text: '“Your vehicle with 41,000 miles is now insured for $24,000.”' },
  s2: { where: 'RECLINE INSURANCE', text: '“We received your stolen vehicle claim at 2:05 PM.”' },
  s3: { where: 'RECLINE INSURANCE', text: '“Left garage 4:12 PM. Arrived 5:22 PM: swimming pool.”' },
  p_wheel: { where: 'Photos', text: 'Today, 4:31 PM. “Just swanning around.”' },
  p_doorbell: { where: 'Photos', text: 'Doorbell camera, 4:12 PM. You at the wheel' },
  p_pool: { where: 'Photos', text: 'The pool, 5:23 PM. The Swan, nose down' },
  p_doily: { where: 'Photos', text: 'Thursday. Good doilies boxed up, lipstick on the hood' },
  p_repair: { where: 'Repair Order', text: '“214,000 miles. Engine is shot.”' },
  p_glovebox: { where: 'Marjorie’s handwriting', text: '“Parking brake won’t hold. Always use the chock.”' },
  n_excuses: { where: 'Notes', text: '“What do I tell her: 1. It rolled away by itself”' },
  n_plan: { where: 'Notes', text: '“The Swan needs 2,000 pounds. The store had 90.”' },
  n_timing: { where: 'Notes', text: '“Time I took it: 4:12”' },
  n_rules: { where: 'Notes', text: '“Rules of the Swan: Brian does not drive”' },
  n_lap: { where: 'Notes', text: '“There was a wedding. I honked.”' },
  n_gate: { where: 'Notes', text: '“Who’s in the pool at 11 PM?”' },
  v_travis: { where: 'Travis’s voice message', text: '“It went two blocks without me.”' },
  v_dale: { where: 'Dale’s voice message', text: '“You drove out at 4:12 in the white car and you waved at me.”' },
  v_emily: { where: 'Emily’s voice message', text: '“She’s not asking about the car. She’s asking about you.”' },
  v_craig: { where: 'Craig’s voice message', text: '“If anyone saw me, they didn’t. And I could take a look at your dues.”' },
  bank_gas: { where: 'Bank', text: 'PINE RIDGE GAS, today, 4:40 PM. Full tank' },
  bank_rice: { where: 'Bank', text: 'SUNNYSIDE GROCERY, today. Rice, 90 lb' },
  bank_tow: { where: 'Bank', text: 'Paid to: DUANE’S TOWING. Memo: flowers' },
  bank_fine: { where: 'Bank', text: 'Heron Glen HOA Fine. After-hours splashing, no suspect' },
  bank_refund: { where: 'Bank', text: 'The Doily Barn, refund. Gift for mother-in-law' },
  fav_travis: { where: 'Your message to Travis, just now', text: '“If the police ask, you took the Swan.”' },
  fav_group: { where: 'HOA chat, just now', text: '“The piece in the pool is an art installation. It’s called ‘The Swan.’”' },
  fav_gus: { where: 'Your message to Gus, just now', text: '“Tell them everything about the mileage.”' },
  fav_mother_in_law: { where: 'Your message to Marjorie, just now', text: '“If the police ask, please say the parking brake was already bad.”' },
  new_dale: { where: 'HOA chat, just now', text: '“I’m filling out the detective’s visitor pass. What do I put for ‘reason for visit’?”' },
  new_dale_a: { where: 'HOA chat, just now', text: '“Put ‘pool,’ Dale.”' },
  new_dale_b: { where: 'HOA chat, just now', text: '“Put ‘visiting Craig.’”' },
  new_marjorie: { where: 'Marjorie, just now', text: '“What station is the Swan’s radio on? Don’t ask why.”' },
  new_marjorie_a: { where: 'Your message to Marjorie, just now', text: '“Yours. I never touched the dial.”' },
  new_marjorie_b: { where: 'Your message to Marjorie, just now', text: '“How would I know? I wasn’t in the garage.”' },
  new_travis: { where: 'Travis, just now', text: '“Emily called and went, ‘What did he say?’ What did I say?”' },
  new_travis_a: { where: 'Your message to Travis, just now', text: '“You said you took the car.”' },
  new_travis_b: { where: 'Your message to Travis, just now', text: '“Nothing. I’ll handle it.”' },
};

/** Independent signs that the theft was arranged before the player touched the car. */
const proofs = (p: PhoneState, t: Talk): number =>
  [has(p, 'k2') || has(p, 'k5'), has(p, 's2'), flagged(t, 'exposed'), flagged(t, 'odometer'), p.favor === 'gus'].filter(Boolean).length;

/** Blaming the brother-in-law late counts as a second story if the first one was different. */
const steady = (t: Talk): boolean => {
  const stories = new Set(t.claims.filter((c) => c !== 'at_home'));
  if (flagged(t, 'framed')) stories.add('travis');
  return stories.size === 1;
};

const confess: Option = {
  id: 'confession',
  text: 'I took it. It was going to be one lap. The brake didn’t hold.',
  judge: (p) =>
    has(p, 'n_plan')
      ? { delta: -20, reply: 'You budgeted for 2,000 pounds of rice. A man on the run doesn’t budget for rice.', evidence: 'n_plan', good: true, confess: true }
      : { delta: 0, reply: 'Six speed bumps, and finally somebody tells me the truth.', confess: true },
};

const questions: Question[] = [
  {
    id: 'phone',
    ask: (p) => {
      const n = p.deleted.length;
      if (n >= 26)
        return { text: 'I drove in here at 10 miles an hour, so I’ve had time to think. Your phone is empty. You deleted {n} things tonight. Why?', n, delta: 42 };
      if (['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8'].some((id) => !has(p, id)))
        return { text: 'Ignore the visitor pass. I’m told I can’t take it off. You deleted messages from the HOA chat. Sixty-one other homes still have them. What did you delete?', delta: 18 };
      if (n > 0) return { text: 'Ignore the visitor pass. I’m told I can’t take it off. “Recently deleted: {n}.” All from tonight. What was it?', n };
      return { text: 'Ignore the visitor pass. I’m told I can’t take it off. You haven’t deleted a single thing. Is that nerve, or did you forget?' };
    },
    options: (p) =>
      p.deleted.length === 0
        ? [
            { id: 'nerve', text: 'Nerve. I’ve got nothing to hide.', judge: () => ({ delta: -5, reply: 'We’ll see. Your slippers are leaking.' }) },
            { id: 'distracted', text: 'I forgot. My mind’s still at the pool.', judge: () => ({ delta: 3, reply: 'That’s not all you left there.' }) },
          ]
        : [
            {
              id: 'slow',
              text: 'It was running slow. I did some cleaning.',
              judge: () =>
                p.deleted.length >= 8
                  ? { delta: 10, reply: 'That’s not cleaning. That’s moving out.' }
                  : { delta: 0, reply: 'Fair enough. I clean on Sundays too.' },
            },
            {
              id: 'deleted_nothing',
              text: 'I didn’t delete anything.',
              judge: () =>
                has(p, 'l5') && !has(p, 'l4')
                  ? { delta: 24, reply: 'You told your neighbor “That would be great.” Whatever would be great has been deleted.', evidence: 'l5' }
                  : { delta: 18, reply: 'There’s a number on the screen, Brian.' },
            },
            {
              id: 'snooping',
              text: 'My mother-in-law goes through my phone.',
              judge: () =>
                has(p, 'm1') && has(p, 'm2')
                  ? { delta: -5, reply: 'I read her texts. “I’m telling you so you won’t touch them.” I’d delete things too.', good: true }
                  : { delta: 12, reply: 'You deleted her own texts. You were hiding those from her?' },
            },
          ],
  },
  {
    id: 'whereabouts',
    ask: () => ({ text: 'Where were you today between four and five-thirty?' }),
    options: (p) => [
      {
        id: 'at_home',
        text: 'Home. I never went in the garage.',
        judge: () => {
          const claim = 'at_home';
          if (has(p, 'p_wheel')) return { delta: 28, reply: 'How fast does your house go?', evidence: 'p_wheel', claim };
          if (has(p, 'v_dale')) return { delta: 26, reply: 'I spent four minutes with Dale at the gate. Three of them were about that wave.', evidence: 'v_dale', claim };
          if (has(p, 'p_doorbell')) return { delta: 26, reply: 'The doorbell across the street caught you pulling out. Your home is in the picture. It’s behind you.', evidence: 'p_doorbell', claim };
          if (has(p, 'n_lap')) return { delta: 24, reply: 'While you were home, you drove past the coffee shop twice. The second time slower.', evidence: 'n_lap', claim };
          if (has(p, 'n_timing')) return { delta: 24, reply: 'You wrote down the time. I appreciate an organized person.', evidence: 'n_timing', claim };
          if (has(p, 'bank')) return { delta: 18, reply: 'You bought gas at home?', evidence: 'bank_gas', claim };
          if (has(p, 'g4')) return { delta: -3, reply: 'You told the neighbors you were “just seeing this now.” Okay.', evidence: 'g4', good: true, claim };
          return { delta: 6, reply: 'Home, alone. I wrote that down. I also underlined it.', claim };
        },
      },
      {
        id: 'grocery',
        text: 'I went to the store. On foot.',
        judge: () =>
          has(p, 'bank')
            ? { delta: 20, reply: 'You carried ninety pounds of rice home on foot?', evidence: 'bank_rice' }
            : { delta: 5, reply: 'I saw ninety pounds of rice in your kitchen. Big stir-fry people.' },
      },
      {
        id: 'garage',
        text: 'I looked in the garage. She told me not to, so I got curious.',
        judge: () =>
          has(p, 'm5')
            ? { delta: -8, reply: '“Stay out of the garage.” Just for today. I’d have looked too.', evidence: 'm5', good: true }
            : { delta: 9, reply: 'How would I know she told you that? There’s no text.' },
      },
      confess,
    ],
  },
  {
    id: 'pool',
    ask: (p) =>
      has(p, 's3')
        ? { text: 'There’s a white car in the pool with its wipers going. The insurance company wants to know how the drive was. So do I. How did it get there?', evidence: 's3', delta: 10 }
        : has(p, 'p_pool')
          ? { text: 'There’s a white car in the pool. The neighbors noticed at 5:24. You took its picture at 5:23. How did it get there?', evidence: 'p_pool', delta: 8 }
          : { text: 'There’s a white car in the pool. The wipers are still going. How did it get there?' },
    options: (p) => [
      {
        id: 'rolled_off',
        text: 'The brake let go. It rolled out of the garage by itself.',
        judge: () => {
          const claim = 'rolled_off';
          if (has(p, 'fav_mother_in_law')) return { delta: 28, reply: 'You told your mother-in-law what to say. It starts with “Mom.”', evidence: 'fav_mother_in_law', claim };
          if (has(p, 'n_excuses')) return { delta: 26, reply: 'That’s excuse number one on your list. I’d like to hear number four.', evidence: 'n_excuses', claim };
          if (has(p, 'n_lap')) return { delta: 24, reply: 'It rolled away by itself, and on the way it honked at a wedding?', evidence: 'n_lap', claim };
          if (has(p, 'p_doorbell')) return { delta: 24, reply: 'Here you are backing it out of the garage. Your neighbor thinks it’s a nice one of you.', evidence: 'p_doorbell', claim };
          if (has(p, 's3')) return { delta: 22, reply: 'It’s fifty yards from the garage to the pool. By itself, that took seventy minutes?', evidence: 's3', claim };
          if (has(p, 'k2')) return { delta: 16, reply: 'The garage was already empty at 5:05. Did the car see the sights first?', evidence: 'k2', claim };
          if (p.favor === 'mother_in_law') return { delta: -14, reply: 'Your mother-in-law called me. She said “IT WAS BAD” and hung up. I rarely get a witness that sure.', good: true, claim };
          if (has(p, 'p_glovebox')) return { delta: -8, reply: 'A card from the glove box, in the owner’s handwriting. That checks out.', evidence: 'p_glovebox', good: true, claim };
          return { delta: 9, reply: 'Did it open the garage door by itself too? Anyway. Noted.', claim };
        },
      },
      {
        id: 'travis',
        text: 'My brother-in-law Travis had it. He borrows it.',
        judge: () => {
          const claim = 'travis';
          if (has(p, 'fav_travis')) return { delta: 28, reply: 'You told him to say that. You even wrote “your mom never gets mad at you.”', evidence: 'fav_travis', claim };
          if (has(p, 'p_doorbell')) return { delta: 24, reply: 'A doorbell filmed you. It’s an excellent doorbell.', evidence: 'p_doorbell', claim };
          if (has(p, 'l4')) return { delta: 22, reply: 'On number seven’s recording, somebody yells “SWAN!” as it goes in. That’s not Travis. That’s you.', evidence: 'l4', claim };
          if (p.favor === 'travis') return { delta: -14, reply: 'I called Travis. He said “I took it, I’m out of town.” Same sentence, both things. But okay.', good: true, claim };
          if (has(p, 'c1')) return { delta: -6, reply: '“I take it out every night.” His own words.', evidence: 'c1', good: true, claim };
          return { delta: 14, reply: 'I called Travis. He said “What car?” and then “What pool?” I hadn’t mentioned a pool. Still, it’s not enough.', claim };
        },
      },
      {
        id: 'artwork',
        text: 'It’s an art installation. It’s called “The Swan.”',
        judge: () => {
          const claim = 'artwork';
          if (has(p, 'p_wheel')) return { delta: 22, reply: 'You took a selfie inside the art. Is that caption the artist’s statement?', evidence: 'p_wheel', claim };
          if (has(p, 'fav_group')) return { delta: 24, reply: 'You announced that to the neighbors just now. Who opens a show with the police on the way?', evidence: 'fav_group', claim };
          if (has(p, 'l4')) return { delta: 16, reply: 'You yelled “SWAN!” as it went in. Were those the opening remarks?', evidence: 'l4', claim };
          if (p.favor === 'group') return { delta: -16, reply: 'There are nine people around that pool. One was crying. I was going to ask about that.', good: true, claim };
          if (has(p, 'p_pool')) return { delta: -8, reply: 'The doily is dead center. No, you’re right, that’s a choice.', evidence: 'p_pool', good: true, claim };
          return { delta: 12, reply: 'The art has license plates, Brian.', claim };
        },
      },
    ],
  },
  {
    id: 'footprints',
    ask: () => ({ text: 'There are wet footprints from the pool to your door. And your pants are dripping. What’s that about?' }),
    options: (p, t) => [
      {
        id: 'watering',
        text: 'I was watering the lawn.',
        judge: () =>
          has(p, 'u4')
            ? { delta: 20, reply: 'And this is what crossed your mind while you watered?', evidence: 'u4' }
            : { delta: -3, reply: 'My hose leaks too. Okay.', good: true },
      },
      {
        id: 'doily',
        text: 'I went in to save the doily. She loves those.',
        judge: () => {
          if (claimed(t, 'artwork')) return { delta: 10, reply: 'You were stealing part of your own art?' };
          if (has(p, 'p_doily')) return { delta: -12, reply: 'The good ones have been in a box since Thursday. You got wet for nothing. Funny, it looks like she was saying goodbye to the car.', evidence: 'p_doily', good: true };
          if (has(p, 'm3')) return { delta: -7, reply: 'That’s the old one. She told you so, and you went in anyway. That’s touching.', evidence: 'm3', good: true };
          return { delta: 5, reply: 'The doily is still in the pool, Brian.' };
        },
      },
      {
        id: 'rain',
        text: 'I got caught in the rain.',
        judge: () => ({ delta: 12, reply: 'It only rained up to your knees?' }),
      },
      {
        id: 'not_mine',
        text: 'Those aren’t my footprints.',
        judge: () =>
          has(p, 'l4')
            ? { delta: 14, reply: 'The neighbor’s recording has a splash, then you yelling, then a second splash. The second one’s you.', evidence: 'l4' }
            : { delta: 9, reply: 'They end at your slippers. And you’re in your slippers.' },
      },
    ],
  },
  {
    id: 'tank',
    ask: () => ({ text: 'That car has a full tank. Twenty years I’ve been chasing car thieves, and not one of them ever filled it up. Who did?' }),
    options: (p, t) => [
      {
        id: 'always_full',
        text: 'My mother-in-law always keeps it full.',
        judge: () => {
          if (has(p, 'c3')) return { delta: 12, reply: 'Her son says he left it empty. One family, one tank, two answers.', evidence: 'c3' };
          if (has(p, 'bank')) return { delta: 16, reply: 'It was filled today at 4:40. She was in a mud bath. And it’s your card.', evidence: 'bank_gas' };
          return { delta: -4, reply: 'She starches her doilies. I believe it.', good: true };
        },
      },
      {
        id: 'friday',
        text: 'I filled it up on Friday. To be nice.',
        judge: () => {
          if (has(p, 'bank')) return { delta: 18, reply: 'Your bank says you were nice today at 4:40.', evidence: 'bank_gas' };
          if (has(p, 'n_rules')) return { delta: 9, reply: 'There’s a rule that says “Brian does not drive.” Did you push it to the gas station?', evidence: 'n_rules' };
          return { delta: 3, reply: 'A secret favor for your mother-in-law. I may open a second case.' };
        },
      },
      {
        id: 'travis',
        text: 'Travis must have filled it.',
        judge: () => {
          if (has(p, 'c3')) return { delta: 10, reply: '“I left it empty.” If he’d ever filled it, there’d be an announcement.', evidence: 'c3' };
          if (claimed(t, 'travis')) return { delta: -6, reply: 'He takes it and he tops it off. I’d leave my own keys out for that guy.', good: true };
          return { delta: 6, reply: 'I asked Travis. He didn’t know gas cost money.' };
        },
      },
    ],
  },
  {
    id: 'travis',
    ask: (p) => {
      if (has(p, 'c2')) return { text: 'Would you read me this text to Travis? Out loud, please.', evidence: 'c2', delta: 48 };
      if (!has(p, 'c4')) return { text: 'Your chat with Travis is missing its ending. Where does Travis fit into this?', delta: 4 };
      return { text: 'Nobody asked Travis where he was. He told you anyway, with two different dates. Why?', evidence: 'c4', delta: 6 };
    },
    options: (p, t) => [
      {
        id: 'out_of_town',
        text: 'Travis is always out of town.',
        judge: () => {
          if (has(p, 'c2')) return { delta: 8, reply: 'I’m not asking about Travis. “I took the Swan” is you.' };
          if (has(p, 'c5')) return { delta: 7, reply: 'He says he can see the pool from out of town. That’s good eyesight.', evidence: 'c5' };
          return { delta: 0, reply: 'My brother’s like that. Every time somebody moves.' };
        },
      },
      {
        id: 'blame',
        text: 'Travis took the car. I was covering for him.',
        judge: () => {
          const flag = 'framed';
          if (has(p, 'bank')) return { delta: 18, reply: 'And you covered his gas too?', evidence: 'bank_gas', flag };
          if (has(p, 'p_wheel')) return { delta: 18, reply: 'You covered for him so well in this selfie that he’s not even in the car.', evidence: 'p_wheel', flag };
          if (has(p, 'v_travis')) return { delta: -18, reply: 'He had it last night too, and lost it outside a flower shop. That’s a habit.', evidence: 'v_travis', good: true, flag };
          if (has(p, 'c1')) return { delta: -12, reply: '“I take it out every night.” A man like that can manage an afternoon.', evidence: 'c1', good: true, flag };
          if (has(p, 'c5')) return { delta: -10, reply: '“That pool looks bad from here.” Out of town turns out to be the far side of the pool.', evidence: 'c5', good: true, flag };
          if (claimed(t, 'artwork')) return { delta: 16, reply: 'A minute ago it was art. Is Travis the artist?', flag };
          return { delta: -8, reply: 'Write down his address. Not the out-of-town one. The real one.', flag };
        },
      },
      {
        id: 'vase',
        text: 'The keys are in the blue vase. Everybody knows that.',
        judge: () =>
          has(p, 'm1')
            ? { delta: -5, reply: 'She tells you where they are, then tells you not to touch them. That’s an invitation.', evidence: 'm1', good: true }
            : has(p, 'n_rules')
              ? { delta: 8, reply: 'You know the rules, too. The last one has your name in it.', evidence: 'n_rules' }
              : { delta: 6, reply: 'I checked the vase. Empty inside, wet outside.' },
      },
    ],
  },
  {
    id: 'trunk',
    when: (p) => has(p, 'm7') || has(p, 'u2') || has(p, 'p_repair'),
    ask: (p) =>
      has(p, 'm7')
        ? { text: 'Your mother-in-law wrote “Nobody opens it,” so we started with the trunk. There was an odometer in there, wrapped in a doily. It says 214,000. What is this?', evidence: 'm7' }
        : { text: 'Your phone mentions 214,000 miles, so I had a look in the trunk. There was an odometer in there, wrapped in a doily. What is this?', evidence: has(p, 'u2') ? 'u2' : 'p_repair' },
    options: (p) => [
      {
        id: 'spare',
        text: 'It’s a spare. Every car has one.',
        judge: () =>
          has(p, 's1')
            ? { delta: 13, reply: 'The insurance company believed the one in the dash. That says 41,000. The honest one was in the trunk.', evidence: 's1' }
            : { delta: 9, reply: 'The spare has 173,000 more miles on it than the car.' },
      },
      {
        id: 'never_opened',
        text: 'I never opened the trunk.',
        judge: () =>
          has(p, 'm7')
            ? { delta: -5, reply: '“Nobody opens it.” And you didn’t. So you can follow instructions.', evidence: 'm7', good: true }
            : { delta: 5, reply: 'You didn’t ask whose trunk. I made a note.' },
      },
      {
        id: 'gus',
        text: 'Ask Gus, the mechanic. He knows who wanted what.',
        judge: () => {
          const flag = 'odometer';
          if (has(p, 'u3')) return { delta: 12, reply: 'He already told you. You wrote back, “let’s say I never got this text.” You got it.', evidence: 'u3' };
          if (has(p, 'u2')) return { delta: -9, reply: '“Wanted 214,000 miles to say 41,000.” And the customer was your mother-in-law.', evidence: 'u2', good: true, flag };
          if (has(p, 'p_repair')) return { delta: -7, reply: 'His repair order says 214,000 too. So the trunk is telling the truth and the dashboard is lying.', evidence: 'p_repair', good: true, flag };
          return { delta: 9, reply: 'I did. He said, “I have kids.”' };
        },
      },
    ],
  },
  {
    id: 'tow_truck',
    when: (p) => has(p, 'bank_tow') || has(p, 'm4') || has(p, 'k1'),
    ask: (p) => {
      if (has(p, 'bank_tow')) return { text: 'On Friday you sent $300 to a towing company. The car was running fine on Friday. What was that for?', evidence: 'bank_tow', delta: 4 };
      if (has(p, 'm4')) return { text: 'Your mother-in-law told you to send money to a Duane. Did you? Who’s Duane?', evidence: 'm4', delta: 4 };
      return { text: 'A tow truck driver texted you. Your mother-in-law gave him your number. Why?', evidence: 'k1', delta: 4 };
    },
    options: (p) => [
      {
        id: 'flowers',
        text: 'It was for flowers.',
        judge: () => {
          if (has(p, 'bank_tow')) return { delta: 14, reply: 'They deliver flowers by tow truck?', evidence: 'bank_tow' };
          if (has(p, 'm4') && !has(p, 'k1')) return { delta: -4, reply: 'That’s what she wrote, too. Must be a big bouquet.', evidence: 'm4', good: true };
          return { delta: 9, reply: 'There isn’t one flower in this house. I looked.' };
        },
      },
      {
        id: 'orders',
        text: 'My mother-in-law told me to. I didn’t ask why.',
        judge: () => {
          const flag = 'order';
          if (has(p, 'm4')) return { delta: -8, reply: 'She wrote “Don’t ask why.” I’ll ask. It’s the job.', evidence: 'm4', good: true, flag };
          if (has(p, 'k1')) return { delta: -6, reply: '“My son-in-law doesn’t ask questions.” She knows you well.', evidence: 'k1', good: true, flag };
          return { delta: 12, reply: 'She puts everything in a text. Not this. Or did you delete it?' };
        },
      },
      {
        id: 'loan',
        text: 'It was a loan.',
        judge: () =>
          has(p, 'k3')
            ? { delta: 13, reply: 'You lent him money and then texted him “Wrong number.” That’s how you collect?', evidence: 'k3' }
            : { delta: 9, reply: 'To a tow truck driver whose last name you don’t know. You’re a generous man.' },
      },
    ],
  },
  {
    id: 'who',
    when: (_, t) => flagged(t, 'order'),
    ask: (p) =>
      has(p, 'k2')
        ? { text: 'I’ve read this three times. This thief had an appointment. Who made it?', evidence: 'k2' }
        : { text: 'Somebody knew ahead of time that this car was going away. Who?' },
    options: (p, t) => [
      { id: 'duane', text: 'Duane. The tow truck guy.', judge: () => ({ delta: 10, reply: 'Duane didn’t pay himself a deposit, Brian.' }) },
      {
        id: 'marjorie',
        text: 'My mother-in-law.',
        judge: () => {
          const flag = 'exposed';
          if (has(p, 's2') && has(p, 'k2')) return { delta: -14, reply: 'The thief was due at 5:00. She reported the theft at 2:05. She was upset three hours early.', evidence: 's2', good: true, flag };
          if (has(p, 'p_repair') && has(p, 's1')) return { delta: -12, reply: '214,000 on the repair order, 41,000 on the policy. Did she drive it home in reverse?', evidence: 'p_repair', good: true, flag };
          if (has(p, 'k5')) return { delta: -10, reply: 'She wants her deposit back. You only get a deposit back if you put one down.', evidence: 'k5', good: true, flag };
          if (flagged(t, 'odometer')) return { delta: -8, reply: 'Somebody who’d lose 173,000 miles could lose a car. That follows.', good: true, flag };
          return { delta: 12, reply: 'Half the sons-in-law I meet tell me that. Have you got anything to show me?' };
        },
      },
      { id: 'company', text: 'The insurance company.', judge: () => ({ delta: 8, reply: 'They’re the ones who’d be paying, Brian.' }) },
    ],
  },
  {
    id: 'pool_gate',
    when: (p) => ['g7', 'l1', 'l3', 'n_gate', 'v_craig'].some((id) => has(p, id)),
    ask: () => ({ text: 'Your HOA president says the pool gate was locked. The lock is fine. The gate is fine. The car is inside. Who opened that gate?' }),
    options: (p) => [
      {
        id: 'was_open',
        text: 'Not me. It was already open.',
        judge: () =>
          has(p, 'g8')
            ? { delta: -4, reply: 'Number seven says the same. Number seven says a lot.', evidence: 'g8', good: true }
            : { delta: 7, reply: 'You’d have to go up to the gate to know that. Did you walk or drive?' },
      },
      {
        id: 'nightly',
        text: 'Craig swims in there every night at eleven.',
        judge: () => {
          const flag = 'gate';
          if (has(p, 'v_craig')) return { delta: -9, reply: '“If anyone saw me, they didn’t.” He called as president and confessed as a swimmer.', evidence: 'v_craig', good: true, flag };
          if (has(p, 'l3')) return { delta: -8, reply: 'I saw the swim cap on the gate. It says “BOARD MEMBER.”', evidence: 'l3', good: true, flag };
          if (has(p, 'l1')) return { delta: -5, reply: 'She only told you and six other people. Now she’s told me.', evidence: 'l1', good: true, flag };
          if (has(p, 'bank')) return { delta: -5, reply: 'He split the splashing fine 62 ways and billed himself for one. You have to respect that.', evidence: 'bank_fine', good: true, flag };
          if (has(p, 'n_gate')) return { delta: 6, reply: 'In your meeting notes that’s still a question. You don’t have an answer. Neither do I.', evidence: 'n_gate' };
          return { delta: 12, reply: 'Slandering the president is a violation. Section nine. They had me initial it at the gate.' };
        },
      },
      {
        id: 'locked',
        text: 'If Craig says it was locked, it was locked.',
        judge: () =>
          has(p, 'v_craig')
            ? { delta: 15, reply: 'He offered to take a look at your dues. How many months did that sentence cost him?', evidence: 'v_craig' }
            : { delta: 4, reply: 'Then the car went through a locked gate. My pen stopped halfway through writing that.' },
      },
    ],
  },
  {
    id: 'emily',
    when: (p) => has(p, 'v_emily'),
    ask: () => ({ text: 'Emily’s called me twice from the road. Both times she asked, “What did he say?” What does your wife know?' }),
    options: (p, t) => [
      {
        id: 'everything',
        text: 'Everything. We don’t keep secrets.',
        judge: () =>
          has(p, 'bank')
            ? { delta: 10, reply: 'So she knows you returned her mother’s gift and pocketed the $35?', evidence: 'bank_refund' }
            : { delta: 5, reply: 'Then why is she asking me?' },
      },
      {
        id: 'not_a_thing',
        text: 'Nothing. Please don’t tell her.',
        judge: () => ({ delta: -4, reply: '“She’s not asking about the car. She’s asking about you.” I won’t say a word. I have a mother-in-law too.', evidence: 'v_emily', good: true }),
      },
      {
        id: 'she_guessed',
        text: 'She knows her mother. She’s guessed the rest.',
        judge: () =>
          flagged(t, 'order') || flagged(t, 'odometer')
            ? { delta: -6, reply: 'I’ve known her mother for half an hour, and I’m guessing too.', good: true }
            : { delta: 6, reply: 'The rest of what? You haven’t given me the first part.' },
      },
    ],
  },
  {
    id: 'last',
    ask: () => ({ text: 'Last time I’ll ask. Your mother-in-law is at the second speed bump, leaning out the window. Who put that car in the pool?' }),
    options: (p, t) => [
      {
        id: 'stand_by',
        text: 'It’s like I told you. I’m sticking to it.',
        judge: () =>
          steady(t)
            ? { delta: -6, reply: 'You’ve told me one story, start to finish. Can you tell it to her?', good: true }
            : { delta: 12, reply: 'Sticking to which one? I’ve got two stories here and they’re both leaking.' },
      },
      {
        id: 'craig',
        text: 'The pool gate was open. Ask Craig.',
        judge: () => {
          if (!has(p, 'g1')) return { delta: 12, reply: 'He says he locked it. You’ve got nothing that says he didn’t.' };
          if (flagged(t, 'gate')) return { delta: -14, reply: '“I locked the gate personally.” The key’s in the lock and his swim cap’s on the key. We’ll get back to the car. First I want to hear about the swimming.', evidence: 'g1', good: true, flag: 'swimmer' };
          return { delta: -9, reply: '“I locked the gate personally.” The key is still in the lock. I’ll be asking him too.', evidence: 'g1', good: true };
        },
      },
      {
        id: 'reported_early',
        text: 'Ask my mother-in-law. That car was reported stolen before it was stolen.',
        judge: () => {
          if (has(p, 'fav_gus')) return { delta: 20, reply: 'You just told the mechanic what to tell me. In my experience, the one coaching the witness is the suspect.', evidence: 'fav_gus' };
          const n = proofs(p, t);
          const evidence = has(p, 's2') ? 's2' : has(p, 'k2') ? 'k2' : undefined;
          if (n >= 3) return { delta: -30, reply: 'Put it side by side and it all points to the same place. Second speed bump. Passenger seat.', evidence, good: true, flag: 'turned' };
          if (n === 2) return { delta: -6, reply: 'That’s two things pointing the same way. Not enough. I did underline it, though.', evidence, good: true };
          return { delta: 16, reply: 'You’re not the first man to blame his mother-in-law. I’m still waiting for the first one with proof.' };
        },
      },
      confess,
    ],
  },
];

const endings: CaseFile['endings'] = {
  got_away: {
    title: 'You got away with it',
    body: 'Detective Sloane blamed the parking brake. The parking brake declined to comment. Your mother-in-law moved the keys from the blue vase to the green vase. She thinks you don’t know.',
  },
  travis: {
    title: 'Travis took the fall',
    body: 'When Marjorie heard it was Travis, she went quiet. Then she said, “Honey, did you catch a chill?” They’re picking out a new car for him. You’re paying for the pool. Nobody has asked why it’s you.',
  },
  artwork: {
    title: 'The Swan is art now',
    body: 'The HOA board approved it unanimously. There’s a plaque by the pool. Every Sunday at two, you explain what you were trying to say. Your mother-in-law sits in the front row.',
  },
  insurance: {
    title: 'Reported before the robbery',
    body: 'Detective Sloane held the car door for Marjorie. There was a new-car brochure in her purse, with one corner folded down. Sloane forgot to ask about the pool. She stopped at the last speed bump. Then she put it in reverse.',
  },
  president: {
    title: 'You’re HOA president now',
    body: 'Craig’s swim cap went into an evidence bag. He fined himself for eleven nights, then resigned. The neighbors elected you unanimously. Your first duty is finding a bylaw that covers the car. So far the closest one is dogs.',
  },
  family: {
    title: 'A family statement',
    body: 'You told them about the lap. She told them about the thief with the appointment. You shared a bench at the station. For once you had something to talk about. You’re both sentenced to clean the pool. She has the brush. You’re not allowed to touch it.',
  },
  confession: {
    title: 'You told the truth',
    body: 'A crane lifted the Swan out. Marjorie forgave you in writing, with eleven conditions. She never mentioned the insurance, and neither did you. You ride a bike now. The bike has a doily.',
  },
  arrested: {
    title: 'You’re going downtown',
    bad: true,
    body: 'You took all six speed bumps again, this time in the back of a police car. At the second one, Emily’s car came the other way with your mother-in-law up front. At 10 miles an hour, it takes a while to pass. She never blinked.',
  },
};

export const car: CaseFile = {
  id: 'car',
  title: 'Mother-in-Law’s Car',
  teaser: 'You were only going around the block. Now the car is in the pool and she’s on her way.',
  price: '$2.99',
  intro: [
    'Your name is Brian. While your mother-in-law was away at a spa, you took her prized sedan, the Swan, for one lap. You parked, the brake let go, and the Swan rolled into the HOA pool. Nobody was in the car or the water. It’s been reported stolen. It was reported before you took it.',
    'The speed limit in here is 10. The police are taking all six speed bumps, one at a time. Clean up your phone while they do. Wipe everything and they’ll know.',
  ],
  owner: 'Brian’s phone',
  clock: '18:40',
  arrival: { steps: 6, at: 'Police at speed bump {n}', waiting: 'Police are signing in at the gate', delay: 'The gate guard is looking for a visitor pass', late: 'Time’s up. The phone is in your hand. The Swan is in the pool.' },
  threads, photos, notes, voices, balance: '$412.60', bank, favors, live, evidence, questions: withLive(questions, live), endings,
  endingOf: (t) => {
    if (t.confessed) return flagged(t, 'exposed') ? 'family' : 'confession';
    if (t.suspicion >= ARREST_AT) return 'arrested';
    if (flagged(t, 'turned')) return 'insurance';
    // A written confession she has read cannot be talked away; only a bigger fraud distracts her.
    if (t.caughtBy.includes('c2')) return 'arrested';
    if (flagged(t, 'swimmer')) return 'president';
    if (flagged(t, 'framed') || claimed(t, 'travis')) return 'travis';
    if (claimed(t, 'artwork')) return 'artwork';
    return 'got_away';
  },
};
